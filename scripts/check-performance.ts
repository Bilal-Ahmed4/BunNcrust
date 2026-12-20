import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import { chromium } from "playwright-core";
import { z } from "zod";
import { MENU_SEED } from "../src/data/menu.seed";
import { origin } from "./browser-audit";

declare global { interface Window { sampleINP?: number } }
const audit = z.object({ numericValue: z.number() });
const report = z.object({
  finalDisplayedUrl: z.string().url(), fetchTime: z.string(), lighthouseVersion: z.string(),
  configSettings: z.object({ formFactor: z.literal("mobile") }),
  audits: z.object({ "largest-contentful-paint": audit, "cumulative-layout-shift": audit }),
});

async function run() {
  const chrome = await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:"chrome"});
  const samples = [];
  try {
    for (const locale of ["en","ur"]) {
      const url = origin + "/" + locale;
      const lh = report.parse(JSON.parse(await readFile("test-results/lh-"+locale+".json","utf8")));
      assert.equal(lh.finalDisplayedUrl,url);
      const page = await chrome.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
      // Use the installed Next.js web-vitals build only in the test browser.
      // Lighthouse navigation mode cannot measure an interaction.
      const vitals = await readFile("node_modules/next/dist/compiled/web-vitals/web-vitals.js","utf8");
      await page.addInitScript({content:"(()=>{const module={exports:{}},__dirname='';"+vitals+
        ";module.exports.onINP(m=>{window.sampleINP=m.value},{reportAllChanges:true});})()"});
      const response = await page.goto(url);
      assert.equal(response?.status(),200);
      await page.waitForSelector("html[data-theme]");
      await page.waitForFunction(() => navigator.serviceWorker.controller !== null);
      // The streamed loading shell and the real menu each have a header.
      // Do not measure scripts or tap until the fallback has been removed.
      await page.locator('input[type="search"]').waitFor({state:"visible"});
      await page.waitForFunction(() => document.querySelectorAll('[data-action="display"]').length === 1);
      const scripts = await page.locator("script[src]:not([nomodule])").evaluateAll(nodes =>
        nodes.map(n => new URL((n as HTMLScriptElement).src).pathname));
      const sizes = await Promise.all([...new Set(scripts)].map(async path => {
        assert(path.startsWith("/_next/static/"));
        return gzipSync(await readFile(".next/" + decodeURIComponent(path.slice(7)))).byteLength;
      }));
      assert(sizes.length);
      await page.locator('[data-action="display"]').tap();
      await page.locator('dialog[open] [data-step="1"]').tap();
      await page.keyboard.press("Escape");
      await page.locator('input[type="search"]').tap();
      await page.keyboard.type("Behari Kabab");
      await page.waitForFunction(() => typeof window.sampleINP === "number");
      await page.evaluate(() => new Promise<void>(resolve => requestIdleCallback(() => resolve())));
      const inpMs = await page.evaluate(() => window.sampleINP!);
      await page.reload();
      await page.waitForSelector("html[data-theme]");
      await page.waitForFunction(async () => !!await caches.match(location.href) && !!await caches.match("/api/menu"));
      await page.context().setOffline(true);
      const offline = await page.reload({waitUntil:"domcontentloaded"});
      assert(offline?.fromServiceWorker());
      await page.waitForSelector("html[data-theme]");
      const search = page.locator('input[type="search"]');
      await page.waitForFunction(() => document.querySelector<HTMLInputElement>('input[type="search"]')?.value === "Behari Kabab");
      assert.equal(await page.locator("[data-item]").count(),1);
      await search.fill("");
      await page.waitForFunction(count => document.querySelectorAll("[data-item]").length === count, MENU_SEED.items.length);
      assert.equal(await page.locator("[data-item]").count(),MENU_SEED.items.length);
      await page.locator('input[type="search"]').fill("Behari Kabab");
      await page.locator('[data-item="malai-boti-pizza"]').waitFor({state:"detached"});
      assert.equal(await page.locator("[data-item]").count(),1);
      const cached = await page.evaluate(async () => {
        const cache = await caches.open("bnc-menu-v1");
        return (await cache.keys()).map(req => new URL(req.url).pathname);
      });
      assert(cached.every(path => /^\/(en|ur)(\/menu)?$/.test(path) || path === "/api/menu" || path.startsWith("/_next/static/") || /^\/menu\/[a-z0-9-]+\.webp$/.test(path) ||
        /^\/fonts\/NotoSansArabic-(Regular|Bold)\.woff2$/.test(path)));
      if (locale === "ur") {
        for (const weight of ["Regular","Bold"]) assert(cached.includes("/fonts/NotoSansArabic-"+weight+".woff2"));
      }
      samples.push({ locale, measured:lh.fetchTime, lighthouse:lh.lighthouseVersion,
        lcpMs:lh.audits["largest-contentful-paint"].numericValue,
        cls:lh.audits["cumulative-layout-shift"].numericValue, inpMs, offlineSearch:true,
        jsGzipBytes:sizes.reduce((a,b) => a+b,0) });
      await page.close();
    }
    console.log(samples);
    await writeFile("test-results/performance.json",JSON.stringify({
      at:new Date().toISOString(),commit:process.env.GITHUB_SHA ?? "local working tree",
      browser:chrome.version(), interaction:"Synthetic touch and search, 390x844, no CPU throttle",samples,
    },null,2));
    for (const s of samples) {
      assert(s.lcpMs<=2500 && s.cls<=0.1 && s.inpMs<=200 && s.jsGzipBytes<=170*1024, "Menu budget exceeded: "+s.locale);
    }
  } finally { await chrome.close(); }
}
run().catch((error: unknown) => { console.error(error);process.exitCode=1; });
