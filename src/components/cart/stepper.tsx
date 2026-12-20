"use client";

import { useTranslations } from "next-intl";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Stepper({ name, quantity, onChange, decreaseRef, removable = true }: {
  name: string;
  decreaseRef?: React.Ref<HTMLButtonElement>;
  removable?: boolean;
  quantity: number;
  onChange: (quantity: number) => void;
}) {
  const t = useTranslations("quantity");
  const last = removable && quantity === 1;
  const Decrease = last ? Trash2 : Minus;
  return (
    <div role="group" className="stepper" aria-label={t("label", { name })}>
      <Button disabled={!removable && quantity === 1} ref={decreaseRef} variant={last ? "danger" : "outline"} data-action="decrease"
        onClick={() => onChange(quantity - 1)} aria-label={t(last ? "remove" : "less", { name })}>
        <Decrease aria-hidden size={20} />
      </Button>
      <output aria-live="polite" aria-atomic="true">
        <span className="sr-only">{t("label", { name })} </span>{quantity}
      </output>
      <Button disabled={quantity >= 20} data-action="increase" onClick={() => onChange(quantity + 1)}
        aria-label={t("more", { name })}><Plus aria-hidden size={20} /></Button>
    </div>
  );
}
