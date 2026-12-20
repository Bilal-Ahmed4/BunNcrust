import fs from "node:fs";
import path from "node:path";

interface RGB {
  r: number;
  g: number;
  b: number;
}

function parseHex(hex: string): RGB {
  const clean = hex.trim().replace(/^#/, "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) {
    throw new Error(`Unsupported colour token value: ${hex}`);
  }
  return {
    r: Number.parseInt(clean.slice(0, 2), 16),
    g: Number.parseInt(clean.slice(2, 4), 16),
    b: Number.parseInt(clean.slice(4, 6), 16),
  };
}

function relativeLuminance({ r, g, b }: RGB): number {
  const linearize = (channel: number): number => {
    const s = channel / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * linearize(r) + 0.7152 * linearize(g) + 0.0722 * linearize(b);
}

function contrastRatio(hexA: string, hexB: string): number {
  const lumA = relativeLuminance(parseHex(hexA));
  const lumB = relativeLuminance(parseHex(hexB));
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

function extractVars(blockBody: string): Record<string, string> {
  const vars: Record<string, string> = {};
  const re = /--([a-z0-9-]+)\s*:\s*(#[0-9a-fA-F]{6})\s*;/g;
  let match: RegExpExecArray | null;
  while ((match = re.exec(blockBody)) !== null) {
    const name = match[1];
    const value = match[2];
    if (name && value) {
      vars[name] = value;
    }
  }
  return vars;
}

function parseThemes(css: string): Record<"light" | "dark" | "hc", Record<string, string>> {
  const lightMatch = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  const darkMatch = css.match(/:root\[data-theme="dark"\]\s*\{([\s\S]*?)\n\}/);
  const hcMatch = css.match(/:root\[data-theme="hc"\]\s*\{([\s\S]*?)\n\}/);

  if (!lightMatch?.[1] || !darkMatch?.[1] || !hcMatch?.[1]) {
    throw new Error("Could not locate :root, dark, and hc token blocks in src/styles/tokens.css");
  }

  return {
    light: extractVars(lightMatch[1]),
    dark: extractVars(darkMatch[1]),
    hc: extractVars(hcMatch[1]),
  };
}

const PAIRS: Array<{ fg: string; bg: string; minRatio: number; label: string }> = [
  { fg: "primary", bg: "bg", minRatio: 4.5, label: "primary on bg" },
  { fg: "primary", bg: "surface", minRatio: 4.5, label: "primary on surface" },
  { fg: "text", bg: "bg", minRatio: 4.5, label: "text on bg" },
  { fg: "text", bg: "surface", minRatio: 4.5, label: "text on surface" },
  { fg: "text", bg: "surface-2", minRatio: 4.5, label: "text on surface-2" },
  { fg: "text-muted", bg: "bg", minRatio: 4.5, label: "text-muted on bg" },
  { fg: "text-muted", bg: "surface", minRatio: 4.5, label: "text-muted on surface" },
  { fg: "text-muted", bg: "surface-2", minRatio: 4.5, label: "text-muted on surface-2" },
  { fg: "on-primary", bg: "primary", minRatio: 4.5, label: "on-primary on primary" },
  { fg: "accent-text", bg: "bg", minRatio: 4.5, label: "accent-text on bg" },
  { fg: "accent-text", bg: "surface", minRatio: 4.5, label: "accent-text on surface" },
  { fg: "on-accent-fill", bg: "accent-fill", minRatio: 4.5, label: "on-accent-fill on accent-fill" },
  { fg: "border-strong", bg: "bg", minRatio: 3.0, label: "border-strong on bg" },
  { fg: "border-strong", bg: "surface", minRatio: 3.0, label: "border-strong on surface" },
  { fg: "focus", bg: "bg", minRatio: 3.0, label: "focus on bg" },
  { fg: "focus", bg: "surface", minRatio: 3.0, label: "focus on surface" },
  { fg: "success", bg: "success-bg", minRatio: 4.5, label: "success on success-bg" },
  { fg: "warning", bg: "warning-bg", minRatio: 4.5, label: "warning on warning-bg" },
  { fg: "danger", bg: "danger-bg", minRatio: 4.5, label: "danger on danger-bg" },
  { fg: "info", bg: "info-bg", minRatio: 4.5, label: "info on info-bg" },
];

function main(): void {
  const cssPath = path.join(process.cwd(), "src/styles/tokens.css");
  const css = fs.readFileSync(cssPath, "utf-8");
  const themes = parseThemes(css);

  let failures = 0;
  let checked = 0;

  for (const [themeName, tokens] of Object.entries(themes)) {
    for (const pair of PAIRS) {
      const fgHex = tokens[pair.fg];
      const bgHex = tokens[pair.bg];
      if (!fgHex || !bgHex) {
        console.error(`[FAIL] ${themeName}: missing token for ${pair.label}`);
        failures++;
        continue;
      }
      const ratio = contrastRatio(fgHex, bgHex);
      checked++;
      const required = themeName === "hc" ? 7 : pair.minRatio;
      if (ratio < required) {
        console.error(
          `[FAIL] ${themeName} ${pair.label} (${fgHex} on ${bgHex}): ${ratio.toFixed(2)}:1 < ${required}:1`
        );
        failures++;
      }
    }
  }

  if (failures > 0) {
    process.exit(1);
  }

  console.log(
    `check-contrast PASS: ${checked} token pairs verified across light, dark, and hc themes.`
  );
}

main();
