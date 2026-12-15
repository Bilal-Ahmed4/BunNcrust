# Real-Device Android + TalkBack Baseline Checklist (`bunncrust.com`)

**Purpose:** Record physical-device and screen-reader findings alongside the headless browser baseline in [`baseline-audit.md`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/docs/01-requirements/baseline-audit.md). A partial human check was supplied for 2026-12-15; untested details remain `UNMEASURED`.

**Safety & Boundary Rules:**
- Browse public pages normally as a customer on `https://bunncrust.com` (select Bun N Crust H-13 Islamabad).
- Do not submit a real Email OTP or place a live order. Stop before final order submission.
- Store screen/audio recordings outside Git and log their IDs in `evidence/manifest.csv`.
- Findings below were transcribed from the supplied 2026-12-15 device-check report and `OBS-13`; Codex did not independently retest them.

## 1. Test Environment

| Field | Value |
|---|---|
| Date | 2026-12-15 |
| Tester | `UNMEASURED` |
| Android phone model & OS | Samsung Galaxy A54; Android 14 |
| Mobile browser & version | Chrome; version `UNMEASURED` |
| Screen resolution / width | `UNMEASURED` |
| Network connection | `UNMEASURED` |
| TalkBack version | Enabled; version `UNMEASURED` |
| Recording / screenshot reference | `UNMEASURED` |
| Related observation | `OBS-13`; manual baseline record `BASE-04` |

## 2. Physical-Device & TalkBack Checks

| Check | What to perform | Supplied result | Issues / remaining gap | Status |
|---|---|---|---|---|
| Viewport pinch-zoom and large text | Test pinch zoom and OS font scaling on menu and checkout. | Not reported. | No result for zoom, large text, clipping, or target sizes. | `UNMEASURED` |
| TalkBack item-card announcement | Inspect menu item controls and images. | Images reportedly announced as “Image, image” or skipped. | Exact item-card swipe transcript not supplied; informative image descriptions may be missing. | Partial report; verify |
| TalkBack Add to Cart | Focus and activate the add control. | Controls reportedly announced as “Unlabeled, button, double tap to activate.” | Accessible name missing per report; successful activation not established. | Partial report; verify |
| Cart controls | Inspect labels and activation of cart controls. | Not reported. | Cart labels, focus order, and touch accuracy remain unknown. | `UNMEASURED` |
| Checkout and errors | Inspect focus order and form error announcements; stop before OTP/order submission. | Checkout focus reportedly skipped “Confirm Order” during forward navigation. An invalid-phone error appeared visually but was not announced automatically. In `OBS-13`, Checkout was announced as “Unlabeled”; double-tap did not advance, and staff turned TalkBack off to complete the flow. | OTP behavior was not reported. Verify focus, labels, and error announcements. | Partial report; verify |

## 3. Additional Findings Supplied (2026-12-15)

| Area | Supplied result | Follow-up |
|---|---|---|
| Urdu toggle | Layout reportedly did not switch to RTL; text overlapped icons; TalkBack pronunciation of Urdu was difficult to understand. | Native Urdu UX review and TalkBack testing with Urdu speech settings. |
| Contrast | Report states `#888888` on `#FFFFFF` is `2.7:1`. A direct calculation for those opaque hex colors is approximately `3.54:1`, so the reported ratio does not match the listed colors. | Recheck the rendered foreground/background colors and record a verified ratio before using a contrast metric. |
| Device details | Resolution, network, Chrome version, TalkBack version, and recordings were not supplied. | Keep these fields unmeasured until recorded. |

The supplied results are useful evidence of accessibility barriers, but one device/report does not establish WCAG conformance or prove the underlying technical cause. Verify with additional device testing and a native screen-reader user.
