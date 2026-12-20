import { renderToStaticMarkup } from "react-dom/server";
import { type ReactNode } from "react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DisplayProvider } from "@/components/a11y/display";
import { Login } from "@/components/staff/login";
import { PickupEstimate } from "@/components/staff/board";
import { Console, type Screen } from "@/components/staff/console";
import { staffPage } from "@/components/staff/access";
import { MENU_SEED } from "@/data/menu.seed";
import { STORE_SEED } from "@/data/store.seed";
import { MemoryRepository, MockProvider } from "@/lib/server/repo";
import en from "@/data/messages/en.json";
import ur from "@/data/messages/ur.json";
import { address, delivery, takeaway } from "../fixtures/checkout";

const feed = vi.hoisted(() => ({ data: undefined as unknown }));
vi.mock("@/components/staff/shared", async importOriginal => ({
  ...await importOriginal<typeof import("@/components/staff/shared")>(),
  useFeed: () => ({ data: feed.data, error: "", refresh: vi.fn() }),
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: vi.fn() }),
  redirect: (path: string) => { throw Error("Redirect " + path); },
}));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => undefined }) }));
vi.mock("next-intl/server", () => ({ setRequestLocale: vi.fn() }));

afterEach(() => { feed.data = undefined; });

for (const [locale, messages] of [["en", en], ["ur", ur]] as const) {
  describe(locale + " staff server markup", () => {
    function render(element: ReactNode) {
      return renderToStaticMarkup(<NextIntlClientProvider locale={locale} messages={messages} timeZone="Asia/Karachi"
        onError={e => { throw e; }}>
        <DisplayProvider>{element}</DisplayProvider>
      </NextIntlClientProvider>);
    }
    function page(screen: Screen) {
      return render(<Console role="manager" screen={screen} />);
    }
    it("gates direct navigation and renders accessible PIN entry", async () => {
      const html = render(<Login />);
      expect(html).toContain('type="password"');
      expect(html).toContain('inputMode="numeric"');
      expect(html).toContain(messages.staff.pin);
      expect(html).toContain(messages.staff.delete);
      expect(html).toContain(messages.staff.clear);
      expect(html).not.toContain("data-ticket");
      for (const screen of ["orders", "today", "menu", "settings"] as const) {
        await expect(staffPage({ params: Promise.resolve({ locale }) }, screen)).rejects.toThrow("/" + locale + "/staff/login");
      }
    });
    it("provides board states and three labelled lanes", () => {
      expect(page("orders")).toContain('class="skeleton"');
      feed.data = [];
      const html = page("orders");
      expect(html).toContain(messages.gallery.none);
      expect(html.match(/data-lane=/g)).toHaveLength(3);
      expect(html).toContain('aria-keyshortcuts="Control+k Meta+k"');
    });
    it("renders whole notes, prices and correct actions for both types of ticket", async () => {
      const provider = new MockProvider(new MemoryRepository());
      const a = await provider.createOrder(delivery, crypto.randomUUID());
      const b = await provider.createOrder(takeaway, crypto.randomUUID());
      if (!a.ok || !b.ok) throw Error("Missing fixture");
      feed.data = [a.data, { ...b.data, status: "preparing" }];
      const html = page("orders");
      for (const value of [address.block, address.line1, address.landmark, address.gateNote,
        delivery.orderNote!, delivery.lines[0]!.note!, "Rs 2,800", "Rs 2,700", messages.staff.advance.confirmed,
        messages.staff.advance.ready]) expect(html).toContain(value);
      expect(html).not.toContain(delivery.contact.phone);
      expect(html.split(address.gateNote)).toHaveLength(2);
    });
    it("separates locked prices from stock and manager-only configuration", () => {
      feed.data = { items: MENU_SEED.items, store: STORE_SEED, version: "test" };
      const html = page("menu");
      expect(html.match(/data-stock=/g)).toHaveLength(MENU_SEED.items.length);
      expect(html).not.toContain("Rs 0");
      expect(html).toContain(messages.staff.price);
      expect(html.match(/<button[^>]*data-stock="[^"]+"[^>]*disabled/g)).toHaveLength(MENU_SEED.items.filter(item => item.priceTBC).length);
      const counter = render(<Console role="counter" screen="menu" />);
      expect(counter).not.toContain("/staff/settings");
      expect(counter).not.toContain(messages.staff.price);
      expect(page("settings")).toContain('name="h-13-minOrder"');
    });
    it("offers the manager's pickup range only after the settings load", () => {
      const form = <PickupEstimate><button>{messages.staff.withTime}</button></PickupEstimate>;
      expect(render(form)).not.toContain(messages.staff.withTime);
      feed.data = { store: { ...STORE_SEED, defaultEtaTakeaway: { min: 16, max: 24 } } };
      const html = render(form);
      expect(html).toContain('value="16"');
      expect(html).toContain('value="24"');
      expect(html).toContain(messages.staff.withTime);
    });
    it("exposes a table with text labels and zero-order state", () => {
      feed.data = { range: "today", days: [{ date: "2026-12-19", count: 0, completed: 0, cancelled: 0, value: 0 }] };
      const html = page("today");
      expect(html).toContain(messages.gallery.none);
      expect(html).toContain("<table>");
      expect(html).toContain('scope="row"');
      expect(html).toContain(messages.staff.value);
    });
  });
}
