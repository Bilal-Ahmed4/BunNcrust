# Submission readiness and requirement coverage

Last reviewed: 2026-12-18. **Project incomplete; no marks or acceptance guaranteed.** Sources: instructor requirements in docs/source/HCI_Project_Proposal_Requirements.md; team plan in MASTER_BRIEF.md; current repository and Figma inspection.

**2026-12-19 update:** Four low-fi and five early high-fi written-answer records are now logged; a separate feedback-driven R1 Figma revision is applied for you/Alok's review. [Critical analysis and source limits](03-hifi/feedback-analysis-2026-12-19.md). Customer/pilot classification, business facts, human/native/device reviews and phase approvals remain open. Existing Maze results describe the earlier design. The next formal usability study can evaluate the implemented app; do not describe it as an R1 prototype retest unless that actually happens.

**P4 checkpoint, 2026-12-19.** The user approved R1 and Gates A–C. [Gate D](04-implementation/gate-d.md) implements staff actions against the in-process demo provider. Tablet acceptance and human T10 remain open. [Gate C](04-implementation/gate-c.md) covers the customer implementation and the outstanding browser checks. The [Gate B component report](04-implementation/gate-b.md) covers the development gallery, static checks and missing browser evidence. The earlier sequence below is historical. Current next steps are tracked in [PROGRESS](../PROGRESS.md).

## Course minimums versus team targets

The instructor requires initial research with at least five real users through interviews, surveys or observation. The separate requirement of ≥5 interviews AND ≥10 observations is the team's stricter MASTER_BRIEF target. Current included evidence is six interviews and nine observations, with H-12/H-13 limitations. Do not call ten observations an instructor rubric minimum. Preserve the team's recorded shortfall until a genuine observation or an explicitly reviewed scope change resolves it.

The instructor separately requires at least five real customers for usability testing of the built system. Existing interviews do not automatically count as those test sessions.

## Rubric map

| Component | Weight | Existing work | Remaining requirement |
|---|---|---|---|
| Proposal/requirements | 10% | Proposal sources; requirements/personas/scenarios; conditional P1 n=6/9 | Evidence paths/consent references and domain limits; manager details, native Urdu and device gaps; resolve or disclose team observation shortfall |
| Low/high-fi with customer feedback | 20% | Low-fi kit and Figma; 24 high-fi draft screen frames | Record real low-fi feedback, decisions, high-fi revision and feedback; complete interactions/states; customer/manager design approval |
| HCI principles/Fitts/Nielsen | 20% | Traceability; design targets; AI HE first pass covering all ten | Human HE #1 and final HE #2; actual Fitts geometry/distances; complete focus/contrast/reflow evidence and rationale |
| Implementation | 20% | Bilingual customer and staff flows, mock API, synthetic integration checks | Browser and device acceptance, shared demo storage, facilitator, QA and deployment |
| Real-customer usability tests | 20% | Draft test protocol now available | ≥5 real customers on working system; task success/time/errors, ten-item SUS, findings/severity/fixes; separate staff walkthrough per team brief |
| Final report/presentation | 10% | Source material and readiness map | Final report, slides, demo video, process walkthrough, references/evidence, AI disclosure and rehearsal |

Weights are coverage categories, not predicted scores.

## Original sequence from 2026-12-18

1. Pilot the [published low-fi study](https://t.maze.co/624854197) in Maze preview on a real phone, then collect real feedback. It uses static-screen exploration and written questions, not scored first clicks. Keep consent and evidence references. See [study setup](02-lowfi/maze-study-setup-2026-12-18.md).
2. Record actual findings in docs/02-lowfi/feedback-log.md; resolve ADR-0002 and approve P2.
3. Fix high-fi blockers in docs/03-hifi/heuristic-evaluation-01.md, complete states, record the revision and high-fi feedback, human HE and approval.
4. Implement the approved design through P4 gates. Full production vendor integration is outside the team's MVP; keep demo behaviour truthful.
5. Test the implemented app with real customers, analyse results and fix/recheck problems.
6. Assemble final materials and clearly state remaining limitations.

## Agent work prepared on 2026-12-18

- Corrected stale README/progress/Figma assumptions.
- Added linked P3 inventory, design-system handoff, state/behaviour gaps, AI HE #1, accessibility review, Fitts table v1, feedback and changes ledgers.
- Added Maze study protocol and proposed ADR-0002.
- Subsequently published separate low-fi and early high-fi draft feedback studies; no participant responses or design approvals claimed. Pilot high-fi navigation before recruitment and revise/refresh it after low-fi decisions.
- Added P5 task/metrics/SUS collection plan.
- Retained pending human evidence and phase approvals; no empirical scores invented.

## Evidence and operational checks before submission

- [ ] Private evidence references resolve; public repo contains no signed forms/recordings/personal details.
- [ ] Included/excluded records and reasons agree across manifest, analysis and report.
- [ ] H-12-derived findings are not presented as confirmed H-13 operations.
- [ ] Owner confirms menu/prices/hours/fee/minimum/zones/gates and permissions.
- [ ] Unknown-price and sold-out states are distinct.
- [ ] Actual fonts and Urdu copy receive native review.
- [ ] Physical Android/TalkBack/zoom checks completed with device/software/date/evidence.
- [ ] All required prototype interactions and states are covered; independent human HE ratings recorded.
- [ ] Working app and deployment are demonstrated; checks documented with actual outputs/date/commit.
- [ ] P5 records include ≥5 real customers, all required metrics and consent/evidence references.
- [ ] Report includes before/after changes, Fitts rationale, both HE rounds, accessibility limits and AI disclosure.
- [ ] Slides, captioned demo video and live demo are ready.

Unchecked items remain open. A template or planned check does not satisfy the corresponding requirement.
