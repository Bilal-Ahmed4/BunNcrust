"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AlertCircle, WifiOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OrderingError } from "@/lib/api/client";

export function useFailure() {
  const locale = useLocale();
  return useCallback((error: unknown) => {
    if (error instanceof OrderingError) {
      if (error.status === 401) window.location.replace("/" + locale + "/staff/login");
      if (error.status === 409) return "staff.stale";
      if (error.status === 400) return "staff.invalid";
      return error.error.message;
    }
    return navigator.onLine ? "staff.failure" : "states.offline";
  }, [locale]);
}

// Keep the last successful view during polling and discard older in-flight reads.
export function useFeed<T>(load: () => Promise<T>, interval = 4000) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState("");
  const version = useRef(0);
  const active = useRef(load);
  const reading = useRef(false);
  const describe = useFailure();
  const refresh = useCallback(async () => {
    if (active.current !== load) return;
    const id = ++version.current;
    reading.current = true;
    try {
      if (!navigator.onLine) throw Error();
      const next = await load();
      if (id === version.current) { setData(next); setError(""); }
    } catch (e) {
      if (id === version.current) setError(describe(e));
    } finally { if (id === version.current) reading.current = false; }
  }, [load, describe]);
  const invalidate = useCallback(() => { version.current++; }, []);
  useEffect(() => {
    active.current = load;
    setData(undefined);
    void refresh();
    const poll = () => { if (!document.hidden && (!reading.current || !navigator.onLine)) void refresh(); };
    const timer = interval ? window.setInterval(poll, interval) : undefined;
    window.addEventListener("online", poll);
    window.addEventListener("offline", poll);
    document.addEventListener("visibilitychange", poll);
    return () => {
      invalidate();
      window.clearInterval(timer);
      window.removeEventListener("online", poll);
      window.removeEventListener("offline", poll);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [refresh, interval, invalidate, load]);
  return { data, error, refresh };
}

export function Failure({ error, retry }: { error: string; retry?: () => void }) {
  const t = useTranslations();
  if (!error) return null;
  const Icon = error === "states.offline" ? WifiOff : AlertCircle;
  return <div className="notice warning">
    <p className="notice-text" role="alert"><Icon size={22} aria-hidden />{t(error)}</p>
    {retry && <Button variant="outline" onClick={retry}>{t("common.retry")}</Button>}
  </div>;
}
