# Baseline Audit of Existing Site (`https://bunncrust.com`)

**Purpose ([`MASTER_BRIEF.md`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/docs/MASTER_BRIEF.md) §2.4):** Establish empirically measured before-metrics on `bunncrust.com` at a `390 × 844` mobile viewport so our P1 requirements, Fitts's Law table, and P5/P6 before-and-after comparisons cite observed numbers rather than estimates.  
**Boundary & Ethics Compliance:** Only public pages were browsed like a normal user via headless Chrome/Playwright and Lighthouse CLI. No private vendor APIs were called or replicated, no bulk scraping was performed, and **no live order was submitted** to the production restaurant. Anything that could not be observed or measured without a live customer account/order or physical device is explicitly marked **`UNMEASURED`**.

---

## 1. Audit Environment & Evidence Inventory

| Field | Measured / Used Value |
|---|---|
| **Audit Date & Time** | `2026-12-14` (`18:42 UTC` / `23:42 PKT`) to `2026-12-15` (`19:25 UTC` / `00:25 PKT`) |
| **Target URL** | `https://bunncrust.com/` (Next.js storefront on ePOSmatic platform) |
| **Browser Engine** | Google Chrome `154.0.8037.57` (headless via `playwright-core` and Lighthouse CLI) |
| **Emulated Device & Viewport** | Mobile (`isMobile: true`, `hasTouch: true`), `390 × 844` CSS px, `deviceScaleFactor: 3` |
| **Network (Lighthouse)** | Lighthouse simulated Slow 4G (`rttMs: 150`, `throughputKbps: 1638.4` / `1474.56 Kbps` down, `675 Kbps` up, `cpuSlowdownMultiplier: 4`) |
| **Network (Playwright / axe walkthroughs)** | Unthrottled host broadband |
| **Real Android Device & Screen Reader Audio** | `UNMEASURED` *(pending human walkthrough on a physical mid-range Android phone with TalkBack per `AGENTS.md` / §2.4)* |

### Saved Evidence Files (`private-evidence/baseline-audit/`, gitignored)
- **Lighthouse Mobile Report:** `private-evidence/baseline-audit/lighthouse-mobile.report.json`, `lighthouse-mobile.report.html`
- **axe-core Full Reports:** `axe-01-location.json`, `axe-02-mode.json`, `axe-03-menu.json`, plus per-screen violation summaries in `step3b-cheese-and-cart.json`, `step4a-focused.json`, `step4b-focused.json`, `step4d-delivery-checkout-undo.json`
- **Screen Recordings (`.webm`, `390 × 844`):**
  - `recordings/walkthrough-entry-to-menu.webm`
  - `recordings/walkthrough-t1-cheese-crust-and-cart.webm`
  - `recordings/walkthrough-takeaway-t4.webm`
  - `recordings/walkthrough-delivery-t1-t5.webm`
  - `recordings/walkthrough-delivery-checkout-and-remove.webm`
- **Screenshots (`.png`, `390 × 844` @ 3× DPR):**
  - `01-location-gate.png`, `02-mode-gate.png`, `03-menu-top.png`, `04-stuff-crust-section.png`
  - `05-cheese-modal-or-added.png`, `06-menu-with-cart-bar.png`
  - `07-delivery-address-modal.png`, `07b-search-area-results.png`, `07d-map-after-allow.png`
  - `08-cart-drawer-delivery.png`, `08b-cart-delivery-confirmed.png`, `09-checkout-delivery.png`
  - `10-hamburger-menu.png`, `11-search-kabab.png`, `12-takeaway-after-add.png`
  - `13-cart-takeaway.png`, `14-checkout-takeaway.png`
  - `15-forced-200pct-zoom.png`, `16-account-page.png`, `17-after-cart-remove.png`

---

## 2. Viewport Meta, Zoom Lock & 200% Zoom Behaviour

