# P4 Gate D · Staff console and customer updates

19 December 2026 · Local working tree based on `99ed5bc`. Gate C was approved on 19 December. Gate D was approved on 20 December. See section 7 for the later CI result.

## 1. Done

| Area | Files | What to review |
|---|---|---|
| Staff access | `src/app/[locale]/staff/`, `src/components/staff/{access,login,console}.tsx`, `src/lib/server/staff-session.ts` | Masked PIN, touch keypad, role checks, sign-out, language and display controls, keyboard shortcuts |
| Order board | `src/components/staff/{board,shared}.tsx`, `src/app/api/staff/orders/` | Three lanes, full instructions, search, history, status changes, estimated times, cancellation with a reason and Undo |
| Operations | `src/components/staff/{menu,today}.tsx`, `src/app/api/staff/{menu,settings,metrics}/` | Availability, open or closed status, manager settings and Karachi daily totals |
| Customer updates | `src/stores/customer.ts`, `src/components/customer/shared.tsx`, `src/lib/{api/staff,server/repo,server/revisions}.ts`, `src/types/staff.ts` | Polling, staff edits, duplicate requests, stale updates and public tracker privacy |
| Verification | `tests/unit/{staff-routes.test.ts,staff-ui.test.tsx,customer-routes.test.ts}`, `scripts/{check-staff,check-targets,check-built-locales}.ts`, `.github/workflows/ci.yml` | Synthetic orders, EN/UR markup, build and browser checks |

Follow the [staff demo instructions](../../README.md#gate-d-staff-demo) to try both roles with temporary credentials. Use synthetic data only. The [architecture](architecture.md) lists the routes. The [decision register](../hci-traceability.md) covers TR-045–052 and the [assumptions](../assumptions.md) cover ASM-20–23.

## 2. Evidence status

The tests use synthetic fixtures. A staff member still needs to perform T10 on a tablet, including reading a long handoff note and checking the customer tracker. Native Urdu, TalkBack and manager review remain open. The P1 sample remains six interviews and nine observations. The tenth eligible observation, private references, independent design and heuristic reviews, and real-customer testing remain outstanding. No new human evidence was collected.

## 3. Decisions and rationale

- Counter and manager can operate orders, availability and the manual open flag. Only managers edit demo prices, hours, delivery zones and estimate defaults. Unconfirmed prices stay locked. Hours never schedule an automatic closure.
- The three lanes group related stages while preserving separate customer statuses. A status change closes an outdated ticket form. Completion and cancellation wait ten seconds on the board for Undo. Leaving the board before expiry abandons the request. Menu and settings changes apply immediately and Undo sends a revision-checked edit.
- A pickup range appears as a suggestion on the staff estimate form. The customer sees it only after an explicit estimate update. A normal advance leaves an unconfirmed pickup estimate blank.
- Visible customer pages check for changes every four seconds. A slow read can finish before another timer request starts. A price or fee change requires a new review. A public tracker omits private notes, contact details and the address.
- The signed session expires after eight hours. Five failed PIN checks in a minute pause login across the demo process. The menu audit holds at most 500 changes. The mock provider and its sessions reset with the process.

## 4. Checks run

Node 22.22.1. Local checks on 19 December 2026 used the uncommitted working tree based on `99ed5bc`. TypeScript, ESLint and `git diff --check` passed. The following results came from `npm run check:all`:

```text
Test Files  11 passed (11)
Tests  95 passed (95)
validate-menu PASS: 2 categories, 7 items (4 active, 3 priceTBC), 0 warnings.
check-i18n PASS: 235 keys matched between en.json and ur.json (Urdu native review status: needs_review).
check-contrast PASS: 60 token pairs verified across light, dark, and hc themes.
```

The final production build and `npm run check-built-locales` also passed after the routing adjustment and verification fixes below:

```text
 ✓ Compiled successfully in 6.6s
 ✓ Generating static pages (24/24)
/en PASS (ltr, viewport, demo configuration, seven menu items, customer routes, display controls, production gallery guard, no pre-rendered staff sessions)
/ur PASS (rtl, viewport, demo configuration, seven menu items, customer routes, display controls, production gallery guard, no pre-rendered staff sessions)
```

All staff pages (`/[locale]/staff`, `/login`, `/orders`, `/menu`, `/settings`, `/today`) built as dynamic (`ƒ`) server-rendered routes.

All three Chrome browser suites passed against an isolated local `next dev` server with ephemeral synthetic credentials (`test-results/gallery.json`, `test-results/customer.json`, `test-results/staff.json`):

```text
check-targets PASS: 44 gallery checks including axe and target geometry.
check-customer PASS 20 samples
check-staff PASS 14 samples
```

Two issues caught during the initial `check-customer` run (17/20) were fixed and re-verified:
- `en/T5-details` and `ur/T5-details` flagged horizontal content overflow on `#gateNote` because it rendered as a single-line `<input>`. Changed `gateNote` in `src/components/customer/checkout.tsx` to `<textarea rows={3}>`.
- `en/T5-review` (and on re-run `ur/T5-review`, then `en/T8-150-percent-and-language`) hit a transient Next.js 15/React 19 dev-mode `document-title` axe violation during client navigation. Added a 5-second `document.title` wait in `scripts/browser-audit.ts` before `axe` runs (still fails if a page truly lacks a title) and added `waitForURL` before auditing the review route in `scripts/check-customer.ts`.

The unit/integration tests exercise both fulfilment modes through the clients and in-process handlers. Two writes against one settings version returned one success and one conflict. Changing a fee from Rs 100 to Rs 125 invalidated a synthetic delivery quote. Restoring stock and the fee returned the quote to Rs 2,800 without creating an order.

## 5. Risks and blockers

- Browser verification ran in local headless Chrome against `next dev` with synthetic data; physical tablet/phone usability (`T10`), real TalkBack screen-reader testing, print output verification, and hosted GitHub Actions CI remain unverified.
- Simultaneous sessions must share one process. A shared deployment still needs durable storage (e.g. Redis), atomic writes, and a review of staff access and retention. No hosted CI run, production deployment, commit, push, tag or Figma changes were made.
- Native Urdu review (235 `needs_review` keys), manager confirmations, independent human HE #1 / Alok review, the P1 observation shortfall (`9` vs `≥ 10` team target), and real-customer P5 testing remain open.

## 6. Next step

Review Gate D results and approve to proceed to Gate E (facilitator mode `/test` and `/api/test`), plus remaining deployment/human tasks (`/info`, shared Redis storage, hosted CI, physical tablet/TalkBack checks, and P5 testing).

## 7. Approval

The user approved Gate D on 20 December 2026. [Hosted CI](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50582959789) passed on 9497d69. This supersedes the earlier local-only status and authorizes Gate E.
