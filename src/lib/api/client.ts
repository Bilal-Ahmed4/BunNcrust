import type { z } from "zod";
import { ApiErrorResponse, type ApiErrorBody } from "@/types/api";
import { MenuCatalog } from "@/types/menu";
import { CancelInput, CreateOrderInput, IdempotencyKey, Order, OrderId, PublicOrder } from "@/types/order";
import { Store } from "@/types/store";

export class OrderingError extends Error {
  constructor(readonly status: number, readonly error: ApiErrorBody) {
    super(error.message);
  }
}

export async function request<Schema extends z.ZodTypeAny>(
  path: string,
  schema: Schema,
  init?: RequestInit,
  onHeaders?: (headers: Headers) => void
): Promise<z.output<Schema>> {
  const response = await fetch(`/api/${path}`, init);
  const payload: unknown = await response.json();
  if (!response.ok) {
    throw new OrderingError(response.status, ApiErrorResponse.parse(payload).error);
  }
  onHeaders?.(response.headers);
  return schema.parse(payload);
}

export const orderingApi = {
  menu: () => request("menu", MenuCatalog, { cache: "no-store" }),
  store: () => request("store", Store, { cache: "no-store" }),
  order: (id: string) => request(`orders/${OrderId.parse(id)}`, PublicOrder, { cache: "no-store" }),

  // The caller retains the same key for retries of one reviewed submission.
  createOrder: (input: CreateOrderInput, key: string) =>
    request("orders", Order, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": IdempotencyKey.parse(key) },
      body: JSON.stringify(CreateOrderInput.parse(input)),
    }),
  cancelOrder: (id: string, input: CancelInput = {}) =>
    request(`orders/${OrderId.parse(id)}/cancel`, PublicOrder, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(CancelInput.parse(input)),
    }),
};
