import { z } from "zod";
import { L10n, Rupees } from "./menu";
import { EtaRange } from "./order";

export const DeliveryZone = z.object({
  id: z.string().min(1),
  name: L10n,
  fee: Rupees,
  minOrder: Rupees,
  available: z.boolean().default(true),
  confirmationNote: z.string().optional(),
});
export type DeliveryZone = z.infer<typeof DeliveryZone>;

export const OpeningHours = z.object({
  daysLabel: L10n,
  opensAt: z.string().min(1),
  closesAt: z.string().min(1),
  confirmationNote: z.string().optional(),
});
export type OpeningHours = z.infer<typeof OpeningHours>;

export const Store = z.object({
  name: z.string().min(1),
  isOpen: z.boolean(),
  hours: OpeningHours,
  defaultEtaTakeaway: EtaRange,
  defaultEtaDelivery: EtaRange,
  deliveryZones: z.array(DeliveryZone).min(1).refine(
    (zones) => new Set(zones.map((zone) => zone.id)).size === zones.length,
    "duplicate_zone_id"
  ),
  paymentMethods: z.array(z.literal("cash")).min(1),
  confirmationNote: z.string().optional(),
});
export type Store = z.infer<typeof Store>;

export const StaffRole = z.enum(["manager", "counter"]);
export type StaffRole = z.infer<typeof StaffRole>;

export const StaffUser = z.object({
  id: z.string().min(1),
  role: StaffRole,
  label: z.string().min(1),
});
export type StaffUser = z.infer<typeof StaffUser>;
