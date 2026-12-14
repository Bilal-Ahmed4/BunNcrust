import type { LocaleCode } from "@/types/order";

const enNumberFormat = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
  numberingSystem: "latn",
});

const urNumberFormat = new Intl.NumberFormat("ur-PK", {
  maximumFractionDigits: 0,
  numberingSystem: "latn",
});

/**
 * Format whole Pakistani Rupees with Western digits (`0-9`) in both `en` and `ur`.
 * Example: 1350 -> "Rs 1,350"
 */
export function formatPrice(rupees: number, locale: LocaleCode = "en"): string {
  const safe = Math.max(0, Math.round(rupees));
  const formatter = locale === "ur" ? urNumberFormat : enNumberFormat;
  return `Rs ${formatter.format(safe)}`;
}
