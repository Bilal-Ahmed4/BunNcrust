# Bun N Crust HCI Project — Progress Tracker

**Current Phase:** `P2 — Low-Fidelity Kit Drafted (awaiting customer & manager feedback sessions + IA/Urdu decisions before P3 Hi-Fi)`
**Last Updated:** 2026-12-16
**Repository:** `https://github.com/Bilal-Ahmed4/BunNcrust` (local commits up to `p1-complete`; unpushed)

## Done in P2 (Awaiting Feedback Sessions)
- Built `docs/02-lowfi/` kit using verified `menu.seed.ts`, `store.seed.ts`, and `en.json`/`ur.json` copy only (`priceTBC` & `⟦CONFIRM WITH MANAGER⟧` placeholders retained):
  - `screen-inventory.md` (`S-01`–`S-08`, §10 states, TalkBack & Urdu RTL mapping)
  - `flows.md` (Mermaid flows for Customer `F1`–`F9`, Returning/Privacy `F6`/`NFR-08`, Staff Console `F10`, Facilitator Mode `F11`)
  - `wireframes.md` (greyscale annotated `WF-01`–`WF-08` including **4 Urdu RTL wireframes** `WF-01-UR`, `WF-02-UR`, `WF-04-UR`, `WF-05-UR` + 10" Staff Order Board `WF-07`)
  - `alternatives.md` (3 risky IA alternatives: Categories `1A`/`1B`, Customisation `2A`/`2B`, Review `3A`/`3B` + `Noto Nastaliq` vs `Noto Naskh` Urdu font probe)
  - `printable-a5-templates.md`, `feedback-session-guide.md`, and empty `feedback-log.md` (`⟦TO BE COLLECTED⟧`).
- Updated `docs/hci-traceability.md` (`TR-001`–`TR-017`).

## Done in P1 (Conditionally Closed `p1-complete`)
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
1. **Complete P2 Feedback & Decisions (P2 remains open):** Conduct moderated customer (H-13 Urdu, TalkBack/low-vision, and general users) and H-13 manager/staff walkthroughs using `docs/02-lowfi/feedback-session-guide.md`, log findings in `docs/02-lowfi/feedback-log.md` (`FB-LF-xx`), resolve the 3 IA alternatives + Urdu font choice (`Noto Nastaliq` vs `Noto Naskh` → `ADR-0002`), and only then close & tag `p2-complete`.
2. **Carried P1 Housekeeping / Remediation:** Add `≥ 1` eligible H-13 observation (to close the `9` vs `≥ 10` gap), log exclusion reasons in the private log for `INT-04`/`OBS-01`/`05`/`08`/`11`, replace `PRIVATE FOLDER PATH NOT PROVIDED` in `evidence/manifest.csv`, finish unreported `baseline-device-checklist.md` fields, confirm owner menu/hours/fees/zones/gates (`⟦CONFIRM WITH MANAGER⟧`), and obtain native Urdu review.
3. **P3 Hi-Fi (`§17.2`, after P2 closes):** Produce Figma design specs, variable/token tables, and complete screen/state specs for **Alok's Figma workflow** (no coded `/design/*` prototype without written instructor approval).

## Blockers & Human Asks
- **P2 Feedback Collection (Blocking P2 Close):** `0` P2 customer/manager feedback sessions collected yet (`feedback-log.md` is empty; IA & Urdu font choices remain open).
- **P1 Observation Floor (Carried Open After Conditional P1 Close):** Current included sample is `6` interviews / `9` observations (`-1` short of `≥ 10`). Earlier sessions describe H-12/NUST, while newer interviews and observations include H-13.
- **Owner-confirmed operational details & Manifest Paths:** Full owner menu/prices/photos, manager operational details (`⟦CONFIRM WITH MANAGER⟧`), and real restricted-folder paths in `evidence/manifest.csv`.
- **Hours confirmation:** User-provided Google hours (2 p.m.–2 a.m.) differ from the H-13 Foodpanda schedule currently displayed (3 p.m.–midnight, then midnight–2:30 a.m.); confirm restaurant and delivery hours with the manager before publishing them.
- **Real-Device Baseline & Urdu Review:** Partial Samsung Galaxy A54/Android 14/TalkBack findings are recorded; complete zoom, cart-control, version, contrast-recheck, and evidence-reference fields without submitting an order, and obtain native Urdu speaker review (`src/data/messages/ur.json` + Day-1 pack + TalkBack Urdu pronunciation).

## Key Decisions
- **ADR-0001:** Next.js App Router + strict TS (`noUncheckedIndexedAccess`, zero `any`) + Zod + `next-intl` EN/UR RTL + `MockProvider` / `VendorProvider` seam + integer PKR.
- **P3 Workflow (`ASM-03` Confirmed 2026-12-16):** Alok builds the clickable P3 Hi-Fi prototype in Figma from agent-authored P3 specs/tokens; do not create a coded prototype unless written instructor approval is supplied.

## Dependency Versions (installed)
- `next`: `15.5.29` · `react` / `react-dom`: `19.3.1` · `next-intl`: `4.17.3` · `zod`: `3.25.76` · `zustand`: `5.1.0` · `lucide-react`: `0.511.0`
- `typescript`: `5.9.3` · `tailwindcss`: `4.3.5` · `vitest`: `3.2.7` · `eslint`: `9.39.5` · `tsx`: `4.23.16`
