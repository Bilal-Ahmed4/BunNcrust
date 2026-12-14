import type { FulfilmentMode, OrderStatus } from "@/types/order";

const CUSTOMER_CANCELLABLE_STATUSES: ReadonlySet<OrderStatus> = new Set([
  "received",
  "confirmed",
]);

const TERMINAL_STATUSES: ReadonlySet<OrderStatus> = new Set([
  "completed",
  "cancelled",
]);

const STAFF_CANCELLABLE_STATUSES: ReadonlySet<OrderStatus> = new Set([
  "received",
  "confirmed",
  "preparing",
  "ready",
  "out_for_delivery",
]);

const ALLOWED_FORWARD_TRANSITIONS: Record<
  OrderStatus,
  Record<FulfilmentMode, readonly OrderStatus[]>
> = {
  received: {
    takeaway: ["confirmed"],
    delivery: ["confirmed"],
  },
  confirmed: {
    takeaway: ["preparing"],
    delivery: ["preparing"],
  },
  preparing: {
    takeaway: ["ready"],
    delivery: ["ready"],
  },
  ready: {
    takeaway: ["completed"],
    delivery: ["out_for_delivery"],
  },
  out_for_delivery: {
    takeaway: [],
    delivery: ["completed"],
  },
  completed: {
    takeaway: [],
    delivery: [],
  },
  cancelled: {
    takeaway: [],
    delivery: [],
  },
};

export function isTerminalOrderStatus(status: OrderStatus): boolean {
  return TERMINAL_STATUSES.has(status);
}

export function canCustomerCancel(status: OrderStatus): boolean {
  return CUSTOMER_CANCELLABLE_STATUSES.has(status);
}

export function canStaffCancel(status: OrderStatus): boolean {
  return STAFF_CANCELLABLE_STATUSES.has(status);
}

export function getValidNextStatuses(
  current: OrderStatus,
  mode: FulfilmentMode,
  actor: "customer" | "staff"
): OrderStatus[] {
  if (actor === "customer") {
    return canCustomerCancel(current) ? ["cancelled"] : [];
  }
  const forward = [...ALLOWED_FORWARD_TRANSITIONS[current][mode]];
  if (canStaffCancel(current)) {
    forward.push("cancelled");
  }
  return forward;
}

export function canTransitionOrderStatus(params: {
  from: OrderStatus;
  to: OrderStatus;
  mode: FulfilmentMode;
  actor: "customer" | "staff";
  reason?: string;
}): { ok: true } | { ok: false; reason: string } {
  const { from, to, mode, actor, reason } = params;
  if (to === "cancelled" && actor === "staff" && (!reason || reason.trim().length < 2)) {
    return { ok: false, reason: "staff_cancel_reason_required" };
  }
  const allowed = getValidNextStatuses(from, mode, actor);
  if (!allowed.includes(to)) {
    return { ok: false, reason: "illegal_status_transition" };
  }
  return { ok: true };
}

export function getTrackerSteps(mode: FulfilmentMode): readonly OrderStatus[] {
  return mode === "delivery"
    ? ["received", "confirmed", "preparing", "ready", "out_for_delivery", "completed"]
    : ["received", "confirmed", "preparing", "ready", "completed"];
}
