import assert from "node:assert/strict";
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
import { origin, participantOrigin, inspect, results } from "./browser-audit";
import { takeaway } from "../tests/fixtures/checkout";
import en from "../src/data/messages/en.json";
import ur from "../src/data/messages/ur.json";

async function run() {
  assert(origin !== participantOrigin, "Run inside the isolated check-shared harness");
  const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:"chrome"});
  const staff = await browser.newContext();
  const headers = { origin };
  const login = await staff.request.post(origin+"/api/staff/login", {
    headers, data: {pin:process.env.STAFF_PINS!.split(":")[1]},
  });
  assert.equal(login.status(),200);
  // The API client does not replay Secure cookies on HTTP loopback. Carry
  // this synthetic login only to the same isolated server, as in check-shared.
  const cookie = login.headers()["set-cookie"]?.split(";")[0];
  assert(cookie);
  const update = async (available: boolean, basePrice: number) => {
    const r = await staff.request.patch(origin+"/api/staff/menu/behari-kabab-pizza",{
      headers: {origin, cookie}, maxRedirects: 0, data: {available,basePrice},
    });
    assert.equal(r.status(),200);
  };
  try {
    for (const locale of ["en","ur"] as const) {
      const t = locale === "en" ? en : ur;
      const page = await browser.newPage({viewport:{width:390,height:844}, reducedMotion:"reduce"});
      const cdp = await page.context().newCDPSession(page);
      await cdp.send("Network.enable");
      const base = participantOrigin + "/" + locale;
      await page.goto(base);
      await page.waitForSelector("html[data-theme]");
      // Slow network on item navigation, preserving the user's quantity and note.
      await cdp.send("Network.emulateNetworkConditions", {
        offline:false, latency:400, downloadThroughput:500000/8, uploadThroughput:250000/8, connectionType:"cellular3g",
      });
      await page.locator('[data-item="behari-kabab-pizza"]').click();
      await page.locator("#kitchen").fill("Synthetic instructions");
      await page.locator('[data-action="save"]').click();
      await page.waitForURL(base);
      await cdp.detach();
      await page.locator('footer a[href$="/checkout"]').click();
      await page.getByText("Synthetic instructions").waitFor();
      await page.locator('[data-mode="takeaway"]').click();
      await page.locator("#name").fill(takeaway.contact.name);
      await page.locator("#phone").fill(takeaway.contact.phone);
      await page.locator('[data-action="next"]').click();
      await page.waitForURL(base+"/checkout/review");
      const place = page.locator('[data-action="place"]');
      await place.waitFor();
      for (const [kind,available,price,message] of [
        ["sold-out",false,1350,t.error.ITEM_SOLD_OUT], ["reprice",true,1500,t.error.PRICE_CHANGED],
      ] as const) {
        await update(available,price);
        await page.locator("footer [role=alert]").filter({hasText:message}).waitFor();
        assert(await place.isDisabled());
        await inspect(page,locale+"/"+kind);
      }
      await update(true,1350);
      await page.waitForFunction(() => !document.querySelector<HTMLButtonElement>('[data-action="place"]')?.disabled);
      await page.close();
    }
    assert.deepEqual(results.filter(r=>r.errors.length),[]);
    console.log("check-recovery PASS",results.length,"samples with slow item navigation, stock and price changes");
  } finally {
    await browser.close();
    await mkdir("test-results",{recursive:true});
    await writeFile("test-results/recovery.json",JSON.stringify({
      at:new Date().toISOString(),commit:process.env.GITHUB_SHA ?? "local working tree",results,
    },null,2));
  }
}
run().catch((e: unknown) => { console.error(e); process.exitCode=1; });