- **Confirmed `<meta name="viewport">` (identical on `/`, `/menu`, `/checkout`, `/account`):**
  ```html
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  ```
- **HTML root attributes:** `<html lang="en">` with `dir` unset (`null`).
- **Impact:** Pinch-zoom is disabled on mobile browsers, failing **WCAG 1.4.4 (Resize Text)** and triggering axe/Lighthouse `meta-viewport`.
- **Forced 200% Zoom Test (`document.documentElement.style.zoom = '2'` on `/menu?order_type=delivery` at `390 × 844`, `15-forced-200pct-zoom.png`):**
  - `documentElement.scrollWidth` stayed `390` (`innerWidth: 390`), **but** fixed/sticky containers clip and collide severely:
    1. Top header overflows visually to the right — `Account` and `Menu` buttons are pushed off-screen.
    2. Branch title (`Bun N Crust H-13 Islamabad`) wraps onto 4 lines and overlaps the `OPEN NOW` badge.
    3. Floating `WhatsApp` and `Call us` buttons cover the `Categories 21` and `Free Delivery` pills.
    4. Sticky bottom search bar (`Search for S...`) covers the lower half of the `Free Delivery` pill.

---

## 3. Automated Audits: Lighthouse Mobile & axe-core

### 3.1 Lighthouse Mobile (`https://bunncrust.com/`, `390 × 844`, Slow 4G — Partial Baseline)

> **Partial Baseline Note:** Lighthouse ran on the entry URL (`/`, which renders the Location Gate) and **not** on `/menu` (which is gated behind the Location and Mode selectors and renders 84 items client-side). Consequently, these Lighthouse scores and timings are a **partial baseline** representing initial entry only; `/menu` Lighthouse performance remains `UNMEASURED`.

| Category / Metric | Measured Value | Status / Notes |
|---|---|---|
| **Performance** | **66 / 100** | Needs improvement |
| **Accessibility** | **91 / 100** | Fails `color-contrast` and `meta-viewport` |
| **Best Practices** | **77 / 100** | Fails `third-party-cookies` (8), `valid-source-maps`, `inspector-issues` |
| **SEO** | **92 / 100** | Missing `<meta name="description">` |
| First Contentful Paint (FCP) | **1.1 s** (0.99) | |
| Largest Contentful Paint (LCP) | **1.1 s** (1.00) | Location Gate hero card only (menu not loaded yet) |
| Cumulative Layout Shift (CLS) | **0** (1.00) | |
| Total Blocking Time (TBT) | **4,070 ms** (0.01) | Severe main-thread blocking |
| Max Potential FID | **1,280 ms** (0.00) | |
| Speed Index | **5.3 s** (0.58) | |
| Time to Interactive (TTI) | **14.2 s** (0.09) | |
| Main-thread work / JS bootup | **10.1 s** / **5.8 s** | `unused-javascript`: **404 KiB** est. savings |
| Total Byte Weight | **1,579 KiB** | `render-blocking-insight`: **220 ms**; `cache-insight`: **91 KiB** |
| Third-party Cookies | **8 cookies** | Microsoft Clarity (`clarity.ms`, `c.bing.com`) |

### 3.2 axe-core Accessibility Violations by Screen

