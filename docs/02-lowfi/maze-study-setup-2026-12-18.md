# Maze study setup — 18 December 2026

Status: **Published instruments; participant findings still to be collected. P2 and P3 remain open.**

## Links

| Study | Respondent link | Team editor / recruitment |
|---|---|---|
| Bun N Crust — Low-Fi Customer Feedback | https://t.maze.co/624854197 | https://app.maze.co/projects/624854194/mazes/624854197/results/share |
| Bun N Crust — High-Fi Draft Feedback | https://t.maze.co/624857673 | https://app.maze.co/projects/624854194/mazes/624857673/results/share |

Use Maze's **Preview** button for team pilots: the preview explicitly says responses are not saved. Live links record real responses; do not fill them with invented answers. Both public links were opened only to their welcome screens during setup.

## What was configured

Both studies start with a required question asking whether the participant is at least 18 and voluntarily consents. The accompanying explanation identifies the student project/team, purpose, optional participation, closing the study to stop, Maze storage of answers/interactions, coded university reporting, no real orders/payments, no real name/phone/address entry, recordings off, and deletion of the team's raw data after grading. **No → Thank you**, **Yes → first task**. This configuration is an electronic consent instrument, not a claim that any person has consented or signed a form. The team must follow its existing participant-information and private consent process.

- All written answers optional; voice response and AI follow-ups off.
- Screen, camera and microphone recordings off; recording not required.
- Desktop, tablet and mobile enabled; Maze Participate app not required.
- Live link response tracking on; one response per device on. Use participants' own devices. A shared-device session requires the team to review that link setting first.
- No paid panel, invitations, email campaign or subscription upgrade purchased/sent. The account showed a trial with two of three studies used; later availability/expiry remains unknown.

### Low-fi: 16 blocks including welcome, consent and thanks

Eight **Free explore** blocks show static sketches; participants finish each task to continue. Five optional text questions gather explanations and preferences.

| Sequence | View / method | Follow-up |
|---|---|---|
| Contact discoverability | `LF-1A Menu` | Expected action and unclear points |
| Alternative menu | `LF-1B Grouped categories` | A/B/neither/no preference and explanation |
| Item alternatives | `LF-2A Item sheet`, then `LF-2B Item page` | A/B/neither/no preference and missing information |
| Checkout alternatives | `LF-3A Delivery review`, then `LF-3B Review step 1`, then `LF-3B Review step 2` | A/B/neither/no preference; what changes for collection |
| Urdu readability | `LF-UR Menu` | Wording/spacing issues if an Urdu reader; otherwise say so; most important overall change |

Every task explains that controls may be static. No call/order/payment is made. A-before-B is fixed and may bias preferences; this is not a randomized experiment. No first-click success regions, correctness scores, checkout success, SUS or application timing were configured. Font preference was not tested; native review and the actual-font comparison remain open.

### High-fi: 10 blocks including welcome, consent and thanks

| Task | Configured type / screens | Follow-up |
|---|---|---|
| Review a pizza before ordering | Goal-based: menu `25:4` → review `25:278`; prompt specifies Behari Kabab Pizza and stopping before demo confirmation | What was clear/confusing about choosing the item and total |
| Find reading and language settings | Goal-based: menu `25:4` → settings `25:228` | Which labels/settings were difficult; English or Urdu response |
| Understand demo order status | Free explore from tracker `25:394` | Current state, meaning of time, information needed next |
| Overall feedback | Optional written question | One visual/wording change; uncertainty about text, prices, controls or layout |

The introduction explicitly says this is a draft with fixed sample data and some inactive controls. Navigation is not cart-state validation or successful ordering. Settings discovery is not proof of TalkBack operability. Tracker comprehension is not a live kitchen/status test. Pickup switching, quantity/remove/Undo, cancellation and staff workflow were not assigned as working tasks. Full high-fi goal completion is **unverified**: preview rendered the menu, but navigation clicks in this browser did not visibly reach the goals. A real-phone preview pilot is required before recruiting for those tasks; fix/refresh task-blocking interactions if the pilot also fails.

## Figma changes made for study import

File: `lFFBzBV81FWAFrA1oaNEkv`. Added a start point to the original P2 page (`0:1`, frame `4:3`). Created [Maze · Low-Fi customer study](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=60-6), page `60:6`, with 12 phone-only copies and flow starts:

| Frame | Name |
|---|---|
| `60:7` | LF-1A Menu |
| `60:152` | LF-1B Grouped categories |
| `60:252` | LF-2A Item sheet |
| `60:425` | LF-2B Item page |
| `60:485` | LF-3A Delivery review |
| `60:615` | LF-3A Takeaway review |
| `60:720` | LF-3B Review step 1 |
| `60:794` | LF-3B Review step 2 |
| `60:869` | LF-4 Reading settings |
| `60:1061` | LF-UR Menu |
| `60:1109` | LF-UR Review |
| `60:1159` | LF-UR Reading settings |

Frames are 390 × 844 with existing artwork copied; long review artwork uses vertical overflow. Researcher annotations were left outside the study copies. No new static-screen hotspots, P3 interactions, operational values or feedback findings were invented. The existing high-fi page `2:2` was imported separately.

## Checks actually performed

- Both Maze editors showed successful Figma imports and selected task frames/goals.
- Both required-consent No branches reached Thank you in non-recording preview; Yes reached the first task introduction.
- Low-fi menu exploration rendered, and Finish task plus its confirmation reached the optional written question.
- High-fi menu rendered in preview; complete goal navigation was not established.
- Publication completed for both; recruitment pages showed **Stop study**, and the link dialogs displayed the respondent URLs above with tracking enabled.
- Both respondent URLs reached Welcome without submitting live answers. Physical Android/iPhone compatibility, all screens and long-review scrolling remain unverified.
- Publication screenshots are setup evidence only: [low-fi](study-setup/lowfi-published.jpg), [high-fi](study-setup/highfi-published.jpg). No application tests were run for this documentation/setup task.

## Next steps and interpretation

1. Use team Preview on a real phone. Check every screen, scrolling, finish/skip controls and both high-fi goals. Resolve failures before inviting customers.
2. Share low-fi first with real representative customers. Conduct a separate H-13 manager/staff walkthrough using the existing guide. No manager session was replaced by these customer studies.
3. Export real results privately; assign LF-P/HF-P codes, record consent/evidence references, and write findings in the appropriate feedback log. Blank and declined responses do not establish completed customer sessions.
4. Resolve alternatives/ADR-0002 and document a feedback-driven high-fi revision. The high-fi existed before low-fi feedback; this publication does not change that chronology.
5. Refresh/update the high-fi study before collecting feedback on a revision, preserving version/date and separating any early-draft responses. Final P5 still needs at least five real customers on the implemented system, with task metrics and all ten SUS answers.

## Setup checkpoint / gate report

1. **Done:** two published studies, low-fi study frames and this record; progress/traceability/prototype links updated.
2. **Evidence:** no new customer or manager findings; native Urdu review, owner facts, physical-device checks and prior research gaps remain open.
3. **Decisions:** static low-fi exploration instead of unconfigured first-click scoring; high-fi limited to draft navigation/comprehension.
4. **Checks:** only the UI checks listed above; no invented success counts or scores.
5. **Risks:** unverified full navigation/phone behaviour; trial availability; fixed alternative order; existing inactive controls; copied study frames must be refreshed after source edits.
6. **Next:** phone preview pilot, real low-fi feedback, manager walkthrough, documented revision and high-fi feedback.
7. **Questions:** none for setup. No phase was approved/closed; no commit, tag or push was made.
