import { describe, expect, it } from "vitest";
import {
  canCustomerCancel,
  canTransitionOrderStatus,
  getTrackerSteps,
  getValidNextStatuses,
} from "@/lib/order-state";

describe("order state machine", () => {
  it("allows customer cancellation only in received or confirmed", () => {
    expect(canCustomerCancel("received")).toBe(true);
    expect(canCustomerCancel("confirmed")).toBe(true);
    expect(canCustomerCancel("preparing")).toBe(false);
    expect(canCustomerCancel("ready")).toBe(false);
    expect(canCustomerCancel("out_for_delivery")).toBe(false);
    expect(canCustomerCancel("completed")).toBe(false);
    expect(canCustomerCancel("cancelled")).toBe(false);
  });

  it("requires a reason for staff cancellation", () => {
    const missing = canTransitionOrderStatus({
      from: "preparing",
      to: "cancelled",
      mode: "delivery",
      actor: "staff",
    });
    expect(missing.ok).toBe(false);

    const withReason = canTransitionOrderStatus({
      from: "preparing",
      to: "cancelled",
      mode: "delivery",
      actor: "staff",
      reason: "Oven issue",
    });
    expect(withReason.ok).toBe(true);
  });

  it("branches takeaway vs delivery transitions after ready", () => {
    expect(getValidNextStatuses("ready", "takeaway", "staff")).toContain("completed");
    expect(getValidNextStatuses("ready", "takeaway", "staff")).not.toContain("out_for_delivery");

    expect(getValidNextStatuses("ready", "delivery", "staff")).toContain("out_for_delivery");
    expect(getValidNextStatuses("ready", "delivery", "staff")).not.toContain("completed");

    expect(getTrackerSteps("takeaway")).not.toContain("out_for_delivery");
    expect(getTrackerSteps("delivery")).toContain("out_for_delivery");
  });
});
