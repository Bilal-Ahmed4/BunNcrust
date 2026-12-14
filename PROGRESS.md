# Bun N Crust HCI Project — Progress Tracker

**Current Phase:** `P0 — Setup` (Awaiting P0 Gate approval)  
**Last Updated:** 2026-12-14  
**Repository:** `https://github.com/Bilal-Ahmed4/BunNcrust` (local commits only; not pushed without explicit user approval)

## Done in P0
- Converted source `.docx` files into `docs/source/HCI_Project_Proposal.md` and `docs/source/HCI_Project_Proposal_Requirements.md` (originals preserved; manager phone redacted).
- Created Day-1 human research pack (EN + UR, zero fabricated data):
  - `docs/01-requirements/day1-pack/recruitment-message.md`
  - `docs/01-requirements/day1-pack/screener.md`
  - `docs/01-requirements/day1-pack/consent-customer.md`
  - `docs/01-requirements/day1-pack/consent-client.md`
  - `docs/01-requirements/interview-guide.md`
  - `docs/01-requirements/observation-sheet.md`
  - `docs/01-requirements/baseline-audit.md`
  - `evidence/manifest.csv`
- Created governance & architecture docs: `docs/assumptions.md`, `docs/ai-usage-log.md`, `docs/hci-traceability.md`, `docs/decisions/ADR-0001-architecture-and-stack.md`, `docs/04-implementation/integration-readiness.md`.
- Built strict TypeScript non-UX groundwork: Zod schemas (`src/types/*`), shared integer-PKR pricing (`src/lib/pricing.ts`), order state machine (`src/lib/order-state.ts`), `MemoryRepository` / `MockProvider` + `VendorProvider` interface (`src/lib/server/repo.ts`), latency/chaos helper, Route Handlers (`/api/health`, `/api/menu`, `/api/store`, `/api/orders`, `/api/orders/[id]`, `/api/orders/[id]/cancel`), `next-intl` EN/UR RTL scaffold, CSS tokens (`src/styles/tokens.css`), quality scripts (`validate-menu`, `check-i18n`, `check-contrast`), Vitest unit tests, and GitHub Actions CI.

## Next
1. Human approval of **P0 Gate Report**.
2. Humans execute Day-1 pack: client consent, customer recruiting (6–8 recruits for >= 5 interviews), >= 10 observations, baseline audit recordings/Lighthouse/axe on `bunncrust.com`, and native Urdu review of starter copy & instruments.
3. Enter **P1 (Requirements)** once real evidence starts arriving in the shared folder & `evidence/manifest.csv`.

## Blockers & Human Asks
- **Recruiting & Permissions (Critical Path):** Written owner permission (`consent-client.md`), full owner menu/prices/photos, manager operational details (`⟦CONFIRM WITH MANAGER⟧` hours, delivery zones, fees, minimums), and shared private evidence folder outside Git.
- **Baseline Recordings:** Screen recordings + mobile Lighthouse + axe on `bunncrust.com` (`docs/01-requirements/baseline-audit.md`).
- **Urdu Review:** Native Urdu speaker review of Day-1 pack and `src/data/messages/ur.json`.
- **Hi-Fi Tool Confirmation:** Confirm with course instructor whether Figma-only is required (currently treated as "yes, Figma required").

## Key Decisions
- **ADR-0001:** Next.js App Router + strict TS (`noUncheckedIndexedAccess`, zero `any`) + Zod + `next-intl` EN/UR RTL + `MockProvider` / `VendorProvider` seam + integer PKR.

## Dependency Versions (installed)
- `next`: `15.5.29` · `react` / `react-dom`: `19.3.1` · `next-intl`: `4.17.3` · `zod`: `3.25.76` · `zustand`: `5.1.0` · `lucide-react`: `0.511.0`
- `typescript`: `5.9.3` · `tailwindcss`: `4.3.5` · `vitest`: `3.2.7` · `eslint`: `9.39.5` · `tsx`: `4.23.16`
