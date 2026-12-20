import { demoRoute } from "@/lib/server/redis";
import type { NextRequest } from "next/server";
import { z } from "zod";
import { apiErrorResponse } from "@/lib/server/errors";
import { getOrderingProvider } from "@/lib/server/repo";
import { authorized, json } from "@/lib/server/staff-session";
import { ItemUpdate } from "@/types/staff";

function handlePATCH(request: NextRequest, context: { params: Promise<{ itemId: string }> }) {
  return authorized(request, async role => {
    const id = z.string().min(1).parse((await context.params).itemId);
    const result = await getOrderingProvider().changeItem(id, ItemUpdate.parse(await request.json()), role, request.headers.get("if-match") ?? undefined);
    return result.ok ? json(result.data) : apiErrorResponse(result.code, result.details);
  });
}

export const PATCH = demoRoute(handlePATCH);
