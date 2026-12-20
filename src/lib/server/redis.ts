import { randomUUID } from "node:crypto";
import { z } from "zod";
import { NextRequest, NextResponse } from "next/server";
import { apiErrorBody } from "./errors";
import { emptyState, Facilitator, repositoryMode, Staff, transactions } from "./context";
import { MemoryRepository, OrderSnapshot } from "./repo";

// A single, small academic demo per namespace. A revision covers orders, replay
// keys and sessions together so reset, logout and concurrent writes are atomic.
const Snapshot = z.object({
  schema: z.literal(1), orders: OrderSnapshot, staff: Staff, facilitator: Facilitator,
  submissions: z.array(z.number().int().nonnegative()).max(60),
}).strict();
type Snapshot = z.infer<typeof Snapshot>;
const maxBytes = 2 * 1024 * 1024;
const seedTtl = z.coerce.number().int().min(86400).max(60 * 86400).default(86400);
const swap = `
if redis.call('GETRANGE', KEYS[1], 0, 35) ~= ARGV[1] then return 0 end
redis.call('SET', KEYS[1], ARGV[2], 'KEEPTTL')
return 1`;
function encode(snapshot: Snapshot) {
  const body = randomUUID() + JSON.stringify(Snapshot.parse(snapshot));
  if (Buffer.byteLength(body) > maxBytes) throw new Error("Demo storage limit reached");
  return body;
}
function decode(raw: string) {
  if (Buffer.byteLength(raw) > maxBytes) throw new Error("Invalid demo size");
  const version = z.string().uuid().parse(raw.slice(0,36));
  return { version, data: Snapshot.parse(JSON.parse(raw.slice(36))) };
}

export class RedisRepository {
  private readonly url: string;
  private readonly token: string;
  private readonly key: string;

  constructor() {
    const url = new URL(process.env.UPSTASH_REDIS_REST_URL ?? "");
    const local = url.hostname === "127.0.0.1" && url.protocol === "http:" && process.env.VERCEL !== "1";
    if ((!local && url.protocol !== "https:") || url.username || url.password || url.pathname !== "/" ||
        url.search || url.hash) throw new Error("Invalid Redis endpoint");
    this.url = url.origin;
    this.token = z.string().min(1).parse(process.env.UPSTASH_REDIS_REST_TOKEN);
    this.key = "bnc:v1:" + z.string().regex(/^[a-zA-Z0-9_-]{1,64}$/).parse(process.env.DEMO_NAMESPACE);
  }

  private async command(...args: string[]) {
    const response = await fetch(this.url, {
      method: "POST", redirect: "error", cache: "no-store", signal: AbortSignal.timeout(5000),
      headers: { Authorization: "Bearer " + this.token, "Content-Type": "application/json" },
      body: JSON.stringify(args),
    });
    if (!response.ok) throw new Error("Shared storage unavailable");
    const reply = z.object({ result: z.union([z.string(), z.number(), z.null()]) }).strict().parse(await response.json());
    return reply.result;
  }

  // Provisioning is explicit. A missing or expired key never silently starts
  // an empty store during a demo. NX protects existing sessions.
  async seed() {
    const initial = emptyState();
    const data = encode({ schema: 1, orders: await new MemoryRepository().snapshot(),
      staff: { sessions: [], failures: [] }, facilitator: initial.facilitator, submissions: [] });
    return (await this.command("SET", this.key, data, "EX", String(seedTtl.parse(process.env.DEMO_TTL_SECONDS)), "NX")) === "OK";
  }

  async transaction<T>(write: boolean, run: () => Promise<T>): Promise<T> {
    for (let attempt = 0; attempt < 12; attempt++) {
      const raw = await this.command("GET", this.key);
      if (typeof raw !== "string") throw new Error("Demo is unseeded or expired");
      const { version, data } = decode(raw);
      const before = write ? JSON.stringify(data) : "";
      const context = {
        repo: new MemoryRepository(data.orders), facilitator: data.facilitator, attempt,
        staff: { sessions: new Map(data.staff.sessions), failures: data.staff.failures },
        submissions: data.submissions,
      };
      const result = await transactions.run(context, run);
      if (!write) return result;
      const next: Snapshot = {
        schema: 1, orders: await context.repo.snapshot(), facilitator: context.facilitator,
        staff: { sessions: [...context.staff.sessions.entries()], failures: context.staff.failures },
        submissions: context.submissions,
      };
      if (JSON.stringify(next) === before) return result;
      if (await this.command("EVAL", swap, "1", this.key, version, encode(next)) === 1) return result;
      await new Promise(resolve => setTimeout(resolve, 5 + Math.random() * 30));
    }
    throw new Error("Shared demo busy");
  }
}

export async function withRepository<T>(run: () => Promise<T>, write = false) {
  if (repositoryMode() === "memory") return run();
  return new RedisRepository().transaction(write, run);
}

// Only side-effect-free handlers over the request snapshot may be retried.
// Recreate the body for each attempt, and release cookies only after commit.
export function demoRoute<Args extends unknown[]>(
  handler: (request: NextRequest, ...args: Args) => NextResponse | Promise<NextResponse>
) {
  return async (request: NextRequest, ...args: Args) => {
    try {
      if (repositoryMode() === "memory") return await handler(request, ...args);
      const write = request.method !== "GET" && request.method !== "HEAD";
      const body = write ? await request.text() : undefined;
      if (body && Buffer.byteLength(body) > 65536) {
        return NextResponse.json(apiErrorBody("VALIDATION"), { status: 413 });
      }
      return await withRepository(async () => handler(write ? new NextRequest(request.url, {
        method: request.method, headers: request.headers, body,
      }) : request, ...args), write);
    } catch {
      return NextResponse.json(apiErrorBody("INTERNAL"), {
        status: 503, headers: { "Cache-Control": "no-store", "Retry-After": "2" },
      });
    }
  };
}
