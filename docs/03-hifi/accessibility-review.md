# Design-time accessibility review

Date: 2026-12-18. **Partial structural inspection, not WCAG conformance or a TalkBack pass.**

## Measured design targets

Values are Figma local design pixels read from nodes, not browser bounding boxes or physical phone measurements.

| Target | Node | W × H | Native interaction count | Scope |
|---|---|---|---|---|
| Quick add | 25:47 | 96 × 48 | 1 | Navigation only |
| View cart | 25:72 | 192 × 56 | 1 | Navigation only |
| Place order | 25:343 | 358 × 56 | 1 | Navigates, no demonstrated validation |
| Language | 25:16 | 48 × 48 | 1 | Navigates to Urdu sample |
| Accessibility | 25:18 | 48 × 48 | 1 | Navigates to settings sample |
| Close item | 25:152 | 48 × 48 | 1 | Returns to menu |
| Quantity minus / plus | 40:63 / 40:66 | 48 × 48 each | 0 each | Visible but inactive |
| Cancel order | 50:58 | 350 × 48 | 0 | Visible but inactive |

The 85 navigation source controls in the compact inventory are at least 48×48 in this snapshot. That does not cover every apparent interactive element, gaps, offscreen reachability or effective touch area. See [Fitts table](../04-implementation/fitts-table.md).

## Checks and limits

| Requirement | Current evidence | Remaining check |
|---|---|---|
| Contrast / NFR-02 | Colour variables and theme samples exist; older token checks are historical | Measure actual rendered foreground/background pairs, states, outlines and icons in each theme; no new contrast pass claimed |
| Text size / NFR-03 | Larger-text sample exists | Inspect computed typography, all four text steps, 200% zoom, 320 px reflow, spacing overrides, Urdu glyph height |
| Semantics / NFR-05 | Figma labels can communicate intended names | Native web buttons/links, landmark/headings, focus order, modal trap/return, live errors and TalkBack require the coded app and real device |
| Language / NFR-07 | Three key Urdu high-fi screens plus font research frame present | Native review, real RTL interaction, Latin-number isolation, state preservation, pronunciation |
| Non-colour cues | Tracker labels and numbers; staff column labels visible | Check each status, error, selected option and unavailable state in all themes |
| Motion | Reduce-motion statement shown | Interactive preference and actual reduced-motion behaviour unverified |
| Error prevention | Review and phone-error examples exist | Connect validation, error focus, retained inputs, retry, Undo and cancellation |
| Keyboard and touch | Some target dimensions measured | Full keyboard traversal, no traps, focus visibility, spacing and real-device reach remain unmeasured |

## Intended reading and focus order

Menu: demo notice → restaurant/status → Call/language/accessibility → heading → search/categories → item name/price/action → cart summary/action.

Review: heading → editable items/shared note → fulfilment → contact → delivery fields only if needed → payment/fee/total → submit → announced errors with focus to summary/field. Preserve the user's entered details.

Tracker: order code/status/ETA → stages → itemised summary/full notes → eligible cancel → help/menu.

Staff: page heading/status → filters/board column → ticket identity/mode/notes → relevant action. Updating a ticket must announce the change without losing focus.

These are specifications; they have not been verified as screen-reader behaviour.

