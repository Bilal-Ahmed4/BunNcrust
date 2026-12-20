import { type Category, MenuCatalog, type MenuItem, type OptionGroup } from "@/types/menu";
import photos from "./menu-photos.json";

// Public H-13 storefront walkthrough, 14–15 Dec 2026. The captured text is
// truncated; the corresponding public image alt text confirms remaining item names.
// Unknown prices remain inquiry-only.
const source = {
  note: "Bun N Crust H-13 public menu, baseline walkthrough BASE-02/03 (15 Dec 2026); captured display price, not a live quote",
  verifiedOn: "2026-12-15",
};
type Row = readonly [string, string, number | null, string?, string?];
type Group = readonly [string, string, string, readonly Row[]];
const groups: readonly Group[] = [
  ["special-pizza", "Special Pizza", "اسپیشل پیزا", [
    ["Crown Crust Pizza", "کراؤن کرسٹ پیزا", 1350],
    ["Bun N Crust Special Pizza", "بن این کرسٹ اسپیشل پیزا", 1350],
  ]],
  ["some-what-special-pizza", "Some What Special Pizza", "سم واٹ اسپیشل پیزا", [
    ["Behari Kabab Pizza", "بہاری کباب پیزا", 1350],
    ["Malai Boti Pizza", "ملائی بوٹی پیزا", 1350],
    ["Pepperoni Pizza", "پیپرونی پیزا", 1350],
    ["Supreme Pizza", "سپریم پیزا", 1350],
  ]],
  ["stuff-crust-pizza", "Stuff Crust Pizza", "اسٹف کرسٹ پیزا", [
    ["Kabab Crust Pizza", "کباب کرسٹ پیزا", 1450],
    ["Cheese Crust Pizza", "چیز کرسٹ پیزا", 1450],
    ["Chicken Crust Pizza", "چکن کرسٹ پیزا", 1450],
  ]],
  ["traditional-pizza", "Traditional Pizza", "روایتی پیزا", [
    ["Tikka Pizza", "تکہ پیزا", 570], ["Fajita Pizza", "فجیتا پیزا", 570],
    ["Achari Pizza", "اچاری پیزا", 570], ["Tandoori Pizza", "تندوری پیزا", 570],
    ["Hot & Spicy Pizza", "ہاٹ اینڈ اسپائسی پیزا", 570],
  ]],
  ["fries", "Fries", "فرائز", [
    ["Regular Fries", "ریگولر فرائز", 300], ["Loaded Fries", "لوڈڈ فرائز", 600],
    ["Crunchy Spicy Fries", "کرنچی اسپائسی فرائز", 370],
  ]],
  ["rolls-and-wraps", "Rolls and Wraps", "رول اور ریپ", [
    ["Kababish Paratha Roll", "کبابش پراٹھا رول", 350], ["Zinger Paratha Roll", "زنگر پراٹھا رول", 400],
    ["Arabic Roll", "عربی رول", 350], ["Behari Roll", "بہاری رول", 350],
    ["Afghani Wrap", "افغانی ریپ", 450], ["Bun N Crust Special Wrap", "بن این کرسٹ اسپیشل ریپ", 450],
  ]],
  ["oven-baked-wings", "Oven Baked Wings", "اوون بیکڈ ونگز", [
    ["Peri Peri Wings", "پیری پیری ونگز", 600], ["BBQ Wings", "باربی کیو ونگز", 600],
    ["Honey Baked Wings", "ہنی بیکڈ ونگز", 600], ["Hot Wings", "ہاٹ ونگز", 600], ["Saucy Wings", "ساسی ونگز", 600],
  ]],
  ["sandwich-bar", "Sandwich Bar", "سینڈوچ بار", [
    ["Mexican Sandwich", "میکسیکن سینڈوچ", 850], ["Euro Sandwich", "یورو سینڈوچ", 850],
    ["Pizza Stacker Sandwich", "پیزا اسٹیکر سینڈوچ", 900],
  ]],
  ["burger-point", "Burger Point", "برگر پوائنٹ", [
    ["Zinger Burger", "زنگر برگر", 550], ["Zinger Supreme Burger", "زنگر سپریم برگر", 750],
    ["Tower Burger", "ٹاور برگر", 650], ["Zinger Cheese Burger", "زنگر چیز برگر", 600],
    ["Jalapeno Burger", "ہالاپینو برگر", 580], ["Smoke Burger", "اسموک برگر", 550],
  ]],
  ["pasta-delights", "Pasta Delights", "پاستا ڈیلائٹس", [
    ["Alfredo Pasta", "الفریڈو پاستا", 900], ["Crunchy Chicken Pasta", "کرنچی چکن پاستا", 900], ["Creamy Pasta", "کریمی پاستا", 900],
  ]],
  ["pizza-deals", "Pizza Deals", "پیزا ڈیلز", [
    ["Pizza Deal 1", "پیزا ڈیل ۱", 1200, "2 small Traditional pizzas, 2 × 345 ml drinks", "۲ چھوٹے روایتی پیزا، ۲ عدد ۳۴۵ ملی لیٹر مشروبات"],
    ["Pizza Deal 2", "پیزا ڈیل ۲", 2400, "2 regular Traditional pizzas, 1 litre drink", "۲ ریگولر روایتی پیزا، ۱ لیٹر مشروب"],
    ["Pizza Deal 3", "پیزا ڈیل ۳", 3300, "2 large Traditional pizzas, 1.5 litre drink", "۲ بڑے روایتی پیزا، ڈیڑھ لیٹر مشروب"],
    ["Pizza Deal 4", "پیزا ڈیل ۴", 5100, "2 party Traditional pizzas, 1.5 litre drink", "۲ پارٹی سائز روایتی پیزا، ڈیڑھ لیٹر مشروب"],
  ]],
  ["burger-deals", "Burger Deals", "برگر ڈیلز", [
    ["Burger Deal 1", "برگر ڈیل ۱", 1300, "2 Zinger burgers, 1 large fries, 2 × 345 ml drinks", "۲ زنگر برگر، ۱ بڑے فرائز، ۲ عدد ۳۴۵ ملی لیٹر مشروبات"],
    ["Burger Deal 2", "برگر ڈیل ۲", 1800, "3 Zinger burgers, 1 large fries, 1 litre drink", "۳ زنگر برگر، ۱ بڑے فرائز، ۱ لیٹر مشروب"],
    ["Burger Deal 3", "برگر ڈیل ۳", 2700, "5 Zinger burgers, 1 large fries, 1.5 litre drink", "۵ زنگر برگر، ۱ بڑے فرائز، ڈیڑھ لیٹر مشروب"],
  ]],
  ["family-deals", "Family Deals", "فیملی ڈیلز", [
    ["Family Deal 1", "فیملی ڈیل ۱", 3000, "1 large Traditional pizza, 1 pasta, 1 loaded fries, 1.5 litre drink", "۱ بڑا روایتی پیزا، ۱ پاستا، ۱ لوڈڈ فرائز، ڈیڑھ لیٹر مشروب"],
    ["Family Deal 2", "فیملی ڈیل ۲", 3250, "2 regular Traditional pizzas, 1 pasta, 1.5 litre drink", "۲ ریگولر روایتی پیزا، ۱ پاستا، ڈیڑھ لیٹر مشروب"],
    ["Family Deal 3", "فیملی ڈیل ۳", 4500, "1 large and 1 regular Traditional pizza, 2 pastas, 2 × 1.5 litre drinks", "۱ بڑا اور ۱ ریگولر روایتی پیزا، ۲ پاستا، ۲ عدد ڈیڑھ لیٹر مشروبات"],
  ]],
  ["meals", "Meals", "میلز", [
    ["Meal 1", "میل ۱", 600, "1 Twister meal, 1 regular fries, 1 × 345 ml drink", "۱ ٹوسٹر میل، ۱ ریگولر فرائز، ۱ عدد ۳۴۵ ملی لیٹر مشروب"],
    ["Meal 2", "میل ۲", 650, "1 Zinger burger, 1 regular fries, 1 × 345 ml drink", "۱ زنگر برگر، ۱ ریگولر فرائز، ۱ عدد ۳۴۵ ملی لیٹر مشروب"],
  ]],
  ["side-order", "Side Order", "سائیڈ آرڈر", [
    ["Calzone Chunks (4 Pcs)", "کالزون چنکس (۴ عدد)", 950], ["Cheeze Sticks (4 Pcs)", "چیز اسٹکس (۴ عدد)", 600],
    ["Kabab Bites 4 Pcs", "کباب بائٹس ۴ عدد", 600],
  ]],
  ["extra-topping", "Extra Topping", "اضافی ٹاپنگ", [
    ["Small Pizza Topping", "چھوٹے پیزا کی ٹاپنگ", 80], ["Regular Pizza Topping", "ریگولر پیزا کی ٹاپنگ", 130],
    ["Large Pizza Topping", "بڑے پیزا کی ٹاپنگ", 200], ["Extra Large Pizza Topping", "ایکسٹرا لارج پیزا کی ٹاپنگ", 250],
    ["Burger Cheese Slice Topping", "برگر چیز سلائس ٹاپنگ", 80],
  ]],
  ["add-ons", "Add Ons", "اضافی اشیا", [
    ["Dip Sauce", "ڈپ ساس", 80], ["Signature Sauce", "سگنیچر ساس", 150],
    ["Soft Drink Small", "چھوٹی سافٹ ڈرنک", 120], ["Soft Drink 1 Liter", "سافٹ ڈرنک ۱ لیٹر", 220],
    ["Soft Drink 1.5 Liter", "سافٹ ڈرنک ڈیڑھ لیٹر", 240], ["WATER LARGE", "بڑا پانی", 140],
    ["WATER SMALL", "چھوٹا پانی", 70], ["Cocacola Can", "کوکا کولا کین", 170],
  ]],
  ["platter", "Platter", "پلیٹر", [
    ["Special Roasted Platter", "اسپیشل روسٹڈ پلیٹر", 1150, "4 Behari spin rolls, 6 wings, fries and dip sauce", "۴ بہاری اسپن رول، ۶ ونگز، فرائز اور ڈپ ساس"],
    ["Classic Roll Platter", "کلاسک رول پلیٹر", 1150, "4 Behari rolls, 4 Arabic rolls, fries and sauce", "۴ بہاری رول، ۴ عربی رول، فرائز اور ساس"],
  ]],
  ["desserts", "Desserts", "میٹھے", [
    ["Fudge Brownie", "فج براؤنی", 299], ["MATILDA CAKE", "مٹیلڈا کیک", 499],
    ["JUMBA CHOCOLATE", "جمبا چاکلیٹ", 499], ["CRUNCHY COFFEE CAKE", "کرنچی کافی کیک", 499],
  ]],
  ["deals", "Deals", "ڈیلز", [
    ["Deal For 2", "دو افراد کی ڈیل", 1549, "1 small pizza, fries, 1 pasta with Zinger topping, 2 × 300 ml drinks", "۱ چھوٹا پیزا، فرائز، زنگر ٹاپنگ والا ۱ پاستا، ۲ عدد ۳۰۰ ملی لیٹر مشروبات"],
    ["DEAL FOR 3", "تین افراد کی ڈیل", 1649, "3 Bun N Crust Special wraps, regular fries, 3 drinks", "۳ بن این کرسٹ اسپیشل ریپ، ریگولر فرائز، ۳ مشروبات"],
    ["Azaadi Deal", "آزادی ڈیل", null, "2 Zinger burgers with cheese, 1 pasta, 1.5 litre drink", "۲ زنگر چیز برگر، ۱ پاستا، ڈیڑھ لیٹر مشروب"],
    ["Special Family Deals", "اسپیشل فیملی ڈیلز", 3250, "1 large Crown Crust pizza, 1 pasta, loaded fries, 1.5 litre drink", "۱ بڑا کراؤن کرسٹ پیزا، ۱ پاستا، لوڈڈ فرائز، ڈیڑھ لیٹر مشروب"],
  ]],
  ["ice-cream", "ICE CREAM", "آئس کریم", [
    ["1 Scoop Ice Cream 80g", "۱ اسکوپ آئس کریم ۸۰ گرام", null],
    ["2 Scoop Ice Cream 80g", "۲ اسکوپ آئس کریم ۸۰ گرام", null],
    ["3 Scoop Ice Cream 80g", "۳ اسکوپ آئس کریم ۸۰ گرام", null],
    ["1 Scoop Ice Cream 50g", "۱ اسکوپ آئس کریم ۵۰ گرام", null],
    ["2 Scoop Ice Cream 50g", "۲ اسکوپ آئس کریم ۵۰ گرام", null],
    ["3 Scoop Ice Cream 50g", "۳ اسکوپ آئس کریم ۵۰ گرام", null],
  ]],
];
const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Cheese Crust detail was explicitly opened in the audit; its prices are total
// prices. The base includes the regular option (delta 0).
const cheeseSize: OptionGroup = {
  id: "size", label: { en: "Size", ur: "سائز" }, kind: "single", required: true, min: 1, max: 1,
  choices: [
    { id: "regular", label: { en: "Regular", ur: "ریگولر" }, priceDelta: 0, isDefault: true, available: true },
    { id: "large", label: { en: "Large", ur: "لارج" }, priceDelta: 600, isDefault: false, available: true },
    { id: "extra-large", label: { en: "Extra Large", ur: "ایکسٹرا لارج" }, priceDelta: 1600, isDefault: false, available: true },
  ],
};
// The original Deal For 2 artwork explicitly lists the included choices at
// one advertised price. Preselect the first choice for the demo; the user can change it.
function includedGroup(id: string, en: string, ur: string, choices: readonly (readonly [string,string])[]): OptionGroup {
  return {
    id, label: { en,ur }, kind: "single", required: true, min: 1, max: 1,
    choices: choices.map(([en,ur], index) => ({ id: slug(en), label: { en,ur }, priceDelta: 0, isDefault: index === 0, available: true })),
  };
}
const dealForTwo = [
  includedGroup("pizza-flavor", "Pizza flavour", "پیزا کا فلیور", [["Fajita", "فجیتا"], ["Tikka", "تکہ"], ["Supreme", "سپریم"], ["Tandori", "تندوری"], ["Hot & Spicy", "ہاٹ اینڈ اسپائسی"]]),
  includedGroup("pasta-flavor", "Pasta flavour", "پاستا کا فلیور", [["Crunchy Chicken Pasta", "کرنچی چکن پاستا"], ["Creamy Pasta", "کریمی پاستا"]]),
];
const photographed: Readonly<Record<string, { width: number; height: number }>> = photos;
export const SEED_CATEGORIES: Category[] = groups.map(([id,en,ur], sortOrder) => ({ id, name: { en,ur }, sortOrder, source }));
export const SEED_ITEMS: MenuItem[] = groups.flatMap(([categoryId,,,rows]) => rows.map(([en,ur,price,description,descriptionUr],sortOrder) => {
  const id = slug(en);
  const photo = photographed[id];
  return {
    id, categoryId, name: { en,ur }, ...(description ? { description: { en: description, ur: descriptionUr } } : {}),
    basePrice: price ?? 0, priceTBC: price === null, tags: [], available: price !== null, sortOrder,
    optionGroups: id === "cheese-crust-pizza" ? [cheeseSize] : id === "deal-for-2" ? dealForTwo : [],
    ...(photo ? { image: { src: `/menu/${id}.webp`, alt: { en,ur }, width: photo.width, height: photo.height } } : {}),
    source: { ...source, note: source.note + (price === null ? "; name corroborated by captured public image alt; price pending" : id === "pizza-deal-4" ? "; item name from public image alt order, adjacent party deal price/contents from captured text" : id === "cheese-crust-pizza" ? "; item detail captured Regular 1450 / Large 2050 / Extra Large 3050" : id === "special-family-deals" ? "; price and contents printed on original promo image, availability not confirmed" : id === "deal-for-2" ? "; included flavour choices from original promo artwork; first choice selected by demo" : "") + (photo ? "; original public product photo retrieved locally, 20 Dec 2026" : "") },
  };
}));
SEED_ITEMS.sort((a,b) => Number(b.id === "behari-kabab-pizza") - Number(a.id === "behari-kabab-pizza"));
export const MENU_SEED: MenuCatalog = MenuCatalog.parse({ categories: SEED_CATEGORIES, items: SEED_ITEMS });