| Screen (`390 × 844`) | Violation Rules Triggered | Impact & Counts | Key Failing Nodes |
|---|---|---|---|
| **01 Location Gate (`/`)** | `color-contrast`, `meta-viewport`, `region` | 1 serious (4 nodes), 2 moderate (5 nodes) | `Open Now` badge (`3.45:1`), address text (`4.39:1`), white brand text flagged `1.04:1` vs fallback body `#fafaf9`, `maximum-scale=1`, unlandmarked regions |
| **02 Mode Gate (`/`)** | `color-contrast`, `meta-viewport`, `region` | 1 serious (4 nodes), 2 moderate (5 nodes) | `Change` & `30-45 min` (`4.39:1`), white brand text (`1.04:1` fallback), `maximum-scale=1`, unlandmarked regions *(Note: `Download our mobile app` has `text-white/60` on white card — visually invisible)* |
| **03 Menu (`/menu?order_type=delivery`)** | `button-name`, `color-contrast`, `label-content-name-mismatch`, `meta-viewport`, `region`, `image-redundant-alt` | 1 critical (3), 2 serious (2), 2 moderate (7+), 1 minor (22) | 3 unlabelled buttons (mode icon/chip chevrons), `OPEN NOW` badge (`2.19:1`), Search bar visible text `"Search for SPECIAL..."` mismatched with `aria-label="Search"`, 22 redundant image alts, `maximum-scale=1` |
| **05 Item Sheet (`Cheese Crust Pizza`)** | `button-name`, `color-contrast`, `meta-viewport` | 1 critical (4), 1 serious (1), 1 moderate (1) | Unlabelled Close `X`, Favourite heart, Qty `−`, Qty `+` buttons; `OPEN NOW` badge (`2.19:1`); `maximum-scale=1` |
| **13 Cart Drawer (Takeaway)** | `button-name`, `color-contrast`, `heading-order`, `meta-viewport`, `region`, `image-redundant-alt` | 1 critical (4), 1 serious (3), 3 moderate (12), 1 minor (22) | Unlabelled Close `X`, Edit pencil, chip chevrons; `OPEN NOW` (`2.19:1`) & muted text (`4.39:1`); invalid `<h4>` heading order; `maximum-scale=1` |
| **09/14 Checkout Step 1** | `button-name`, `color-contrast`, `heading-order`, `meta-viewport` | 1 critical (1), 1 serious (1–2), 2 moderate (2) | Unlabelled Back `<` button; muted grey labels (`4.32:1`–`4.48:1`); invalid heading order; `maximum-scale=1` *(plus dark maroon `#240304` footer headings on dark background)* |

---

## 4. Measured Typography, Colour Contrast, Target Sizes & Fitts's Law (`390 × 844`)

### 4.1 Smallest Visible Font Sizes Measured

- **Smallest font size overall: `10 px`** (`text-[10px]`):
  - Location Gate: `Open Now` badges (`10 px`), `© 2026 Bun N Crust · Powered by ePOSmatic` (`10 px`).
  - Menu Page: `OPEN NOW` pill (`10 px`), `Total Dishes 84` / `Categories 21` / `Vegetarian 0` (`10 px`), `Free Delivery Rs 0 / Rs 1,999` (`10 px`), `Auto-Apply`, `Special Offer`, `Spend Rs 1 more...` (`10 px`), and **all menu item descriptions** (e.g., `<p class="text-[10px]...">Cheese Crust Pizza</p>` at `10 px`).
- **Second smallest: `11 px`** (`text-[11px]`):
  - Mode Gate: `"HOW WOULD YOU LIKE TO ORDER?"` (`11 px`, uppercase, `0.2em` tracking), `Change` (`11 px`), `30-45 min` (`11 px`), `Download our mobile app` (`11 px`).
- **Category chips:** `12 px` uppercase. **Item prices & titles:** `14 px` (`h3` title `600`, `Rs` price `700`). **`+ Add` pill label:** `12 px` (`600`).

### 4.2 Contrast Measurements (WCAG AA threshold: `4.5:1` normal text, `3.0:1` large text/UI)

