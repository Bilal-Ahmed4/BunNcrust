import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium, type Page } from "playwright-core";
import { origin, inspect, results } from "./browser-audit";
import { address, takeaway } from "../tests/fixtures/checkout";
import { CreateOrderInput } from "../src/types/order";

async function journey(page: Page, locale: "en" | "ur") {
  const prefix = "/" + locale;
  const other = locale === "en" ? "ur" : "en";
  const action = (name: string) => page.locator('[data-action="' + name + '"]');
  const audit = (name: string) => inspect(page, locale + "/" + name);
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.name));
  const posts: unknown[] = [];
  let drop = true;
  await page.route("**/api/orders", async route => {
    const req = route.request();
    if (req.method() !== "POST") return route.continue();
    posts.push({ key: req.headers()["idempotency-key"], body: req.postDataJSON() });
    if (drop) {
      drop = false;
      const created = await route.fetch();
      assert.equal(created.status(), 201);
      return route.abort("failed");
    }
    return route.continue();
  });

  await page.goto(origin + prefix, { timeout: 120000 });
  await page.waitForSelector("html[data-theme]");
  const search = page.locator('input[type="search"]');
  await search.fill("Bihari kebab");
  await page.locator('[data-item="malai-boti-pizza"]').waitFor({ state: "detached" });
  await audit("T1-search");
  const pizza = page.locator('[data-item="behari-kabab-pizza"]');
  await pizza.focus();
  await page.keyboard.press("Enter");
  await page.locator("#kitchen").fill("Test kitchen note");
  await action("increase").click();
  assert.match(await action("save").innerText(), /2,700/);
  await audit("T2-quantity-and-note");
  await action("display").click();
  await page.locator('dialog[open] [data-step="3"]').click();
  await page.keyboard.press("Escape");
  await action("language").click();
  await page.waitForURL("**/" + other + "/item/behari-kabab-pizza");
  await page.waitForSelector('html[dir="' + (other === "ur" ? "rtl" : "ltr") + '"]');
  await page.waitForFunction(() => getComputedStyle(document.documentElement).fontSize === "24px");
  await page.setViewportSize({ width: 320, height: 800 });
  assert.equal(await page.locator("#kitchen").inputValue(), "Test kitchen note");
  assert.match(await action("save").innerText(), /2,700/);
  await audit("T8-150-percent-and-language");
  await action("display").click();
  await page.locator('dialog[open] [data-step="0"]').click();
  await page.keyboard.press("Escape");
  await action("language").click();
  await page.waitForURL("**/" + locale + "/item/behari-kabab-pizza");
  await page.setViewportSize({ width: 390, height: 844 });
  await action("decrease").click();
  await action("save").click();
  await page.locator('footer a[href$="/checkout"]').click();
  await action("decrease").click();
  await action("undo").waitFor();
  assert.equal(await page.locator("[data-line]").count(), 0);
  await audit("T3-undo");
  await action("undo").click();
  await page.locator("[data-line]").getByText("Test kitchen note").waitFor();
  await page.locator('[data-mode="takeaway"]').click();
  await action("next").click();
  await page.waitForSelector("#name:focus");
  assert.equal(await page.locator("#line1,[data-fee]").count(), 0);
  await page.locator("#name").fill(takeaway.contact.name);
  await page.locator("#phone").fill(takeaway.contact.phone);
  await audit("T4-details");
  await action("next").click();
  await page.waitForURL("**" + prefix + "/checkout/review");
  await action("place").waitFor();
  assert.equal(posts.length, 0);
  assert.equal(await page.locator("[data-fee]").count(), 0);
  await audit("T4-review");
  await action("place").click();
  await page.locator("footer [role=alert]").waitFor();
  await action("place").click();
  await page.locator("[data-code]").waitFor();
  assert.equal(posts.length, 2);
  assert.deepEqual(posts[0], posts[1]);
  assert.equal(CreateOrderInput.parse((posts[0] as {body: unknown}).body).mode, "takeaway");
  assert.equal(await page.locator("[data-fee]").count(), 0);
  await action("cancel").click();
  await action("undo").click();
  await page.locator('main a[href$="/orders"]').click();
  await action("reorder").click();
  await page.locator("[data-line]").waitFor();
  assert.equal(posts.length, 2);
  await audit("T6-reorder");
  await page.locator('[data-mode="delivery"]').click();
  await page.locator("#name").fill(takeaway.contact.name);
  await page.locator("#phone").fill(takeaway.contact.phone);
  await page.locator("#line1").fill(address.line1);
  await page.locator("#gateNote").fill(address.gateNote);
  await page.locator("#whole").fill("Test order note");
  await audit("T5-details");
  await action("next").click();
  await page.waitForURL("**" + prefix + "/checkout/review");
  await page.locator("[data-fee]").waitFor();
  assert.match(await action("place").innerText(), /1,450/);
  await audit("T5-review");
  await action("place").click();
  await page.locator('[aria-current="step"]').waitFor();
  await page.getByText(address.gateNote, { exact: false }).waitFor();
  assert.match(await page.locator(".estimate").innerText(), /30.*45/);
  assert.equal(posts.length, 3);
  await audit("T7-tracker");
  const cancelled = page.waitForResponse("**/cancel");
  await action("cancel").click();
  await page.mouse.move(0, 0);
  assert.equal((await cancelled).status(), 200);
  await action("cancel").waitFor({ state: "detached" });
  assert.deepEqual(errors, []);
}

async function run() {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  try {
    for (const locale of ["en", "ur"] as const) {
      const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
      page.setDefaultTimeout(60000);
      await journey(page, locale);
      await page.close();
    }
    assert.deepEqual(results.filter(r => r.errors.length), []);
    console.log("check-customer PASS", results.length, "samples");
  } finally {
    await browser.close();
    await mkdir("test-results", { recursive: true });
    await writeFile("test-results/customer.json", JSON.stringify({
      at: new Date().toISOString(), commit: process.env.GITHUB_SHA ?? "local working tree", results,
    }, null, 2));
  }
}

run().catch((e: unknown) => { console.error(e); process.exitCode = 1; });
