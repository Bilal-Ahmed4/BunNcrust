# Fieldwork Entry Template

Copy this file once per interview or observation and rename it with the participant/observation code and date. Example: `INT-01_2026-12-20_notes.md`.

## Privacy and consent — read before collecting

- Use codes only: `INT-01`, `INT-02` for interviews; `OBS-01`, `OBS-02` for observations.
- Do not write names, phone numbers, email addresses, exact home/work addresses, order numbers, payment details, or other identifying details here.
- Keep signed consent forms, screeners with contact details, and recordings in the team's restricted folder outside Git. In this file, record only whether consent was obtained and the private consent reference/code.
- Ask for separate permission before any audio, screen recording, or photography. Do not record if the person declines.
- Participation is voluntary. The participant can skip questions or stop at any time.
- The observation sheet should contain only details needed to understand order handling. Do not capture customer faces or personal/payment data.
- If a field was not collected, leave it `⟦TO BE COLLECTED⟧`; do not guess or reconstruct it later.

---

# Interview note (copy this section for one participant)

## Session details

| Field | Entry |
|---|---|
| Participant code | `INT-__` |
| Date (YYYY-MM-DD) | `⟦TO BE COLLECTED⟧` |
| Approx. start time (Asia/Karachi) | `⟦TO BE COLLECTED⟧` |
| Duration (minutes) | `⟦TO BE COLLECTED⟧` |
| Interviewer code/initials | `⟦TO BE COLLECTED⟧` |
| Note-taker code/initials | `⟦TO BE COLLECTED⟧` |
| Language used | `⟦TO BE COLLECTED⟧` |
| Session format | `In person / phone / video / other: ⟦TO BE COLLECTED⟧` |
| Adult (18+) confirmed? | `Yes / No — if no, stop and do not interview` |
| Consent obtained before session? | `Yes / No — if no, do not use as research data` |
| Private consent reference (no name) | `⟦TO BE COLLECTED⟧` |
| Audio recording separately consented? | `Yes / No / Not requested` |
| Other recording/photo separately consented? | `Yes / No / Not requested` |

## Anonymised participant profile

Use broad categories only. Do not include a combination of details that could identify the person.

| Field | Entry |
|---|---|
| Age band | `18–25 / 26–35 / 36–49 / 50–60 / 60+ / not provided` |
| Usual order channel(s) | `Website / Foodpanda / phone / counter / someone else / other` |
| Usual order type | `Delivery / takeaway / both / not provided` |
| Phone/app confidence (1–5) | `⟦TO BE COLLECTED⟧` |
| Preferred reading language | `English / Urdu / both / not provided` |
| Reading/accessibility need volunteered? | `Broad category only, or “not provided”: ⟦TO BE COLLECTED⟧` |

## Notes by topic

Capture what the participant said or did. Use short verbatim quotes only when you wrote them down accurately; mark paraphrases as paraphrases. Add the prompt/topic and a time marker if useful.

| Topic / prompt | Participant's words or observed action | Verbatim or paraphrase? | Follow-up / context |
|---|---|---|---|
| Last ordering experience, step by step | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| What they needed to check before deciding | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| Confusion, hesitation, errors, or workarounds | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| Trust, order status, changes/cancellation | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| Menu/category comprehension | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| Language, text size, contrast, accessibility | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| Delivery/takeaway and payment expectations | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |
| One change they would make | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` | `⟦TO BE COLLECTED⟧` |

## Researcher reflection — keep separate from participant evidence

- Potential pattern or design implication (not yet a finding): `⟦TO BE COLLECTED⟧`
- Possible contradictory evidence / uncertainty: `⟦TO BE COLLECTED⟧`
- Follow-up needed: `⟦TO BE COLLECTED⟧`

---

# Observation note (copy this section for one order-handling observation)

## Observation details

| Field | Entry |
|---|---|
| Observation code | `OBS-__` |
| Date (YYYY-MM-DD) | `⟦TO BE COLLECTED⟧` |
| Time (Asia/Karachi) | `⟦TO BE COLLECTED⟧` |
| Observer code/initials | `⟦TO BE COLLECTED⟧` |
| Peak or off-peak | `Peak / off-peak / unsure` |
| Channel | `Counter / phone / bunncrust.com / Foodpanda / other` |
| Order mode if apparent | `Delivery / takeaway / not apparent` |
| Owner's written permission covers this observation? | `Yes / No — if no, do not proceed` |

## Observable facts — record actions, words, and approximate times, not guesses

| Time/order | What happened? What was said? What did staff/customer do next? |
|---|---|
| Start | `⟦TO BE COLLECTED⟧` |
| Next step | `⟦TO BE COLLECTED⟧` |
| Next step | `⟦TO BE COLLECTED⟧` |
| Order confirmed / interaction ended | `⟦TO BE COLLECTED⟧` |

| Measure / event | Entry |
|---|---|
| Approximate total duration | `⟦TO BE COLLECTED⟧` |
| Clarifications asked | `⟦TO BE COLLECTED⟧` |
| Corrections or backtracking | `⟦TO BE COLLECTED⟧` |
| Workarounds used | `⟦TO BE COLLECTED⟧` |
| Environment/technology conditions (e.g. glare, noise, lag) | `⟦TO BE COLLECTED⟧` |

## Interpretation — complete separately after recording facts

- Possible problem/opportunity: `⟦TO BE COLLECTED⟧`
- Why this interpretation may fit the facts: `⟦TO BE COLLECTED⟧`
- Other plausible explanation / uncertainty: `⟦TO BE COLLECTED⟧`
- Potential HCI link (e.g. visibility, feedback, error prevention): `⟦TO BE COLLECTED⟧`

---

# Manifest row helper

After saving an anonymised note, add one row to `evidence/manifest.csv`. Do not include personal information. Example structure only; replace every placeholder with true information:

```csv
INT-__,INT,YYYY-MM-DD,INT-__,Anonymised interview notes,INT-__YYYY-MM-DD_notes.md,restricted-folder-path,CONS-__,no
OBS-__,OBS,YYYY-MM-DD,OBS-__,Anonymised order-handling observation,OBS-__YYYY-MM-DD_notes.md,restricted-folder-path,CONS-CLIENT-__,no
```

Keep a copy of the original signed consent and any identifiable/raw material in the restricted folder only. The manifest row is metadata, not a substitute for consent.