| Element & Screen | Foreground / Background | Font Size | Measured Contrast | Pass AA? |
|---|---|---|---|---|
| Landing brand `"Bun N Crust"` over hero photo (`01-location-gate.png`) | `#ffffff` on sampled photo `rgb(40,28,24)` / `rgb(71,45,23)` | 14 px semi-bold | **12.68:1 – 16.54:1** *(axe reports 1.04:1 vs fallback body `#fafaf9`)* | Pass visually (no explicit scrim on fallback) |
| Landing `"Open Now"` badge | `#059669` on `#f5f5f4` | 10 px | **3.45:1** | **FAIL** (< 4.5:1) |
| Landing outlet address `"Shop No. 3..."` | `#78716c` on `#f5f5f4` | 12 px | **4.39:1 – 4.40:1** | **FAIL** (< 4.5:1) |
| Mode gate `"HOW WOULD YOU LIKE TO ORDER?"` | `#78716c` on `#ffffff` | 11 px | **4.80:1** | Pass (borderline, tiny 11 px) |
| Mode gate `"30-45 min"` & `"Change"` | `#78716c` on `#f5f5f4` | 11 px | **4.39:1 – 4.40:1** | **FAIL** (< 4.5:1) |
| Mode gate `"Download our mobile app"` | `text-white/60` (`oklab(..., 0.6)`) on `#ffffff` | 11 px | **~1.0:1 (invisible)** | **FAIL** (severe) |
| Menu `"OPEN NOW"` pill | `#ffffff` on `#2dc866` (sampled `rgb(39,198,97)`) | 10 px | **2.19:1** (axe) / **2.25:1** (pixel) | **FAIL** (severe) |
| Menu `"SPECIAL OFFER"` badge | `#d97706` on `#ffffff` | 10 px | **3.19:1** | **FAIL** |
| Menu category chip (active) | `#ffffff` on `#240304` | 12 px | **19.27:1** | Pass |
| Menu category chip (inactive) | `#44403c` on `#ffffff` | 12 px | **10.27:1** | Pass |
| Menu item title / price (`Rs 1,450`) | `#1c1917` on `#ffffff` | 14 px | **17.49:1** | Pass |
| Menu item description (`Cheese Crust Pizza`) | `#44403c` on `#ffffff` | 10 px | **10.27:1** | Pass (contrast), **too small (10 px)** |
| Menu `+ Add` gradient pill | `#ffffff` on `linear-gradient(135deg, #240304, #d97706)` | 12 px | **19.27:1** (left `#240304`) → **4.67:1** (sampled right) / **3.19:1** (CSS stop `#d97706`) | **FAIL** on amber right edge |
| Checkout muted helper text | `#78716c` on `#f8f7f7` / `#f4f3f2` | 12 px | **4.32:1 – 4.48:1** | **FAIL** |
| Checkout footer headings (`DISCOVER`, `TODAY`, `View all hours`) | Dark maroon (`#240304` / `#2b0405`) on near-black footer | 12–14 px | **Unreadable visually** *(exact bg pixel `UNMEASURED`)* | **FAIL** |

### 4.3 Interactive Target Sizes & Fitts's Law Baseline (`390 × 844`)

Target sizes vs our project rule (`>= 48 × 48` primary/frequent, `>= 44 × 44` all others):

