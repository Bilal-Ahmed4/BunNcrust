# P4 Gate F · Shared demo and release verification

20 December 2026 · **Open.** The user approved Gate E. The [application revision](https://github.com/Bilal-Ahmed4/BunNcrust/commit/6caa894a30dc24329985d814468e883a753e47d0) passed [GitHub Actions](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50595020817).

## 1. Done

| Area | Implementation |
|---|---|
| Shared storage | `src/lib/server/{redis,context,repo,idempotency}.ts` and `src/app/api/` share orders, replay records, revisions, demo settings, login state, counters and facilitator events. |
| Release operations | `scripts/demo-data.ts`, `.env.example`, `README.md` and [release.md](release.md) cover provisioning, health, reset, isolation, rollback and rehearsal. |
| Browser and CI | `scripts/check-shared.py`, `scripts/check-shared.ts`, `scripts/check-recovery.ts`, customer, staff, study and performance checks, and `.github/workflows/ci.yml`. |
| Urdu loading | `src/app/[locale]/layout.tsx`, `src/styles/globals.css`, `public/fonts/` and `public/sw.js` preload and cache the two locally hosted Arabic faces. |

## 2. Evidence status

All automated journeys used synthetic orders and codes. The [dated record](checks-gate-f-2026-12-20.json) includes browser sample names, counts, timestamps, revisions and local measurements. The six menu captures in the CI browser artifact cover both languages in light, dark and high contrast. No human survey answers or staff observations were created.

The [rehearsal checklist](release.md#evidence-to-collect-before-release) remains open. P1 still has nine eligible observations against the team's target of ten. The team still needs owner facts, native Urdu review, missing private references, independent HE #1 and Alok review, P2/P3 approvals, and at least five real customers for P5 plus the staff task. P5 has not started.

## 3. Decisions

- The stock, pricing and order logic stays in the existing mock provider. A shared snapshot protects the whole operation with a revision check and retries concurrent writes. This keeps a small rehearsal consistent across processes and limits the amount of infrastructure needed.
- The demo expires 24 hours after seed. Invalid or missing shared state returns 503. Repeated seeding preserves existing sessions. A reset uses only the selected namespace.
- Vercel requires explicit demo mode and Redis. Public credentials and actual restaurant integration are outside this release. See the [architecture](architecture.md#gate-f-shared-storage), TR-059–061 and ASM-28–30.

## 4. Checks run

| Check | Observed result |
|---|---|
| TypeScript, ESLint, Vitest and seed checks | 105/105 tests across 13 files. Four active and three inquiry-only items, zero menu warnings, 245 matching EN/UR keys and 60 contrast pairs. |
| Build and locales | 29/29 generated pages. Both directions passed. Staff and facilitator routes remained dynamic. |
| Gallery | 44/44 development samples. This local sample preceded the final commit. The hosted run repeated the gallery. |
| Two production processes with disposable local Redis | 54 customer, 14 staff, 14 facilitator, 6 information and grouping, and 4 stock and price recovery samples passed. All 92 passed, bringing the local total to 136. |
| Interaction and recovery | Four simultaneous order attempts produced one creation and three replays. Concurrent duplicate staff transitions applied once. Study events deduplicated. Reset, logout and fresh seed passed. |
| Additional coverage | Both languages at 390 × 844 and 1280 × 800, offline review, duplicate activation, storage erasure with Undo, print CSS visibility, simulated slow item navigation, staff changes and automatic tracker updates. |
| Hosted Redis | A free dedicated database in ap-south-1 returned PONG. A temporary probe accepted the correct revision, rejected a stale write and retained expiry. The fresh demo seed contained seven items and no orders, staff sessions or study. |
| Source hygiene | `git diff --check` passed. Private credentials and participant data are excluded. |

The first local Gate F Urdu Lighthouse LCP was 3,687 ms. The revised build uses WOFF2 and Urdu-only font preloads. The two converted fonts retained all 1,161 mapped characters per face. The final loopback measurements were as follows.

| Menu | Mobile LCP | CLS | Synthetic INP | Gzipped JavaScript | Warm offline search |
|---|---:|---:|---:|---:|---|
| English | 945 ms | 0 | 48 ms | 146,904 bytes | Passed |
| Urdu | 929 ms | 0 | 120 ms | 157,143 bytes | Passed |

Lighthouse 13.8.0 measured navigation. An unthrottled 390 × 844 touch and keyboard sample measured INP separately. The offline check verified both Urdu font files in cache. Browser tests used an isolated local Redis server and a REST bridge. The hosted database probe tested the actual atomic write script separately. The release still needs a hosted end-to-end run.

### Hosted deployment · 20 December

Vercel built the verified source revision `a3e2efb` using Node 22 and production-only settings. The deployment was marked READY and assigned [bun-n-crust.vercel.app](https://bun-n-crust.vercel.app). The initial HTTPS health check confirmed `ok=true`, `repository=redis` and `demoMode=true`. The follow-up request failed when outbound network access to the deployed host was blocked, so the complete hosted order and study journey is still unverified. At the subsequent Redis check the original empty seed remained in place. Its expiry is **21 December 2026, 12:23 PKT**. The initial expiry was superseded by the 20 December [demo readiness refresh](demo-readiness.md): expiry is now 1 February 2027 00:00 PKT, three orders retained, and the deployed 76-item catalog verified in Redis.

The user approved replacing the Vercel project's separate `Bilal-Ahmed4/bun-n-crust` Git link with `Bilal-Ahmed4/BunNcrust`. The old link was disconnected. The intended connection initially failed because Vercel's GitHub app did not have access. After the user granted access, Vercel confirmed the correct repository, ID 1496721920, and production branch main. The initial production deployment was uploaded directly from a clean tracked-source archive. A push of commit `7233c02` triggered a Git-based production build. Vercel marked deployment `dpl_6iQ78X3CkDUBmTGvDhzE9gBP5JUh` READY, and inspection of the production domain resolved to that deployment. Automatic Git deployments are verified. No commits were pushed to the separate repository or to TheBilalButt.

## 5. Risks and blockers

The hosted URL exists. The complete hosted journey and mobile-data check are **⟦TO BE COLLECTED⟧**. Physical print, device, assistive technology, installation and rehearsal evidence are still pending. The namespace has a 2 MiB application cap and a fixed expiry. Use short rehearsals and save authorized exports privately before reset or expiry. The counters and study are shared per namespace.

## 6. Next step

Verify a synthetic order over hosted HTTPS, then run the [real-device rehearsal](release.md#live-demo-script). Tag a verified release only after those checks.

## 7. Approval

Gate F remains open until deployment and rehearsal evidence are available. No P5 approval is requested.
