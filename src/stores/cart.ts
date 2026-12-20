import { z } from "zod";
import { CartLines, FulfilmentMode, OrderNote } from "@/types/order";

// Locale-independent draft shape for Zustand hydration. Keep checkout contact
// and delivery fields outside the cart, and resolve item labels from the menu.
export const CartDraft = z.object({
  lines: CartLines.default([]),
  selectedItemId: z.string().min(1).optional(),
  mode: FulfilmentMode.optional(),
  orderNote: OrderNote.optional(),
}).strict();
export type CartDraft = z.infer<typeof CartDraft>;
