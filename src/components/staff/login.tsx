"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState, useRef } from "react";
import Link from "next/link";
import { DisplayControls } from "@/components/a11y/display";
import { Button } from "@/components/ui/button";
import { staffApi } from "@/lib/api/staff";
import { OrderingError } from "@/lib/api/client";

export function Login() {
  const t = useTranslations();
  const locale = useLocale();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (busy || pin.length < 4) return;
    setBusy(true);
    setError("");
    try {
      await staffApi.login(pin);
      window.location.replace("/" + locale + "/staff/orders");
    } catch (e) {
      setError(e instanceof OrderingError ?
        (e.error.details?.reason === "staff_unconfigured" ? "staff.setup" : e.error.message) :
        navigator.onLine ? "staff.failure" : "states.offline");
      setPin("");
      setBusy(false);
      requestAnimationFrame(() => input.current?.focus());
    }
  }
  return <main className="staff-login">
    <div className="controls login-tools"><DisplayControls /></div>
    <strong className="amount">{t("app.name")}</strong>
    <h1 className="title">{t("staff.access")}</h1>
    <p className="muted">{t("staff.demo")}</p>
    <form className="staff-card compact" onSubmit={submit}>
      <label htmlFor="staff-pin" className="heading">{t("staff.pin")}</label>
      <input id="staff-pin" ref={input} dir="ltr" type="password" inputMode="numeric" autoComplete="off"
        minLength={4} maxLength={8} disabled={busy} required value={pin}
        onChange={e => setPin(e.target.value.replace(/\D/g, ""))} />
      <div dir="ltr" className="keypad">
        {["1","2","3","4","5","6","7","8","9","clear","0","delete"].map(key =>
          <Button variant="soft" key={key} disabled={busy} onClick={() => setPin(value =>
            key === "clear" ? "" : key === "delete" ? value.slice(0, -1) : (value + key).slice(0, 8))}>
            {key.length === 1 ? key : t("staff." + key)}
          </Button>)}
      </div>
      {error && <p role="alert" className="notice danger">{t(error)}</p>}
      <Button cta type="submit" pending={busy} disabled={pin.length < 4}>{t("staff.enter")}</Button>
    </form>
    <Link href={"/" + locale} className="control plain" data-critical="">{t("gallery.customer")}</Link>
  </main>;
}
