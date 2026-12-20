import { type Category, MenuCatalog, type MenuItem } from "@/types/menu";

/**
 * Category chips observed in Proposal Figure 2 whose individual item names/prices
 * were off-screen or not yet supplied by the owner. Kept here for P1 owner verification
 * without inventing menu items (MASTER_BRIEF Appendix A.2).
 */
export const OBSERVED_CATEGORY_CHIPS_PENDING_ITEMS = [
  { id: "special-pizza", nameEn: "Special Pizza", sourceNote: "Proposal Fig 2 chip; items pending owner menu" },
  { id: "traditional-pizza", nameEn: "Traditional Pizza", sourceNote: "Proposal Fig 2 chip; items pending owner menu" },
  { id: "fries", nameEn: "Fries", sourceNote: "Proposal Fig 2 chip; items pending owner menu" },
  { id: "rolls-and-wraps", nameEn: "Rolls and Wraps", sourceNote: "Proposal Fig 2 chip; items pending owner menu" },
  { id: "oven-baked-wings", nameEn: "Oven Baked Wings", sourceNote: "Proposal Fig 2 chip (partially cut off); items pending owner menu" },
] as const;

export const SEED_CATEGORIES: Category[] = [
  {
    id: "some-what-special-pizza",
    name: {
      en: "Some What Special Pizza",
      ur: "سم واٹ اسپیشل پیزا",
    },
    sortOrder: 1,
    source: {
      note: "Category chip observed in Proposal Figure 2; verify exact tier mapping with owner",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "stuff-crust-pizza",
    name: {
      en: "Stuff Crust Pizza",
      ur: "اسٹف کرسٹ پیزا",
    },
    sortOrder: 2,
    source: {
      note: "Banner & chip observed in Proposal Figure 2",
      verifiedOn: "2026-12-14",
    },
  },
];

export const SEED_ITEMS: MenuItem[] = [
  {
    id: "behari-kabab-pizza",
    categoryId: "some-what-special-pizza",
    name: {
      en: "Behari Kabab Pizza",
      ur: "بہاری کباب پیزا",
    },
    basePrice: 1350,
    priceTBC: false,
    tags: [],
    optionGroups: [],
    available: true,
    sortOrder: 1,
    source: {
      note: "Proposal Figure 2 (Rs 1,350 shown; category/sizes to confirm with owner)",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "malai-boti-pizza",
    categoryId: "some-what-special-pizza",
    name: {
      en: "Malai Boti Pizza",
      ur: "ملائی بوٹی پیزا",
    },
    basePrice: 1350,
    priceTBC: false,
    tags: [],
    optionGroups: [],
    available: true,
    sortOrder: 2,
    source: {
      note: "Proposal Figure 2 (Rs 1,350 shown; category/sizes to confirm with owner)",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "pepperoni-pizza",
    categoryId: "some-what-special-pizza",
    name: {
      en: "Pepperoni Pizza",
      ur: "پیپرونی پیزا",
    },
    basePrice: 1350,
    priceTBC: false,
    tags: [],
    optionGroups: [],
    available: true,
    sortOrder: 3,
    source: {
      note: "Proposal Figure 2 (Rs 1,350 shown; category/sizes to confirm with owner)",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "supreme-pizza",
    categoryId: "some-what-special-pizza",
    name: {
      en: "Supreme Pizza",
      ur: "سپریم پیزا",
    },
    basePrice: 1350,
    priceTBC: false,
    tags: [],
    optionGroups: [],
    available: true,
    sortOrder: 4,
    source: {
      note: "Proposal Figure 2 (Rs 1,350 shown; category/sizes to confirm with owner)",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "kabab-crust-pizza",
    categoryId: "stuff-crust-pizza",
    name: {
      en: "Kabab Crust Pizza",
      ur: "کباب کرسٹ پیزا",
    },
    basePrice: 0,
    priceTBC: true,
    tags: [],
    optionGroups: [],
    available: false,
    sortOrder: 1,
    source: {
      note: "Proposal Figure 2 under Stuff Crust Pizza (price cut off — marked priceTBC until confirmed)",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "cheese-crust-pizza",
    categoryId: "stuff-crust-pizza",
    name: {
      en: "Cheese Crust Pizza",
      ur: "چیز کرسٹ پیزا",
    },
    basePrice: 0,
    priceTBC: true,
    tags: [],
    optionGroups: [],
    available: false,
    sortOrder: 2,
    source: {
      note: "Proposal Figure 2 under Stuff Crust Pizza (price cut off — marked priceTBC until confirmed)",
      verifiedOn: "2026-12-14",
    },
  },
  {
    id: "chicken-crust-pizza",
    categoryId: "stuff-crust-pizza",
    name: {
      en: "Chicken Crust Pizza",
      ur: "چکن کرسٹ پیزا",
    },
    basePrice: 0,
    priceTBC: true,
    tags: [],
    optionGroups: [],
    available: false,
    sortOrder: 3,
    source: {
      note: "Proposal Figure 2 under Stuff Crust Pizza (price cut off — marked priceTBC until confirmed)",
      verifiedOn: "2026-12-14",
    },
  },
];

export const MENU_SEED: MenuCatalog = MenuCatalog.parse({
  categories: SEED_CATEGORIES,
  items: SEED_ITEMS,
});
