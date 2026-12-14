import { NextRequest, NextResponse } from "next/server";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider } from "@/lib/server/repo";

export async function GET(request: NextRequest) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const store = await getOrderingProvider().getStore();
  return NextResponse.json(store, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
