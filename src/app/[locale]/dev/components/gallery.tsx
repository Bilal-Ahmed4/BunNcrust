"use client";

import { useEffect, useRef, useState } from "react";
import { Plus, ShoppingBag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { z } from "zod";
import { CustomerShell, StaffShell } from "@/components/layout/shells";
import { Skeleton, StateMessage } from "@/components/feedback/states";
import { UndoToast } from "@/components/feedback/undo";
import { Stepper } from "@/components/cart/stepper";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { formatPrice } from "@/lib/format/money";
import type { MenuItem } from "@/types/menu";

const views = ["customer", "staff", "states"] as const;
const Sample = z.object({
  view: z.enum(views),
  quantity: z.number().int().min(0).max(20),
  removed: z.number().int().min(1).max(20).nullable().default(null),
});
const key = "bnc:gallery";

export function Gallery({ item }: { item: MenuItem }) {
  const t = useTranslations();
  const ur = useLocale() === "ur";
  const name = ur ? item.name.ur ?? item.name.en : item.name.en;
  const [sample, setSample] = useState<z.infer<typeof Sample>>({ view: "customer", quantity: 1, removed: null });
  const [cart, setCart] = useState(false);
  const [hours, setHours] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [retryDone, setRetryDone] = useState(false);
  const itemAction = useRef<HTMLButtonElement>(null);
  const { view, quantity, removed } = sample;
  const total = formatPrice(item.basePrice * quantity, ur ? "ur" : "en");

  useEffect(() => {
    try {
      const saved = Sample.safeParse(JSON.parse(sessionStorage.getItem(key) ?? "null"));
      if (saved.success) setSample(saved.data);
    } catch { /* Storage is optional for the developer preview. */ }
  }, []);

  useEffect(() => {
    if (!retrying) return;
    const timer = window.setTimeout(() => {
      setRetrying(false);
      setRetryDone(true);
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [retrying]);

  function update(change: Partial<typeof sample>) {
    const next = Sample.parse({ ...sample, ...change });
    setSample(next);
    try { sessionStorage.setItem(key, JSON.stringify(next)); } catch { /* Keep the in-memory preview. */ }
  }

  function adjust(count: number) {
    update({ quantity: count, removed: count ? null : quantity });
    if (!count || !quantity) requestAnimationFrame(() => itemAction.current?.focus());
  }

  const navigation = (
    <nav className="gallery-nav" aria-label={t("gallery.title")}>
      <label htmlFor="gallery-view">{t("gallery.title")}</label>
      <select id="gallery-view" data-critical="" value={view}
        onChange={(event) => update({ view: Sample.shape.view.parse(event.target.value) })}>
        {views.map((choice) => <option value={choice} key={choice}>{t("gallery." + choice)}</option>)}
      </select>
    </nav>
  );
  const Shell = view === "staff" ? StaffShell : CustomerShell;
  const summary = (
    <div className="spread">
      <div>
        <p className="muted">{t("quantity.count", { count: quantity })}</p>
        <strong className="heading"><bdi dir="ltr">{total}</bdi></strong>
      </div>
      <Button cta data-action="cart" aria-haspopup="dialog" onClick={() => setCart(true)}>
        <ShoppingBag aria-hidden size={19} />{t("common.viewCart")}
      </Button>
    </div>
  );

  return (
    <Shell navigation={navigation} footer={removed !== null ? (
      <UndoToast message={t("common.removed")} expire={() => update({ removed: null })}
        undo={() => adjust(removed)} />
    ) : view === "customer" && quantity ? summary : null}>
      {view === "customer" && (
        <>
          <h1 className="title">{t("shell.menu")}</h1>
          <section className="stack">
            <h2 className="heading">{t("gallery.example")}</h2>
            <div className="product spread">
              <div>
                <h3 className="item-name">{name}</h3>
                <strong className="amount"><bdi dir="ltr">{formatPrice(item.basePrice)}</bdi></strong>
              </div>
              {quantity ? (
                <Stepper name={name} quantity={quantity} onChange={adjust} decreaseRef={itemAction} />
              ) : (
                <Button ref={itemAction} onClick={() => adjust(1)} aria-label={t("quantity.add", { name })}>
                  <Plus aria-hidden size={20} />{t("common.add")}
                </Button>
              )}
            </div>
            {!quantity && <StateMessage state="empty" />}
          </section>
          <Sheet open={cart} onClose={() => setCart(false)} title={t("common.yourOrder")}>
            <div className="spread">
              <span>{quantity} × {name}</span>
              <strong><bdi dir="ltr">{total}</bdi></strong>
            </div>
            <p className="muted">{t("gallery.sampleOnly")}</p>
            <Button cta onClick={() => setCart(false)}>{t("display.close")}</Button>
          </Sheet>
        </>
      )}
      {view === "staff" && (
        <>
          <div className="controls">
            <Button variant="outline" aria-pressed={!hours} onClick={() => setHours(false)}>{t("gallery.orders")}</Button>
            <Button variant="outline" aria-pressed={hours} onClick={() => setHours(true)}>{t("gallery.hours")}</Button>
            <Button variant="outline" onClick={() => update({ view: "customer" })}>{t("gallery.customer")}</Button>
          </div>
          <h1 className="title">{t(hours ? "gallery.hours" : "gallery.orders")}</h1>
          <p className="muted">{t("gallery.sampleOnly")}</p>
          {hours ? <p role="status" className="notice warning">{t("gallery.unconfirmed")}</p> :
          <div className="lanes">
            {(["new", "preparing", "ready"] as const).map((status) => (
              <section key={status} className="lane stack">
                <h2 className="heading">{t("gallery." + status)}</h2>
                <p>{t("gallery.none")}</p>
              </section>
            ))}
          </div>}
        </>
      )}
      {view === "states" && (
        <>
          <h1 className="title">{t("gallery.states")}</h1>
          <h2 className="heading">{t("states.loading")}</h2>
          <Skeleton />
          <h2 className="heading">{t("gallery.messages")}</h2>
          {retrying ? <Button pending>{t("states.loading")}</Button> : retryDone ?
            <Button variant="outline" onClick={() => setRetryDone(false)}>{t("gallery.reset")}</Button> :
            <StateMessage state="error" retry={() => setRetrying(true)} />}
          {(["empty", "offline", "closed", "pendingPrice", "soldOut", "priceChanged"] as const)
            .map((state) => <StateMessage key={state} state={state} />)}
        </>
      )}
    </Shell>
  );
}
