# Phase 1 — Evidence-Grounded Personas (v2)

**Status:** **Conditional P1 Close Approved (`2026-12-16`)** from [`synthesis.md`](file:///home/bilal-ahmed/5th%20semester/HCi/Project/BunNcrust/docs/01-requirements/synthesis.md) (`n=6` included interviews, `n=9` included observations, `BASE-01`–`BASE-04`; **open `-1` observation shortfall, H-12 vs H-13 domain split, and unreported `BASE-04` fields remain tracked explicitly**).
**Rule (`MASTER_BRIEF.md` §3, §16.4 step 5):** Every trait, goal, pain point, and quoted term below carries an included evidence ID (`INT-01`–`03`, `05`–`07`; `OBS-02`–`04`, `06`–`07`, `09`–`10`, `12`–`13`; `BASE-01`–`04`). Excluded records (`INT-04`, `OBS-01`, `05`, `08`, `11`) are **never** cited as supporting evidence; invented personal names and ungrounded proposal traits are removed in §5.

> **Domain & Sample Caveat (`synthesis.md` §7):** Included interviews meet the numeric target (`6 ≥ 5`), whereas included observations remain short by `1` (`9` vs `≥ 10`). `INT-06`, `INT-07`, `OBS-12`, `OBS-13`, and `BASE-04` provide direct **H-13** / `bunncrust.com` / TalkBack evidence, while `INT-01`–`03`, `05` and `OBS-02`, `03`, `06`, `09`, `10` come from an **H-12 / NUST campus** bakery/coffee context. Context labels stay explicit below.

---

## 1. Persona A — Delivery Convenience & Gate-Handoff Customer (Composite: `INT-01`, `INT-03`, `INT-06`, `OBS-04`; replaces draft *Hamza*)

*Composite note: synthesises young-adult (`18–35`) delivery customers spanning H-12 campus hostels (`INT-01`, `INT-03`) and **H-13 residential area** (`INT-06`), plus counter promo friction on `bunncrust.com` (`OBS-04`).*

- **Profile:** Age `18–25` (`INT-01`, `INT-03`) / `26–35` (`INT-06`) · Confidence `4–5/5` (`INT-01`: `5/5`; `INT-03`, `INT-06`: `4/5`) · Languages: English reading preference with Urdu/English interviews (`INT-01`, `INT-06`), Urdu interview with Urdu/English reading preference (`INT-03`) · Channels: Foodpanda, `bunncrust.com`, and phone (`INT-01`, `INT-03`, `INT-06`, `OBS-04`).
- **Accessibility / Environmental Context:** `INT-01` and `INT-03` reported no reading difficulty; `INT-06` (`H-13`) noted Family Deal details were small and requested **dark mode for evening eye strain** (`BASE-01`–`03` confirm `10 px` copy and `4.39:1` grey text on `bunncrust.com`).
- **Goals:** Check accurate live hours at night (`INT-03`, `OBS-06`), confirm delivery area, upfront fees/ETA, and whether riders can enter the security gate or require outside handoff (`INT-01`, `INT-06`), enter structured Block / Gate Number / Landmark details cleanly (`INT-01`, `INT-06`, `OBS-12`), receive email/order confirmation & tracking (`INT-01`, `INT-03`, `INT-06`), and pay via COD (`INT-03`) or mobile wallets (`INT-01` suggested JazzCash/EasyPaisa).
- **Pain Points:**
  - Website showed `"closed"` at `21:30–22:00` when outlet took orders until `11 p.m.` (`INT-03`, `OBS-06`), and hid fees/timing/gate-entry rules upfront (`INT-01`, `INT-06`, `BASE-02`, `BASE-03`).
  - Address forms lacked Block / Hostel / Landmark / Gate Number fields (`INT-01`, `INT-06`), and entering only `"H-13"` or `"main gate"` caused riders to stop at gates (`INT-01`, `INT-06`), compounded by missed private-number calls (`INT-06`) or being pulled from class (`INT-01`).
  - Family Deal text was small without evening dark mode (`INT-06`), Student Deal failed on an `Rs 800 < Rs 1,000` minimum only revealed after code entry (`OBS-04`), online payment gave no confirmation email (`INT-06`), and phone ordering had zero tracking (`INT-03`).
- **Design Response:** Menu-first entry (`F1`, `FR-01`) with synced Open/Closed hours, upfront fee/ETA & gate-handoff notice (`FR-02`), structured & ample Landmark / Block / Gate inputs (`FR-07`, `NFR-09`), Dark mode (`FR-10`, `NFR-02`), readable deal details (`FR-03`, `FR-04`), confirmation record + staged tracker (`FR-08`, `FR-14`).

---

## 2. Persona B — Older, Low-Vision (TalkBack / Larger-Text) & Phone-Fallback Customer (Composite: `INT-05`, `INT-07`, `OBS-13`; replaces draft *Mrs. Farzana*)

*Composite note: combines two older (`50–60`) Urdu-preferring delivery interviewees—`INT-07` (**H-13**, low vision using Android TalkBack) and `INT-05` (near campus, larger text/glasses)—with real Android Chrome TalkBack counter observation `OBS-13` and partial manual check `BASE-04`.*

- **Profile:** Age `50–60` (`INT-05`, `INT-07`) · Confidence `1–2/5` (`INT-05`: `1/5`; `INT-07`: `2/5`) · Urdu reading preference (`INT-05`, `INT-07`) · Locations: **H-13 residential area** (`INT-07`) and residential area near campus (`INT-05`) · Channels: phone, counter, or assisted website (`INT-05`, `INT-07`, `OBS-13`).
- **Accessibility & Reading Needs:**
  - `INT-07` (`H-13`) has **low vision and uses Android TalkBack**; finds grey text on white hard to read (`BASE-04`, `INT-07`).
  - `INT-05` needs larger text and glasses, viewing the site only with a family member before switching to phone (`INT-05`).
- **Goals:** Browse independently in clean Urdu (and TalkBack) without broken overlapping layout (`INT-07`, `BASE-04`), hear clear semantic names for `Add to Cart` and `Checkout` (`INT-07`, `OBS-13`), understand plain descriptions (`INT-05`), find a large phone number at the top without scrolling (`INT-05`, `INT-07`), and complete Cash on Delivery with reassuring confirmation (`INT-05`, `INT-07`, `OBS-13`).
- **Pain Points:**
  - TalkBack announced website buttons generically as `"button"` or `"Unlabeled"`, blocking Add to Cart (`INT-07` abandoned site to phone), and announced Checkout as `"Unlabeled, double tap to activate"` where double-tap failed (`OBS-13` forced staff to turn TalkBack off at counter; `BASE-04` also notes skipped `"Confirm Order"` focus, `"Image, image"`, and unannounced invalid-phone errors).
  - English-only menu, broken-looking Urdu text / failed RTL switching, and Urdu TalkBack pronunciation difficulty blocked independent Urdu browsing (`INT-07`, `BASE-04`).
  - Phone text was too small (`INT-05`), grey-on-white contrast was weak (`INT-07`), `"artisan"` wording confused meaning (`INT-05`), phone number was buried far down the page (`INT-05`, `INT-07`, `BASE-02`), and neither understood online-payment buttons (`INT-05`, `INT-07` — both prefer Cash on Delivery).
- **Design Response:** Full native semantic labelling & focus/alert announcements (`NFR-05`), working Urdu RTL + Accessibility Sheet with large text & High-contrast (`FR-10`, `NFR-01`–`03`, `NFR-07`), `≥ 48 px` targets + `≥ 8 s` Undo (`FR-05`, `NFR-04`), plain copy (`FR-03`), top-header `"Call"` button (`FR-09`), single-screen COD checkout (`FR-07`).

---

## 3. Persona C — Faculty / Meeting Bulk-Order Coordinator (`INT-02`, `OBS-09`; H-12 / Campus Context; replaces draft *Imran*)

*Analytical note: derived from `INT-02` (`H-12` faculty housing) and `OBS-09` (`H-12` urgent meeting tablet order); validate applicability to H-13 residential/commercial customers with the outlet owner.*

- **Profile:** Age `36–49` (`INT-02`) · Confidence `3/5` (`INT-02`) · English reading preference (`INT-02`) · Location: H-12 / university faculty housing (`INT-02`) · Orders delivery via website on laptop plus confirmation call (`INT-02`).
- **Accessibility Needs:** Reported no accessibility issue on laptop (`INT-02`); **0** included participants reported colour-vision deficiency (CVD).
- **Goals:** Place multi-item meeting orders (`15` items in `INT-02`) without repeating notes line by line, get reliable on-time assurance (`INT-02`, `OBS-09`), include clear building/floor arrival instructions (`OBS-09`), know staff received the order accurately without phoning (`INT-02`), and get an invoice/receipt (`INT-02`).
- **Pain Points:**
  - Empty corporate-catering category and no bulk-order workflow (`INT-02`).
  - Forced to retype `"for the meeting"` on every line item due to missing shared order notes (`INT-02`).
  - Phoned staff afterwards to verify order accuracy (`INT-02`), and card payment yielded no invoice/receipt (`INT-02`).
- **Design Response:** Populated categories (`FR-03`), order-level / `"Apply note to all"` bulk instructions (`FR-06`), detailed confirmation summary + printable/saveable view (`FR-08`, `FR-14`), optional `"For whom"` tags kept as `Should` (`FR-13`, `F9`).

---

## 4. Secondary Persona — Multi-Channel Counter & Delivery Staff (`OBS-02`–`04`, `06`–`07`, `09`–`10`, `12`–`13`)

*Analytical note (`synthesis.md` §5.2): Synthesised from `9` isolated order-handling encounters across phone, Foodpanda tablet, counter POS, kiosk, and counter customer-phone assistance (`H-12` and `H-13`); zero formal staff interviews were recorded.*

- **Profile:** Counter & kitchen staff juggling incoming phone orders (`OBS-02`, `06`, `10`, `12`), a Foodpanda tablet in a busy kitchen with screen smudges (`OBS-03`, `09`), customer mobile web failures at counter (`OBS-04`, `OBS-13`), and kiosk abandonments (`OBS-07`).
- **Pain Points & Workarounds Observed:**
  - Website showing `"closed"` at `21:30` despite `11 p.m.` closing forced manual reassurance (`OBS-06`).
  - **H-13 POS `30`-character truncation (`OBS-12`):** Staff had to handwrite the full H-13 landmark address on a sticky note and brief the rider by phone; in H-12, colleagues resolved hostel/library gate confusion verbally (`OBS-02`, `03`, `09`, `10`).
  - **Counter self-service & accessibility rescues:** Manually overrode Student Deal minimum error at POS (`OBS-04`), re-entered abandoned disabled-Takeaway kiosk orders (`OBS-07`), and **turned TalkBack off on a customer's Android phone** to get past `"Unlabeled"` Checkout (`OBS-13`).
- **Design Response:** PIN-gated Staff Console (`F10`, `FR-11`) with single-tap `Open/Closed` storefront sync, untruncated high-contrast delivery/gate/order-note callout (`> 30` chars), `≥ 48 px` tablet targets (`NFR-04`), working self-service `Takeaway` (`FR-01`) & TalkBack-compatible Checkout (`NFR-05`).

---

## 5. Ungrounded Proposal Traits Removed (Audit Trail per `MASTER_BRIEF` §3)

| Removed Proposal Draft Trait | Reason Removed (`2026-12-16` `n=6` Evidence Check) | Grounded Replacement |
|---|---|---|
| **Hamza: "21, student, between classes, one-handed, weekly quick-reorder"** | `INT-04` is excluded (`used_in_report=no`); `0 of 6` included interviewees requested weekly quick-reorder or one-handed operation (`INT-01` only mentioned rider calling while in class). | Persona A (`INT-01`, `INT-03`, `INT-06`, `OBS-04`: `18–35` H-12/H-13 delivery convenience, hours/fee/gate clarity, dark mode, structured address fields). `F6` Reorder proposed as **Should** (`FR-12`). |
| **Mrs. Farzana: "58, homemaker, family gathering, regular web customer"** | Specific name, age `58`, homemaker role, and family gathering are absent; `INT-05` viewed the website only via family before calling and `INT-07` (`H-13`) left TalkBack web checkout for phone. | Persona B (`INT-05` + `INT-07` + `OBS-13`: `50–60`, `1–2/5` confidence, Urdu, low-vision TalkBack / larger text/glasses, plain terms, top phone button, COD & read-back). |
| **Imran: "36, office worker, red-green colour blindness, 5–6 colleagues"** | `0 of 6` included interviewees reported CVD (`INT-02` is `36–49` in faculty housing ordering `15` items for a department meeting; `OBS-09` shows urgent meeting note). | Persona C (`INT-02`, `OBS-09`: `36–49`, `3/5` confidence, `15`-item bulk notes & receipt). Contrast (`NFR-02`) stays Universal Design grounded in `INT-06` (dark mode), `INT-07` (grey-on-white trouble), `BASE-01`–`04`, & `MASTER_BRIEF` §14. |
