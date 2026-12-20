"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, AlertCircle } from "lucide-react";
import { StateMessage } from "@/components/feedback/states";
import { Stepper } from "@/components/cart/stepper";
import { Button } from "@/components/ui/button";
import { prepare, quote, uuid, type Fields } from "@/stores/customer";
import { computeItemUnitPrice } from "@/lib/pricing";
import { Estimate, Money, Nav, Note, Page, useShop } from "./shared";
import { Instructions, Totals } from "./summary";

function Lines() {
  const { cart, menu, quantity, edit, label, t } = useShop();
  return <section aria-label={t("common.yourOrder")}>
    {cart.lines.map(line => {
      const item = menu.items.find(i => i.id === line.itemId);
      const name = item ? label(item.name) : line.itemId;
      const price = item && computeItemUnitPrice(item, line.selected);
      const available = item?.available && price?.ok;
      return <article className="product compact" key={line.lineId} data-line="">
        <div className="spread">
          <h2 className="item-name">{name}</h2>
          {item?.available && <Nav name={t("shop.edit") + " " + name}
            href={"/item/" + encodeURIComponent(item.id) + "?edit=" + encodeURIComponent(line.lineId)}>{t("shop.edit")}</Nav>}
        </div>
        <Instructions line={line} />
        {!available ? item?.available ? <p role="alert">{t("shop.choose")}</p> :
          <StateMessage state={item?.priceTBC ? "pendingPrice" : "soldOut"} /> :
          price.unitPrice !== line.unitPriceSeen && <div className="notice warning">
            <p role="alert">{t("error.PRICE_CHANGED")} <Money value={line.unitPriceSeen} /> → <Money value={price.unitPrice} /></p>
            <Button variant="outline" onClick={() => edit({ cart: { ...cart, lines: cart.lines.map(l =>
              l === line ? { ...l, unitPriceSeen: price.unitPrice } : l) } })}>{t("shop.accept")}</Button>
          </div>}
        <div className="spread">
          <Stepper name={name} quantity={line.quantity} onChange={n => quantity(line.lineId, n)} />
          {available && <strong><Money value={line.quantity * price.unitPrice} /></strong>}
        </div>
      </article>;
    })}
  </section>;
}

