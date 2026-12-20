"use client";

import { Money, Nav, Page, useShop } from "@/components/customer/shared";

export default function Info() {
  const { t, store } = useShop();
  return <Page back="">
    <h1 className="title">{t("shop.info")}</h1>
    <p>{t("app.demoBanner")}</p>
    <section className="compact">
      <h2 className="heading">{t("staff.hours")}</h2>
      <p>{t("staff.pendingHours")} {t("shop.rules")}</p>
      <p>{t("shop.demo")} · {t(store.isOpen ? "common.open" : "common.closed")}</p>
    </section>
    <section className="compact">
      <h2 className="heading">{t("common.delivery")}</h2>
      {store.deliveryZones.map(zone => <p key={zone.id} className="receipt-card">
        <bdi dir="ltr">{zone.id.toUpperCase()}</bdi> · {zone.available ?
          <>{t("common.deliveryFee")} <Money value={zone.fee} /> · {t("shop.minimum")} <Money value={zone.minOrder} /></> :
          t("staff.paused")}
      </p>)}
      <p>{t("common.cashOnly")}</p>
    </section>
    <section className="compact">
      <h2 className="heading">{t("common.takeaway")}</h2>
      <p>{t("shop.counter")} · {t("shop.pickup")}</p>
    </section>
    <section className="compact">
      <h2 className="heading">{t("shop.dataTitle")}</h2>
      <p>{t("shop.storage")}</p>
      <Nav href="/orders">{t("shop.history")}</Nav>
    </section>
  </Page>;
}
