# Phase 1 — Grounded User Scenarios

**Status:** **Conditional P1 Close Approved (`2026-12-16`)** from [`synthesis.md`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/docs/01-requirements/synthesis.md) and [`personas.md`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/docs/01-requirements/personas.md) (`n=6` included interviews, `n=9` included observations, `BASE-01`–`BASE-04`; **open `-1` observation shortfall, H-12/H-13 validation limits, and unreported `BASE-04` fields remain carried forward**).

---

## SC-01 — Late-Evening H-13 Delivery Check, Dark Mode & Block/Gate Note (`Persona A`, `INT-01`, `INT-03`, `INT-06`, `OBS-06`, `OBS-12`, `BASE-01`–`03`)

- **Persona & Evidence:** Persona A (Delivery Convenience & Gate-Handoff Customer, `18–35`, confidence `4–5/5`; `INT-06` H-13 residential, `INT-01`/`INT-03` H-12 campus, `OBS-06`, `OBS-12`, `BASE-01`–`03`).
- **Context:** Ordering in the evening (`21:30–22:00`), the customer needs to know immediately whether Bun N Crust H-13 is open, whether riders can enter their security gate or require outside handoff, what delivery costs, and wants comfortable dark mode for evening reading (`INT-01`, `INT-03`, `INT-06`, `OBS-06`). Previously, the site blocked entry behind two gates, hid the Rs 100 fee (`BASE-02`, `BASE-03`), showed `"closed"` until `11 p.m.` (`INT-03`, `OBS-06`), lacked Block/Gate Number fields (`INT-06` only entered `"H-13"`), sent no confirmation email (`INT-06`), and truncated long H-13 addresses at counter POS (`OBS-12`).
- **Goal:** Switch on Dark mode quickly (`FR-10`), check open hours/fee/gate policy upfront (`FR-02`), read deal inclusions clearly (`FR-03`, `FR-04`), submit an H-13 delivery order with full Block/Gate/Landmark details & tracking (`FR-07`, `FR-08`) without an OTP barrier.
- **Steps:**
  1. Open `/` — lands directly on the H-13 menu (`FR-01`) showing accurate `Open Now` hours, `30–45 min` ETA, delivery fee, `Cash on Delivery`, and security-gate handoff note (`FR-02`).
  2. Open Accessibility sheet (`≤ 2` taps) and select `Dark` theme (`FR-10`, `NFR-02`), then browse readable deal cards (`≥ 14 px`, `FR-03`) and select options cleanly (`FR-04`).
  3. Tap `View cart` (`FR-05`), enter contact + structured Block/Sector and full `> 30`-char Landmark / Gate Number handoff note (`FR-07`, `NFR-09`), and place order with `0` Email OTP (`FR-07`).
  4. Inspect on-screen order confirmation code/summary and track staged status (`Order received` → `confirmed` → `preparing` → `out for delivery`, `FR-08`).
- **Success Criteria:** Hours, fee, and gate-entry note identified before cart commit (`FR-02`); Dark mode readable without contrast failures (`NFR-02`); complete gate/landmark note preserved past `30` chars (`FR-07`, `NFR-09`); confirmation summary & live stage visible (`FR-08`).

---

## SC-02 — H-13 Low-Vision Android TalkBack & Urdu RTL Ordering (`Persona B`, `INT-05`, `INT-07`, `OBS-13`, `BASE-01`–`04`)

- **Persona & Evidence:** Persona B (Older, Low-Vision [TalkBack / Larger-Text] & Phone-Fallback Customer, `50–60`, confidence `1–2/5`, Urdu; `INT-07` H-13 low vision/TalkBack, `INT-05` glasses/larger text, `OBS-13` TalkBack Checkout failure, `BASE-04` Galaxy A54 TalkBack check, `BASE-01`–`03`).
- **Context:** On the current website with Android TalkBack on, buttons read `"button"` or `"Unlabeled"` blocking Add to Cart (`INT-07`), Checkout reads `"Unlabeled, double tap to activate"` and fails until staff turn TalkBack off (`OBS-13`), Urdu breaks layout instead of switching RTL (`INT-07`, `BASE-04`), `"Confirm Order"` focus is skipped and invalid-phone errors stay silent (`BASE-04`), and small/grey copy plus a buried phone number push users to abandon online ordering (`INT-05`, `INT-07`, `BASE-02`).
- **Goal:** Switch to clean Urdu RTL (or high-contrast larger text), hear meaningful TalkBack names on menu cards, Add to Cart, Cart stepper/Undo, and Checkout, fix an invalid-phone error spoken via TalkBack, and place a Cash on Delivery order (or reach the prominent top `"Call"` control in 1 tap) **without turning TalkBack off**.
- **Steps:**
  1. Open Accessibility/Language sheet (`≤ 2` taps), enable **اردو** (`RTL`) + larger text / High-contrast (`FR-10`, `NFR-01`–`03`, `NFR-07`), verifying zero overlapping icons (`BASE-04`).
  2. Navigate cards with TalkBack swipe/focus: hear item name + price + plain description (`FR-03`) and double-tap a cleanly labelled `Add to cart` `<button>` (`FR-05`, `NFR-05`).
  3. Open `View cart` (`NFR-05`), remove an item and hear/activate **واپس کریں (Undo)** within `≥ 8 s` (`FR-05`), or test submitting an invalid phone number and hear the inline error announcement immediately (`NFR-05`).
  4. Verify COD summary and activate the labelled `Place order` button (`FR-07`, `NFR-05`) — or locate the prominent header `Call` button immediately (`FR-09`).
