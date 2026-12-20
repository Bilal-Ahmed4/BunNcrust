"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Plus, Search, ShoppingBag, Store } from "lucide-react";
import { Sheet } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { ProductImage } from "./product-image";
import { Estimate, Money, Nav, Page, useShop } from "./shared";

function normalize(text: string) {
  return text.normalize("NFKD").toLowerCase().replace(/[\p{M}\s\p{P}ـ]/gu, "")
    .replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/aa/g, "a").replace(/ee/g, "i")
    .replace(/kebab/g, "kabab").replace(/bihari/g, "behari");
}

export function matches(text: string, query: string) {
  const source = normalize(text);
  return query.trim().split(/\s+/).every(word => source.includes(normalize(word)));
}

export function Menu() {
  const { menu, store, session, cart, t, path, label, edit } = useShop();
  const [open, setOpen] = useState(false);
  const { category, search } = session;
  const count = cart.lines.reduce((n, line) => n + line.quantity, 0);
  const total = cart.lines.reduce((n, line) => n + line.quantity * line.unitPriceSeen, 0);
  const categories = [...menu.categories].sort((a, b) => a.sortOrder - b.sortOrder);
  const groups = categories.map(group => ({
    group, items: menu.items.filter(item => item.categoryId === group.id &&
      (!category || category === group.id || (category === "pizza" && group.name.en.toLowerCase().includes("pizza"))) &&
      matches([item.name.en, item.name.ur, group.name.en, group.name.ur].join(" "), search))
      .sort((a, b) => a.sortOrder - b.sortOrder),
  })).filter(({ items }) => items.length);
  const zones = store.deliveryZones.filter(z => z.available);
  const selected = categories.find(g => g.id === category);
  return <Page immediate footer={<div className="spread">
    <div>
      {count > 0 && <p role="status"><strong>{t("quantity.count", { count })} · <Money value={total} /></strong></p>}
      <Nav href="/orders">{t("shop.history")}</Nav>
    </div>
    <Nav href="/checkout" cta><ShoppingBag size={20} aria-hidden />{t("common.viewCart")}</Nav>
  </div>}>
    <div className="compact">
      <h1 className="title">{t("shell.menu")}</h1>
      <div className="controls muted">
        <Store aria-hidden size={18} />{t(store.isOpen ? "common.open" : "common.closed")} · {t("shop.demo")}
        {store.isOpen && zones.length > 0 && <Estimate eta={store.defaultEtaDelivery} />}
      </div>
      {!zones.length && <p className="notice warning" role="status">{t("shop.noZones")}</p>}
      <p className="muted">{t("shop.catalogDate")}</p>
      <details className="menu-details">
        <summary>{t("shop.info")}</summary>
        <div className="compact">
          {zones.map(zone => <p key={zone.id}>{t("common.delivery")} <bdi dir="ltr">{zone.id.toUpperCase()}</bdi> · <Money value={zone.fee} /> · {t("shop.minimum")} <Money value={zone.minOrder} /></p>)}
          <p className="muted">{t(zones.length ? "common.cashOnly" : "shop.counter")} · {t("shop.rules")}</p>
          <p className="muted">{t("shop.catalogNote")}</p>
          <Nav href="/info">{t("shop.info")}</Nav>
        </div>
      </details>
    </div>
    <div className="compact">
      <label className="search"><Search size={21} aria-hidden />
        <input type="search" aria-label={t("common.search")} placeholder={t("shop.search")} value={search}
          maxLength={80} onChange={e => edit({ search: e.target.value })} />
      </label>
      <div className="controls">
        {(["", "pizza"] as const).map(value => <Button variant="outline" aria-pressed={category === value}
          key={value} onClick={() => edit({ category: value })}>{t(value ? "shop.pizza" : "shop.all")}</Button>)}
        <Button variant="outline" aria-haspopup="dialog" aria-pressed={!!selected} onClick={() => setOpen(true)}>
          {selected ? label(selected.name) : t("shop.categories")}<ChevronDown size={16} aria-hidden />
        </Button>
      </div>
    </div>
    <Sheet open={open} title={t("shop.categories")} onClose={() => setOpen(false)}>
      {categories.map(group => <Button key={group.id} variant="outline" aria-pressed={category === group.id}
        onClick={() => { edit({ category: group.id, search: "" }); setOpen(false); }}>{label(group.name)}</Button>)}
    </Sheet>
    {!groups.length && <div className="compact"><p role="status">{t("shop.noResults")}</p>
      <Button variant="outline" onClick={() => edit({ search: "", category: "" })}>{t("shop.reset")}</Button></div>}
    {groups.map(({ group, items }) => <section key={group.id}>
      <h2 className="heading">{label(group.name)}</h2>
      {items.map(item => {
        const action = item.priceTBC ? t("shop.ask") : !item.available ? t("common.soldOut") : t("common.add");
        return <article key={item.id} className="product spread menu-product">
          <ProductImage item={item} />
          <div className="food">
            <h3 className="item-name">{label(item.name)}</h3>
            {item.description && <p className="muted">{label(item.description)}</p>}
            <p className="amount">{item.priceTBC ? t("common.priceTbc") : <Money value={item.basePrice} />}</p>
          </div>
          <Link href={path("/item/" + encodeURIComponent(item.id))} data-critical="" data-item={item.id}
            className={"control " + (item.available ? "primary" : "outline")}
            aria-label={action + " " + label(item.name)}>
            {item.available && <Plus size={18} aria-hidden />}{action}
          </Link>
        </article>;
      })}
    </section>)}
    <Nav href="/info">{t("shop.info")}</Nav>
  </Page>;
}
