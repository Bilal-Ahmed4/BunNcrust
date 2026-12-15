# Bun N Crust HCI Project — Progress Tracker

**Current Phase:** `P1 — Conditionally Closed (approved at n=6 interviews / n=9 observations; tagged p1-complete locally; entering P2 Low-Fidelity while open P1 gaps stay tracked)`
**Last Updated:** 2026-12-16
**Repository:** `https://github.com/Bilal-Ahmed4/BunNcrust` (local commits only; not pushed without explicit user approval)

## Done in P1
- Replaced anonymised note summaries from the latest supplied session sheet and updated manifest selection (`INT-03=yes`, `INT-04=no`; `OBS-01/05/08=no`).
- Added `INT-06`, `INT-07`, `OBS-11`–`OBS-13` (`OBS-11` excluded; `OBS-12` and `OBS-13` included) and partial Galaxy A54 / Android 14 / Chrome / TalkBack findings in `baseline-device-checklist.md` (`BASE-04`).
- Rebuilt `docs/01-requirements/synthesis.md` strictly from included `raw/` records (`n=6` interviews `INT-01`–`03`, `05`–`07`; `n=9` observations `OBS-02`–`04`, `06`–`07`, `09`–`10`, `12`–`13`; plus `BASE-01`–`04`): `40` atomic observations (`AO-01`–`AO-40`), `7` affinity themes with counts & H-12/H-13 tags, supporting quotes/terms by code, Customer & Staff journey maps, `5` HMWs, Customer & Staff HTA with error-prone steps, and honest gaps.
- Regenerated downstream P1 deliverables from `synthesis.md` (`n=6/9`): `docs/01-requirements/requirements.md` (`FR-01`–`FR-14`, `NFR-01`–`NFR-09`, §4 scope review), `docs/01-requirements/personas.md` v2 (removing ungrounded draft traits), `docs/01-requirements/scenarios.md` (`SC-01`–`SC-04`), and `docs/hci-traceability.md` (`TR-001`–`TR-015`).
- Recorded conditional P1 approval (`n=6` interviews / `n=9` observations) and §3.1 scope sign-off (`F6` `"Your usual"` → **Should**; Dark Mode, TalkBack semantics, and `> 30`-char Block/Gate fields → **Must**), keeping `-1` observation shortfall and all evidence/housekeeping gaps explicit.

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
  - `docs/01-requirements/baseline-device-checklist.md` (real-device Android + TalkBack checklist, all `UNMEASURED`)
  - `evidence/manifest.csv`
- Prepared empty P1 skeleton templates (`raw/README.md`, `synthesis.md`, `requirements.md`, `personas.md`, `scenarios.md`).
- Completed automated browser baseline audit of `https://bunncrust.com` (`2026-12-14`–`2026-12-15`, `390 × 844` @ 3× DPR) in gitignored `private-evidence/baseline-audit/`.
- Created & updated governance docs (`assumptions.md`, `ai-usage-log.md`, `hci-traceability.md`, `ADR-0001`, `integration-readiness.md`) and built strict TypeScript non-UX groundwork + CI.

## Next
1. **P2 — Low-Fidelity Prototype (`§17.1`):** Create `docs/02-lowfi/screen-inventory.md`, `flows.md` (Mermaid), greyscale annotated wireframes with real EN + ≥ 3 Urdu RTL screens, 3 risky-decision alternatives (IA, customisation, review), A5 templates, and P2 feedback kit (`FB-LF-xx`).
2. **Carried P1 Housekeeping / Remediation:** Add `≥ 1` eligible H-13 observation (to close the `9` vs `≥ 10` gap), log exclusion reasons in the private log for `INT-04`/`OBS-01`/`05`/`08`/`11`, replace `PRIVATE FOLDER PATH NOT PROVIDED` in `evidence/manifest.csv`, finish unreported `baseline-device-checklist.md` fields, confirm owner menu/hours/fees/zones/gates (`⟦CONFIRM WITH MANAGER⟧`), and obtain native Urdu review.

## Blockers & Human Asks
- **P1 Observation Floor (Carried Open After Conditional P1 Close):** Current included sample is `6` interviews / `9` observations (`-1` short of `≥ 10`). Earlier sessions describe H-12/NUST, while newer interviews and observations include H-13.
- **Owner-confirmed operational details & Manifest Paths:** Full owner menu/prices/photos, manager operational details (`⟦CONFIRM WITH MANAGER⟧`), and real restricted-folder paths in `evidence/manifest.csv`.
- **Hours confirmation:** User-provided Google hours (2 p.m.–2 a.m.) differ from the H-13 Foodpanda schedule currently displayed (3 p.m.–midnight, then midnight–2:30 a.m.); confirm restaurant and delivery hours with the manager before publishing them.
- **Real-Device Baseline:** Partial Samsung Galaxy A54/Android 14/TalkBack findings are recorded; complete zoom, cart-control, version, and evidence-reference fields without submitting an order.
- **Urdu Review & Hi-Fi Tool:** Native Urdu speaker review of `src/data/messages/ur.json` + Day-1 pack + Urdu quotes; instructor confirmation on Figma vs coded hi-fi.

## Key Decisions
- **ADR-0001:** Next.js App Router + strict TS (`noUncheckedIndexedAccess`, zero `any`) + Zod + `next-intl` EN/UR RTL + `MockProvider` / `VendorProvider` seam + integer PKR.

## Dependency Versions (installed)
- `next`: `15.5.29` · `react` / `react-dom`: `19.3.1` · `next-intl`: `4.17.3` · `zod`: `3.25.76` · `zustand`: `5.1.0` · `lucide-react`: `0.511.0`
- `typescript`: `5.9.3` · `tailwindcss`: `4.3.5` · `vitest`: `3.2.7` · `eslint`: `9.39.5` · `tsx`: `4.23.16`
