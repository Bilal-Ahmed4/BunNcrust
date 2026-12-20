# P4 Gate E · Facilitator mode and menu improvements

20 December 2026 · Local changes based on [9497d69](https://github.com/Bilal-Ahmed4/BunNcrust/commit/9497d69826d0996f893297257111a8bd7e2fddd9). The user approved Gate D. Gate E was approved on 20 December.

## 1. Done

| Area | Files | What changed |
|---|---|---|
| Facilitator | `src/app/[locale]/test/`, `src/components/test/`, `scripts/staff-demo.ts` | Unlinked EN/UR PIN screen, consent confirmation, participant pairing, task cards T1–T9 and separate staff T10, timer, observation tags, SEQ, SUS, downloads, reset and sign-out |
| Study data | `src/app/api/test/`, `src/types/test-session.ts`, `src/lib/server/study.ts`, `src/lib/analytics/`, `scripts/sus-score.ts` | Strict inputs, restricted events, duplicate ID checks, server timestamps, JSON events and CSV task rows |
| Ordering | `src/app/[locale]/(customer)/info/page.tsx`, `src/components/customer/{item,groups,summary,menu}.tsx` | Demo information and privacy, optional order labels, per-person totals, unassigned lines and copy fallback |
| Offline browsing | `public/{manifest.webmanifest,bun.svg,sw.js}`, `src/components/customer/shared.tsx`, `src/stores/customer.ts` | Production manifest, public menu cache, validated catalog fallback and search restoration |
| Verification | `scripts/{browser-audit,check-study,check-performance,check-polish,check-built-locales}.ts`, `tests/unit/{study,customer-routes}.test.ts`, `.github/workflows/ci.yml` | API and scoring tests, separate browser contexts, responsive and accessibility checks, performance budgets and offline search |

Use the [private local demo instructions](../../README.md#gate-e-facilitator-demo) and [study protocol](../05-testing/test-plan.md). The [blank consent template](../01-requirements/day1-pack/consent-customer.md) now describes the data recorded. Fill in its retention deadline and complete language review before recruitment.

## 2. Evidence status

All exercises used synthetic fixtures. P5 has not begun. Real customer sessions, scores and staff observations are **⟦TO BE COLLECTED⟧**. A facilitator checkbox records confirmation only. The team must obtain actual consent separately and keep signed forms and exports private.

The P1 record still has nine eligible observations against a team target of ten. Owner confirmations, missing private references, P2/P3 approvals, independent HE #1 and Alok review, native Urdu review including the study instrument, physical phone and tablet T10, TalkBack, print and installation checks remain open. P5 requires at least five real customers plus a separate staff exercise.

## 3. Decisions and rationale

- The participant sees the ordinary demo. A private fragment token supplements the participant code, so a guessed code alone cannot submit events. The app separates paired tab storage from ordinary order history. Typed details stay outside the study log. Use test details because orders still reach the mock service.
- Tag observations with predefined categories to reduce accidental collection of personal details. Use separately authorized restricted notes for additional context. Automatic activations include keyboard clicks. History includes Forward. Field signals and observer-coded errors can overlap.
- Stop the timer before asking for a rating. Preserve skipped answers. Compute SUS only when all ten responses are present. Count each questionnaire once by session ID even though CSV repeats it per task.
- Label groups are optional. Amounts use the order line totals before delivery. The information page marks hours and business rules for confirmation. The offline cache supports browsing a previously warmed menu. Reconnect before ordering.
- See [TR-053–058](../hci-traceability.md), [ASM-24–27](../assumptions.md) and the [architecture](architecture.md#gate-e-study-boundaries).

## 4. Checks run

Local checks used Node 22.22.1 and Chrome Headless Shell 159.0.8154.112. The [dated results](checks-gate-e-2026-12-20.json) give the baseline commit, final source digest, per-sample control counts and performance readings. The gallery ran on the development server before the disclosure audit was extended. The other browser results below come from the production build. All runs used synthetic fixtures. Raw browser reports remain in the ignored `test-results/` directory.

| Check | Result |
|---|---|
| `npm run check:all` | TypeScript and ESLint passed. 103/103 tests passed across 12 files. Menu validation found two categories, four active items, three pending prices and zero warnings. 245 matched EN/UR keys and 60 contrast pairs passed. Native review remains pending. |
| `npm run build` and `npm run check-built-locales` | 29/29 static pages generated. Menu first-load JS reported by Next was 148 kB. Both language directions, zoom, demo banner and production gallery guard passed. Staff and facilitator pages remained dynamic. |
| `npm run check-targets` | 44/44 gallery samples passed, including axe, target size and spacing. |
| `npm run check-customer` | 20/20 T1–T8 samples passed across both languages. |
| `npm run check-staff` | 14/14 staff samples passed including T10 and tracker updates. |
| `npm run check-polish` | 6/6 information, expanded label and T9 review samples passed. Zero study requests on the unpaired journeys. |
| `npm run check-study` | 14/14 facilitator samples passed. Tested pairing, counters, ratings, one-click CSV and JSON, exclusion of the test note and pairing token, reset, Undo and logout. The automated browser exercise covers one task per language. The API tests cover a nine-task export and separate staff T10. |
| `git diff --check` | Passed. Additional whitespace checks covered the new source and documentation files. |

### Production menu performance

Lighthouse 13.8.0 mobile navigation measured LCP and CLS on loopback. A separate 390 × 844 Chrome session used the web-vitals library for synthetic touch and search INP without CPU throttling. The script compressed the menu's unique modern script files individually. Each row is a single local sample.

| Menu | LCP | CLS | Synthetic INP | Gzipped JS | Warm offline search |
|---|---:|---:|---:|---:|---|
| English | 946 ms | 0 | 72 ms | 146,764 bytes | Passed |
| Urdu | 929 ms | 0 | 80 ms | 157,179 bytes | Passed |
| Budget | ≤ 2,500 ms | ≤ 0.1 | ≤ 200 ms | ≤ 170 KiB | Required by script |

### Findings resolved during verification

- The collapsed group label field affected four spacing measurements. Closed disclosures now explicitly remove their contents from layout. The audit checks the summary control and the expanded label as well.
- The automated participant switched languages before Back finished. The study script now waits for the menu URL. The information-page check waits for the first store response, fonts and destination URL after an Urdu timeout. The production checks passed with these waits.
- The performance script encountered both streamed headers during loading. It waits for a visible search field and exactly one display control. The final interaction and offline checks passed using the production build's Lighthouse reports.
- The offline reload preserved a search. The check now verifies that the filter survives, clearing it restores all seven items and searching again works offline. The customer store also validates the cached catalog on offline startup. A unit test covers a changed availability flag and an invalid cached response.

## 5. Risks and blockers

- A single process holds one study and all demo orders. Restarting loses them. Export before a reset, which also clears orders and restores demo menu and store settings after ten seconds for Undo. A server reset cannot wipe a remote browser or previously downloaded files. Close private windows and clear device storage.
- The loopback launcher supports two windows on one machine. Multi-device use still needs a reachable, secure origin and verified shared state. Multiple serverless instances need durable storage and atomic writes. No deployment or Gate E hosted CI run has occurred.
- Timings use server receipt time. Brief disconnections, late events and browser throttling can affect counts. No offline study event queue is kept. Validate the protocol on the intended hardware before using it with people.
- Local lab measurements cannot establish field performance or usability. The offline cache may have stale prices and availability. The bundled seed is the fallback when no compatible catalog exists.

## 6. Next step

After approval, begin Gate F with shared-state readiness, full QA, a deployment plan and a real-device rehearsal. Keep the human evidence checklist separate.

## 7. Approval

The user approved Gate E on 20 December 2026 and authorized Gate F.
