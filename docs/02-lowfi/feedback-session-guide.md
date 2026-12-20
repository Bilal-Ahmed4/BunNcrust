# Phase 2 — Low-Fidelity Feedback Session Guide (`§17.1`)

**Method update (2026-12-18):** Maze first-click tasks and follow-up questions may support this walkthrough; see [maze-study-plan.md](maze-study-plan.md). Existing high-fi screens are early drafts, not evidence of low-fi feedback or approval. Keep low-fi findings, subsequent revision and high-fi feedback as separate dated records. A read-aloud script is a label-comprehension exercise, not a TalkBack operability check. Use actual fonts for the font comparison; the current Naskh-labelled Figma sample is explicitly a Sans stand-in and cannot establish a Naskh preference.

**Purpose:** Evaluate the `docs/02-lowfi/` greyscale paper / A5 wireframes, the **three risky IA alternatives** (`alternatives.md`), **Urdu font readability** (`Noto Nastaliq Urdu` vs `Noto Naskh Arabic`), and optional **TalkBack label comprehension** with target customers (aiming for H-13 diversity) and the **Bun N Crust H-13 manager/counter staff** before building P3 Hi-Fi screens.

**Ethics & Privacy Rules (`MASTER_BRIEF` §16.3, §17.1, §20.6):**
- Confirm adult age + verbal/written consent (`CONS-*` reference logged in `manifest.csv` outside Git).
- State clearly: **"This is an early greyscale design sketch for a university project; no real food order will be sent."**
- Assign anonymous feedback codes only (`FB-LF-01`, `FB-LF-02`…). Never write names, phone numbers, or faces into `feedback-log.md` or paper A5 sheets.

---

## 1. Session Structure (`20–30 minutes` per participant)

### Part A — Warm-Up & Language / Device Context (`3 min`)
1. Record participant code (`FB-LF-xx`), age band, reading preference (`English` / `Urdu` / `Mixed`), vision/assistive needs (`large text`, `glasses`, `dark mode`, `TalkBack` if applicable), and whether they use `Delivery`, `Takeaway`, or `Staff counter`.
2. Show `WF-01` (or `WF-01-UR` for Urdu readers). Do **not** explain icons or headers yet.

### Part B — First-Click & Think-Aloud Tasks (`12–15 min`)

Read scenarios neutrally without pointing to buttons or saying UI button labels:

| Task | Prompt Read Aloud | What to Observe (`feedback-log.md`) | Target Wireframes |
|---|---|---|---|
| **T-LF1 (Entry, Call & Status)** | "You want dinner around 10:00 PM from Bun N Crust H-13. Looking only at this first screen, can you tell if they are open, how much delivery costs to H-13, or how you would phone them?" | First-click accuracy on top status bar vs `Call` button; any confusion over `Open now` or delivery fee/gate cue. | `WF-01` / `WF-01-UR` |
| **T-LF2 (IA Alt 1 & 2: Find & Customise)** | "Show me how you would find **Behari Kabab Pizza (Rs 1,350)** or check **Kabab Crust Pizza** and add one with a cooking note." | Compare **Option 1A** (flat sticky rail) vs **Option 1B** (grouped Pizza Styles switcher); then **Option 2A** (bottom sheet) vs **Option 2B** (full-height route). Note hesitation on `priceTBC`. | `WF-01`, `WF-02` / `WF-02-UR`, `alternatives.md` |
| **T-LF3 (IA Alt 3 & Recovery)** | "You want delivery to H-13 outside a security gate, or actually decide to switch to pickup instead, and want to fix a mistake. Walk me through this screen." | Whether participant spots `Delivery` vs `Takeaway`, finds Block/Landmark/Gate Note (`> 30` chars), notices `Undo` on item removal, and prefers **Option 3A** (single screen) vs **Option 3B** (2-step). | `WF-04` / `WF-04-UR`, `alternatives.md` |
| **T-LF4 (Accessibility & Urdu)** | *(Urdu / accessibility check)* "How would you make the text larger, turn on dark mode, or switch to Urdu? Compare these two Urdu cards—which is easier to read and spot buttons on?" | Taps to find `Aa/UR` (`WF-03`); Urdu font choice (`Noto Nastaliq` vs `Noto Naskh`); check icon overlap or wording errors in `ur.json` copy; if TalkBack user, read out spoken `<button>`/`alert` script and test comprehension. | `WF-03`, `WF-01-UR`, `WF-04-UR`, `WF-05-UR` |

### Part C — Manager / Counter Staff Walkthrough (`15 min`, separate session)
Show `WF-07` (Staff Console Order Board) + `A5-03`:
1. Ask staff to trace what happens when a customer orders to H-13 with a long gate/landmark note (`OBS-12` check) and how they toggle Store Open/Closed at closing time (`OBS-06` check).
2. Ask the manager to supply real verified values (`⟦CONFIRM WITH MANAGER⟧`): full menu categories & items, `priceTBC` prices & crust sizes, exact H-13 opening hours, delivery fee/minimum/zones, Student Deal/promo status, and gate-entry policy.

### Part D — Co-Design Sketch & Wrap-Up (`5 min`)
Hand over a blank printed A5 frame (`printable-a5-templates.md`) so the participant can circle confusing terms or sketch any missing control. Thank them and log every distinct observation/quote as its own row in `feedback-log.md`.
