import fs from "node:fs";
import path from "node:path";

type JsonValue = string | number | boolean | null | JsonValue[] | { [k: string]: JsonValue };

function flattenKeys(obj: { [k: string]: JsonValue }, prefix = ""): Map<string, string> {
  const out = new Map<string, string>();
  for (const [key, value] of Object.entries(obj)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      out.set(fullKey, value);
    } else if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      for (const [k, v] of flattenKeys(value, fullKey)) {
        out.set(k, v);
      }
    } else {
      throw new Error(`Invalid i18n value type at ${fullKey}`);
    }
  }
  return out;
}

function main(): void {
  const root = process.cwd();
  const enPath = path.join(root, "src/data/messages/en.json");
  const urPath = path.join(root, "src/data/messages/ur.json");
  const reviewPath = path.join(root, "src/data/messages/ur.review-status.json");

  const enRaw = JSON.parse(fs.readFileSync(enPath, "utf-8")) as { [k: string]: JsonValue };
  const urRaw = JSON.parse(fs.readFileSync(urPath, "utf-8")) as { [k: string]: JsonValue };

  const enMap = flattenKeys(enRaw);
  const urMap = flattenKeys(urRaw);

  const missingInUr: string[] = [];
  const extraInUr: string[] = [];
  const emptyValues: string[] = [];

  for (const [key, val] of enMap) {
    if (!val.trim()) emptyValues.push(`en:${key}`);
    if (!urMap.has(key)) missingInUr.push(key);
  }
  for (const [key, val] of urMap) {
    if (!val.trim()) emptyValues.push(`ur:${key}`);
    if (!enMap.has(key)) extraInUr.push(key);
  }

  if (missingInUr.length > 0 || extraInUr.length > 0 || emptyValues.length > 0) {
    if (missingInUr.length) console.error("Missing in ur.json:", missingInUr);
    if (extraInUr.length) console.error("Extra in ur.json:", extraInUr);
    if (emptyValues.length) console.error("Empty i18n values:", emptyValues);
    process.exit(1);
  }

  let reviewNote = "unknown";
  if (fs.existsSync(reviewPath)) {
    const review = JSON.parse(fs.readFileSync(reviewPath, "utf-8")) as { status?: string };
    reviewNote = review.status ?? "unknown";
  }

  console.log(
    `check-i18n PASS: ${enMap.size} keys matched between en.json and ur.json (Urdu native review status: ${reviewNote}).`
  );
}

main();
