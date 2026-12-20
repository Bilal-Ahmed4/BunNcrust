"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { CheckCircle2, Clock, Download, Link2, Play, Square, Unplug } from "lucide-react";
import { DisplayControls } from "@/components/a11y/display";
import { Skeleton } from "@/components/feedback/states";
import { UndoToast } from "@/components/feedback/undo";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { Command, Outcome, Reading, Tag, Task, type Result, type TestSession } from "@/types/test-session";
import { susScore, totals } from "@/lib/analytics/study";
import { uuid } from "@/lib/uuid";
import { copy } from "./copy";

type Send = (body: Command) => void;
function useText() { return copy[useLocale() === "ur" ? "ur" : "en"]; }
function duration(ms: number) {
  const n = Math.max(0, Math.floor(ms / 1000));
  return [Math.floor(n / 60), n % 60].map(v => String(v).padStart(2,"0")).join(":");
}

export function Facilitator() {
  const t = useText();
  const locale = useLocale() === "ur" ? "ur" : "en";
  const [data, setData] = useState<Reading | null>();
  const [error, setError] = useState<"invalid" | "limited" | "setup" | "failure">();
  const [busy, setBusy] = useState(false);
  const version = useRef(0);
  const writing = useRef(false);
  const reading = useRef(false);
  const sync = useCallback(async (body?: Command) => {
    if (writing.current || (!body && reading.current)) return;
    if (body) { writing.current = true; setBusy(true); setError(undefined); }
    else reading.current = true;
    const current = ++version.current;
    try {
      const response = await fetch("/api/test/session", body ? {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Command.parse(body)),
      } : { cache: "no-store" });
      if (version.current !== current) return;
      if (response.status === 401 || body?.action === "logout" && response.ok) {
        setData(null);
        setError(body?.action === "login" ? "invalid" : undefined);
        return;
      }
      if (!response.ok) {
        setError(response.status === 429 ? "limited" : response.status === 503 ? "setup" :
          response.status === 400 ? "invalid" : "failure");
        return;
      }
      const next = Reading.parse(await response.json());
      if (current === version.current) { setData(next); setError(undefined); }
    } catch {
      if (current === version.current) setError("failure");
    } finally {
      if (body) { writing.current = false; setBusy(false); }
      else reading.current = false;
    }
  }, []);
  useEffect(() => { void sync(); }, [sync]);
  const live = !!data?.session && !data.session.endedAt;
  useEffect(() => {
    if (!live || error) return;
    const timer = window.setInterval(() => { if (!document.hidden) void sync(); }, 1000);
    return () => window.clearInterval(timer);
  }, [sync, live, error]);
  return <div className="frame study">
    <header className="masthead">
      <strong className="amount">Bun N Crust</strong>
      <div className="controls"><DisplayControls />
        {data && <Button variant="outline" disabled={busy} onClick={() => sync({action:"logout"})}>{t.leave}</Button>}
      </div>
    </header>
    <main className="content stack">
      <h1 className="title">{t.title}</h1>
      {error && <div className="notice warning"><p role="alert">{t[error]}</p>
        <Button variant="outline" onClick={() => sync()}>{t.retry}</Button></div>}
      {data === undefined ? !error && <Skeleton /> : data === null ?
        <form className="study-card stack narrow" onSubmit={e => {
          e.preventDefault();
          const pin = String(new FormData(e.currentTarget).get("pin"));
          e.currentTarget.reset();
          void sync({action:"login", pin});
        }}>
          <label className="field">{t.pin}
            <input name="pin" type="password" dir="ltr" required autoComplete="off" inputMode="numeric" pattern="[0-9]{4,8}" maxLength={8} />
          </label>
          <Button type="submit" pending={busy} cta>{t.enter}</Button>
        </form> : !data.session ?
        <form className="study-card stack narrow" onSubmit={e => {
          e.preventDefault();
          const form = new FormData(e.currentTarget);
          const command = Command.safeParse({ action:"create", locale, participantCode:form.get("code"),
            kind:form.get("kind"), consent:form.get("consent") === "on" });
          if (command.success) void sync(command.data);
          else setError("invalid");
        }}>
          <h2 className="heading">{t.none}</h2>
          <p className="muted">{t.privacy}</p>
          <label className="field">{t.kind}
            <select name="kind">{(["pilot","customer","staff"] as const).map(k => <option key={k} value={k}>{t[k]}</option>)}</select>
          </label>
          <label className="field">{t.code} · P01 / ST01
            <input name="code" dir="ltr" required maxLength={5} pattern="(P|ST)[0-9]{2,3}" autoComplete="off" />
          </label>
          <label className="study-consent"><input name="consent" type="checkbox" required />{t.consent}</label>
          <Button type="submit" pending={busy} cta>{t.create}</Button>
        </form> :
        <Session key={data.session.id} s={data.session} data={data} send={sync} busy={busy || !!error} />}
    </main>
  </div>;
}

