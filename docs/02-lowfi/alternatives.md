# Phase 2 — Risky Decision Alternatives & Urdu Font Check (`P2 Low-Fidelity`)

**Requirement (`MASTER_BRIEF.md` §17.1 & §8.2):** Prototype alternatives for up to three risky IA/layout decisions and test Urdu font legibility (`Noto Nastaliq Urdu` vs `Noto Naskh Arabic` per `ASM-06`) with real customers and the manager before freezing P3 high-fidelity specs. No preference result is recorded yet (`⟦TO BE TESTED IN P2 SESSIONS⟧`).

---

## Decision 1 — Category Navigation (`F2`, `FR-03`, `NFR-05`)

**Context from P1:** `INT-02` hit an empty corporate-catering category; `INT-05` & `INT-07` needed uncluttered plain wording and clean TalkBack navigation (`BASE-02` showed 7+ uneven chips scrolling off-screen with a `24 × 24 px` chevron). Verified categories from Proposal Figure 2: `Some What Special Pizza`, `Stuff Crust Pizza`, plus pending `[OWNER MENU PENDING]` chips (`Special Pizza`, `Traditional Pizza`, `Fries`, `Rolls and Wraps`, `Oven Baked Wings`).

### Option 1A — Flat Sticky Anchor Chips + `"All categories"` Sheet *(Baseline Evolution)*
```text
[ Some What Special Pizza ] [ Stuff Crust Pizza ] ... [ All categories (v) ]
```
- **Pros:** Fewer taps (`1` tap to switch categories); matches Foodpanda horizontal mental model (**Jakob's Law**).
- **Cons:** When pending categories (`Fries`, `Wings`, etc.) are added by the owner, > 4 chips still overflow `390 px` width cleanly or require tapping `"All categories"` / chevron for `TalkBack` users.

### Option 1B — Grouped Top-Level Switcher (`Pizza Tiers` vs `Sides & Extras`) + Search Bar
```text
[ Search pizza, fries... ]  (Popular badge items first)
Tier Switch: [ All ] [ Pizza Styles (v) ] [ Sides & Wings ]
```
- **Pros:** Reduces horizontal scroll clutter and explains confusing pizza tier names (`Some What Special` vs `Stuff Crust` — addressing `§2.2` candidate problem) using progressive disclosure (**Hick's Law**); short vertical list improves TalkBack swipe predictability (`INT-07`).
- **Cons:** Adds `1` extra tap inside `Pizza Styles` if the customer already knows the exact sub-category.

- **P2 Comparison Protocol:** Test first-click speed & Think-Aloud comprehension on `Behari Kabab Pizza (Rs 1,350)` and `Kabab Crust Pizza (priceTBC)` in `EN` and `UR` (`feedback-session-guide.md` Task A). **Selected option:** `⟦TO BE DECIDED AFTER P2 FEEDBACK⟧`.

---

## Decision 2 — Item Customisation (`F4`, `FR-04`, `NFR-01`, `NFR-05`)

**Context from P1:** `OBS-13` & `BASE-04` showed TalkBack focus issues and `"Unlabeled"` button traps on overlays; `INT-05` & `INT-06` need larger text (`150%` step + `200%` zoom) without clipping a sticky CTA; `menu.seed.ts` has unconfirmed option groups (`⟦CONFIRM WITH MANAGER⟧`).

### Option 2A — `90dvh` Bottom Sheet (`vaul` Dialog) with Sticky Price CTA
```text
+--------------------------------------+  <- dimmed backdrop (Esc / Close >=48px)
| Behari Kabab Pizza          [X Close]|
| [Option groups pending owner confirm]|
| Note (e.g., extra spicy? 0/140): [  ]|
| [ - ]  1  [ + ]   [ Add · Rs 1,350 ] |  <- sticky footer
+--------------------------------------+
```
- **Pros:** Keeps scrolling context of the menu behind the sheet; fast thumb reach for one-tap dismiss (**Fitts's Law**).
- **Cons:** At `150%` text size + `200%` zoom + mobile soft keyboard inside the Note input, fixed `90dvh` drawers can compress the scrollable middle area unless tested carefully, and TalkBack focus trapping must strictly isolate background cards.

### Option 2B — Dedicated Route / Full-Height Item View (`/menu/:id`)
```text
[< Back to Menu]   Behari Kabab Pizza
| [Img / Icon]   Rs 1,350              |
| Options [CONFIRM WITH MANAGER]       |
| Item note: [                       ] |
| [ Add to cart · Rs 1,350      >=56px ]|
```
- **Pros:** Zero modal-trap or background-scroll bleed under TalkBack (`INT-07`, `OBS-13`), spacious vertical layout at `150%` font scale (`NFR-01`), and browser Back works natively (**Heuristic 3**).
- **Cons:** Full route change feels slightly heavier on Repeat browsing than an in-place sheet.

- **P2 Comparison Protocol:** Ask Urdu/low-vision/TalkBack & general participants to configure an item with an item note (`FB-LF-xx`). **Selected option:** `⟦TO BE DECIDED AFTER P2 FEEDBACK⟧`.

---

## Decision 3 — Checkout & Order Review Layout (`F5`, `FR-01`, `FR-07`, `NFR-05`)

**Context from P1:** `BASE-04` revealed forward TalkBack navigation skipping `"Confirm Order"` and unannounced invalid-phone errors; `OBS-07` abandoned disabled kiosk `Takeaway`; `INT-06` & `OBS-12` showed Block/Gate/Landmark entry needs `> 30` chars; `INT-02` needed bulk notes (`"for the meeting"`).

### Option 3A — Single-Screen Continuous Review (`MASTER_BRIEF` §9 `F5` Baseline)
```text
[1] Items + Edit / Delete (Undo) + Shared Order Note
[2] Fulfilment Switch: ( ) Delivery   ( ) Takeaway
[3] Name + PK Phone (+ Structured Sector/Block + Gate/Landmark Note if Delivery)
[4] Cash on delivery / at counter | Summary | [ Place order >= 56px ]
```
- **Pros:** Mirrors a phone read-back checklist on one scrollable page (`INT-05`), eliminates wizard state ambiguity, zero hidden steps before seeing fees + grand total (`FR-02`, `FR-07`).
- **Cons:** Long vertical scroll under `150%` text scaling can push `Place order` far below TalkBack initial focus (`BASE-04` skipped-focus risk if heading hierarchy & sticky CTA are weak).

### Option 3B — 2-Step Guided Checkout (`Step 1: Cart, Mode & Shared Notes` → `Step 2: Contact, Block/Gate & Cash Confirm`)
```text
Step 1 of 2: Items + Shared Note + [Delivery / Takeaway] -> [ Next: Details ]
Step 2 of 2: Name + Phone + Block/Gate Note + Grand Total -> [ Place order ]
```
- **Pros:** Shorter focus list per step for `1–2/5` confidence (`INT-05`, `INT-07`) and cleaner TalkBack announcement order (`Contact` + `Confirm` isolated from item list).
- **Cons:** Adds `1` extra tap/navigation transition; customer cannot edit an item quantity and address on the exact same viewport without stepping back to Step 1.

- **P2 Comparison Protocol:** Walk through `SC-01` (H-13 delivery with gate note) & `SC-02` (TalkBack + invalid phone correction) across Options 3A and 3B. **Selected option:** `⟦TO BE DECIDED AFTER P2 FEEDBACK⟧`.

---

## 4. Urdu Typography Preference Probe (`ASM-06`, §8.2, `INT-07`, `BASE-04`)

**Current Figma limitation (2026-12-18):** U1 uses actual Noto Nastaliq Urdu; U2 is explicitly a Noto Sans Arabic stand-in because Noto Naskh was unavailable in the inspected runtime. Use actual Naskh before running the proposed comparison, or formally revise the comparison in ADR-0002. A stand-in preference must not be reported as a Naskh result. “Verified copy” below means copied from the project data, not native-language approval.

Participants who read Urdu (`INT-03`, `INT-05`, `INT-07` profile + Urdu team reviewers) compare two unstylised sample cards rendering verified strings from `ur.json` and `menu.seed.ts`:

- **Candidate U1 — Noto Nastaliq Urdu (`line-height ≥ 1.9`, stepped slightly larger):**
  - Sample heading/item: `بن اینڈ کرسٹ` · `سم واٹ اسپیشل پیزا` · `بہاری کباب پیزا — Rs 1,350`
  - Sample action/error: `اپنا آرڈر چیک کریں` · `نقد ادائیگی (ڈیلیوری پر یا کاؤنٹر پر)` · `آرڈر بھیجیں`
- **Candidate U2 — Noto Naskh Arabic (`line-height ~1.5–1.65`, compact metrics):**
  - Identical verified copy (`ur.json`, `menu.seed.ts`) tested for **icon overlap (`BASE-04`)**, small deal readability (`INT-06`), and zero clipped tall diacritics/strokes inside `≥ 48 px` buttons.

- **Recording Rule:** Record customer choice and any legibility/overlap notes in `feedback-log.md` (`FB-LF-xx`) and log the final P2 decision in `ADR-0002` after P2 testing. Current status: `⟦UNDECIDED — PENDING P2 URDU PARTICIPANT TEST⟧`.
