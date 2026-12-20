# P1 Research Synthesis — Bun N Crust H-13

**Status:** **Conditional P1 Close Approved (`2026-12-16`)** — rebuilt strictly from `docs/01-requirements/raw/` and `evidence/manifest.csv` (`n=6` interviews, `n=9` observations, `BASE-01`–`BASE-04`). Open P1 gaps (`-1` observation shortfall to reach `10`, H-12/H-13 domain split, unreported `BASE-04` fields, native Urdu review, manager confirmations, and `PRIVATE FOLDER PATH NOT PROVIDED` in `evidence/manifest.csv`) remain explicitly carried forward (see §7).

**Included Evidence (`evidence/manifest.csv` `used_in_report=yes`):**
- **Interviews (`n=6` of `7` collected):** `INT-01`, `INT-02`, `INT-03`, `INT-05`, `INT-06`, `INT-07`
- **Observations (`n=9` of `13` collected):** `OBS-02`, `OBS-03`, `OBS-04`, `OBS-06`, `OBS-07`, `OBS-09`, `OBS-10`, `OBS-12`, `OBS-13`
- **Supporting Baseline Context (distinguished from interview/observation counts):** `BASE-01`–`BASE-03` (`baseline-audit.md`) and `BASE-04` (partial manual Android + TalkBack check in `baseline-device-checklist.md`)

**Excluded Records (`used_in_report=no`):** `INT-04`, `OBS-01`, `OBS-05`, `OBS-08`, `OBS-11`. Exclusion reasons were not supplied in the manifest or notes; they are omitted from all counts, themes, supporting quotes, journey steps, and conclusions below, and their reasons are not inferred.

---

## 1. Evidence Coverage, Location Context & Sample Profile

Per `docs/01-requirements/raw/README.md`, earlier records (`2026-12-10`–`2026-12-14`) describe a **university/campus H-12 / NUST context**, while the newest records (`2026-12-15`) describe **Bun N Crust H-13** directly. Location context is attached explicitly to every record below rather than generalised across outlets.

| Measure | Collected in `raw/` | Included (`used_in_report=yes`) | Rubric / Governance Status (`MASTER_BRIEF` §16.5) |
|---|---:|---:|---|
| Customer interviews | 7 | **6** (`INT-01`–`03`, `05`–`07`) | Target `≥ 5`: **met** (`6`, though `4` are H-12/campus & `2` are H-13) |
| Order-handling observations | 13 | **9** (`OBS-02`–`04`, `06`–`07`, `09`–`10`, `12`–`13`) | Target `≥ 10`: **short by 1** (`4` excluded in manifest) |
| Mobile browser baseline | 1 site (`bunncrust.com`) | **3** (`BASE-01`–`BASE-03`) | Partial `/` Lighthouse + Playwright walkthrough & axe (`390 × 844`) |
| Android + TalkBack baseline | 1 partial check | **1** (`BASE-04` + `OBS-13`) | TalkBack checkout/button issues observed; zoom, cart, OTP & specs remain `UNMEASURED` |
| Consent & owner permission | Reported in sheets | `CONS-001`..`003`, `005`..`007`; `CONS-CLIENT-02`..`04`, `06`..`07`, `09`..`10`, `12`..`13` | `manifest.csv` `shared_folder_path` still reads `PRIVATE FOLDER PATH NOT PROVIDED` |
| Native Urdu review | Not supplied | **0** | Pending native Urdu reader + TalkBack Urdu UX review |

### Included Interview Profile (`n=6`)
- **Location context:**
  - **H-13 residential area (`2`):** `INT-06`, `INT-07`.
  - **H-12 / university campus / near-campus context (`4`):** `INT-01` (campus area), `INT-02` (faculty housing), `INT-03` (campus hostel), `INT-05` (residential area near campus).
- **Age bands:** `18–25` (`INT-01`, `INT-03`), `26–35` (`INT-06`), `36–49` (`INT-02`), `50–60` (`INT-05`, `INT-07`).
- **Self-reported tech/app confidence:** `5/5` (`INT-01`), `4/5` (`INT-03`, `INT-06`), `3/5` (`INT-02`), `2/5` (`INT-07`), `1/5` (`INT-05`).
- **Session & reading languages:** English reading pref (`INT-01`, `INT-02`, `INT-06` — with `INT-01` & `INT-06` conducted in Urdu/English mix); Urdu/English reading pref (`INT-03`, Urdu session); Urdu reading pref (`INT-05`, `INT-07`, both Urdu sessions).
- **Fulfilment mode:** All `6` included interviews concern **Delivery** (`Foodpanda/website`, `website/phone`, `Foodpanda/phone`, `phone/counter`, `phone/assisted website`). *(Zero included interviews are primary Takeaway orders because `INT-04` is excluded.)*
- **Accessibility / vision needs reported (`3 of 6`):**
  - `INT-07` (`H-13`, `50–60`): **low vision; uses Android TalkBack**; grey text on white hard to read.
  - `INT-05` (`near campus`, `50–60`): needs larger text and glasses; viewed site with family member.
  - `INT-06` (`H-13`, `26–35`): Family Deal details were small; requested dark mode for evening eye strain (no accessibility need volunteered upfront).
  - `INT-01`, `INT-02`, `INT-03` reported no reading/accessibility issues. **Zero** interviewees reported colour-vision deficiency (CVD) or motor impairment.

