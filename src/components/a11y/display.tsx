"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { createStore, useStore } from "zustand";
import { Check, CheckCircle2 } from "lucide-react";
import { Preferences, loadPreferences, preferenceKey, scales } from "@/stores/prefs";
import type { AppLocale } from "@/lib/i18n/routing";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";

function createDisplayStore() {
  return createStore(() => ({ prefs: Preferences.parse({}), storageError: false }));
}
const DisplayContext = createContext<ReturnType<typeof createDisplayStore> | null>(null);

export function DisplayProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createDisplayStore);
  useEffect(() => {
    const sync = () => {
      try {
        store.setState({ prefs: loadPreferences(localStorage), storageError: false });
      } catch {
        store.setState({ storageError: true });
      }
    };
    sync();
    const apply = ({ prefs }: { prefs: Preferences }) => {
      const root = document.documentElement;
      root.dataset.theme = prefs.theme;
      root.dataset.motion = prefs.reduceMotion ? "reduce" : "system";
      root.style.setProperty("--font-scale", String(scales[prefs.textStep]));
    };
    apply(store.getState());
    const unsubscribe = store.subscribe(apply);
    const onStorage = (e: StorageEvent) => {
      if (!e.key || e.key === preferenceKey) sync();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      unsubscribe();
      window.removeEventListener("storage", onStorage);
    };
  }, [store]);
  return <DisplayContext.Provider value={store}>{children}</DisplayContext.Provider>;
}

function useDisplay() {
  const store = useContext(DisplayContext);
  if (!store) throw new Error("Missing DisplayProvider");
  const { getState, setState } = store;
  const state = useStore(store);
  function change(patch: Partial<Preferences>) {
    const prefs = Preferences.parse({ ...getState().prefs, ...patch });
    try {
      localStorage.setItem(preferenceKey, JSON.stringify(prefs));
      setState({ prefs, storageError: false });
    } catch {
      setState({ prefs, storageError: true });
    }
  }
  return { ...state, change };
}

export function localePath(path: string, locale: AppLocale) {
  return path.replace(/^\/(en|ur)(?=\/|$)/, "/" + locale);
}

function useLanguage() {
  const locale = useLocale();
  const router = useRouter();
  return {
    locale,
    switchTo(next: AppLocale) {
      if (locale === next) return;
      const { pathname, search, hash } = window.location;
      router.replace(localePath(pathname, next) + search + hash, { scroll: false });
    },
  };
}

export function DisplayControls() {
  const { locale, switchTo } = useLanguage();
  const [open, setOpen] = useState(false);
  const t = useTranslations();
  const other = locale === "ur" ? "en" : "ur";
  return (
    <>
      <Button variant="plain" data-action="language" lang={other} onClick={() => switchTo(other)}>
        {other === "ur" ? t("display.urdu") : t("display.english")}
      </Button>
      <Button variant="plain" className="size-control" data-action="display" onClick={() => setOpen(true)}
        aria-haspopup="dialog">{t("common.textSize")}</Button>
      <Sheet title={t("display.title")} open={open} onClose={() => setOpen(false)}>
        <DisplaySettings done={() => setOpen(false)} />
      </Sheet>
    </>
  );
}

export function DisplaySettings({ done }: { done: () => void }) {
  const { locale, switchTo } = useLanguage();
  const { prefs, change, storageError } = useDisplay();
  const t = useTranslations();
  return (
    <>
      <fieldset>
        <legend>{t("common.language")}</legend>
        <div className="options">
          {(["en", "ur"] as const).map((lang) => (
            <Button key={lang} lang={lang} data-locale-change={locale !== lang ? "" : undefined} aria-pressed={locale === lang} variant="soft" onClick={() => switchTo(lang)}>
              {lang === "ur" ? t("display.urdu") : t("display.english")}
            </Button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{t("common.textSize")}</legend>
        <div className="options">
          {scales.map((scale, index) => (
            <Button key={scale} variant="soft" data-step={index} aria-pressed={prefs.textStep === index}
              onClick={() => change({ textStep: index })}><bdi dir="ltr">{Math.round(scale * 100)}%</bdi></Button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>{t("display.appearance")}</legend>
        <div className="options">
          {(["system", "light", "dark", "hc"] as const).map((theme) => (
            <Button key={theme} data-choice={theme} variant="outline" aria-pressed={prefs.theme === theme}
              onClick={() => change({ theme })}>{t("display." + theme)}</Button>
          ))}
        </div>
      </fieldset>
      <Button variant="outline" role="switch" aria-checked={prefs.reduceMotion}
        onClick={() => change({ reduceMotion: !prefs.reduceMotion })}>
        <span className="switch-box">{prefs.reduceMotion && <Check size={18} aria-hidden />}</span>
        {t("display.motion")}
      </Button>
      <p role="status" className="muted">{t(storageError ? "display.unsaved" : "display.auto")}</p>
      <Button cta onClick={done}><CheckCircle2 size={20} aria-hidden />{t("display.done")}</Button>
    </>
  );
}
