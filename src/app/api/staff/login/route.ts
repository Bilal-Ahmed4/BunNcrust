import { demoRoute } from "@/lib/server/redis";
import { login } from "@/lib/server/staff-session";

export const POST = demoRoute(login);
