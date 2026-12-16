# Phase 2 — Annotated Greyscale Wireframes (`P2 Low-Fidelity`)

**Design Grounding & Integrity Rules:**
- **Greyscale low-fi convention (`§17.1`):** Structural boxes, spacing, hierarchy, target boxes (`≥ 48 × 48 px` / `≥ 56 px` CTA), semantic roles, and TalkBack announcements only — final colours come from `tokens.css` in P3.
- **Zero invented menu/ops data:** All dish names, categories, prices, and store values come strictly from [`menu.seed.ts`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/src/data/menu.seed.ts), [`store.seed.ts`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/src/data/store.seed.ts), [`en.json`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/src/data/messages/en.json), and [`ur.json`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/src/data/messages/ur.json). Unknown items, descriptions, option prices, hours, and delivery rules are marked `priceTBC` or `⟦CONFIRM WITH MANAGER⟧`.
- **Urdu copy caveat (`ur.review-status.json`):** Urdu strings below are from verified `ur.json` / `menu.seed.ts` and carry `[NEEDS NATIVE URDU REVIEW]`.

---

## `WF-01` — Customer Menu-First Entry (EN LTR · `390 × 844`)

Covers `F1`, `F2`, `F3`, `FR-01`, `FR-02`, `FR-03`, `FR-09`.

```text
+------------------------------------------------------------------+
| [DEMO BANNER - high-contrast strip, concise]                     |
| Prototype for a university project — orders are not sent...      |
+------------------------------------------------------------------+
| [LOGO] Bun N Crust (H-13)        [Call 48x48] [Aa/UR 48x48] [🔍] |  <- S-03 & Call <= 1 tap
| [● Open now]  Hours: ⟦CONFIRM WITH MANAGER⟧   ETA: 30-45 min     |  <- Live sync w/ Staff F10
| [Cash on delivery / at counter] | Delivery H-13: Rs 100* [?]     |  <- Upfront fee & gate note
| *Fee/min (Rs 500) & security-gate policy: ⟦CONFIRM WITH MANAGER⟧ |
+------------------------------------------------------------------+
| [ Search pizza, burger, fries…                         ] (48px)  |
+------------------------------------------------------------------+
| <nav aria-label="Categories"> [All categories (48px)]            |
|  [Some What Special Pizza*] [Stuff Crust Pizza]                  |  <- Real <a href>, aria-current
|  (Pending owner menu: Special · Traditional · Fries · Rolls · Wings)
+------------------------------------------------------------------+
| Category: Some What Special Pizza                                |
| +--------------------------------------------------------------+ |
| | [Icon Placeholder] | Behari Kabab Pizza                      | |  <- Stretched <button> / link
| | [aria-hidden]      | [Plain description — PENDING OWNER]     | |     (no nested buttons!)
| |                    | Rs 1,350              [ + Add  48x48 ]  | |  <- TalkBack: "Add Behari..."
| +--------------------------------------------------------------+ |
| +--------------------------------------------------------------+ |
| | [Icon Placeholder] | Malai Boti Pizza                        | |
| |                    | [Plain description — PENDING OWNER]     | |
| |                    | Rs 1,350              [ + Add  48x48 ]  | |
| +--------------------------------------------------------------+ |
| +--------------------------------------------------------------+ |
| | [Icon Placeholder] | Kabab Crust Pizza (Stuff Crust Pizza)   | |
| |                    | [Sold out · Price to be confirmed]      | |  <- Disabled/muted badge
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
| STICKY BOTTOM BAR (>= 56 px, bottom-anchored, safe-area padding) |
| [ 1 item · Rs 1,350                      |   View cart  ->   ]  |  <- role="status" live update
+------------------------------------------------------------------+
```

