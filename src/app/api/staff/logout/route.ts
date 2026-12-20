import { demoRoute } from "@/lib/server/redis";
import { logout } from "@/lib/server/staff-session";

export const POST = demoRoute(logout);
