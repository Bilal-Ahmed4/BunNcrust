# Heuristic evaluation #1 — AI-assisted first pass

Date: 2026-12-18. Evaluator: **Codex (AI-assisted)**. Status: **Draft; human evaluations pending**.

**2026-12-19 follow-up:** This remains the review of the preserved early draft. Separate R1 fixes selected item identity, unknown-price wording, Edit navigation/mode states and clarity issues; see `feedback-analysis-2026-12-19.md` and `changes-made.md`. Do not imply all issues are resolved: quantity/Undo, cancellation/print, staff transitions, full settings/validation and independent human ratings remain open.

Method: read the current Figma inventory and navigation data, inspect screenshots of English menu, checkout, tracker and staff board, and inspect native interactions on item/review/tracker. This is not customer feedback, a completed usability test, or an independent team evaluation. No customer frequency or measured task performance is available. Scope does not include a 1280 px desktop run, a phone presentation run, or full Urdu visual review this round.

Evidence `FIG-REVIEW-2026-12-18`: [inventory JSON](review/figma-inventory-2026-12-18.json), links below. Suggested severities are design-review judgments (0 not an issue; 1 cosmetic; 2 minor; 3 major; 4 catastrophe), not participant results.

## Coverage of all ten heuristics

| # | Heuristic | What was checked / finding | Issue | Suggested max severity |
|---|---|---|---|---|
| 1 | Visibility of system status | Demo notice, open/ETA copy, timeline and staff columns visible. Static state transitions cannot demonstrate feedback after an action | HE-01-07 | 3 |
| 2 | Match with real world | Menu item and price labels; unknown-price items are incorrectly labelled Sold out | HE-01-02 | 2 |
| 3 | User control and freedom | Back navigation exists. Edit, cancel and full removal/Undo path are incomplete | HE-01-03 | 3 |
| 4 | Consistency and standards | Shared visual tokens/CTA sizes; Malai Add opens Behari details | HE-01-01 | 3 |
| 5 | Error prevention | Review exists. Place demo order bypasses validation; fulfilment switch is inactive | HE-01-04 | 3 |
| 6 | Recognition rather than recall | Visible menu/category labels and summary help. Settings/locale routes do not establish preservation of the selected item and checkout context | HE-01-05 | 3 |
| 7 | Flexibility and efficiency | History and accessibility sample links present; quantity/search/persistence paths not complete | HE-01-06 | 3 |
| 8 | Aesthetic and minimalist design | Menu uses clear headings and separators. Unknown operations are still sample figures; no new visual-only issue established in four inspected screenshots | HE-01-02; HE-01-08 | 2 |
| 9 | Error recognition and recovery | A phone error frame exists, but is not connected to functional validation and retains no demonstrated input | HE-01-04 | 3 |
| 10 | Help and documentation | Call is visible; no verified interaction for Call or accessible point-of-need help | HE-01-09 | 2 |

## Issue log

| ID | Screen / evidence | Finding | Suggested severity and rationale | Recommended fix | Status |
|---|---|---|---|---|---|
| HE-01-01 | Menu 25:4, source 25:56 → 25:144 | Malai Boti Add opens the Behari Kabab sheet | 3: wrong item identity can invalidate task outcome | Preserve selected-item identity in item, review and confirmation; retest both items | Open |
| HE-01-02 | Menu 25:4; state 26:84 | Price unconfirmed is presented as Sold out | 2: unclear reason prevents an informed choice | Separate price-pending, availability-unknown and actual sold-out states; manager confirms availability | Open |
| HE-01-03 | Review 25:278; tracker 25:394 | Edit 40:121 and cancel 50:58 have zero native interactions; complete remove/Undo path not demonstrated | 3: prevents key recovery tasks | Add editable/removal and eligible-cancel states, with ≥8-second Undo where required | Open |
| HE-01-04 | Review 25:278 | Delivery 40:126 and Takeaway 40:128 have zero native interactions; Place goes straight to tracker | 3: cannot evaluate pickup or error prevention reliably | Add fulfilment/validation/pending/error branches and retained data | Open |
| HE-01-05 | Settings and EN/UR routes | Shared destination screens do not demonstrate preservation of item/cart/current activity | 3: continuing activity may be reset; requires behavioural inspection | Preserve context, return to originating screen; validate across item and checkout flows | Open; behavioural impact to verify |
| HE-01-06 | Item 25:144 | Quantity − 40:63 and + 40:66 have zero native interactions | 3: customisation task cannot be completed | Wire quantity and correct totals; do not score quantity tasks until ready | Open |
| HE-01-07 | Staff board 27:55 | Accept 43:24 and Mark ready 43:32 have zero native interactions | 3: staff workflow and visibility of updates cannot be evaluated | Add pending/advanced states and customer tracker counterpart | Open |
| HE-01-08 | Review 25:278 | English review is 390×1180, other customer frames typically 390×844 | 2: inconsistent presentation may distort mobile testing | Standardize viewport and verify all summary content is reachable in Figma and Maze | Open; presentation check pending |
| HE-01-09 | Menu 25:4 / tracker 25:394 | Visible Call/print actions have no demonstrated functional equivalent; print 50:56 has zero native interactions | 2: promised fallback/action cannot be evaluated | Provide safe explanatory prototype overlay; implement real phone/print later without exposing private details | Open |
| HE-01-10 | Font frame 43:129 | U2 is Noto Sans Arabic stand-in, not the proposed Noto Naskh | 2: comparison would not answer the proposed font question | Test actual fonts or formally change comparison; native Urdu review remains pending | Open |

The fixed screenshots do not show the entire contents of scroll areas. Offscreen content is not automatically a clipping defect; presentation and Maze checks remain needed.

## Human evaluation protocol

At least two team members independently explore key tasks/states, then perform a heuristic walkthrough (MASTER_BRIEF §13). Keep their ratings independent from this AI first pass. Record evaluator codes, date, frame/state, issue, screenshot/evidence reference, severity 0–4 and rationale. Include all ten heuristics; “no issue found” must state the checked scope.

| Issue | Evaluator E1 | Evaluator E2 | Optional E3 | Mean of actual human ratings | Discussion if gap ≥2 | Final decision |
|---|---|---|---|---|---|---|
| ⟦TO BE REVIEWED⟧ | ⟦PENDING⟧ | ⟦PENDING⟧ | ⟦PENDING⟧ | ⟦UNMEASURED⟧ | ⟦PENDING⟧ | ⟦PENDING⟧ |

After fixes, inspect the changed interactions and capture before/after evidence. Do not label HE #1 complete until the agreed human review is recorded. Repeat HE #2 on the final application.
