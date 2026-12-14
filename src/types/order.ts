import { z } from "zod";
import { Rupees } from "./menu";

export const FulfilmentMode = z.enum(["takeaway", "delivery"]);
export type FulfilmentMode = z.infer<typeof FulfilmentMode>;

export const OrderStatus = z.enum([
  "received",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
  "completed",
  "cancelled",
]);
export type OrderStatus = z.infer<typeof OrderStatus>;

export const CartLine = z.object({
  lineId: z.string().min(1),
  itemId: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
  selected: z.record(z.string(), z.array(z.string())),
  note: z.string().max(140).optional(),
  forWhom: z.string().max(30).optional(),
  unitPriceSeen: Rupees,
});
export type CartLine = z.infer<typeof CartLine>;

export const PkMobile = z
  .string()
  .transform((s) => s.replace(/[\s-]/g, ""))
  .refine((s) => /^(?:\+92|0092|92|0)?3\d{9}$/.test(s), "invalid_pk_mobile")
  .transform((s) => "+92" + s.replace(/^(?:\+92|0092|92|0)/, ""));
export type PkMobile = z.infer<typeof PkMobile>;

export const OrderContact = z.object({
  name: z.string().trim().min(2).max(60),
  phone: PkMobile,
});
export type OrderContact = z.infer<typeof OrderContact>;

export const DeliveryAddress = z.object({
  sector: z.string().min(1),
  line1: z.string().trim().min(5).max(160),
  landmark: z.string().trim().max(80).optional(),
});
export type DeliveryAddress = z.infer<typeof DeliveryAddress>;

export const LocaleCode = z.enum(["en", "ur"]);
export type LocaleCode = z.infer<typeof LocaleCode>;

export const CreateOrderInput = z
  .object({
    mode: FulfilmentMode,
    lines: z.array(CartLine).min(1),
    contact: OrderContact,
    address: DeliveryAddress.optional(),
    paymentMethod: z.literal("cash"),
    locale: LocaleCode,
  })
  .refine((v) => v.mode === "takeaway" || Boolean(v.address), {
    path: ["address"],
    message: "address_required_for_delivery",
  });
export type CreateOrderInput = z.infer<typeof CreateOrderInput>;

export const StatusHistoryEntry = z.object({
  status: OrderStatus,
  at: z.string().datetime(),
  by: z.enum(["system", "customer", "staff"]),
  reason: z.string().max(160).optional(),
});
export type StatusHistoryEntry = z.infer<typeof StatusHistoryEntry>;

export const OrderPricing = z.object({
  subtotal: Rupees,
  deliveryFee: Rupees,
  total: Rupees,
});
export type OrderPricing = z.infer<typeof OrderPricing>;

export const EtaRange = z.object({
  min: z.number().int().positive(),
  max: z.number().int().positive(),
});
export type EtaRange = z.infer<typeof EtaRange>;

export const OrderLineSnapshot = CartLine.extend({
  itemNameEn: z.string().min(1),
  itemNameUr: z.string().min(1).optional(),
  unitPrice: Rupees,
  lineTotal: Rupees,
});
export type OrderLineSnapshot = z.infer<typeof OrderLineSnapshot>;

export const Order = z.object({
  id: z.string().min(12),
  code: z.string().min(4),
  mode: FulfilmentMode,
  lines: z.array(OrderLineSnapshot).min(1),
  contact: OrderContact,
  address: DeliveryAddress.optional(),
  paymentMethod: z.literal("cash"),
  locale: LocaleCode,
  status: OrderStatus,
  statusHistory: z.array(StatusHistoryEntry).min(1),
  pricing: OrderPricing,
  etaMinutes: EtaRange,
  createdAt: z.string().datetime(),
  cancelReason: z.string().max(160).optional(),
});
export type Order = z.infer<typeof Order>;

/** Public order view with contact/address redacted for shared status links (§7.3). */
export const PublicOrder = Order.omit({ contact: true, address: true }).extend({
  contactName: z.string().min(1),
});
export type PublicOrder = z.infer<typeof PublicOrder>;