- **Success Criteria:** Zero `"Unlabeled"` buttons across Menu, Cart, and Checkout (`NFR-05`); spoken error announcement on invalid phone (`NFR-05`); zero RTL icon overlaps (`NFR-07`); order completed end-to-end with TalkBack active (`OBS-13` eliminated) or `Call` reached at the top without scrolling (`FR-09`).

---

## SC-03 — Meeting / Bulk Order with Shared Note, Takeaway Clarity & Receipt Summary (`Persona C`, `INT-02`, `OBS-07`, `OBS-09`, `BASE-02`)

- **Persona & Evidence:** Persona C (Faculty / Meeting Bulk-Order Coordinator, `36–49`, confidence `3/5`, English; `INT-02` H-12 department meeting, `OBS-09` urgent meeting tablet note, `OBS-07` disabled kiosk Takeaway).
- **Context:** Ordering `15` items for a group meeting (`INT-02`, echoed by `OBS-09`). Previously the coordinator encountered an empty catering section, had to type `"for the meeting"` on every item because no shared note field existed, phoned afterwards to verify kitchen receipt, and received no invoice (`INT-02`). Meanwhile, in-store Takeaway users faced disabled `Takeaway` behind a forced delivery address (`OBS-07`).
- **Goal:** Pick items from populated categories, add a shared meeting instruction once across all items, choose Delivery or Takeaway cleanly, and print/save an itemised confirmation summary without needing a verification call.
- **Steps:**
  1. Browse populated menu categories (`FR-03`) and add multiple items/quantities (`FR-04`, `FR-05`).
  2. In Review (`FR-07`), enter `"For the meeting — call on arrival"` once in the shared order-level note box (`FR-06`) (optionally using `"For whom"` tags if attendees want split subtotals, `FR-13`).
  3. Toggle between `Delivery` (building/landmark instructions, `FR-07`) and `Takeaway` (`0` address gate, `FR-01`) smoothly, then tap `Place order` (`NFR-09`).
  4. View the Confirmation screen echoing order code, itemised lines, saved shared notes, and print/save receipt action (`FR-08`, `FR-14`).
- **Success Criteria:** Shared instruction entered once and echoed on Confirmation (`FR-06`, `FR-08`); `Takeaway` never blocked or disabled (`FR-01`); zero follow-up verification calls needed (`INT-02`).

---

## SC-04 — Counter Staff Syncing Evening Hours, Untruncated H-13 Notes & Recovering Flows (`Staff`, `OBS-02`–`04`, `06`–`07`, `09`–`10`, `12`–`13`)

- **Persona & Evidence:** Secondary Staff Persona (`OBS-02`, `03`, `04`, `06`, `07`, `09`, `10`, `12`, `13`).
- **Context:** Staff handling split phone, Foodpanda tablet, counter POS, and kiosk traffic previously corrected wrong `"closed"` web status calls (`OBS-06`), copied truncated `> 30`-char H-13 addresses onto sticky notes (`OBS-12`), applied manual POS discounts (`OBS-04`), re-entered abandoned kiosk Takeaway orders (`OBS-07`), gave verbal gate directions (`OBS-03`, `09`), and disabled TalkBack on a customer's phone to finish Checkout (`OBS-13`).
- **Goal:** Keep customer `Open/Closed` accurate from Staff Settings, read complete untruncated H-13 landmark/gate notes on tickets, advance order statuses cleanly in `≤ 2` taps, and avoid counter rescues for Takeaway or TalkBack.
- **Steps:**
  1. Sign into `/staff` via PIN (`FR-11`) and verify store toggle shows `Open` (updating customer menu status badge immediately, `FR-02`, `FR-11`).
  2. Inspect a new H-13 delivery ticket where the full Block / Gate Number / Landmark handoff note (`> 30` chars) renders untruncated in a high-contrast callout (`FR-06`, `FR-11`, `NFR-02`, `NFR-09`).
  3. Advance status `Confirm` → `Start Preparing` in `≤ 2` taps with idempotent pending lock (`FR-11`, `NFR-09`), updating customer tracker (`FR-08`), and toggle an out-of-stock item `Sold out` (`FR-11`).
- **Success Criteria:** Storefront status matches Staff toggle (`OBS-06`); full landmark note displayed without `30`-char truncation or sticky note (`OBS-12`); ticket advances in `≤ 2` taps (`FR-11`).
