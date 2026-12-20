import { z } from "zod";

/** Whole Pakistani Rupees (integer >= 0, never floats). */
export const Rupees = z.number().int().safe().nonnegative();
export type Rupees = z.infer<typeof Rupees>;

/** Bilingual English/Urdu string; Urdu falls back to English in UI while check-i18n flags gaps. */
export const L10n = z.object({
  en: z.string().trim().min(1),
  ur: z.string().trim().min(1).optional(),
});
export type L10n = z.infer<typeof L10n>;

export const OptionChoice = z.object({
  id: z.string().trim().min(1),
  label: L10n,
  priceDelta: Rupees,
  isDefault: z.boolean().default(false),
  available: z.boolean().default(true),
});
export type OptionChoice = z.infer<typeof OptionChoice>;

export const OptionGroup = z.object({
  id: z.string().trim().min(1),
  label: L10n,
  kind: z.enum(["single", "multiple"]),
  required: z.boolean(),
  min: z.number().int().min(0).default(0),
  max: z.number().int().min(1).optional(),
  choices: z.array(OptionChoice).min(1),
}).superRefine((group, ctx) => {
  const defaults = group.choices.filter((choice) => choice.isDefault);
  const min = group.required ? Math.max(1, group.min) : group.min;
  const max = group.max ?? (group.kind === "single" ? 1 : group.choices.length);
  if (min > max || max > group.choices.length || (group.kind === "single" && max !== 1)
    || min > group.choices.filter((choice) => choice.available).length) {
    ctx.addIssue({ code: "custom", message: "invalid_choice_limits" });
  }
  if (defaults.length > max || defaults.some((choice) => !choice.available)
    || (group.kind === "single" && group.required && defaults.length !== 1)) {
    ctx.addIssue({ code: "custom", message: "invalid_default_choices" });
  }
  if (new Set(group.choices.map((choice) => choice.id)).size !== group.choices.length) {
    ctx.addIssue({ code: "custom", message: "duplicate_choice_id" });
  }
});
export type OptionGroup = z.infer<typeof OptionGroup>;

export const MenuItemTag = z.enum(["popular", "new", "spicy", "veg"]);
export type MenuItemTag = z.infer<typeof MenuItemTag>;

export const MenuItemImage = z.object({
  src: z.string().regex(/^\/(?![\/\\])[^\\]+$/, "local_image_required"),
  alt: L10n,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
export type MenuItemImage = z.infer<typeof MenuItemImage>;

export const MenuItemSource = z.object({
  note: z.string().trim().min(1),
  verifiedOn: z.string().date(),
});
export type MenuItemSource = z.infer<typeof MenuItemSource>;

export const MenuItem = z.object({
  id: z.string().trim().min(1),
  categoryId: z.string().trim().min(1),
  name: L10n,
  /** Must differ from name (checked by scripts/validate-menu.ts). */
  description: L10n.optional(),
  /** Price with default choices selected; 0 when priceTBC is true. */
  basePrice: Rupees,
  /** True when the price is not yet confirmed from owner/public source (Appendix A). */
  priceTBC: z.boolean().default(false),
  image: MenuItemImage.optional(),
  tags: z.array(MenuItemTag).default([]),
  optionGroups: z.array(OptionGroup).default([]),
  available: z.boolean().default(true),
  sortOrder: z.number().int(),
  source: MenuItemSource,
}).superRefine((item, ctx) => {
  if (item.priceTBC ? item.available || item.basePrice !== 0 : item.basePrice === 0) {
    ctx.addIssue({ code: "custom", message: "invalid_price_or_availability" });
  }
  for (const locale of ["en", "ur"] as const) {
    const description = item.description?.[locale];
    if (description && description.toLowerCase() === item.name[locale]?.toLowerCase()) {
      ctx.addIssue({ code: "custom", path: ["description", locale], message: "description_repeats_name" });
    }
  }
  if (new Set(item.optionGroups.map((group) => group.id)).size !== item.optionGroups.length) {
    ctx.addIssue({ code: "custom", message: "duplicate_group_id" });
  }
});
export type MenuItem = z.infer<typeof MenuItem>;

export const Category = z.object({
  id: z.string().trim().min(1),
  name: L10n,
  blurb: L10n.optional(),
  sortOrder: z.number().int(),
  parentId: z.string().trim().min(1).optional(),
  source: MenuItemSource.optional(),
});
export type Category = z.infer<typeof Category>;

export const MenuCatalog = z.object({
  categories: z.array(Category).min(1),
  items: z.array(MenuItem).min(1),
}).superRefine(({ categories, items }, ctx) => {
  const parents = new Map(categories.map((category) => [category.id, category.parentId]));
  const populated = new Set(items.map((item) => item.categoryId));
  if (parents.size !== categories.length || new Set(items.map((item) => item.id)).size !== items.length) {
    ctx.addIssue({ code: "custom", message: "duplicate_catalog_id" });
  }
  for (const id of populated) {
    if (!parents.has(id)) ctx.addIssue({ code: "custom", message: "unknown_category: " + id });
  }
  for (const { id, parentId } of categories) {
    if (!populated.has(id)) ctx.addIssue({ code: "custom", message: "empty_category: " + id });
    const seen = new Set([id]);
    for (let parent = parentId; parent; parent = parents.get(parent)) {
      if (seen.has(parent) || !parents.has(parent)) {
        ctx.addIssue({ code: "custom", message: "invalid_category_parent: " + id });
        break;
      }
      seen.add(parent);
    }
  }
});
export type MenuCatalog = z.infer<typeof MenuCatalog>;
