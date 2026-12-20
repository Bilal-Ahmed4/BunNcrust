"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/feedback/states";
import { staffApi } from "@/lib/api/staff";
import { formatPrice } from "@/lib/format/money";
import type { LocaleCode } from "@/types/order";
import type { Metrics } from "@/types/staff";
import { Failure, useFeed } from "./shared";

export function Today() {
  const [range, setRange] = useState<Metrics["range"]>("today");
  const locale = useLocale() as LocaleCode;
  const t = useTranslations();
  const load = useCallback(() => staffApi.metrics(range), [range]);
  const { data, error, refresh } = useFeed(load, 15000);
  const count = data?.days.reduce((n, d) => n + d.count, 0) ?? 0;
  return <>
    <div className="controls">
      {(["today", "7d"] as const).map(key => <Button key={key} variant="outline" aria-pressed={range === key}
        onClick={() => setRange(key)}>{t("staff." + key)}</Button>)}
    </div>
    <Failure error={error} retry={refresh} />
    {!data && !error && <Skeleton />}
    {data && <>
      <p role="status">{count ? t("staff.results", { count }) : t("gallery.none")}</p>
      <p className="muted">{t("staff.totals")}</p>
      <div className="staff-card table-wrap" tabIndex={0} role="region" aria-label={t("staff.today")}>
        <table>
          <caption>{t("staff." + range)}</caption>
          <thead><tr>{["date", "orders", "completed", "cancelled", "value"].map(k =>
            <th scope="col" key={k}>{t("staff." + k)}</th>)}</tr></thead>
          <tbody>{data.days.map(day => <tr key={day.date}>
            <th scope="row"><bdi dir="ltr">{day.date}</bdi></th><td>{day.count}</td>
            <td>{day.completed}</td><td>{day.cancelled}</td><td><bdi dir="ltr">{formatPrice(day.value, locale)}</bdi></td>
          </tr>)}</tbody>
        </table>
      </div>
    </>}
  </>;
}
