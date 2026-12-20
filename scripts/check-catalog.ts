import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { MENU_SEED } from "../src/data/menu.seed";
import { inspect, origin, results } from "./browser-audit";

async function run() {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  try {
    for (const locale of ["en", "ur"] as const) {
      const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
      await page.goto(origin + "/" + locale);
      await page.waitForSelector("html[data-theme]");
      await page.waitForFunction(count => document.querySelectorAll('[data-item]').length === count, MENU_SEED.items.length);
      await page.waitForFunction(() => document.querySelectorAll('[data-action="display"]').length === 1);
      assert.equal(await page.locator(".menu-product img.product-photo").count(), MENU_SEED.items.length);
      assert.equal(await page.locator(".brand-logo").count(), 1);
      await inspect(page, locale + "/catalog-compact");
      await page.locator('.menu-details summary').click();
      assert(await page.locator('.menu-details[open]').count());
      await inspect(page, locale + "/catalog-delivery-details");
      await page.locator('.menu-details summary').click();
      await page.locator('[data-action="display"]').click();
      await page.locator('dialog[open] [data-step="3"]').click();
      await page.keyboard.press('Escape');
      await page.setViewportSize({ width: 320, height: 800 });
      await inspect(page, locale + "/catalog-320-150-percent");
      await page.locator('input[type="search"]').fill("Cheese Crust");
      await page.locator('[data-item="cheese-crust-pizza"]').waitFor();
      assert.equal(await page.locator('[data-item]').count(), 1);
      const photo = page.locator('img[src="/menu/cheese-crust-pizza.webp"]');
      await photo.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => Array.from(document.images).some(img => img.src.endsWith("/menu/cheese-crust-pizza.webp") && img.complete && img.naturalWidth > 0));
      await page.locator('[data-item="cheese-crust-pizza"]').click();
      await page.locator('fieldset button').nth(1).click();
      assert.match(await page.locator('[data-action="save"]').innerText(), /2,050/);
      await inspect(page, locale + "/catalog-size-320-150-percent");
      await page.goto(origin + "/" + locale);
      await page.locator('input[type="search"]').fill("Deal For 2");
      await page.locator('[data-item="deal-for-2"]').click();
      const groups = page.locator("fieldset");
      await groups.nth(1).waitFor();
      assert.equal(await groups.count(), 2);
      await groups.nth(0).locator("button").last().click();
      await groups.nth(1).locator("button").last().click();
      assert.match(await page.locator('[data-action="save"]').innerText(), /1,549/);
      await inspect(page, locale + "/catalog-bundle-choices-320-150-percent");
      await page.close();
    }
    assert.deepEqual(results.filter(r => r.errors.length), []);
    console.log("check-catalog PASS", results.length, "samples");
  } finally { await browser.close(); }
}
run().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
