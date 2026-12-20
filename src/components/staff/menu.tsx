"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { CheckCircle2, CircleHelp, CircleOff, Pencil } from "lucide-react";
import { Skeleton } from "@/components/feedback/states";
import { UndoToast } from "@/components/feedback/undo";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { orderingApi } from "@/lib/api/client";
import { staffApi } from "@/lib/api/staff";
import { formatPrice } from "@/lib/format/money";
import type { LocaleCode } from "@/types/order";
import type { MenuItem } from "@/types/menu";
import { clock24, Settings, type ItemUpdate } from "@/types/staff";
import type { StaffRole, Store } from "@/types/store";
import { Failure, useFailure, useFeed } from "./shared";

type Snapshot = Awaited<ReturnType<typeof staffApi.settings>>;
type Undo = { id: string; message: string; run: () => Promise<void> };

function useSave() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [queue, setQueue] = useState<Undo[]>([]);
  const undo = queue.at(-1);
  const describe = useFailure();
  async function save(task: () => Promise<Undo | void>) {
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      const next = await task();
      if (next) setQueue(old => [...old, next]);
    } catch (e) { setError(describe(e)); }
    finally { setBusy(false); }
  }
  const toast = undo && <div className="dock">
    <UndoToast key={undo.id} message={undo.message} undo={() => save(async () => {
      await undo.run();
      setQueue(old => old.filter(u => u !== undo));
    })} expire={() => setQueue(old => old.filter(u => u !== undo))} />
  </div>;
  return { save, busy, toast, error, clear: () => setError(""), blocked: (id: string) => busy || queue.some(u => u.id === id) };
}

async function menuData() {
  const [settings, menu] = await Promise.all([staffApi.settings(), orderingApi.menu()]);
  return { ...settings, items: menu.items };
}

export function Availability({ role }: { role: StaffRole }) {
  const { data, error, refresh } = useFeed(menuData);
  const change = useSave();
  const [editing, setEditing] = useState<MenuItem>();
  const [search, setSearch] = useState("");
  const t = useTranslations();
  const locale = useLocale() as LocaleCode;
  const label = (item: MenuItem) => item.name[locale] ?? item.name.en;
  const visible = (data?.items ?? []).filter(item => [item.name.en, item.name.ur].join(" ").normalize("NFKC").toLowerCase().includes(search.trim().normalize("NFKC").toLowerCase()));
  const blocked = (id: string) => change.blocked(id) || !!error;
  function toggle(current: Snapshot) {
    void change.save(async () => {
      const next = await staffApi.settings({ ...current.store, isOpen: !current.store.isOpen }, current.version);
      await refresh();
      return {
        id: "store", message: t(next.store.isOpen ? "common.open" : "common.closed"),
        run: async () => { await staffApi.settings(current.store, next.version); await refresh(); },
      };
    });
  }
  function edit(item: MenuItem, update: ItemUpdate) {
    setEditing(undefined);
    void change.save(async () => {
      const next = await staffApi.item(item, update);
      await refresh();
      return {
        id: item.id, message: label(item) + " · " + t("staff.updated"),
        run: async () => {
          await staffApi.item(next, {
            available: item.available, ...(next.basePrice !== item.basePrice ? { basePrice: item.basePrice } : {}),
          });
          await refresh();
        },
      };
    });
  }
  return <>
    <Failure error={error || change.error} retry={() => { change.clear(); void refresh(); }} />
    {!data && !error && <Skeleton />}
    {data && <div className="availability">
      <section className="stack">
        <h2 className="heading">{t("staff.settings")}</h2>
        <div className="staff-card compact">
          <h3 className="item-name">{t("staff.ordering")}</h3>
          <Button variant="outline" data-action="open-store" aria-pressed={data.store.isOpen}
            disabled={blocked("store")} onClick={() => toggle(data)}>
            {data.store.isOpen ? <CheckCircle2 size={18} aria-hidden /> : <CircleOff size={18} aria-hidden />}
            {t(data.store.isOpen ? "common.open" : "common.closed")}
          </Button>
          <p className="muted">{t("staff.demo")}</p>
        </div>
        <div className="staff-card compact">
          <h3 className="item-name">{t("staff.hours")}</h3>
          <p className="muted">{t("staff.pendingHours")}</p>
        </div>
        <div className="staff-card compact">
          <h3 className="item-name">{t("staff.rules")}</h3>
          <p className="muted">{t("shop.rules")}</p>
          {role === "manager" && <Link className="control outline" data-critical="" href={"/" + locale + "/staff/settings"}>
            {t("staff.configure")}
          </Link>}
        </div>
      </section>
      <section className="compact">
        <h2 className="heading">{t("staff.availability")}</h2>
        <p className="muted">{t("staff.draft")}</p>
        <label className="field">{t("shop.search")}
          <input type="search" value={search} maxLength={80} onChange={e => setSearch(e.target.value)} />
        </label>
        <p role="status" className="muted">{t("staff.results", { count: visible.length })}</p>
        {visible.length === 0 && <p>{t("shop.noResults")}</p>}
        {visible.map(item => {
          const state = item.priceTBC ? "staff.locked" : item.available ? "staff.available" : "common.soldOut";
          const Icon = item.priceTBC ? CircleHelp : item.available ? CheckCircle2 : CircleOff;
          return <div className="staff-card stock-row" key={item.id}>
            <strong>{label(item)}</strong>
            {item.priceTBC ? <span className="muted">{t("common.priceTbc")}</span> :
              role === "manager" ? <Button variant="plain" disabled={blocked(item.id)} onClick={() => setEditing(item)}
                aria-haspopup="dialog" aria-label={t("staff.price") + " " + label(item) + " " + formatPrice(item.basePrice, locale)}>
                <bdi dir="ltr">{formatPrice(item.basePrice, locale)}</bdi><Pencil size={16} aria-hidden />
              </Button> : <bdi dir="ltr">{formatPrice(item.basePrice, locale)}</bdi>}
            <Button variant="soft" disabled={blocked(item.id) || item.priceTBC} data-stock={item.id}
              aria-pressed={item.available} aria-label={t(state) + " " + label(item)}
              onClick={() => edit(item, { available: !item.available })}>
              <Icon size={18} aria-hidden />{t(state)}
            </Button>
          </div>;
        })}
      </section>
    </div>}
    {change.busy && <p role="status">{t("states.loading")}</p>}
    {change.toast}
    {role === "manager" && <Sheet title={editing ? label(editing) : t("staff.price")} open={!!editing} onClose={() => setEditing(undefined)}>
      {editing && <form className="stack" onSubmit={event => {
        event.preventDefault();
        edit(editing, { available: editing.available, basePrice: Number(new FormData(event.currentTarget).get("price")) });
      }}>
        <label className="field">{t("staff.price")}
          <input type="number" min={1} required name="price" defaultValue={editing.basePrice} />
        </label>
        <p className="muted">{t("staff.draft")}</p>
        <Button type="submit" cta disabled={blocked(editing.id)}>{t("shop.update")}</Button>
      </form>}
    </Sheet>}
  </>;
}

