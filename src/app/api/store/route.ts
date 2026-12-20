import { demoRoute } from "@/lib/server/redis";
import { NextRequest, NextResponse } from "next/server";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider } from "@/lib/server/repo";

async function handleGET(request: NextRequest) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const store = await getOrderingProvider().getStore();
  return NextResponse.json(store, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export const GET = demoRoute(handleGET);
