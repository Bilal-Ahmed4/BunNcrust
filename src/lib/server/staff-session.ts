import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { StaffRole } from "@/types/store";
import { StaffLogin } from "@/types/staff";
import { apiErrorResponse } from "./errors";
import { applyMockNetworkEffects } from "./latency";

export const staffCookie = "bnc_staff";
const lifetime = 8 * 60 * 60;
const pinEntry = z.tuple([StaffRole, StaffLogin.shape.pin]);
type Session = { role: StaffRole; expires: number };
const scope = globalThis as typeof globalThis & {
  __bncStaff?: { sessions: Map<string, Session>; failures: number[] };
};
const memory = scope.__bncStaff ??= { sessions: new Map<string, Session>(), failures: [] };

function configuration() {
  const secret = process.env.STAFF_SESSION_SECRET?.trim();
  const entries = z.array(pinEntry).min(1).safeParse(
    process.env.STAFF_PINS?.split(",").map(s => s.trim().split(":"))
  );
  if (!secret || Buffer.byteLength(secret) < 32 || !entries.success) return;
  const pins = entries.data;
  if (new Set(pins.map(([, pin]) => pin)).size !== pins.length) return;
  return { secret, pins };
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function matches(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export function sessionFor(token?: string) {
  const config = configuration();
  if (!token || !config) return;
  const [id, mac, ...extra] = token.split(".");
  if (!id || !mac || extra.length || !matches(mac, sign(id, config.secret))) return;
  const session = memory.sessions.get(id);
  if (session && session.expires > Date.now()) return { ...session, id };
  memory.sessions.delete(id);
}

export function json(data: unknown) {
  return NextResponse.json(data, { headers: { "Cache-Control": "private, no-store" } });
}

export function sameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host") ?? request.nextUrl.host;
  return (!origin || origin === request.nextUrl.protocol + "//" + host) &&
    request.headers.get("sec-fetch-site") !== "cross-site" &&
    request.headers.get("content-type")?.split(";")[0]?.trim() === "application/json";
}

function cookie(response: NextResponse, value: string, maxAge: number, request: NextRequest) {
  response.cookies.set(staffCookie, value, {
    httpOnly: true, sameSite: "strict", path: "/", maxAge,
    secure: process.env.NODE_ENV === "production" || request.nextUrl.protocol === "https:",
  });
  return response;
}

export async function login(request: NextRequest) {
  if (!sameOrigin(request)) return apiErrorResponse("UNAUTHORIZED");
  const config = configuration();
  if (!config) return apiErrorResponse("INTERNAL", { reason: "staff_unconfigured" });
  const input = StaffLogin.safeParse(await request.json().catch(() => null));
  if (!input.success) return apiErrorResponse("VALIDATION");
  const now = Date.now();
  // A single bounded window for this single-process demo. Do not trust client IP headers.
  memory.failures = memory.failures.filter(at => now - at < 60_000);
  if (memory.failures.length >= 5) {
    const blocked = apiErrorResponse("RATE_LIMITED");
    blocked.headers.set("Retry-After", String(Math.ceil((memory.failures[0]! + 60_000 - now) / 1000)));
    return blocked;
  }
  const candidate = sign(input.data.pin, config.secret);
  const [match] = config.pins.filter(([, pin]) => matches(candidate, sign(pin, config.secret)));
  if (!match) {
    memory.failures.push(now);
    return apiErrorResponse("UNAUTHORIZED");
  }
  for (const [id, session] of memory.sessions) {
    if (session.expires <= now) memory.sessions.delete(id);
  }
  const previous = sessionFor(request.cookies.get(staffCookie)?.value);
  if (previous) memory.sessions.delete(previous.id);
  const id = randomBytes(32).toString("base64url");
  const role = match[0];
  memory.sessions.set(id, { role, expires: now + lifetime * 1000 });
  return cookie(json({ role }), id + "." + sign(id, config.secret), lifetime, request);
}

export function logout(request: NextRequest) {
  if (!sameOrigin(request)) return apiErrorResponse("UNAUTHORIZED");
  const current = sessionFor(request.cookies.get(staffCookie)?.value);
  if (current) memory.sessions.delete(current.id);
  return cookie(json({ ok: true }), "", 0, request);
}

export async function authorized(request: NextRequest, run: (role: StaffRole) => Promise<NextResponse>) {
  if (request.method !== "GET" && !sameOrigin(request)) return apiErrorResponse("UNAUTHORIZED");
  const token = request.cookies.get(staffCookie)?.value;
  if (!sessionFor(token)) return apiErrorResponse("UNAUTHORIZED");
  const chaos = await applyMockNetworkEffects(request.headers);
  if (chaos) return chaos;
  const session = sessionFor(token);
  if (!session) return apiErrorResponse("UNAUTHORIZED");
  try {
    const response = await run(session.role);
    response.headers.set("Cache-Control", "private, no-store");
    return response;
  } catch (error) {
    return apiErrorResponse(error instanceof z.ZodError || error instanceof SyntaxError ? "VALIDATION" : "INTERNAL");
  }
}
