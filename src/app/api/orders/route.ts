import { NextRequest, NextResponse } from "next/server";
import { CreateOrderInput } from "@/types/order";
import { apiErrorResponse } from "@/lib/server/errors";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider } from "@/lib/server/repo";

export async function POST(request: NextRequest) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const idempotencyKey = request.headers.get("idempotency-key")?.trim();
  if (!idempotencyKey || idempotencyKey.length < 8) {
    return apiErrorResponse("VALIDATION", {
      field: "Idempotency-Key",
      reason: "idempotency_key_required",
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
    idempotencyKey
  );
  if (!result.ok) {
    return apiErrorResponse(result.code, result.details);
  }

  return NextResponse.json(result.data, { status: result.statusCode ?? 201 });
}
