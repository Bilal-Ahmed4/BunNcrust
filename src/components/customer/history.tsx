"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { UndoToast } from "@/components/feedback/undo";
import { reorder } from "@/stores/customer";
import { Money, Nav, Page, useShop } from "./shared";

export function History() {
  const { device, forget, cart, session, path, locale, t, edit } = useShop();
  const [clearing, setClearing] = useState(false);
  const [cleared, setCleared] = useState(false);
  const router = useRouter();
  return <Page back="" footer={clearing ? <UndoToast message={t("shop.forgetSoon")} undo={() => setClearing(false)}
    expire={() => { setCleared(!!forget()); setClearing(false); }} /> : <Nav cta href="">{t("shop.return")}</Nav>}>
    <h1 className="title">{t("shop.history")}</h1>
    <p className="muted">{t("shop.local")}</p>
    {!device.history.length && <p role="status">{t("shop.noHistory")}</p>}
    {device.history.map(order => <article className="receipt-card compact" key={order.id}>
      <h2 className="heading"><bdi dir="ltr">{order.code}</bdi> · {t("common." + order.mode)}</h2>
      <p className="muted">{new Intl.DateTimeFormat(locale + "-PK", {
        timeZone: "Asia/Karachi", dateStyle: "medium", numberingSystem: "latn",
      }).format(new Date(order.createdAt))}</p>
      {order.lines.map(line => <p key={line.lineId}>{line.quantity} × {locale === "ur" && line.itemNameUr || line.itemNameEn}</p>)}
      <p className="amount"><Money value={order.pricing.total} /></p>
      <div className="controls">
        <Nav href={"/order/" + order.id}>{t("shop.track")}</Nav>
        <Button cta disabled={clearing} data-action="reorder" onClick={() => {
          edit(reorder(session, order));
          router.push(path("/checkout"));
        }}>{t(cart.lines.length ? "shop.merge" : "shop.reorder")}</Button>
      </div>
    </article>)}
    <Button variant="danger" disabled={clearing} data-action="forget" onClick={() => { setCleared(false); setClearing(true); }}>
      {t("shop.forget")}
    </Button>
    {cleared && <p role="status">{t("shop.cleared")}</p>}
  </Page>;
}
