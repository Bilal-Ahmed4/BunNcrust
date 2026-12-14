# Baseline Audit of Existing Site (`bunncrust.com`)

**Purpose (§2.4):** Establish verifiable before-metrics so our final report's *"why it is better than today"* and before/after Fitts & accessibility tables cite real measurements, not guesses.  
**Boundary rule:** Humans browse `bunncrust.com` normally on a phone / DevTools and record tasks and Lighthouse/axe outputs. Never scrape at scale or call private vendor APIs.

---

## 1. Verified Facts (14 Dec 2026)

Already verified from initial page inspection & proposal Figures 1–2 (`docs/source/HCI_Project_Proposal.md`):
- **Platform:** Built with Next.js on a third-party ordering platform (ePOSmatic per proposal).
- **Zoom lock:** Viewport meta contains `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no` — pinch-zoom is disabled (fails WCAG 1.4.4 Resize Text and axe `meta-viewport`).
- **Rendering:** Plain HTML fetch returned only cover photo and logo, indicating client-side menu rendering.
- **Proposal Fig 1–2 observations (to measure below):**
  - Landing "mode gate" (`HOW WOULD YOU LIKE TO ORDER?` — Delivery / Takeaway, both `30–45 min`) blocks the menu before any content is visible.
  - Sticky category chip rail clips later categories (`Oven Baked Wings` cut off).
  - Item cards show duplicated name and description text (no ingredient/size clarification).
  - Small gradient `+ Add` buttons and tiny uppercase labels.

---

## 2. Environment & Recording Metadata (`⟦TO BE COLLECTED⟧`)

- **Audit Date:** `⟦TO BE COLLECTED⟧`
- **Phone Tested:** `⟦TO BE COLLECTED⟧` (mid-range Android, screen size, OS/browser version)
- **Desktop DevTools Emulation:** `390 × 844`, network preset (`Slow 4G` / `Fast 3G`)
- **Evidence Folder Path:** `⟦TO BE COLLECTED⟧` (screenshots, screen recordings, Lighthouse JSON/HTML, axe JSON)

---

## 3. Task Walkthrough on Existing Site (Tasks T1, T4, T5, T7 from §19)

Humans screen-record performing these tasks on `bunncrust.com` and log exact counts:

| Task | Description | Taps | Screens | Time (s) | Errors / Friction Observed | Recording ID |
|---|---|---|---|---|---|---|
| **T1** | Open site → find & add a Stuffed Crust / Special pizza | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| **T4** | Modify cart / remove item / undo | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| **T5** | Navigate to checkout & inspect review/payment/mode options | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| **T7** | Check order tracking / status visibility (if available without real order) | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |

---

## 4. Automated Audits (Lighthouse Mobile + axe-core)

- **Lighthouse Mobile Scores:** Performance `⟦TO BE COLLECTED⟧` · Accessibility `⟦TO BE COLLECTED⟧` · Best Practices `⟦TO BE COLLECTED⟧` · SEO `⟦TO BE COLLECTED⟧`
- **Key Lighthouse Metrics:** FCP `⟦TO BE COLLECTED⟧` · LCP `⟦TO BE COLLECTED⟧` · CLS `⟦TO BE COLLECTED⟧` · TBT `⟦TO BE COLLECTED⟧`
- **axe-core Violations (count & top rules):** `⟦TO BE COLLECTED⟧`

---

## 5. Measured UI & Fitts Baseline (`390 × 844`)

| Measurement | Existing Site Value | Notes / Screenshot Ref |
|---|---|---|
| Viewport `<meta>` string | `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no` | Verified 14 Dec 2026 |
| Smallest visible font size (px) | `⟦TO BE COLLECTED⟧` | Check "HOW WOULD YOU LIKE TO ORDER?", badges, prices |
| Contrast: landing uppercase prompt | `⟦TO BE COLLECTED⟧` | Sample foreground vs scrim/photo |
| Contrast: category chips & price/desc | `⟦TO BE COLLECTED⟧` | |
| `+ Add` button size (`W × H` px) | `⟦TO BE COLLECTED⟧` | Fitts baseline `W` |
| `+ Add` distance from previous tap (`D` px) | `⟦TO BE COLLECTED⟧` | Fitts baseline `D` & `ID = log₂(D/W + 1)` |
| Cart bar / cart icon size (`W × H` px) | `⟦TO BE COLLECTED⟧` | |
| 200% browser zoom behaviour (if forced) | `⟦TO BE COLLECTED⟧` | Any horizontal scroll / clipping? |
| Screen reader announcement for 1 item card | `⟦TO BE COLLECTED⟧` | TalkBack / VoiceOver / NVDA transcript |

---

## 6. Unknowns Checklist (§2.3 — fill during walkthrough)

- [ ] Item customisation & sizes flow: `⟦TO BE COLLECTED⟧`
- [ ] Cart UI & edit/remove behaviour: `⟦TO BE COLLECTED⟧`
- [ ] Checkout fields & whether login is forced: `⟦TO BE COLLECTED⟧`
- [ ] Payment methods offered: `⟦TO BE COLLECTED⟧`
- [ ] Confirmation & order tracking: `⟦TO BE COLLECTED⟧`
- [ ] Language options / Urdu support: `⟦TO BE COLLECTED⟧`
- [ ] Delivery area, fee & minimum order: `⟦TO BE COLLECTED⟧`
- [ ] Opening hours & closed-store handling: `⟦TO BE COLLECTED⟧`
- [ ] Foodpanda vs `bunncrust.com` category/price tier comparison: `⟦TO BE COLLECTED⟧`
