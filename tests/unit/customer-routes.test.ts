import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET as menu } from "@/app/api/menu/route";
import { GET as store } from "@/app/api/store/route";
import { POST as create } from "@/app/api/orders/route";
import { GET as read } from "@/app/api/orders/[id]/route";
import { POST as cancel } from "@/app/api/orders/[id]/cancel/route";
import { orderingApi } from "@/lib/api/client";
import { getMemoryRepositoryForTests, getOrderingProvider } from "@/lib/server/repo";
import { createCustomerStore, newSession, prepare, quote, uuid } from "@/stores/customer";
import { address, delivery } from "../fixtures/checkout";

// Exercise the real client, route handlers, contracts and provider in-process.
// Synthetic data only. No listener, browser or external network is used.
beforeEach(() => {
  getMemoryRepositoryForTests().reset();
  vi.stubGlobal("navigator", { onLine: true });
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    const request = new NextRequest("http://localhost" + url, {
      method: init?.method, headers: init?.headers, body: init?.body,
    });
    if (url === "/api/menu") return menu(request);
    if (url === "/api/store") return store(request);
    if (url === "/api/orders" && request.method === "POST") return create(request);
    const [, id, suffix] = /^\/api\/orders\/([\w-]+)(\/cancel)?$/.exec(url) ?? [];
    if (!id) throw Error("Unexpected route");
    const ctx = { params: Promise.resolve({ id }) };
    return suffix ? cancel(request, ctx) : read(request, ctx);
  });
});
afterEach(() => { vi.unstubAllGlobals(); });

it("restores the validated offline catalog and rejects incompatible cached responses", async () => {
  const catalog = structuredClone(await orderingApi.menu());
  catalog.items[0]!.available = false;
  const match = vi.fn().mockResolvedValueOnce(Response.json(catalog)).mockResolvedValueOnce(Response.json({ items: [] }));
  vi.stubGlobal("caches", { match });
  vi.stubGlobal("navigator", { onLine: false });
  const shop = createCustomerStore();
  await shop.refresh();
  expect(shop.store.getState().network).toBe("offline");
  expect(shop.store.getState().menu.items[0]!.available).toBe(false);
  const fallback = createCustomerStore();
  const original = fallback.store.getState().menu;
  await fallback.refresh();
  expect(fallback.store.getState().menu).toBe(original);
});

it("lets a slow background refresh finish and ignores a stale result after going offline", async () => {
  const shop = createCustomerStore();
  const fetch = vi.fn(globalThis.fetch);
  vi.stubGlobal("fetch", fetch);
  const first = shop.poll();
  shop.poll();
  expect(fetch).toHaveBeenCalledTimes(2); // A single menu and store request pair.
  await first;
  expect(shop.store.getState().network).toBe("online");
  const second = shop.poll();
  vi.stubGlobal("navigator", { onLine: false });
  await shop.refresh();
  await second;
  expect(shop.store.getState().network).toBe("offline");
  vi.stubGlobal("navigator", { onLine: true });
  await shop.poll();
  expect(shop.store.getState().network).toBe("online");
});

for (const locale of ["en", "ur"] as const) {
  for (const mode of ["delivery", "takeaway"] as const) {
    it(locale + " " + mode + " client to mock receipt, redacted tracker and cancellation", async () => {
      const shop = createCustomerStore();
      await shop.refresh();
      const { store, menu, network } = shop.store.getState();
      expect(network).toBe("online");
      const session = newSession();
      session.cart = { mode, lines: delivery.lines, orderNote: delivery.orderNote };
      session.fields = { ...delivery.contact, ...address };
      const parsed = prepare(session, locale, store);
      if (!parsed.success) throw parsed.error;
      const input = parsed.data;
      const result = quote(input, menu, store);
      if (!result.ok) throw Error(result.code);
      shop.edit({ ...session, review: { key: uuid(), input, lines: result.lines, pricing: result.pricing, attempted: false } });
      const id = await shop.submit();
      if (!id) throw Error("Missing receipt");
      const receipt = shop.store.getState().session.receipts[0]!;
      expect(receipt.mode).toBe(mode);
      expect(receipt.locale).toBe(locale);
      expect(receipt.address?.gateNote).toBe(mode === "delivery" ? address.gateNote : undefined);
      expect(receipt.pricing.total).toBe(mode === "delivery" ? 2800 : 2700);
      expect(receipt.lines[0]?.note).toBe(delivery.lines[0]?.note);
      expect(receipt.orderNote).toBe(delivery.orderNote);
      const publicStatus = await orderingApi.order(id);
      expect(publicStatus.status).toBe("received");
      expect(JSON.stringify(publicStatus)).not.toMatch(/Private|Shared|Example|contact|address|gateNote/);
      expect((await orderingApi.cancelOrder(id)).status).toBe("cancelled");
      expect((await orderingApi.order(id)).status).toBe("cancelled");
      expect(await getOrderingProvider().listOrders()).toHaveLength(1);
    });
  }
}
