import assert from "node:assert/strict";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { chromium, type Browser } from "playwright-core";
import { inspect, origin, participantOrigin, results } from "./browser-audit";
import { copy } from "../src/components/test/copy";

async function journey(browser: Browser, locale: "en" | "ur") {
  const t = copy[locale];
  const f = await browser.newPage({viewport:{width:1024,height:768},reducedMotion:"reduce"});
  const p = await browser.newPage({viewport:{width:390,height:844}});
  f.setDefaultTimeout(45000);
  p.setDefaultTimeout(45000);
  const errors: string[] = [];
  for (const page of [p,f]) page.on("pageerror",e => errors.push(e.name));
  const audit = (view: string) => inspect(f, locale + "/test/" + view);
  const button = (name: string) => f.getByRole("button",{name,exact:true});
  const base = origin + "/" + locale;
  assert.equal((await p.request.get(origin + "/api/test/export")).status(),401);
  await f.goto(base + "/test",{timeout:120000});
  await f.locator('[name="pin"]').waitFor();
  await audit("pin");
  await f.locator('[name="pin"]').fill(process.env.TEST_MODE_PIN!);
  await button(t.enter).click();
  await f.locator('[name="code"]').fill("P00");
  await f.locator('[name="consent"]').check();
  await audit("setup");
  await button(t.create).click();
  const link = await f.locator("#join-link").innerText();
  const participantBase = participantOrigin + "/" + locale;
  assert.equal(new URL(link).origin,origin);
  await p.goto(participantOrigin + link.slice(origin.length));
  await f.getByText(t.online).waitFor();
  assert.equal(await p.locator('a[href$="/test"],[name="pin"]').count(),0);
  await audit("cards");
  await f.locator('[data-action="start"]').click();
  await f.locator('[data-action="stop"]').waitFor();
  await p.locator('[data-item="behari-kabab-pizza"]').click();
  await p.locator("#kitchen").fill("Synthetic note never in export");
  await p.locator('[data-action="save"]').click();
  await f.waitForFunction(() => Number(document.querySelector('[data-count="taps"]')?.textContent) >= 2);
  await p.locator('footer a[href$="/checkout"]').click();
  await p.locator('[data-action="decrease"]').click();
  await p.locator('[data-action="undo"]').click();
  await p.locator('[data-action="next"]').click();
  await p.locator("#name:focus").waitFor();
  await p.locator("nav.back a").click();
  await p.waitForURL(participantBase);
  await p.locator('[data-action="language"]').click();
  await p.waitForURL(participantOrigin + "/" + (locale === "en" ? "ur" : "en"));
  await f.waitForFunction(() => ["validation","back","undo","language"].every(key =>
    Number(document.querySelector('[data-count="' + key + '"]')?.textContent) >= 1));
  await f.locator('[data-tag="slip"]').click();
  await f.locator('[data-tag="slip"]').filter({hasText:"1"}).waitFor();
  await audit("running");
  await f.locator('[data-action="stop"]').click();
  await f.locator('[name="outcome"]').selectOption("assisted");
  await f.locator('[name="seq"]').selectOption("4");
  await audit("rate");
  await button(t.save).click();
  await f.locator("summary").filter({hasText:"SUS"}).click();
  for (let i=1;i<=10;i++) await f.locator('[name="Q'+i+'"]').selectOption("3");
  await f.setViewportSize({width:320,height:800});
  await audit("survey");
  await button(t.finish).click();
  await f.locator('a[download]').first().waitFor();
  await audit("export");
  for (const format of ["csv","json"]) {
    const pending = f.waitForEvent("download");
    await f.locator('a[download][href$="'+format+'"]').click();
    const file = await pending;
    const contents = await readFile(await file.path(),"utf8");
    assert(!contents.includes("Synthetic note") && !contents.includes(link.split("#")[1]!));
    if (format === "json") {
      const result = JSON.parse(contents);
      assert.equal(result.score,50);
      assert.equal(result.tasks[0].slip,1);
      assert.equal(result.tasks[0].seq,4);
      assert(result.tasks[0].taps >= 2);
      for (const signal of ["validation","back","undo","language"]) assert(result.tasks[0][signal] >= 1);
      assert.equal(result.kind,"pilot");
    } else assert.match(contents,/P00,pilot/);
    await file.delete();
  }
  await button(t.reset).click();
  await f.locator("dialog[open]").getByRole("button",{name:t.reset}).click();
  await f.locator('[data-action="undo"]').click();
  await button(t.reset).click();
  await f.locator("dialog[open]").getByRole("button",{name:t.reset}).click();
  await f.mouse.move(0,0);
  await f.locator('[name="code"]').waitFor();
  await button(t.leave).click();
  await f.locator('[name="pin"]').waitFor();
  assert.equal((await f.request.get(origin+"/api/test/session")).status(),401);
  assert.deepEqual(errors,[]);
  await p.close();
  await f.close();
}

async function run() {
  assert(process.env.TEST_MODE_PIN, "Requires an isolated demo instance with a temporary facilitator PIN");
  const browser = await chromium.launch(process.env.CHROME_PATH ? {executablePath:process.env.CHROME_PATH} : {channel:"chrome"});
  try {
    for (const locale of ["en","ur"] as const) await journey(browser,locale);
    assert.deepEqual(results.filter(r => r.errors.length),[]);
    console.log("check-study PASS",results.length,"samples");
  } finally {
    await browser.close();
    await mkdir("test-results",{recursive:true});
    await writeFile("test-results/study.json",JSON.stringify({at:new Date().toISOString(),commit:process.env.GITHUB_SHA ?? "local working tree",results},null,2));
  }
}
run().catch((error: unknown) => { console.error(error);process.exitCode=1; });
