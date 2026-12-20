import { demoRoute } from "@/lib/server/redis";
import { signal } from "@/lib/server/study";

export const POST = demoRoute(signal);
