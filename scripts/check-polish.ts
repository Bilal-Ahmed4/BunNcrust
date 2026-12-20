import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { chromium } from "playwright-core";
import { inspect, origin, results } from "./browser-audit";
import { takeaway } from "../tests/fixtures/checkout";
import en from "../src/data/messages/en.json";
import ur from "../src/data/messages/ur.json";

async function run() {
  const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:"chrome"});
  try {
    for (const locale of ["en","ur"] as const) {
      const t = locale === "ur" ? ur : en;
      const p = await browser.newPage({viewport:{width:390,height:844}, reducedMotion:"reduce"});
      p.setDefaultTimeout(60000);
      let telemetry = 0;
      p.on("request", r => { if (r.url().includes("/api/test/")) telemetry++; });
      const base = origin + "/" + locale;
      const initialStore = p.waitForResponse(r => r.url() === origin + "/api/store" && r.ok(), {timeout:120000});
      await p.goto(base,{timeout:120000});
      await initialStore;
      await p.waitForSelector("html[data-theme]");
      await p.evaluate(async () => { await document.fonts.ready; });
      const details = p.locator(".menu-details");
      await details.locator("summary").click();
      assert.equal(await details.locator('a[href$="/info"]:visible').count(), 1);
      await details.locator('a[href$="/info"]').click();
      await p.waitForURL(base + "/info");
      await p.getByRole("heading",{name:t.shop.dataTitle}).waitFor();
      await inspect(p,locale+"/info");
      await p.locator("nav.back a").click();
      await p.waitForURL(base);
      for (const [id,person] of [["behari-kabab-pizza","A"],["malai-boti-pizza","B"]] as const) {
        await p.locator('[data-item="'+id+'"]').click();
        await p.locator("summary").click();
        await p.locator('[name="forWhom"]').fill(person);
        if (person === "A") await inspect(p,locale+"/T9-expanded-label");
        await p.locator('[data-action="save"]').click();
      }
      await p.locator('footer a[href$="/checkout"]').click();
      await p.locator('[data-mode="takeaway"]').click();
      await p.locator("#name").fill(takeaway.contact.name);
      await p.locator("#phone").fill(takeaway.contact.phone);
      await p.locator('[data-action="next"]').click();
      await p.getByRole("heading",{name:t.shop.split}).waitFor();
      const section = p.locator("section").filter({hasText:t.shop.split});
      assert.equal(await section.locator("p").count(),2);
      assert.equal(await section.getByText("Rs 1,350",{exact:true}).count(),2);
      await inspect(p,locale+"/T9-review");
      assert.equal(telemetry,0);
      await p.close();
    }
    assert.deepEqual(results.filter(r => r.errors.length),[]);
    console.log("check-polish PASS",results.length,"samples, no unpaired telemetry");
  } finally {
    await browser.close();
    await mkdir("test-results",{ recursive:true });
    await writeFile("test-results/polish.json",JSON.stringify({at:new Date().toISOString(),commit:process.env.GITHUB_SHA ?? "local working tree",results},null,2));
  }
}
run().catch((e:unknown) => {console.error(e); process.exitCode=1;});
