import { z } from "zod";
import { transactions, repositoryMode, state } from "./context";
import crypto from "node:crypto";
import { storeRevision } from "./revisions";
import { MENU_SEED } from "@/data/menu.seed";
import { STORE_SEED } from "@/data/store.seed";
import { calculateOrderPricing } from "@/lib/pricing";
import { canTransitionOrderStatus } from "@/lib/order-state";
import { MemoryIdempotencyStore } from "./idempotency";
import { ApiErrorCode } from "@/types/api";
import { MenuCatalog, type MenuItem } from "@/types/menu";
import { CreateOrderInput, Order, type OrderStatus, PublicOrder, IdempotencyKey } from "@/types/order";
import { Store, StaffRole } from "@/types/store";
import { itemRevision, StatusUpdate, ItemUpdate } from "@/types/staff";
import { isDeepStrictEqual } from "node:util";

type Transition = {
  orderId: string; update: StatusUpdate; expires: number; result: Promise<ProviderResult<Order>>;
};
type MenuChange = { at: string; actor: StaffRole; itemId: string; before: ItemUpdate; after: ItemUpdate };


export type ProviderResult<T> =
  | { ok: true; data: T; statusCode?: number }
  | { ok: false; code: ApiErrorCode; details?: Record<string, unknown> };

/**
 * Core boundary interface implemented by MockProvider today and optionally
 * by a future VendorProvider (docs/04-implementation/integration-readiness.md).
 */
export interface OrderingProvider {
  readonly kind: "mock" | "vendor";
  getMenu(): Promise<MenuCatalog>;
  getStore(): Promise<Store>;
  createOrder(
    input: CreateOrderInput,
    idempotencyKey: string
  ): Promise<ProviderResult<Order>>;
  getOrder(orderId: string): Promise<Order | null>;
  cancelOrderByCustomer(
    orderId: string,
    reason?: string
  ): Promise<ProviderResult<Order>>;
  listOrders(filter?: { status?: OrderStatus; q?: string }): Promise<Order[]>;
  updateOrderStatusByStaff(
    orderId: string,
    nextStatus: OrderStatus,
    reason?: string,
    options?: Pick<StatusUpdate, "expectedStatus" | "etaMinutes">
  ): Promise<ProviderResult<Order>>;
  transitionOnce(orderId: string, update: StatusUpdate, key: string): Promise<ProviderResult<Order>>;
  changeItem(id: string, change: ItemUpdate, actor: StaffRole, expected?: string): Promise<ProviderResult<MenuItem>>;
  setItemAvailability(itemId: string, available: boolean): Promise<ProviderResult<MenuItem>>;
  updateStore(store: Store, expected?: string): Promise<Store | null>;
}

/**
 * Documented adapter contract for future third-party POS integration.
 * Intentionally uninstantiated until the owner supplies written API permission.
 */
export interface VendorProvider extends OrderingProvider {
  readonly kind: "vendor";
  readonly vendorName: string;
}

export interface Repository {
  getMenu(): Promise<MenuCatalog>;
  getStore(): Promise<Store>;
  saveStore(store: Store, expected?: string): Promise<Store | null>;
  saveMenuItem(item: MenuItem, expected?: string): Promise<MenuItem | null>;
  getOrder(id: string): Promise<Order | null>;
  updateOrder(order: Order, expectedStatus: OrderStatus): Promise<ProviderResult<Order>>;
  listOrders(): Promise<Order[]>;
  replay(key: string, input: CreateOrderInput): Promise<ProviderResult<Order> | null>;
  insertOnce(key: string, input: CreateOrderInput, order: Order): Promise<ProviderResult<Order>>;
  readonly transitions: Map<string, Transition>;
  readonly menuAudit: MenuChange[];
  reset(): Promise<void>;
}

