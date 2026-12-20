import type { MenuItem, OptionGroup, Rupees } from "@/types/menu";
import type { CartLine, FulfilmentMode, OrderLineSnapshot, OrderPricing } from "@/types/order";
import type { DeliveryZone, Store } from "@/types/store";
import type { ApiErrorCode } from "@/types/api";

export interface PricingSuccess {
  ok: true;
  lines: OrderLineSnapshot[];
  pricing: OrderPricing;
  zone?: DeliveryZone;
}

export interface PricingFailure {
  ok: false;
  code: ApiErrorCode;
  details: Record<string, unknown>;
}

export type PricingResult = PricingSuccess | PricingFailure;

/**
 * Compute the authoritative integer-PKR unit price for an item and its selected option choices.
 * Shared identically by client previews and server Route Handlers (§6.3, §7.1).
 */
export function computeItemUnitPrice(
  item: MenuItem,
  selected: Record<string, string[]>
): { ok: true; unitPrice: Rupees } | { ok: false; reason: string; groupId?: string } {
  if (item.priceTBC) {
    return { ok: false, reason: "price_tbc" };
  }

  let unitPrice = item.basePrice;
  const groupById = new Map<string, OptionGroup>(item.optionGroups.map((g) => [g.id, g]));

  for (const group of item.optionGroups) {
    const pickedIds = Object.hasOwn(selected, group.id) ? selected[group.id] ?? [] : [];
    if (new Set(pickedIds).size !== pickedIds.length) {
      return { ok: false, reason: "duplicate_option", groupId: group.id };
    }
    const minRequired = group.required ? Math.max(1, group.min) : group.min;

    if (pickedIds.length < minRequired) {
      return { ok: false, reason: "option_min_not_met", groupId: group.id };
    }
    if (group.kind === "single" && pickedIds.length > 1) {
      return { ok: false, reason: "option_single_exceeded", groupId: group.id };
    }
    if (group.max !== undefined && pickedIds.length > group.max) {
      return { ok: false, reason: "option_max_exceeded", groupId: group.id };
    }

    const choiceMap = new Map(group.choices.map((c) => [c.id, c]));
    // basePrice includes all default choices, including multiple-choice groups.
    for (const choice of group.choices) {
      if (choice.isDefault) unitPrice -= choice.priceDelta;
    }

    for (const cid of pickedIds) {
      const choice = choiceMap.get(cid);
      if (!choice || !choice.available) {
        return { ok: false, reason: "option_unavailable", groupId: group.id };
      }
      unitPrice += choice.priceDelta;
    }
  }

  for (const groupId of Object.keys(selected)) {
    if (!groupById.has(groupId)) {
      return { ok: false, reason: "unknown_option_group", groupId };
    }
  }

  if (!Number.isSafeInteger(unitPrice) || unitPrice < 0) {
    return { ok: false, reason: "invalid_computed_price" };
  }

  return { ok: true, unitPrice };
}

/**
 * Recompute every cart line, subtotal, delivery fee, and total from authoritative menu and store data.
 */
export function calculateOrderPricing(params: {
  lines: CartLine[];
  menuItems: MenuItem[];
  store: Store;
  mode: FulfilmentMode;
  sectorId?: string;
  deliveryFeeSeen?: Rupees;
  checkPriceChanges?: boolean;
}): PricingResult {
  const { lines, menuItems, store, mode, sectorId, checkPriceChanges = true } = params;

  if (!store.isOpen) {
    return { ok: false, code: "STORE_CLOSED", details: {} };
  }

  const itemMap = new Map<string, MenuItem>(menuItems.map((item) => [item.id, item]));
  const snapshots: OrderLineSnapshot[] = [];
  const priceChanges: Array<{ lineId: string; itemId: string; seen: number; current: number }> = [];
  let subtotal = 0;

  for (const line of lines) {
    const item = itemMap.get(line.itemId);
    if (!item) {
      return {
        ok: false,
        code: "NOT_FOUND",
        details: { itemId: line.itemId },
      };
    }

    if (item.priceTBC) {
      return { ok: false, code: "VALIDATION", details: { itemId: item.id, reason: "price_tbc" } };
    }

    if (!item.available) {
      return {
        ok: false,
        code: "ITEM_SOLD_OUT",
        details: {
          itemId: item.id,
          itemNameEn: item.name.en,
        },
      };
    }

    const computed = computeItemUnitPrice(item, line.selected);
    if (!computed.ok) {
      return {
        ok: false,
        code: "VALIDATION",
        details: { itemId: item.id, reason: computed.reason, groupId: computed.groupId },
      };
    }

    if (checkPriceChanges && line.unitPriceSeen !== computed.unitPrice) {
      priceChanges.push({
        lineId: line.lineId,
        itemId: item.id,
        seen: line.unitPriceSeen,
        current: computed.unitPrice,
      });
    }

    const lineTotal = computed.unitPrice * line.quantity;
    subtotal += lineTotal;
    if (!Number.isSafeInteger(subtotal)) {
      return { ok: false, code: "VALIDATION", details: { reason: "invalid_computed_price" } };
    }

    snapshots.push({
      ...line,
      itemNameEn: item.name.en,
      itemNameUr: item.name.ur,
      unitPrice: computed.unitPrice,
      lineTotal,
    });
  }

  if (priceChanges.length > 0) {
    return {
      ok: false,
      code: "PRICE_CHANGED",
      details: { changes: priceChanges },
    };
  }

  let deliveryFee = 0;
  let selectedZone: DeliveryZone | undefined;

  if (mode === "delivery") {
    selectedZone = store.deliveryZones.find((z) => z.id === sectorId && z.available);
    if (!selectedZone) {
      return {
        ok: false,
        code: "OUT_OF_ZONE",
        details: { sectorId: sectorId ?? null },
      };
    }
    if (subtotal < selectedZone.minOrder) {
      return {
        ok: false,
        code: "BELOW_MINIMUM",
        details: {
          subtotal,
          minOrder: selectedZone.minOrder,
          shortfall: selectedZone.minOrder - subtotal,
        },
      };
    }
    deliveryFee = selectedZone.fee;
    if (checkPriceChanges && params.deliveryFeeSeen !== undefined && params.deliveryFeeSeen !== deliveryFee) {
      return {
        ok: false,
        code: "PRICE_CHANGED",
        details: { deliveryFee: { seen: params.deliveryFeeSeen, current: deliveryFee } },
      };
    }
  }

  if (!Number.isSafeInteger(subtotal + deliveryFee)) {
    return { ok: false, code: "VALIDATION", details: { reason: "invalid_computed_price" } };
  }

  return {
    ok: true,
    lines: snapshots,
    pricing: {
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
    },
    zone: selectedZone,
  };
}
