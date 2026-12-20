import { NextRequest, NextResponse } from "next/server";
import { CreateOrderInput, IdempotencyKey } from "@/types/order";
import { apiErrorResponse } from "@/lib/server/errors";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider } from "@/lib/server/repo";

export async function POST(request: NextRequest) {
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
