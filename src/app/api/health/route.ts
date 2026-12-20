import { NextResponse } from "next/server";
import { getOrderingProvider } from "@/lib/server/repo";
import { repositoryMode } from "@/lib/server/context";
import { withRepository } from "@/lib/server/redis";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };
  try {
    const store = await withRepository(() => getOrderingProvider().getStore());
    return NextResponse.json({
      ok: true, provider: "mock", repository: repositoryMode(),
      demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false", storeOpen: store.isOpen,
    }, { headers });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503, headers });
  }
}
