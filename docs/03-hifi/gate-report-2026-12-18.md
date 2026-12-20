# Documentation and prototype review checkpoint

Date: 2026-12-18. **This is not a P2 or P3 closing gate. Both remain unapproved.**

## 1. Done

Updated README.md, PROGRESS.md, docs/assumptions.md, requirements.md, synthesis.md and MASTER_BRIEF.md to reflect existing Figma drafts and the difference between course minimums and stricter team research targets. Updated low-fi guidance, AI disclosure and traceability.

Created:
- docs/03-hifi/prototype-link.md
- docs/03-hifi/screen-specs.md
- docs/03-hifi/design-system.md
- docs/03-hifi/heuristic-evaluation-01.md
- docs/03-hifi/accessibility-review.md
- docs/03-hifi/feedback-log.md
- docs/03-hifi/changes-made.md
- docs/03-hifi/review/figma-inventory-2026-12-18.json
- docs/04-implementation/fitts-table.md
- docs/02-lowfi/maze-study-plan.md
- docs/decisions/ADR-0002-prototype-validation.md (proposed)
- docs/05-testing/test-plan.md (not executed)
- docs/submission-readiness.md

## 2. Evidence status

Existing included P1 counts remain n=6 interviews/n=9 observations, with prior exclusions and H-12/H-13 limits preserved. Real low-fi/high-fi session results, manager confirmation, native Urdu approval, final usability sessions and private folder references remain pending. No research data were added or altered.

New evidence is a Figma structural read and design-review judgment only. P3 page contains 24 screen frames, one font research frame, one status banner and 85 navigation source controls; 78 are within screen frames. Target measurements are local design pixels, not browser/device measurements.

## 3. Decisions and rationale

Maze can support low-fi first-click tasks and high-fi prototype tasks with real customers. Keep those stages separate, revise the high-fi after low-fi findings and retain the real chronology. Heuristic review complements customer feedback.

AI HE first pass covers all ten heuristics. Independent human ratings remain required by the team's evaluation protocol. ADR-0002 records proposed evaluation workflow; category/customisation/review/font choices remain undecided.

Ten observations is a team-brief target; the instructor's initial research minimum is five real users through interviews, surveys or observation. Final testing separately needs at least five real customers on the working system.

## 4. Checks run and actual output

- Read current repository/source requirements and existing application home page; main ordering UI is still a setup notice.
- Figma screenshot inspection: menu 25:4, checkout 25:278, tracker 25:394 and staff board 27:55.
- Native interaction reads confirmed zero interactions for quantity −/+, Edit, Delivery/Takeaway, cancel/print and staff Accept/Mark ready in the inspected nodes.
- Figma geometry: Add 96×48; cart CTA 192×56; Place order 358×56; language/accessibility/close 48×48; quantity controls 48×48; cancel 350×48.
- Documentation link check: 15 files checked, 0 broken local links before adding this checkpoint (which has no Markdown links).
- git diff --check: exit 0.
- No app tests, build, Lighthouse, axe, rendered contrast, actual phone/TalkBack or Maze import/publication checks were run. Existing historical test results were not reasserted.
- No Figma edits, commits, pushes or phase tags in this update.

## 5. Open risks

HE-01-01–10 identify wrong-item navigation, price-pending/sold-out conflation, inactive recovery/quantity/fulfilment/staff controls, incomplete state preservation, inconsistent review viewport, unverified help/print and invalid Naskh stand-in comparison. See heuristic-evaluation-01.md.

Actual Fitts approach distances/ID, full accessibility evidence, complete screen states, customer feedback and approvals remain open. Current prototype is not ready to score unsupported goal-based tasks in Maze.

## 6. Next step

Collect low-fi first-click/qualitative feedback through the prepared protocol and a manager walkthrough. Record findings, resolve P2 decisions and obtain approval. Fix and revise the existing high-fi draft; obtain its feedback and human review before approval. Implement and evaluate the working application afterward.

## 7. Questions

None blocking this documentation checkpoint. No approval or customer result has been assumed.

