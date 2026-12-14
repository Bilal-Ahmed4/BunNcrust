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
    const pickedIds = selected[group.id] ?? [];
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
    const defaultChoice = group.choices.find((c) => c.isDefault);

    for (const cid of pickedIds) {
      const choice = choiceMap.get(cid);
      if (!choice || !choice.available) {
        return { ok: false, reason: "option_unavailable", groupId: group.id };
      }
      // basePrice already includes default choice; apply delta relative to default if single-choice
      const defaultDelta =
        group.kind === "single" && defaultChoice ? defaultChoice.priceDelta : 0;
      unitPrice += choice.priceDelta - defaultDelta;
    }
  }

  for (const groupId of Object.keys(selected)) {
    if (!groupById.has(groupId) && (selected[groupId]?.length ?? 0) > 0) {
      return { ok: false, reason: "unknown_option_group", groupId };
    }
  }

  if (!Number.isInteger(unitPrice) || unitPrice < 0) {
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
  checkPriceChanges?: boolean;
}): PricingResult {
  const { lines, menuItems, store, mode, sectorId, checkPriceChanges = true } = params;

  if (!store.isOpen) {
    return { ok: false, code: "STORE_CLOSED", details: {} };
  }

  const itemMap = new Map<string, MenuItem>(menuItems.map((item) => [item.id, item]));
  const snapshots: OrderLineSnapshot[] = [];
  const priceChanges: Array<{ itemId: string; seen: number; current: number }> = [];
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

    if (!item.available || item.priceTBC) {
      return {
        ok: false,
        code: "ITEM_SOLD_OUT",
        details: {
          itemId: item.id,
          itemNameEn: item.name.en,
          priceTBC: item.priceTBC,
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
        itemId: item.id,
        seen: line.unitPriceSeen,
        current: computed.unitPrice,
      });
    }

    const lineTotal = computed.unitPrice * line.quantity;
    subtotal += lineTotal;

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