const savedResult = z.discriminatedUnion("ok", [
  z.object({ ok: z.literal(true), data: Order, statusCode: z.number().optional() }),
  z.object({ ok: z.literal(false), code: ApiErrorCode, details: z.record(z.unknown()).optional() }),
]);
export const OrderSnapshot = z.object({
  menu: MenuCatalog, store: Store, orders: z.array(Order),
  submissions: z.array(z.tuple([IdempotencyKey, z.object({
    input: CreateOrderInput, order: Order, expiresAt: z.number(),
  })])),
  transitions: z.array(z.tuple([IdempotencyKey, z.object({
    orderId: z.string(), update: StatusUpdate, expires: z.number(), result: savedResult,
  })])),
  audit: z.array(z.object({
    at: z.string().datetime(), actor: StaffRole, itemId: z.string(), before: ItemUpdate, after: ItemUpdate,
  })).max(500),
}).strict();
type Snapshot = z.infer<typeof OrderSnapshot>;

export class MemoryRepository implements Repository {
  private categories = structuredClone(MENU_SEED.categories);
  private items = structuredClone(MENU_SEED.items);
  private store = structuredClone(STORE_SEED);
  private orders = new Map<string, Order>();
  readonly transitions = new Map<string, Transition>();
  readonly menuAudit: MenuChange[] = [];
  private readonly idempotency = new MemoryIdempotencyStore();

  constructor(data?: Snapshot) {
    if (!data) return;
    this.categories = data.menu.categories;
    this.items = data.menu.items;
    this.store = data.store;
    this.orders = new Map(data.orders.map(o => [o.id, o]));
    this.idempotency.restore(data.submissions);
    for (const [key, entry] of data.transitions) {
      this.transitions.set(key, { ...entry, result: Promise.resolve(entry.result) });
    }
    this.menuAudit.push(...data.audit);
  }

  async snapshot(): Promise<Snapshot> {
    const transitions: Snapshot["transitions"] = [];
    for (const [key, entry] of this.transitions) {
      if (entry.expires > Date.now()) transitions.push([key, { ...entry, result: await entry.result }]);
    }
    return {
      menu: await this.getMenu(), store: await this.getStore(), orders: [...this.orders.values()],
      submissions: this.idempotency.entries(), transitions, audit: this.menuAudit,
    };
  }

  async getMenu(): Promise<MenuCatalog> {
    return {
      categories: structuredClone(this.categories),
      items: structuredClone(this.items),
    };
  }

  async getStore(): Promise<Store> {
    return structuredClone(this.store);
  }

  async saveStore(store: Store, expected?: string): Promise<Store | null> {
    if (expected && storeRevision(this.store) !== expected) return null;
    this.store = Store.parse(store);
    return structuredClone(this.store);
  }

  async saveMenuItem(item: MenuItem, expected?: string): Promise<MenuItem | null> {
    const items = [...this.items];
    const index = items.findIndex((current) => current.id === item.id);
    if (expected && (index < 0 || expected !== itemRevision(items[index]!))) return null;
    items[index < 0 ? items.length : index] = item;
    this.items = MenuCatalog.parse({ categories: this.categories, items }).items;
    return structuredClone(item);
  }

  async getOrder(id: string): Promise<Order | null> {
    const found = this.orders.get(id);
    return found ? structuredClone(found) : null;
  }

  async updateOrder(order: Order, expectedStatus: OrderStatus): Promise<ProviderResult<Order>> {
    if (this.orders.get(order.id)?.status !== expectedStatus) {
      return { ok: false, code: "CONFLICT" };
    }
    this.orders.set(order.id, Order.parse(order));
    return { ok: true, data: order };
  }

  async listOrders(): Promise<Order[]> {
    return Array.from(this.orders.values())
      .map((o) => structuredClone(o))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async replay(key: string, input: CreateOrderInput) {
    return this.idempotency.get(key, input);
  }

  async insertOnce(key: string, input: CreateOrderInput, order: Order): Promise<ProviderResult<Order>> {
    // Check and write without yielding. A shared repository must do this atomically too.
    const replay = this.idempotency.get(key, input);
    if (replay) return replay;
    this.orders.set(order.id, structuredClone(order));
    this.idempotency.set(key, input, order);
    return { ok: true, data: order, statusCode: 201 };
  }

  async reset(): Promise<void> {
    this.categories = structuredClone(MENU_SEED.categories);
    this.items = structuredClone(MENU_SEED.items);
    this.store = structuredClone(STORE_SEED);
    this.orders.clear();
    this.idempotency.clear();
    this.transitions.clear();
    this.menuAudit.length = 0;
  }
}

export class MockProvider implements OrderingProvider {
  readonly kind = "mock" as const;

