import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import { GET as menu } from "@/app/api/menu/route";
import { GET as store } from "@/app/api/store/route";
import { GET as health } from "@/app/api/health/route";
import { MENU_SEED } from "@/data/menu.seed";
import en from "@/data/messages/en.json";
import ur from "@/data/messages/ur.json";
import { orderingApi } from "@/lib/api/client";
import { computeItemUnitPrice } from "@/lib/pricing";
import { apiErrorBody } from "@/lib/server/errors";
import { ApiErrorCode } from "@/types/api";
import { MenuCatalog, MenuItem, OptionGroup, Rupees } from "@/types/menu";
import { EtaRange } from "@/types/order";
import { Store } from "@/types/store";
import { StatusUpdate } from "@/types/staff";
import { CartDraft } from "@/stores/cart";
import { Preferences } from "@/stores/prefs";
import { TestEvent } from "@/types/test-session";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("catalog invariants", () => {
  const item = MenuItem.parse(MENU_SEED.items[0]);
  const group = OptionGroup.parse({
    id: "g", label: { en: "Fixture" }, kind: "multiple", required: true, max: 2,
    choices: [
      { id: "a", label: { en: "A" }, priceDelta: 20, isDefault: true },
      { id: "b", label: { en: "B" }, priceDelta: 30 },
    ],
  });

  it("rejects missing categories, empty groups and duplicate or cyclic identifiers", () => {
    const { categories, items } = MENU_SEED;
    for (const catalog of [
      { categories, items: [...items, item] },
      { categories, items: [item] },
      { categories: categories.slice(1), items },
      { categories: categories.map((c) => ({ ...c, parentId: c.id })), items },
      { categories, items: [{ ...item, optionGroups: [group, group] }, ...items.slice(1)] },
    ]) expect(MenuCatalog.safeParse(catalog).success).toBe(false);
  });

  it("checks both languages, provenance, local image sources and safe whole PKR", () => {
    for (const patch of [
      { name: { en: " " } },
      { description: { en: "Fixture", ur: item.name.ur } },
      { source: { note: "Fixture", verifiedOn: "yesterday" } },
      { image: { src: "//example.invalid/photo", width: 10, height: 10, alt: item.name } },
      { priceTBC: true, basePrice: 0, available: true },
    ]) expect(MenuItem.safeParse({ ...item, ...patch }).success).toBe(false);
    for (const price of [0.1, -1, 2 ** 53]) expect(Rupees.safeParse(price).success).toBe(false);
  });

  it("validates defaults and prevents duplicate charges and invalid selections", () => {
    const testItem = { ...item, optionGroups: [group] };
    expect(computeItemUnitPrice(testItem, { g: ["a"] })).toEqual({ ok: true, unitPrice: item.basePrice });
    expect(computeItemUnitPrice(testItem, { g: ["b"] })).toEqual({ ok: true, unitPrice: item.basePrice + 10 });
    for (const ids of [[], ["a", "a"], ["x"]]) {
      expect(computeItemUnitPrice(testItem, { g: ids }).ok).toBe(false);
    }
    expect(OptionGroup.safeParse({ ...group, min: 3 }).success).toBe(false);
    expect(OptionGroup.safeParse({ ...group, choices: [...group.choices, ...group.choices] }).success).toBe(false);
    expect(OptionGroup.safeParse({
      ...group, kind: "single", max: 1, choices: group.choices.slice(1),
    }).success).toBe(false);
  });
});

describe("API boundaries", () => {
  it("serves a revalidatable catalog and uncached demo operations", async () => {
    const request = new NextRequest("http://localhost/api/menu");
    const first = await menu(request);
    expect(MenuCatalog.parse(await first.json())).toEqual(MENU_SEED);
    expect(first.headers.get("cache-control")).toContain("stale-while-revalidate");
    request.headers.set("if-none-match", first.headers.get("etag") ?? "");
    expect((await menu(request)).status).toBe(304);
    const result = await store(new NextRequest("http://localhost/api/store"));
    expect(result.headers.get("cache-control")).toBe("no-store");
    expect(Store.parse(await result.json()).confirmationNote).toContain("CONFIRM WITH MANAGER");
    expect(await (await health()).json()).toMatchObject({ repository: "memory", provider: "mock" });
  });

  it("fails closed when hosted without Redis or when the selected store cannot be verified", async () => {
    vi.stubEnv("VERCEL", "1");
    vi.stubEnv("NEXT_PUBLIC_DEMO_MODE", "true");
    expect((await health()).status).toBe(503);
    vi.stubEnv("REPOSITORY", "redis");
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    expect((await health()).status).toBe(503);
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "https://example.invalid");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "synthetic");
    vi.stubEnv("DEMO_NAMESPACE", "unit");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(Response.json({result:null}))
      .mockResolvedValueOnce(Response.json({result:"bad snapshot"})));
    expect((await health()).status).toBe(503);
    const response = await store(new NextRequest("https://example.invalid/api/store"));
    expect(response.status).toBe(503);
    expect(await response.json()).toEqual(apiErrorBody("INTERNAL"));
  });

  it("validates API responses at the client boundary and exposes recoverable errors", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(Response.json({ items: [] }))
      .mockResolvedValueOnce(Response.json(apiErrorBody("STORE_CLOSED"), { status: 409 }));
    vi.stubGlobal("fetch", fetchMock);
    await expect(orderingApi.menu()).rejects.toMatchObject({ name: "ZodError" });
    await expect(orderingApi.store()).rejects.toMatchObject({ status: 409, error: { code: "STORE_CLOSED" } });
  });

  it("has a message in each locale for every error, including unconfirmed prices", () => {
    for (const code of [...ApiErrorCode.options, "PRICE_TBC"]) {
      for (const messages of [en, ur]) expect(messages.error).toHaveProperty(code);
    }
  });

  it("rejects invalid time ranges, reasonless staff cancellations and free-text telemetry", () => {
    expect(EtaRange.safeParse({ min: 10, max: 5 }).success).toBe(false);
    expect(StatusUpdate.safeParse({ status: "cancelled", reason: " " }).success).toBe(false);
    const event = {
      id: crypto.randomUUID(), sessionId: crypto.randomUUID(), participantCode: "P00",
      taskId: "T1", type: "tap", at: new Date().toISOString(),
    };
    expect(TestEvent.safeParse(event).success).toBe(true);
    expect(TestEvent.safeParse({ ...event, meta: { address: "Private text" } }).success).toBe(false);
  });
});

describe("locale-independent draft contracts", () => {
  it("supports menu entry without choosing a mode and keeps contact out of the cart", () => {
    expect(CartDraft.parse({})).toEqual({ lines: [] });
    expect(CartDraft.safeParse({ contact: { name: "Private" } }).success).toBe(false);
    const draft = { selectedItemId: "malai-boti-pizza", mode: "takeaway", lines: [] };
    expect(CartDraft.parse(JSON.parse(JSON.stringify(draft)))).toEqual(draft);
    expect(Preferences.parse({ locale: "ur", textStep: 3 }).theme).toBe("system");
    expect(Preferences.safeParse({ textStep: 4 }).success).toBe(false);
  });
});
