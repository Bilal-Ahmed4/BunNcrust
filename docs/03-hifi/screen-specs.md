# P3 screen specifications and coverage

## R1 update — 2026-12-19

[Separate R1 page](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30) now contains the preferred full-page item and two-step delivery/takeaway flows in English/Urdu. Menu stays the direct entry; grouped browsing is optional. The original inventory below describes the preserved early study version, not proof that every copied R1 sample is complete. Exact source/copy mapping and native-action audit: `review/2026-12-19/`. [Decisions and limits](feedback-analysis-2026-12-19.md).

| R1 path | Frame IDs |
|---|---|
| English direct menu / categories / full item | 146:31 / 146:92 / 146:166 |
| Delivery details → final review → tracker | 146:246 → 146:308 → 146:336 |
| Takeaway details → final review → tracker | 148:30 → 148:92 → 148:120 |
| Urdu menu / item / settings | 146:646 / 148:179 / 149:38 |
| Urdu delivery details → review → tracker | 146:694 → 148:213 → 146:744 |
| Urdu takeaway details → review → tracker | 148:241 → 148:291 → 148:319 |

Selected item names and fulfilment choice use native prototype variables. Quantities remain a single-item sample; form entry/validation, actual dynamic cart/pricing, full settings, cancellation, print and staff transitions remain incomplete/unverified. Copy and prototype state are not implementation evidence.

Date: 2026-12-18. Existing Figma draft inspected through the connector. **A screen's presence does not establish functional completeness.**

## Existing screens

| Node | Screen | Size (design px) |
|---|---|---|
| [25:4](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-4) | P3-S01 · Menu Discovery (Option 1A · Light) | 390 × 844 |
| [25:79](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-79) | P3-S01B · Category Nav Alt 1B (UNDECIDED) | 390 × 844 |
| [25:144](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-144) | P3-S02 · Item Customisation Sheet (Option 2A) | 390 × 844 |
| [25:183](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-183) | P3-S02B · Item Customisation Full Page (Alt 2B) | 390 × 844 |
| [25:228](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-228) | P3-S03 · Display, Contrast & Language (F7/F8) | 390 × 844 |
| [25:278](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-278) | P3-S04 · Review & Guest COD Checkout (Option 3A) | 390 × 1180 |
| [25:350](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-350) | P3-S04B · Two-Step Checkout Alt (3B) | 390 × 844 |
| [25:394](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-394) | P3-S05 · Order Confirmation & Tracker (F5) | 390 × 844 |
| [25:440](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=25-440) | P3-S06 · Past Orders & 1-Tap Reorder (F6) | 390 × 844 |
| [26:4](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-4) | P3-S01-Loading · Skeleton Shimmer | 390 × 844 |
| [26:53](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-53) | P3-S01-Closed · Store Closed Guard | 390 × 844 |
| [26:84](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-84) | P3-S01-SoldOut · Sold-Out & Price TBC | 390 × 844 |
| [26:129](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-129) | P3-S01-Offline · Network Offline Banner | 390 × 844 |
| [26:157](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-157) | P3-S01-Empty · Empty Search & Bag | 390 × 844 |
| [26:188](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-188) | P3-S04-Error · Validation & Error Summary | 390 × 844 |
| [26:224](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-224) | P3-T-Dark · Menu Discovery (Dark Mode) | 390 × 844 |
| [26:269](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-269) | P3-T-HighContrast · Checkout (HC >=7:1 Spec) | 390 × 844 |
| [26:304](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-304) | P3-T-Scale150 · 150% Text Scale Reflow | 390 × 844 |
| [26:336](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-336) | P3-S01-UR · Menu Discovery (Urdu RTL) | 390 × 844 |
| [26:397](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-397) | P3-S04-UR · Checkout (Urdu RTL) | 390 × 844 |
| [26:438](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=26-438) | P3-S05-UR · Tracker (Urdu RTL) | 390 × 844 |
| [27:4](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=27-4) | P3-F10-Login · Staff PIN Sign-In (/staff) | 1024 × 768 |
| [27:55](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=27-55) | P3-F10-Board · Live Orders Queue (/staff/orders) | 1024 × 768 |
| [27:101](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=27-101) | P3-F10-Availability · Availability & Hours (/staff/menu) | 1024 × 768 |

