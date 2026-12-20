import { notFound } from "next/navigation";
import { MENU_SEED } from "@/data/menu.seed";
import { routing } from "@/lib/i18n/routing";
import { Gallery } from "./gallery";

export const metadata = { title: "Bun N Crust · UI", robots: { index: false } };

export function generateStaticParams() {
  return routing.locales.map(locale => ({ locale }));
}

export default function ComponentPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  const product = MENU_SEED.items.find((item) => item.available && !item.priceTBC);
  if (!product) notFound();
  return <Gallery item={product} />;
}
