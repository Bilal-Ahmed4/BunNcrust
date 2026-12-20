import { transactions } from "./context";
import { apiErrorResponse } from "./errors";
import type { NextResponse } from "next/server";
import type { ApiErrorResponse } from "@/types/api";

export type ChaosMode = "fail" | "slow" | "offline";

function isUnitTestEnv(): boolean {
  return process.env.NODE_ENV === "test" || Boolean(process.env.VITEST);
}

function parseRange(raw: string | undefined): [number, number] {
  if (!raw) return [250, 800];
  const parts = raw.split("-").map((n) => Number.parseInt(n.trim(), 10));
  const min = parts[0];
  const max = parts[1] ?? min;
  if (min === undefined || max === undefined || Number.isNaN(min) || Number.isNaN(max)) {
    return [250, 800];
  }
  return [Math.max(0, min), Math.max(min, max)];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Simulate configurable latency and optional fault injection (`x-chaos` header)
 * in non-production / test-mode environments (§6.3). Always disabled in unit tests.
 */
export async function applyMockNetworkEffects(
  headers?: Headers
): Promise<NextResponse<ApiErrorResponse> | null> {
  if (isUnitTestEnv() || transactions.getStore()?.attempt) {
    return null;
  }

  const allowChaosHeader = process.env.NODE_ENV !== "production";

  const chaos = allowChaosHeader
    ? (headers?.get("x-chaos")?.toLowerCase() as ChaosMode | undefined)
    : undefined;

  if (chaos === "offline") {
    return apiErrorResponse("INTERNAL", { chaos: "offline" });
  }

  if (chaos === "slow") {
    await sleep(3000);
  } else {
    const [min, max] = parseRange(process.env.MOCK_LATENCY_MS);
    const delay = min + Math.floor(Math.random() * (max - min + 1));
    if (delay > 0) {
      await sleep(delay);
    }
  }

  if (chaos === "fail") {
    return apiErrorResponse("INTERNAL", { chaos: "fail" });
  }

  const failureRate = Number.parseFloat(process.env.MOCK_FAILURE_RATE ?? "0");
  if (!Number.isNaN(failureRate) && failureRate > 0 && Math.random() < failureRate) {
    return apiErrorResponse("INTERNAL", { chaos: "random_failure" });
  }

  return null;
}
