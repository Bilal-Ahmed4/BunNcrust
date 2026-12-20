# Maze study plan — low-fi and high-fi

Prepared and configured 2026-12-18. Status: **two studies imported and published; no real participant feedback collected by this setup.** [Low-fi](https://t.maze.co/624854197) · [High-fi early draft](https://t.maze.co/624857673). See the [actual setup record](maze-study-setup-2026-12-18.md); it supersedes proposed methods below where they differ.

The published low-fi uses **Free explore** and optional written follow-ups, not scored first clicks. Static screen copies are isolated on Figma page `60:6`. Alternatives appear A then B in a fixed order; no randomized A/B claim is justified. The high-fi has two configured navigation goals and one tracker exploration; full goal completion on a phone is still unverified. Both studies require adult/voluntary consent, route No to Thank you, and have recordings off. Pilot in Maze preview on a real phone before recruiting.

## Why both feedback stages remain

The course source explicitly asks for “Wireframes + customer feedback notes” in phase 2 and a high-fi prototype revised from low-fi feedback in phase 3. Maze is a collection method for those deliverables. A heuristic review examines design principles and cannot supply customer responses. Read [the instructor requirements](../source/HCI_Project_Proposal_Requirements.md).

Use one customer visit if convenient: low-fi first, record findings, revise the design, then collect high-fi feedback on that revision in a later segment/session. Keep timestamps and versions. Since the current high-fi draft already exists, report its early creation accurately. Showing both existing drafts without making a feedback-driven revision does not establish the required iteration.

P2 has no numeric customer sample minimum specified in the course source. Recruit representative H-13 customers, including Urdu/low-vision needs where possible, and a separate manager/staff walkthrough. At least five real customers are explicitly required for final P5 usability testing. Do not confuse those two stages or present a recruitment target as completed sessions.

## Tool setup

Follow [Maze's Figma import guide](https://help.maze.co/articles/1286349424-importing-a-figma-prototype). Use a dedicated testing page or suitably isolated test frames, a flow start and a compatible prototype share link. Import through a prototype test block. Confirm permissions and preview every task on a phone before recruiting. The setup used the user's approved Maze/Figma authorization and published two studies; no paid panel or upgrade was purchased. The account showed a trial with 2 of 3 studies used; expiry and later entitlements remain unknown.

An alternative static low-fi method is [Maze's first-click method](https://help.maze.co/articles/9407296609-prototype-test-running-a-first-click-test-on-a-static-image): success regions must correspond to Figma elements. This was **not configured**: the browser could not reliably select success regions in the embedded canvas. The published study instead presents static screens in Free explore mode and asks written follow-ups. Do not report its finish-task events as correct-click success, working checkout, or application task time.

If the relevant Maze feature is unavailable, run the existing moderated screen walkthrough and record the same questions manually. Do not let a subscription requirement stop collection.

## Consent and study introduction

Use the existing participant information/consent pack. Before data collection explain purpose, voluntary participation, recording/storage, withdrawal arrangements and who will access the results. Get separate recording permission where needed. Store signed forms and recordings privately; public notes use codes and consent references only.

Read aloud or show:

> This is a university design study for Bun N Crust H-13. This design cannot send a real food order. We are evaluating the design, not you. You may skip a question or stop. Please explain what you expect to happen when you choose something.

If Maze hosts data/recordings, tell participants about that external service before consent. Do not collect real phone numbers or addresses in prototype fields; use fictional task cards clearly labelled test data.

## Study A: P2 low-fi

Use the phone-only copies on `Maze · Low-Fi customer study` for the published study; researcher annotations remain on the original P2 page. Record LF-P01 etc. separately from feedback IDs FB-LF-01 etc. The following table is the original proposed protocol; use the setup record for the actual eight exploration blocks and five written questions.

| Task / neutral prompt | Method and success definition | Follow-up |
|---|---|---|
| LF1: You want to ask the restaurant a question before ordering. Where would you go first? | First-click: Call region. A static correct click measures discoverability only | What did you expect it to do? |
| LF2: Find Behari Kabab Pizza and show how you would add a kitchen instruction | Walkthrough of category alternatives 1A/1B and item alternatives 2A/2B | Which was clearer, and why? What information is missing? |
| LF3: You decide to collect the food yourself. Show what you would change before confirming | First-click on Takeaway, followed by walkthrough of 3A/3B | Which fields should disappear? Can you find the full total? |
| LF4: Make the menu easier to read in your preferred language | First-click on language/accessibility; font comparison only with actual fonts | Which wording or layout was hard to understand? |

The published study presents A before B and does not randomize. Record that order as a limitation; alternate it if running a separate moderated walkthrough. Ask neutral preference questions; do not coach toward the existing high-fi. Do not claim that a read-aloud label script tests TalkBack operability.

The current U2 font is a Noto Sans Arabic stand-in, so do not use it for a claimed Noto Nastaliq-vs-Noto Naskh result. Obtain the actual font or document a justified change to the comparison first.

## Manager/staff walkthrough

Ask the manager/staff to trace accepting and advancing an order with a long landmark/gate note, changing availability, and closing ordering. Collect real menu/prices, hours, fees/minimum/zones, gate rules and asset permission. Record confirmed values and source/date separately from usability preferences. Keep private contact details outside the repo.

## Study B: P3 high-fi

Run the revised design evaluation after documenting P2 decisions and updating the draft. Use HF-P01 etc. The currently published **High-Fi Draft Feedback** study explicitly evaluates the existing early draft: menu → review navigation, finding reading settings, and static tracker comprehension. Other tasks below remain unconfigured/blocked; see [HE #1](../03-hifi/heuristic-evaluation-01.md). Full goal completion was not verified in the embedded browser, so pilot the preview on a real phone before recruitment. Refresh Maze after changes and record the exact version tested. Do not merge responses across changed versions without documenting them.

| Task | Prototype path / outcome | Current readiness |
|---|---|---|
| HF1: Choose one Behari Kabab Pizza and check its cost before continuing | 25:4 → 25:144 → 25:278; verify item identity and displayed total | Navigation exists; not proof of cart state or live pricing |
| HF2: Change to pickup and review what you will pay | Review → working Takeaway state, address/fee removed | Blocked: switch drawn but inactive |
| HF3: Correct an accidental extra item and restore it after removal | Working quantity/remove → ≥8-second Undo → restored review | Blocked: quantity/edit/Undo incomplete |
| HF4: Find the order's status and cancellation option | Confirmation/tracker → eligible cancellation outcome | Timeline visible; cancellation inactive |
| HF5: Change language and reading settings while keeping the order | Settings/Urdu → same task state | Sample navigation exists; preservation and complete settings need work |
| HF-STAFF: Accept an order and mark it ready | Board → updated states/customer counterpart | Blocked: Accept/Mark ready inactive |

A plain navigation to confirmation is not a completed checkout. If a feature is intentionally simulated, explain that before the task and report exactly what was tested.

## Records, analysis and iteration

Save restricted exports/screenshots/recordings and pseudonymous session notes; reference them in evidence/manifest.csv without personal identifiers. Log each distinct finding in the corresponding FB-LF or FB-HF table with frame/version, source, decision and change ID.

[Maze results documentation](https://help.maze.co/articles/6580904349-prototype-test-understanding-your-prototype-test-results) describes task outcomes, durations, paths and misclicks. These describe the configured prototype study; a misclick is not automatically an application error, and Maze's score is not SUS. Retain original results and document any exclusion reason.

Summarize the actual number of complete sessions, common problems and limitations. Record severity as an analyst judgment with rationale. Save before/after frames and link feedback → change → retest. Keep customer feedback distinct from AI review and team heuristic evaluation.

## Close conditions

- P2: real low-fi customer and manager feedback recorded; alternatives decided with evidence; ADR-0002 reviewed; open gaps retained; team approves the gate.
- P3: relevant flows/states clickable; real high-fi feedback and revisions documented; human HE #1, design accessibility checks, team and manager approval recorded.
- P5: test the **implemented system** with ≥5 real customers and report task success, time, errors and all ten SUS responses. Prototype Maze results alone do not satisfy this implemented-system requirement.