function Session({ s, data, send, busy }: { s: TestSession; data: Reading; send: Send; busy: boolean }) {
  const t = useText();
  const [selected, select] = useState<Task>();
  const [reset, setReset] = useState<"idle" | "confirm" | "pending">("idle");
  const [copied, setCopied] = useState(false);
  const remaining = Task.options.filter(k => (k === "T10") === (s.kind === "staff") && !s.tasks.some(task => task.taskId === k));
  const last = s.tasks.at(-1);
  const active = last && !last.outcome ? last : undefined;
  const taskId = selected && remaining.includes(selected) ? selected : remaining[0];
  const url = location.origin + "/" + s.locale + (s.kind === "staff" ? "/staff/login" : "") +
    "?session=" + s.participantCode + "#" + data.join;
  const locked = busy || reset !== "idle";
  const score = susScore(s.sus);
  return <>
    <div className="spread">
      <h2 className="heading"><bdi>{s.participantCode}</bdi> · {t[s.kind]}</h2>
      {!s.endedAt && <p role="status" className="controls">{data.online ? <CheckCircle2 aria-hidden /> : <Unplug aria-hidden />}
        {data.online ? t.online : t.waiting}</p>}
    </div>
    {!s.endedAt && <details className="study-card" open={!s.tasks.length}>
      <summary><Link2 aria-hidden size={18} />{t.pair}</summary>
      <div className="compact">
        <p className="muted">{t.linkHint}</p>
        <p className="study-link" dir="ltr" id="join-link">{url}</p>
        <Button variant="outline" onClick={async () => {
          try { await navigator.clipboard.writeText(url); setCopied(true); }
          catch { window.getSelection()?.selectAllChildren(document.getElementById("join-link")!); }
        }}>{copied ? t.copied : t.copy}</Button>
      </div>
    </details>}
    <div className="study-grid">
      <div className="stack">
        {s.endedAt ? <section className="study-card stack">
          <h2 className="heading">{t.finished}</h2>
          <p className="amount">SUS · {score ?? t.incomplete}</p>
          {(["csv","json"] as const).map(format => <a key={format} className="control primary" data-cta="" download
            href={"/api/test/export?id=" + s.id + "&format=" + format}><Download aria-hidden size={19} />
            {t.download} {format.toUpperCase()}</a>)}
        </section> : active ?
          <Trial key={active.taskId} s={s} task={active} send={send} busy={locked} now={data.now} /> :
          taskId && <section className="study-card stack">
            <h2 className="heading">{t.tasks}</h2>
            <div className="controls">{remaining.map(k => <Button key={k} variant="outline" aria-pressed={k===taskId}
              onClick={() => select(k)}>{k}</Button>)}</div>
            <p className="muted">{t.prompt} · {taskId}</p>
            <p className="study-prompt">{t[taskId]}</p>
            <Button cta disabled={locked || !data.online} data-action="start" onClick={() => send({action:"start", id:s.id, taskId})}>
              <Play size={18} aria-hidden />{t.start}</Button>
          </section>}
        {!active && !s.endedAt && !!last && <Survey id={s.id} send={send} busy={locked} />}
      </div>
      <aside className="stack">
        <section className="study-card compact">
          <h2 className="heading">{t.results} · {s.tasks.filter(r => r.outcome).length}</h2>
          {s.tasks.map(r => r.outcome && <div className="study-result" key={r.taskId}>
            <strong>{r.taskId} · {t[r.outcome]}</strong>
            <p><bdi dir="ltr">{duration(totals(s,r).durationMs ?? 0)} · SEQ {r.seq ?? "—"}</bdi></p>
          </div>)}
          <p className="muted">{t.privacy} {t.draft}</p>
        </section>
        <Button variant="danger" disabled={locked} onClick={() => setReset("confirm")}>{t.reset}</Button>
      </aside>
    </div>
    <Sheet open={reset === "confirm"} title={t.reset} onClose={() => setReset("idle")}>
      <p>{t.confirm}</p>
      <Button variant="danger" onClick={() => setReset("pending")}>{t.reset}</Button>
      <Button onClick={() => setReset("idle")}>{t.cancel}</Button>
    </Sheet>
    {reset === "pending" && <div className="dock"><UndoToast message={t.soon}
      undo={() => setReset("idle")} expire={() => { setReset("idle"); send({action:"reset",id:s.id,confirm:true}); }} /></div>}
  </>;
}