### Included Observation Profile (`n=9`)
- **Location / surface context:**
  - **H-13 confirmed (`2`):** `OBS-12` (H-13 phone delivery), `OBS-13` (Android Chrome `bunncrust.com` TalkBack at counter; coupled with `BASE-04` H-13 checklist).
  - **`bunncrust.com` at counter / kiosk, sector not specified (`2`):** `OBS-04` (customer phone), `OBS-07` (in-store kiosk).
  - **H-12 / university campus context (`5`):** `OBS-02`, `OBS-03`, `OBS-06`, `OBS-09`, `OBS-10`.
- **Channels observed:** Phone (`OBS-02`, `OBS-06`, `OBS-10`, `OBS-12`), Foodpanda tablet (`OBS-03`, `OBS-09`), customer phone at counter (`OBS-04` mobile, `OBS-13` Android TalkBack), in-store kiosk (`OBS-07`).
- **Fulfilment & load:** Delivery (`7`: `OBS-02`, `03`, `06`, `09`, `10`, `12`, `13`) and Takeaway (`2`: `OBS-04`, `07`); Peak (`4`: `OBS-03`, `07`, `09`, `10`) and Off-peak (`5`: `OBS-02`, `04`, `06`, `12`, `13`).

---

## 2. Atomic Observations (`AO-01`–`AO-40`)

Every atomic fact below is drawn strictly from an included file in `docs/01-requirements/raw/`. Researcher reflections in the raw notes are excluded from participant facts.