  constructor(private readonly repo: Repository) {}

  async getMenu(): Promise<MenuCatalog> {
    return this.repo.getMenu();
  }

  async getStore(): Promise<Store> {
    return this.repo.getStore();
  }

  async createOrder(
    input: CreateOrderInput,
    idempotencyKey: string
  ): Promise<ProviderResult<Order>> {
    const submission = CreateOrderInput.safeParse(input);
    const key = IdempotencyKey.safeParse(idempotencyKey);
    if (!submission.success || !key.success) return { ok: false, code: "VALIDATION" };
    input = submission.data;
    const replay = await this.repo.replay(key.data, input);
    if (replay) return replay;

    const [menu, store] = await Promise.all([this.repo.getMenu(), this.repo.getStore()]);
    const priced = calculateOrderPricing({
      lines: input.lines,
      menuItems: menu.items,
      store,
      mode: input.mode,
      sectorId: input.mode === "delivery" ? input.address.sector : undefined,
      deliveryFeeSeen: input.mode === "delivery" ? input.deliveryFeeSeen : undefined,
      checkPriceChanges: true,
    });

    if (!priced.ok) {
      return { ok: false, code: priced.code, details: priced.details };
    }

    const now = new Date().toISOString();
    const id = crypto.randomBytes(9).toString("base64url");
    const shortNum = crypto.randomInt(1000, 9999);

    const order = Order.parse({
      id,
      code: `BC-${shortNum}`,
      mode: input.mode,
      lines: priced.lines,
      contact: input.contact,
      orderNote: input.orderNote,
      ...(input.mode === "delivery" ? { address: input.address } : {}),
      paymentMethod: input.paymentMethod,
      locale: input.locale,
      status: "received",
      statusHistory: [{ status: "received", at: now, by: "customer" }],
      pricing: priced.pricing,
      etaMinutes: input.mode === "delivery" ? store.defaultEtaDelivery : null,
      createdAt: now,
    });

    return this.repo.insertOnce(key.data, input, order);
  }

  async getOrder(orderId: string): Promise<Order | null> {
    return this.repo.getOrder(orderId);
  }

  async cancelOrderByCustomer(
    orderId: string,
    reason?: string
  ): Promise<ProviderResult<Order>> {
    const order = await this.repo.getOrder(orderId);
    if (!order) {
      return { ok: false, code: "NOT_FOUND" };
    }

    const check = canTransitionOrderStatus({
      from: order.status,
      to: "cancelled",
      mode: order.mode,
      actor: "customer",
      reason,
    });

    if (!check.ok) {
      return { ok: false, code: "CONFLICT", details: { reason: check.reason } };
    }

    const updated: Order = {
      ...order,
      status: "cancelled",
      cancelReason: reason?.trim() || "Cancelled by customer",
      statusHistory: [
        ...order.statusHistory,
        {
          status: "cancelled",
          at: new Date().toISOString(),
          by: "customer",
          ...(reason?.trim() ? { reason: reason.trim() } : {}),
        },
      ],
    };

    return this.repo.updateOrder(updated, order.status);
  }

  async listOrders(filter?: { status?: OrderStatus; q?: string }): Promise<Order[]> {
    const all = await this.repo.listOrders();
    return all.filter((o) => {
      if (filter?.status && o.status !== filter.status) return false;
      if (filter?.q) {
        const needle = filter.q.toLowerCase();
        const matchesCode = o.code.toLowerCase().includes(needle);
        const matchesName = o.contact.name.toLowerCase().includes(needle);
        if (!matchesCode && !matchesName) return false;
      }
      return true;
    });
  }

  async transitionOnce(orderId: string, update: StatusUpdate, key: string): Promise<ProviderResult<Order>> {
    const now = Date.now();
    const cache = this.repo.transitions;
    for (const [id, entry] of cache) {
      if (entry.expires > now) break;
      cache.delete(id);
    }
    const prior = cache.get(key);
    if (prior) {
      if (prior.orderId !== orderId || !isDeepStrictEqual(prior.update, update)) {
        return { ok: false, code: "CONFLICT" } as const;
      }
      return structuredClone(await prior.result);
    }
    // Register the in-flight work before yielding, including for concurrent retries.
    const result = this.updateOrderStatusByStaff(orderId, update.status, update.reason, update);
    cache.set(key, { orderId, update, result, expires: now + 86_400_000 });
    try {
      return structuredClone(await result);
    } catch (error) {
      cache.delete(key);
      throw error;
    }
  }

