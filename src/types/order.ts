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
  lineId: z.string().trim().min(1),
  itemId: z.string().min(1),
  quantity: z.number().int().min(1).max(20),
  selected: z.record(z.string().min(1), z.array(z.string().min(1))),
  note: z.string().max(140).optional(),
  forWhom: z.string().max(30).optional(),
  unitPriceSeen: Rupees,
});
export type CartLine = z.infer<typeof CartLine>;

export const CartLines = z.array(CartLine).refine(
  (lines) => new Set(lines.map((line) => line.lineId)).size === lines.length,
  "duplicate_line_id"
);
export const OrderNote = z.string().max(140);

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
  sector: z.string().trim().min(1),
  block: z.string().trim().max(160).optional(),
  line1: z.string().trim().min(5).max(160),
  landmark: z.string().trim().max(160).optional(),
  gateNote: z.string().trim().max(160).optional(),
});
export type DeliveryAddress = z.infer<typeof DeliveryAddress>;

export const LocaleCode = z.enum(["en", "ur"]);
export type LocaleCode = z.infer<typeof LocaleCode>;

export const OrderId = z.string().regex(/^[A-Za-z0-9_-]{12,}$/);
export const IdempotencyKey = z.string().uuid().toLowerCase();
export const CancelInput = z.object({ reason: z.string().trim().max(160).optional() }).strict();
export type CancelInput = z.infer<typeof CancelInput>;

const OrderDetails = z.object({
  contact: OrderContact,
  orderNote: OrderNote.optional(),
  paymentMethod: z.literal("cash"),
  locale: LocaleCode,
});

const Submission = OrderDetails.extend({
  lines: CartLines.refine((lines) => lines.length > 0, "empty_cart"),
}).strict();

// Only the final review submits. Stale delivery fields must never reach a pickup ticket.
export const CreateOrderInput = z.discriminatedUnion("mode", [
  Submission.extend({
    mode: z.literal("delivery"),
    address: DeliveryAddress,
    deliveryFeeSeen: Rupees,
  }),
  Submission.extend({ mode: z.literal("takeaway") }),
]);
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
}).refine(({ min, max }) => min <= max, "invalid_eta_range");
export type EtaRange = z.infer<typeof EtaRange>;

export const OrderLineSnapshot = CartLine.extend({
  itemNameEn: z.string().min(1),
  itemNameUr: z.string().min(1).optional(),
  unitPrice: Rupees,
  lineTotal: Rupees,
});
export type OrderLineSnapshot = z.infer<typeof OrderLineSnapshot>;

const Receipt = OrderDetails.extend({
  id: OrderId,
  code: z.string().min(4),
  lines: z.array(OrderLineSnapshot).min(1),
  status: OrderStatus,
  statusHistory: z.array(StatusHistoryEntry).min(1),
  createdAt: z.string().datetime(),
  cancelReason: z.string().max(160).optional(),
});

export const Order = z.discriminatedUnion("mode", [
  Receipt.extend({
    mode: z.literal("delivery"),
    address: DeliveryAddress,
    pricing: OrderPricing,
    etaMinutes: EtaRange,
  }),
  Receipt.extend({
    mode: z.literal("takeaway"),
    address: z.never().optional(),
    pricing: OrderPricing.extend({ deliveryFee: z.literal(0) }),
    etaMinutes: EtaRange.nullable(), // No pickup time until the kitchen confirms it.
  }),
]);
export type Order = z.infer<typeof Order>;

// Explicit projection keeps user-entered text off shared tracker links, including
// line notes, recipient tags, order instructions and cancellation reasons.
export const PublicOrder = Receipt.pick({
  id: true, code: true, status: true, paymentMethod: true, locale: true, createdAt: true,
}).extend({
  mode: FulfilmentMode,
  lines: z.array(OrderLineSnapshot.pick({
    itemId: true, itemNameEn: true, itemNameUr: true, quantity: true, unitPrice: true, lineTotal: true,
  })).min(1),
  statusHistory: z.array(StatusHistoryEntry.omit({ reason: true })).min(1),
  pricing: OrderPricing,
  etaMinutes: EtaRange.nullable(),
});
export type PublicOrder = z.infer<typeof PublicOrder>;
