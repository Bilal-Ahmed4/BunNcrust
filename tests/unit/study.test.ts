import { randomInt, randomUUID } from "node:crypto";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET as read, POST as command } from "@/app/api/test/session/route";
import { POST as signal } from "@/app/api/test/events/route";
import { GET as download } from "@/app/api/test/export/route";
import { getOrderingProvider } from "@/lib/server/repo";
import { Reading } from "@/types/test-session";
import { susScore } from "@/lib/analytics/study";
import { groupTotals } from "@/components/customer/groups";
import { copy } from "@/components/test/copy";
import { delivery } from "../fixtures/checkout";

const pin = String(randomInt(100000,999999));
const origin = "https://localhost";
let cookie = "";
function request(path: string, body?: unknown, extra: Record<string,string> = {}) {
  return new NextRequest(origin + "/api/test/" + path, {
    method: body ? "POST" : "GET", body: JSON.stringify(body),
    headers: { origin, cookie, "content-type":"application/json", ...extra },
  });
}
const send = (body: unknown) => command(request("session",body));
const create = { action:"create",kind:"pilot",locale:"en",participantCode:"P00",consent:true };
async function login() {
  const r = await send({action:"login",pin});
  expect(r.status).toBe(200);
  cookie = r.headers.get("set-cookie")!.split(";")[0]!;
  return r.headers.get("set-cookie");
}
async function start() {
  await login();
  const state = Reading.parse(await (await send(create)).json());
  return { id:state.session!.id, join:state.join! };
}
beforeEach(() => {
  vi.stubEnv("TEST_MODE_PIN",pin);
  vi.stubEnv("NEXT_PUBLIC_DEMO_MODE","true");
  cookie = "";
});
afterEach(async () => {
  vi.useRealTimers();
  vi.stubEnv("TEST_MODE_PIN",pin);
  vi.stubEnv("NEXT_PUBLIC_DEMO_MODE","true");
  await login();
  const data = Reading.parse(await (await read(request("session"))).json());
  if (data.session) await send({action:"reset",id:data.session.id,confirm:true});
  await send({action:"logout"});
  vi.unstubAllEnvs();
});

it("rejects unconfigured and non-demo access, invalid consent, foreign writes and expired cookies", async () => {
  expect((await read(request("session"))).status).toBe(401);
  expect((await download(request("export"))).status).toBe(401);
  expect((await send(create)).status).toBe(401);
  vi.stubEnv("TEST_MODE_PIN","");
  expect((await send({action:"login",pin})).status).toBe(503);
  vi.stubEnv("TEST_MODE_PIN",pin);
  vi.stubEnv("NEXT_PUBLIC_DEMO_MODE","false");
  expect((await send({action:"login",pin})).status).toBe(503);
  vi.stubEnv("NEXT_PUBLIC_DEMO_MODE","true");
  const attributes = (await login())!.split("; ").slice(1);
  expect(attributes).toEqual(expect.arrayContaining(["HttpOnly","Secure","SameSite=strict"]));
  expect((await command(request("session",create,{origin:"https://example.invalid"}))).status).toBe(403);
  expect((await send({...create,consent:false})).status).toBe(400);
  expect((await send({...create,participantCode:"Name"})).status).toBe(400);
  expect((await send({...create,kind:"staff"})).status).toBe(400);
  vi.useFakeTimers();
  vi.advanceTimersByTime(4*3600000+1);
  expect((await read(request("session"))).status).toBe(401);
});

it("limits login attempts and revokes the facilitator cookie on logout", async () => {
  vi.useFakeTimers();
  for (let i=0;i<5;i++) expect((await send({action:"login",pin:"0000"})).status).toBe(401);
  expect((await send({action:"login",pin})).status).toBe(429);
  vi.advanceTimersByTime(61000);
  await login();
  await send({action:"logout"});
  expect((await read(request("session"))).status).toBe(401);
});