| Control / Screen | Tag / Semantics | Measured `W × H` (px) | Meets 44 / 48 px? | Notes |
|---|---|---|---|---|
| Location Gate: Outlet row (`H-13 Islamabad`) | `<button>` | `324.0 × 98.5` | Pass | Text truncated (`H-13 Islama...`) |
| Mode Gate: `Delivery` / `Takeaway` tiles | `<button>` | `316.0 × 78.0` | Pass | |
| Mode Gate: `Change` button | `<button>` | `78.4 × 30.5` | **FAIL** (H < 44) | |
| Menu header: `Delivery` / `Pickup` selector | `<button>` | `72.0 × 42.0` | **FAIL** (H < 44) | |
| Menu header: `Account` & `Menu` (`☰`) icons | `<a>` / `<button>` | `32.0 × 32.0` | **FAIL** | Adjacent gap `4 px` (`x=306..338`, `342..374`) |
| Menu category rail: `<` / `>` chevrons | `<button>` (no `aria-label`) | `24.0 × 24.0` | **FAIL** (severe) | Critical accessibility + target failure |
| Menu category chips (`SPECIAL PIZZA`, `STUFF CRUST PIZZA`, etc.) | `<button>` | `85.4–211.5 × 34.0` | **FAIL** (H < 44) | `6 px` horizontal gaps; 17+ categories off-screen |
| Menu item card (`Cheese Crust Pizza`) | `<div>` (`role=null`, `tabIndex=null`) | `358.0 × 130.0` | Pass size, **FAIL semantics** | Not keyboard-focusable or announced as button |
| Menu **`+ Add` pill** | `<div>` (not `<button>`) | **`65.0 × 32.0`** | **FAIL** (H < 44/48) | Opens modal, does not quick-add |
| Menu sticky bottom Search trigger | `<button>` | `348.0 × 40.0` | **FAIL** (H < 44) | Overlaps bottom item card (`03-menu-top.png`) |
| Menu floating `WhatsApp` / `Call us` / `Scroll to top` | `<a>` / `<button>` | `48.0 × 48.0` | Pass | Left-edge stacked; `Scroll to top` overlaps bottom card |
| Item Sheet: Close `X` & Favourite heart | `<button>` (no `aria-label`) | `40.0 × 40.0` | **FAIL** | Plus hidden `1 × 1` `Close drawer` button |
| Item Sheet: Share icons (5×) | `<button>` (no `aria-label`) | `36.0 × 36.0` | **FAIL** | |
| Item Sheet: Quantity `−` / `+` | `<button>` (no `aria-label`) | **`32.0 × 32.0`** | **FAIL** (severe) | |
| Item Sheet: `Add to Order` CTA | `<button>` | `246.0 × 40.0` | **FAIL** (H < 44/56) | |
| **Floating Cart pill (`1 \| Rs 1,450`)** | `<button aria-label="View cart">` | **`116.7 × 54.0`** | Pass | Bottom-right (`x=257.3, y=710`); overlaps `"Type your address"` in `Search Area` |
| **Cart Drawer: Edit pencil, `Decrease quantity`, `Increase quantity`** | `<button>` | **`28.0 × 28.0`** | **FAIL** (severe) | Tiny `28 px` targets; `−` at qty 1 immediately deletes item |
| Cart Drawer: `Clear Cart` & `Proceed to Checkout` | `<button>` | `357.0 × 44.0` / `365.0 × 44.0` | Meets 44, < 48/56 | |
| Checkout Step 1: Back button | `<button>` (no `aria-label`) | `40.0 × 40.0` | **FAIL** | |
| Checkout Step 1: `Continue` CTA | `<button>` | `373.3 × 57.1` | Pass | |

#### Fitts's Law Index of Difficulty (`ID = log₂(D/W + 1)`, Shannon form at `390 × 844`)

*Here `D` is centre-to-centre Euclidean distance between consecutive touch targets in the `390 × 844` viewport; `W_min = min(W, H)` reflects the constraining axis on a 2D touch target (horizontal `W` is also reported).*

| Step Transition | Target | `W × H` (px) | `D` (px) | `ID (W_min)` | `ID (W)` |
|---|---|---|---|---|---|
| Location Gate `H-13` → Mode Gate `Delivery` | `Delivery` tile | `316.0 × 78.0` | 26.3 | 0.42 | 0.12 |
| Mode Gate `Delivery` → `STUFF CRUST PIZZA` chip | Category chip | `166.3 × 34.0` | 107.5 | **2.06** | 0.72 |
| `STUFF CRUST PIZZA` chip → `Cheese Crust + Add` | `+ Add` pill (`div`) | `65.0 × 32.0` | 171.2 | **2.67** | 1.86 |
| `Cheese Crust + Add` → Modal `Add to Order` | `Add to Order` CTA | `246.0 × 40.0` | 338.9 | **3.24** | 1.25 |
| Modal `Add to Order` → Floating Cart pill | `View cart` pill | `116.7 × 54.0` | 96.5 | 1.48 | 0.87 |
| `Cheese Crust + Add` → Floating Cart pill | `View cart` pill | `116.7 × 54.0` | 256.1 | 2.52 | 1.68 |
| Cart pill → Cart `Decrease quantity` (`−`) | `−` stepper button | **`28.0 × 28.0`** | **558.5** | **4.39** | **4.39** |
| Cart pill → `Proceed to Checkout` | `Proceed to Checkout` | `365.0 × 44.0` | 141.6 | 2.08 | 0.47 |

### 4.4 Screen-Reader Semantics (`ariaSnapshot` of 1 Item Card)

- Playwright `ariaSnapshot()` of the `Cheese Crust Pizza` card returned:
  ```yaml
  - img "Cheese Crust Pizza"
  - heading "Cheese Crust Pizza" [level=3]
  - paragraph: Cheese Crust Pizza
  - text: Rs 1,450 Add
  ```