| Atomic ID | Raw Fact Observed / Reported | Context | Source ID |
|---|---|---|---|
| `AO-01` | Ordered croissant and coffee via Foodpanda; the rider had difficulty finding the hostel after the address used the campus main gate. | H-12 / campus | `INT-01` |
| `AO-02` | The website address form had no hostel or block fields; participant entered location detail in the notes field instead. | H-12 / campus | `INT-01` |
| `AO-03` | Tracking was available, yet the rider asked the participant to come to the gate while the participant was in class. | H-12 / campus | `INT-01` |
| `AO-04` | Wanted delivery time and charges in advance and noted budget matters to students. | H-12 / campus | `INT-01` |
| `AO-05` | Said the menu was clear, liked the breakfast-combo idea, and reported no reading issue on the phone. | H-12 / campus | `INT-01` |
| `AO-06` | Suggested JazzCash or EasyPaisa because not everyone has a card, and suggested a campus-specific address format (hostel/block/room). | H-12 / campus | `INT-01` |
| `AO-07` | Ordered `15` pastries and coffee via the website for a department meeting; no bulk-order option existed and the corporate-catering section was empty (though categories were good). | H-12 / faculty housing | `INT-02` |
| `AO-08` | Had to repeat `"for the meeting"` for each item because there was no shared order-note field. | H-12 / faculty housing | `INT-02` |
| `AO-09` | Wanted assurance the large order could be delivered on time, and called after ordering to confirm order accuracy. | H-12 / faculty housing | `INT-02` |
| `AO-10` | Card payment worked on laptop (no accessibility issue reported), but participant wanted an invoice/receipt and did not receive one; suggested a bulk-order flow and digital invoice. | H-12 / faculty housing | `INT-02` |
| `AO-11` | Called around `10 p.m.` because the website showed `"closed"`, while staff said the restaurant was open until `11 p.m.`. | H-12 / campus hostel | `INT-03` |
| `AO-12` | Wanted to know whether late-night delivery was available to the hostel. | H-12 / campus hostel | `INT-03` |
| `AO-13` | Said the website hours appeared wrong; phone ordering was easy, but did not provide tracking. | H-12 / campus hostel | `INT-03` |
| `AO-14` | Said the menu was good, reported no phone-use issue, preferred cash on delivery at night, and suggested updating website hours plus considering a late-night snacks section. | H-12 / campus hostel | `INT-03` |
| `AO-15` | A family member showed the website; text looked too small and required glasses, so participant preferred calling. | Near campus | `INT-05` |
| `AO-16` | Had difficulty finding the phone number and had to scroll down; suggested placing the phone number near the top and increasing text size. | Near campus | `INT-05` |
| `AO-17` | Asked whether delivery was available in the area and whether a senior discount existed. | Near campus | `INT-05` |
| `AO-18` | Found product terms such as `"artisan"` difficult and preferred plain descriptions. | Near campus | `INT-05` |
| `AO-19` | Valued staff repeating the phone order back for reassurance, preferred cash on delivery, and did not understand online payment. | Near campus | `INT-05` |
| `AO-20` | After ordering on the website with only `"H-13"` in the address, the rider stopped at the gate and called; participant did not answer the private-number call, and the rider messaged asking them to come to the gate. | **H-13 residential** | `INT-06` |
| `AO-21` | Wanted to know before ordering whether a rider could enter the security gate or whether outside handoff was required. | **H-13 residential** | `INT-06` |
| `AO-22` | The address form lacked separate landmark, Block, or Gate Number fields, so participant used Special Instructions (and suggested Block and Gate Number fields for H-13/NUST locations). | **H-13 residential** | `INT-06` |
| `AO-23` | Said Family Deal details were small, requested dark mode for evening eye strain, and paid online without receiving an order-confirmation email. | **H-13 residential** | `INT-06` |
| `AO-24` | With Android TalkBack enabled due to low vision, website buttons were announced generically as `"button"` or `"Unlabeled"`; participant could not find/activate Add to Cart and left the site to phone instead. | **H-13 residential** | `INT-07` |
| `AO-25` | Asked whether the site was available in Urdu and whether calling was easy; reported the English-only menu and broken-looking Urdu text made use difficult, and grey text on white was hard to read. | **H-13 residential** | `INT-07` |
| `AO-26` | Preferred cash payment, did not understand online-payment buttons, and suggested clear accessible names for every button, Urdu support, and a large top phone number. | **H-13 residential** | `INT-07` |
| `AO-27` | Phone caller requested delivery to engineering campus; staff asked which gate; caller chose main gate and asked for outside handoff because security barred rider entry (`~3 min`, `2` clarifications, `0` corrections). | H-12 / campus | `OBS-02` |
| `AO-28` | Staff recorded delivery instructions and confirmed address and time over a quiet, clear phone connection. | H-12 / campus | `OBS-02` |
| `AO-29` | Foodpanda tablet received a campus hostel delivery asking staff to call at the gate; staff recognised general hostel area, while a colleague was unsure which gate served it. | H-12 / campus | `OBS-03` |
| `AO-30` | When the rider arrived (`~12 min` receipt to pickup; busy kitchen, smudged tablet screen), staff explained the instructions verbally before the rider left. | H-12 / campus | `OBS-03` |
| `AO-31` | Customer phone at counter (`bunncrust.com`) showed Student Deal discount hadn't applied; staff saw the promo-code field was empty and instructed code entry. | Counter (`bunncrust.com`) | `OBS-04` |
| `AO-32` | Website then showed a minimum-order error (`Rs 800` order vs `Rs 1,000` threshold); staff applied the discount at POS (`~4 min`, `1` clarification; moderate noise, low phone brightness). | Counter (`bunncrust.com`) | `OBS-04` |
| `AO-33` | Phone caller (`21:30`) requested immediate delivery to a hostel gate; staff checked the website and saw it showed closed; caller noted outlet usually stayed open until `11 p.m.`, and staff confirmed and took the order (`~3 min`, `1` clarification). | H-12 / campus | `OBS-06` |
| `AO-34` | Peak in-store kiosk (`bunncrust.com`) customer added items, then checkout asked for a delivery address and `Takeaway` appeared disabled. | Kiosk (`bunncrust.com`) | `OBS-07` |
| `AO-35` | After tapping several times and saying it might be delivery-only, customer abandoned the kiosk (`~3 min`) and ordered at the counter (fingerprinted screen, moderate noise). | Kiosk (`bunncrust.com`) | `OBS-07` |
| `AO-36` | Peak Foodpanda order included an urgent meeting note and building/floor location with call-on-arrival request; arriving rider (`~10 min`; busy kitchen) asked where the building was and staff gave verbal directions. | H-12 / campus | `OBS-09` |
| `AO-37` | Peak caller requested delivery to a campus library; staff asked which gate, caller didn't know, and they agreed on main-gate handoff; staff confirmed delivery time and recorded the meeting point (`~2 min`, `1` clarification). | H-12 / campus | `OBS-10` |
| `AO-38` | Off-peak caller requested delivery opposite an H-13 park; POS address field truncated the descriptive address after `30` characters, so staff said they would tell the rider by phone and wrote the full address on a sticky note (`~4 min`, `0` clarifications). | **H-13** | `OBS-12` |
| `AO-39` | Customer Android phone (Chrome on `bunncrust.com`) had TalkBack active; customer tried Checkout, TalkBack announced `"Unlabeled, double tap to activate"`, and double-tapping did not advance the flow. | Counter (`bunncrust.com`) | `OBS-13` |
| `AO-40` | Customer handed phone to staff; staff turned TalkBack off, navigated to cart, and completed the flow (`~6 min`), and customer confirmed Cash on Delivery and left. | Counter (`bunncrust.com`) | `OBS-13` |

---

## 3. Affinity Themes & Counts

Counts distinguish **included interviews (`n=6`)** from **included observations (`n=9`)** because interview counts reflect unique participants while observation counts reflect individual observed interactions. Both H-12 and H-13 records are noted per `raw/README.md`.

