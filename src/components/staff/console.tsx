"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { LogOut, Search } from "lucide-react";
import { StaffShell } from "@/components/layout/shells";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { staffApi } from "@/lib/api/staff";
import type { StaffRole } from "@/types/store";
import { Board } from "./board";
import { Availability, SettingsPanel } from "./menu";
import { Today } from "./today";
import { Failure, useFailure } from "./shared";

export type Screen = "orders" | "menu" | "settings" | "today";

export function Console({ screen, role }: { screen: Screen; role: StaffRole }) {
  const t = useTranslations();
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [leaving, setLeaving] = useState(false);
  const [failure, setFailure] = useState("");
  const describe = useFailure();
  const base = "/" + locale + "/staff/";
  const tabs: Screen[] = ["orders", "menu", "today"];
  if (role === "manager") tabs.push("settings");
  function commands() { setOpen(true); setQuery(""); }
  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      if (!document.querySelector("dialog[open]")) commands();
    };
    const onShow = (event: PageTransitionEvent) => { if (event.persisted) window.location.reload(); };
    document.addEventListener("keydown", key);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("keydown", key);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);
  useEffect(() => {
    if (open) document.getElementById("commands")?.focus();
  }, [open]);
  async function logout() {
    setLeaving(true);
    try {
      await staffApi.logout();
      window.location.replace(base + "login");
    } catch (e) { setFailure(describe(e)); setLeaving(false); }
  }
  const links = (filter: string) => tabs.filter(tab =>
    t("staff." + tab).toLowerCase().includes(filter.trim().toLowerCase())
  ).map(tab => <Link className={"control " + (screen === tab ? "primary" : "plain")} href={base + tab}
    key={tab} data-critical="" aria-current={screen === tab ? "page" : undefined} onClick={() => setOpen(false)}>
    {t("staff." + tab)}
  </Link>);
  const matches = links(query);
  const navigation = <nav className="controls staff-tabs" aria-label={t("shell.staff")}>{links("")}
    <Link className="control outline" data-critical="" href={"/" + locale}>{t("gallery.customer")}</Link>
  </nav>;
  return <StaffShell tools={navigation}>
    <div className="spread">
      <h1 className="title">{t("staff." + screen)}</h1>
      <div className="controls">
        <span className="muted">{t("staff." + role)}</span>
        <Button variant="outline" onClick={commands} aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k">
          <Search size={18} aria-hidden />{t("staff.commands")} <kbd dir="ltr">⌘/Ctrl K</kbd>
        </Button>
        <Button variant="outline" pending={leaving} onClick={logout}><LogOut aria-hidden size={18} />{t("staff.signOut")}</Button>
      </div>
    </div>
    <Failure error={failure} retry={logout} />
    <Sheet open={open} title={t("staff.commands")} onClose={() => setOpen(false)}>
      <div className="field">
        <label htmlFor="commands">{t("staff.findPage")}</label>
        <input id="commands" type="search" value={query} onChange={e => setQuery(e.target.value)}
          onKeyDown={e => { if (e.key === "Enter") document.querySelector<HTMLAnchorElement>("#staff-links a")?.click(); }} />
      </div>
      <div id="staff-links" className="compact">{matches.length ? matches : <p role="status">{t("shop.noResults")}</p>}</div>
    </Sheet>
    {screen === "orders" && <Board />}
    {screen === "menu" && <Availability role={role} />}
    {screen === "settings" && role === "manager" && <SettingsPanel />}
    {screen === "today" && <Today />}
  </StaffShell>;
}
