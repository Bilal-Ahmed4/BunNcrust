# P4 Gate A report · 2026-12-19

**Ready for user review.** Local checks passed on the uncommitted working tree based on `99ed5bc`. Hosted CI for this revision is unverified. No commit, tag, push or deployment.

## 1. Deliverables

| Deliverable | Existing or updated files | Status |
|---|---|---|
| Architecture and R1 reconciliation | `docs/decisions/ADR-0001-architecture-and-stack.md`, `docs/decisions/ADR-0002-prototype-validation.md`, [architecture.md](architecture.md) | ADRs retained. Route map, conflicts, pending facts and API documented. |
| §6.4 structure | `src/app/[locale]/(customer)/page.tsx`, `src/app/[locale]/layout.tsx`, `src/components/`, `src/hooks/`, `src/stores/`, `src/lib/`, `tests/`, `docs/06-final/` | Entry moved into customer group. Staff, test, later customer routes and UI directories reserved. |
| Zod contracts | `src/types/{menu,order,store,staff,api,test-session}.ts`, `src/stores/{cart,prefs}.ts` | Validated shapes. No browser persistence or new staff/facilitator endpoints yet. |
| Catalog and copy | `src/data/{menu,store}.seed.ts`, `scripts/validate-menu.ts`, `src/data/messages/{en,ur}.json`, `src/styles/fonts/` | Source names and amounts preserved, price-pending handling and bilingual errors updated. |
| Mock flow | `src/app/api/{health,menu,store,orders}/`, `src/lib/api/client.ts`, `src/lib/server/{repo,idempotency,errors,latency}.ts`, `src/lib/{pricing,order-state}.ts` | Reused the provider and state machine. Added typed client, reviewed-fee protection, atomic in-process replay and redacted tracking. |
| CI and tests | `.github/workflows/ci.yml`, `package.json`, `scripts/check-built-locales.ts`, `tests/fixtures/checkout.ts`, `tests/unit/*.test.ts` | Six suites. CI now checks built locale documents after the build. |
| Project records | `PROGRESS.md`, `README.md`, `docs/{assumptions,hci-traceability,ai-usage-log}.md` | Decisions ASM-11–13 and TR-031–035 recorded. |

## 2. Evidence status

P1 remains conditional with six included interviews and nine included observations. The team target is short one observation. H-12/H-13 limits, private exclusion and consent references, remaining baseline/device fields and Maze practice/customer classification are open. User approval of R1 is recorded. Independent Alok and human heuristic reviews, manager facts and assets, native Urdu/font/TalkBack review and R1 retesting remain open. P2/P3 stay incomplete. The implemented application still needs separate testing with at least five real customers before final reporting.

## 3. Decisions

Checked R1 page 146:30 and final review frames 146:308 and 148:92 with their native navigation through the school account. No design changes. R1 governs item pages and review sequencing. Unknown prices remain inquiry-only, pickup time remains pending and stale fees require renewed review. The public tracker strips free text so gate instructions cannot leak through notes. [Architecture and conflict decisions](architecture.md) explain what changes in Gate C.

## 4. Checks run

Node 22.22.1, Next 15.5.29, Vitest 3.2.7. Pre-change typecheck, lint and 12 tests passed. The original tsx CLI failed opening an IPC socket. Using Node's tsx import runs the same validators without a CLI socket. An uncached build could not download Inter. Bundling the existing Inter Latin file with its OFL notice removed the network dependency.

Final project commands were `npm run check:all`, `npm run build`, `npm run check-built-locales` and `git diff --check`. TypeScript, ESLint and whitespace checks exited cleanly. Selected output follows.

```text
 Test Files  6 passed (6)
      Tests  35 passed (35)
validate-menu PASS: 2 categories, 7 items (4 active, 3 priceTBC), 0 warnings.
check-i18n PASS: 54 keys matched between en.json and ur.json (Urdu native review status: needs_review).
check-contrast PASS: 54 token pairs verified across light, dark, and hc themes.
 ✓ Compiled successfully in 7.4s
 ✓ Generating static pages (9/9)
/en PASS (ltr, viewport, demo configuration)
/ur PASS (rtl, viewport, demo configuration)
```

Token measurement uses `scripts/check-contrast.ts` and `src/styles/tokens.css`, both unchanged from `99ed5bc`. These are token and static markup checks only. Axe, target sizes, browser navigation, Undo, zoom reflow, Lighthouse, physical devices and customer testing await the relevant UI gates.

## 5. Risks and limits

- GitHub Actions requires a push or pull request. No hosted CI result exists for these local edits. In an isolated offline install, the sandbox rejected esbuild's postinstall subprocess with EPERM. A separate `npm ci --offline --ignore-scripts` install succeeded. After moving an old scratch build out of the lint path, all 35 tests, quality scripts, a fresh production build and the EN/UR document checks passed in that copy as well. The repository and CI keep normal install scripts enabled.
- Memory storage only supports one process. Cross-device readiness, staff security and facilitator access are outstanding. Keep mock order links private while the order ID also permits cancellation.
- No user ZIP, extracted directory, existing research material or private evidence was staged. The original working changes remain in place.

## 6. Next step

Review Gate A. On approval, proceed to Gate B component shells and the development gallery, using the R1 layout and English/Urdu states. Keep the hosted CI check open until a run on this revision is available.

## 7. Approval

The user approved Gate A in chat on 2026-12-19. Hosted CI remains unverified.
