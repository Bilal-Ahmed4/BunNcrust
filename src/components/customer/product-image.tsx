import Image from "next/image";
import { Pizza, Utensils } from "lucide-react";
import type { MenuItem } from "@/types/menu";

export function ProductImage({ item, detail = false }: { item: MenuItem; detail?: boolean }) {
  const Icon = item.categoryId.includes("pizza") ? Pizza : Utensils;
  // Decorative in the menu: the adjacent heading already announces the name.
  return item.image ? <Image className={detail ? "product-photo detail-photo" : "product-photo"}
    src={item.image.src} alt="" width={item.image.width} height={item.image.height} unoptimized /> :
    !detail ? <span className="product-photo product-placeholder" aria-hidden><Icon size={28} /></span> : null;
}
