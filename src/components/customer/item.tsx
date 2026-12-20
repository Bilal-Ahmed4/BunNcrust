"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { initialOptions, uuid } from "@/stores/customer";
import { computeItemUnitPrice } from "@/lib/pricing";
import { CartLine } from "@/types/order";
import { Stepper } from "@/components/cart/stepper";
import { StateMessage } from "@/components/feedback/states";
import { Button } from "@/components/ui/button";
import { ProductImage } from "./product-image";
import { Money, Nav, Note, Page, useShop } from "./shared";

export function Item({ id, editId }: { id: string; editId?: string }) {
  const { menu, cart, session, store, t, label, edit, path } = useShop();
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const item = menu.items.find(i => i.id === id);
  const existing = cart.lines.find(l => l.lineId === editId && l.itemId === id);
  const back = editId ? "/checkout" : "";
  if (!item || (editId && !existing)) return <Page back={back}><h1 className="title">{t("error.NOT_FOUND")}</h1></Page>;
  const category = menu.categories.find(c => c.id === item.categoryId);
  const key = existing ? "edit:" + editId : "new:" + id;
  const draft = session.drafts[key] ?? existing ?? {
    lineId: "", itemId: id, quantity: 1, selected: initialOptions(item), unitPriceSeen: item.basePrice,
  };
  const { selected, quantity } = draft;
  function change(patch: Partial<CartLine>) {
    const line = CartLine.parse({ ...draft, lineId: draft.lineId || uuid(), ...patch });
    edit({ drafts: { ...session.drafts, [key]: line } });
  }
  const price = computeItemUnitPrice(item, selected);
  function save() {
    if (saving || !price.ok) return;
    const line = CartLine.parse({ ...draft, unitPriceSeen: price.unitPrice, lineId: draft.lineId || uuid() });
    const lines = existing ? cart.lines.map(l => l.lineId === editId ? line : l) : [...cart.lines, line];
    const drafts = { ...session.drafts };
    delete drafts[key];
    setSaving(true);
    edit({ cart: { ...cart, lines, selectedItemId: id }, drafts });
    router.replace(path(back));
  }
  return <Page back={back} footer={item.available ?
    <Button cta data-action="save" pending={saving} onClick={save} disabled={!store.isOpen || !price.ok}>
      {t(existing ? "shop.update" : "common.addToCart")}
      {price.ok && <> · <Money value={quantity * price.unitPrice} /></>}
    </Button> : <Nav href="" cta>{t("shop.return")}</Nav>}>
    <h1 className="title">{label(item.name)}</h1>
    <ProductImage item={item} detail />
    {category && <p className="muted">{label(category.name)}</p>}
    {item.description && <p>{label(item.description)}</p>}
    {item.priceTBC ? <><StateMessage state="pendingPrice" /><p>{t("shop.askHint")}</p></> :
      !item.available ? <StateMessage state="soldOut" /> : <>
        <div className="product amount big"><Money value={price.ok ? price.unitPrice : item.basePrice} /></div>
        <p className="muted">{t(item.optionGroups.length ? "shop.verifiedOptions" : "shop.optionsHint")}</p>
        {item.optionGroups.map(group => {
          const single = group.kind === "single";
          const min = Math.max(group.min, Number(group.required));
          const max = group.max ?? (single ? 1 : group.choices.length);
          const picks = Object.hasOwn(selected, group.id) ? selected[group.id] ?? [] : [];
          return <fieldset className="compact" key={group.id}>
            <legend>{label(group.label)}</legend>
            <p className="muted">{t(min ? "shop.required" : "shop.optional")} · {t("shop.limits", { min, max })}</p>
            {group.choices.map(c => {
              const checked = picks.includes(c.id);
              const next = checked ? picks.filter(id => id !== c.id) : single ? [c.id] : [...picks, c.id];
              const value = computeItemUnitPrice(item, { ...selected, [group.id]: [c.id] });
              return <Button key={c.id} variant="outline" aria-pressed={checked}
                disabled={!checked && (!c.available || picks.length >= max && !single)}
                onClick={() => change({ selected: { ...selected, [group.id]: next } })}>
                {checked && <Check aria-hidden size={18} />}{label(c.label)}
                {!c.available ? t("common.soldOut") : single && value.ok ? <Money value={value.unitPrice} /> :
                  c.priceDelta ? <bdi dir="ltr">+<Money value={c.priceDelta} /></bdi> : t("shop.included")}
              </Button>;
            })}
          </fieldset>;
        })}
        {!price.ok && <div role="alert" className="notice warning">{t("shop.choose")}
          <Button variant="outline" onClick={() => change({ selected: initialOptions(item) })}>{t("shop.defaults")}</Button>
        </div>}
        <details className="person" open={!!existing?.forWhom}>
          <summary>{t("shop.forWhom")}</summary>
          <label className="field">{t("shop.nickname")}
            <input type="text" dir="auto" autoComplete="off" name="forWhom" maxLength={30}
              value={draft.forWhom ?? ""} onChange={e => change({ forWhom: e.target.value })} />
          </label>
        </details>
        <Note id="kitchen" value={draft.note} change={note => change({ note })} />
        <div className="spread">
          <strong>{t("shop.quantity")}</strong>
          <Stepper name={label(item.name)} quantity={quantity} removable={false} onChange={quantity => change({ quantity })} />
        </div>
        <p className="spread heading" role="status">{t("common.total")} {price.ok && <Money value={price.unitPrice * quantity} />}</p>
      </>}
  </Page>;
}