export function Checkout() {
  const { session, cart, menu, store, edit, path, t, locale, network } = useShop();
  const router = useRouter();
  const [attempted, setAttempted] = useState(false);
  const { fields, remember } = session;
  const delivery = cart.mode !== "takeaway";
  const zone = store.deliveryZones.find(z => z.id === fields.sector && z.available);
  const parsed = prepare(session, locale, store);
  const result = parsed.success && quote(parsed.data, menu, store);
  const invalid = new Set(parsed.success ? [] : parsed.error.issues.map(issue => issue.path.at(-1)));
  const subtotal = cart.lines.reduce((sum, l) => sum + l.unitPriceSeen * l.quantity, 0);
  const fee = delivery && zone ? zone.fee : 0;
  const stale = cart.lines.some(line => {
    const item = menu.items.find(i => i.id === line.itemId);
    const price = item && computeItemUnitPrice(item, line.selected);
    return !item?.available || !price?.ok || price.unitPrice !== line.unitPriceSeen;
  });
  const below = delivery && zone && subtotal < zone.minOrder;
  const blocked = stale || !store.isOpen || (delivery && (!zone || below)) || network !== "online";
  function update(key: keyof Fields, value: string) {
    edit({ fields: { ...fields, [key]: value } });
  }
  function field(key: Exclude<keyof Fields, "sector">, maxLength = 160) {
    const error = attempted && invalid.has(key);
    const required = ["name", "phone", "line1"].includes(key);
    const shared = {
      id: key,
      dir: key === "phone" ? "ltr" : "auto",
      required,
      maxLength,
      autoComplete: "off",
      "aria-invalid": error,
      "aria-describedby": error ? key + "-error" : undefined,
      value: fields[key],
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(key, e.target.value),
    } as const;
    return <div className="field">
      <label htmlFor={key}>{t("shop." + key)}</label>
      {key === "gateNote" ? <textarea {...shared} rows={3} /> :
        <input {...shared} type={key === "phone" ? "tel" : "text"} />}
      {error && <p id={key + "-error"} className="danger controls"><AlertCircle aria-hidden size={18} />{t("shop.invalid_" + key)}</p>}
    </div>;
  }
  function next(e: React.FormEvent) {
    e.preventDefault();
    if (blocked) return;
    if (!parsed.success || !result || !result.ok) {
      setAttempted(true);
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    edit({ review: { key: uuid(), input: parsed.data, lines: result.lines, pricing: result.pricing, attempted: false } });
    router.push(path("/checkout/review"));
  }
  if (!cart.lines.length) return <Page back=""><h1 className="title">{t("common.yourOrder")}</h1>
    <StateMessage state="empty" /><Nav href="" cta>{t("shop.return")}</Nav></Page>;
  return <Page back="" footer={<Button cta type="submit" form="details" disabled={!!blocked} data-action="next">
    {t("shop.next")}</Button>}>
    <h1 className="title">{t("shop.details")}</h1>
    <p className="muted">{t("shop.step1")}</p>
    <Lines />
    <form id="details" className="stack" noValidate onSubmit={next}>
      <fieldset className="compact">
        <legend>{t("shop.mode")}</legend>
        <div className="options">{(["delivery", "takeaway"] as const).map(mode =>
          <Button key={mode} cta variant="outline" data-mode={mode} aria-pressed={(cart.mode ?? "delivery") === mode}
            onClick={() => edit({ cart: { ...cart, mode } })}>
            {(cart.mode ?? "delivery") === mode && <Check aria-hidden size={18} />}{t("common." + mode)}
          </Button>)}</div>
        <p>{t(delivery ? "shop.cod" : "shop.counter")}</p>
        <Estimate eta={delivery ? store.defaultEtaDelivery : null} />
      </fieldset>
      {field("name", 60)}
      {field("phone", 24)}
      {delivery && <>
        <div className="field">
          <label htmlFor="sector">{t("shop.sector")}</label>
          <select id="sector" value={fields.sector} onChange={e => update("sector", e.target.value)}>
            {!zone && <option value={fields.sector}>{t("shop.select")}</option>}
            {store.deliveryZones.filter(z => z.available).map(z =>
              <option key={z.id} value={z.id}>{z.id.toUpperCase()}</option>)}
          </select>
          {zone ? <p>{t("common.deliveryFee")} <Money value={fee} /> · {t("shop.minimum")} <Money value={zone.minOrder} /></p> :
            <p className="notice warning" role="alert">{t("error.OUT_OF_ZONE")}</p>}
          {below && <p className="notice warning" role="alert">{t("error.BELOW_MINIMUM")}</p>}
        </div>
        {field("block")}{field("line1")}{field("landmark")}{field("gateNote")}
      </>}
      <Note id="whole" value={cart.orderNote} change={orderNote => edit({ cart: { ...cart, orderNote } })} />
      <Button variant="outline" aria-pressed={remember} onClick={() => edit({ remember: !remember })}>
        <span className="switch-box">{remember && <Check size={18} aria-hidden />}</span>{t("shop.remember")}
      </Button>
      <p className="muted">{t("shop.privacy")}</p>
      {!stale && (!delivery || zone) && <Totals pricing={{ subtotal, deliveryFee: fee, total: subtotal + fee }} delivery={delivery} />}
      {attempted && !parsed.success && <p className="notice danger" role="alert">{t("error.VALIDATION")}</p>}
      {attempted && result && !result.ok && <p role="alert">{t("error." + result.code)}</p>}
      <p className="muted">{t("shop.disclaimer")}</p>
    </form>
  </Page>;
}