it("requires the link, rejects free text and spoofed outcomes and deduplicates events",async () => {
  const {id,join} = await start();
  const event = {id:randomUUID(),type:"tap"};
  const body = {code:"P00",locale:"ur",event};
  const sendEvent = (data:unknown) => signal(request("events",data,{"x-study":join,cookie:""}));
  expect((await signal(request("events",body))).status).toBe(401);
  expect((await sendEvent({...body,code:"P01"})).status).toBe(401);
  expect((await sendEvent({...body,event:{...event,note:"Private"}})).status).toBe(400);
  expect((await sendEvent({...body,event:{...event,type:"task_completed"}})).status).toBe(400);
  await sendEvent({...body,event:{...event,id:randomUUID()}});
  await send({action:"start",id,taskId:"T1"});
  await sendEvent(body);
  await sendEvent(body);
  await send({action:"stop",id,taskId:"T1"});
  await sendEvent({...body,event:{...event,id:randomUUID()}});
  const state = Reading.parse(await (await read(request("session"))).json());
  expect(state.session!.events.filter(e => e.type === "tap")).toHaveLength(1);
  expect(state.online).toBe(true);
});

it("captures all customer tasks and exports timed results without the pairing token or private order",async () => {
  const {id,join} = await start();
  vi.useFakeTimers();
  await getOrderingProvider().createOrder(delivery,randomUUID());
  const get = (format:string) => download(request("export?id="+id+"&format="+format));
  expect((await get("json")).status).toBe(409);
  expect((await send(create)).status).toBe(409);
  expect((await send({action:"start",id,taskId:"T10"})).status).toBe(409);
  for(let i=1;i<=9;i++) {
    const target = {id,taskId:"T"+i};
    expect((await send({...target,action:"start"})).status).toBe(200);
    expect((await send({...target,action:"start"})).status).toBe(409);
    const rate = {...target,action:"rate",outcome:"assisted",seq:i===2?null:6};
    expect((await send(rate)).status).toBe(409);
    vi.advanceTimersByTime(8500);
    await send({...target,action:"tag",tag:"slip",eventId:randomUUID()});
    await send({...target,action:"stop"});
    vi.advanceTimersByTime(30000);
    expect((await send(rate)).status).toBe(200);
  }
  expect((await send({action:"finish",id,sus:Array(10).fill(6)})).status).toBe(400);
  await send({action:"finish",id,sus:Array(10).fill(3)});
  const json = await (await get("json")).json();
  expect(json.tasks).toHaveLength(9);
  expect(json.tasks[1]).toMatchObject({durationMs:8500,seq:null,slip:1});
  expect(json.score).toBe(50);
  expect(JSON.stringify(json)).not.toContain(join);
  const csv = await (await get("csv")).text();
  expect(csv.trim().split("\r\n")).toHaveLength(10);
  expect(csv).not.toMatch(/Private|Example|contact|address/);
  expect((await get("csv")).headers.get("cache-control")).toContain("no-store");
  expect((await send({action:"reset",id:randomUUID(),confirm:true})).status).toBe(409);
  expect((await getOrderingProvider().listOrders()).length).toBe(1);
  await send({action:"reset",id,confirm:true});
  expect(await getOrderingProvider().listOrders()).toEqual([]);
  expect((await get("csv")).status).toBe(409);
});

it("keeps the staff task separate and leaves skipped SUS answers unscored",async () => {
  await login();
  const s = Reading.parse(await (await send({...create,kind:"staff",participantCode:"ST01"})).json()).session!;
  expect((await send({action:"start",id:s.id,taskId:"T1"})).status).toBe(409);
  for (const action of ["start","stop"]) await send({action,id:s.id,taskId:"T10"});
  await send({action:"rate",id:s.id,taskId:"T10",outcome:"stopped",seq:null});
  await send({action:"finish",id:s.id,sus:Array(10).fill(null)});
  const result = await (await download(request("export?id="+s.id+"&format=json"))).json();
  expect(result.score).toBeNull();
  expect(result.tasks[0].outcome).toBe("stopped");
});

it("scores complete SUS responses in alternating order and checks EN/UR instruments", () => {
  expect(susScore([5,1,5,1,5,1,5,1,5,1])).toBe(100);
  expect(susScore([1,5,1,5,1,5,1,5,1,5])).toBe(0);
  expect(susScore([1,5,1,5,1,null,1,5,1,5])).toBeNull();
  expect(() => susScore([1,2])).toThrow();
  expect(Object.keys(copy.en).sort()).toEqual(Object.keys(copy.ur).sort());
  for(const labels of Object.values(copy)) expect(labels.questions.filter(q => q.trim())).toHaveLength(10);
});

it("groups line totals by nickname without adding delivery fees", () => {
  const lines = ["A","B"," A ",""].map(forWhom => ({...delivery.lines[0]!,forWhom}));
  expect(groupTotals(lines,[20,30,40,50])).toEqual([["A",60],["B",30],["",50]]);
});
