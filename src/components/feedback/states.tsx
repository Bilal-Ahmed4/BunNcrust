"use client";

import { useTranslations } from "next-intl";
import { AlertCircle, Clock3, PackageOpen, RefreshCw, Store, WifiOff, CircleHelp, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

const variants = {
  empty: [ShoppingBag, "common.emptyCart", "neutral"],
  error: [AlertCircle, "error.generic", "danger"],
  offline: [WifiOff, "states.offline", "warning"],
  priceChanged: [RefreshCw, "error.PRICE_CHANGED", "warning"],
  closed: [Store, "error.STORE_CLOSED", "warning"],
  soldOut: [PackageOpen, "common.soldOut", "danger"],
  pendingPrice: [CircleHelp, "common.priceTbc", "neutral"],
  setup: [Clock3, "app.setupNotice", "neutral"],
} as const;

export function StateMessage({ state, retry }: { state: keyof typeof variants; retry?: () => void }) {
  const t = useTranslations();
  const [Icon, key, tone] = variants[state];
  return (
    <div className={`notice ${tone}`}>
      <div className="notice-text" role={state === "error" ? "alert" : "status"}>
        <Icon aria-hidden size={22} />
        <p>{t(key)}</p>
      </div>
      {retry && <Button variant="outline" onClick={retry}>{t("common.retry")}</Button>}
    </div>
  );
}

export function Skeleton() {
  const t = useTranslations("states");
  return (
    <div role="status" className="stack">
      <span className="sr-only">{t("loading")}</span>
      {[0, 1, 2].map((n) => <div className="skeleton" aria-hidden key={n} />)}
    </div>
  );
}
