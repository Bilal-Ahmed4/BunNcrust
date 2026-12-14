import type { Order } from "@/types/order";

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

interface CachedIdempotentOrder {
  order: Order;
  expiresAt: number;
}

export class MemoryIdempotencyStore {
  private readonly cache = new Map<string, CachedIdempotentOrder>();

  get(key: string): Order | null {
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }
    return entry.order;
  }

  set(key: string, order: Order): void {
    this.cache.set(key, {
      order,
      expiresAt: Date.now() + TWENTY_FOUR_HOURS_MS,
    });
  }

  clear(): void {
    this.cache.clear();
  }
}
