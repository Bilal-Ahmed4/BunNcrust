# Phase 2 — User & System Flows (`P2 Low-Fidelity`)

**Scope & P1 Grounding:** Flows reflect conditional P1 approvals (`FR-01`–`FR-14`, `NFR-01`–`NFR-09`): menu-first entry without modal gates, **Approved Should** for `F6` `"Your usual"` top reorder card (`FR-12`), **Approved Must** for Dark Mode (`FR-10`), TalkBack semantics (`NFR-05`), and structured/long Block/Gate/Landmark fields (`> 30` chars, `FR-07`, `NFR-09`). Flows marked `[UR-RTL]` have paired Urdu right-to-left low-fidelity wireframes in `wireframes.md`.

---

## 1. Customer Core Ordering Journey (`F1`–`F5`, `F7`, `F8`, `F9`)

```mermaid
flowchart TD
    A["Open / (bunncrust.com) — Demo Banner Visible"] --> B["S-01 Menu-First [UR-RTL: WF-01-UR]"]
    B -->|"Top Bar <= 1 tap"| C["Tap Call Restaurant (tel:)"]
    B -->|"Header <= 2 taps"| D["S-03 Accessibility & Language Sheet (WF-03): EN/UR RTL, Text 100-150%, Light/Dark/HC"]
    B --> E{"Select Action on Menu"}
    E -->|"Category chip / Search"| F["S-01A Categories Grid or Fuzzy Search (Popular Fallback)"]
    E -->|"Quick + Add (simple item, >= 48px button)"| G["Cart Updated + Live Region Spoken + Sticky Cart Bar (>= 56px)"]
    E -->|"Tap Card (customisable / priceTBC)"| H["S-02 Item Sheet [UR-RTL: WF-02-UR]"]
    H -->|"Select options + optional item note / check price"| G
    G --> I["Tap View Cart -> S-04 Single-Screen Review & Checkout [UR-RTL: WF-04-UR]"]
    I -->|"Tap - at qty 1"| J[">= 8s Undo Toast (Undo restores item) / Empty Cart state"]
    I --> K{"Explicit Fulfilment Mode (Never Pre-Disabled)"}
    K -->|"Takeaway (hides address & fee)"| L["Contact (Name + PK Phone) + Optional Shared Note / For Whom (Should F9) + Cash"]
    K -->|"Delivery (shows fee & gate policy)"| M["Contact + Sector Select + >30-char Block/Gate/Landmark Note + Shared Note + Cash"]
    L --> N["Tap Place Order (Idempotent, 0 Email OTP)"]
    M --> N
    N -->|"Validation / Network Error"| O["Cart Preserved + Spoken Alert (role=alert) + Retry or Call"]
    N -->|"201 Created"| P["S-05 Confirmation, Printable Summary & Staged Tracker [UR-RTL: WF-05-UR]"]
    P -->|"While received / confirmed"| Q["Cancel Order Modal -> Cancelled State"]
```

---

## 2. Returning History (`F6` Should) & Privacy Reset (`NFR-08`)

```mermaid
flowchart LR
    R1["Customer visits /orders or Should F6 Card"] --> R2{"Saved Local History Exists?"}
    R2 -->|"No"| R3["Empty State: Browse Menu CTA"]
    R2 -->|"Yes (max 5 recent + saved Block/Gate)"| R4["Select Past Order -> Tap Reorder (Never Auto-Places)"]
    R4 --> R5["Server Revalidates Stock & Prices"]
    R5 -->|"Price Changed / Item Sold Out"| R6["Display Clear Diff / Substitute Prompt before S-04 Review"]
    R5 -->|"Valid"| R7["Open S-04 Review & Guest Checkout"]
    R1 --> R8["Tap 'Forget my data' in Settings / S-03 Sheet"]
    R8 --> R9["Confirm -> Clear Zustand Persist LocalStorage"]
```

---

## 3. Staff Console Operations Flow (`F10`, `FR-02`, `FR-06`, `FR-11`)

```mermaid
flowchart TD
    S0["Open /staff (10-inch Tablet / Desktop)"] --> S1["PIN Login (/api/staff/login, rate-limited)"]
    S1 -->|"Invalid PIN"| S2["Inline Error + Retry"]
    S1 -->|"Valid Session"| S3["S-07 Staff Order Board (New / Preparing / Ready) & Table"]
    S3 -->|"Cmd/Ctrl+K"| S4["Quick Jump to Order Code / Item / Screen"]
    S3 --> S5["Inspect Ticket: Full >30-char Block/Gate/Landmark & Order Notes Highlighted"]
    S5 -->|"<= 2 taps, Pending Lock (Idempotent)"| S6["Advance Status: Confirm -> Prepare -> Ready -> Out/Complete (or Cancel with Reason)"]
    S6 -->|"Updates DB/MemoryRepo"| S7["Customer S-05 Tracker Reflects Status Within 3-5s Poll"]
    S3 --> S8["S-07A Availability & Settings"]
    S8 -->|"Single Toggle"| S9["Store Open/Closed or Item Sold Out Syncs to S-01 Immediately"]
    S8 --> S10["Hours / Zone Fees / Minimums [CONFIRM WITH MANAGER] + Today KPIs (Chart + Table)"]
```

---

## 4. Facilitator Mode Flow (`F11` — Usability Testing Enabler for P5)

```mermaid
flowchart LR
    T0["Researcher opens /test (PIN-Gated, Unlinked)"] --> T1["Enter Participant Code Only (P01..Pn, Zero PII)"]
    T1 --> T2["Participant Opens Customer URL with ?session=P01 (Demo Banner Active)"]
    T2 --> T3["Start Task Timer (Task Card T1..T10 in EN or UR)"]
    T3 --> T4["App Auto-Logs Taps, Validation Errors, Back/Undo Events to /api/test/events"]
    T3 --> T5["Facilitator Records Outcome (Success / Assisted / Fail), SEQ (1-7) & Notes"]
    T5 --> T6["End Session -> Complete SUS (EN/UR) -> One-Click CSV/JSON Export"]
    T6 --> T7["Reset Demo Data Before Next Participant"]
```