| Theme | Interview Count (`n=6`) | Observation Count (`n=9`) | Supporting IDs & Atomic Observations | Scope & Interpretation Limit |
|---|---|---|---|---|
| **T1 — Delivery coverage, security-gate/handoff rules & structured address limits** | **4 of 6** | **5 of 9** | `INT-01` (H-12), `INT-03` (H-12), `INT-05` (near campus), `INT-06` (**H-13**); `OBS-02` (H-12), `OBS-03` (H-12), `OBS-09` (H-12), `OBS-10` (H-12), `OBS-12` (**H-13**) (`AO-01`..`03`, `12`, `17`, `20`..`22`, `27`..`30`, `36`..`38`) | Appears in both H-12 (`OBS-02`, `03`, `09`, `10`, `INT-01`, `03`) and H-13 (`INT-06` gate/Block uncertainty + private-number missed call; `OBS-12` 30-char POS truncation). Confirm H-13 gate policies & field length with owner. |
| **T2 — Upfront fees/timing, confirmation/receipts, accurate open hours & tracking** | **5 of 6** | **3 of 9** | `INT-01`, `INT-02`, `INT-03`, `INT-05`, `INT-06`; `OBS-02`, `OBS-06`, `OBS-10` (`AO-03`..`04`, `09`..`13`, `19`, `21`, `23`, `28`, `33`, `37`) | Specific trust needs differed: upfront fee/ETA (`INT-01`), on-time confirmation + invoice (`INT-02`), accurate hours + tracking (`INT-03`, `OBS-06`), verbal read-back (`INT-05`, `OBS-02`, `OBS-10`), gate-entry rule & confirmation email (`INT-06`). |
| **T3 — Accessibility, legibility, plain wording & TalkBack / button-labelling barriers** | **3 of 6** | **1 of 9** *(direct AT failure; glare/smudges in 3 others)* | `INT-05` (near campus), `INT-06` (**H-13**), `INT-07` (**H-13**); `OBS-13` (TalkBack counter on `bunncrust.com`) + visual strain context in `OBS-03`, `04`, `07` (`AO-15`..`18`, `23`..`26`, `39`..`40`) | Encompasses distinct needs: `INT-05` small text/glasses/`"artisan"`/top phone number; `INT-06` small Family Deal & dark-mode eye strain; `INT-07` & `OBS-13` TalkBack `"button"`/`"Unlabeled"` blockers & grey-on-white contrast (corroborated in `BASE-01`–`04`). |
| **T4 — Payment accessibility (COD / mobile wallets) & online-payment confusion** | **4 of 6** prefer COD or wallets *(5 of 6 raised payment/receipt topics)* | **1 of 9** | `INT-01`, `INT-03`, `INT-05`, `INT-07` (plus card receipt/email issues in `INT-02`, `INT-06`); `OBS-13` (`AO-06`, `10`, `14`, `19`, `23`, `26`, `40`) | `INT-03`, `INT-05`, `INT-07` & `OBS-13` relied on cash/COD (`INT-05` & `INT-07` did not understand online payment); `INT-01` suggested JazzCash/EasyPaisa; `INT-02` & `INT-06` paid online/card without receiving invoice/confirmation email. |
| **T5 — Language usability: Urdu preference & English-only / broken-looking Urdu UI** | **3 of 6** Urdu/mixed readers (`1 of 6` reported broken Urdu UI) | **0 of 9** | `INT-03` (Urdu session / UR-EN pref), `INT-05` (Urdu pref), `INT-07` (**H-13**: Urdu pref + English-only & broken-looking Urdu UI) (`AO-25`..`26`) | `INT-07` explicitly reported broken-looking Urdu and English-only menu difficulty (mirrored in `BASE-04` RTL failure & TalkBack Urdu speech issue); `INT-01` & `INT-06` mixed speech but preferred English reading. |
| **T6 — Website / kiosk checkout, promo & accessibility errors forcing phone/counter recovery** | **2 of 6** *(switched to phone)* | **4 of 9** *(counter / phone / POS recovery)* | `INT-03`, `INT-07`; `OBS-04`, `OBS-06`, `OBS-07`, `OBS-13` (`AO-11`, `24`, `31`..`35`, `39`..`40`) | Failures differed in root cause: `"closed"` mismatch (`INT-03`, `OBS-06`), Student Deal `Rs 1,000` threshold (`OBS-04`), disabled kiosk `Takeaway` (`OBS-07`), and TalkBack `"Unlabeled"` Checkout (`INT-07`, `OBS-13`). |
| **T7 — Bulk / meeting orders & shared order-level notes** | **1 of 6** | **1 of 9** | `INT-02` (H-12), `OBS-09` (H-12) (`AO-07`..`08`, `36`) | `INT-02` repeated `"for the meeting"` across `15` items and saw empty corporate catering; `OBS-09` carried an urgent meeting note. Validate H-13 bulk demand with owner. |

---

## 4. Supporting Quotes & Verbatim Excerpts by Participant Code

> **Format notice:** The raw notes in `docs/01-requirements/raw/` are researcher-written session summaries rather than verbatim interview transcripts (audio files stay outside Git). Exact strings enclosed in quotation marks inside the raw notes are reproduced verbatim in quotes below; remaining points list each participant's or observation's directly recorded reports without inventing first-person dialogue.