function settingsFrom(form: FormData, current: Store) {
  const range = (name: string) => ({ min: Number(form.get(name + "-min")), max: Number(form.get(name + "-max")) });
  return Settings.safeParse({
    ...current,
    hours: { ...current.hours, opensAt: form.get("opensAt"), closesAt: form.get("closesAt") },
    defaultEtaDelivery: range("delivery"), defaultEtaTakeaway: range("takeaway"),
    deliveryZones: current.deliveryZones.map(z => ({
      ...z, fee: Number(form.get(z.id + "-fee")), minOrder: Number(form.get(z.id + "-minOrder")),
      available: form.get(z.id + "-available") === "yes",
    })),
  });
}

export function SettingsPanel() {
  const { data, error, refresh } = useFeed(staffApi.settings, 0);
  return <>
    <Failure error={error} retry={refresh} />
    {!data && !error && <Skeleton />}
    {data && <SettingsForm initial={data} />}
  </>;
}

function SettingsForm({ initial }: { initial: Snapshot }) {
  const [current, setCurrent] = useState(initial);
  const [invalid, setInvalid] = useState(false);
  const { store, version } = current;
  const t = useTranslations();
  const change = useSave();
  function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = settingsFrom(new FormData(event.currentTarget), store);
    setInvalid(!parsed.success);
    if (!parsed.success) return;
    void change.save(async () => {
      const next = await staffApi.settings(parsed.data, version);
      setCurrent(next);
      return { id: "store", message: t("staff.updated"), run: async () => setCurrent(await staffApi.settings(store, next.version)) };
    });
  }
  function minutes(mode: "delivery" | "takeaway") {
    const value = mode === "delivery" ? store.defaultEtaDelivery : store.defaultEtaTakeaway;
    return <fieldset className="staff-card compact">
      <legend>{t("common." + mode)} · {t("staff.defaults")}</legend>
      <div className="range-fields">
        {(["min", "max"] as const).map(k => <label className="field" key={k}>{t("staff." + k)}
          <input name={mode + "-" + k} type="number" required min={1} max={1440} defaultValue={value[k]} />
        </label>)}
      </div>
      {mode === "takeaway" && <p className="muted">{t("shop.pickup")}</p>}
    </fieldset>;
  }
  return <>
    <p className="muted">{t("staff.draft")} {t("staff.pendingHours")}</p>
    <form key={version} className="stack" onSubmit={save}>
      <fieldset className="staff-card compact">
        <legend>{t("staff.hours")}</legend>
        <div className="range-fields">
          {(["opensAt", "closesAt"] as const).map(key => <label className="field" key={key}>{t("staff." + key)}
            <input type="time" name={key} defaultValue={clock24(store.hours[key])} required />
          </label>)}
        </div>
        <p className="muted">{t("staff.manual")}</p>
      </fieldset>
      <div className="lanes">{minutes("delivery")}{minutes("takeaway")}</div>
      <div className="lanes">{store.deliveryZones.map(zone =>
        <fieldset key={zone.id} className="staff-card compact">
          <legend><bdi dir="ltr">{zone.id.toUpperCase()}</bdi></legend>
          <label className="field">{t("staff.coverage")}
            <select name={zone.id + "-available"} defaultValue={zone.available ? "yes" : "no"}>
              <option value="yes">{t("staff.available")}</option><option value="no">{t("staff.paused")}</option>
            </select>
          </label>
          {(["fee", "minOrder"] as const).map(key => <label key={key} className="field">
            {t(key === "fee" ? "common.deliveryFee" : "shop.minimum")} · PKR
            <input type="number" name={zone.id + "-" + key} min={0} required defaultValue={zone[key]} />
          </label>)}
        </fieldset>)}</div>
      {invalid && <p role="alert" className="notice warning">{t("staff.invalid")}</p>}
      <Failure error={change.error} retry={change.error === "staff.stale" ? () => window.location.reload() : undefined} />
      <Button type="submit" cta disabled={change.blocked("store")} pending={change.busy}>{t("shop.update")}</Button>
    </form>
    {change.toast}
  </>;
}
