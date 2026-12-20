import { isDeepStrictEqual } from "node:util";
import type { CreateOrderInput, Order } from "@/types/order";

const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

interface CachedSubmission {
  input: CreateOrderInput;
  order: Order;
  expiresAt: number;
}

export type Replay =
  | { ok: true; data: Order; statusCode: 200 }
  | { ok: false; code: "CONFLICT" };

export class MemoryIdempotencyStore {
  private readonly cache = new Map<string, CachedSubmission>();

  get(key: string, input: CreateOrderInput): Replay | null {
    const now = Date.now();
    // Insertion order is expiry order, since keys are only written on first use.
    for (const [id, entry] of this.cache) {
      if (entry.expiresAt > now) break;
      this.cache.delete(id);
    }
    const entry = this.cache.get(key);
    if (!entry) return null;
    if (!isDeepStrictEqual(entry.input, input)) return { ok: false, code: "CONFLICT" };
    return { ok: true, data: structuredClone(entry.order), statusCode: 200 };
  }

  set(key: string, input: CreateOrderInput, order: Order): void {
    this.cache.set(key, {
      input: structuredClone(input),
      order: structuredClone(order),
      expiresAt: Date.now() + TWENTY_FOUR_HOURS_MS,
    });
  }

  entries() {
    return [...this.cache.entries()].filter(([, entry]) => entry.expiresAt > Date.now());
  }

  restore(entries: [string, CachedSubmission][]) {
    this.clear();
    for (const [key, entry] of entries) this.cache.set(key, entry);
  }

  clear(): void {
    this.cache.clear();
  }
}