| Code (Context) | Exact Quoted Terms in Raw Note | Attributed Reported Statements / Observed Facts (Strictly from `raw/`) |
|---|---|---|
| **`INT-01`** *(H-12 / campus)* | *(none in quotation marks)* | Rider struggled to find hostel after main-gate address; website address form lacked hostel/block fields; asked for delivery time and charges in advance and noted budget matters to students; liked breakfast-combo idea; suggested JazzCash/EasyPaisa and hostel/block/room format (`INT-01`, lines 10–16). |
| **`INT-02`** *(H-12 / faculty housing)* | `"for the meeting"` | Ordered `15` pastries and coffee for a department meeting; no bulk-order option and empty corporate-catering section; repeated `"for the meeting"` for each item without a shared note field; called to confirm accuracy; paid by card without receiving an invoice/receipt (`INT-02`, lines 10–17). |
| **`INT-03`** *(H-12 / hostel)* | `"closed"` | Called around `10 p.m.` because website showed `"closed"` while staff said open until `11 p.m.`; asked about late-night hostel delivery; website hours appeared wrong; phone ordering lacked tracking; preferred cash on delivery at night (`INT-03`, lines 10–15). |
| **`INT-05`** *(Near campus)* | `"artisan"` | Family member showed website; phone text was too small and required glasses, preferring calling; struggled to scroll down for phone number; found `"artisan"` difficult and preferred plain descriptions; valued verbal order read-back; preferred COD and did not understand online payment (`INT-05`, lines 10–16). |
| **`INT-06`** *(**H-13** residential)* | `"H-13"` | Ordered with only `"H-13"` -> rider stopped at gate and called; didn't answer private number so rider messaged; wanted to know upfront if rider could enter security gate; lacked Block/Gate Number fields; Family Deal details were small and requested dark mode for evening eye strain; paid online without confirmation email (`INT-06`, lines 10–16). |
| **`INT-07`** *(**H-13** residential)* | `"button"`, `"Unlabeled"` | With TalkBack on due to low vision, buttons were announced as `"button"` or `"Unlabeled"`, could not activate Add to Cart, and left site to phone; English-only menu & broken-looking Urdu text made site difficult; grey text on white hard to read; preferred cash and didn't understand online-payment buttons (`INT-07`, lines 10–14). |
| **`OBS-02`** *(H-12)* | *(none in quotation marks)* | Caller chose campus main gate and asked for outside handoff because security barred rider entry; staff recorded instructions and confirmed address/time (`OBS-02`, lines 8–10). |
| **`OBS-03`** *(H-12)* | *(none in quotation marks)* | Tablet note asked staff to call at gate; colleague unsure which gate served hostel; staff explained instructions verbally to rider (`OBS-03`, lines 8–10). |
| **`OBS-04`** *(Counter `bunncrust.com`)* | *(none in quotation marks)* | Empty promo field, then `Rs 1,000` minimum-order error on `Rs 800` Student Deal attempt; staff applied discount at POS (`OBS-04`, lines 8–10). |
| **`OBS-06`** *(H-12)* | *(none in quotation marks)* | Website showed closed at `21:30` when caller said outlet stayed open until `11 p.m.`; staff confirmed and took order (`OBS-06`, lines 8–9). |
| **`OBS-07`** *(Kiosk `bunncrust.com`)* | *(none in quotation marks)* | Checkout requested delivery address and `Takeaway` appeared disabled; customer tapped several times, said it might be delivery-only, and abandoned kiosk for counter (`OBS-07`, lines 8–10). |
| **`OBS-09`** *(H-12)* | *(none in quotation marks)* | Urgent meeting note + building/floor on Foodpanda tablet; arriving rider asked where building was and staff gave verbal directions (`OBS-09`, lines 8–9). |
| **`OBS-10`** *(H-12)* | *(none in quotation marks)* | Campus library caller did not know which gate to use and agreed to main-gate meeting point (`OBS-10`, lines 8–9). |
| **`OBS-12`** *(**H-13**)* | *(none in quotation marks)* | Descriptive address opposite an H-13 park was truncated by POS after `30` characters; staff wrote full address on sticky note to tell rider by phone (`OBS-12`, lines 7–9). |
| **`OBS-13`** *(Counter Android TalkBack)* | `"Unlabeled, double tap to activate"` | On `bunncrust.com` in Chrome with TalkBack active, Checkout announced `"Unlabeled, double tap to activate"` and double-tap failed; staff turned TalkBack off to reach cart and customer confirmed COD (`OBS-13`, lines 8–10). |

---

## 5. As-Is Journey Maps (Customer & Staff) & How Might We

### 5.1 Customer As-Is Journey Map (Observed Cross-Channel Variants)

*Synthesised across distinct customer encounters on `bunncrust.com`, Foodpanda, phone, and kiosk/counter; does not imply a single end-to-end journey occurred at one outlet.*

