# Fieldwork Launch Kit — Bun N Crust HCI Project

This guide turns the P0 handoff into a sequence the team can execute. It contains message drafts and blank templates only. **Do not treat any example as research evidence.** P1 requires real participant sessions and observations.

## Where the project stands

- **P0 is closed.** The repository, research instruments, prototype groundwork, and baseline browser audit are prepared.
- **P1 is waiting on the team:** written owner permission, real customer/staff research, and the real Android/TalkBack pass.
- **Do not write invented interviews, observations, consent, quotes, ratings, or measurements.** Keep any missing fact marked `⟦TO BE COLLECTED⟧`.
- Signed forms, contact details, recordings, and identifiable photos stay in a restricted shared folder outside Git. Put only anonymised metadata and codes in the repository.

## 1. Message to the owner or manager

Send this with `consent-client.md`. Ask the owner/authorised manager to read and complete the form. The menu, prices, photos, brand permission, observation permission, and customer introductions are separate checkboxes; do not assume permission from a conversation.

> Assalam-o-Alaikum. We are the university HCI team working on a student project to improve the mobile ordering experience for Bun N Crust (H-13). We have prepared a short written permission form explaining the project and the specific permissions we are requesting. Could we arrange a convenient time for you to review it? If you are comfortable, we would also appreciate the current menu and prices, any photos you are authorised to share, and introductions to 6–8 adult regular customers who may voluntarily speak with us. We will not record customer names or contact details in our project repository, and the prototype will be clearly labelled as a student project. Thank you.

**Before proceeding:** obtain the signed permission form; agree on observation dates/times and boundaries; confirm which menu, prices, photos, and logo can be used; and ask who is authorised to approve them. Record open items in the team’s private tracker. Never put the manager’s number in Git.

## 2. Customer recruitment

Use the message in [`recruitment-message.md`](recruitment-message.md), after Urdu review if sending the Urdu version. Ask the manager to introduce 6–8 adults so the team can still reach at least five interviews if someone cancels. Participation must remain voluntary; do not ask the manager to select only people expected to praise the restaurant.

Suggested short reply when someone is interested:

> Thank you. Before we schedule, could you please complete the short screener so we can choose a suitable time and language? Participation is voluntary, and we will explain the study and ask for consent before beginning. Please do not send payment details or any sensitive personal information.

Keep contact details and completed screeners in the restricted team folder. Use codes such as `INT-01` in notes and in the repository. Do not copy names, phone numbers, or filled consent forms into Git.

## 3. Suggested team ownership

Confirm this split together; it is a proposal, not a record of work already done.

| Team member | Suggested responsibility | Deliverable |
|---|---|---|
| Aqib Ali | Client contact and permission coordination | Signed owner permission stored privately; confirmed menu/prices/assets and operating details |
| Bilal Ahmed | Research coordinator and evidence steward | Session schedule, participant codes, anonymised notes, manifest rows, P1 handoff |
| Alok Kumar | Design and language coordination | Empty Figma file ready for P2/P3; arrange native Urdu review; capture design decisions after evidence |
| All three | Fieldwork and independent evaluation | Attend/lead sessions as agreed; later complete heuristic evaluations independently |

Rotate interviewer and note-taker roles where possible. A note-taker should capture observable actions separately from interpretation. Do not let the client or another team member answer for a participant.

## 4. Fieldwork sequence

### Before sessions

- [ ] Obtain written client permission and agree on a quiet, off-peak observation window.
- [ ] Ask the instructor whether a coded hi-fi prototype is acceptable and confirm the AI-tool policy. Keep the answers in the project notes.
- [ ] Have a native Urdu reader review the Urdu recruitment text and consent/research materials. Record who reviewed them and when; fix any issues before using them.
- [ ] Recruit 6–8 adults, aiming for the coverage listed in `screener.md` (age range, tech confidence, language, order mode, and accessibility needs).
- [ ] Print: `consent-customer.md`, `screener.md`, `interview-guide.md`, and `observation-sheet.md`.
- [ ] Prepare a private, access-restricted folder for signed forms and any consented recordings. Keep it outside this repository.

### At each customer interview

1. Confirm age 18+ and use the screener.
2. Explain the study, voluntary participation, privacy, and right to stop or skip questions.
3. Obtain consent **before** interviewing or recording. Audio, screen recording, and photos are optional and need their own affirmative consent.
4. Assign a code (`INT-01`, etc.). Use that code in notes; keep contact information separate.
5. Follow `interview-guide.md` with neutral prompts. Do not pitch proposed features.
6. Save notes privately first, then make an anonymised copy in `docs/01-requirements/raw/` and add an `evidence/manifest.csv` row.

### At each observation

