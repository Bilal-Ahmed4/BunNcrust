# P4 Gate C · Customer ordering

2026-12-19 · Local working tree based on `99ed5bc`. The user approved Gate B on 2026-12-19. Gate C implementation is available for review. Browser acceptance remains open.

## 1. Done

| Area | Locations | Scope |
|---|---|---|
| R1 entry and item | `src/app/[locale]/(customer)/`, `src/components/customer/{shared,menu,item}.tsx` | Direct menu at the locale root and /menu, optional categories, bilingual search, full item pages, option limits, quantity, kitchen note and sticky cart |
| Guest checkout | `src/components/customer/{checkout,review,summary}.tsx`, `src/components/cart/stepper.tsx` | Cart editing, exact removal Undo, validated cash details, long gate and order notes, one final review and explicit demo submission |
| Confirmation and history | `src/components/customer/{tracker,history}.tsx` | Code, private summary, estimated times, status steps, cancellation, print action, reordering, opt-in saved details and local erasure |
| State and appearance | `src/stores/customer.ts`, `src/lib/api/client.ts`, `src/components/layout/shells.tsx`, `src/styles/globals.css`, `src/data/messages/` | Zod-validated Zustand hydration, status refresh, display settings, navigation, prices and EN/UR copy |
| Checks | `tests/unit/customer.test.tsx`, `tests/unit/customer-routes.test.ts`, `scripts/{check-built-locales,check-customer,browser-audit,check-targets}.ts`, `.github/workflows/ci.yml` | Synthetic markup and state tests, in-process client and route checks, static HTML checks and browser scripts |

Reference [R1 page 146:30](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30) via the school account. The implementation follows the R1 sequence including 146:166, 146:246, 148:30, 146:694, 146:336 and 146:395. No Figma edits. See [architecture](architecture.md), [traceability](../hci-traceability.md) TR-040–044 and [assumptions](../assumptions.md) ASM-16–19.

## 2. Evidence status

P1 remains conditionally closed with six interviews and nine observations. The extra observation, H-12/H-13 applicability, missing private references and remaining device fields are open. R1 has user approval. Independent Alok and human heuristic review, native Urdu and TalkBack review, manager confirmations and customer retesting are outstanding. The Maze records concern earlier designs. No new human evidence was collected. P5 still requires at least five real customers using the implemented system.

## 3. Decisions

- Expose both demo zones and their sample minimums. Keep operating hours and security-gate rules unconfirmed. The header retains Call, with its unavailable-number explanation until a verified public number is configured. No menu images, sizes, extras or ingredients were invented.
- Use the full item route and two checkout steps in place of the earlier sheet and single-screen proposals. Takeaway omits address and fee from the UI and request. The pickup estimate stays unconfirmed. Delivery shows the fee and total before submission. Changes to a line price require acceptance and a new review. Server pricing remains authoritative.
- Keep the validated session in this browser tab. Retain the same input and UUID on an ambiguous network outcome. Retry is explicit. Editing is locked until the submission is resolved. The server replay guarantee covers the existing mock process for 24 hours. The pending state cannot recover a lost server process.
- In the original tab, retain the private receipt separately from the public response. Poll the visible tracker every four seconds until terminal. Delivery includes the state machine's ready-for-dispatch stage. Status does not progress by itself. The duration and Karachi clock range reflect a demo estimate from creation.
- Past orders stores at most five summaries without free text. Reorder adds new line IDs to any existing cart and goes through details and review. Address and contact retention on the device require opt-in. Erasure covers this tab and the local application keys, excluding mock server records. Undo restores removed lines. Cancellation requests and erasure wait for the ten-second timer, with hover, focus and page visibility pauses. Leaving the page before expiry abandons those requests.
- FR-13 group splitting remains deferred outside F1–F8. Print support is present but print output is unverified. No real payments, restaurant dispatch or POS integration.

## 4. Checks run

Used Node 22 and the existing dependencies. Ran `npm run check:all`, `npm run build`, `npm run check-built-locales` and `git diff --check`. TypeScript, ESLint and whitespace checks passed. The first static menu assertion saw only the Urdu loading fallback. Inspecting the generated document showed the menu in a later streamed segment. The revised check verifies all rendered markup after removing scripts.

```text
Test Files  9 passed (9)
Tests  66 passed (66)
validate-menu PASS: 2 categories, 7 items (4 active, 3 priceTBC), 0 warnings.
check-i18n PASS: 171 keys matched between en.json and ur.json (Urdu native review status: needs_review).
check-contrast PASS: 60 token pairs verified across light, dark, and hc themes.
✓ Compiled successfully in 9.2s
✓ Generating static pages (19/19)
/en PASS (ltr, viewport, demo configuration, seven menu items, customer routes, display controls, production gallery guard)
/ur PASS (rtl, viewport, demo configuration, seven menu items, customer routes, display controls, production gallery guard)
```

Next reported 147 kB first-load JS for the menu. Runtime performance remains unmeasured. The 21 additional tests include markup in both locales, long notes, mode isolation, removal and restoration, price changes, history limits, opt-in saving, erasure and one-order replay after a lost response. Four tests send the actual client requests to Next handlers in-process, then read and cancel orders using synthetic data. No socket or browser is involved in those tests.

## 5. Risks and open checks

- `npm run check-customer` stopped during Chrome launch with `setsockopt: Operation not permitted (1)`. Localhost binding failed with `listen EPERM: operation not permitted 127.0.0.1:3000`. No browser journey completed. Gate B gallery checks remain open too. No axe, measured control geometry, keyboard completion, timer behaviour, zoom, performance, real device or hosted CI pass is claimed.
- The browser suite exercises the synthetic T1–T8 sequence in both languages. T2 uses a quantity, note and total adaptation because the actual catalog has no confirmed modifiers. Synthetic modifier coverage and matching translation keys do not establish human comprehension, measured response times or native approval.
- The provider is in memory. Avoid live data or sharing active tracker links. Links can authorize cancellation while the order is eligible. Staff updates belong to Gate D. Cross-process storage remains open before a shared-device demo.
- The working copy of the traceability matrix had a duplicate README followed by TR-036–039. Restored historical TR-001–017 from Git, preserved Gate B rows and documented reconstruction limits. Original entries TR-018–022 and TR-030 could not be verified. TR-023–029 use feedback-log references. TR-031–035 are summaries whose individual ID assignments remain unverified.
- No commit, tag, push, deployment or evidence change. The ZIP and extracted folder remain untracked and private evidence remains ignored.

## 6. Next

Run the gallery and customer journeys using the [README commands](../../README.md#gate-c-customer-flow) or the configured CI job on the reviewed revision. Capture results, address findings and retain the browser gaps until measured. Gate D covers staff authentication, the board and operational controls. The facilitator, deployment, implemented-app study and final submission follow their own checkpoints.

## 7. Approval

The user approved proceeding to Gate D on 2026-12-19. Gate B and Gate C browser checks remain open. No human study or independent review is implied.
