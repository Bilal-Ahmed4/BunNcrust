import { demoRoute } from "@/lib/server/redis";
import type { NextRequest } from "next/server";
import { apiErrorResponse } from "@/lib/server/errors";
import { getOrderingProvider } from "@/lib/server/repo";
import { authorized, json } from "@/lib/server/staff-session";
import { IdempotencyKey, OrderId } from "@/types/order";
import { StatusUpdate } from "@/types/staff";

function handlePATCH(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  return authorized(request, async () => {
    const id = OrderId.parse((await context.params).id);
    const key = IdempotencyKey.parse(request.headers.get("idempotency-key"));
    const update = StatusUpdate.parse(await request.json());
    const result = await getOrderingProvider().transitionOnce(id, update, key);
    return result.ok ? json(result.data) : apiErrorResponse(result.code, result.details);
  });
}

export const PATCH = demoRoute(handlePATCH);
