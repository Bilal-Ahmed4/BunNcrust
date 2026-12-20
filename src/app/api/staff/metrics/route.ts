import { demoRoute } from "@/lib/server/redis";
import type { NextRequest } from "next/server";
import { getOrderingProvider } from "@/lib/server/repo";
import { authorized, json } from "@/lib/server/staff-session";
import { Metrics, MetricsRange } from "@/types/staff";

const date = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit",
});

function handleGET(request: NextRequest) {
  return authorized(request, async () => {
    const range = MetricsRange.parse(request.nextUrl.searchParams.get("range") ?? "today");
    const now = Date.now();
    const days = Array.from({ length: range === "7d" ? 7 : 1 }, (_, i) => ({
      date: date.format(now - i * 86_400_000), count: 0, completed: 0, cancelled: 0, value: 0,
    }));
    for (const order of await getOrderingProvider().listOrders()) {
      const day = days.find(d => d.date === date.format(new Date(order.createdAt)));
      if (!day) continue;
      day.count++;
      if (order.status === "cancelled") day.cancelled++;
      if (order.status === "completed") {
        day.completed++;
        day.value += order.pricing.total;
      }
    }
    return json(Metrics.parse({ range, days }));
  });
}

export const GET = demoRoute(handleGET);
