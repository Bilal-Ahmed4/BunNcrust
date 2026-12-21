# Bun N Crust HCI Project — Progress Tracker

**Current Phase:** P4 Gate E approved on 2026-12-20. Gate F is in progress.
**Last Updated:** 2026-12-21
**Repository:** [Bilal-Ahmed4/BunNcrust](https://github.com/Bilal-Ahmed4/BunNcrust)

## Authentic catalog completion · 2026-12-20

- User asked to complete authentic photography; all 84 matching original visible storefront product assets and official branch logo retrieved from recorded public image references. [Catalog provenance](docs/04-implementation/catalog-assets.md). The 84 image assets include original promotional graphics. Three contact footers cropped. No research evidence or private API requests.
- Full captured 84-item/21-category catalog, 77 priced and seven inquiry-only. Added verified Deal For 2 included flavour choices and clarified archived promotional price provenance. Photos and logo now local, larger thumbnails and improved mobile image layout. Owner confirmation of remaining options/delivery settings and native Urdu review remain open.
- Local check:all passed 107 tests, 84 validated image files, 248 EN/UR keys and 60 contrast pairs; production build 29 pages, built locales and 10 focused Chrome samples passed. Revision `4207503` deployed successfully. The hosted catalog was updated without resetting orders, study state or TTL; exact readback confirms 84 items and three existing orders preserved. Expiry remains 1 February 2027 00:00 PKT. [CI 50663062762](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50663062762) passed all 107 tests, 150 browser checks (106 shared + 44 gallery), two-process Redis/reset, performance and offline checks. [Dated verification](docs/04-implementation/checks-catalog-assets-2026-12-20.json). Actual hosted journeys and real-device rehearsal remain pending.

## Demo readiness refresh · 2026-12-20

- User authorized demo readiness work for 22/28 December and confirmed permission to use restaurant content and genuine existing early research/Maze evidence. [Refresh provenance and acceptance](docs/04-implementation/demo-readiness.md).
- Extended production Redis expiry to 1 February 2027 at 00:00 PKT without clearing existing data (three orders). Fresh seed TTL configurable 1–60 days with 24-hour default.
- Recovered public H-13 menu from the earlier baseline capture: 20 categories, 76 identifiable entries, 75 captured prices and one inquiry-only item; captured Cheese Crust size selection and three local food thumbnails. Remaining catalog data, authorized original photos, operating rules and native Urdu review need confirmation. No live restaurant order.
- Isolated two-server production Redis and expanded-catalog browser checks passed (58 customer, 14 staff, 14 facilitator, 6 polish, 4 recovery); 106 automated tests pass. Final compact delivery disclosure passed 8 focused EN/UR Chrome samples (including 320px/150% text). Source `2360f6b` pushed only to the intended repository; Vercel status success. Hosted catalog updated and exact readback verified, preserving three orders and expiry. CI run 50634313782 passed build/performance/staff/facilitator/gallery but failed the ambiguous information-link selector. Correction opens the disclosure and verifies its link; catalog accessibility checks are included in the shared suite. Corrected local polish 6/6, catalog 8/8, typecheck and lint passed. Gate F stays open. No new human study evidence.
- [Final rerun](docs/04-implementation/checks-demo-refresh-2026-12-20.json) passed all 104 isolated production Chrome samples and shared Redis/reset locally. Revision `e9c9c7d` deployed successfully; [CI 50660182069](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50660182069) passed 106 tests, 148 browser samples (104 shared + 44 gallery), performance and offline search. Hosted actual HTTPS journey and physical acceptance remain pending.

## P4 Gate F · Shared demo and release QA (2026-12-20)

- [Gate F report](docs/04-implementation/gate-f.md), [release and rehearsal guide](docs/04-implementation/release.md) and [dated local checks](docs/04-implementation/checks-gate-f-2026-12-20.json). The user approved Gate E. Gate F remains open.
- [Hosted CI passed](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50595020817) on `6caa894`. Local verification covered 105 tests in 13 files, 29 generated pages, 245 shared translation keys, 60 token contrast pairs and 136 browser samples. Local production LCP was 945 ms EN and 929 ms UR after the font update. No human study evidence was created.
- Added a shared Redis transaction around orders, staff and facilitator sessions, counters, reset and replay. Separate production processes passed synthetic browser and concurrency checks against local Redis. Created a free hosted database, verified its conditional writes and seeded a 24-hour demo. The application is deployed at [bun-n-crust.vercel.app](https://bun-n-crust.vercel.app) from `a3e2efb`; initial HTTPS Redis health passed. The remaining hosted checks encountered a network restriction. Vercel now links to the intended repository (ID 1496721920) and main branch. The push of `7233c02` automatically deployed to the production domain and reached READY. The project still needs complete hosted verification, 4G, real-device rehearsal, physical print checks, assistive technology and a verified rollback tag. See TR-059–061 and ASM-28–30.
- The P1 shortfall, owner and language checks, independent reviews, P2/P3 approvals and actual P5/P6 work remain open.

## P4 Gate E · Facilitator and menu improvements (2026-12-20)

- [Gate E report](docs/04-implementation/gate-e.md) and [local study instructions](README.md#gate-e-facilitator-demo). The unlinked EN/UR facilitator pairs a participant window, times tasks, records coded observations and optional ratings, and exports CSV or JSON. Added group totals, demo information, an offline menu, and browser and performance checks. Decisions TR-053–058 and ASM-24–27.
- [Local results](docs/04-implementation/checks-gate-e-2026-12-20.json) on the working tree based on `9497d69` include 103/103 automated tests, 245 matching EN/UR keys, 60 contrast pairs, 29/29 static pages and both locale checks. The gallery passed 44/44, customer 20/20, staff 14/14, facilitator 14/14 and information/grouping 6/6. Both menus passed warmed offline search and local budgets. EN/UR LCP was 946/929 ms, CLS 0/0 and synthetic INP 72/80 ms. See the report for methods and limitations.
- Tests use synthetic fixtures. No P5 recruitment or evidence. Before a real session, confirm consent and retention, review all Urdu copy including the facilitator, and verify a secure shared demo on the intended devices. The in-memory demo supports one active study. Export before resetting the entire demo.
- The user approved Gate E on 20 December 2026. The earlier hosted run covers Gate D only. Gate F will track release checks and deployment.

## Gate D approval · 2026-12-20

The user approved Gate D after [9497d69](https://github.com/Bilal-Ahmed4/BunNcrust/commit/9497d69826d0996f893297257111a8bd7e2fddd9) and [hosted CI](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50582959789) passed. Approval covers the implementation checkpoint. Physical-device testing and human evidence are still open.

## P4 Gate D · Staff console and customer updates (2026-12-19)

- Gate C was approved by the user on 2026-12-19. [Gate D report](docs/04-implementation/gate-d.md) and [staff demo instructions](README.md#gate-d-staff-demo).
- Implemented bilingual staff console (`/staff/{login,orders,menu,settings,today}` and 7 `/api/staff/*` routes): masked PIN login with touch keypad, signed 8-hour `httpOnly` sessions, 5-attempts/minute rate limiting, role checks (`manager` vs. `counter`), three-lane order board with long notes, status progression/estimates, cancellation reason + 10s Undo, availability/manual open controls, manager settings, Karachi daily metrics, and 4s customer tracker polling. See TR-045–052 and ASM-20–23.
- Verified after the final routing adjustment: `npm run check:all` passed (strict TypeScript, ESLint, **95/95 tests** in 11 suites, menu seed 4 active + 3 `priceTBC` / 0 warnings, **235** matched EN/UR keys `needs_review`, **60** contrast token pairs), `npm run build` (**24/24** static pages; all staff routes dynamic `ƒ`), `npm run check-built-locales` (`/en` LTR + `/ur` RTL, production gallery guard, no pre-rendered staff routes), and `git diff --check`.
- Ran all three Chrome browser suites locally against an isolated `next dev` server with ephemeral synthetic credentials: **`check-targets` 44/44 PASS** (resolved the earlier 320px/150% stepper gap report), **`check-staff` 14/14 PASS** (synthetic tablet T10, customer polling, Undo, settings, today, logout), and **`check-customer` 20/20 PASS** after fixing `#gateNote` overflow (`<input>` → `<textarea rows={3}>` in `src/components/customer/checkout.tsx`) and waiting for Next.js 15/React 19 client-navigation `<title>` settling in `scripts/browser-audit.ts` / `scripts/check-customer.ts`.
- At the time of the initial Gate D report, open items included Gate D user approval, Gate E (`/test`, `/api/test`), `/info`, shared Redis persistence for cross-device serverless deploys, commit/push & hosted CI, physical tablet/phone & TalkBack testing, print verification, P1 observation shortfall (`9` vs `≥ 10`), owner confirmations, native Urdu review, independent human HE #1 / Alok review, and ≥5 real-customer P5 testing. No commit, tag, push, deployment or Gate E code.

## P4 Gate C · Customer ordering (2026-12-19)

- The user approved Gate B in chat. This authorizes Gate C with the earlier browser checks still open. [Gate C report](docs/04-implementation/gate-c.md) and [run instructions](README.md#gate-c-customer-flow). R1 page 146:30 governs. No Figma changes.
- Implemented EN/UR menu and grouped browsing, bilingual search, full item and editing, sticky cart, Undo, guest details → final review → tracker. Added opt-in saved details, five recent summaries, reorder, local erasure, cancellation and print. The mock provider retains authority for prices, replay and status. Takeaway omits delivery fields and fee. All three priceTBC items are inquiry-only.
- Passed TypeScript, ESLint, 66 tests in nine suites, menu validation (four active, three priceTBC), 171 matching translation keys (native review open), 60 token contrast pairs, production build (19 static pages), EN/UR generated markup and whitespace checks. Includes four client-to-handler tests and lost-response replay. No dependency changes.
- Chrome failed at launch with a socket permission error. Localhost binding returned EPERM. Browser T1–T8, axe, geometry, keyboard, reflow, timing and device checks remain unverified. T2 uses quantity and a note pending real modifier data. Scripts are wired into CI. No hosted run, commit, push or deployment.
- TR-040–044 and ASM-16–19 recorded. Repaired duplicate README content in [traceability](docs/hci-traceability.md). Original TR-018–022 and 030 are unresolved. TR-023–029 and 031–035 are explicitly reconstructed. See the recovery note.
- The P1 shortfall, private references, independent Alok and heuristic reviews, native Urdu, manager facts and real customer testing remain open. No new research evidence.

## P4 Gate B · Components (2026-12-19)

- [Gate B report](docs/04-implementation/gate-b.md) and [gallery commands](README.md#gate-b-component-gallery). R1 page 146:30 remains the reference. Read English/Urdu headers, display settings and staff board with the school account. No Figma edits.
- Added customer and staff shells, settings and language controls, 100/115/130/150% text, system/light/dark/high contrast, reduced motion, locally bundled Noto Sans Arabic, semantic buttons, dialog sheet, stepper and ten-second Undo. Includes loading, empty, error/retry, offline, closed, price pending, sold-out and price-change primitives. See TR-036–039.
- Development previews at `/en/dev/components` and `/ur/dev/components`. Public entry remains a setup notice. The sample is isolated from real ordering. Live cart and checkout are Gate C, authenticated staff operations Gate D.
- Strict TypeScript, lint and 45 tests in seven suites passed. Seed 4 active + 3 priceTBC, zero warnings. 96 matched EN/UR keys (needs_review) and 60 contrast token pairs passed. Production build and both generated locale checks passed, including the gallery guard. Clean scratch install with lifecycle scripts disabled succeeded. No live browser, device, customer or independent human sign-off.
- Open browser checks in `scripts/check-targets.ts` and CI. Next dev failed with listen EPERM on localhost. Chrome launch also hit a sandbox socket restriction. Axe, measured targets/gaps, runtime theme and RTL reflow, keyboard, Undo and language switching remain unverified. No commit, push, hosted run or deployment.

## Gate A approval · 2026-12-19

The user replied “approved” to the Gate A report. Proceed to Gate B. The approval covers the implementation checkpoint only.

## P4 Gate A · Structure and contracts (2026-12-19)

- [Gate report and actual check output](docs/04-implementation/gate-a.md) · [Architecture, API and R1 conflicts](docs/04-implementation/architecture.md). Worktree based on `99ed5bc` with earlier edits retained. No commit, tag, push or deployment.
- Checked R1 page `146:30` and both final reviews with the school account. Moved the bilingual setup page into `[locale]/(customer)`. Reserved the full item, details, final review, tracker, staff and facilitator paths. No customer ordering UI or Gate B components yet.
- Reused P0 schemas, mock provider, status machine, integer PKR and CI. Added typed API client, contract checks for notes, delivery fee changes, takeaway isolation, pending prices, retry races, private summaries and redacted polling. Added draft cart and preference shapes for later Zustand wiring. See TR-031–035.
- Local `npm run check:all` passed (strict tsc, lint, 35 tests in six files, 2 categories / 4 active + 3 priceTBC, 0 seed warnings, 54 matched keys, 54 contrast token pairs). Production build and built EN/LTR + UR/RTL viewport/demo checks passed. No native Urdu or device sign-off. Dependencies unchanged. Local Inter Latin 4.001 replaces the network fetch.
- Hosted CI remains unverified. In a separate scratch copy, normal offline install hit an esbuild postinstall EPERM. With install scripts disabled in that isolated copy, offline installation, all quality checks, the build and both locale checks passed. The project keeps normal CI installation. The ZIP, extracted files and private evidence remain untouched.

## Documentation and Design Review Update (2026-12-18)
- Linked the existing Figma file and P2/P3 pages in `docs/03-hifi/prototype-link.md`; the earlier no-file/no-connector assumptions are superseded.
- Inspected current P3 structure: 24 screen frames, one font research frame, one status banner; 85 navigation source controls, 78 inside screen frames. These counts do not establish complete functionality.
- Added P3 screen/state specifications and coverage gaps, design-system handoff, AI-assisted HE #1 covering all ten heuristics, partial accessibility review, Fitts geometry table v1, empty high-fi feedback log, and an honest changes ledger.
- Added `docs/02-lowfi/maze-study-plan.md`, proposed `ADR-0002`, `docs/05-testing/test-plan.md`, and `docs/submission-readiness.md`. The later Maze setup below supersedes the initial protocol-only status.
- Found open prototype problems: Malai Add opens Behari detail; price-pending is conflated with sold-out; quantity/Edit/Takeaway/cancel/staff advance controls lack interactions. See HE-01-01–10. This documentation review made no Figma edits.
- Clarified course minimum: initial research with ≥5 real users using interviews/surveys/observation. The separate ≥10 observation requirement is the team's stricter MASTER_BRIEF target; its shortfall remains open.
- Corrected README phase and Figma assumptions. No new customer feedback, human heuristic ratings, Urdu approval, device measurements or phase approval were invented.

## Maze setup update (2026-12-18)
- Created and published two studies in the user's Maze project: [Low-Fi Customer Feedback](https://t.maze.co/624854197) and [High-Fi Draft Feedback](https://t.maze.co/624857673). Both public links reached their welcome screen. Publication is instrument setup, not completed research.
- Low-fi: 8 static-screen exploration tasks and 5 optional written follow-ups compare menu, item and checkout alternatives and ask about Urdu readability. High-fi: 2 configured navigation goals, 1 tracker exploration and 4 optional written follow-ups. It evaluates the existing early draft, not a revision derived from new customer feedback.
- Imported Figma designs; added a dedicated `Maze · Low-Fi customer study` page (`60:6`) with 12 phone-only copies and flow starts, plus a start on original P2. Source artwork and P3 interactions were not revised by this setup. No first-click success regions were configured.
- Required adult/voluntary consent has No → Thank you and Yes → first task. Both refusal routes and entry to first tasks were checked in Maze's non-recording preview; low-fi Finish task → written follow-up was checked. Audio, camera and screen recordings are off; all device classes allowed, no Maze mobile-app requirement. No responses were submitted through the live links.
- Full high-fi navigation completion and physical-phone compatibility remain unverified. Run a preview pilot on a real phone before recruitment. The account showed a trial and 2 of 3 studies used at setup; future entitlement/expiry was not established. No paid panel or upgrade was purchased.
- Setup details, limitations and publication screenshots: `docs/02-lowfi/maze-study-setup-2026-12-18.md`. P2/P3 gates remain open; no real feedback, approvals, commits, tags or pushes were created.

## Feedback-driven revision (2026-12-19)
- Recorded the previously inspected Maze snapshot in the LF/HF feedback logs: four low-fi written records and five early high-fi written records. Recruitment identity, practice classification and separate signed-consent references remain unverified; no new participants or answers generated.
- Critically assessed preferences and contradictions in `docs/03-hifi/feedback-analysis-2026-12-19.md`. Grouping remains optional with menu-first entry; full-page item and actual two-step checkout adopted for review. Currency-format change and unknown menu facts deferred; the quantity-success claim was not accepted as working-feature evidence.
- Applied [R1 in Figma](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30), page **P3 · Feedback revision · 19 Dec**. Original studied P3/P2 pages and published Maze study versions retained. R1 has 33 frames (24 copied reference/screens plus 9 matched state/language counterparts).
- Changed Text size labels, explicit fee/estimated totals and time wording, Urdu reflow, full-page item path, details → final review, matched takeaway states and selected-item/mode persistence. Unconfirmed prices no longer imply sold out in revised views. Existing inactive quantity/cancel/print/staff behaviour is not claimed complete.
- Inspected editable structure, product fonts and native connections: 124 interactions in overview; targeted destination audit found none outside R1. Screenshots inspected and targeted clipping fixes made. Before/after exports and native audit saved under `docs/03-hifi/review/2026-12-19/`. No app tests or usability improvement measurements run.
- Updated ADR-0002 for applied choices awaiting you/Alok's review. Owner business facts/native Urdu/device evidence remain pending. No approval, complete tag, commit or push made.

## Done in P2 (Customer Records Logged; Team Review Pending)
- Built `docs/02-lowfi/` kit using verified `menu.seed.ts`, `store.seed.ts`, and `en.json`/`ur.json` copy only (`priceTBC` & `⟦CONFIRM WITH MANAGER⟧` placeholders retained):
  - `screen-inventory.md` (`S-01`–`S-08`, §10 states, TalkBack & Urdu RTL mapping)
  - `flows.md` (Mermaid flows for Customer `F1`–`F9`, Returning/Privacy `F6`/`NFR-08`, Staff Console `F10`, Facilitator Mode `F11`)
  - `wireframes.md` (greyscale annotated `WF-01`–`WF-08` including **4 Urdu RTL wireframes** `WF-01-UR`, `WF-02-UR`, `WF-04-UR`, `WF-05-UR` + 10" Staff Order Board `WF-07`)
  - `alternatives.md` (3 risky IA alternatives: Categories `1A`/`1B`, Customisation `2A`/`2B`, Review `3A`/`3B` + `Noto Nastaliq` vs `Noto Naskh` Urdu font probe)
  - `printable-a5-templates.md`, `feedback-session-guide.md`, and `feedback-log.md` (initially empty; Maze findings recorded 2026-12-19).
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

## User approval (2026-12-19)

The user approved R1 in chat ("approved now what is the next step"). This records user acceptance of the design and applied IA choices. Independent Alok review, manager business-fact confirmation, native Urdu review, customer retest and remaining P2/P3 criteria are not established by this approval. No phase-complete tag is created.

## Next
1. **Gate F.** Complete hosted verification, validate over mobile data, rehearse on real devices and record release evidence.
2. **Carried P1 Housekeeping / Remediation:** Add `≥ 1` eligible H-13 observation (to close the `9` vs `≥ 10` gap), log exclusion reasons in the private log for `INT-04`/`OBS-01`/`05`/`08`/`11`, replace `PRIVATE FOLDER PATH NOT PROVIDED` in `evidence/manifest.csv`, finish unreported `baseline-device-checklist.md` fields, confirm owner menu/hours/fees/zones/gates (`⟦CONFIRM WITH MANAGER⟧`), and obtain native Urdu review.
3. **Finish P3 (`§17.2`, after the P2 gate):** Review R1, complete remaining interaction/state gaps and independent human HE #1/accessibility evidence. Existing high-fi feedback describes the old draft, not R1. Keep version-specific records if further prototype feedback is collected. P3 is not complete; no coded `/design/*` substitute without written instructor approval.
4. **P4–P6:** Complete the remaining approval, QA and deployment work, conduct ≥5 real-customer tests on the working system, document fixes/HE #2, and prepare report/slides/demo video. See `docs/submission-readiness.md`.

## Blockers & Human Asks
- **P2 Review / Evidence Completion:** Four low-fi written records logged and R1 IA choices applied for review. Practice/customer classification and private references, manager business facts, native Urdu/font choice and formal phase approval remain pending. No manager session supplied.
- **P1 Observation Floor (Carried Open After Conditional P1 Close):** Current included sample is `6` interviews / `9` observations (`-1` short of `≥ 10`). Earlier sessions describe H-12/NUST, while newer interviews and observations include H-13.
- **Owner-confirmed operational details & Manifest Paths:** Full owner menu/prices/photos, manager operational details (`⟦CONFIRM WITH MANAGER⟧`), and real restricted-folder paths in `evidence/manifest.csv`.
- **Hours confirmation:** User-provided Google hours (2 p.m.–2 a.m.) differ from the H-13 Foodpanda schedule currently displayed (3 p.m.–midnight, then midnight–2:30 a.m.); confirm restaurant and delivery hours with the manager before publishing them.
- **Real-Device Baseline & Urdu Review:** Partial Samsung Galaxy A54/Android 14/TalkBack findings are recorded; complete zoom, cart-control, version, contrast-recheck, and evidence-reference fields without submitting an order, and obtain native Urdu speaker review (`src/data/messages/ur.json` + Day-1 pack + TalkBack Urdu pronunciation).

## Key Decisions
- **ADR-0001:** Next.js App Router + strict TS (`noUncheckedIndexedAccess`, zero `any`) + Zod + `next-intl` EN/UR RTL + `MockProvider` / `VendorProvider` seam + integer PKR.
- **P3 Workflow (`ASM-03`, updated 2026-12-19):** The user approved R1. Maze records describe earlier versions. Independent Alok review, complete interactions and phase evidence remain open. Do not substitute a coded prototype without written instructor approval.

## Dependency Versions (installed)
- `next`: `15.5.29` · `react` / `react-dom`: `19.3.1` · `next-intl`: `4.17.3` · `zod`: `3.25.76` · `zustand`: `5.1.0` · `lucide-react`: `0.511.0`
- `typescript`: `5.9.3` · `tailwindcss`: `4.3.5` · `vitest`: `3.2.7` · `eslint`: `9.39.5` · `tsx`: `4.23.16`
- Gate B browser development dependencies · `playwright-core` 1.58.2 and `axe-core` 4.14.1. No production dependency change. Gate E used Lighthouse 13.8.0 and Chrome Headless Shell 159.0.8154.112 as external test tools.
- Gate F added no runtime npm dependency. The local release suite used Node 22.22.1, Redis 6.2.14, Python 3.14, Chrome Headless Shell 159.0.8154.112 and Lighthouse 13.8.0. The existing Noto faces were compressed with FontTools 4.69.1 and Brotli 1.2.1.
