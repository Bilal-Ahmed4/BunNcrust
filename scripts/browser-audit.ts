import assert from "node:assert/strict";
import type { Page } from "playwright-core";
import axe from "axe-core";

declare global {
  interface Window { axe: typeof axe }
}

export const origin = process.env.DEMO_A ?? "http://127.0.0.1:3000";
export const participantOrigin = process.env.DEMO_B ?? origin;
for (const url of [origin, participantOrigin]) {
  assert(/^http:\/\/127\.0\.0\.1:\d+$/.test(url), "Browser checks require isolated local demos");
}
export const results: { sample: string; targets: number; errors: string[] }[] = [];

export async function inspect(page: Page, sample: string) {
  await page.waitForFunction(() => document.title.trim().length > 0, undefined, { timeout: 5000 });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().filter((a) =>
      a.effect?.getTiming().iterations !== Infinity).map((a) => a.finished.catch(() => undefined)));
  });
  const measurement = await page.evaluate(() => {
    const scope = document.querySelector("dialog[open]") ?? document;
    const errors: string[] = [];
    const nodes = [...scope.querySelectorAll<HTMLElement>(
      "a[href],button,select,textarea,input,summary,[role=button],[data-critical]"
    )].filter((el) => el.getClientRects().length);
    const boxes = nodes.map((el) => el.getBoundingClientRect());
    if (document.documentElement.scrollWidth > innerWidth) errors.push("horizontal page overflow");
    if (scope instanceof Element && scope.scrollWidth > scope.clientWidth) errors.push("dialog overflow");
    for (const [index, node] of nodes.entries()) {
      const rect = boxes[index]!;
      const min = node.hasAttribute("data-critical") ? 48 : 44;
      const height = node.hasAttribute("data-cta") ? 56 : min;
      const name = node.getAttribute("aria-label") || node.id || node.getAttribute("name") || node.tagName;
      if (rect.width < min || rect.height < height) errors.push(`${name}: ${rect.width} × ${rect.height}`);
      if (node.scrollWidth > node.clientWidth + 1) errors.push(`${name}: content overflow`);
      for (const [offset, other] of boxes.slice(index + 1).entries()) {
        // The dock floats over scrollable content. Measure its controls against
        // each other, and check focus visibility separately as the page scrolls.
        if (!!node.closest(".dock") !== !!nodes[index + 1 + offset]?.closest(".dock")) continue;
        const dx = Math.max(0, rect.left - other.right, other.left - rect.right);
        const dy = Math.max(0, rect.top - other.bottom, other.top - rect.bottom);
        const gap = Math.hypot(dx, dy);
        if (gap < 7.99) {
          const next = nodes[index + 1 + offset]!;
          const target = next.id || next.getAttribute("name") || next.tagName;
          errors.push(`${name} to ${target}: gap under 8px (${gap.toFixed(2)}px)`);
        }
      }
    }
    return { targets: nodes.length, errors };
  });
  assert(measurement.targets > 0, "No controls found");
  if (!(await page.evaluate(() => "axe" in window))) await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async () => {
    const report = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    });
    return report.violations.flatMap((v) => v.nodes.map((n) => v.id + " " + n.target.join(" ")));
  });
  results.push({ sample, targets: measurement.targets, errors: [...measurement.errors, ...violations] });
}
