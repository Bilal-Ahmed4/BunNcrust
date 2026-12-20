"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format/money";
import type { CartLine } from "@/types/order";
import { Money, useShop } from "./shared";

export function groupTotals(lines: CartLine[], prices: number[]) {
  const groups = new Map<string, number>();
  lines.forEach((line, i) => {
    const name = line.forWhom?.trim() || "";
    groups.set(name, (groups.get(name) ?? 0) + prices[i]!);
  });
  return Array.from(groups);
}

export function Groups({ lines, prices }: { lines: CartLine[]; prices: number[] }) {
  const { t, locale } = useShop();
  const [copied, setCopied] = useState<boolean>();
  if (!lines.some(l => l.forWhom?.trim())) return null;
  const groups = groupTotals(lines, prices);
  const text = [t("shop.split"), ...groups.map(([name,total]) =>
    (name || t("shop.unassigned")) + " · " + formatPrice(total,locale))].join("\n");
  return <section className="receipt-card compact">
    <h2 className="heading">{t("shop.split")}</h2>
    {groups.map(([name,total]) => <p key={name} className="spread">
      <bdi>{name || t("shop.unassigned")}</bdi><Money value={total} /></p>)}
    <Button variant="outline" onClick={async () => {
      try { await navigator.clipboard.writeText(text); setCopied(true); }
      catch { setCopied(false); }
    }}>{t("shop.copy")}</Button>
    {copied && <p role="status">{t("shop.copied")}</p>}
    {copied === false && <label className="field">{t("shop.selectCopy")}
      <textarea readOnly value={text} onFocus={e => e.target.select()} /></label>}
  </section>;
}