  async updateOrderStatusByStaff(
    orderId: string,
    nextStatus: OrderStatus,
    reason?: string,
    options?: Pick<StatusUpdate, "expectedStatus" | "etaMinutes">
  ): Promise<ProviderResult<Order>> {
    const order = await this.repo.getOrder(orderId);
    if (!order) {
      return { ok: false, code: "NOT_FOUND" };
    }

    if (options?.expectedStatus && options.expectedStatus !== order.status) {
      return { ok: false, code: "CONFLICT" };
    }
    const check = canTransitionOrderStatus({
      from: order.status,
      to: nextStatus,
      mode: order.mode,
      actor: "staff",
      reason,
    });

    if (!check.ok) {
      return { ok: false, code: "CONFLICT", details: { reason: check.reason } };
    }

    const updated: Order = {
      ...order,
      ...(options?.etaMinutes ? { etaMinutes: options.etaMinutes } : {}),
      status: nextStatus,
      ...(nextStatus === "cancelled" && reason ? { cancelReason: reason.trim() } : {}),
      statusHistory: [
        ...order.statusHistory,
        {
          status: nextStatus,
          at: new Date().toISOString(),
          by: "staff",
          ...(reason?.trim() ? { reason: reason.trim() } : {}),
        },
      ],
    };

    return this.repo.updateOrder(updated, order.status);
  }

  async setItemAvailability(
    itemId: string,
    available: boolean
  ): Promise<ProviderResult<MenuItem>> {
    return this.changeItem(itemId, { available }, "counter");
  }

  async changeItem(itemId: string, change: ItemUpdate, actor: StaffRole, expected?: string): Promise<ProviderResult<MenuItem>> {
    const item = (await this.repo.getMenu()).items.find(i => i.id === itemId);
    if (!item) return { ok: false, code: "NOT_FOUND" };
    if (item.priceTBC) {
      return { ok: false, code: "VALIDATION", details: { itemId, reason: "price_tbc" } };
    }
    if (change.basePrice !== undefined && actor !== "manager") return { ok: false, code: "UNAUTHORIZED" };
    const next = { ...item, ...change };
    const saved = await this.repo.saveMenuItem(next, expected ?? itemRevision(item));
    if (!saved) return { ok: false, code: "CONFLICT" };
    const audit = this.repo.menuAudit;
    audit.push({
      actor, itemId, at: new Date().toISOString(),
      before: { available: item.available, basePrice: item.basePrice },
      after: { available: next.available, basePrice: next.basePrice },
    });
    if (audit.length > 500) audit.shift();
    return { ok: true, data: next };
  }

  async updateStore(store: Store, expected?: string): Promise<Store | null> {
    return this.repo.saveStore(store, expected);
  }
}

export function toPublicOrder(order: Order): PublicOrder {
  return PublicOrder.parse(order);
}

const globalForProvider = globalThis as unknown as {
  __bncMemoryRepo?: MemoryRepository;
  __bncProvider?: MockProvider;
};

export function getOrderingProvider(): MockProvider {
  const shared = transactions.getStore();
  if (shared) return new MockProvider(shared.repo);
  if (repositoryMode() !== "memory") throw new Error("Missing repository transaction");
  if (!globalForProvider.__bncMemoryRepo) {
    globalForProvider.__bncMemoryRepo = new MemoryRepository();
  }
  if (!globalForProvider.__bncProvider) {
    globalForProvider.__bncProvider = new MockProvider(
      globalForProvider.__bncMemoryRepo
    );
  }
  return globalForProvider.__bncProvider;
}

export function getMemoryRepositoryForTests(): MemoryRepository {
  getOrderingProvider();
  return globalForProvider.__bncMemoryRepo!; // safe: initialized immediately above
}

/** Only used by the authenticated facilitator in a dedicated demo process. */
export function resetDemoRepository() {
  const current = transactions.getStore();
  state().submissions = [];
  if (current) return current.repo.reset();
  return getMemoryRepositoryForTests().reset();
}