**HCI, Fitts & Accessibility Annotations (`WF-01`):**
1. **Menu-First (`FR-01`):** Zero blocking Location (`H-13`/`G-10`) or Mode gates (`BASE-02`, `BASE-03` eliminated; `ASM-10` locks H-13).
2. **Upfront Operational Visibility (`FR-02`, `INT-01`, `03`, `06`, `OBS-06`):** Live Open/Closed syncs with Staff Console; ETA (`30–45 min`), COD cue, and H-13 delivery fee/gate handoff rule appear without blocking browse (`⟦CONFIRM WITH MANAGER⟧`).
3. **Prominent Header `Call` & `Aa/UR` (`FR-09`, `FR-10`, `INT-05`, `07`):** Dedicated `≥ 48 × 48 px` `Call the restaurant` (`tel:`) and Accessibility/Language controls sit at top-start/end (`≤ 1` tap, never buried in footer).
4. **TalkBack & Card Targets (`NFR-04`, `NFR-05`, `INT-07`, `BASE-04`):** Item cards use semantic stretched links/buttons with non-duplicate text (`≥ 14–16 px`, `NFR-03`); `+ Add` is an independent `48 × 48 px` `<button aria-label="Add Behari Kabab Pizza to cart">` (no `"Unlabeled"` buttons or `"Image, image"` placeholders).

---

## `WF-01-UR` — **Urdu RTL Screen 1**: Customer Menu (`dir="rtl"` · `390 × 844`)

Covers `F1`–`F3`, `F8`, `FR-01`–`03`, `FR-09`, `FR-10`, `NFR-07` (`INT-07`, `BASE-04` fixes). `[NEEDS NATIVE URDU REVIEW]`

```text
+------------------------------------------------------------------+
| یونیورسٹی پروجیکٹ کا پروٹوٹائپ — آرڈر ریسٹورنٹ کو نہیں بھیجے جاتے |
+------------------------------------------------------------------+
| [🔍] [Aa/EN 48x48] [کال 48x48]       بن اینڈ کرسٹ (<bdi>H-13</bdi>)|  <- Right-aligned start
| اندازاً وقت: <bdi>30-45 min</bdi>  |  [● ابھی کھلا ہے] [CONFIRM] |
| نقد ادائیگی (ڈیلیوری پر یا کاؤنٹر پر) | ڈیلیوری: Rs 100* [CONFIRM] |
+------------------------------------------------------------------+
| [ پیزا، برگر، فرائز تلاش کریں…                        ] (48px)  |
+------------------------------------------------------------------+
| [تمام اقسام]   [اسٹف کرسٹ پیزا]   [*سم واٹ اسپیشل پیزا]         |  <- Logical start RTL rail
+------------------------------------------------------------------+
| زمرہ: سم واٹ اسپیشل پیزا                                        |
| +--------------------------------------------------------------+ |
| | بہاری کباب پیزا                           | [آئیکن پلیس ہولڈر]| |
| | [سادہ تفصیل — مالک کی تصدیق باقی ہے]       |  [aria-hidden]   | |
| | [ + شامل کریں 48x48 ]    <bdi>Rs 1,350</bdi>|                  | |
| +--------------------------------------------------------------+ |
| +--------------------------------------------------------------+ |
| | کباب کرسٹ پیزا (اسٹف کرسٹ پیزا)            | [آئیکن پلیس ہولڈر]| |
| | [ختم ہو گیا · قیمت کی تصدیق باقی ہے]        |                  | |
| +--------------------------------------------------------------+ |
+------------------------------------------------------------------+
| [   <- کارٹ دیکھیں   |   <bdi>1</bdi> آئٹم · <bdi>Rs 1,350</bdi> ]|  <- Sticky CTA (>= 56px)
+------------------------------------------------------------------+
```

**Urdu RTL & TalkBack Fixes (`INT-07`, `BASE-04`, `NFR-07`):**
- `<html lang="ur" dir="rtl">` applied immediately (`BASE-04` reported toggle failed to switch RTL and overlapped icons); header controls keep explicit `gap-2` (`≥ 8 px`) and sentence/naskh/nastaliq vertical clearance (`alternatives.md` §4).
- All embedded Latin strings (`H-13`, `Rs 1,350`, `30-45 min`) wrapped in `<bdi>` (`§8.2`). Directional arrows (`<-`) mirror automatically.

---

