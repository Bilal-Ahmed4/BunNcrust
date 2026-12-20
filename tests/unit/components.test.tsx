import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { describe, expect, it, vi } from "vitest";
import { Gallery } from "@/app/[locale]/dev/components/gallery";
import { DisplayProvider, DisplaySettings, localePath } from "@/components/a11y/display";
import { StaffShell } from "@/components/layout/shells";
import { StateMessage, Skeleton } from "@/components/feedback/states";
import { UndoToast, UNDO_MS } from "@/components/feedback/undo";
import { Stepper } from "@/components/cart/stepper";
import { Button } from "@/components/ui/button";
import { MENU_SEED } from "@/data/menu.seed";
import en from "@/data/messages/en.json";
import ur from "@/data/messages/ur.json";
import { loadPreferences, scales } from "@/stores/prefs";

vi.mock("next/navigation", () => ({ useRouter: () => ({ replace: vi.fn() }) }));

for (const [locale, messages] of [["en", en], ["ur", ur]] as const) {
  describe(locale + " server-rendered components", () => {
    function render(element: ReactNode) {
      return renderToStaticMarkup(
        <NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Karachi"
          onError={(error) => { throw error; }}>
          <DisplayProvider>{element}</DisplayProvider>
        </NextIntlClientProvider>
      );
    }

    it("renders a labelled item, stepper, demo notice and cart action", () => {
      const item = MENU_SEED.items[0]!;
      const html = render(<Gallery item={item} />);
      expect(html).toContain(messages.app.demoBanner);
      expect(html).toContain(messages.common.textSize);
      expect(html).toContain(messages.common.viewCart);
      expect(html).toContain(item.name[locale]);
      expect(html).toContain('dir="ltr">Rs 1,350');
      expect(html).toContain('data-cta="true"');
      expect(html).toContain(messages.quantity.remove.replace("{name}", item.name[locale]!));
      expect(html).not.toContain('href="tel:undefined');
    });

    it("renders both language names, all text scales, themes and motion controls", () => {
      const html = render(<DisplaySettings done={vi.fn()} />);
      for (const scale of ["100%", "115%", "130%", "150%"]) expect(html).toContain(scale);
      for (const label of ["english", "urdu", "light", "dark", "hc", "system", "motion"] as const) {
        expect(html).toContain(messages.display[label]);
      }
      expect(html).toContain('role="switch"');
      expect(html).toContain('aria-checked="false"');
    });

    it("exposes pending, retry, skeleton and Undo semantics", () => {
      const html = render(
        <StaffShell>
          <Skeleton />
          <StateMessage state="error" retry={vi.fn()} />
          <StateMessage state="pendingPrice" />
          <StateMessage state="soldOut" />
          <Button pending>{messages.states.loading}</Button>
          <UndoToast message={messages.common.removed} undo={vi.fn()} expire={vi.fn()} />
        </StaffShell>
      );
      expect(html).toContain(messages.shell.staff);
      expect(html).toContain(messages.common.retry);
      expect(html).toContain(messages.common.priceTbc);
      expect(html).toContain(messages.common.soldOut);
      expect(html).toContain(messages.common.undo);
      expect(html).toContain('aria-busy="true"');
      expect(html).toContain('role="alert"');
      expect(html).toContain('role="status"');
      expect(UNDO_MS).toBeGreaterThanOrEqual(8000);
    });

    it("marks the upper quantity bound and names the affected item", () => {
      const name = MENU_SEED.items[0]!.name[locale]!;
      const html = render(<Stepper quantity={20} name={name} onChange={vi.fn()} />);
      expect(html).toMatch(/data-action="increase"[^>]+disabled/);
      expect(html).toContain(messages.quantity.less.replace("{name}", name));
    });
  });
}

it("validates saved preferences, handles a missing record and rejects invalid data", () => {
  expect(loadPreferences({ getItem: () => null }).theme).toBe("system");
  for (const theme of ["system", "light", "dark", "hc"]) {
    const saved = { theme, textStep: 3, reduceMotion: true };
    expect(loadPreferences({ getItem: () => JSON.stringify(saved) })).toEqual(saved);
  }
  expect(scales).toEqual([1, 1.15, 1.3, 1.5]);
  expect(() => loadPreferences({ getItem: () => '{"theme":"invalid"}' })).toThrow();
  expect(() => loadPreferences({ getItem: () => "{" })).toThrow();
});

it("keeps the selected item route and review step when switching languages", () => {
  expect(localePath("/en/item/malai-boti-pizza", "ur")).toBe("/ur/item/malai-boti-pizza");
  expect(localePath("/ur/checkout/review", "en")).toBe("/en/checkout/review");
  expect(localePath("/en", "ur")).toBe("/ur");
});
