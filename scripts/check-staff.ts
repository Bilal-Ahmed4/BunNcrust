import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { chromium, type Browser } from "playwright-core";
import { origin, participantOrigin, inspect, results } from "./browser-audit";
import { address, delivery } from "../tests/fixtures/checkout";
import { Order } from "../src/types/order";
import en from "../src/data/messages/en.json";
import ur from "../src/data/messages/ur.json";

async function task(browser: Browser, locale: "en" | "ur") {
  const pin = process.env.STAFF_PINS?.split(",").find(s => s.startsWith("manager:"))?.split(":")[1];
  if (!pin) throw new Error("The test server and this script need the same synthetic manager PIN.");
  const staff = await browser.newPage({ viewport: { width: 1024, height: 768 }, reducedMotion: "reduce" });
  const customer = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const t = locale === "ur" ? ur : en;
  const customerBase = participantOrigin + "/" + locale;
  const base = origin + "/" + locale;
  const audit = (name: string) => inspect(staff, locale + "/staff/" + name);
  staff.setDefaultTimeout(60000);
  customer.setDefaultTimeout(60000);
  const errors: string[] = [];
  staff.on("pageerror", err => errors.push(err.name));
  await staff.goto(base + "/staff/orders", { timeout: 120000 });
  await staff.waitForSelector("html[data-theme]");
  await staff.locator("#staff-pin").waitFor();
  await audit("login");
  await staff.locator("#staff-pin").fill(pin);
  await staff.locator('form [type="submit"]').click();
  await staff.waitForURL(base + "/staff/orders");
  await staff.locator('[data-lane="new"]').waitFor();
  await staff.keyboard.press("Control+k");
  await staff.locator("dialog[open] #commands:focus").waitFor();
  await staff.keyboard.press("Escape");
  await staff.locator("dialog[open]").waitFor({ state: "detached" });

  const response = await customer.request.post(participantOrigin + "/api/orders", {
    data: { ...delivery, locale }, headers: { "Idempotency-Key": randomUUID() },
  });
  assert.equal(response.status(), 201);
  const order = Order.parse(await response.json());
  await customer.goto(customerBase + "/order/" + order.id);
  const current = customer.locator('[aria-current="step"]');
  await current.filter({ hasText: t.status.received }).waitFor();
  const ticket = staff.locator('[data-ticket="' + order.code + '"]');
  await ticket.getByText(address.gateNote, { exact: true }).waitFor();
  assert((await ticket.innerText()).includes(delivery.orderNote!));
  assert(!(await customer.locator("main").innerText()).includes(address.gateNote));
  await audit("T10-note");
  const columns = await staff.locator("[data-lane]").evaluateAll(nodes => nodes.map(n => n.getBoundingClientRect().top));
  assert.equal(columns.length, 3);
  assert.equal(new Set(columns).size, 1);
  for (const [status, label] of [["confirmed", t.status.confirmed], ["preparing", t.status.preparing], ["ready", t.shop.dispatch]] as const) {
    await ticket.locator('[data-advance="' + status + '"]').click();
    await current.filter({ hasText: label }).waitFor();
  }
  await staff.locator('[data-lane="ready"] [data-ticket="' + order.code + '"]').waitFor();
  await audit("T10-ready");
  await staff.setViewportSize({ width: 320, height: 800 });
  await audit("narrow");
  await staff.setViewportSize({ width: 1024, height: 768 });
  await customer.goto(customerBase);
  const customerItem = customer.locator('[data-item="behari-kabab-pizza"]');
  await customerItem.filter({ hasText: t.common.add }).waitFor();
  await staff.locator('nav a[href$="/staff/menu"]').click();
  const stock = staff.locator('[data-stock="behari-kabab-pizza"]');
  await stock.waitFor();
  assert(await staff.locator('[data-stock="kabab-crust-pizza"]').isDisabled());
  await audit("availability");
  await stock.click();
  await staff.locator('[data-stock="behari-kabab-pizza"][aria-pressed="false"]').waitFor();
  const undo = staff.locator('[data-action="undo"]');
  await undo.focus(); // Pause the recovery timer while the customer polls.
  await customerItem.filter({ hasText: t.common.soldOut }).waitFor();
  await undo.click();
  await staff.locator('[data-stock="behari-kabab-pizza"][aria-pressed="true"]').waitFor();
  await customerItem.filter({ hasText: t.common.add }).waitFor();
  await staff.locator('nav a[href$="/staff/settings"]').click();
  await staff.locator('[name="opensAt"]').waitFor();
  await audit("settings");
  await staff.locator('nav a[href$="/staff/today"]').click();
  await staff.locator("table").waitFor();
  await audit("today");
  await staff.getByRole("button", { name: t.staff.signOut }).click();
  await staff.waitForURL(base + "/staff/login");
  assert.equal((await staff.request.get(origin + "/api/staff/orders")).status(), 401);
  assert.deepEqual(errors, []);
  await customer.close();
  await staff.close();
}

async function run() {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  try {
    for (const locale of ["en", "ur"] as const) await task(browser, locale);
    assert.deepEqual(results.filter(r => r.errors.length), []);
    console.log("check-staff PASS", results.length, "samples");
  } finally {
    await browser.close();
    await mkdir("test-results", { recursive: true });
    await writeFile("test-results/staff.json", JSON.stringify({
      at: new Date().toISOString(), commit: process.env.GITHUB_SHA ?? "local working tree", results,
    }, null, 2));
  }
}

run().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
