import { describe, expect, it } from "vitest";
import { formatPrice } from "@/lib/format/money";
import { formatPkMobileDisplay } from "@/lib/format/phone";
import { CreateOrderInput, PkMobile } from "@/types/order";

describe("domain schemas and formatters", () => {
  it("normalizes Pakistani mobile numbers into +92 format", () => {
    expect(PkMobile.parse("0300 1234567")).toBe("+923001234567");
    expect(PkMobile.parse("0300-1234567")).toBe("+923001234567");
    expect(PkMobile.parse("+92 300 1234567")).toBe("+923001234567");
    expect(PkMobile.safeParse("12345").success).toBe(false);
    expect(formatPkMobileDisplay("+923001234567")).toBe("0300 1234567");
  });

  it("requires address for delivery orders but allows omission for takeaway", () => {
    const base = {
      lines: [
        {
          lineId: "l1",
          itemId: "behari-kabab-pizza",
          quantity: 1,
          selected: {},
          unitPriceSeen: 1350,
        },
      ],
      contact: { name: "Hamza", phone: "03001234567" },
      paymentMethod: "cash" as const,
      locale: "en" as const,
    };

    expect(CreateOrderInput.safeParse({ ...base, mode: "takeaway" }).success).toBe(true);
    expect(CreateOrderInput.safeParse({ ...base, mode: "delivery" }).success).toBe(false);
    expect(
      CreateOrderInput.safeParse({
        ...base,
        mode: "delivery",
        deliveryFeeSeen: 100,
        address: { sector: "h-13", line1: "Street 4, House 12, H-13" },
      }).success
    ).toBe(true);
  });

  it("formats PKR with Western digits in both en and ur", () => {
    expect(formatPrice(1350, "en")).toBe("Rs 1,350");
    expect(formatPrice(1350, "ur")).toBe("Rs 1,350");
  });
});
