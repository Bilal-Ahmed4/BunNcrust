import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { MENU_SEED } from "../src/data/menu.seed";
import en from "../src/data/messages/en.json";
import ur from "../src/data/messages/ur.json";

const manifest = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
const prerendered = [...Object.keys(manifest.routes), ...Object.keys(manifest.dynamicRoutes)];
assert(!prerendered.some(route => /^\/(en|ur|\[locale\])\/(staff|test)(?:\/|$)/.test(route)),
  "Staff and facilitator routes must check the session at request time");

// Post-build smoke test for the statically rendered locale entry points.
for (const [locale, dir, messages] of [["en", "ltr", en], ["ur", "rtl", ur]] as const) {
  const html = readFileSync(`.next/server/app/${locale}.html`, "utf8");
  const root = html.match(/<html\b[^>]*>/i)?.[0] ?? "";
  assert(root.includes(`lang="${locale}"`) && root.includes(`dir="${dir}"`), root);
  const viewport = html.match(/<meta\b[^>]*name="viewport"[^>]*>/i)?.[0] ?? "";
  assert.match(viewport, /width=device-width/);
  assert.match(viewport, /initial-scale=1\b/);
  assert.doesNotMatch(viewport, /maximum-scale|user-scalable\s*=\s*(no|0)/i);
  if (process.env.NEXT_PUBLIC_DEMO_MODE !== "false") {
    const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert(markup.includes(messages.app.demoBanner), `Missing demo notice for ${locale}`);
  }
  // Next can stream the loading fallback before the real menu in a second main.
  const body = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  assert(body.includes(messages.shell.menu) && body.includes(messages.common.priceTbc));
  assert.equal(body.match(/data-item=/g)?.length, MENU_SEED.items.length);
  assert(!body.includes('href="/' + locale + '/test'), "Facilitator mode must stay unlinked");
  assert(!body.includes("Rs 0<") && !body.includes(messages.app.setupNotice));
  assert(body.includes('href="/' + locale + '/item/behari-kabab-pizza"'));
  for (const route of ["menu", "info", "checkout", "checkout/review", "orders"]) {
    const page = readFileSync(`.next/server/app/${locale}/${route}.html`, "utf8");
    assert(page.includes('dir="' + dir + '"') && page.includes('id="main"'));
  }
  const gallery = readFileSync(`.next/server/app/${locale}/dev/components.html`, "utf8");
  assert(gallery.includes("NEXT_HTTP_ERROR_FALLBACK;404") && !gallery.includes('id="gallery-view"'),
    "The component gallery must be unavailable in production");
  assert(html.includes('data-action="display"') && html.includes('data-action="language"'));
  console.log(`/${locale} PASS (${dir}, viewport, demo configuration, ${MENU_SEED.items.length} menu items, customer routes, display controls, production gallery guard, no pre-rendered staff or facilitator sessions)`);
}
