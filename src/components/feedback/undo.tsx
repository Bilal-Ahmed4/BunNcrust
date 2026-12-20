"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export const UNDO_MS = 10_000;

// Mount with a distinct key per removal. Give keyboard and pointer users
// a fresh interval after leaving the notification.
export function UndoToast({ message, undo, expire }: {
  message: string;
  undo: () => void;
  expire: () => void;
}) {
  const t = useTranslations("common");
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [hidden, setHidden] = useState(false);
  const onExpire = useRef(expire);
  useEffect(() => { onExpire.current = expire; }, [expire]);
  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  useEffect(() => {
    if (hover || focus || hidden) return;
    const timer = window.setTimeout(() => onExpire.current(), UNDO_MS);
    return () => window.clearTimeout(timer);
  }, [hover, focus, hidden]);

  return (
    <div className="toast spread" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}>
      <span role="status">{message}</span>
      <Button variant="outline" data-action="undo" onClick={undo}>
        <Undo2 aria-hidden size={18} className="directional" />{t("undo")}
      </Button>
    </div>
  );
}
