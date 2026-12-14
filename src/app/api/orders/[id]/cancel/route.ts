import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiErrorResponse } from "@/lib/server/errors";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider, toPublicOrder } from "@/lib/server/repo";

const CancelInput = z
  .object({
    reason: z.string().trim().max(160).optional(),
  })
  .optional();

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const { id } = await context.params;
  let body: unknown = undefined;
  try {
    const text = await request.text();
    if (text.trim().length > 0) {
      body = JSON.parse(text);
    }
  } catch {
    return apiErrorResponse("VALIDATION", { reason: "invalid_json" });
  }

  const parsed = CancelInput.safeParse(body);
  if (!parsed.success) {
    return apiErrorResponse("VALIDATION", { reason: "invalid_cancel_payload" });
  }

  const result = await getOrderingProvider().cancelOrderByCustomer(
    id,
    parsed.data?.reason
  );
  if (!result.ok) {
    return apiErrorResponse(result.code, result.details);
  }

  return NextResponse.json(toPublicOrder(result.data));
}
