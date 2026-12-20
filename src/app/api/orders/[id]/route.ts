import { demoRoute } from "@/lib/server/redis";
import { OrderId } from "@/types/order";
import { NextRequest, NextResponse } from "next/server";
import { apiErrorResponse } from "@/lib/server/errors";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider, toPublicOrder } from "@/lib/server/repo";

async function handleGET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const { id } = await context.params;
  if (!OrderId.safeParse(id).success) return apiErrorResponse("NOT_FOUND");
  const order = await getOrderingProvider().getOrder(id);
  if (!order) {
    return apiErrorResponse("NOT_FOUND", { orderId: id });
  }

  return NextResponse.json(toPublicOrder(order), { headers: { "Cache-Control": "no-store" } });
}

export const GET = demoRoute(handleGET);
