import { NextResponse } from "next/server";
import { getOrderingProvider } from "@/lib/server/repo";

export async function GET() {
  const provider = getOrderingProvider();
  const store = await provider.getStore();
  return NextResponse.json({
    ok: true,
    provider: provider.kind,
    repository: process.env.REPOSITORY ?? "memory",
    demoMode: process.env.NEXT_PUBLIC_DEMO_MODE !== "false",
    storeOpen: store.isOpen,
  });
}
