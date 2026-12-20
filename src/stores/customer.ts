import { uuid } from "@/lib/uuid";
export { uuid };
import { pairing } from "@/lib/analytics/link";
import { z } from "zod";
import { createStore } from "zustand";
import { MENU_SEED } from "@/data/menu.seed";
import { STORE_SEED } from "@/data/store.seed";
import { CartDraft } from "./cart";
import { preferenceKey } from "./prefs";
import { CartLine, CreateOrderInput, DeliveryAddress, IdempotencyKey, Order, OrderLineSnapshot, OrderPricing, OrderContact, PublicOrder, type LocaleCode } from "@/types/order";
import { type MenuItem, MenuCatalog } from "@/types/menu";
import type { Store } from "@/types/store";
import { calculateOrderPricing } from "@/lib/pricing";
import { orderingApi, OrderingError } from "@/lib/api/client";

const Fields = z.object({
  name: z.string().max(60), phone: z.string().max(24), sector: z.string(),
  block: z.string().max(160), line1: z.string().max(160), landmark: z.string().max(160), gateNote: z.string().max(160),
});
export type Fields = z.infer<typeof Fields>;
const Saved = z.object({ contact: OrderContact, address: DeliveryAddress.optional() });
const Recent = PublicOrder.pick({ id: true, code: true, createdAt: true, mode: true, pricing: true })
  .extend({ lines: z.array(OrderLineSnapshot.omit({ note: true, forWhom: true })).min(1) });
export type Recent = z.infer<typeof Recent>;
const Device = z.object({ history: z.array(Recent).max(5).default([]), saved: Saved.optional() });
const Review = z.object({
  key: IdempotencyKey, input: CreateOrderInput, attempted: z.boolean(),
  lines: z.array(OrderLineSnapshot).min(1), pricing: OrderPricing,
});
const Removals = z.array(z.object({ line: CartLine, index: z.number().int().nonnegative() }));
const Session = z.object({
  cart: CartDraft, fields: Fields, remember: z.boolean(), review: Review.optional(),
  drafts: z.record(CartLine), receipts: z.array(Order).max(5),
  search: z.string().max(80), category: z.string(),
});
export type Session = z.infer<typeof Session>;

export function newSession(saved?: z.infer<typeof Saved>): Session {
  return {
    cart: { lines: [] }, fields: {
      name: "", phone: "", sector: STORE_SEED.deliveryZones[0]!.id, block: "", line1: "", landmark: "", gateNote: "",
      ...saved?.contact, ...saved?.address,
    },
    remember: !!saved, drafts: {}, receipts: [], search: "", category: "",
  };
}

export function initialOptions(item: MenuItem) {
  return Object.fromEntries(item.optionGroups.map(g => [g.id, g.choices.filter(c => c.isDefault).map(c => c.id)]));
}

export function quote(input: CreateOrderInput, menu: MenuCatalog, store: Store) {
  return calculateOrderPricing({
    lines: input.lines, mode: input.mode, store, menuItems: menu.items,
    ...(input.mode === "delivery" ? { sectorId: input.address.sector, deliveryFeeSeen: input.deliveryFeeSeen } : {}),
  });
}

export function prepare({ cart, fields }: Session, locale: LocaleCode, store: Store) {
  const { name, phone, ...address } = fields;
  const zone = store.deliveryZones.find(z => z.id === address.sector);
  return CreateOrderInput.safeParse({
    contact: { name, phone }, lines: cart.lines, locale, orderNote: cart.orderNote, paymentMethod: "cash",
    ...(cart.mode === "takeaway" ? { mode: "takeaway" } :
      { mode: "delivery", address, deliveryFeeSeen: zone?.fee ?? 0 }),
  });
}

export function reorder(session: Session, order: Recent): Partial<Session> {
  const added = order.lines.map(line => CartLine.parse({ ...line, lineId: uuid(), unitPriceSeen: line.unitPrice }));
  const cart = session.cart;
  return { cart: { ...cart, lines: [...cart.lines, ...added], mode: cart.lines.length ? cart.mode : order.mode } };
}

export function rememberOrder(order: Order, session: Session, history: Recent[]) {
  const saved = session.remember ? Saved.parse(order) : undefined;
  const other = (o: {id:string}) => o.id !== order.id;
  return {
    device: { saved, history: [Recent.parse(order), ...history.filter(other)].slice(0, 5) },
    session: { ...newSession(saved), receipts: [order, ...session.receipts.filter(other)].slice(0, 5) },
  };
}



type State = {
  session: Session; device: z.infer<typeof Device>; removals: z.infer<typeof Removals>;
  menu: MenuCatalog; store: Store; ready: boolean; unsaved: boolean;
  network: "loading" | "online" | "offline" | "error"; submitting: boolean;
};

