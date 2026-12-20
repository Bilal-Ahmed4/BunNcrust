import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "@/app/api/orders/route";
import { GET } from "@/app/api/orders/[id]/route";
import { POST as cancel } from "@/app/api/orders/[id]/cancel/route";
import { getMemoryRepositoryForTests, getOrderingProvider } from "@/lib/server/repo";
import { Order, PublicOrder } from "@/types/order";
import { ApiErrorResponse } from "@/types/api";
import { address, delivery, takeaway } from "../fixtures/checkout";

const url = "http://localhost/api/orders";
function submit(input: unknown, key: string = randomUUID()) {
  return POST(new NextRequest(url, {
    method: "POST",
    headers: { "idempotency-key": key },
    body: JSON.stringify(input),
  }));
}

const provider = getOrderingProvider();
beforeEach(() => getMemoryRepositoryForTests().reset());
afterEach(() => vi.useRealTimers());

describe("R1 review to receipt", () => {
  it("keeps the selected Urdu item, excludes address and charges no fee for pickup", async () => {
    const response = await submit(takeaway);
    expect(response.status).toBe(201);
    const receipt = Order.parse(await response.json());
    expect(receipt).toMatchObject({
      mode: "takeaway", locale: "ur", etaMinutes: null,
      pricing: { subtotal: 2700, total: 2700, deliveryFee: 0 },
      lines: [{ itemId: "malai-boti-pizza", itemNameUr: "ملائی بوٹی پیزا", quantity: 2 }],
    });
    expect(receipt).not.toHaveProperty("address");
  });

  it.each([
    { ...takeaway, address },
    { ...takeaway, deliveryFeeSeen: 100 },
    { ...delivery, address: undefined },
    { ...delivery, deliveryFeeSeen: undefined },
    { ...delivery, lines: [...delivery.lines, ...delivery.lines] },
    { ...takeaway, paymentMethod: "card" },
    { ...takeaway, orderNote: "a".repeat(141) },
  ])("rejects invalid review data before writing an order (%#)", async (input) => {
    expect((await submit(input)).status).toBe(400);
    expect(await provider.listOrders()).toHaveLength(0);
  });

  it("preserves long notes privately and removes free text from polling and cancellation", async () => {
    const created = await submit(delivery);
    expect(created.headers.get("cache-control")).toBe("no-store");
    const receipt = Order.parse(await created.json());
    expect(receipt).toMatchObject({ address, orderNote: delivery.orderNote, pricing: { total: 2800 } });
    expect(await provider.listOrders()).toEqual([receipt]);
    const context = { params: Promise.resolve({ id: receipt.id }) };
    const poll = await GET(new NextRequest(url + "/" + receipt.id), context);
    const cancelled = await cancel(new NextRequest(url + "/" + receipt.id + "/cancel", {
      method: "POST", body: JSON.stringify({ reason: "Private reason" }),
    }), context);
    for (const response of [poll, cancelled]) {
      expect(response.status).toBe(200);
      expect(response.headers.get("cache-control")).toBe("no-store");
      const body: unknown = await response.json();
      expect(body).toEqual(PublicOrder.parse(body));
      expect(JSON.stringify(body)).not.toMatch(/Private|Demo customer|3000000000|handoff|Shared instructions/);
      expect(body).toMatchObject({ status: response === poll ? "received" : "cancelled" });
    }
  });

  it("returns a fee difference for renewed review before any order is saved", async () => {
    const response = await submit({ ...delivery, deliveryFeeSeen: 50 });
    expect(response.status).toBe(409);
    expect(await response.json()).toMatchObject({
      error: { code: "PRICE_CHANGED", details: { deliveryFee: { seen: 50, current: 100 } } },
    });
    expect(await provider.listOrders()).toHaveLength(0);
  });

  it("distinguishes price pending from a staff availability change", async () => {
    const pending = (await provider.getMenu()).items.filter((item) => item.priceTBC);
    expect(pending.length).toBeGreaterThan(0);
    for (const { id } of pending) {
      expect((await provider.setItemAvailability(id, true)).ok).toBe(false);
      const response = await submit({
        ...takeaway, lines: [{ ...takeaway.lines[0], itemId: id, unitPriceSeen: 0 }],
      });
      expect(response.status).toBe(400);
      expect(ApiErrorResponse.parse(await response.json()).error).toMatchObject({
        code: "VALIDATION", message: "error.PRICE_TBC", details: { itemId: id, reason: "price_tbc" },
      });
    }
    await provider.setItemAvailability("malai-boti-pizza", false);
    expect(await (await submit(takeaway)).json()).toMatchObject({ error: { code: "ITEM_SOLD_OUT" } });
    expect(await provider.listOrders()).toHaveLength(0);
  });
});

describe("submission and status races", () => {
  it("requires a UUID key and rejects malformed JSON", async () => {
    expect((await submit(takeaway, "arbitrary-key")).status).toBe(400);
    const response = await POST(new NextRequest(url, {
      method: "POST", headers: { "idempotency-key": randomUUID() }, body: "{",
    }));
    expect(response.status).toBe(400);
  });

  it("commits one concurrent attempt and never replays a different order's details", async () => {
    const key = randomUUID();
    const results = await Promise.all(Array.from({ length: 6 }, () => submit(delivery, key)));
    expect(results.filter((r) => r.status === 201)).toHaveLength(1);
    expect(results.filter((r) => r.status === 200)).toHaveLength(5);
    const receipts = await Promise.all(results.map(async (r) => Order.parse(await r.json())));
    expect(new Set(receipts.map((r) => r.id)).size).toBe(1);
    const conflict = await submit(takeaway, key);
    expect(conflict.status).toBe(409);
    expect(await conflict.json()).toEqual({ error: { code: "CONFLICT", message: "error.CONFLICT" } });
    expect(await provider.listOrders()).toHaveLength(1);
  });

  it("expires the replay at 24 hours", async () => {
    vi.useFakeTimers();
    const key = randomUUID();
    expect((await submit(takeaway, key)).status).toBe(201);
    vi.advanceTimersByTime(86_399_999);
    expect((await submit(takeaway, key)).status).toBe(200);
    vi.advanceTimersByTime(1);
    expect((await submit(takeaway, key)).status).toBe(201);
  });

  it("prevents concurrent updates from overwriting an accepted transition", async () => {
    const { id } = Order.parse(await (await submit(delivery)).json());
    const updates = await Promise.all([
      provider.updateOrderStatusByStaff(id, "confirmed"),
      provider.cancelOrderByCustomer(id),
    ]);
    expect(updates.filter((result) => result.ok)).toHaveLength(1);
    expect(updates).toContainEqual({ ok: false, code: "CONFLICT" });
    expect((await provider.getOrder(id))?.statusHistory).toHaveLength(2);
  });
});
