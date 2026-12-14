# Real-Device Android + TalkBack Baseline Checklist (`bunncrust.com`)

**Purpose:** Fill the physical-device and screen-reader gaps left `UNMEASURED` by the headless browser baseline audit ([`baseline-audit.md`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/docs/01-requirements/baseline-audit.md)).  
**Safety & Boundary Rules:**
- Browse public pages normally as a customer on `https://bunncrust.com` (select **Bun N Crust H-13 Islamabad**).
- **DO NOT submit a real Email OTP or place any live order** unless explicitly testing with a team member's own email and stopping strictly **before** any final order submission.
- Store screen/audio recordings outside Git in the shared private evidence folder and log their IDs in [`evidence/manifest.csv`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/evidence/manifest.csv).
- Leave every cell as `UNMEASURED` until a human performs the check and records the real observation.

---

## 1. Test Environment

| Field | Value |
|---|---|
| **Date** | `UNMEASURED` |
| **Tester (Team Member)** | `UNMEASURED` |
| **Android Phone Model & OS** | `UNMEASURED` |
| **Mobile Browser & Version** | `UNMEASURED` |
| **Screen Resolution / Width** | `UNMEASURED` |
| **Network Connection** | `UNMEASURED` *(e.g. 4G / 3G / Wi-Fi)* |
| **TalkBack Version** | `UNMEASURED` |
| **Recording / Screenshot Ref** | `UNMEASURED` |

---

## 2. Physical-Device & TalkBack Checks

| Check | What to Perform on `https://bunncrust.com` (H-13) | Measured Result / Transcript | Issues Observed | Status |
|---|---|---|---|---|
| **1. Viewport Pinch-Zoom Test** | Attempt two-finger pinch-zoom on Location Gate, Mode Gate, Menu (`/menu`), and Checkout Step 1. Also test OS Font Size = Large/Largest in Chrome Android. | `UNMEASURED` | `UNMEASURED` | `UNMEASURED` |
| **2. TalkBack: Item Card Announcement** | Turn on TalkBack, swipe to `Cheese Crust Pizza` under `STUFF CRUST PIZZA`. Record exact spoken announcement and swipe order. | `UNMEASURED` | `UNMEASURED` | `UNMEASURED` |
| **3. TalkBack & Touch: `+ Add` Button** | Attempt to focus and activate the `+ Add` pill via TalkBack swipe + double-tap, then test one-handed thumb tap accuracy. | `UNMEASURED` | `UNMEASURED` | `UNMEASURED` |
| **4. TalkBack & Touch: Cart Controls** | Add 1 item (`Takeaway` avoids location modal), open floating Cart pill (`View cart`), and inspect TalkBack labels & tap ease for `Close`, `Edit`, `−` (`Decrease quantity`), `+` (`Increase quantity`), `Clear Cart`, and `Proceed to Checkout`. | `UNMEASURED` | `UNMEASURED` | `UNMEASURED` |
| **5. Checkout Step 1 & Email OTP Step** | Tap `Proceed to Checkout` and test TalkBack focus/labels on `Order Type`, `Email *`, `Order Instructions`, and `Continue`. **STOP before submitting an OTP or placing any order.** | `UNMEASURED` | `UNMEASURED` | `UNMEASURED` |
