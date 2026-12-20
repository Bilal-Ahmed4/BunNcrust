import { state } from "@/lib/server/context";
import { demoRoute } from "@/lib/server/redis";
import { NextRequest, NextResponse } from "next/server";
import { CreateOrderInput, IdempotencyKey } from "@/types/order";
import { apiErrorResponse } from "@/lib/server/errors";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider } from "@/lib/server/repo";

async function handlePOST(request: NextRequest) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const idempotencyKey = IdempotencyKey.safeParse(request.headers.get("idempotency-key"));
  if (!idempotencyKey.success) {
    return apiErrorResponse("VALIDATION", {
      field: "Idempotency-Key",
      reason: "uuid_required",
    });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return apiErrorResponse("VALIDATION", { reason: "invalid_json" });
  }

  const parsed = CreateOrderInput.safeParse(rawBody);
  if (!parsed.success) {
    return apiErrorResponse("VALIDATION", {
      issues: parsed.error.issues.map((i) => ({
        path: i.path.join("."),
        message: i.message,
      })),
    });
  }

  // Bound the entire class demo without keeping addresses or device IDs.
  const demo = state();
  const now = Date.now();
  demo.submissions = demo.submissions.filter(t => now - t < 60000);
  if (demo.submissions.length >= 60) {
    const response = apiErrorResponse("RATE_LIMITED");
    response.headers.set("Retry-After", String(Math.ceil((demo.submissions[0]! + 60000 - now) / 1000)));
    return response;
  }
  demo.submissions.push(now);
  const result = await getOrderingProvider().createOrder(
    parsed.data,
    idempotencyKey.data
  );
  if (!result.ok) {
    return apiErrorResponse(result.code, result.details);
  }

  return NextResponse.json(result.data, {
    status: result.statusCode ?? 201,
    headers: { "Cache-Control": "no-store" },
  });
}

export const POST = demoRoute(handlePOST);
