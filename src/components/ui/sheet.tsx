"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import { Button } from "./button";

export function Sheet({ title, open, onClose, children }: {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useId();
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const previous = document.activeElement;
    dialog.showModal();
    dialog.scrollTop = 0;
    dialog.querySelector("h2")?.focus();
    return () => {
      dialog.close();
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus();
    };
  }, [open]);
  const t = useTranslations("display");
  return (
    <dialog ref={ref} aria-labelledby={heading} className="sheet"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (event.clientY < rect.top || event.clientY > rect.bottom ||
            event.clientX < rect.left || event.clientX > rect.right) onClose();
      }}>
      <div className="sheet-inner stack">
        <div className="spread">
          <h2 id={heading} tabIndex={-1} className="title">{title}</h2>
          <Button variant="plain" aria-label={t("close")} onClick={onClose}><X aria-hidden /></Button>
        </div>
        {open && children}
      </div>
    </dialog>
  );
}
