import { AsyncLocalStorage } from "node:async_hooks";
import { z } from "zod";
import { StaffRole } from "@/types/store";
import { TestSession } from "@/types/test-session";
import type { MemoryRepository } from "./repo";

const timestamp = z.number().int().nonnegative();
export const Facilitator = z.object({
  access: z.string().uuid().optional(), expires: timestamp, failed: z.array(timestamp),
  study: TestSession.nullable(), join: z.string().uuid().nullable(), seen: timestamp,
}).strict();
export const Staff = z.object({
  sessions: z.array(z.tuple([z.string(), z.object({ role: StaffRole, expires: timestamp }).strict()])),
  failures: z.array(timestamp),
}).strict();

type StaffSession = z.infer<typeof Staff>["sessions"][number][1];
type State = {
  staff: { sessions: Map<string, StaffSession>; failures: number[] };
  facilitator: z.infer<typeof Facilitator>;
  submissions: number[];
};
type Transaction = State & { repo: MemoryRepository; attempt: number };
const scope = globalThis as typeof globalThis & {
  __bncTransactions?: AsyncLocalStorage<Transaction>;
  __bncLocalState?: State;
};
export const transactions = scope.__bncTransactions ??= new AsyncLocalStorage<Transaction>();
export function emptyState(): State {
  return {
    staff: { sessions: new Map(), failures: [] }, submissions: [],
    facilitator: { expires: 0, failed: [], study: null, join: null, seen: 0 },
  };
}
export function repositoryMode() {
  const value = process.env.REPOSITORY ?? "memory";
  if (process.env.VERCEL === "1" && (value !== "redis" || process.env.NEXT_PUBLIC_DEMO_MODE !== "true")) {
    throw new Error("Hosted demos require Redis and demo mode");
  }
  return z.enum(["memory", "redis"]).parse(value);
}
export function state(): State {
  const current = transactions.getStore();
  if (current) return current;
  if (repositoryMode() !== "memory") throw new Error("Missing repository transaction");
  return scope.__bncLocalState ??= emptyState();
}
