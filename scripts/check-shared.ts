import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { delivery } from "../tests/fixtures/checkout";
import { Order, PublicOrder } from "../src/types/order";
import { OrderList } from "../src/types/staff";
import { Reading } from "../src/types/test-session";
import { MenuCatalog } from "../src/types/menu";

async function run() {
  const a = process.env.DEMO_A!, b = process.env.DEMO_B!;
  assert(a !== b && [a,b].every(url => /^http:\/\/127\.0\.0\.1:\d+$/.test(url)));
  async function request(server: string, path: string, body?: unknown, cookie = "", key?: string, method?: string, token?: string) {
    return fetch(server + "/api/" + path, {
      method: method ?? (body ? "POST" : "GET"), body: JSON.stringify(body),
      headers: { origin:server, cookie, "content-type":"application/json",
        ...(key && {"idempotency-key":key}), ...(token && {"x-study":token}) },
    });
  }
  async function signIn(server: string, path: string, body: unknown) {
    const r = await request(server,path,body);
    assert.equal(r.status,200,path);
    const cookie = r.headers.get("set-cookie")?.split(";")[0];
    assert(cookie);
    return cookie;
  }
  const staff = await signIn(a,"staff/login",{pin: process.env.STAFF_PINS!.split(":")[1]});
  const list = async (server: string) => OrderList.parse(await (await request(server,"staff/orders",undefined,staff)).json());
  assert.equal((await list(b)).total,0);
  const initial = await request(b,"staff/settings",undefined,staff);
  assert.equal(initial.status,200);
  const settings = await initial.json();
  assert.equal(settings.isOpen,true);
  const facilitator = await signIn(b,"test/session",{action:"login",pin: process.env.TEST_MODE_PIN});
  const inspect = async () => Reading.parse(await (await request(a,"test/session",undefined,facilitator)).json());
  assert.equal((await inspect()).session,null);
  if (process.argv.includes("after-reset")) return;

  const key = randomUUID();
  const results = await Promise.all([a,b,a,b].map(server => request(server,"orders",delivery,"",key)));
  assert.deepEqual(results.map(r=>r.status).sort(), [200,200,200,201]);
  const order = Order.parse(await results[0]!.json());
  for (const r of results.slice(1)) assert.equal(Order.parse(await r.json()).id,order.id);
  assert.equal((await list(b)).total,1);
  assert.equal((await request(b,"orders",{...delivery,orderNote:"changed"},"",key)).status,409);
  const change = "staff/orders/"+order.id+"/status";
  const statusKey = randomUUID();
  const step = {status:"confirmed",expectedStatus:"received"};
  const repeated = await Promise.all([a,b].map(server => request(server,change,step,staff,statusKey,"PATCH")));
  assert.deepEqual(repeated.map(r=>r.status),[200,200]);
  const tracker = await (await request(a,"orders/"+order.id)).json();
  assert.equal(PublicOrder.parse(tracker).statusHistory.length,2);
  assert(!("contact" in tracker || "address" in tracker));
  const patch = "staff/menu/malai-boti-pizza";
  assert.equal((await request(b,patch,{available:false},staff,undefined,"PATCH")).status,200);
  const menu = MenuCatalog.parse(await (await request(a,"menu")).json());
  assert.equal(menu.items.find(item=>item.id==="malai-boti-pizza")?.available,false);
  assert.equal((await request(a,"orders",delivery,"",randomUUID())).status,409);
  assert.equal((await request(b,patch,{available:true,basePrice:1500},staff,undefined,"PATCH")).status,200);
  const stale = await request(a,"orders",delivery,"",randomUUID());
  assert.equal(stale.status,409);
  assert.equal((await stale.json()).error.code,"PRICE_CHANGED");
  console.log("PASS concurrent order replay, staff transition, redaction, stock and price races");

  const create = {action:"create",kind:"pilot",participantCode:"P00",consent:true,locale:"en"};
  const session = (body:unknown) => request(b,"test/session",body,facilitator);
  assert.equal((await session(create)).status,200);
  const {session: study,join} = await inspect();
  assert(study && join);
  const target = {id:study.id,taskId:"T1"};
  assert.equal((await session({...target,action:"start"})).status,200);
  const event = {type:"tap",id:randomUUID()};
  const signals = await Promise.all([a,b,a].map((server,i) => request(server,"test/events",{
    code:"P00",locale:"en", event:i===2 ? {...event,id:randomUUID()} : event,
  },"",undefined,"POST",join)));
  assert(signals.every(r=>r.status===204));
  assert.equal((await inspect()).session?.events.filter(e=>e.type==="tap").length,2);
  assert.equal((await session({action:"reset",id:study.id,confirm:true})).status,200);
  assert.equal((await list(a)).total,0);
  assert.equal((await inspect()).session,null);
  assert.equal((await request(a,"orders",delivery,"",key)).status,201);
  assert.equal((await request(b,"staff/logout",{},staff)).status,200);
  assert.equal((await request(a,"staff/orders",undefined,staff)).status,401);
  assert.equal((await session({action:"logout"})).status,200);
  assert.equal((await request(a,"test/session",undefined,facilitator)).status,401);
  console.log("PASS concurrent study events, duplicate suppression, reset, fresh seed and logout");
}
run().catch((e:unknown) => { console.error(e); process.exitCode = 1; });
