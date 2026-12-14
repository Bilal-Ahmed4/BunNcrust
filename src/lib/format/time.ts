import type { LocaleCode } from "@/types/order";

/**
 * Format an ISO timestamp in `Asia/Karachi` using 12-hour clock and Western digits.
 */
export function formatTimeKarachi(isoDate: string, locale: LocaleCode = "en"): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }
  const intlLocale = locale === "ur" ? "ur-PK-u-nu-latn" : "en-PK-u-nu-latn";
  return new Intl.DateTimeFormat(intlLocale, {
    timeZone: "Asia/Karachi",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}
