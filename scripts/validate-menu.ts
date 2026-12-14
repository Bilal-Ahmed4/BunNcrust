import { MENU_SEED } from "../src/data/menu.seed";
import { MenuCatalog } from "../src/types/menu";

function main(): void {
  const parsed = MenuCatalog.safeParse(MENU_SEED);
  if (!parsed.success) {
    console.error("Schema validation failed:", parsed.error.format());
    process.exit(1);
  }

  const { categories, items } = parsed.data;
  const errors: string[] = [];
  const warnings: string[] = [];

  const catIds = new Set<string>();
  for (const cat of categories) {
    if (catIds.has(cat.id)) {
      errors.push(`Duplicate category id: ${cat.id}`);
    }
    catIds.add(cat.id);
    if (!cat.name.ur) {
      warnings.push(`Category ${cat.id} is missing Urdu name`);
    }
  }

  const itemIds = new Set<string>();
  const categoryCounts = new Map<string, number>();

  for (const item of items) {
    if (itemIds.has(item.id)) {
      errors.push(`Duplicate item id: ${item.id}`);
    }
    itemIds.add(item.id);

    if (!catIds.has(item.categoryId)) {
      errors.push(`Item ${item.id} references unknown category ${item.categoryId}`);
    } else {
      categoryCounts.set(item.categoryId, (categoryCounts.get(item.categoryId) ?? 0) + 1);
    }

    if (!item.name.ur) {
      warnings.push(`Item ${item.id} is missing Urdu name`);
    }

    if (item.description && item.description.en.trim().toLowerCase() === item.name.en.trim().toLowerCase()) {
      errors.push(`Item ${item.id} has description identical to name`);
    }

    if (item.priceTBC && item.available) {
      errors.push(`Item ${item.id} has priceTBC=true but available=true (must stay unavailable until confirmed)`);
    }

    if (!item.priceTBC && (item.basePrice < 100 || item.basePrice > 5000)) {
      warnings.push(`Item ${item.id} basePrice Rs ${item.basePrice} is outside typical Rs 100–5,000 range`);
    }

    if (item.image && (!item.image.alt.en || !item.image.alt.en.trim())) {
      errors.push(`Item ${item.id} image is missing English alt text`);
    }

    for (const group of item.optionGroups) {
      if (group.max !== undefined && group.min > group.max) {
        errors.push(`Item ${item.id} optionGroup ${group.id} has min (${group.min}) > max (${group.max})`);
      }
      if (group.kind === "single" && group.required) {
        const hasDefault = group.choices.some((c) => c.isDefault && c.available);
        if (!hasDefault) {
          errors.push(`Item ${item.id} required single-choice group ${group.id} has no available default choice`);
        }
      }
    }
  }

  for (const cat of categories) {
    const count = categoryCounts.get(cat.id) ?? 0;
    if (count === 0) {
      errors.push(`Category ${cat.id} has 0 items`);
    }
  }

  for (const w of warnings) {
    console.warn(`[WARN] ${w}`);
  }

  if (errors.length > 0) {
    for (const e of errors) {
      console.error(`[ERROR] ${e}`);
    }
    process.exit(1);
  }

  const activeCount = items.filter((i) => !i.priceTBC && i.available).length;
  const tbcCount = items.filter((i) => i.priceTBC).length;
  console.log(
    `validate-menu PASS: ${categories.length} categories, ${items.length} items (${activeCount} active, ${tbcCount} priceTBC), ${warnings.length} warnings.`
  );
}

main();