## `WF-02` & `WF-02-UR` — **Urdu RTL Screen 2**: Item Customisation Sheet (`F4`, `FR-04`, `FR-06`)

*(Tested against Full-Page alternative in `alternatives.md` Decision 2.)*

```text
ENGLISH LTR (WF-02)                         URDU RTL (WF-02-UR) [dir="rtl"]
+----------------------------------+        +----------------------------------+
| Behari Kabab Pizza     [X 48x48] |        | [X 48x48]        بہاری کباب پیزا |
| Some What Special Pizza · Rs 1,350        | سم واٹ اسپیشل پیزا · <bdi>Rs 1,350</bdi>
|----------------------------------|        |----------------------------------|
| Options / Size:                  |        | سائز / اختیارات:                  |
| ⟦PENDING OWNER MENU: base sizes  |        | ⟦مالک سے تصدیق باقی: سائز اور     |
|   & add-on prices Rs / +Rs TBC⟧  |        |   اضافی قیمتوں کی تفصیل⟧         |
| ( ) Default Option [Selected]    |        |      [منتخب] بنیادی انتخاب ( )   |
|----------------------------------|        |----------------------------------|
| Note (optional, >30 chars, <=140)|        | خاص ہدایت (اختیاری، <= 140 حروف) |
| [ e.g. less spicy                ]        | [ مثال: کم مرچ                   ]|
|----------------------------------|        |----------------------------------|
| Qty: [- 48px]  1  [+ 48px]       |        | تعداد: [+ 48px]  1  [- 48px]     |
| [ Add to cart · Rs 1,350 (>=56)] |        | [<bdi>Rs 1,350</bdi> · کارٹ میں شامل کریں]
+----------------------------------+        +----------------------------------+
```

- **TalkBack Focus Trap & Accessible Names (`INT-07`, `NFR-05`):** Sheet sets `aria-modal="true"`, focuses Close (`aria-label="Close Behari Kabab Pizza options"`) or title first, isolates background page from virtual cursor, and keeps the primary bottom CTA enabled/explained (`aria-describedby` when required group unmet or `priceTBC`).
- **Sold-Out / `priceTBC` State (`menu.seed.ts`):** Items like `Kabab Crust Pizza` show `"Price to be confirmed / قیمت کی تصدیق باقی ہے"` and disable Add with plain reason rather than hiding the price or guessing numbers.

---

## `WF-03` — Accessibility & Language Control Sheet (`F8`, `FR-10`, `NFR-01`–`03`, `NFR-07`)

Reachable in `≤ 2` taps from every customer screen (`Aa / اردو`). Cart persists across switches.

```text
+------------------------------------------------------------------+
| Accessibility & Language (F8)                        [Close 48x48]|
|------------------------------------------------------------------|
| Language / زبان                                                  |
| [ (●) English (LTR)   48px+ ]   [ ( ) اردو (RTL)         48px+ ] |  <- INT-07, BASE-04
|------------------------------------------------------------------|
| Text Size / تحریر کا سائز                                        |
| [100%]  [115%]  [130%]  [150% max]        (Live preview card)    |  <- INT-05, NFR-01/03
| Preview: "Behari Kabab Pizza — Rs 1,350"                         |
|------------------------------------------------------------------|
| Theme / رنگ اور روشنی                                            |
| [System]  [Light]  [Dark (Evening)]  [High Contrast >= 7:1]      |  <- INT-06 Dark, INT-07 HC
|------------------------------------------------------------------|
| Motion: [ ] Reduce animations / حرکت کم کریں (prefers-reduced)   |
|------------------------------------------------------------------|
| Privacy (NFR-08): Stored locally on this device only.            |
| [ Forget my data (Clear saved order & address) ]                 |
+------------------------------------------------------------------+
```

---

## `WF-04` & `WF-04-UR` — **Urdu RTL Screen 3**: Single-Screen Review & Guest COD Checkout (`F5`, `F9` Should)

Covers `FR-01`, `FR-05`, `FR-06`, `FR-07`, `FR-09`, `FR-13`, `NFR-05`, `NFR-09`. *(Single-screen vs 2-step tested in `alternatives.md` Decision 3.)*

