import { z } from "zod";
import { Rupees } from "./menu";
import { EtaRange, Order, OrderStatus } from "./order";
import { Store } from "./store";

// Gate D request/response contracts. No staff endpoint is exposed without auth.
export const StaffLogin = z.object({ pin: z.string().regex(/^\d{4,8}$/) }).strict();
export const OrderListQuery = z.object({
  status: OrderStatus.optional(),
  view: z.enum(["active", "history"]).optional(),
  q: z.string().trim().max(80).optional(),
  sort: z.enum(["oldest", "newest"]).default("oldest"),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
}).strict();
export const OrderList = z.object({
  orders: z.array(Order),
  total: z.number().int().nonnegative(),
});
export const StatusUpdate = z.object({
  status: OrderStatus,
  expectedStatus: OrderStatus.optional(),
  reason: z.string().trim().min(2).max(160).optional(),
  etaMinutes: EtaRange.refine(range => range.max <= 1440).optional(),
}).strict().refine((data) => data.status !== "cancelled" || !!data.reason, {
  path: ["reason"], message: "staff_cancel_reason_required",
});
export const ItemUpdate = z.object({
  available: z.boolean(),
  basePrice: Rupees.positive().optional(),
}).strict();
export const MetricsRange = z.enum(["today", "7d"]);

export const Metrics = z.object({
  range: MetricsRange,
  days: z.array(z.object({
    date: z.string().date(), count: z.number().int().nonnegative(),
    completed: z.number().int().nonnegative(), cancelled: z.number().int().nonnegative(),
    value: Rupees,
  })),
});
export type Metrics = z.infer<typeof Metrics>;
export type StatusUpdate = z.infer<typeof StatusUpdate>;
export type ItemUpdate = z.infer<typeof ItemUpdate>;
export type OrderList = z.infer<typeof OrderList>;

const clock = /^(?:[01]\d|2[0-3]):[0-5]\d$|^(?:0?[1-9]|1[0-2]):[0-5]\d [AP]M$/;
export function clock24(value: string) {
  const parts = /^(\d{1,2}):(\d{2}) ([AP]M)$/.exec(value);
  if (!parts) return value;
  const hour = (Number(parts[1]) % 12) + (parts[3] === "PM" ? 12 : 0);
  return String(hour).padStart(2, "0") + ":" + parts[2];
}

export const Settings = Store.strict().refine(s =>
  clock.test(s.hours.opensAt) && clock.test(s.hours.closesAt) &&
  clock24(s.hours.opensAt) !== clock24(s.hours.closesAt) && s.defaultEtaDelivery.max <= 1440 &&
  s.defaultEtaTakeaway.max <= 1440, "invalid_hours_or_eta");

export function itemRevision(item: { available: boolean; basePrice: number }) {
  return '"' + Number(item.available) + "-" + item.basePrice + '"';
}