- **Finding:** Neither the card container nor the `+ Add` pill exposes a `button` or `link` role (`cardRole: null`, `cardTabIndex: null`), so assistive tech does not announce it as an interactive control, and the description reads `"Cheese Crust Pizza"` twice verbatim. Live TalkBack/VoiceOver audio recording is `UNMEASURED`.

---

## 5. Task Walkthroughs (Tasks T1, T4, T5, T7 from §19.3)

*Timing below reflects automated Playwright execution (`ms` from navigation start, excluding human think-aloud/reading time); human baseline timings remain `UNMEASURED` / `⟦TO BE COLLECTED⟧`.*

| Task | Scenario (§19.3) | Taps Counted | Screens / Overlays Traversed | Auto Timing | Errors / Friction Observed | Status |
|---|---|---|---|---|---|---|
| **T1** (Delivery) | Find & add Cheese Stuffed-Crust Pizza | **5 taps** to add *(+2 taps to dismiss location gate/map)* | **5 states:** Location Gate → Mode Gate → Menu → Item Sheet → Forced `"Use your current location?"` modal | ~10.4 s to `Add to Order` *(+2.6 s location prompt)* | 1) Two full-screen gates before menu; 2) `STUFF CRUST PIZZA` hidden off-screen on initial chip rail (though visible at `x=418` without swipe? No — off right edge at `x=418.6 > 390`!); 3) `+ Add` (`65×32 px`) opens sheet rather than quick-adding; 4) Adding in Delivery immediately blocks user with location permission modal over a Mapbox picker; 5) Cart pill jumps from Rs 1,450 to **Rs 1,550** (+Rs 100) without explaining delivery fee yet. | Measured (auto) |
| **T1** (Takeaway) | Same item in Takeaway | **5 taps** *(3 from menu)* | **4 states:** Location Gate → Mode Gate → Menu → Item Sheet → Menu + Cart pill | ~9.2 s from menu load | No location modal interruption in Takeaway; cart pill shows `1 \| Rs 1,450`. | Measured (auto) |
| **T4** | Order for pickup (Takeaway) with name & phone, place order | **7 taps** to reach Checkout Step 1; **blocked** before Step 2/3 | Location Gate → Mode Gate → Menu → Item Sheet → Cart Drawer → Checkout Step 1 (`Details`) | ~21.5 s to Checkout Step 1 | **Blocked at Checkout Step 1:** requires **Email OTP verification** (*"Enter your email to verify & place your order. If needed, we'll ask for your phone number next"*). No guest name+phone checkout. Cannot reach `Payment` (Step 2), `Review` (Step 3), or confirmation ETA without submitting OTP & live order. | **Partially Measured**; post-OTP Steps 2–3 & submit = **`UNMEASURED`** |
| **T5** | Order for delivery to address & state total including delivery | **9 taps** to reach Checkout Step 1 (via geolocation `Allow`) | Location Gate → Mode Gate → Menu → Item Sheet → Location Prompt → Map Picker → Menu → Cart Drawer → Checkout Step 1 | ~23.0 s to Checkout Step 1 | **High friction:** 1) Choosing `"Search manually"` stacks a 3rd modal (`Search Area`) over the Mapbox modal, while the Cart pill (`z-[80]`) covers the `"Type your address"` helper text; 2) Total with delivery (`Price Rs 1,450 + Delivery Charges Rs 100 = Grand Total Rs 1,550`) is visible in the Cart Drawer (`08b-cart-delivery-confirmed.png`), **not** repeated on Checkout Step 1; 3) Blocked from Steps 2–3 by Email OTP. | **Partially Measured**; post-OTP Steps 2–3 & submit = **`UNMEASURED`** |
| **T7** | Check order status & ETA after ordering | **N/A** (no public route) | Checked Header, `☰` Drawer (`Menu`, `About`, `Reviews`, `Delivery Areas`, `Opening Hours`), Footer, `/account` | N/A | **No public "Track Order" page or link** exists. `My Account` (`/account`) requires Email OTP login, and placing a live test order on production is prohibited. | **`UNMEASURED`** (no public tracker; live order prohibited) |

