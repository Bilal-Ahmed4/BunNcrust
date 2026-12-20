import { randomBytes, randomInt, randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as login } from "@/app/api/staff/login/route";
import { POST as logout } from "@/app/api/staff/logout/route";
import { GET as orders } from "@/app/api/staff/orders/route";
import { PATCH as transition } from "@/app/api/staff/orders/[id]/status/route";
import { PATCH as stock } from "@/app/api/staff/menu/[itemId]/route";
import { GET as metrics } from "@/app/api/staff/metrics/route";
import { GET as settings, PUT as save } from "@/app/api/staff/settings/route";
import { GET as tracker } from "@/app/api/orders/[id]/route";
import { GET as menu } from "@/app/api/menu/route";
import { GET as readStore } from "@/app/api/store/route";
import { POST as create } from "@/app/api/orders/route";
import { getMemoryRepositoryForTests } from "@/lib/server/repo";
import { staffCookie } from "@/lib/server/staff-session";
import { orderingApi } from "@/lib/api/client";
import { staffApi } from "@/lib/api/staff";
import { createCustomerStore, quote } from "@/stores/customer";
import { Order, PublicOrder } from "@/types/order";
import { OrderList, Metrics } from "@/types/staff";
import { Store } from "@/types/store";
import { MENU_SEED } from "@/data/menu.seed";
import { address, delivery, takeaway } from "../fixtures/checkout";

