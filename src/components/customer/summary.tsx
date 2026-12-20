"use client";

import { formatPkMobileDisplay } from "@/lib/format/phone";
import type { CartLine, CreateOrderInput, OrderPricing, Order, PublicOrder } from "@/types/order";
import { Groups } from "./groups";
import { Money, useShop } from "./shared";

export function Totals({ pricing, delivery, final }: { pricing: OrderPricing; delivery: boolean; final?: boolean }) {
  const { t } = useShop();
  return <div className="compact bill">
    <p className="spread">{t("common.subtotal")} <Money value={pricing.subtotal} /></p>
    {delivery && <p className="spread" data-fee="">{t("common.deliveryFee")} <Money value={pricing.deliveryFee} /></p>}
    <p className="spread heading">{t(final ? "common.total" : "shop.estimated")} <Money value={pricing.total} /></p>
  </div>;
}

export function Instructions({ line }: { line: CartLine }) {
  const { menu, label } = useShop();
  const item = menu.items.find(item => item.id === line.itemId);
  return <>
    {item?.optionGroups.map(g => g.choices.map(c => Object.hasOwn(line.selected, g.id) && line.selected[g.id]?.includes(c.id) &&
      <p className="muted" key={c.id}>{label(g.label)} · {label(c.label)}</p>))}
    {line.forWhom && <p><bdi>{line.forWhom}</bdi></p>}
    {line.note && <p className="written" dir="auto">{line.note}</p>}
  </>;
}

export function Summary({ order, details, final }: {
  order: Pick<PublicOrder, "mode" | "lines" | "pricing">;
  details?: Order | CreateOrderInput;
  final?: boolean;
}) {
  const { locale, t } = useShop();
  const delivery = order.mode === "delivery";
  const address = details?.mode === "delivery" && delivery ? details.address : undefined;
  return <>
    <section className="compact">
      <h2 className="heading">{t("common.yourOrder")}</h2>
      {order.lines.map((line, i) => {
        const privateLine = details?.lines[i];
        return <div key={i} className="product">
          <p className="spread"><strong>{line.quantity} × {locale === "ur" && line.itemNameUr || line.itemNameEn}</strong>
            <Money value={line.lineTotal} /></p>
          {privateLine && <Instructions line={privateLine} />}
        </div>;
      })}
      {details?.orderNote && <p className="written"><strong>{t("shop.instructions")}</strong> · <bdi>{details.orderNote}</bdi></p>}
    </section>
    <section className="compact">
      <h2 className="heading">{t("common." + order.mode)}</h2>
      {details && <p><bdi>{details.contact.name}</bdi> · <bdi dir="ltr">{formatPkMobileDisplay(details.contact.phone)}</bdi></p>}
      {address && <div className="compact">
        <p><bdi dir="ltr">{address.sector.toUpperCase()}</bdi> · <bdi>{[address.block, address.line1].filter(Boolean).join(", ")}</bdi></p>
        {address.landmark && <p>{t("shop.landmarkLabel")} · <bdi>{address.landmark}</bdi></p>}
        {address.gateNote && <p>{t("shop.handoff")} · <bdi>{address.gateNote}</bdi></p>}
      </div>}
      <p>{t(delivery ? "shop.cod" : "shop.counter")}</p>
    </section>
    {details && <Groups lines={details.lines} prices={order.lines.map(l => l.lineTotal)} />}
    <Totals pricing={order.pricing} delivery={delivery} final={final} />
  </>;
}