---

## 6. Unknowns Checklist (§2.3) & Audit Observations

### 6.1 Customisation, Sizes & Menu Structure
- **Menu scale:** Live site lists **84 dishes across 21 categories** (`Vegetarian: 0`).
- **Category list (exact order on chip rail):** `SPECIAL PIZZA`, `SOME WHAT SPECIAL PIZZA`, `STUFF CRUST PIZZA`, `TRADITIONAL PIZZA`, `FRIES`, `ROLLS AND WRAPS`, `OVEN BAKED WINGS`, `SANDWICH BAR`, `BURGER POINT`, `PASTA DELIGHTS`, `PIZZA DEALS`, `BURGER DEALS`, `FAMILY DEALS`, `MEALS`, `SIDE ORDER`, `EXTRA TOPPING`, `ADD ONS`, `PLATTER`, `Desserts`, `DEALS`, `ICE CREAM`.
- **Customisation (`Cheese Crust Pizza`):** Tapping card or `+ Add` opens a bottom sheet with **Size** (`Required`, `1/1 selected`): `Regular (+Rs 1,450)` pre-selected, `Large (+Rs 2,050)`, `Extra Large (+Rs 3,050)`. Even the required base size uses a misleading `+Rs` prefix (`+Rs 1,450`) instead of `Rs 1,450`. Includes `Special Instructions` input, `− 1 +` stepper (`32 × 32 px`), `Add to Order Rs 1,450` (`40 px` tall), and 5 unlabelled social share buttons + unlabelled Heart button.
- **Duplicate / empty descriptions & broken visual states:** Pizza cards repeat the title verbatim in `10 px` grey text (`Cheese Crust Pizza` / `Cheese Crust Pizza`), several items on `/menu` show an empty placeholder box above the first visible item (`03-menu-top.png`), and search results (`11-search-kabab.png`) show missing thumbnails on 3 of 4 items (`Behari Kabab Pizza`, `Kababish Paratha Roll`, `Kabab Bites 4 Pcs`).

### 6.2 Cart Behaviour & Undo
- Floating pill (`1 | Rs 1,450` or `1 | Rs 1,550`, `116.7 × 54 px`) opens `"Your Order"` drawer (`13-cart-takeaway.png`, `08b-cart-delivery-confirmed.png`).
- Controls: Edit pencil (`28 × 28`), `Decrease quantity` (`28 × 28`), `Increase quantity` (`28 × 28`), `Clear Cart` (`357 × 44`), `Proceed to Checkout` (`365 × 44`).
- **No Undo / No error prevention:** Tapping `−` when quantity is `1` immediately removes the item and displays `"Your cart is empty"` (`17-after-cart-remove.png`) with **zero Undo toast and zero confirmation**.

### 6.3 Checkout & Payment
- **3-step wizard (`Details → Payment → Review`):** Allows switching Delivery/Takeaway and Pickup/Delivery time (`ASAP 30-45 min`), plus `Order Instructions`.
- **Mandatory Email OTP:** Checkout Step 1 requires email verification before `Payment` or `Review` tabs become enabled. Guest phone-only checkout is not available.
- **Payment methods:** Live Step 2 options are **`UNMEASURED`** due to the Email OTP gate. The public `/help` → `Payment` FAQ displays unlocalised US-style boilerplate (*"We accept all major credit cards (Visa, Mastercard, American Express), Apple Pay, Google Pay, and cash for pickup orders"*).

