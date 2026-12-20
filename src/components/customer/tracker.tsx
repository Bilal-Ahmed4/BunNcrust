"use client";

import { useEffect, useState } from "react";
import { Check, Circle, CircleDot, CircleX, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/feedback/states";
import { UndoToast } from "@/components/feedback/undo";
import { formatTimeKarachi } from "@/lib/format/time";
import { canCustomerCancel, getTrackerSteps, isTerminalOrderStatus } from "@/lib/order-state";
import { OrderingError, orderingApi } from "@/lib/api/client";
import { OrderId, type OrderStatus, type PublicOrder } from "@/types/order";
import { Estimate, Nav, Page, useShop } from "./shared";
import { Summary } from "./summary";

export function Tracker({ id }: { id: string }) {
  const { session, locale, t, ready, network } = useShop();
  const receipt = session.receipts.find(o => o.id === id);
  const [live, setLive] = useState<PublicOrder>();
  const [failure, setFailure] = useState("");
  const [cancelFailure, setCancelFailure] = useState("");
  const [retry, setRetry] = useState(0);
  const [cancel, setCancel] = useState<"idle" | "undo" | "sending">("idle");
  const order = live ?? receipt;
  const terminal = !!order && isTerminalOrderStatus(order.status);
  const valid = OrderId.safeParse(id).success;
  useEffect(() => {
    if (!valid || terminal || cancel === "sending" || network === "offline") return;
    let active = true;
    let pending = false;
    const poll = async () => {
      if (pending || document.hidden) return;
      pending = true;
      try {
        const data = await orderingApi.order(id);
        if (active) { setLive(data); setFailure(""); }
      } catch (err) {
        if (active) setFailure(err instanceof OrderingError ? err.error.message : "shop.trackingError");
      } finally { pending = false; }
    };
    void poll();
    const timer = window.setInterval(poll, 4000);
    return () => { active = false; window.clearInterval(timer); };
  }, [cancel, id, retry, valid, network, terminal]);

  async function confirmCancellation() {
    setCancel("sending");
    try {
      setLive(await orderingApi.cancelOrder(id));
    } catch (err) {
      setCancelFailure(err instanceof OrderingError ? err.error.message : "shop.cancelError");
    } finally { setCancel("idle"); }
  }
  if (!valid) return <Page back="" tracking><h1 className="title">{t("error.NOT_FOUND")}</h1></Page>;
  const problem = failure && <div role="alert" className="notice warning">
    {t(failure)}<Button variant="outline" onClick={() => setRetry(v => v + 1)}>{t("common.retry")}</Button>
  </div>;
  if (!ready || !order) return <Page back="" tracking>{problem || <Skeleton />}</Page>;
  const { status, mode, etaMinutes, createdAt } = order;
  const statusName = (s: OrderStatus) => s === "ready" && mode === "delivery" ? t("shop.dispatch") :
    t("status." + (s === "out_for_delivery" ? "out" : s));
  const arrival = (minutes: number) => formatTimeKarachi(new Date(Date.parse(createdAt) + minutes * 60000).toISOString(), locale);
  const steps = status === "cancelled" ? order.statusHistory.map(h => h.status) : getTrackerSteps(mode);
  const canCancel = canCustomerCancel(status);
  return <Page tracking footer={<>
    {canCancel && cancel === "undo" && <UndoToast message={t("shop.cancelSoon")}
      undo={() => setCancel("idle")} expire={confirmCancellation} />}
    <Nav cta href="">{t("shop.return")}</Nav>
  </>}>
    <h1 className="title" aria-live="polite">{statusName(status)}</h1>
    <p data-code="">{t("shop.code")} · <bdi dir="ltr">{order.code}</bdi></p>
    {problem}
    {!terminal && <section className="estimate compact">
      <h2 className="muted">{t("common.eta")} · {t("shop.demo")}</h2>
      <div className="amount big"><Estimate eta={etaMinutes} /></div>
      {etaMinutes && <p><bdi>{arrival(etaMinutes.min)} – {arrival(etaMinutes.max)}</bdi></p>}
    </section>}
    <p className="muted">{t("shop.timeline")}</p>
    <ol className="compact">
      {steps.map(step => {
        const at = order.statusHistory.find(h => h.status === step)?.at;
        const Icon = step === "cancelled" ? CircleX : status === step ? CircleDot : at ? Check : Circle;
        return <li key={step} className="controls stage" aria-current={status === step ? "step" : undefined}>
          <span><Icon aria-hidden size={22} /></span>{statusName(step)}
          {at && <time className="muted" dateTime={at}>{formatTimeKarachi(at, locale)}</time>}
        </li>;
      })}
    </ol>
    {cancelFailure && <p className="notice warning" role="alert">{t(cancelFailure)}</p>}
    {canCancel && <Button variant="danger" data-action="cancel" pending={cancel === "sending"}
      disabled={cancel !== "idle" || network === "offline"} onClick={() => { setCancelFailure(""); setCancel("undo"); }}>
      {t("common.cancelOrder")}</Button>}
    <Summary order={order} details={receipt} final />
    <p className="muted">{t("shop.disclaimer")}</p>
    <Button variant="outline" onClick={() => window.print()}><Printer size={18} aria-hidden />{t("shop.print")}</Button>
    <Nav href="/orders">{t("shop.history")}</Nav>
  </Page>;
}