function Trial({s, task, now, busy, send}: { s: TestSession; task: Result; now: string; busy: boolean; send: Send }) {
  const t = useText();
  const counts = totals(s, task);
  const elapsed = Date.parse(task.stoppedAt ?? now) - Date.parse(task.startedAt);
  const target = { id: s.id, taskId: task.taskId };
  return <section className="study-card stack">
    <div className="spread">
      <h2 className="heading">{task.taskId} · {t.prompt}</h2>
      <strong className="controls study-time" role="timer" aria-label={t.timing}><Clock aria-hidden />
        <bdi dir="ltr">{duration(elapsed)}</bdi></strong>
    </div>
    <p className="study-prompt">{t[task.taskId]}</p>
    <dl className="study-tallies">{(["taps","validation","back","undo","language"] as const).map(k =>
      <div key={k}><dt>{t[k]}</dt><dd data-count={k}>{counts[k]}</dd></div>)}</dl>
    {!task.stoppedAt && <Button cta disabled={busy} data-action="stop" onClick={() => send({...target,action:"stop"})}>
      <Square size={18} aria-hidden />{t.stop}</Button>}
    <fieldset className="compact"><legend>{t.notes}</legend>
      <div className="controls">{Tag.options.map(tag =>
        <Button key={tag} variant="outline" disabled={busy} data-tag={tag}
          onClick={() => send({...target,action:"tag",tag,eventId:uuid()})}>{t[tag]} · {counts[tag]}</Button>)}</div>
    </fieldset>
    {task.stoppedAt && <form className="stack" onSubmit={e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      send({...target, action:"rate", outcome:Outcome.parse(f.get("outcome")), seq:Number(f.get("seq")) || null});
    }}>
      <label className="field">{t.outcome}
        <select name="outcome" required defaultValue=""><option value="" disabled>{t.choose}</option>
          {Outcome.options.map(k => <option value={k} key={k}>{t[k]}</option>)}</select>
      </label>
      <label className="field">{t.seq}<span className="muted">{t.scale}</span><Scale name="seq" max={7} skip={t.skip} /></label>
      <Button cta type="submit" disabled={busy}>{t.save}</Button>
    </form>}
  </section>;
}

function Scale({name, max, skip}: {name: string; max: number; skip: string}) {
  return <select name={name}><option value="">{skip}</option>
    {Array.from({length:max}, (_,i) => <option key={i} value={i+1}>{i+1}</option>)}</select>;
}

function Survey({ id, send, busy }: { id: string; send: Send; busy: boolean }) {
  const t = useText();
  return <details className="study-card">
    <summary>{t.sus} · SUS</summary>
    <form className="stack" onSubmit={e => {
      e.preventDefault();
      const f = new FormData(e.currentTarget);
      send({ id, action:"finish", sus:t.questions.map((_,i) => Number(f.get("Q"+(i+1))) || null) });
    }}>
      <p>{t.ask}</p>
      {t.questions.map((q,i) => <label key={i} className="field">{i+1}. {q}
        <Scale name={"Q"+(i+1)} max={5} skip={t.skip} /></label>)}
      <Button cta type="submit" disabled={busy}>{t.finish}</Button>
    </form>
  </details>;
}
