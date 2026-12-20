"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Phone } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { DisplayControls } from "@/components/a11y/display";

const phone = z.string().regex(/^\+?\d{7,15}$/).safeParse(process.env.NEXT_PUBLIC_RESTAURANT_PHONE);

function CallAction() {
  const t = useTranslations();
  const [open, setOpen] = useState(false);
  const content = <><Phone aria-hidden size={17} />{t("shell.call")}</>;
  return phone.success ? (
    <a className="control plain" data-critical="" href={`tel:${phone.data}`}>{content}</a>
  ) : (
    <>
      <Button variant="plain" onClick={() => setOpen(true)} aria-haspopup="dialog">{content}</Button>
      <Sheet title={t("common.callUs")} open={open} onClose={() => setOpen(false)}>
        <p>{t("shell.noPhone")}</p>
        <Button cta onClick={() => setOpen(false)}>{t("display.close")}</Button>
      </Sheet>
    </>
  );
}

type ShellProps = { children: ReactNode; tools?: ReactNode; navigation?: ReactNode; back?: ReactNode; footer?: ReactNode };

function Shell({ children, navigation, footer, staff, back, tools }: ShellProps & { staff?: boolean }) {
  const t = useTranslations();
  return (
    <div className={staff ? "frame staff" : "frame customer"}>
      <a className="skip control primary" href="#main">{t("shell.skip")}</a>
      {process.env.NEXT_PUBLIC_DEMO_MODE !== "false" && (
        <aside role="note" className="demo">{t("app.demoBanner")}</aside>
      )}
      <header className="masthead">
        {back || <div className="brand">
          <Image className="brand-logo" src="/menu/brand-logo.webp" alt="" width={48} height={48} unoptimized />
          <strong>{t("app.name")}</strong>
          <span className="muted">{t(staff ? "shell.staff" : "shell.branch")}</span>
        </div>}
        {tools}
        <div className="controls">
          {!staff && <CallAction />}
          <DisplayControls />
        </div>
      </header>
      {navigation}
      <main id="main" tabIndex={-1} className="content stack" onFocusCapture={event => {
        const target = event.target;
        if (!target.matches(":focus-visible") || target === event.currentTarget || target.closest("dialog,.dock")) return;
        const dock = event.currentTarget.parentElement?.querySelector(".dock");
        if (!dock || getComputedStyle(dock).position !== "sticky") return;
        const overlap = target.getBoundingClientRect().bottom + 8 - dock.getBoundingClientRect().top;
        if (overlap > 0) window.scrollBy({ top: Math.ceil(overlap), behavior: "instant" });
      }}>{children}</main>
      {footer && <footer className="dock">{footer}</footer>}
    </div>
  );
}

export function CustomerShell(props: ShellProps) {
  return <Shell {...props} />;
}

export function StaffShell(props: ShellProps) {
  return <Shell {...props} staff />;
}
