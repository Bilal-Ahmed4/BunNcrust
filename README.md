# Bun N Crust — HCI Semester Project (`bunncrust-order`)

Bilingual (**English + Urdu RTL**), accessible (WCAG 2.2 AA target), mobile-first web ordering system and staff console for **Bun N Crust (H-13, Islamabad)**, built following a user-centred design process.

> **Current Phase:** `P0 — Setup` (Governance, Day-1 research pack, strict TypeScript/Zod groundwork, mock provider seam, design tokens, and CI checks). User-facing UI is built in **P4** from approved **P2–P3** prototypes.

## Key Architectural Notes

- **Mock-first & Integration Seam:** The app runs on `MockProvider` (`MemoryRepository` in local dev/CI; `RedisRepository` planned for P4 cross-device sessions). We never call the restaurant's third-party vendor endpoints or hotlink its images. See [integration-readiness.md](docs/04-implementation/integration-readiness.md).
- **Serverless Caveat:** `MemoryRepository` does not persist across serverless invocations. Any cross-device demo or usability session must run with `REPOSITORY=redis` (Upstash Redis).
- **Demo Mode Banner:** `NEXT_PUBLIC_DEMO_MODE=true` is required for all academic/customer sessions so participants know orders are not sent to the kitchen.
- **Privacy:** Never commit `.env*` secrets, the manager's phone number, consent forms, photos, or recordings. Only anonymised metadata goes into `evidence/manifest.csv`.

## Quickstart

```bash
cp .env.example .env.local
npm install
npm run check:all
npm run dev
```

## Quality & Verification Commands

| Command | Purpose |
|---|---|
| `npm run typecheck` | Strict TypeScript (`noUncheckedIndexedAccess`, zero `any`) |
| `npm run lint` | ESLint (`no-explicit-any: error`) |
| `npm run test` | Vitest unit & route-handler contract tests |
| `npm run validate-menu` | Validates `src/data/menu.seed.ts` (Appendix A.3 rules) |
| `npm run check-i18n` | Verifies EN/UR key parity and Urdu review tracking |
| `npm run check-contrast` | Measures WCAG contrast ratios across Light, Dark, and High Contrast tokens |
| `npm run build` | Next.js production build check |