```text
ENGLISH LTR (WF-04)                         URDU RTL (WF-04-UR) [dir="rtl"]
+----------------------------------+        +----------------------------------+
| <- Back | Check your order |Call |        | کال | اپنا آرڈر چیک کریں | واپسی ->
|----------------------------------|        |----------------------------------|
| [TOAST >=8s, role="status"]      |        | [اطلاع >= 8 سیکنڈ]                |
| Removed from cart  [ Undo 48px ] |        | کارٹ سے ہٹا دیا گیا [واپس کریں]  |
|----------------------------------|        |----------------------------------|
| 1. YOUR ORDER ITEMS              |        | 1. آپ کا آرڈر                    |
| Behari Kabab Pizza     Rs 1,350  |        | <bdi>Rs 1,350</bdi> بہاری کباب پیزا
| [Remove (Trash) 48px]  1  [+48px]|        | [48px +]  1  [ہٹائیں 48px]       |
| Shared note for kitchen (>30 ch):|        | پورے آرڈر کے لیے ہدایت:          |
| [ Apply to all: e.g. for meeting ]        | [ سب پر لاگو کریں                ]
| [Optional toggle (Should F9):    |        | [اختیاری: کس کے لیے؟ (F9)]       |
|  Add "For whom" name tags]       |        |                                  |
|----------------------------------|        |----------------------------------|
| 2. DELIVERY OR TAKEAWAY (FR-01)  |        | 2. ڈیلیوری یا ٹیک اوے (لازمی)   |
| (●) Delivery (30-45 min, Rs 100*)|        | ٹیک اوے ( )  (<bdi>Rs 100*</bdi>) ڈیلیوری (●)
| ( ) Takeaway (No address/fee!)   |        |  *ٹیک اوے پر پتہ اور فیس نہیں*   |
|----------------------------------|        |----------------------------------|
| 3. CONTACT & H-13 LANDMARK       |        | 3. رابطہ اور پتہ / گیٹ نمبر      |
| Name*:     [                   ] |        | [                   ] :نام*      |
| PK Phone*: [ 03XX-XXXXXXX      ] |        | [ 03XX-XXXXXXX      ] :فون نمبر* |
| [!] Role=alert (Spoken if invalid|        | [!] غلط فون نمبر کی صورت میں    |
| "Enter valid 11-digit 03... no."] |        |     فوری آواز اور متن میں اطلاع   |
| Sector*: [Sector H-13 (NUST)* v] |        | [سیکٹر <bdi>H-13</bdi> v] :سیکٹر*|
| Block / Street*: [             ] |        | [                   ] :بلاک / گلی*|
| Gate No. / Landmark / Handoff    |        | گیٹ نمبر / مشہور جگہ / ہدایت     |
| (> 30 chars supported, FR-07):   |        | (> 30 حروف کی گنجائش):           |
| [ e.g. Gate 2 outside handoff... ]        | [ مثال: مین گیٹ پر کال کریں...   ]
| Security-gate policy [CONFIRM]   |        | ⟦گیٹ پالیسی مالک سے تصدیق باقی⟧  |
|----------------------------------|        |----------------------------------|
| 4. PAYMENT & SUMMARY (NO OTP)    |        | 4. نقد ادائیگی (کوئی OTP نہیں)   |
| Payment: Cash on delivery / counter       | ادائیگی: نقد (ڈیلیوری/کاؤنٹر پر)|
| Items total            Rs 1,350  |        | <bdi>Rs 1,350</bdi>  آئٹمز کی رقم|
| Delivery fee*          Rs   100  |        | <bdi>Rs 100*</bdi>  ڈیلیوری فیس |
| Total                  Rs 1,450  |        | <bdi>Rs 1,450</bdi>       کل رقم |
| [ Place order · Rs 1,450 >=56px] |        | [ <bdi>Rs 1,450</bdi> · آرڈر بھیجیں ]
+----------------------------------+        +----------------------------------+
```

