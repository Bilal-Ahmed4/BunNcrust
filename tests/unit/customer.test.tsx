import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DisplayProvider } from "@/components/a11y/display";
import { CustomerProvider } from "@/components/customer/shared";
import { Menu, matches } from "@/components/customer/menu";
import { Checkout } from "@/components/customer/checkout";
import { Review } from "@/components/customer/review";
import { Tracker } from "@/components/customer/tracker";
import { History } from "@/components/customer/history";
import { Item } from "@/components/customer/item";
import en from "@/data/messages/en.json";
import ur from "@/data/messages/ur.json";
import { MENU_SEED } from "@/data/menu.seed";
import { STORE_SEED } from "@/data/store.seed";
import { orderingApi, OrderingError } from "@/lib/api/client";
import { MockProvider, MemoryRepository } from "@/lib/server/repo";
import * as customer from "@/stores/customer";
import { initialOptions, newSession, prepare, quote, rememberOrder, reorder, uuid } from "@/stores/customer";
import { address, delivery, takeaway } from "../fixtures/checkout";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }) }));
// These markup tests render the hydrated state without a browser or event simulation.
vi.mock("zustand", async importOriginal => ({
  ...await importOriginal<typeof import("zustand")>(),
  useStore: (api: {getState: () => unknown}) => api.getState(),
}));

function storage() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  };
}

function draft(mode: "delivery" | "takeaway" = "delivery") {
  const session = newSession();
  session.fields = { ...delivery.contact, ...address };
  session.cart = { mode, lines: delivery.lines, orderNote: delivery.orderNote };
  return session;
}

function reviewed(mode: "delivery" | "takeaway" = "delivery") {
  const session = draft(mode);
  const parsed = prepare(session, "ur", STORE_SEED);
  if (!parsed.success) throw parsed.error;
  const result = quote(parsed.data, MENU_SEED, STORE_SEED);
  if (!result.ok) throw Error(result.code);
  session.review = { key: uuid(), input: parsed.data, lines: result.lines, pricing: result.pricing, attempted: false };
  return session;
}

async function receipt(input = delivery) {
  const provider = new MockProvider(new MemoryRepository());
  const result = await provider.createOrder(input, uuid());
  if (!result.ok) throw Error(result.code);
  return result.data;
}

