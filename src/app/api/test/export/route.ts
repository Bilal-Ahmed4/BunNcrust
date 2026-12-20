import { demoRoute } from "@/lib/server/redis";
import { download } from "@/lib/server/study";

export const GET = demoRoute(download);