| Stage | Channels Observed | Customer Actions & Expectations | Observed Pain Points, Barriers & Fallbacks | Evidence IDs |
|---|---|---|---|---|
| **1. Check Status, Hours & Area** | Website, phone, Foodpanda | Check if open late (`21:30–22:00`), if delivery covers area, upfront fee/ETA, and gate-entry rules. | Site showed `"closed"` before `11 p.m.` (`INT-03`, `OBS-06`); phone number buried down page (`INT-05`); upfront fees/timing/gate-entry rules unclear (`INT-01`, `INT-05`, `INT-06`). | `INT-01`, `INT-03`, `INT-05`, `INT-06`, `OBS-06` *(plus `BASE-02` entry gates)* |
| **2. Browse, Language & Access (`TalkBack` / Visual)** | Website, assisted mobile, kiosk, Foodpanda | Switch to Urdu if needed, scan categories, read deal/product copy, select Add to Cart. | Small text needing glasses (`INT-05`), small Family Deal / eye strain without dark mode (`INT-06`), vague `"artisan"` wording (`INT-05`), grey-on-white text & broken Urdu / English-only UI (`INT-07`, `BASE-04`), empty corporate section (`INT-02`); TalkBack announced `"button"`/`"Unlabeled"` blocking Add to Cart -> switched to phone (`INT-07`). | `INT-02`, `INT-05`, `INT-06`, `INT-07`, `OBS-04`, `OBS-07` *(plus `BASE-01`–`04`)* |
| **3. Configure Bulk Quantities & Notes** | Website | Enter group quantities (`15` items) and order/delivery instructions once. | Repeated `"for the meeting"` on every item (`INT-02`); lacked hostel/block/landmark/gate fields (`INT-01`, `INT-06` used notes/Special Instructions). | `INT-01`, `INT-02`, `INT-06` |
| **4. Select Fulfilment, Promos, Checkout & Pay** | Website, kiosk, counter Android, phone | Pick Delivery vs Takeaway, apply Student Deal, use TalkBack on Checkout, pay COD/wallet/card, get receipt/email. | Kiosk `Takeaway` disabled -> abandoned to counter (`OBS-07`); promo minimum `Rs 1,000` on `Rs 800` -> POS rescue (`OBS-04`); TalkBack Checkout `"Unlabeled, double tap to activate"` stuck -> staff disabled TalkBack (`OBS-13`, `BASE-04`); online payment not understood (`INT-05`, `INT-07`), lacked JazzCash/EasyPaisa (`INT-01`), missing invoice/confirmation email (`INT-02`, `INT-06`). | `INT-01`, `INT-02`, `INT-03`, `INT-05`, `INT-06`, `INT-07`, `OBS-04`, `OBS-07`, `OBS-13` |
| **5. Track & Coordinate Gate / Landmark Handoff** | Foodpanda, phone, SMS/call | Follow order status and coordinate handoff at hostel, building, or gate. | No tracking on phone (`INT-03`); missed private-number rider call (`INT-06`) or rider pulled student out of class (`INT-01`); gate uncertainty forced main-gate handoffs (`OBS-02`, `OBS-03`, `OBS-09`, `OBS-10`). | `INT-01`, `INT-03`, `INT-06`, `OBS-02`, `OBS-03`, `OBS-09`, `OBS-10` |

### 5.2 Staff As-Is Journey Map (`OBS-02`–`04`, `OBS-06`–`07`, `OBS-09`–`10`, `OBS-12`–`13`)

| Stage | Channels Observed | Staff Actions & Tools | Operational Friction, Workarounds & Manual Notes | Evidence IDs |
|---|---|---|---|---|
| **1. Intake Order Across Phone & Tablet** | Phone, Foodpanda tablet | Answer calls, check store hours, watch Foodpanda tablet in noisy kitchen (`smudged` screen `OBS-03`). | Website displaying `"closed"` at `21:30` caused verification work (`OBS-06`); phone order-taking also required handling `"H-13"` / campus ambiguity manually. | `OBS-02`, `OBS-03`, `OBS-06`, `OBS-09`, `OBS-10`, `OBS-12` |
| **2. Clarify Location & Work Around POS Character Cap** | Phone, POS | Ask which campus gate / landmark; type address into POS; repeat read-back (`INT-05`). | Callers didn't know gates (`OBS-10`), security barred entry (`OBS-02`), and POS truncated an H-13 landmark address after `30` characters -> staff wrote full address on a sticky note to relay by phone (`OBS-12`). | `OBS-02`, `OBS-10`, `OBS-12` *(and `INT-05` read-back)* |
| **3. Rescue Self-Service & Accessibility Failures at Counter** | Counter POS + customer phone / kiosk | Manually recover failed promo codes, disabled kiosk Takeaway, and TalkBack Checkout blockers. | Staff applied Student Deal manually at POS (`OBS-04`), took counter order after kiosk `Takeaway` failed (`OBS-07`), and **turned TalkBack off** on a customer's Android phone to finish Checkout (`OBS-13`). | `OBS-04`, `OBS-07`, `OBS-13` |
| **4. Prepare & Brief Arriving Riders** | Kitchen + Foodpanda tablet | Prepare orders (`~10–12 min` on Foodpanda observations) and dispatch riders. | Colleagues unsure which hostel gate matched (`OBS-03`) and riders asked for verbal building directions on arrival despite order notes (`OBS-03`, `OBS-09`). | `OBS-03`, `OBS-09` |

### 5.3 How Might We… Statements

- **HMW-01:** How might we make every interactive control and error genuinely usable with **Android TalkBack, larger text, Urdu RTL, dark/high-contrast modes, and plain copy** so low-vision and low-confidence users never have to turn off their screen reader or abandon to a phone call? (`INT-05`, `INT-06`, `INT-07`, `OBS-13`, `BASE-04`, `BASE-01`–`03`)
- **HMW-02:** How might we surface accurate `Open/Closed` hours, delivery fees/coverage, ETA, and security-gate handoff expectations upfront before checkout? (`INT-01`, `INT-03`, `INT-05`, `INT-06`, `OBS-06`)
- **HMW-03:** How might we capture complete H-13 / campus landmark, Block, and Gate Number instructions without `30`-character truncation so riders and staff need fewer direction calls? (`INT-01`, `INT-06`, `OBS-02`, `OBS-03`, `OBS-09`, `OBS-10`, `OBS-12`)
- **HMW-04:** How might self-service and kiosk checkouts support Takeaway, promo eligibility, and COD/payment options cleanly without counter POS rescues? (`INT-01`, `INT-03`, `INT-05`, `INT-07`, `OBS-04`, `OBS-07`)
- **HMW-05:** How might we support group/meeting shared notes, order confirmation summaries/receipts, and live tracking without post-order verification calls? (`INT-01`, `INT-02`, `INT-03`, `INT-06`, `OBS-09`)

