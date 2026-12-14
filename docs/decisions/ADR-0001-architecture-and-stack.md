# ADR-0001: Core Architecture, Stack, Bilingual RTL, and Mock-First Seam

- **Status:** Accepted (P0, 2026-12-14)
- **Context:** We need a mobile-first, bilingual (English + Urdu RTL), accessible (WCAG 2.2 AA target) ordering web app + staff console for Bun N Crust (H-13, Islamabad), while the existing site runs on a third-party platform (ePOSmatic) without integration permission.
- **Options Considered:**
  1. Static SPA without server validation or i18n routing.
  2. Full Next.js App Router with strict TypeScript + Zod schemas, `next-intl` `[locale]` routing (`en` / `ur` with `dir` on `<html>`), Tailwind CSS logical properties on CSS tokens, and an `OrderingProvider` / `Repository` abstraction (`MemoryRepository` default, `RedisRepository` optional for cross-device sessions, `VendorProvider` seam doc only).
- **Decision:** Choose Option 2:
  - **Strict TypeScript + Zod:** `strict: true`, `noUncheckedIndexedAccess: true`, ESLint `no-explicit-any: error`, all boundary types inferred from Zod, money stored as non-negative integer PKR.
  - **Shared pure domain logic:** `lib/pricing.ts` and `lib/order-state.ts` drive both client UI and server Route Handlers.
  - **i18n & RTL from day one:** `next-intl` with `en` and `ur` locales, `dir="rtl"` for `ur`, Western digits (`0–9`), logical CSS utilities only.
  - **Mock-first seam:** `MockProvider` backed by `MemoryRepository` (and optional Upstash `RedisRepository` in P4 for multi-device testing); `VendorProvider` documented only in `docs/04-implementation/integration-readiness.md` — never call private vendor APIs or hotlink images.
- **Consequences:** Enables automated P0 unit/contract/contrast/i18n checks in CI before P4 UI build, preserves a clean future vendor integration path, and documents the serverless `MemoryRepository` limitation upfront.
