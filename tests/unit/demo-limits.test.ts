import { randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { expect, it, vi } from "vitest";
import { POST } from "@/app/api/orders/route";
import { resetDemoRepository } from "@/lib/server/repo";
import { state } from "@/lib/server/context";
import { takeaway } from "../fixtures/checkout";

it("limits demo submissions without retaining client addresses, expires the window and clears on reset", async () => {
  const post = () => POST(new NextRequest("https://localhost/api/orders", {
    method:"POST", headers: { "idempotency-key":randomUUID() }, body: JSON.stringify(takeaway),
  }));
  vi.useFakeTimers();
  try {
    state().submissions = Array(60).fill(Date.now());
    const blocked = await post();
    expect(blocked.status).toBe(429);
    expect(blocked.headers.get("retry-after")).toBe("60");
    vi.advanceTimersByTime(60001);
    expect((await post()).status).toBe(201);
    expect(state().submissions).toHaveLength(1);
    await resetDemoRepository();
    expect(state().submissions).toEqual([]);
  } finally { vi.useRealTimers(); }
});