export function createCustomerStore() {
  const store = createStore<State>(() => ({
    session: newSession(), device: { history: [] }, removals: [], menu: MENU_SEED, store: STORE_SEED,
    ready: false, unsaved: false, network: "loading", submitting: false,
  }));
  const { getState: get, setState: set } = store;
  let sessionKey = "bnc:draft:v1";
  let deviceKey = "bnc:history:v1";
  let paired = false;
  const deviceStorage = () => paired ? sessionStorage : localStorage;
  function hydrate() {
    if (get().ready) return;
    if (pairing()) {
      paired = true;
      sessionKey = "bnc:study:draft";
      deviceKey = "bnc:study:history";
    }
    let device = get().device;
    let unsaved = false;
    try {
      device = Device.parse(JSON.parse(deviceStorage().getItem(deviceKey) ?? "{}"));
    } catch { unsaved = true; }
    let session = newSession(device.saved);
    let removals: State["removals"] = [];
    try {
      const raw = sessionStorage.getItem(sessionKey);
      if (raw) {
        const draft = Session.extend({ removals: Removals.default([]) }).parse(JSON.parse(raw));
        session = Session.parse(draft);
        removals = draft.removals;
      }
    } catch { unsaved = true; }
    set({ device, session, removals, unsaved, ready: true });
  }
  store.subscribe((state, prev) => {
    if (!prev.ready) return;
    try {
      if (state.session !== prev.session || state.removals !== prev.removals) {
        sessionStorage.setItem(sessionKey, JSON.stringify({ ...state.session, removals: state.removals }));
      }
      if (state.device !== prev.device) deviceStorage().setItem(deviceKey, JSON.stringify(state.device));
    } catch { if (!state.unsaved) set({ unsaved: true }); }
  });
  let request = 0;
  let refreshing = false;
  async function refresh() {
    const current = ++request;
    if (!navigator.onLine) {
      refreshing = false;
      set({ network: "offline" });
      // Keep fresh in-memory edits. On a cold start restore the last public
      // catalog, validating it before replacing the bundled demo fallback.
      if (get().menu === MENU_SEED && typeof caches !== "undefined") {
        try {
          const response = await caches.match("/api/menu", { cacheName: "bnc-menu-v1" });
          const menu = response?.ok && MenuCatalog.parse(await response.json());
          if (menu && current === request) set({ menu });
        } catch { /* Cache unavailable or from an incompatible version. */ }
      }
      return;
    }
    refreshing = true;
    try {
      const [menu, settings] = await Promise.all([orderingApi.menu(), orderingApi.store()]);
      if (current === request) set({ menu, store: settings, network: "online" });
    } catch {
      if (current === request) set({ network: navigator.onLine ? "error" : "offline" });
    } finally {
      if (current === request) refreshing = false;
    }
  }
  // A slow request must get a chance to finish before the next timer tick
  // replaces it. Explicit retries and connectivity changes still take priority.
  function poll() {
    if (!refreshing) return refresh();
  }
  function edit(patch: Partial<Session>) {
    const { session, submitting } = get();
    if (submitting || session.review?.attempted) return;
    const invalidate = patch.cart || patch.fields || patch.remember !== undefined;
    set({ session: { ...session, ...(invalidate && { review: undefined }), ...patch } });
  }
  function quantity(lineId: string, quantity: number) {
    const { session: { cart, drafts }, removals } = get();
    const index = cart.lines.findIndex(line => line.lineId === lineId);
    const line = cart.lines[index];
    if (!line || get().session.review?.attempted) return;
    const lines = [...cart.lines];
    if (quantity === 0) {
      lines.splice(index, 1);
      set({ removals: [...removals, { line, index }] });
    } else lines[index] = CartLine.parse({ ...line, quantity });
    const next = { ...drafts };
    delete next["edit:" + lineId];
    edit({ cart: { ...cart, lines }, drafts: next });
  }
  function restore(undo: boolean) {
    const { session: { cart }, removals } = get();
    const last = removals.at(-1);
    if (!last || get().session.review?.attempted) return;
    if (undo) {
      const lines = [...cart.lines];
      lines.splice(last.index, 0, last.line);
      edit({ cart: { ...cart, lines } });
    }
    set({ removals: removals.slice(0, -1) });
  }
  async function submit() {
    const { session, submitting, menu, store: settings } = get();
    const review = session.review;
    if (!review || submitting || (!review.attempted && !quote(review.input, menu, settings).ok)) return;
    set({ submitting: true, session: { ...session, review: { ...review, attempted: true } } });
    try {
      const order = await orderingApi.createOrder(review.input, review.key);
      set({ ...rememberOrder(order, session, get().device.history), removals: [] });
      return order.id;
    } catch (error) {
      // Only a definite rejection permits editing. A lost response can be
      // retried even if the store or menu changed after the original POST.
      if (error instanceof OrderingError && error.status < 500) {
        set({ session: { ...session, review: { ...review, attempted: false } } });
      }
      throw error;
    } finally { set({ submitting: false }); }
  }
  function forget() {
    if (get().submitting || get().session.review?.attempted) return;
    set({ device: { history: [] }, session: newSession(), removals: [] });
    try {
      sessionStorage.removeItem(sessionKey);
      sessionStorage.removeItem("bnc:gallery");
      deviceStorage().removeItem(deviceKey);
      localStorage.removeItem(preferenceKey);
      window.dispatchEvent(new StorageEvent("storage", { key: preferenceKey }));
      set({ unsaved: false });
      return true;
    } catch { set({ unsaved: true }); return false; }
  }
  return { store, hydrate, refresh, poll, edit, quantity, restore, submit, forget };
}
