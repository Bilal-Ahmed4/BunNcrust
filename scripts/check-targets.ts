import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import { inspect, origin, results } from "./browser-audit";

async function run() {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
  try {
    for (const locale of ["en", "ur"]) {
      const page = await browser.newPage({ reducedMotion: "reduce", viewport: { width: 390, height: 844 } });
      const response = await page.goto(`${origin}/${locale}/dev/components`, { timeout: 120000 });
      assert.equal(response?.status(), 200);
      await page.waitForSelector("html[data-theme]");
      const display = page.locator('[data-action="display"]');
      const dialog = page.locator("dialog[open]");
      const view = page.locator("#gallery-view");
      for (const theme of ["light", "dark", "hc"]) {
        const prefix = `${locale}/${theme}`;
        await display.click();
        await dialog.locator(`[data-choice="${theme}"]`).click();
        await page.waitForSelector(`html[data-theme="${theme}"]`);
        await inspect(page, prefix + "/settings");
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        assert(await display.evaluate((el) => document.activeElement === el), "Focus not restored");
        await inspect(page, prefix + "/menu");
        await page.locator('[data-action="cart"]').click();
        await dialog.waitFor();
        await inspect(page, prefix + "/sheet");
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        await page.setViewportSize({ width: 1024, height: 768 });
        await view.selectOption("staff");
        await page.locator(".staff").waitFor();
        await inspect(page, prefix + "/staff");
        await page.setViewportSize({ width: 320, height: 800 });
        await view.selectOption("states");
        await page.locator(".skeleton").first().waitFor();
        await inspect(page, prefix + "/states");
        await view.selectOption("customer");
        await display.click();
        await dialog.locator('[data-step="3"]').click();
        await page.waitForFunction(() => getComputedStyle(document.documentElement).fontSize === "24px");
        await inspect(page, prefix + "/large-settings");
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        await inspect(page, prefix + "/large-menu");
        await view.focus();
        for (const action of ["decrease", "increase"]) {
          await page.keyboard.press("Tab");
          const button = page.locator('[data-action="' + action + '"]:focus');
          await button.waitFor();
          assert(await button.evaluate(el => {
            const rect = el.getBoundingClientRect();
            const dock = document.querySelector("footer")!.getBoundingClientRect();
            return rect.top >= 0 && rect.bottom + 8 <= dock.top;
          }), prefix + " " + action + " obscured by cart footer at 150%");
        }
        await display.click();
        await dialog.locator('[data-step="0"]').click();
        await page.keyboard.press("Escape");
        await dialog.waitFor({ state: "hidden" });
        await page.setViewportSize({ width: 390, height: 844 });
      }
      const decrease = page.locator('[data-action="decrease"]');
      await page.locator('[data-action="increase"]').click();
      assert.equal(await page.locator("output").evaluate((el) => el.lastChild?.textContent), "2");
      await decrease.click();
      await decrease.click();
      const undo = page.locator('[data-action="undo"]');
      await undo.waitFor();
      await inspect(page, locale + "/undo");
      // This delay is the acceptance criterion for the recovery window.
      await new Promise((resolve) => setTimeout(resolve, 8000));
      await undo.click();
      await decrease.waitFor();
      await page.locator('[data-action="language"]').click();
      await page.waitForURL(`**/${locale === "en" ? "ur" : "en"}/dev/components`);
      await page.waitForSelector(`html[dir="${locale === "en" ? "rtl" : "ltr"}"]`);
      await page.close();
    }
    const failed = results.filter((r) => r.errors.length);
    assert.deepEqual(failed, []);
    console.log(`check-targets PASS: ${results.length} gallery checks including axe and target geometry.`);
  } finally {
    await browser.close();
    await mkdir("test-results", { recursive: true });
    await writeFile("test-results/gallery.json", JSON.stringify({
      at: new Date().toISOString(), commit: process.env.GITHUB_SHA ?? "local working tree", results,
    }, null, 2));
  }
}

run().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
