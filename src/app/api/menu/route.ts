import { demoRoute } from "@/lib/server/redis";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { applyMockNetworkEffects } from "@/lib/server/latency";
import { getOrderingProvider } from "@/lib/server/repo";

async function handleGET(request: NextRequest) {
  const chaosError = await applyMockNetworkEffects(request.headers);
  if (chaosError) return chaosError;

  const catalog = await getOrderingProvider().getMenu();
  const body = JSON.stringify(catalog);
  const etag = `"${crypto.createHash("sha1").update(body).digest("hex")}"`;

  if (request.headers.get("if-none-match") === etag) {
    return new NextResponse(null, { status: 304, headers: { ETag: etag } });
  }

  return NextResponse.json(catalog, {
    headers: {
      ETag: etag,
      "Cache-Control": "public, max-age=30, stale-while-revalidate=120",
    },
  });
}

export const GET = demoRoute(handleGET);
