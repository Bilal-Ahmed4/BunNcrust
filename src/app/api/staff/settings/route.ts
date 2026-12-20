import { demoRoute } from "@/lib/server/redis";
import type { NextRequest } from "next/server";
import { isDeepStrictEqual } from "node:util";
import { storeRevision } from "@/lib/server/revisions";
import { apiErrorResponse } from "@/lib/server/errors";
import { getOrderingProvider } from "@/lib/server/repo";
import { authorized, json } from "@/lib/server/staff-session";
import { Settings } from "@/types/staff";
import type { Store } from "@/types/store";

function response(store: Store) {
  const result = json(store);
  result.headers.set("ETag", storeRevision(store));
  return result;
}

function handleGET(request: NextRequest) {
  return authorized(request, async () => response(await getOrderingProvider().getStore()));
}

function handlePUT(request: NextRequest) {
  return authorized(request, async role => {
    const input = Settings.parse(await request.json());
    const provider = getOrderingProvider();
    const current = await provider.getStore();
    const expected = request.headers.get("if-match");
    if (expected && expected !== storeRevision(current)) return apiErrorResponse("CONFLICT");
    if (role !== "manager" && !isDeepStrictEqual({ ...current, isOpen: input.isOpen }, input)) {
      return apiErrorResponse("UNAUTHORIZED");
    }
    // Do not let demo edits rewrite operator names, payment methods or confirmation notes.
    const zones = current.deliveryZones.map(zone => {
      const edit = input.deliveryZones.find(z => z.id === zone.id);
      return edit ? { ...zone, available: edit.available, fee: edit.fee, minOrder: edit.minOrder } : zone;
    });
    const next = {
      ...current, isOpen: input.isOpen, deliveryZones: zones,
      hours: { ...current.hours, opensAt: input.hours.opensAt, closesAt: input.hours.closesAt },
      defaultEtaDelivery: input.defaultEtaDelivery, defaultEtaTakeaway: input.defaultEtaTakeaway,
    };
    if (!isDeepStrictEqual(next, input)) return apiErrorResponse("VALIDATION");
    const saved = await provider.updateStore(next, expected ?? storeRevision(current));
    return saved ? response(saved) : apiErrorResponse("CONFLICT");
  });
}

export const GET = demoRoute(handleGET);

export const PUT = demoRoute(handlePUT);
