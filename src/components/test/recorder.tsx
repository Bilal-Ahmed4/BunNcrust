"use client";

import { uuid } from "@/lib/uuid";
import { useEffect } from "react";
import { useLocale } from "next-intl";
import { clearPair, pairing } from "@/lib/analytics/link";
import type { Signal } from "@/types/test-session";
import type { z } from "zod";

export function Recorder() {
  const locale = useLocale();
  useEffect(() => {
    const pair = pairing();
    if (!pair || location.pathname.endsWith("/test")) return;
    let closed = false;
    function post(type?: z.infer<typeof Signal>) {
      if (closed || !pair || !navigator.onLine) return;
      const event = type && { type, id: uuid() };
      void fetch("/api/test/events", {
        method: "POST", keepalive: true, credentials: "omit",
        headers: { "Content-Type": "application/json", "x-study": pair.token },
        body: JSON.stringify({ code: pair.code, locale, event }),
      }).then(r => {
        if (!closed && (r.status === 401 || r.status === 403)) {
          closed = true;
          if (pairing()?.token === pair.token) clearPair();
        }
      }).catch(() => { /* Live counts are best effort. Never queue events for a later task. */ });
    }
    function click(e: MouseEvent) {
      if (!e.isTrusted || !(e.target instanceof Element)) return;
      const target = e.target.closest("button,a,input,select,textarea,summary");
      if (!target || target.matches(":disabled")) return;
      post("tap");
      if (target.matches('[data-action="undo"]')) post("undo_triggered");
      if (target.closest(".back")) post("back");
      if (target.matches('[data-action="language"],[data-locale-change]')) post("locale_switched");
    }
    const back = () => post("back");
    const invalid = () => post("error_shown");
    const observer = new MutationObserver(records => {
      const newlyInvalid = new Set(records.map(r => r.target));
      for (const node of newlyInvalid) {
        if (node instanceof Element && node.matches('[aria-invalid="true"]')) invalid();
      }
    });
    observer.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["aria-invalid"] });
    document.addEventListener("invalid", invalid, true);
    document.addEventListener("click", click, true);
    window.addEventListener("popstate", back);
    post();
    const timer = window.setInterval(() => { if (!document.hidden) post(); }, 2500);
    return () => {
      closed = true;
      observer.disconnect();
      window.clearInterval(timer);
      window.removeEventListener("popstate", back);
      document.removeEventListener("click", click, true);
      document.removeEventListener("invalid", invalid, true);
    };
  }, [locale]);
  return null;
}
