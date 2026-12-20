"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useStore } from "zustand";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { ArrowLeft, Clock3 } from "lucide-react";
import { createCustomerStore } from "@/stores/customer";
import { CustomerShell } from "@/components/layout/shells";
import { StateMessage, Skeleton } from "@/components/feedback/states";
import { UndoToast } from "@/components/feedback/undo";
import { formatPrice } from "@/lib/format/money";
import type { L10n } from "@/types/menu";
import type { EtaRange, LocaleCode } from "@/types/order";

const Context = createContext<ReturnType<typeof createCustomerStore> | null>(null);

export function CustomerProvider({ children }: { children: ReactNode }) {
  const [actions] = useState(createCustomerStore);
  useEffect(() => {
    actions.hydrate();
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      void navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
    const refresh = () => { if (!document.hidden) void actions.refresh(); };
    refresh();
    const timer = window.setInterval(() => { if (!document.hidden) void actions.poll(); }, 4000);
    const events = ["focus", "online", "offline", "visibilitychange"];
    events.forEach(event => window.addEventListener(event, refresh));
    return () => {
      window.clearInterval(timer);
      events.forEach(event => window.removeEventListener(event, refresh));
    };
  }, [actions]);
  return <Context.Provider value={actions}>{children}</Context.Provider>;
}

export function useShop() {
  const actions = useContext(Context);
  if (!actions) throw new Error("Missing CustomerProvider");
  const state = useStore(actions.store);
  const locale = useLocale() as LocaleCode;
  const t = useTranslations();
  return {
    ...actions, ...state, locale, t, cart: state.session.cart,
    label: (name: L10n) => name[locale] ?? name.en,
    path: (path: string) => "/" + locale + path,
  };
}

export function Money({ value }: { value: number }) {
  const locale = useLocale() as LocaleCode;
  return <bdi dir="ltr">{formatPrice(value, locale)}</bdi>;
}

export function Nav({ href, children, cta, name }: {
  href: string; children: ReactNode; cta?: boolean; name?: string;
}) {
  const locale = useLocale();
  return <Link href={"/" + locale + href} className={cta ? "control primary" : "control plain"}
    aria-label={name} data-critical="" data-cta={cta || undefined}>{children}</Link>;
}

export function Page({ children, footer, back, immediate, reviewing, tracking }: {
  children: ReactNode; footer?: ReactNode; back?: string; immediate?: boolean; reviewing?: boolean; tracking?: boolean;
}) {
  const { t, session, network, refresh, ready, removals, restore, unsaved, store } = useShop();
  const last = removals.at(-1);
  const waiting = !ready && !immediate;
  const locked = session.review?.attempted && !reviewing;
  const navigation = back !== undefined && !locked &&
    <nav className="back"><Nav href={back}><ArrowLeft size={18} className="directional" aria-hidden />{t("shop.back")}</Nav></nav>;
  const undo = last && !session.review?.attempted &&
    <UndoToast key={last.line.lineId} message={t("common.removed")} expire={() => restore(false)} undo={() => restore(true)} />;
  return <CustomerShell back={navigation}
    footer={!waiting && !locked && (footer || undo) && <div className="compact">{undo}{footer}</div>}>
    {unsaved && <p className="notice warning" role="alert">{t("shop.unsaved")}</p>}
    {network === "offline" && <StateMessage state="offline" retry={refresh} />}
    {!tracking && network === "error" && <StateMessage state="error" retry={refresh} />}
    {!tracking && !store.isOpen && <StateMessage state="closed" retry={refresh} />}
    {waiting ? <Skeleton /> : locked ? <>
      <h1 className="title">{t("shop.pending")}</h1>
      <Nav cta href="/checkout/review">{t("review.title")}</Nav>
    </> : children}
  </CustomerShell>;
}

export function Estimate({ eta }: { eta: EtaRange | null }) {
  const t = useTranslations();
  return <span className="controls"><Clock3 aria-hidden size={18} />
    {eta ? t("shop.minutes", { min: eta.min, max: eta.max }) : t("shop.pickup")}</span>;
}

export function Note({ id, value = "", change }: { id: "kitchen" | "whole"; value?: string; change: (v: string) => void }) {
  const t = useTranslations("shop");
  return <div className="field">
    <label htmlFor={id}>{t(id)}</label>
    <textarea dir="auto" rows={2} id={id} maxLength={140} value={value} onChange={e => change(e.target.value)} />
    <span className="muted"><bdi dir="ltr">{value.length} / 140</bdi></span>
  </div>;
}
