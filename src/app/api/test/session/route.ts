import { demoRoute } from "@/lib/server/redis";
import { command, read } from "@/lib/server/study";

export const POST = demoRoute(command);
export const GET = demoRoute(read);
