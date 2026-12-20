"use client";

import { useCallback, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { MapPin, NotebookPen } from "lucide-react";
import { Skeleton } from "@/components/feedback/states";
import { UndoToast } from "@/components/feedback/undo";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { staffApi } from "@/lib/api/staff";
import { getValidNextStatuses } from "@/lib/order-state";
import { formatTimeKarachi } from "@/lib/format/time";
import { formatPkMobileDisplay } from "@/lib/format/phone";
import { formatPrice } from "@/lib/format/money";
import { uuid } from "@/stores/customer";
import type { EtaRange, LocaleCode, Order, OrderStatus } from "@/types/order";
import { StatusUpdate } from "@/types/staff";
import { Failure, useFailure, useFeed } from "./shared";

const lanes = [
  { name: "new", statuses: ["received"] },
  { name: "preparing", statuses: ["confirmed", "preparing"] },
  { name: "ready", statuses: ["ready", "out_for_delivery"] },
];
const size = 30;
type Change = { id: string; code: string; update: StatusUpdate; key: string };

export function Board() {
  const t = useTranslations();
  const [history, setHistory] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState<string[]>([]);
  const [delayed, setDelayed] = useState<Change[]>([]);
  const [failed, setFailed] = useState<Change>();
  const [error, setError] = useState("");
  const locked = useRef(new Set<string>());
  const describe = useFailure();
  // Keep contact names out of URLs and request logs. Search the current queue locally.
  const load = useCallback(async () => {
    const query = new URLSearchParams({
      view: history ? "history" : "active", sort: history ? "newest" : "oldest", pageSize: "100",
    });
    const first = await staffApi.orders(query.toString());
    const all = new Map(first.orders.map(o => [o.id, o]));
    for (let start = 100; start < first.total; start += 100) {
      query.set("page", String(1 + start / 100));
      const batch = await staffApi.orders(query.toString());
      for (const order of batch.orders) all.set(order.id, order);
    }
    return Array.from(all.values());
  }, [history]);
  const feed = useFeed(load);
  const needle = search.trim().toLowerCase();
  const filtered = (feed.data ?? []).filter(o => o.code.toLowerCase().includes(needle) ||
    o.contact.name.toLowerCase().includes(needle));
  const total = filtered.length;
  const pages = Math.max(1, Math.ceil(total / size));
  const currentPage = Math.min(page, pages);
  const visible = filtered.slice((currentPage - 1) * size, currentPage * size);

  async function apply(change: Change) {
    if (locked.current.has(change.id)) return;
    locked.current.add(change.id);
    setPending([...locked.current]);
    setError("");
    setStatus("");
    setFailed(undefined);
    try {
      const order = await staffApi.advance(change.id, change.update, change.key);
      setStatus(order.code + " · " + t("staff.updated"));
    } catch (e) {
      const message = describe(e);
      setError(message);
      if (message !== "staff.stale") setFailed(change);
    } finally {
      await feed.refresh();
      locked.current.delete(change.id);
      setPending([...locked.current]);
    }
  }
  function act(order: Order, update: StatusUpdate) {
    const change = { id: order.id, code: order.code, key: uuid(), update: { ...update, expectedStatus: order.status } };
    if (update.status === "cancelled" || update.status === "completed") setDelayed(previous => [...previous, change]);
    else void apply(change);
  }
  function settle(change: Change, commit: boolean) {
    setDelayed(previous => previous.filter(c => c !== change));
    if (commit) void apply(change);
  }
  // A poll can change the next action even within one lane. Close any old
  // dialog instead of silently changing the action on its submit button.
  const cards = (orders: Order[]) => orders.map(order => <Ticket key={order.id + ":" + order.status} order={order}
    pending={pending.includes(order.id)}
    locked={pending.includes(order.id) || delayed.some(c => c.id === order.id) || !!feed.error} act={act} />);
  return <>
    <div className="spread">
      <label className="field board-search">
        {t("staff.findOrder")}
        <input type="search" value={search} maxLength={80} onChange={e => { setSearch(e.target.value); setPage(1); }} />
      </label>
      <div className="controls">
        {[false, true].map(closed => <Button key={String(closed)} variant="outline" aria-pressed={history === closed}
          disabled={pending.length > 0 || delayed.length > 0} onClick={() => { setPage(1); setHistory(closed); }}>{t(closed ? "staff.archive" : "staff.active")}</Button>)}
      </div>
    </div>
    <Failure error={feed.error} retry={feed.refresh} />
    <Failure error={error} retry={failed ? () => apply(failed) : undefined} />
    <div role="status" className="muted">
      {status} {feed.data && t("staff.results", { count: total })} · {t("staff.demo")}
    </div>
    {!feed.data && !feed.error && <Skeleton />}
    {feed.data && (history ?
      <section className="lanes"><h2 className="sr-only">{t("staff.archive")}</h2>{total ? cards(visible) : <p>{t("gallery.none")}</p>}</section> :
      <div className="lanes staff-lanes">{lanes.map(lane => {
        const orders = visible.filter(order => lane.statuses.includes(order.status));
        return <section key={lane.name} className="lane compact" data-lane={lane.name}>
          <h2 className="heading">{t("gallery." + lane.name)} · {orders.length}</h2>
          {orders.length ? cards(orders) : <p className="muted">{t("gallery.none")}</p>}
        </section>;
      })}</div>)}
    {pages > 1 && <div className="controls">
      <Button variant="outline" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>{t("staff.previous")}</Button>
      <bdi dir="ltr">{currentPage} / {pages}</bdi>
      <Button variant="outline" disabled={currentPage >= pages} onClick={() => setPage(currentPage + 1)}>{t("staff.next")}</Button>
    </div>}
    {delayed.length > 0 && <div className="dock compact">
      {delayed.map(change => <UndoToast key={change.key}
        message={change.code + " · " + t(change.update.status === "completed" ? "staff.finishSoon" : "shop.cancelSoon")}
        undo={() => settle(change, false)} expire={() => settle(change, true)} />)}
    </div>}
  </>;
}

function statusKey(status: OrderStatus, delivery: boolean) {
  if (status === "ready" && delivery) return "shop.dispatch";
  return status === "out_for_delivery" ? "status.out" : "status." + status;
}

function EstimateFields({ range }: { range?: EtaRange }) {
  const t = useTranslations("staff");
  return <div className="range-fields">
    {(["min", "max"] as const).map(k => <label key={k} className="field">{t(k)}
      <input type="number" name={k} min={1} max={1440} required defaultValue={range?.[k]} />
    </label>)}
  </div>;
}

// Suggest the manager's range only inside the open sheet. A normal status
// advance must never publish an unconfirmed pickup time.
export function PickupEstimate({ children }: { children: React.ReactNode }) {
  const { data, error, refresh } = useFeed(staffApi.settings, 0);
  if (!data && !error) return <Skeleton />;
  return <>
    <Failure error={error} retry={refresh} />
    <EstimateFields range={data?.store.defaultEtaTakeaway} />
    {children}
  </>;
}

export function Ticket({ order, pending, locked, act }: {
  order: Order; pending: boolean; locked: boolean; act: (o: Order, change: StatusUpdate) => void;
}) {
  const t = useTranslations();
  const locale = useLocale() as LocaleCode;
  const [open, setOpen] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const delivery = order.mode === "delivery";
  const next = getValidNextStatuses(order.status, order.mode, "staff").find(s => s !== "cancelled");
  const label = next && t("staff.advance." + next);
  const updateTime = <Button cta type="submit" disabled={locked}>{label} · {t("staff.withTime")}</Button>;
  function send(update: StatusUpdate) {
    setOpen(false);
    act(order, update);
  }
  function extra(event: React.FormEvent<HTMLFormElement>, cancel: boolean) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parsed = StatusUpdate.safeParse(cancel ? { status: "cancelled", reason: form.get("reason") } :
      { status: next, etaMinutes: { min: Number(form.get("min")), max: Number(form.get("max")) } });
    setInvalid(!parsed.success);
    if (parsed.success) send(parsed.data);
  }
  return <article className="staff-card compact ticket" data-ticket={order.code}>
    <div className="spread">
      <h3 className="amount"><bdi dir="ltr">{order.code}</bdi></h3>
      <time dateTime={order.createdAt} className="muted">{formatTimeKarachi(order.createdAt, locale)}</time>
    </div>
    <p>{t(statusKey(order.status, delivery))}</p>
    <p className="muted">{t("common." + order.mode)} · {t("staff.cash")} <bdi dir="ltr">{formatPrice(order.pricing.total, locale)}</bdi></p>
    {order.lines.map(line => <div key={line.lineId}>
      <strong>{line.quantity} × {locale === "ur" && line.itemNameUr || line.itemNameEn}</strong>
      {Object.values(line.selected).flat().length > 0 && <p><bdi>{Object.values(line.selected).flat().join(", ")}</bdi></p>}
      {line.forWhom && <p dir="auto">{line.forWhom}</p>}
      {line.note && <p className="written ticket-note" dir="auto">{line.note}</p>}
    </div>)}
    {order.orderNote && <div className="ticket-note">
      <strong className="controls"><NotebookPen size={18} aria-hidden />{t("shop.instructions")}</strong>
      <p className="written" dir="auto">{order.orderNote}</p>
    </div>}
    {order.mode === "delivery" && <div className="ticket-note">
      <strong className="controls"><MapPin size={18} aria-hidden />{t("staff.directions")}</strong>
      <p><bdi dir="ltr">{order.address.sector.toUpperCase()}</bdi> · <bdi>{[order.address.block, order.address.line1].filter(Boolean).join(", ")}</bdi></p>
      {order.address.landmark && <p className="written" dir="auto">{order.address.landmark}</p>}
      {order.address.gateNote && <p className="written" dir="auto">{order.address.gateNote}</p>}
    </div>}
    {order.cancelReason && <p dir="auto">{order.statusHistory.at(-1)?.by === "customer"
      && order.cancelReason === "Cancelled by customer" ? t("staff.customerCancelled") : order.cancelReason}</p>}
    {next && <>
      <Button cta data-advance={next} disabled={locked} pending={pending} aria-label={label + " " + order.code}
        onClick={() => send({ status: next })}>{label}</Button>
      <Button variant="outline" disabled={locked} aria-haspopup="dialog" onClick={() => { setOpen(true); setInvalid(false); }}>
        {t("staff.more")}
      </Button>
      <Sheet title={order.code} open={open} onClose={() => setOpen(false)}>
        <p><bdi>{order.contact.name}</bdi> · <bdi dir="ltr">{formatPkMobileDisplay(order.contact.phone)}</bdi></p>
        <form className="compact" onSubmit={e => extra(e, false)}>
          <h3 className="heading">{t("staff.estimate")}</h3>
          {order.etaMinutes ? <><EstimateFields range={order.etaMinutes} />{updateTime}</> :
            <PickupEstimate>{updateTime}</PickupEstimate>}
        </form>
        {invalid && <p className="notice warning" role="alert">{t("staff.invalid")}</p>}
        <form className="compact" onSubmit={e => extra(e, true)}>
          <label className="field">{t("staff.reason")}
            <textarea name="reason" required minLength={2} maxLength={160} dir="auto" />
          </label>
          <Button type="submit" variant="danger" disabled={locked}>{t("common.cancelOrder")}</Button>
        </form>
      </Sheet>
    </>}
  </article>;
}
