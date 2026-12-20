import { z } from "zod";
import { MenuItem } from "@/types/menu";
import { Order, OrderId, IdempotencyKey } from "@/types/order";
import { itemRevision, ItemUpdate, OrderList, StatusUpdate, Metrics, Settings, StaffLogin } from "@/types/staff";
import { StaffRole, Store } from "@/types/store";
import { request } from "./client";

function write(method: string, input: unknown, headers?: Record<string, string>): RequestInit {
  return { method, headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(input) };
}

async function settings(store?: Store, revision?: string) {
  let version = "";
  const result = await request("staff/settings", Store, store
    ? write("PUT", Settings.parse(store), revision ? { "If-Match": revision } : {})
    : { cache: "no-store" }, h => { version = h.get("ETag") ?? ""; });
  return { store: result, version };
}

export const staffApi = {
  login: (pin: string) => request("staff/login", z.object({ role: StaffRole }), write("POST", StaffLogin.parse({ pin }))),
  logout: () => request("staff/logout", z.object({ ok: z.literal(true) }), write("POST", {})),
  orders: (query: string) => request("staff/orders?" + query, OrderList, { cache: "no-store" }),
  advance: (id: string, update: StatusUpdate, key: string) =>
    request("staff/orders/" + OrderId.parse(id) + "/status", Order,
      write("PATCH", StatusUpdate.parse(update), { "Idempotency-Key": IdempotencyKey.parse(key) })),
  item: (item: MenuItem, input: ItemUpdate) =>
    request("staff/menu/" + encodeURIComponent(item.id), MenuItem, write("PATCH", ItemUpdate.parse(input), { "If-Match": itemRevision(item) })),
  settings,
  metrics: (range: Metrics["range"]) => request("staff/metrics?range=" + range, Metrics, { cache: "no-store" }),
};