The English review is 390 × 1180; most customer screens are 390 × 844. Standardize the review viewport and inspect the prototype on an actual phone. Scroll containers exist on menu, checkout, and tracker; a screenshot of the initial viewport cannot prove scrolling works in a Maze import.

## Required behaviour and current limits

| Area / requirements | Required specification | Current evidence and action |
|---|---|---|
| Menu, FR-01–03, FR-09 | Menu first, search, populated categories, clear status, Call | Menu present. Search/Call behaviour unverified; category alternatives undecided. Malai Add currently navigates to the Behari detail frame: fix before testing that task. |
| Item, FR-04, FR-06 | Explicit required/optional modifiers, live price, note, quantity | Item views present. Modifier data await manager. Quantity controls have no native interactions in inspected sheet. |
| Cart/review, FR-05–07 | Editable items, removal and ≥8-second Undo, shared note, fee and total before submit | Review present; Edit has no native interaction. No complete interactive removal/Undo/shared-order-note path verified. |
| Fulfilment, FR-01, FR-07 | Delivery fields; Takeaway hides address/fee; guest cash order | Both options drawn but have no native interactions. Build a Takeaway state and connect the switch before testing completion. |
| Confirmation/tracker, FR-08 | Itemised summary, full note, eligible cancel, status and ETA | Present as a static demo. Cancel/print controls have no native interactions. Live updates belong to implementation. |
| Accessibility, FR-10/NFR-01–07 | Language preserves activity; 4 text steps; System/Light/Dark/HC; reduced motion | Navigation to samples exists. System choice, state preservation, all text steps and reduce-motion interaction are incomplete/unverified. Figma does not establish TalkBack semantics. |
| History, FR-12 Should | Reorder into review, max five local orders, Forget my data | Single sample history exists. Persistence, price-change recovery and erasure are not demonstrated. |
| Staff, FR-11 | PIN, order advance, full notes, availability and open/closed | Three frames present. Accept/Mark ready have zero native interactions; authentication/toggles are not implemented by the mock screens. |
| Facilitator, F11 | Coded anonymous session logging/export | Low-fi specification exists. No dedicated P3 facilitator frame found. A Maze export does not automatically implement the facilitator feature. |
| Group/receipt, FR-13 Should/FR-14 Could | Optional per-person totals / print | Do after Must scope or explicitly defer with rationale. Do not silently mark completed. |

## State coverage required before P3 approval

| Screen family | Draft samples present | Missing or unverified states |
|---|---|---|
| Menu/search | Loading, closed, offline, no-match, price-pending/unavailable sample | Reachable true sold-out fixture distinct from unconfirmed price; functional search and no-match recovery; non-blocking fee/hours details |
| Item | Default sheet and full page | Required-unmet, max quantity, loading, error/retry, sold-out modifier |
| Cart/checkout | Delivery review; generic validation example | Takeaway switch, empty cart, remove/Undo, pending, retained-data error, price-changed, item-unavailable, out-of-zone, below-minimum, offline |
| Confirmation/tracker | Received timeline | Cancelled, terminal pickup/delivery variants, stale/error, not-found, loading |
| History/settings | History and appearance samples | Empty/error history, erasure, persist failure, System theme and state preservation |
| Staff | Login/board/availability | Invalid PIN/rate-limit, pending advance, updated board, empty/loading/error/stale/offline, cancel reason |
| Facilitator | Low-fi plan only | P3 frame or explicit scope decision; active/empty/export-error states |

## Copy and interaction contracts

- Keep demo messaging clear; orders are never sent to the kitchen during research.
- Unknown prices are **unconfirmed**, not automatically **sold out**. Treat actual availability separately.
- Hours, fee, minimum, ETA, zones and gate policy need manager confirmation; sample figures are not verified operations.
- Keep research alternatives and font-status explanations outside the customer flow.
- Preserve item, cart, fulfilment and locale state through settings and language navigation.
- Do not score typing, quantity changes, cancellation, validation or staff status tasks until their interactions exist.
- Native Urdu review is pending. U2 currently uses a Noto Sans Arabic stand-in; it cannot validate a Noto Naskh preference.