beforeEach(() => {
  vi.stubGlobal("localStorage", storage());
  vi.stubGlobal("sessionStorage", storage());
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("Customer session", () => {
  it("matches mixed Urdu, accents, punctuation, keyboard variants and alternate spellings", () => {
    expect(matches("Behari Kabab Pizza بہاری کباب پیزا", "bihari kebab")).toBe(true);
    expect(matches("Behari Kabab Pizza بہاری کباب پیزا", "بہاري كباب pizza")).toBe(true);
    expect(matches("Malai Boti", "malai-boti")).toBe(true);
    expect(matches("Malai Boti", "pepperoni")).toBe(false);
  });

  it("retains item drafts, form, cart and exact removal across rehydration", () => {
    const a = customer.createCustomerStore();
    a.hydrate();
    const line = delivery.lines[0]!;
    a.edit({ ...draft(), drafts: { ["new:" + line.itemId]: line } });
    a.quantity(line.lineId, 0);
    const b = customer.createCustomerStore();
    b.hydrate();
    expect(b.store.getState().session.cart.lines).toHaveLength(0);
    b.restore(true);
    const { session } = b.store.getState();
    expect(session.drafts["new:" + line.itemId]).toEqual(line);
    expect(session.cart.lines).toEqual([line]);
    expect(session.fields).toEqual(draft().fields);
    expect(localStorage.getItem("bnc:history:v1")).toBeNull();
  });

  it("rejects corrupted drafts and supports editing without usable storage", () => {
    sessionStorage.setItem("bnc:draft:v1", "invalid");
    const store = customer.createCustomerStore();
    store.hydrate();
    expect(store.store.getState().unsaved).toBe(true);
    store.edit(draft());
    expect(store.store.getState().session.cart.lines).toEqual(delivery.lines);
  });

  it("omits delivery data even with a populated address and validates the guest phone", () => {
    const session = draft("takeaway");
    expect(prepare(session, "ur", STORE_SEED)).toMatchObject({ success: true, data: takeaway });
    expect(reviewed("takeaway").review?.input).not.toHaveProperty("address");
    expect(reviewed("takeaway").review?.input).not.toHaveProperty("deliveryFeeSeen");
    session.fields.phone = "123";
    expect(prepare(session, "en", STORE_SEED).success).toBe(false);
  });

  it("prevents a submit before review, after edits or when prices change", async () => {
    const s = customer.createCustomerStore();
    const post = vi.spyOn(orderingApi, "createOrder");
    s.edit(draft());
    await s.submit();
    s.edit(reviewed());
    s.edit({ fields: { ...draft().fields, name: "Change" } });
    expect(s.store.getState().session.review).toBeUndefined();
    await s.submit();
    s.edit(reviewed());
    const store = structuredClone(STORE_SEED);
    store.deliveryZones[0]!.fee += 10;
    s.store.setState({ store });
    await s.submit();
    expect(post).not.toHaveBeenCalled();
  });

  it("replays one exact payload after a dropped response and suppresses double submission", async () => {
    const provider = new MockProvider(new MemoryRepository());
    const s = customer.createCustomerStore();
    s.hydrate();
    const session = reviewed();
    s.edit(session);
    const post = vi.spyOn(orderingApi, "createOrder").mockImplementation(async (input, key) => {
      const result = await provider.createOrder(input, key);
      if (!result.ok) throw Error(result.code);
      if (result.statusCode === 201) throw Error("lost response");
      return result.data;
    });
    const first = s.submit();
    expect(await s.submit()).toBeUndefined();
    await expect(first).rejects.toThrow("lost response");
    const reloaded = customer.createCustomerStore();
    reloaded.hydrate();
    reloaded.edit({ cart: { lines: [] } });
    expect(reloaded.store.getState().session.cart.lines).toHaveLength(1);
    reloaded.store.setState({ store: { ...STORE_SEED, isOpen: false } });
    const id = await reloaded.submit();
    expect(post).toHaveBeenCalledTimes(2);
    expect(post.mock.calls[0]).toEqual(post.mock.calls[1]);
    expect(await provider.listOrders()).toHaveLength(1);
    expect(reloaded.store.getState().session.receipts[0]?.id).toBe(id);
    expect(reloaded.store.getState().session.cart.lines).toHaveLength(0);
    expect(localStorage.getItem("bnc:history:v1")).not.toContain(address.line1);
  });

  it("keeps fields and releases editing after a price rejection", async () => {
    const s = customer.createCustomerStore();
    s.edit(reviewed());
    vi.spyOn(orderingApi, "createOrder").mockRejectedValue(new OrderingError(409, {
      code: "PRICE_CHANGED", message: "error.PRICE_CHANGED",
    }));
    await expect(s.submit()).rejects.toThrow("PRICE_CHANGED");
    expect(s.store.getState().session.fields.gateNote).toBe(address.gateNote);
    s.quantity("line-1", 1);
    expect(s.store.getState().session.review).toBeUndefined();
  });

  it("keeps five summaries, strips free text, and merges reorder with new line IDs", async () => {
    const order = await receipt();
    const session = draft();
    let history: customer.Recent[] = [];
    for (let i = 0; i < 7; i++) {
      const result = rememberOrder({ ...order, id: order.id + i }, session, history);
      history = result.device.history;
      expect(result.device.saved).toBeUndefined();
    }
    expect(history).toHaveLength(5);
    expect(JSON.stringify(history)).not.toMatch(/Private|Shared|Example|phone|address|contact|forWhom|note/);
    const cart = reorder(session, history[0]!).cart!;
    expect(cart.lines).toHaveLength(2);
    expect(cart.lines[1]?.lineId).not.toEqual(cart.lines[0]?.lineId);
    session.remember = true;
    expect(rememberOrder(order, session, history).device.saved?.address).toEqual(address);
  });

  it("erases application storage while keeping unrelated data", () => {
    vi.stubGlobal("window", { dispatchEvent: vi.fn() });
    vi.stubGlobal("StorageEvent", Event);
    const s = customer.createCustomerStore();
    s.hydrate();
    s.edit(draft());
    localStorage.setItem("bnc:display:v1", "{}");
    localStorage.setItem("other", "keep");
    expect(s.forget()).toBe(true);
    expect(sessionStorage.getItem("bnc:draft:v1")).toBeNull();
    expect(localStorage.getItem("bnc:display:v1")).toBeNull();
    expect(localStorage.getItem("bnc:history:v1")).toBeNull();
    expect(localStorage.getItem("other")).toBe("keep");
  });
});

for (const [locale, messages] of [["en", en], ["ur", ur]] as const) {
  describe(locale + " customer markup", () => {
    function render(node: ReactNode, session = newSession(), menu = MENU_SEED) {
      const shop = customer.createCustomerStore();
      shop.store.setState({ session, menu, ready: true, network: "online" });
      const spy = vi.spyOn(customer, "createCustomerStore").mockReturnValue(shop);
      try {
        return renderToStaticMarkup(<NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Karachi"
          onError={e => { throw e; }}>
          <DisplayProvider><CustomerProvider>{node}</CustomerProvider></DisplayProvider>
        </NextIntlClientProvider>);
      } finally { spy.mockRestore(); }
    }

    it("opens directly on the menu and keeps pending prices inquiry-only", () => {
      const menu = render(<Menu />);
      expect(menu).toContain(messages.shell.menu);
      expect(menu).toContain("/" + locale + "/item/behari-kabab-pizza");
      expect(menu).not.toContain("Rs 0");
      const item = render(<Item id="kabab-crust-pizza" />);
      expect(item).toContain(messages.common.priceTbc);
      expect(item).not.toContain('data-action="save"');
      expect(render(<Review />)).not.toContain('data-action="place"');
    });

    it("shows a default modifier and an optional extra only with a synthetic fixture", () => {
      const menu = structuredClone(MENU_SEED);
      const item = menu.items[0]!;
      item.optionGroups = [{
        id: "fixture", kind: "multiple", label: { en: "Test options" }, min: 0, max: 2, required: false,
        choices: [
          { id: "a", label: { en: "Option A" }, priceDelta: 0, isDefault: true, available: true },
          { id: "b", label: { en: "Option B" }, priceDelta: 50, isDefault: false, available: true },
        ],
      }];
      expect(initialOptions(item)).toEqual({ fixture: ["a"] });
      const html = render(<Item id={item.id} />, newSession(), menu);
      expect(html).toContain('aria-pressed="true"');
      expect(html).toContain("Rs 50");
    });

    for (const mode of ["delivery", "takeaway"] as const) {
      it(mode + " details, review and private tracker agree on fees, notes and mode", async () => {
        const session = reviewed(mode);
        const details = render(<Checkout />, session);
        expect(details.includes('id="line1"')).toBe(mode === "delivery");
        expect(details).not.toContain('data-action="place"');
        const review = render(<Review />, session);
        expect(review).toContain('data-action="place"');
        const order = await receipt(session.review!.input);
        const success = rememberOrder(order, session, []);
        const tracker = render(<Tracker id={order.id} />, success.session);
        expect(tracker).toContain('aria-current="step"');
        expect(tracker).toContain(order.code);
        for (const page of [review, tracker]) {
          expect(page.includes("data-fee")).toBe(mode === "delivery");
          expect(page.includes(address.gateNote)).toBe(mode === "delivery");
          expect(page).toContain(order.orderNote);
          expect(page).toContain(order.lines[0]!.note);
          expect(page).toContain(mode === "delivery" ? "Rs 2,800" : "Rs 2,700");
        }
        expect(render(<History />)).toContain(messages.shop.noHistory);
      });
    }
  });
}
