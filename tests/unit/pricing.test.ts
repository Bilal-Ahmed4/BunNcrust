import { describe, expect, it } from "vitest";
import { MENU_SEED } from "@/data/menu.seed";
import { STORE_SEED } from "@/data/store.seed";
import { calculateOrderPricing, computeItemUnitPrice } from "@/lib/pricing";
import type { MenuItem } from "@/types/menu";

describe("pricing engine", () => {
  it("computes takeaway totals using integer PKR", () => {
    const result = calculateOrderPricing({
      lines: [
        {
          lineId: "line-1",
          itemId: "behari-kabab-pizza",
          quantity: 2,
          selected: {},
          unitPriceSeen: 1350,
        },
      ],
      menuItems: MENU_SEED.items,
      store: STORE_SEED,
      mode: "takeaway",
    });

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.pricing).toEqual({
        subtotal: 2700,
        deliveryFee: 0,
        total: 2700,
      });
    }
  });

  it("calculates the captured Cheese Crust sizes without double charging the base", () => {
    const cheese = MENU_SEED.items.find(item => item.id === "cheese-crust-pizza")!;
    for (const [size, price] of [["regular", 1450], ["large", 2050], ["extra-large", 3050]] as const) {
      expect(computeItemUnitPrice(cheese, { size: [size] })).toEqual({ ok: true, unitPrice: price });
    }
    expect(computeItemUnitPrice(cheese, {}).ok).toBe(false);
  });

  it("keeps the captured Deal For 2 included flavours within its bundle price", () => {
    const deal = MENU_SEED.items.find(item => item.id === "deal-for-2")!;
    for (const pizza of ["fajita", "tikka", "supreme", "tandori", "hot-spicy"]) {
      for (const pasta of ["crunchy-chicken-pasta", "creamy-pasta"]) {
        expect(computeItemUnitPrice(deal, { "pizza-flavor": [pizza], "pasta-flavor": [pasta] })).toEqual({ ok: true, unitPrice: 1549 });
      }
    }
    expect(computeItemUnitPrice(deal, { "pizza-flavor": ["supreme"] }).ok).toBe(false);
  });

  it("blocks priceTBC items from ordering", () => {
    const tbcItem = MENU_SEED.items.find((i) => i.priceTBC);
    expect(tbcItem).toBeDefined();

    const unit = computeItemUnitPrice(tbcItem!, {});
    expect(unit.ok).toBe(false);

    const order = calculateOrderPricing({
      lines: [
        {
          lineId: "line-tbc",
          itemId: tbcItem!.id,
          quantity: 1,
          selected: {},
          unitPriceSeen: 0,
        },
      ],
      menuItems: MENU_SEED.items,
      store: STORE_SEED,
      mode: "takeaway",
    });

    expect(order.ok).toBe(false);
    if (!order.ok) {
      expect(order.code).toBe("VALIDATION");
      expect(order.details.reason).toBe("price_tbc");
    }
  });

  it("detects PRICE_CHANGED when client unitPriceSeen differs", () => {
    const result = calculateOrderPricing({
      lines: [
        {
          lineId: "line-1",
          itemId: "behari-kabab-pizza",
          quantity: 1,
          selected: {},
          unitPriceSeen: 1200,
        },
      ],
      menuItems: MENU_SEED.items,
      store: STORE_SEED,
      mode: "takeaway",
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("PRICE_CHANGED");
    }
  });

  it("enforces delivery zone and minimum order", () => {
    const cheapItem: MenuItem = {
      id: "test-fries",
      categoryId: "some-what-special-pizza",
      name: { en: "Test Fries" },
      basePrice: 300,
      priceTBC: false,
      tags: [],
      optionGroups: [],
      available: true,
      sortOrder: 99,
      source: { note: "unit test fixture", verifiedOn: "2026-12-14" },
    };

    const belowMin = calculateOrderPricing({
      lines: [
        {
          lineId: "l1",
          itemId: "test-fries",
          quantity: 1,
          selected: {},
          unitPriceSeen: 300,
        },
      ],
      menuItems: [cheapItem],
      store: STORE_SEED,
      mode: "delivery",
      sectorId: "h-13",
    });

    expect(belowMin.ok).toBe(false);
    if (!belowMin.ok) {
      expect(belowMin.code).toBe("BELOW_MINIMUM");
    }

    const outOfZone = calculateOrderPricing({
      lines: [
        {
          lineId: "l1",
          itemId: "behari-kabab-pizza",
          quantity: 1,
          selected: {},
          unitPriceSeen: 1350,
        },
      ],
      menuItems: MENU_SEED.items,
      store: STORE_SEED,
      mode: "delivery",
      sectorId: "unknown-sector",
    });

    expect(outOfZone.ok).toBe(false);
    if (!outOfZone.ok) {
      expect(outOfZone.code).toBe("OUT_OF_ZONE");
    }
  });

  it("blocks ordering when store is closed", () => {
    const result = calculateOrderPricing({
      lines: [
        {
          lineId: "l1",
          itemId: "behari-kabab-pizza",
          quantity: 1,
          selected: {},
          unitPriceSeen: 1350,
        },
      ],
      menuItems: MENU_SEED.items,
      store: { ...STORE_SEED, isOpen: false },
      mode: "takeaway",
    });

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.code).toBe("STORE_CLOSED");
    }
  });
});