**HCI, TalkBack & Resilience Notes (`WF-04`):**
- **Zero Email OTP (`BASE-02`) & Never-Disabled `Takeaway` (`OBS-07`):** Fulfilment choice sits cleanly above contact fields; toggling `Takeaway` hides Sector, Block, Landmark/Gate, and Delivery Fee immediately.
- **Ample Block/Gate/Landmark Field (`INT-01`, `INT-06`, `OBS-12`):** Multi-line note (`≥ 16 px` input text) preserves full delivery directions (`> 30` chars, solving POS truncation in `OBS-12` and gate confusion in `INT-06`, `OBS-02`, `03`, `09`, `10`).
- **TalkBack Focus Order & Error Alerting (`OBS-13`, `BASE-04`, `NFR-05`):** Headings (`<h2>`) partition Steps `1..4`; `Place order` CTA is a native `<button>` inside `<main>` (not skipped on forward swipe); invalid fields announce via `role="alert"` and focus the first invalid field without clearing typed values (`NFR-09`).
- **Offline / Error Fallback (`FR-09`, `NFR-09`):** Shows plain banner (`"Something went wrong. Your cart is safe."`), preserves all inputs, and offers `Try again` (idempotent key) + `Call the restaurant`.

---

## `WF-05` & `WF-05-UR` — **Urdu RTL Screen 4**: Confirmation & Status Tracker (`F7`, `FR-08`, `FR-14`)

```text
ENGLISH LTR (WF-05)                         URDU RTL (WF-05-UR) [dir="rtl"]
+----------------------------------+        +----------------------------------+
| Bun N Crust (H-13)     [Call 48x]|        | [کال 48x]      بن اینڈ کرسٹ (H-13)|
| [Check] Order received · #BNC-104|        | <bdi>#BNC-104</bdi> · آرڈر موصول ✓|
| Last updated: 10:15 PM (Polls 4s)|        | آخری اپڈیٹ: 10:15 PM (4s)         |
|----------------------------------|        |----------------------------------|
| STATUS TRACKER (aria-current=step)        | آرڈر کا اسٹیٹس                   |
| [1. ✓] Order received (Current)  |        | (موجودہ) آرڈر موصول ہو گیا [✓ .1]|
| [2. ○] Order confirmed           |        |          آرڈر کنفرم ہو گیا [○ .2]|
| [3. ○] Being prepared            |        |               تیار ہو رہا ہے [○ .3]|
| [4. ○] On the way / Ready        |        |   راستے میں ہے / پک اپ تیار [○ .4]|
| [5. ○] Completed                 |        |                     مکمل [○ .5]|
| ETA: 30-45 min [CONFIRM MANAGER] |        | اندازاً وقت: <bdi>30-45 min</bdi> |
|----------------------------------|        |----------------------------------|
| ECHOED SUMMARY & GATE NOTE (FR-06/14)     | تصدیقی تفصیل اور گیٹ ہدایت       |
| 1x Behari Kabab Pizza   Rs 1,350 |        | <bdi>Rs 1,350</bdi> بہاری کباب 1x|
| Shared/Gate note: [Full note >30ch]       | گیٹ / خاص ہدایت: [مکمل تحریر]     |
| Cash Total:             Rs 1,450 |        | <bdi>Rs 1,450</bdi> کل نقد رقم   |
| [Print / Save Receipt] (Could F14)        | [رسید پرنٹ / محفوظ کریں]        |
|----------------------------------|        |----------------------------------|
| [ Cancel order (until preparing) ]        | [ آرڈر منسوخ کریں (تیاری سے پہلے)]|
+----------------------------------+        +----------------------------------+
```

- **Tracker Grounding (`INT-01`–`03`, `06`, `NFR-02`, `05`):** Each stage pairs numeric position + icon + text (`never colour alone`); echoes full shared & gate notes on screen + print summary (`FR-14` addressing `INT-02`/`INT-06` receipt gaps without email infra); cancel button switches cleanly to `Call the restaurant` once `preparing` starts.

---

## `WF-06` — Saved History & Reorder (`F6` **Approved Should**, `FR-12`, `NFR-08`)

