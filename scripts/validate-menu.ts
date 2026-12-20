import { statSync } from "node:fs";
import { MENU_SEED } from "../src/data/menu.seed";

function main(): void {
  // Importing the seed validates it with the same MenuCatalog schema used at runtime.
  const { categories, items } = MENU_SEED;
  const warnings: string[] = [];
  for (const category of categories) {
    if (!category.name.ur) warnings.push(`Category ${category.id} is missing Urdu name`);
  }
  for (const item of items) {
    if (!item.image) throw new Error(`Missing restaurant image: ${item.id}`);
    const file = statSync(`public${item.image.src}`);
    if (!file.isFile() || file.size < 1 || file.size > 256 * 1024) throw new Error(`Invalid image size: ${item.id}`);
    if (!item.name.ur) warnings.push(`Item ${item.id} is missing Urdu name`);
    if (!item.priceTBC && (item.basePrice < 100 || item.basePrice > 5000)) {
      warnings.push(`Item ${item.id} basePrice Rs ${item.basePrice} is outside typical Rs 100–5,000 range`);
    }
  }
  for (const warning of warnings) console.warn(`[WARN] ${warning}`);

  const activeCount = items.filter((i) => !i.priceTBC && i.available).length;
  const tbcCount = items.filter((i) => i.priceTBC).length;
  console.log(
    `validate-menu PASS: ${categories.length} categories, ${items.length} items (${activeCount} active, ${tbcCount} priceTBC), ${items.filter(i => i.image).length} local images, ${warnings.length} warnings.`
  );
}

main();
