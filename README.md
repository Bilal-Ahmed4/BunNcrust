# Bun N Crust — HCI Semester Project (`bunncrust-order`)

Bilingual (**English + Urdu RTL**), accessible (WCAG 2.2 AA target), mobile-first web ordering system and staff console for **Bun N Crust (H-13, Islamabad)**, built following a user-centred design process.

**Current phase · 2026-12-21.** R1 and P4 Gates A–E are approved. [Gate E](docs/04-implementation/gate-e.md) adds the bilingual facilitator, group totals, information page and offline menu. [Gate F](docs/04-implementation/gate-f.md) covers local verification and deployment readiness. The verified source is deployed at [bun-n-crust.vercel.app](https://bun-n-crust.vercel.app). Vercel is connected to Bilal-Ahmed4/BunNcrust main. Automatic production deployments from main are verified. The [demo readiness refresh](docs/04-implementation/demo-readiness.md) extended the hosted key through January 31. The [authentic catalog completion](docs/04-implementation/catalog-assets.md) now contains all 84 captured names, 77 captured prices, seven inquiry-only entries and matching original local image assets. [Final source CI](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50663062762) passed 107 tests and 150 browser checks on deployed revision `4207503`. Complete hosted journeys and a real-device rehearsal are pending. P1 remains conditional and P2/P3 approvals, independent review, owner facts, physical-device checks and native Urdu review remain open.

## Design and next steps

- [Figma prototype and review index](docs/03-hifi/prototype-link.md)
- **[Current R1 Figma revision](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30)** · [Critical feedback analysis and changes](docs/03-hifi/feedback-analysis-2026-12-19.md)
- [Maze low-fi/high-fi study plan](docs/02-lowfi/maze-study-plan.md)
- Published feedback instruments: [low-fi](https://t.maze.co/624854197), [high-fi early draft](https://t.maze.co/624857673). [Setup and pilot limitations](docs/02-lowfi/maze-study-setup-2026-12-18.md). Pilot on a real phone before recruitment; publication does not mean customer feedback is complete.
- [AI-assisted heuristic review and prototype gaps](docs/03-hifi/heuristic-evaluation-01.md)
- [Submission requirements and readiness](docs/submission-readiness.md)
- [Current progress](PROGRESS.md)

Run the gallery, customer and staff checks before claiming browser acceptance. Complete the remaining independent reviews and evidence alongside implementation. Existing Maze results describe the earlier design; no R1 retest is claimed. Final application testing still needs real participants, consent and the required metrics.

## Key Architectural Notes

- **Mock-first & Integration Seam:** The app runs on `MockProvider` with local memory or a shared Redis demo. We never call the restaurant's third-party vendor endpoints or hotlink its images. See [integration-readiness.md](docs/04-implementation/integration-readiness.md).
- **Serverless Caveat:** `MemoryRepository` does not persist across serverless invocations. Use the Redis configuration and seed step below before any multi-device demo. Hosted mode fails its health check when Redis is unavailable or the demo has expired.
- **Demo Mode Banner:** `NEXT_PUBLIC_DEMO_MODE=true` is required for all academic/customer sessions so participants know orders are not sent to the kitchen.
- **Privacy:** Never commit `.env*` secrets, the manager's phone number, consent forms, photos, or recordings. Only anonymised metadata goes into `evidence/manifest.csv`.

## Quickstart

```bash
cp .env.example .env.local
npm install
npm run check:all
npm run dev
```

## Gate F release and rehearsal

Read the [deployment, reset, rollback and live demo script](docs/04-implementation/release.md) before hosting. Use a dedicated namespace for the demo and separate credentials for previews. The server needs `REPOSITORY=redis`, `DEMO_NAMESPACE`, an Upstash REST URL and token, the demo banner, and synthetic staff and facilitator settings. Keep secrets in private server settings. No real orders, payments or kitchen integration.

- Run `npm run demo:seed` in a private shell with those settings exported. It creates a demo for 24 hours by default (set `DEMO_TTL_SECONDS` for an explicit 1–60 day seed) or verifies an existing one without replacing it. Check `/api/health` for a healthy Redis demo before each session.
- Export completed studies privately. The facilitator reset has ten seconds of Undo. For a complete and immediate operator reset including staff sessions, use `npm run demo:reset -- "$DEMO_NAMESPACE"` after verifying the namespace and ending all sessions. Clear test devices separately.
- After a production build, run `npm run check-shared -- --browsers` with Python 3, Redis 6.2+ and Chrome. The harness starts its own loopback Redis and two independent Next processes. It uses a local REST bridge for the Redis commands. This checks concurrency, replay, sign-out, data reset and browser journeys with synthetic data. The hosted service and real hardware need a separate rehearsal.
- The [Gate E local launcher](#gate-e-facilitator-demo) remains a single-computer, memory-only demo. The [staff launcher](#gate-d-staff-demo) also forces local memory.

## Gate E facilitator demo

1. Stop other Next processes for this checkout. Run `npm run dev:study` in a private interactive terminal. It binds to loopback and generates temporary facilitator, manager and counter PINs. Use [English](http://127.0.0.1:3000/en/test) or [Urdu](http://127.0.0.1:3000/ur/test). Keep PINs and pairing links private.
2. Use **Internal pilot** and P00 for a synthetic dry run. For human testing, follow the [protocol](docs/05-testing/test-plan.md) and obtain explicit permission for coded logging separately before selecting the checkbox. Use P01 onwards for customers and ST01 for staff. Only one study can run per server process.
3. Copy the private link into a fresh private window on the same computer and wait for connection. Staff sign in with their own demo PIN. For T10, first submit a synthetic delivery with a long gate note in a separate customer window. Use only [test details](tests/fixtures/checkout.ts).
4. Read each prompt, start the timer and use observation tags as needed. Stop before recording the outcome and optional SEQ. After the final task open SUS and enter any responses in order. Skips stay blank. Finishing locks the session. Download CSV or JSON and verify the file privately. CSV repeats the session questionnaire on each task row. Count it once per session.
5. **Reset demo data clears the current study, every mock order and the demo catalog and store changes on this process.** Export first. Confirm, then wait through the ten-second Undo window. Sign out, close all private windows, clear test-device storage and stop the server. A restart loses in-memory data. Keep downloads outside Git.

For automated checks, use an isolated server with a temporary 4–8 digit `TEST_MODE_PIN` in both the server and test shell. See [CI](.github/workflows/ci.yml) for the synthetic environment. `npm run check-study` resets the demo. Set `CHROME_PATH` to a compatible Chrome executable if the standard Chrome channel is unavailable.

### Production menu measurements

Stop dev, run `npm run build` and `npm run check-built-locales`, then `npm run start -- --hostname 127.0.0.1 --port 3000`. Run the following in a second terminal with Chrome installed.

```bash
mkdir -p test-results
for locale in en ur; do
  npx --yes lighthouse@13.8.0 "http://127.0.0.1:3000/$locale" --only-categories=performance --quiet --chrome-flags="--headless" --output=json --output-path="./test-results/lh-$locale.json"
done
npm run check-performance
```

The production service worker needs an online visit and reload to cache a locale menu. Search works on the warmed menu. Reconnect to place orders or run a study. Use a fresh browser profile for dev after production checks.

## Gate D staff demo

Run `npm run dev:staff` in a private interactive terminal **instead of starting a second Next process**. It binds the local demo to 127.0.0.1:3000 and prints temporary manager and counter PINs for this run. It does not write an environment file. Keep the terminal and PINs out of screenshots, study evidence and Git. Open [English staff](http://127.0.0.1:3000/en/staff) or [Urdu staff](http://127.0.0.1:3000/ur/staff). Use [the customer menu](http://127.0.0.1:3000/en) in another tab on this same process.

1. Submit a synthetic order after review. Include a long gate note on a delivery.
2. Sign in on the staff tab and check the full note. Select **Accept order**, **Start preparing**, then **Mark ready**. The customer tracker polls every four seconds while visible. Delivery adds a dispatch step. For takeaway, open **Contact, time & cancellation** and submit the estimate with the next action to share it. Advancing status alone leaves an unset pickup time blank. Completion and cancellation wait for the Undo period to end.
3. Use **Menu & hours** for availability and ordering status. Pending prices remain locked. Managers can adjust demo prices and settings. **Today** shows counts and completed demo order values by Karachi date. Use Ctrl+K or Cmd+K for staff navigation.
4. Sign out and stop the server after the demonstration. The memory repository, session registry and menu audit are process-local.

For an existing `npm run dev` server, set both `STAFF_SESSION_SECRET` (at least 32 random bytes) and `STAFF_PINS` (comma-separated role and distinct 4–8 digit PIN pairs, with a colon between role and PIN) in the private server environment before startup. Supported roles are `manager` and `counter`. Missing configuration leaves staff login unavailable. The temporary command supplies its own credentials. No real staff PINs belong in this demo.

The Chrome check uses the same temporary environment as its development server. For a manual run, export synthetic variables in the shell that starts Next and in the shell that runs `npm run check-staff`. CI generates its own values. Use an isolated demo instance because the check places test orders and exercises availability. See [the report](docs/04-implementation/gate-d.md) for validation gaps.

## Gate C customer flow

Open [English](http://localhost:3000/en) or [Urdu](http://localhost:3000/ur). The menu shows the four priced samples and three unpriced inquiries. Open an item to adjust quantity and add a note. View cart opens the first checkout step. Choose delivery or takeaway, enter synthetic details and check the final review before submitting. Use only the [test fixtures](tests/fixtures/checkout.ts). The tracker polls the in-memory provider. Staff actions advance the order through the status sequence. Avoid sharing tracker links because the link allows cancellation while eligible.

The browser tab keeps drafts and private receipts. Past orders keeps up to five summaries on this device and allows reordering. Details are saved to the device only by opt-in. To clear this tab and saved application data, use **Past orders → Forget my data** and remain on the page until the Undo period ends. The mock server keeps its own in-process records until reset.

With the same development server and Chrome configuration described below, run `npm run check-customer`. The synthetic journeys cover the two languages, retries and T1–T8 with the T2 quantity and note adaptation. See `test-results/customer.json` for the generated audit when run. Human sessions require separate evidence.

## Gate B component gallery

Run `npm run dev`, then open [English](http://localhost:3000/en/dev/components) or [Urdu](http://localhost:3000/ur/dev/components) on the same computer. Use the preview selector to move between the sample menu, staff board and feedback states. The sample item supports quantity, removal, Undo and a read-only cart sheet. The display settings are saved on this device. No order is created. Production uses a not-found guard for these routes.

For the browser checks, start the development server with `npm run dev -- --hostname 127.0.0.1 --port 3000` and run `npm run check-targets` in another terminal on a machine with Google Chrome. The checks use isolated browser contexts and write results to ignored `test-results/gallery.json`. Stop the dev server before running a production build in the same directory.

## Quality & Verification Commands

| Command | Purpose |
|---|---|
| `npm run typecheck` | Strict TypeScript (`noUncheckedIndexedAccess`, zero `any`) |
| `npm run lint` | ESLint (`no-explicit-any: error`) |
| `npm run test` | Vitest unit & route-handler contract tests |
| `npm run validate-menu` | Validates `src/data/menu.seed.ts` (Appendix A.3 rules) |
| `npm run check-i18n` | Verifies EN/UR key parity and Urdu review tracking |
| `npm run check-contrast` | Measures WCAG contrast ratios across Light, Dark, and High Contrast tokens |
| `npm run check-shared` | Two production instances, real local Redis, concurrent requests, seed and reset |
| `npm run check-shared -- --browsers` | Shared checks plus bilingual Chrome journeys, including slow item navigation and stock and price changes |
| `npm run check-study` | Facilitator and paired participant, consent, counters, downloads, reset and sign-out |
| `npm run check-polish` | Information page, T9 subtotals and absence of unpaired study requests |
| `npm run check-performance` | Mobile Lighthouse LCP and CLS, synthetic INP, script gzip sizes and offline search |
| `npm run sus-score -- <ten responses>` | Enter ten values from 1–5 in order. Use a dash for any skipped answer. |
| `npm run check-staff` | Synthetic tablet T10, customer polling, keyboard navigation, availability Undo, axe, target geometry and logout |
| `npm run check-customer` | Synthetic EN/UR browser journeys, axe and geometry checks against the demo |
| `npm run check-targets` | Development gallery checks for axe, control sizes/gaps, overflow, focus, Undo and locale changes |
| `npm run build` | Next.js production build check |
| `npm run check-built-locales` | After building, verify generated EN/UR direction, zoom settings and demo notices |
