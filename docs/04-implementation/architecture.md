# P4 · Structure and contracts

Updated 2026-12-20. [ADR-0001](../decisions/ADR-0001-architecture-and-stack.md) remains the stack decision. [ADR-0002](../decisions/ADR-0002-prototype-validation.md) and the user-approved [R1 page 146:30](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30) govern the customer flow. Gate C uses the Gate A contracts and Gate B controls. Gate D adds signed staff sessions and authenticated management routes.

## Route plan and conflicts

The locale prefixes are `/en` and `/ur`. The existing middleware handles `/`. The route group `src/app/[locale]/(customer)` adds no URL segment. The entry page, its /menu alias, the customer paths below, /orders and the six API handlers are active. The dev gallery has a production guard.

| R1 reference | Implementation contract | Decision on earlier records |
|---|---|---|
| 146:31, 146:92, 146:646 | Menu at the locale root. Grouping is optional. Store item IDs and line IDs independently of language. | Skip the former forced category or fulfilment choices. Empty research-only chips remain outside the live seed, even though the R1 categories sample lists pending groups. |
| 146:166, 148:179 | Full page at `/item/[id]`. Restore selected item, options, quantity and note on edit. | Supersedes FR-04 and §18.2 sheet wording. Retain option constraints and live pricing. |
| 146:246 → 146:308 → 146:336 and 148:30 → 148:92 → 148:120 | `/checkout` → `/checkout/review` → `/order/[id]`. Only the final action creates an order. Back returns to details. | Supersedes the single-screen wording in FR-07 and TR-010. Preserve the guest cash flow, edit path, long fields, removal Undo for ≥8 seconds and one final review. |
| 146:694 → 148:213 → 146:744 and 148:241 → 148:291 → 148:319 | Same routes and inputs in Urdu. A language change must preserve item, cart, mode and step. | Keep Western digits and Rs pending native review. Inter Latin 4.001 from the prior build is bundled with its OFL license. Arabic typography, Text size controls and themes are implemented. Native review, browser reflow and TalkBack remain open. |
| 146:462 and Appendix A | The catalog includes three non-orderable records for price inquiries. Interpret `priceTBC` before `available`. A zero sentinel is never a displayed price. | R1 permits an inquiry even when the price is missing. The item stays out of ordering. The disabled flag on a pending item makes no stock claim. |
| 148:120, 148:319 | Takeaway carries no address or fee input. Its receipt has a zero internal fee, omitted from the UI, and `etaMinutes: null` until confirmation. | The configured default pickup range is a demo setting, never a confirmed pickup time. Delivery times, zones, fees, hours, minimums, gate policy and cash availability remain ⟦CONFIRM WITH MANAGER⟧. |
| §7.2 | Customers cancel only from received or confirmed. Staff need a reason and may cancel any non-terminal order. | The explicit staff rule covers ready and out-for-delivery, which the short diagram omits. Align with the manager before operational use. |

R1 sample quantities, order codes and addresses illustrate the design. The implementation uses the selected records and generates its own IDs. See [screen coverage](../03-hifi/screen-specs.md) for incomplete prototype actions. No new feedback is inferred from these choices.

## Implemented boundaries

`src/lib/api/client.ts` validates JSON with the shared Zod schemas. The mock routes delegate to `MockProvider`. The local mode uses a process-wide memory repository. Redis mode gives each request its own validated copy of the shared state. Pricing and transitions live in `src/lib/pricing.ts` and `src/lib/order-state.ts`. All money is integer PKR.

| Endpoint | Input and result | Recovery or privacy |
|---|---|---|
| GET /api/health | Active mock provider, storage mode, demo and store state | Uncached 503 on missing configuration, expired seed, invalid state or storage failure. |
| GET /api/menu | MenuCatalog, ETag, conditional 304 and stale-while-revalidate | Recheck each line on submit. Never order a pending item or hotlink an image. |
| GET /api/store | Store, uncached | Show demo status alongside estimates. Never derive actual hours from placeholders. |
| POST /api/orders | UUID Idempotency-Key and CreateOrderInput. Returns private Order, 201 on first write, 200 on replay. | Retry the same normalized payload and key for 24 hours. A changed payload with a used key returns 409. Compare-and-insert prevents duplicate in-process writes. |
| GET /api/orders/[id] | PublicOrder, uncached | Poll every four seconds on a visible, nonterminal tracker. No contact, address, recipient tags, user notes or reasons. |
| POST /api/orders/[id]/cancel | Optional CancelInput, returns PublicOrder | Invalid transitions and stale status writes return 409. The mock order URL currently acts as a cancellation capability. Use synthetic data and do not share active order links. |

Delivery requires `address.sector` (zone ID), `line1` and `deliveryFeeSeen`. Optional block, landmark and gateNote support 160 characters each. Takeaway rejects address and deliveryFeeSeen. Both accept 140-character line notes and a separate 140-character orderNote. Changing modes must keep useful draft values locally and omit irrelevant fields when constructing the submission. Retain the private creation receipt for the customer's own summary. Public polling updates status without replacing that receipt.

The server recalculates each unit price and the delivery fee. On `PRICE_CHANGED`, show the returned old and current amounts and require fresh review. Never retry a changed order automatically. An unconfirmed price uses the §7.3 envelope with `VALIDATION`, `details.reason = price_tbc` and `error.PRICE_TBC`. A genuine unavailability change uses `ITEM_SOLD_OUT`. Map the message key through next-intl, keep form data on failure and offer an appropriate recovery.

