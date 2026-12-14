import { z } from "zod";

/** Whole Pakistani Rupees (integer >= 0, never floats). */
export const Rupees = z.number().int().nonnegative();
export type Rupees = z.infer<typeof Rupees>;

/** Bilingual English/Urdu string; Urdu falls back to English in UI while check-i18n flags gaps. */
export const L10n = z.object({
  en: z.string().min(1),
  ur: z.string().min(1).optional(),
});
export type L10n = z.infer<typeof L10n>;

export const OptionChoice = z.object({
  id: z.string().min(1),
  label: L10n,
  priceDelta: Rupees,
  isDefault: z.boolean().default(false),
  available: z.boolean().default(true),
});
export type OptionChoice = z.infer<typeof OptionChoice>;

export const OptionGroup = z.object({
  id: z.string().min(1),
  label: L10n,
  kind: z.enum(["single", "multiple"]),
  required: z.boolean(),
  min: z.number().int().min(0).default(0),
  max: z.number().int().min(1).optional(),
  choices: z.array(OptionChoice).min(1),
});
export type OptionGroup = z.infer<typeof OptionGroup>;

export const MenuItemTag = z.enum(["popular", "new", "spicy", "veg"]);
export type MenuItemTag = z.infer<typeof MenuItemTag>;

export const MenuItemImage = z.object({
  src: z.string().min(1),
  alt: L10n,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});
export type MenuItemImage = z.infer<typeof MenuItemImage>;

export const MenuItemSource = z.object({
  note: z.string().min(1),
  verifiedOn: z.string().min(1),
});
export type MenuItemSource = z.infer<typeof MenuItemSource>;

export const MenuItem = z.object({
  id: z.string().min(1),
  categoryId: z.string().min(1),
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
});
export type MenuItem = z.infer<typeof MenuItem>;

export const Category = z.object({
  id: z.string().min(1),
  name: L10n,
  blurb: L10n.optional(),
  sortOrder: z.number().int(),
  parentId: z.string().min(1).optional(),
  source: MenuItemSource.optional(),
});
export type Category = z.infer<typeof Category>;

export const MenuCatalog = z.object({
  categories: z.array(Category),
  items: z.array(MenuItem),
});
export type MenuCatalog = z.infer<typeof MenuCatalog>;