---

## 6. Hierarchical Task Analysis (HTA) of Current Ordering Process

Markers: **`[ERROR-PRONE]`** = observed mis-reads, truncations, broken labels, `"closed"` status mismatch, promo/RTL errors, or repetitive entry · **`[ABANDONMENT / ASSISTED-SWITCH RISK]`** = observed abandonment to phone/counter or disabling assistive technology.

### 6.1 Customer HTA (`0. Order food from current channels`)

*Plan 0: Check status & coverage (`1`), browse & access items (`2`), add items/notes (`3`), complete fulfilment & payment (`4`), track & coordinate handoff (`5`). Switch to Phone or Counter POS if blocked in `1`, `2`, or `4`.*

- **1. Verify store status, delivery reach & contact options** `[ERROR-PRONE]`
  - **1.1** Open `bunncrust.com`, Foodpanda, or phone dialer (`INT-01`, `03`, `06`, `07`).
  - **1.2** Check Open/Closed hours (`[ERROR-PRONE]`: site showed `"closed"` at `21:30–22:00` when outlet was open until `11 p.m.`, forcing calls in `INT-03`, `OBS-06`).
  - **1.3** Check delivery coverage, fees, ETA, and gate-entry rules (`[ERROR-PRONE]`: missing upfront in `INT-01`, `INT-03`, `INT-05`, `INT-06`).
  - **1.4** *(If switching to phone)* Locate restaurant phone number (`[ERROR-PRONE]`: buried near footer in `INT-05`; top placement requested by `INT-05`, `INT-07`).
- **2. Navigate menu, language & assistive output** `[ABANDONMENT / ASSISTED-SWITCH RISK]`
  - **2.1** Switch/read UI language (`[ERROR-PRONE]`: English-only menu & broken-looking Urdu text in `INT-07`; RTL failure & unreadable TalkBack Urdu pronunciation in `BASE-04`).
  - **2.2** Read item titles, deal details & contrast (`[ERROR-PRONE]`: small text requiring glasses in `INT-05`; small Family Deal details & missing dark mode for evening eye strain in `INT-06`; low-contrast grey-on-white text in `INT-07`; unfamiliar `"artisan"` term in `INT-05`; empty corporate-catering category in `INT-02`).
  - **2.3** Focus & activate `Add to Cart` (`[ABANDONMENT RISK]`: with TalkBack on, buttons announced as `"button"` / `"Unlabeled"` in `INT-07` & `BASE-04`, causing `INT-07` to abandon the website and call).
- **3. Configure quantities, instructions & promotions** `[ERROR-PRONE]`
  - *Plan 3: Repeat `3.1` per line item if ordering for a group.*
  - **3.1** Enter per-item note (`[ERROR-PRONE]`: `INT-02` repeated `"for the meeting"` across `15` items due to no shared order-note field).
  - **3.2** Apply deal / promo code (`[ERROR-PRONE]`: `OBS-04` Student Deal empty promo then `Rs 800 < Rs 1,000` minimum-order error).
- **4. Select fulfilment, enter location & pay / confirm** `[ABANDONMENT / ASSISTED-SWITCH RISK]`
  - **4.1** Select Takeaway vs Delivery (`[ABANDONMENT RISK]`: kiosk checkout asked for delivery address and showed `Takeaway` disabled -> abandoned kiosk for counter in `OBS-07`).
  - **4.2** Enter H-13 / campus address & handoff details (`[ERROR-PRONE]`: no hostel/block/landmark/gate fields in `INT-01`, `INT-06`; callers unsure which gate in `OBS-10`; minimal `"H-13"` entry caused gate wait in `INT-06`).
  - **4.3** Activate Checkout (`[ASSISTED-SWITCH RISK]`: TalkBack announced `"Unlabeled, double tap to activate"` and double-tap failed in `OBS-13`, requiring staff to disable TalkBack; `BASE-04` also notes skipped `"Confirm Order"` focus & silent invalid-phone visual error).
  - **4.4** Choose payment (`[ERROR-PRONE]`: `INT-05` & `INT-07` did not understand online payment & preferred cash/COD; `INT-01` lacked JazzCash/EasyPaisa; `INT-02` & `INT-06` received no invoice/confirmation email after online/card pay; `INT-02` phoned to verify order).
- **5. Track progress & complete gate/building handoff** `[ERROR-PRONE]`
  - **5.1** Monitor order tracking (`[ERROR-PRONE]`: absent on phone orders in `INT-03`).
  - **5.2** Coordinate with rider (`[ERROR-PRONE]`: missed private-number call in `INT-06`; called out of class to gate in `INT-01`; outside gate handoff due to security in `OBS-02`).

### 6.2 Staff HTA (`0. Handle incoming orders across phone, Foodpanda tablet, counter POS & kiosk`)

