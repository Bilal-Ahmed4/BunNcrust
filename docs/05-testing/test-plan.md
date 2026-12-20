# P5 usability test plan — working application

Prepared 2026-12-18. Status: **Protocol draft, not executed; P5 has not started.** Source: instructor phase 5 and MASTER_BRIEF §19. This plan does not approve P2/P3 or bypass implementation.

## Participants, roles and evidence

Recruit at least five real customers for the implemented system, with representative H-13/Urdu/reading/device needs where feasible. Include some people who did not provide earlier design feedback, and document the actual sample. Conduct a separate manager/staff task. Obtain consent before collecting data. Use codes P01 etc.; staff code ST01. Keep signed forms and recordings in restricted storage.

Suggested team roles from the brief: Bilal facilitates; Aqib records; Alok observes. Confirm actual facilitators and devices per session. One internal pilot checks the study setup and is not counted as a customer session.

No real kitchen orders or payments. Use clearly labelled test contact/address data. Reset demo data between sessions and verify customer/staff share persistent demo state.

## Tasks

Read scenario prompts, not button instructions. Use only actual owner-confirmed menu options or clearly disclosed test fixtures; do not invent pizza sizes or ingredients.

| Task | Neutral scenario | Success definition |
|---|---|---|
| T1 | Find a specified confirmed menu item and add one | Correct item and quantity in cart |
| T2 | If confirmed modifiers exist, choose specified options and state the price | Correct choices and total; otherwise document task adaptation |
| T3 | Remove an accidental item, then restore it | Removal followed by Undo restoring exact item |
| T4 | Order for pickup using the test contact card | Takeaway order; no delivery address/fee; confirmation understood |
| T5 | Order for delivery using the test address card and state the total | Delivery fields/notes preserved; correct full cost; confirmation |
| T6 | Repeat the seeded previous order, if Should feature built | Review/reorder without automatic placement; changes noticed |
| T7 | Find the current order status and expected readiness | Correct status and ETA interpretation |
| T8 | Make text larger and switch to Urdu or high contrast | Settings changed and task state preserved |
| T10 staff | Accept a test order with a long gate note, then mark it ready | Full note visible; customer tracker reflects transition |

If a task is unavailable, record “not implemented/not tested,” the scope decision, and its effect. Never score an unsupported task as a participant failure.

## Metrics

Start time after reading the task and indicating the starting screen; stop when the defined outcome occurs or the participant stops. Record help separately. Success categories: unaided, assisted, failed; preserve denominator of actual attempts. Log discrete observed errors with an operational definition; prototype misclicks are a different measure.

After each task ask SEQ 1–7, from very difficult to very easy. After all tasks collect the ten SUS responses in their original order, each 1 strongly disagree to 5 strongly agree (MASTER_BRIEF Appendix C). Native-reviewed Urdu instrument is still needed for an Urdu administration.

| Participant | Consent/evidence ref | Device/browser | Task | Success category | Time seconds | Errors + definition | Help given | SEQ | Notes |
|---|---|---|---|---|---|---|---|---|---|
| ⟦TO BE COLLECTED⟧ | ⟦PRIVATE REF PENDING⟧ | ⟦UNMEASURED⟧ | ⟦PENDING⟧ | ⟦PENDING⟧ | ⟦UNMEASURED⟧ | ⟦UNMEASURED⟧ | ⟦PENDING⟧ | ⟦UNMEASURED⟧ | ⟦PENDING⟧ |

## SUS response sheet and scoring

Use the ten items already reproduced in MASTER_BRIEF Appendix C, unchanged unless a documented validated translation is used. Do not substitute Maze's usability score.

| Participant | Q1 | Q2 | Q3 | Q4 | Q5 | Q6 | Q7 | Q8 | Q9 | Q10 | SUS |
|---|---|---|---|---|---|---|---|---|---|---|---|
| ⟦PENDING⟧ | — | — | — | — | — | — | — | — | — | — | UNMEASURED |

For complete responses, odd-item contributions are response minus 1; even-item contributions are 5 minus response. Sum the ten contributions and multiply by 2.5 (0–100 scale, not a percent). Do not invent missing responses or silently compute an incomplete questionnaire.

## Analysis and fixes

Report actual sample/device mix, success counts/denominators, task times with exclusions explained, observed errors, SEQ and SUS. Report small-sample limitations and distinguish research targets from outcomes.

Prioritize findings with severity and evidence, implement fixes, then retest affected tasks and state which participants/conditions were used. Carry out human heuristic evaluation #2 on the final system against all ten heuristics and compare open/fixed/new issues with HE #1.

Do not call P5 complete until actual customer sessions, required metrics, evidence and fixes are documented.

