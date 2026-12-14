/**
 * Format normalized `+923XXXXXXXXX` mobile number for readable display: `03XX XXXXXXX`.
 */
export function formatPkMobileDisplay(normalizedPhone: string): string {
  const digits = normalizedPhone.replace(/[^\d]/g, "");
  if (digits.startsWith("92") && digits.length === 12) {
    const local = "0" + digits.slice(2);
    return `${local.slice(0, 4)} ${local.slice(4)}`;
  }
  if (digits.startsWith("03") && digits.length === 11) {
    return `${digits.slice(0, 4)} ${digits.slice(4)}`;
  }
  return normalizedPhone;
}
