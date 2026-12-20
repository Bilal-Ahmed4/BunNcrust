# P3 changes and evidence ledger

Status: updated 2026-12-19. **R1 follows the recorded Maze responses; team acceptance and a revised-design retest are not claimed.** See [critical analysis](feedback-analysis-2026-12-19.md) for participant-source limitations.

## Earlier AI-assisted design revision

The conversation records prior revision work in the existing Figma file. Those screens were re-inspected on 2026-12-18. These earlier changes predated the recorded FB-LF/FB-HF findings and must not be attributed to them. The later R1 ledger below is separate.

| Change | Rationale / source | Current evidence | Before evidence | Validation limit |
|---|---|---|---|---|
| Simplified menu rows, typography, spacing and action hierarchy | AI-assisted design review; existing readability requirements | Menu 25:4 | Not archived in repo; retrieve actual Figma version/export | No measured improvement or customer preference |
| Kept research alternatives outside main customer flow | Distinguish research controls from customer actions | Page 2:2 / researcher links | Not archived | 7 researcher navigation controls are outside screen frames; exclude from Maze |
| Rebuilt key Urdu layouts and theme/large-text examples | FR-10 and NFR-07 | 26:336, 26:397, 26:438, 26:224, 26:269, 26:304 | Not archived | Native review and runtime accessibility pending |
| Updated shared controls and demo/staff copy | Consistency and clear academic demo status | 24:136 and staff 27:4/55/101 | Not archived | Static controls are not fully functional |

## Customer-driven changes to record after real feedback

| Change ID | Feedback ID | Original frame/version + screenshot ref | Decision/rationale | Revised frame/version + screenshot ref | Retest evidence | Status |
|---|---|---|---|---|---|---|
| R1-01 | FB-LF-01 | 25:4 / 25:79; before-menu.png | Optional grouping, direct menu entry retained | 146:31 / 146:92 | Not retested | Applied for team review |
| R1-02 | FB-LF-02 | 25:144 / 25:183 | Full item page preferred by 4/4 written records | 146:166 / 148:179 | Not retested | Applied |
| R1-03 | FB-LF-03 | 25:278 / 25:350; before-review.png | Actual details → one final review, Back and final-submit separation | 146:246 / 146:308; after-delivery-review.png | Native actions read back; no customer retest | Applied |
| R1-04 | FB-LF-04 | 25:278 static mode controls | Takeaway removes delivery fields/fee and retains chosen mode on item edit | 148:30 / 148:92 / 148:120; EN/UR counterparts | Native state/action inspection only | Applied |
| R1-05 | FB-LF-05–07; FB-HF-03 | 26:336 and early Aa headers | Clear reading labels, larger copy, Urdu header/row reflow | 146:646 / 149:38 and matched views; after-urdu-menu.png | Visual inspection; native/device approval pending | Applied |
| R1-06 | FB-LF-10; FB-HF-04 | Item sample note | Explicit unknown options; no post-confirmation price-change implication | 146:166 / 148:179 | No owner confirmation invented | Applied |
| R1-07 | FB-HF-01 | 25:350; before-review.png | Item/fee/estimated total visible separately | 146:308 / 148:92; after-delivery-review.png / after-takeaway-review.png | Visual inspection only | Applied |
| R1-08 | FB-HF-02,06 | 25:394 / 26:438 | Explicit estimates and pickup confirmation state | 146:336 / 148:120 / 146:744 / 148:319 | No live-status test | Applied |
| R1-09 | HE-01-01/02, structural inspection | 25:47/56 both opened Behari; price unknown labelled sold out | Preserve selected English/Urdu item name; separate unconfirmed price from unavailable | 146:64/71 → 146:166 with selection variables; 146:462 | Native bindings/actions read back | Applied; broader cart remains incomplete |

All screenshot filenames above are relative to `review/2026-12-19/`. Exact source/copy maps and native audit are stored there. Source studied pages and live Maze studies were not changed by R1.

## Current technical review fixes

Use HE-01-01 through HE-01-10 from [the review](heuristic-evaluation-01.md) as the open fix list. No Figma fixes were made during the documentation-only review on 2026-12-18. Preserve actual before screenshots before changing these nodes.

## Later study preparation on 2026-12-18

For the user's Maze request, added a P2 flow start and a separate `Maze · Low-Fi customer study` page (`60:6`) containing 12 phone-only copies with flow starts and vertical overflow for long reviews. This isolates the static sketches from researcher annotations. P3 artwork/interactions and the open HE defects were not changed. Imported both designs and published two feedback instruments; see [the setup record](../02-lowfi/maze-study-setup-2026-12-18.md). These are AI-assisted instrument changes, not customer-driven revisions or phase completion.

## User acceptance — 2026-12-19

The user approved R1 after the revision summary. This accepts the applied changes; customer retest results, independent Alok review, native Urdu approval and owner business confirmations remain outstanding. Next implementation step: Prompt 4.A, structure and contracts.