### 6.4 Delivery Areas, Fee, Minimum Order & Opening Hours
- **Delivery fee:** Observed dynamically on map picker for NUST/H-12 (`1.9 km from store`) as **`Rs 100`** (`08-cart-drawer-delivery.png`). Free delivery progress bar on `/menu` shows **`Free Delivery Rs 0 / Rs 1,999`** (threshold **Rs 1,999**).
- **Contradictory / unlocalised public pages:**
  - `/delivery-areas`: Displays `"0 Delivery Zones"`, `"20-55 Minutes Avg"`, `"Rs 4.99+ Delivery Fee"`, and `"No Delivery Areas — Delivery area information is currently unavailable"`.
  - `/help` → `Delivery`: Claims `"5-mile radius"` and `"$25 minimum order for delivery"`.
  - `/help` → `Ordering`: Claims *"You can filter our menu by dietary preferences"* (no dietary filter exists; `Vegetarian 0`).
- **Opening hours (`/opening-hours`):** `2:30 PM – 2:30 AM (Midnight)` daily (Monday–Sunday) for Delivery, Takeaway, and Dine In. *(Note: On `/about`, `/reviews`, `/delivery-areas`, `/help`, `/refund-policy`, `/cancellation-policy`, the footer paradoxically displays `"Hours not available"`.)*
- **Closed-store state:** **`UNMEASURED`** (store was `Open Now` during audit hours).

### 6.5 Language & Localisation
- **English only (`lang="en"`).** Zero Urdu translations, zero RTL support, and no language switcher anywhere in the landing gates, header, `☰` menu, account page, or footer. Localisation bugs exist even in English (e.g., `$25`, `Rs 4.99+`, `5-mile radius`).

### 6.6 Order Tracking & Analytics Tracking
- **Order tracking (post-checkout):** **`UNMEASURED`** — no public tracking page; gated behind `/account` Email OTP and live order submission.
- **Third-party analytics & tracking cookies:** Lighthouse detected **8 third-party cookies** (`CLID`, `SM`, `MUID`, `MR`, `SRM_B`, `ANONCHK`) from **Microsoft Clarity** (`clarity.ms`, `c.bing.com`) alongside **Google Tag Manager / Google Analytics** (`googletagmanager.com`, `google-analytics.com`) and **Sentry** (`ingest.us.sentry.io`).

### 6.7 Comparison: `bunncrust.com` vs Foodpanda (per Proposal §1 / Appendix A)
- **Category naming mismatch:** `bunncrust.com` uses `SPECIAL PIZZA` (`Rs 1,350`), `SOME WHAT SPECIAL PIZZA` (`Rs 1,350`), `STUFF CRUST PIZZA` (`Rs 1,450`), `TRADITIONAL PIZZA` (`Rs 570`), whereas the proposal notes Foodpanda uses `Special`, `Crown Crust` *(appears as item `"Crown Crust Pizza"` inside `SPECIAL PIZZA` on the website)*, `Stuff Crust`, and `Traditional`.
- **Price range:** Website pizza base prices start at **Rs 570** (`Traditional Pizza`: Tikka, Fajita, Achari, Tandoori, Hot & Spicy) through **Rs 1,350** (`Special` / `Some What Special`) and **Rs 1,450** (`Stuff Crust` Regular, scaling to **Rs 2,050** Large and **Rs 3,050** Extra Large), vs ~**Rs 585–1,699** cited in the proposal for Foodpanda.

### 6.8 Existing-Site Observation: H-13 / G-10 Outlet Selector (Not a Scope Requirement)
- **Observation (`01-location-gate.png`):** On first visit, `bunncrust.com` now presents a full-screen `"Select a location to get started"` gate listing two outlets: **Bun N Crust H-13 Islamabad** (`Shop No. 3 Ground floor U-Tower Opposite NUST Gate No. 2 H-13 Islamabad`, `OPEN NOW`) and **Bun N Crust G-10 Islamabad** (`OPEN NOW`), both truncated with ellipses on `390 px` width (`Bun N Crust H-13 Islama...`, `Bun N Crust G-10 Islama...`). This adds a second blocking gate before the Delivery/Takeaway mode gate.
- **Scope note:** Logged strictly as an empirical observation of the existing site; **G-10 is out of scope** for this project (per `docs/assumptions.md` `ASM-10`: *"G-10 is out of scope; revisit if the manager asks"*), and project scope remains **Bun N Crust H-13, Islamabad**.

