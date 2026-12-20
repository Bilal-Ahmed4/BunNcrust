# Feedback analysis and R1 decisions

Date: 2026-12-19. **Applied for team review; no phase approval or measured improvement claimed.**

## Evidence and limits

The previous conversation turn inspected Maze on 18 December: low-fi had 6 starts, 4 completions, and four answers per written question; high-fi had 9 starts, 8 displayed completions, 8 Yes / 1 No consent responses, and five answers per written question. The No response ended at Thank you; one consenting record dropped off, leaving seven consenting completions. These are historical UI counts, not a fresh 19 December fetch.

Sources: [low-fi results](https://app.maze.co/projects/624854194/mazes/624854197/results), [high-fi results](https://app.maze.co/projects/624854194/mazes/624857673/results). Public notes use LF-P01–04 and HF-P01–05. Source-ID mapping is in ignored private-evidence/maze-review/participant-map.json. Consent Yes was visible for those records. Separate signed-consent references, recruitment identity/unique-person verification and team/practice classification were not supplied; do not silently count them as independently verified real customers.

Alternatives appeared A then B, with static exploration. Four low-fi written records favored grouped categories B 3/4, full item page B 4/4 and guided checkout B 4/4. These small, fixed-order preferences suggest a direction; they do not prove faster performance or population preference. The five high-fi written records describe the early draft, which predates this feedback-driven revision. They are not a retest of R1.

## Critical assessment

| Feedback | Decision and reason | Complexity effect |
|---|---|---|
| Grouped categories B, 3/4 | Keep direct menu entry and offer optional grouped browsing. A new category gate would contradict menu-first; one respondent explicitly preferred fewer taps | No extra mandatory entry step |
| Full item page B, 4/4 | Use full-page item details with an Urdu counterpart; it provides room for notes and future verified choices | Replaces the sheet rather than adding another screen |
| Two-step checkout B, 4/4 | Use details/mode → one final review, with Back. The old high-fi “two-step” view only showed step 2 | Adds one Next action; app testing must establish whether reduced scrolling outweighs navigation |
| Takeaway expectations, 4/4 | Hide delivery-address fields, remove delivery fee, retain name/phone and show pickup-time confirmation | Alternative states of the same two steps |
| Show item/fee/total | Explicit sample item amount, delivery fee and emphasized estimated total; takeaway has no delivery fee | Clearer information, no extra action |
| Explain the time asterisk | Label Estimated arrival directly; pickup time remains awaiting confirmation | Replaces ambiguous notation |
| Label Aa | Same respondent called Aa understandable and later requested a label. Add Text size/Urdu equivalent without claiming a task failure | Same utility slot; no new settings menu |
| Urdu spacing and small text | Enlarge small copy and fix header and price-row reflow; keep logical RTL mirroring | Larger text can require more scrolling; native/device review pending |
| Change Rs/digits for Urdu | Defer a convention change based on one preference; preserve current currency and numeric convention | Avoid unnecessary formatting complexity before native review |
| Add sizes, extras, descriptions or photos | Keep missing options explicit until owner supplies facts/assets | No invented option prices, ingredients or images |
| Say prices may change “after confirmation” | Reject that exact implication; use sample/unconfirmed wording. A future price change must return to review | Preserve the review/price agreement |
| Quantity buttons were easy to use | Contradicts the inspected inactive controls; record as self-report, not working-feature evidence | Quantity implementation and validation remain open |

## R1 changes

[R1 Figma page](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30): **P3 · Feedback revision · 19 Dec**. Original studied P3 page 2:2 and P2 study page 60:6 retained; live Maze studies were not refreshed or changed.

R1 has 33 top-level frames: 24 copied screens plus nine matched customer state/language counterparts. Some copied state/theme/staff/legacy samples remain reference views, not completed functionality. Preferred customer paths use full-page detail and two-step delivery/takeaway checkout in EN/UR.

The old menu sent both Behari and Malai to Behari details. R1 stores selected English/Urdu item names through detail, checkout and tracker, and stores the fulfilment choice when editing/viewing the cart. This is a single-item, same-price sample, not a full dynamic cart. Unconfirmed price is separated from a sold-out claim.

## Checks actually made

- Native interaction overview: 124 interactions. Targeted navigation audit found no destination outside the revision page; item-name and takeaway conditionals were read back.
- Editable structure: 628 TEXT, 593 FRAME, 39 RECTANGLE, 34 INSTANCE; no image-filled nodes or flattened UI screenshots. Product fonts remained Inter and Noto Sans Arabic.
- Menu, item, delivery details/review, takeaway details/review, Urdu menu/review/settings inspected visually. Targeted fixes addressed header clipping, price-row overflow and the selected Urdu button.
- Source studied-menu navigation was read back unchanged. No Maze responses, new research quotes, app tests, commits, tags, pushes or phase approvals generated.
- Before/after exports and native audit: [review/2026-12-19](review/2026-12-19/).

Quantity, cancellation, print, staff transitions, full settings/validation, physical-device behaviour and measured contrast/zoom/TalkBack remain incomplete or unverified. Native Urdu copy/font approval and owner operations are pending.

## Gate checkpoint

1. Done: feedback logs, critical analysis, separate R1 Figma revision, navigation/copy changes, before/after exports and progress/traceability.
2. Evidence: Maze records above; customer/pilot classification and private consent/evidence completion remain with the team. No R1 retest.
3. Decisions: selective clarity changes and useful alternatives, preserving menu-first, one final review and explicit unknowns.
4. Checks: native structure/font/interaction reads and visual inspection; no measured usability gain.
5. Risks: small fixed-order sample, early high-fi chronology, incomplete controls, owner facts and native/device review.
6. Next: you and Alok review R1 and record acceptance/changes. Manager business facts remain separate and pending. P2/P3 gates remain open; final implemented-app study still requires at least five real customers with task metrics/SUS.
7. Questions: none blocking the requested revision; no approval assumed.