Accessible via `/orders` (and optionally a clean compact link below header rather than crowding above-the-fold menu, per conditional P1 scope approval).

```text
+------------------------------------------------------------------+
| <- Back to Menu        Past Orders (Local Only)                  |
| Saved on this device (max 5). [ Forget my data (Clear all) ]     |
|------------------------------------------------------------------+
| Order #BNC-092 · 14 Dec · Sector H-13 Delivery                   |
| 1x Behari Kabab Pizza (Rs 1,350) + Gate note                     |
| [!] Check before reorder: "Cheese Crust Pizza" now Price TBC     |
| [ Load into Review (Never Auto-Places)            >= 48 px CTA ] |
+------------------------------------------------------------------+
```

---

## `WF-07` — Staff Console Order Board (`/staff` · 10" Tablet Landscape · `F10`, `FR-02`, `FR-06`, `FR-11`)

```text
+--------------------------------------------------------------------------------+
| STAFF CONSOLE | [● STORE: OPEN (Synced -> Menu)]  [Cmd/Ctrl+K] [Live|Menu|Today]
+--------------------------------------------------------------------------------+
| Columns (tap-safe >= 48x48 px buttons; pending lock prevents double-taps):     |
|                                                                                |
| NEW (1)                        PREPARING (1)              READY (0)            |
| +----------------------------+ +------------------------+ +------------------+ |
| | #BNC-104 · 10:15 PM        | | #BNC-101 · Takeaway    | | No orders ready  | |
| | Mode: DELIVERY (Sector H-13) | 1x Malai Boti  Rs 1,350| |                  | |
| |                            | |                        | +------------------+ |
| | [HIGH-CONTRAST CALLOUT]    | | [ Mark Ready >= 48px ] |                      |
| | GATE / LANDMARK (>30 ch):  | |                        | [QUICK AVAILABILITY] |
| | "Block B, near park, Gate 2| +------------------------+ | Behari Kabab [ON ] |
| | outside handoff; for meetng" |                          | Kabab Crust  [OFF]|
| |                            |                            |  (Sold out toggle) |
| | 1x Behari Kabab   Rs 1,350 |                            |                    |
| | Cash Due:         Rs 1,450 |                            +------------------+ |
| |                            |                                                 |
| | [ Confirm Order >=48px ]   |                                                 |
| | [ Cancel w/ reason (2ary) ]|                                                 |
| +----------------------------+                                                 |
+--------------------------------------------------------------------------------+
```

**Staff Annotations (`OBS-02`–`04`, `06`–`07`, `09`–`10`, `12`–`13`):**
- Single `STORE: OPEN/CLOSED` control drives `S-01` customer status directly (eliminates `21:30–22:00` `"closed"` false status in `INT-03`, `OBS-06`).
- Gate / Landmark / Meeting note box never truncates at `30` chars (`OBS-12` sticky-note workaround eliminated) and renders high-contrast for smudged/noisy kitchens (`OBS-03`, `NFR-02`).
- Advancing state uses idempotent pending-disabled buttons (`≤ 2` taps) and reflects in customer tracker `WF-05` within 1 poll cycle (`3–5 s`).

---

## `WF-08` — Facilitator Mode (`/test`, PIN-Gated · `F11`)

```text
+------------------------------------------------------------------+
| FACILITATOR MODE (/test — Unlinked, PIN-Protected)  [Reset Demo] |
| Participant Code (Zero PII): [ P01 ]  Link: /en?session=P01      |
+------------------------------------------------------------------+
| Task Card T1 (EN/UR): "Find a pizza & add 1 to your order"       |
| Timer: [ 00:24 ]  [ Start ] [ Complete ]   Outcome: ( )S ( )A ( )F
| Auto Telemetry: Taps [2] · Val Errors [0] · Undo [0] · Back [0]  |
| SEQ (1-7): [1][2][3][4][5][6][7]   SUS Done? [ ]                 |
| Observer Note (code only): [                                   ] |
|                                    [ One-Click Export CSV / JSON]|
+------------------------------------------------------------------+
```