1. Confirm the location/time is covered by the owner's written permission.
2. Do not disrupt customers or capture faces, names, phone numbers, addresses, payment data, or order identifiers.
3. Assign `OBS-01`, etc. Record facts/actions separately from interpretation in `observation-sheet.md`.
4. Do not take photos or recordings unless the permission and consent cover them.
5. Keep the original sheet private; copy only anonymised notes into `docs/01-requirements/raw/` and update the manifest.

### Android/TalkBack pass

Have a team member with an Android phone fill in `baseline-device-checklist.md` with actual device/browser/accessibility settings and observations. Stop before submitting an OTP or placing a real order. Keep every unperformed cell `UNMEASURED`.

## 5. Evidence file names and manifest

Use anonymised note names such as:

- `docs/01-requirements/raw/INT-01_YYYY-MM-DD_notes.md`
- `docs/01-requirements/raw/OBS-01_YYYY-MM-DD_notes.md`

For each evidence item, add one row to `evidence/manifest.csv` with a unique ID, type, date, participant code (or `N/A`), short description, filename, private shared-folder path if applicable, consent reference, and whether it was used in the report. Keep personal data and consent files out of the repository.

## 6. Copyable prompt for the P1 synthesis gate (Prompt 1.1)

Use this only after the real, anonymised notes are saved. Start a new project conversation and include the files or ask the agent to read the repository files. Do not include names, phone numbers, signed forms, or recordings.

```text
Continue the Bun N Crust HCI project from PROGRESS.md. P0 is closed; this is P1 evidence synthesis. Read AGENTS.md, PROGRESS.md, MASTER_BRIEF.md §15–16, and the relevant P1 files. Use only the real anonymised evidence in docs/01-requirements/raw/ and evidence/manifest.csv. Never invent participants, quotes, observations, counts, consent, findings, or measurements. If data is missing or a claim is not supported, mark it ⟦TO BE COLLECTED⟧ and identify the gap.

Check the evidence inventory and privacy/anonymisation first. Synthesize the collected interviews and observations into docs/01-requirements/synthesis.md. Separate evidence from interpretation, attach evidence IDs to every finding and quote, note sample limitations and conflicting evidence, and avoid unsupported generalisations. Update docs/01-requirements/requirements.md, personas.md, scenarios.md, and the as-is journey/HTA artefacts only where real evidence supports them. Preserve unsupported draft persona traits as unresolved rather than presenting them as facts. Update evidence/manifest.csv and docs/hci-traceability.md as needed. Do not begin P2 designs or implementation.

Then stop and provide the required Gate Report: (1) done with file paths; (2) evidence status and remaining human work; (3) decisions and rationale; (4) checks actually run and their actual output; (5) risks/blockers; (6) next step; (7) up to three blocking questions. Wait for the team to say “approved” before continuing.
```

## 7. Copyable prompt for requirements and design inputs (Prompt 1.2)

Use this after Prompt 1.1’s report is reviewed and the team explicitly approves it.

```text
Continue the Bun N Crust HCI project. P1 synthesis has been reviewed and approved by the team. Read AGENTS.md, PROGRESS.md, MASTER_BRIEF.md §15–17, and the approved P1 artefacts. Treat the approved synthesis as the evidence source; do not invent or strengthen claims beyond it. Keep participant codes and evidence IDs attached to claims.

Complete the P1 requirements package: refine functional and non-functional requirements with IDs, priority, rationale/evidence IDs, and acceptance criteria; produce evidence-grounded personas (or explicitly state if the sample does not support a persona); draft 3–5 scenarios with context, goal, steps, and success criteria; and prepare the as-is journey and hierarchical task analysis required by §16.4. Update traceability and PROGRESS.md. Flag any owner-confirmed menu/operational facts still missing. Do not build the user-facing application before approved P2/P3 designs.

Stop at the P1 gate. Provide the required Gate Report with actual file paths, evidence status, decisions, checks actually run and their output, risks/blockers, next step, and no more than three blocking questions. Wait for “approved” before P2.
```

## 8. What remains after P1

The rest of the project is staged in `docs/MASTER_BRIEF.md`:

1. **P2 Low-fi:** screen inventory, flows, wireframes, limited design alternatives, and feedback with customers/manager.
2. **P3 Hi-fi:** Figma tokens and screen specs, clickable flows, feedback, design changes, and heuristic evaluation #1. Figma is the current default unless the instructor confirms a coded prototype is acceptable in writing.
3. **P4 Implementation:** build from the approved hi-fi, following the implementation gates in §18.
4. **P5 Usability testing:** at least five real customer sessions, anonymised measures and feedback, fixes, and heuristic evaluation #2.
5. **P6 Final:** report, presentation, demo, limitations, and evidence-backed before/after results.

At every phase gate, follow `AGENTS.md`: report only checks actually run and wait for the team's approval before the next phase.