const root = "https://localhost";
const manager = String(randomInt(100000, 500000));
const counter = String(randomInt(500000, 999999));
const repository = getMemoryRepositoryForTests();
let cookie = "";
function req(path: string, method = "GET", body?: unknown, headers: Record<string, string> = {}) {
  return new NextRequest(root + "/api/staff/" + path, {
    method, headers: { cookie, origin: root, "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}
const ctx = (id: string) => ({ params: Promise.resolve({ id }) });
async function signIn(pin = manager) {
  const result = await login(req("login", "POST", { pin }));
  expect(result.status).toBe(200);
  cookie = staffCookie + "=" + result.cookies.get(staffCookie)!.value;
  return result;
}
async function seed(input = delivery) {
  const response = await create(req("order", "POST", input, { "idempotency-key": randomUUID() }));
  return Order.parse(await response.json());
}
function patch(id: string, body: unknown, key: string = randomUUID()) {
  return transition(req("orders/" + id + "/status", "PATCH", body, { "idempotency-key": key }), ctx(id));
}
beforeEach(async () => {
  cookie = "";
  await repository.reset();
  vi.stubEnv("STAFF_SESSION_SECRET", randomBytes(32).toString("hex"));
  vi.stubEnv("STAFF_PINS", "manager:" + manager + ",counter:" + counter);
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe("Staff access", () => {
  it("rejects unauthenticated reads and writes and does not accept foreign origins", async () => {
    const responses = await Promise.all([
      orders(req("orders")), settings(req("settings")), metrics(req("metrics")),
      save(req("settings", "PUT", {})), stock(req("menu", "PATCH", {}), { params: Promise.resolve({ itemId: "x" }) }),
      patch("invalid", {}), login(req("login", "POST", { pin: manager }, { origin: "https://elsewhere.invalid" })),
    ]);
    expect(responses.every(r => r.status === 401)).toBe(true);
    await signIn();
    expect((await save(req("settings", "PUT", {}, { "sec-fetch-site": "cross-site" }))).status).toBe(401);
  });

  it("has no fallback PIN or secret", async () => {
    vi.stubEnv("STAFF_SESSION_SECRET", "");
    const result = await login(req("login", "POST", { pin: manager }));
    expect(result.status).toBe(500);
    expect(result.cookies.get(staffCookie)).toBeUndefined();
  });

  it("sets a private cookie and revokes it on logout", async () => {
    const result = await signIn();
    const header = result.headers.get("set-cookie");
    expect(header).toMatch(/HttpOnly/i);
    expect(header).toMatch(/SameSite=strict/i);
    expect(header).toMatch(/Secure/i);
    expect(await result.json()).toEqual({ role: "manager" });
    expect((await orders(req("orders"))).status).toBe(200);
    expect((await logout(req("logout", "POST", {}))).status).toBe(200);
    expect((await orders(req("orders"))).status).toBe(401);
  });

  it("expires the demo session", async () => {
    vi.useFakeTimers();
    await signIn();
    vi.advanceTimersByTime(8 * 60 * 60 * 1000);
    expect((await orders(req("orders"))).status).toBe(401);
  });

  it("applies the failed-attempt window and allows a new session after cooldown", async () => {
    vi.useFakeTimers();
    for (let i = 0; i < 5; i++) {
      expect((await login(req("login", "POST", { pin: "0000" }))).status).toBe(401);
    }
    const locked = await login(req("login", "POST", { pin: manager }));
    expect(locked.status).toBe(429);
    expect(locked.headers.get("retry-after")).toBe("60");
    vi.advanceTimersByTime(61000);
    await signIn();
  });
});

describe("Staff operations", () => {
  beforeEach(async () => { await signIn(); });

  it.each([delivery, takeaway])("T10 $mode through both clients and actual in-process handlers", async input => {
    vi.stubGlobal("fetch", async (path: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      headers.set("origin", root);
      if (path.startsWith("/api/staff/")) headers.set("cookie", cookie);
      const request = new NextRequest(root + path, { headers, method: init?.method, body: init?.body });
      if (path === "/api/orders") return create(request);
      if (path.startsWith("/api/staff/orders?")) return orders(request);
      const id = path.split("/orders/")[1]!.split("/")[0]!;
      return path.endsWith("/status") ? transition(request, ctx(id)) : tracker(request, ctx(id));
    });
    const placed = await orderingApi.createOrder(input, randomUUID());
    const queue = await staffApi.orders("view=active");
    const ticket = queue.orders[0]!;
    expect(ticket.id).toBe(placed.id);
    expect(ticket.address?.gateNote).toBe(input.mode === "delivery" ? address.gateNote : undefined);
    expect(ticket.orderNote).toBe(input.orderNote);
    let current = placed.status;
    for (const status of ["confirmed", "preparing", "ready"] as const) {
      const update = { status, expectedStatus: current, etaMinutes: { min: 15, max: 25 } };
      await staffApi.advance(placed.id, update, randomUUID());
      const shared = await orderingApi.order(placed.id);
      expect(shared.status).toBe(status);
      expect(shared.etaMinutes).toEqual(update.etaMinutes);
      expect(JSON.stringify(shared)).not.toMatch(/Private|Shared|Example|gateNote|contact|address/);
      current = status;
    }
    const finish = { status: "completed" } as const;
    if (input.mode === "delivery") {
      await expect(staffApi.advance(placed.id, finish, randomUUID())).rejects.toMatchObject({ status: 409 });
      await staffApi.advance(placed.id, { status: "out_for_delivery" }, randomUUID());
    }
    await staffApi.advance(placed.id, finish, randomUUID());
    expect((await staffApi.orders("view=active")).total).toBe(0);
    expect((await staffApi.orders("view=history")).total).toBe(1);
  });

  it("filters and paginates, rejects oversized and unknown queries, avoids cache", async () => {
    const order = await seed();
    await seed(takeaway);
    const result = await orders(req("orders?sort=newest&pageSize=1&status=received&q=Demo"));
    expect(result.headers.get("cache-control")).toContain("no-store");
    const list = OrderList.parse(await result.json());
    expect(list.total).toBe(2);
    expect(list.orders).toHaveLength(1);
    expect((await orders(req("orders?pageSize=999"))).status).toBe(400);
    expect((await orders(req("orders?unknown=true"))).status).toBe(400);
    expect((await orders(req("orders?q=" + order.code))).status).toBe(200);
  });

  it("deduplicates simultaneous updates, rejects stale state, changed key reuse and missing keys", async () => {
    const order = await seed();
    const key = randomUUID();
    const body = { status: "confirmed", expectedStatus: "received" };
    expect((await transition(req("orders", "PATCH", body), ctx(order.id))).status).toBe(400);
    const both = await Promise.all([patch(order.id, body, key), patch(order.id, body, key)]);
    expect(both.map(r => r.status)).toEqual([200, 200]);
    expect(await both[0]!.json()).toEqual(await both[1]!.json());
    expect((await patch(order.id, { status: "preparing" }, key)).status).toBe(409);
    expect((await patch(order.id, { status: "preparing", expectedStatus: "received" })).status).toBe(409);
    expect((await repository.getOrder(order.id))?.statusHistory).toHaveLength(2);
  });

  it("requires a reason and redacts it on the public tracker", async () => {
    const { id } = await seed();
    expect((await patch(id, { status: "cancelled" })).status).toBe(400);
    const result = await patch(id, { status: "cancelled", reason: "Demo cancellation" });
    expect(Order.parse(await result.json()).cancelReason).toBe("Demo cancellation");
    const view = PublicOrder.parse(await (await tracker(req("tracker"), ctx(id))).json());
    expect(view.status).toBe("cancelled");
    expect(JSON.stringify(view)).not.toContain("Demo cancellation");
  });

  it("publishes availability, requires manager for price, rejects stale edits and protects TBC", async () => {
    const first = MENU_SEED.items[0]!;
    const change = (itemId: string, body: unknown, headers?: Record<string, string>) =>
      stock(req("menu", "PATCH", body, headers), { params: Promise.resolve({ itemId }) });
    expect((await change(first.id, { available: true, basePrice: 1400 })).status).toBe(200);
    await signIn(counter);
    expect((await change(first.id, { available: true, basePrice: 1500 })).status).toBe(401);
    expect((await change(first.id, { available: false }, { "if-match": '"1-1350"' })).status).toBe(409);
    expect((await change(first.id, { available: false })).status).toBe(200);
    const catalog = await (await menu(req("menu"))).json();
    expect(catalog.items[0]).toMatchObject({ available: false, basePrice: 1400 });
    const pending = MENU_SEED.items.find(i => i.priceTBC)!;
    expect((await change(pending.id, { available: true })).status).toBe(400);
    expect(repository.menuAudit).toHaveLength(2);
    expect(repository.menuAudit[1]?.actor).toBe("counter");
  });

  it("propagates store closure and permits only manager fee changes, preserving demo markers", async () => {
    const initial = await settings(req("settings"));
    const store = Store.parse(await initial.json());
    const revision = initial.headers.get("etag")!;
    store.deliveryZones[0]!.fee++;
    expect((await save(req("settings", "PUT", store, { "if-match": revision }))).status).toBe(200);
    expect((await save(req("settings", "PUT", store, { "if-match": revision }))).status).toBe(409);
    expect((await save(req("settings", "PUT", { ...store, confirmationNote: "other" }))).status).toBe(400);
    await signIn(counter);
    expect((await save(req("settings", "PUT", { ...store, isOpen: false }))).status).toBe(200);
    expect((await save(req("settings", "PUT", { ...store, deliveryZones: [] }))).status).toBe(400);
    store.deliveryZones[0]!.fee++;
    expect((await save(req("settings", "PUT", store))).status).toBe(401);
    const publicStore = Store.parse(await (await readStore(req("store"))).json());
    expect(publicStore.isOpen).toBe(false);
    const refused = await create(req("create", "POST", takeaway, { "idempotency-key": randomUUID() }));
    expect((await refused.json()).error.code).toBe("STORE_CLOSED");
  });

  it("rejects competing settings edits from the same revision and equivalent opening times", async () => {
    const initial = await settings(req("settings"));
    const store = Store.parse(await initial.json());
    const headers = { "if-match": initial.headers.get("etag")! };
    const update = (hours: Store["hours"]) => save(req("settings", "PUT", { ...store, hours }, headers));
    expect((await update({ ...store.hours, opensAt: "12:00 AM", closesAt: "00:00" })).status).toBe(400);
    const writes = await Promise.all(["21:00", "22:00"].map(opensAt =>
      update({ ...store.hours, opensAt, closesAt: "02:00" })));
    expect(writes.map(r => r.status).sort()).toEqual([200, 409]);
    const winner = writes.find(r => r.ok)!;
    expect(winner.headers.get("etag")).not.toBe(headers["if-match"]);
    expect(await repository.getStore()).toEqual(await winner.json());
  });

  it("updates an existing customer quote after staff edits and Undo through both clients", async () => {
    vi.stubGlobal("navigator", { onLine: true });
    vi.stubGlobal("fetch", async (path: string, init?: RequestInit) => {
      const headers = new Headers(init?.headers);
      if (path.startsWith("/api/staff/")) {
        headers.set("cookie", cookie);
        headers.set("origin", root);
      }
      const request = new NextRequest(root + path, { headers, method: init?.method, body: init?.body });
      if (path === "/api/store") return readStore(request);
      if (path === "/api/menu") return menu(request);
      if (path === "/api/staff/settings") return request.method === "PUT" ? save(request) : settings(request);
      if (path.startsWith("/api/staff/menu/")) {
        return stock(request, { params: Promise.resolve({ itemId: path.split("/").at(-1)! }) });
      }
      throw Error("Unexpected route");
    });
    const shop = createCustomerStore();
    const refreshQuote = async () => {
      await shop.poll();
      const state = shop.store.getState();
      expect(state.network).toBe("online");
      return quote(delivery, state.menu, state.store);
    };
    expect(await refreshQuote()).toMatchObject({ ok: true, pricing: { total: 2800 } });
    const item = shop.store.getState().menu.items.find(i => i.id === delivery.lines[0]!.itemId)!;
    const sold = await staffApi.item(item, { available: false });
    expect(await refreshQuote()).toMatchObject({ code: "ITEM_SOLD_OUT" });
    await expect(staffApi.item(item, { available: true })).rejects.toMatchObject({ status: 409 });
    await staffApi.item(sold, { available: true });
    const initial = await staffApi.settings();
    expect(initial.version).toBeTruthy();
    const changed = structuredClone(initial.store);
    changed.deliveryZones.find(z => z.id === address.sector)!.fee += 25;
    const saved = await staffApi.settings(changed, initial.version);
    expect(await refreshQuote()).toMatchObject({
      code: "PRICE_CHANGED", details: { deliveryFee: { seen: 100, current: 125 } },
    });
    await expect(staffApi.settings(initial.store, initial.version)).rejects.toMatchObject({ status: 409 });
    await staffApi.settings(initial.store, saved.version);
    expect(await refreshQuote()).toMatchObject({ ok: true, pricing: { total: 2800 } });
    expect(await repository.listOrders()).toEqual([]);
  });

  it("keeps the pickup range private until staff explicitly set an estimate", async () => {
    const order = await seed(takeaway);
    const read = async () => PublicOrder.parse(await (await tracker(req("tracker"), ctx(order.id))).json());
    expect((await read()).etaMinutes).toBeNull();
    expect((await patch(order.id, { status: "confirmed" })).status).toBe(200);
    expect((await read()).etaMinutes).toBeNull();
    const etaMinutes = { min: 16, max: 24 };
    expect((await patch(order.id, { status: "preparing", etaMinutes })).status).toBe(200);
    expect((await read()).etaMinutes).toEqual(etaMinutes);
  });

  it("groups order values by Karachi date and excludes incomplete or cancelled amounts", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-12-18T18:59:00Z"));
    await signIn();
    const order = await seed(takeaway);
    for (const status of ["confirmed", "preparing", "ready", "completed"]) await patch(order.id, { status });
    vi.advanceTimersByTime(120000);
    const other = await seed();
    await patch(other.id, { status: "cancelled", reason: "Test only" });
    const report = Metrics.parse(await (await metrics(req("metrics?range=7d"))).json());
    expect(report.days).toHaveLength(7);
    expect(report.days[0]).toMatchObject({ date: "2026-12-19", count: 1, cancelled: 1, value: 0 });
    expect(report.days[1]).toMatchObject({ date: "2026-12-18", count: 1, completed: 1, value: 2700 });
    expect((await metrics(req("metrics?range=invalid"))).status).toBe(400);
  });
});
