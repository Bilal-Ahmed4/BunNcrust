import { randomUUID, timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { Command, Reading, SignalInput, TestEvent, type TestSession, type TestEventType } from "@/types/test-session";
import { sameOrigin, json } from "./staff-session";
import { resetDemoRepository } from "./repo";
import { csv, report } from "@/lib/analytics/study";

type State = {
  access?: string; expires: number; failed: number[];
  study: TestSession | null; join: string | null; seen: number;
};
const root = globalThis as typeof globalThis & { __bncStudy?: State };
const state: State = root.__bncStudy ??= { expires: 0, failed: [], study: null, join: null, seen: 0 };
const cookie = "bnc_facilitator";
const ttl = 4 * 3600;
const now = () => new Date().toISOString();
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
function fail(status: number) {
  return NextResponse.json({ status }, { status, headers });
}
function enabled() {
  return process.env.NEXT_PUBLIC_DEMO_MODE !== "false" && /^\d{4,8}$/.test(process.env.TEST_MODE_PIN ?? "");
}
function expire() {
  if (Date.now() >= state.expires) {
    state.access = undefined;
    state.join = null;
  }
}
function allowed(req: NextRequest) {
  expire();
  return enabled() && !!state.access && req.cookies.get(cookie)?.value === state.access;
}
function view() {
  return json(Reading.parse({ session: state.study, join: state.join,
    online: !!state.join && Date.now() - state.seen < 6500, now: now() }));
}
export function read(req: NextRequest) {
  return allowed(req) ? view() : fail(401);
}

function record(s: TestSession, type: TestEventType, id: string = randomUUID(), locale = s.locale) {
  const task = s.tasks.at(-1)!;
  if (s.events.some(e => e.id === id)) return;
  s.events.push(TestEvent.parse({
    id, type, at: now(), sessionId: s.id, taskId: task.taskId,
    participantCode: s.participantCode, meta: { locale, elapsedMs: Date.now() - Date.parse(task.startedAt) },
  }));
}

export async function command(req: NextRequest) {
  if (!sameOrigin(req)) return fail(403);
  if (!enabled()) return fail(503);
  const body = Command.safeParse(await req.json().catch(() => null));
  if (!body.success) return fail(400);
  const c = body.data;
  if (c.action === "login") {
    state.failed = state.failed.filter(t => Date.now() - t < 60000);
    if (state.failed.length >= 5) return fail(429);
    const expected = process.env.TEST_MODE_PIN!;
    if (expected.length !== c.pin.length || !timingSafeEqual(Buffer.from(expected), Buffer.from(c.pin))) {
      state.failed.push(Date.now());
      return fail(401);
    }
    expire();
    state.access = randomUUID();
    state.expires = Date.now() + ttl * 1000;
    if (state.study && !state.study.endedAt) state.join ??= randomUUID();
    const result = view();
    result.cookies.set(cookie, state.access, { httpOnly: true, sameSite: "strict", path: "/api/test",
      maxAge: ttl, secure: process.env.NODE_ENV === "production" || req.nextUrl.protocol === "https:" });
    return result;
  }
  if (!allowed(req)) return fail(401);
  if (c.action === "logout") {
    state.access = undefined;
    state.join = null;
    const response = json({ ok: true });
    response.cookies.set(cookie, "", { path: "/api/test", maxAge: 0 });
    return response;
  }
  const s = state.study;
  if (c.action === "create") {
    if (s) return fail(409);
    if ((c.kind === "staff") !== c.participantCode.startsWith("ST")) return fail(400);
    state.study = { id: randomUUID(), startedAt: now(), locale: c.locale, kind: c.kind,
      participantCode: c.participantCode, consent: true, sus: Array(10).fill(null), tasks: [], events: [] };
    state.join = randomUUID();
    state.seen = 0;
    return view();
  }
  if (!s || s.id !== c.id) return fail(409);
  if (c.action === "reset") {
    state.study = null;
    state.join = null;
    state.seen = 0;
    await resetDemoRepository();
    return view();
  }
  if (s.endedAt) return fail(409);
  const last = s.tasks.at(-1);
  if (c.action === "start") {
    if ((last && !last.outcome) || s.tasks.some(t => t.taskId === c.taskId) ||
      (c.taskId === "T10") !== (s.kind === "staff")) return fail(409);
    s.tasks.push({ taskId: c.taskId, startedAt: now() });
    record(s, "task_started");
  } else if (c.action === "finish") {
    if (!last?.outcome) return fail(409);
    s.sus = c.sus;
    s.endedAt = now();
    state.join = null;
  } else {
    if (!last || last.taskId !== c.taskId || last.outcome) return fail(409);
    if (c.action === "rate") {
      if (!last.stoppedAt) return fail(409);
      last.outcome = c.outcome;
      last.seq = c.seq;
      record(s, c.outcome === "fail" ? "task_failed" : c.outcome === "stopped" ? "task_stopped" : "task_completed");
    } else if (c.action === "stop") {
      if (last.stoppedAt) return fail(409);
      last.stoppedAt = now();
    } else {
      if (s.events.length >= 5000) return fail(429);
      record(s, c.tag, c.eventId);
    }
  }
  return view();
}

export async function signal(req: NextRequest) {
  if (!sameOrigin(req) || !enabled()) return fail(403);
  const body = SignalInput.safeParse(await req.json().catch(() => null));
  if (!body.success) return fail(400);
  expire();
  const { code, event, locale } = body.data;
  const s = state.study;
  if (!state.join || state.join !== req.headers.get("x-study") || !s || s.endedAt || code !== s.participantCode) return fail(401);
  state.seen = Date.now();
  const task = s.tasks.at(-1);
  if (event && task && !task.stoppedAt) {
    if (s.events.length >= 5000) return fail(429);
    record(s, event.type, event.id, locale);
  }
  return new NextResponse(null, { status: 204, headers });
}

export function download(req: NextRequest) {
  if (!allowed(req)) return fail(401);
  const query = z.object({ format: z.enum(["json","csv"]), id: z.string().uuid() }).strict()
    .safeParse(Object.fromEntries(req.nextUrl.searchParams));
  if (!query.success) return fail(400);
  const s = state.study;
  if (!s || !s.endedAt || query.data.id !== s.id) return fail(409);
  const { format } = query.data;
  return new NextResponse(format === "csv" ? csv(s) : JSON.stringify(report(s), null, 2), {
    headers: { ...headers, "Content-Type": format === "csv" ? "text/csv; charset=utf-8" : "application/json",
      "Content-Disposition": 'attachment; filename="' + s.kind + '-' + s.participantCode + '.' + format + '"' },
  });
}
