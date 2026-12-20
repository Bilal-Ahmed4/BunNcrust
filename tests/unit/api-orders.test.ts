import { beforeEach, describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { POST as createOrder } from "@/app/api/orders/route";
import { GET as getOrder } from "@/app/api/orders/[id]/route";
import { POST as cancelOrder } from "@/app/api/orders/[id]/cancel/route";
import { getMemoryRepositoryForTests, getOrderingProvider } from "@/lib/server/repo";

describe("mock orders API route handlers", () => {
  beforeEach(async () => {
    await getMemoryRepositoryForTests().reset();
  });

  it("creates an order idempotently, hides PII on public GET, and enforces cancel rules", async () => {
    const payload = {
      mode: "delivery",
      deliveryFeeSeen: 100,
      lines: [
        {
          lineId: "l1",
          itemId: "behari-kabab-pizza",
          quantity: 1,
          selected: {},
          unitPriceSeen: 1350,
        },
      ],
      contact: { name: "Imran", phone: "03001234567" },
      address: { sector: "h-13", line1: "Office 5, H-13 Islamabad" },
      paymentMethod: "cash",
      locale: "en",
    };

    const req1 = new NextRequest("http://localhost/api/orders", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "idempotency-key": "c97c65be-09a1-4566-923f-59452943fc40",
      },
      body: JSON.stringify(payload),
    });

    const res1 = await createOrder(req1);
    expect(res1.status).toBe(201);
    const created = await res1.json();
    expect(created.pricing.total).toBe(1450);

    // Duplicate submission with same Idempotency-Key returns same order
    const req2 = new NextRequest("http://localhost/api/orders", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "idempotency-key": "c97c65be-09a1-4566-923f-59452943fc40",
      },
      body: JSON.stringify(payload),
    });
    const res2 = await createOrder(req2);
    expect(res2.status).toBe(200);
    const replay = await res2.json();
    expect(replay.id).toBe(created.id);

    // Public GET redacts phone & address
    const getRes = await getOrder(
      new NextRequest(`http://localhost/api/orders/${created.id}`),
      { params: Promise.resolve({ id: created.id }) }
    );
    expect(getRes.status).toBe(200);
    const pub = await getRes.json();
    expect(pub.contactName).toBeUndefined();
    expect(pub.contact).toBeUndefined();
    expect(pub.address).toBeUndefined();

    // Advance order to preparing via staff, then customer cancel must be rejected
    await getOrderingProvider().updateOrderStatusByStaff(created.id, "confirmed");
    await getOrderingProvider().updateOrderStatusByStaff(created.id, "preparing");

    const cancelRes = await cancelOrder(
      new NextRequest(`http://localhost/api/orders/${created.id}/cancel`, {
        method: "POST",
        body: JSON.stringify({ reason: "Too late" }),
      }),
      { params: Promise.resolve({ id: created.id }) }
    );
    expect(cancelRes.status).toBe(409);
  });
});
