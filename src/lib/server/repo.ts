import crypto from "node:crypto";
import { MENU_SEED } from "@/data/menu.seed";
import { STORE_SEED } from "@/data/store.seed";
import { calculateOrderPricing } from "@/lib/pricing";
import { canTransitionOrderStatus } from "@/lib/order-state";
import { MemoryIdempotencyStore } from "./idempotency";
import type { ApiErrorCode } from "@/types/api";
import type { MenuCatalog, MenuItem } from "@/types/menu";
import type { CreateOrderInput, Order, OrderStatus, PublicOrder } from "@/types/order";
import type { Store } from "@/types/store";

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
    reason?: string
  ): Promise<ProviderResult<Order>>;
  setItemAvailability(itemId: string, available: boolean): Promise<ProviderResult<MenuItem>>;
  updateStore(store: Store): Promise<Store>;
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
  saveStore(store: Store): Promise<Store>;
  saveMenuItem(item: MenuItem): Promise<MenuItem>;
  getOrder(id: string): Promise<Order | null>;
  saveOrder(order: Order): Promise<Order>;
  listOrders(): Promise<Order[]>;
  getIdempotentOrder(key: string): Promise<Order | null>;
  saveIdempotentOrder(key: string, order: Order): Promise<void>;
  reset(): Promise<void>;
}

export class MemoryRepository implements Repository {
  private categories = structuredClone(MENU_SEED.categories);
  private items = structuredClone(MENU_SEED.items);
  private store = structuredClone(STORE_SEED);
  private orders = new Map<string, Order>();
  private readonly idempotency = new MemoryIdempotencyStore();

  async getMenu(): Promise<MenuCatalog> {
    return {
      categories: structuredClone(this.categories),
      items: structuredClone(this.items),
    };
  }

  async getStore(): Promise<Store> {
    return structuredClone(this.store);
  }

  async saveStore(store: Store): Promise<Store> {
    this.store = structuredClone(store);
    return structuredClone(this.store);
  }

  async saveMenuItem(item: MenuItem): Promise<MenuItem> {
    const idx = this.items.findIndex((x) => x.id === item.id);
    if (idx >= 0) {
      this.items[idx] = structuredClone(item);
    } else {
      this.items.push(structuredClone(item));
    }
    return structuredClone(item);
  }

  async getOrder(id: string): Promise<Order | null> {
    const found = this.orders.get(id);
    return found ? structuredClone(found) : null;
  }

  async saveOrder(order: Order): Promise<Order> {
    this.orders.set(order.id, structuredClone(order));
    return structuredClone(order);
  }

  async listOrders(): Promise<Order[]> {
    return Array.from(this.orders.values())
      .map((o) => structuredClone(o))
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async getIdempotentOrder(key: string): Promise<Order | null> {
    return this.idempotency.get(key);
  }

  async saveIdempotentOrder(key: string, order: Order): Promise<void> {
    this.idempotency.set(key, structuredClone(order));
  }

  async reset(): Promise<void> {
    this.categories = structuredClone(MENU_SEED.categories);
    this.items = structuredClone(MENU_SEED.items);
    this.store = structuredClone(STORE_SEED);
    this.orders.clear();
    this.idempotency.clear();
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
    const existing = await this.repo.getIdempotentOrder(idempotencyKey);
    if (existing) {
      return { ok: true, data: existing, statusCode: 200 };
    }

    const [menu, store] = await Promise.all([this.repo.getMenu(), this.repo.getStore()]);
    const priced = calculateOrderPricing({
      lines: input.lines,
      menuItems: menu.items,
      store,
      mode: input.mode,
      sectorId: input.address?.sector,
      checkPriceChanges: true,
    });

    if (!priced.ok) {
      return { ok: false, code: priced.code, details: priced.details };
    }

    const now = new Date().toISOString();
    const id = crypto.randomBytes(9).toString("base64url");
    const shortNum = crypto.randomInt(1000, 9999);

    const order: Order = {
      id,
      code: `BC-${shortNum}`,
      mode: input.mode,
      lines: priced.lines,
      contact: input.contact,
      address: input.address,
      paymentMethod: input.paymentMethod,
      locale: input.locale,
      status: "received",
      statusHistory: [{ status: "received", at: now, by: "customer" }],
      pricing: priced.pricing,
      etaMinutes:
        input.mode === "delivery"
          ? store.defaultEtaDelivery
          : store.defaultEtaTakeaway,
      createdAt: now,
    };

    await this.repo.saveOrder(order);
    await this.repo.saveIdempotentOrder(idempotencyKey, order);

    return { ok: true, data: order, statusCode: 201 };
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

    await this.repo.saveOrder(updated);
    return { ok: true, data: updated };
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

  async updateOrderStatusByStaff(
    orderId: string,
    nextStatus: OrderStatus,
    reason?: string
  ): Promise<ProviderResult<Order>> {
    const order = await this.repo.getOrder(orderId);
    if (!order) {
      return { ok: false, code: "NOT_FOUND" };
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

    await this.repo.saveOrder(updated);
    return { ok: true, data: updated };
  }

  async setItemAvailability(
    itemId: string,
    available: boolean
  ): Promise<ProviderResult<MenuItem>> {
    const menu = await this.repo.getMenu();
    const item = menu.items.find((i) => i.id === itemId);
    if (!item) {
      return { ok: false, code: "NOT_FOUND", details: { itemId } };
    }
    const updated: MenuItem = { ...item, available };
    await this.repo.saveMenuItem(updated);
    return { ok: true, data: updated };
  }

  async updateStore(store: Store): Promise<Store> {
    return this.repo.saveStore(store);
  }
}

export function toPublicOrder(order: Order): PublicOrder {
  const { contact, address: _address, ...rest } = order;
  return {
    ...rest,
    contactName: contact.name,
  };
}

const globalForProvider = globalThis as unknown as {
  __bncMemoryRepo?: MemoryRepository;
  __bncProvider?: MockProvider;
};

export function getOrderingProvider(): MockProvider {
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
