import { demoRoute } from "@/lib/server/redis";
import type { NextRequest } from "next/server";
import { isTerminalOrderStatus } from "@/lib/order-state";
import { getOrderingProvider } from "@/lib/server/repo";
import { authorized, json } from "@/lib/server/staff-session";
import { OrderListQuery, OrderList } from "@/types/staff";

function handleGET(request: NextRequest) {
  return authorized(request, async () => {
    const query = OrderListQuery.parse(Object.fromEntries(request.nextUrl.searchParams));
    const { page, pageSize, sort, view } = query;
    const orders = (await getOrderingProvider().listOrders(query))
      .filter(o => !view || isTerminalOrderStatus(o.status) === (view === "history"));
    if (sort === "oldest") orders.reverse();
    return json(OrderList.parse({ total: orders.length, orders: orders.slice((page - 1) * pageSize, page * pageSize) }));
  });
}

export const GET = demoRoute(handleGET);