## Gate D staff boundaries

The R1 reference for the staff area is 146:795, 146:838 and 146:876. The console uses the existing shell, theme, text sizes, language selector and accessible sheet. The extra Today, settings and command views follow the implementation brief. The login keypad keeps digits in LTR order in both locales.

| Method and path | Behaviour |
|---|---|
| POST /api/staff/login and /logout | Validate a configured demo PIN, issue a signed opaque HttpOnly session and revoke on sign-out. Same-origin JSON writes. No default credentials. |
| GET /api/staff/orders | Authenticated tickets including full notes. Supports status, active/history, q, sort, page and pageSize up to 100. The board filters locally to keep customer names out of query logs. |
| PATCH /api/staff/orders/[id]/status | UUID Idempotency-Key, optional expected status and ETA range, reason on cancellation. Require a valid state transition and compare current status at write. |
| PATCH /api/staff/menu/[itemId] | Availability, optional manager-only demo price, item revision check and role-based audit. Pending prices stay locked. |
| GET and PUT /api/staff/settings | Store representation and ETag. The UI sends If-Match. Counter may change the open flag only. Manager may edit demo hours, existing zone availability, fee, minimum and ETA defaults. Confirmation notes remain unchanged. |
| GET /api/staff/metrics | Today or last seven Karachi calendar days by creation date. Completed value includes applicable delivery fees. No real payments. |

Replay reservations for staff changes cover in-flight work and repeat results within 24 hours of a request or until demo expiry or reset. A duplicate key with different parameters is a conflict. The public tracker projection stays unchanged. Timing edits are estimates in minutes since creation. Staff can send the configured pickup range or a revised estimate through the ticket form. Advancing status alone preserves a null pickup estimate. The customer menu checks store and catalog changes every four seconds while visible. The timer skips a tick if the previous refresh is still running. Explicit retries and connectivity changes supersede older reads.

## Remaining boundaries

- Gate B/C use the validated `src/stores/prefs.ts` and `cart.ts` shapes with Zustand. See [Gate C](gate-c.md) for draft, receipt and retry boundaries. No contact or address in the cart schema. Keep order notes private, provide local erasure and never include them in analytics.
- Local memory mode uses process-local session, throttle, replay and audit state. Staff PIN administration remains server-side. Roles, rate limits and durations are project assumptions. See [Gate D](gate-d.md).

## Gate E study boundaries

- The unlinked dynamic `/[locale]/test` uses `GET/POST /api/test/session`. A server-only PIN unlocks a random four-hour HttpOnly session cookie scoped to `/api/test`. A new login replaces the previous access token. Five failed attempts in a minute block further attempts on this process. Missing PIN or explicitly disabled demo mode disables login.
- After consent confirmation, a private link supplies a code and a random token in the URL fragment. The participant tab removes the pairing parameters from the visible URL and isolates study drafts and recent orders. `POST /api/test/events` expects the token in a header, the matching code and a strict allowlist of signal fields. An ordinary menu tab needs no study requests. Logout invalidates the link. The session remains available to the next authorized facilitator until reset, expiry or loss of the backing store.
- Each isolated demo holds a single study. The facilitator polls each second and a visible participant tab reports presence every 2.5 seconds. Server receipt times define task duration. Late or lost events make counts approximate. Only finished sessions allow `GET /api/test/export` with the session ID and CSV or JSON format. Exports exclude pairing secrets and typed order content. See [Gate E](gate-e.md).
- In production, `public/sw.js` uses network-first fallback for query-free public menu navigations, the public catalog and Next static assets. It skips private and no-store responses, study and order APIs, and mutations. Checkout remains online. Revisit cache versioning and shared storage before deployment.
- Use shared Redis for multi-device rehearsals. Memory resets across processes. Production ignores fault-injection headers. Automated tests disable mock network effects. No private vendor calls or real payments. See [integration readiness](integration-readiness.md).


## Gate F shared storage

`src/lib/server/redis.ts` wraps the mock API and the staff page access check. Each request loads one versioned record at `bnc:v1:<namespace>`. Strict schemas validate the catalog, store, orders, idempotency entries, transitions, menu audit, staff access, facilitator state and request counters. AsyncLocalStorage isolates concurrent attempts. This approach fits a small class demo with a single active study. Each read transfers the full record and each write may replace it. The 2 MiB cap, bounded seed expiry (24 hours by default; 1–60 days when explicitly configured) and shared counters limit scale. See [release operations](release.md).

The write path compares the original revision and replaces the value in one Redis script, retaining the original expiry. A concurrent update causes a fresh read and re-evaluation, up to 12 attempts. The handler keeps changes private until the commit succeeds. Never use this retry mechanism for external side effects. No real point-of-sale operations run inside it. A missing or invalid record fails closed. There is no fallback to an independent store when Redis is selected.

Order submission allows 60 validated requests per minute per demo, including retries. Login counters allow five failures per minute for each portal. Counters use timestamps only. Login and logout, facilitator events, reset and replay share the same storage boundary. A facilitator reset clears order and study data while retaining operator access. The private reset command also invalidates staff and facilitator sessions.