*Plan 0: Receive or intercept order (`1`) -> clarify/work around address & promo limits (`2`) -> recover assistive/kiosk checkout (`3`) -> prepare & brief rider (`4`).*

- **1. Receive orders across split channels**
  - **1.1** Answer phone calls (`OBS-02`, `06`, `10`, `12`) and monitor smudged Foodpanda tablet in noisy kitchen (`OBS-03`, `09`).
  - **1.2** Reconcile `"closed"` website status vs actual `11 p.m.` closing (`OBS-06`) `[ERROR-PRONE]`.
- **2. Clarify H-13 / campus addresses & handle POS limits** `[ERROR-PRONE]`
  - **2.1** Ask callers which gate serves hostel/library or agree main-gate handoff (`OBS-02`, `OBS-10`: `1–2` clarifications) and confirm phone order via read-back (`INT-05`, `OBS-02`).
  - **2.2** Enter descriptive H-13 address into POS (`[ERROR-PRONE]`: truncated after `30` characters in `OBS-12`, forcing staff to write the full address on a sticky note and relay it by phone).
- **3. Recover blocked customer self-service & accessibility flows at counter** `[ABANDONMENT / ASSISTED-SWITCH RISK]`
  - **3.1** Apply Student Deal discount at POS after website `Rs 1,000` minimum-order failure (`OBS-04`).
  - **3.2** Re-enter abandoned kiosk Takeaway orders at counter POS (`OBS-07`).
  - **3.3** Assist TalkBack user stuck on `"Unlabeled"` Checkout (`[ASSISTED-SWITCH RISK]`: staff turned TalkBack off on customer phone to navigate cart & confirm COD in `OBS-13`).
- **4. Prepare & dispatch to delivery rider** `[ERROR-PRONE]`
  - **4.1** Prepare order noting urgent/call-at-gate tablet instructions (`OBS-03`, `OBS-09`; `~10–12 min`).
  - **4.2** Resolve gate uncertainty among colleagues (`OBS-03`) and give arriving riders verbal directions (`OBS-03`, `OBS-09`) or sticky-note instructions (`OBS-12`).

---

## 7. Honest Evidence Gaps & Decisions Before P1 Close

1. **Observation sample still short of team brief target:** With `9` included observations vs the **`≥ 10`** target (`MASTER_BRIEF` §16.5), synthesis is **short by `1` observation** (`4` collected observations—`OBS-01`, `05`, `08`, `11`—are excluded in `manifest.csv` with no supplied reasons). Interviews (`n=6` included) meet the team's `≥ 5` interview target. The instructor source requires initial research with at least five real users via interviews, surveys or observation; ten observations is the team's additional target, not a separately stated course minimum.
2. **H-12/NUST vs H-13 domain split:** Only **`2 of 6`** included interviews (`INT-06`, `INT-07`) and **`1`** confirmed observation (`OBS-12`, plus counter/device evidence in `OBS-13` / `BASE-04`) explicitly represent H-13; `4` interviews (`INT-01`–`03`, `INT-05`) and `5` observations (`OBS-02`, `03`, `06`, `09`, `10`) are from H-12 / campus bakery/coffee contexts (`croissants`, `15 pastries`). Do not generalise campus gate/catering patterns as universal H-13 policy without owner confirmation.
3. **Remaining accessibility & demographic representation gaps:**
   - The `2026-12-15` collection added **one** low-vision Android TalkBack user (`INT-07`), **one** TalkBack observation (`OBS-13`), and partial `BASE-04` testing, plus larger-text (`INT-05`) and dark-mode (`INT-06`) needs.
   - **Still `0` included participants** with **colour-vision deficiency (CVD)**, **motor/dexterity impairment**, **deaf/hard-of-hearing needs**, or **iOS VoiceOver**.
4. **Channel & stakeholder gaps:** With `INT-04` excluded, **`0 of 6`** included interviews represent primary **Takeaway** customers (takeaway appears only in `OBS-04` and `OBS-07`), and **`0` dedicated staff interviews** were recorded (staff workflow relies strictly on the `9` `OBS-*` interactions).
5. **Unmeasured fields in `baseline-device-checklist.md` (`BASE-04`) & native Urdu UX check:** Pinch-zoom, OS font scaling, target sizes, cart controls, OTP flow, tester ID, Chrome/TalkBack versions, screen resolution, network speed, and recordings remain `UNMEASURED`; reported `#888888` vs `#FFFFFF` contrast (`2.7:1` claimed vs `~3.54:1` calculated) needs re-measurement; and native Urdu review (including TalkBack Urdu speech) is uncompleted.
6. **Manifest & source housekeeping:**
   - Excluded rows (`INT-04`, `OBS-01`, `05`, `08`, `11`) lack documented exclusion reasons.
   - `evidence/manifest.csv` still shows `PRIVATE FOLDER PATH NOT PROVIDED`.
   - Raw files are anonymised third-person notes without audio transcripts, limiting verbatim quotation.
   - H-13 manager confirmation is still needed on exact opening hours (`11 p.m.` mismatch), delivery zones/fees, Student Deal eligibility, POS `30`-char limit, and gate-entry rules (`⟦CONFIRM WITH MANAGER⟧`).
