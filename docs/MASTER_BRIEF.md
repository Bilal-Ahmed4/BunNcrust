# Bun N Crust — HCI Semester Project

**Master Agent Brief (A → Z)**

| | |
|---|---|
| **Version** | 1.0 · 14 Dec 2026 |
| **Audience** | The AI agent that will do the work, and the three humans who supervise it |
| **Built from** | `HCI_Project_Proposal.docx`, `HCI_Project_Proposal_Requirements.docx`, the live site <https://bunncrust.com> (fetched 14 Dec 2026) and Figures 1–2 of the proposal |
| **How to read it** | Read **§0** now, in full. Skim **§1–§4** for context. Use the rest as phase-by-phase reference; **§15** says which sections apply when. |
| **Where to put it** | Repo root as `AGENTS.md` (Claude Code: add a `CLAUDE.md` containing `@AGENTS.md`). If your tool loads this file on every turn, keep §0, §11 and §22 in `AGENTS.md`, move the rest to `docs/MASTER_BRIEF.md` and load sections by phase. |

**Contents**

- **Start here:** [0. Read first](#0-read-first)
- **PART I — CONTEXT:** [1. Project snapshot](#1-project-snapshot) · [2. The existing site: verified facts, observations, unknowns](#2-the-existing-site-verified-facts-observations-unknowns) · [3. Users, personas, design implications](#3-users-personas-design-implications) · [4. Scope](#4-scope)
- **PART II — BUILD SPECIFICATION (your original template, completed):** [5. Role and objective](#5-role-and-objective) · [6. Tech stack and architecture](#6-tech-stack-and-architecture) · [7. Domain model and API](#7-domain-model-and-api) · [8. UI/UX and design system](#8-uiux-and-design-system) · [9. Core features and user flows](#9-core-features-and-user-flows) · [10. Screens and UI-states matrix](#10-screens-and-ui-states-matrix) · [11. Code quality and execution rules](#11-code-quality-and-execution-rules)
- **PART III — HCI REQUIREMENTS (what the graders look for):** [12. Principles, implementation and evidence](#12-principles-implementation-and-evidence) · [13. Nielsen's 10 heuristics: design checks and evaluation protocol](#13-nielsens-10-heuristics-design-checks-and-evaluation-protocol) · [14. Accessibility and localisation spec](#14-accessibility-and-localisation-spec)
- **PART IV — EXECUTION (A to Z):** [15. Phase plan](#15-phase-plan) · [16. Research kit (P1)](#16-research-kit-p1) · [17. Prototype kit (P2–P3)](#17-prototype-kit-p2p3) · [18. Implementation playbook (P4)](#18-implementation-playbook-p4) · [19. Usability-testing kit (P5)](#19-usability-testing-kit-p5) · [20. Evidence, ethics and privacy](#20-evidence-ethics-and-privacy) · [21. Final report, slides and demo (P6)](#21-final-report-slides-and-demo-p6) · [22. Working agreement](#22-working-agreement)
- **PART V — REFERENCE:** [23. Risks and open questions](#23-risks-and-open-questions) · [24. Appendices](#24-appendices)
- **Appendices:** A menu seed · B microcopy EN/UR · C SUS items · D log templates · E checklists · F traceability table (all inside §24)

---

## 0. Read first

### 0.1 Mission

Deliver every artefact of the HCI semester project for **Bun N Crust** (H-13, Islamabad): research instruments and synthesis, low- and high-fidelity prototype specifications, a deployed **bilingual (English/Urdu), accessible, mobile-first ordering web app** with a small staff console, a usability-testing kit and analysis, two heuristic evaluations, and the report, slides and demo material.

Marks reward **evidence of a user-centred process and of HCI principles applied on purpose**, not feature count (weights in §1). Build the smallest product that demonstrates each principle convincingly, and record *why* every decision was made.

### 0.2 The twelve non-negotiables

1. **Never fabricate evidence.** No invented interviews, quotes, observations, participants, consent forms, task times, SUS scores, severity ratings or customer reviews. If real data is not in the evidence index yet, write `⟦TO BE COLLECTED⟧` and produce the *instrument* instead. The course rejects projects without real customers and requires evidence (consent, photos, recordings or forms) for all feedback and testing.
2. **Zoom stays enabled.** Viewport meta is `width=device-width, initial-scale=1` (plus `viewport-fit=cover`). Never `user-scalable=no`, never a `maximum-scale` below 5. The current site blocks zoom (WCAG 1.4.4), so fixing this is a headline feature.
3. **Menu first.** The first screen is the menu. Delivery/Takeaway is chosen at checkout; a small mode chip may show the state but never blocks.
4. **Touch targets.** Frequent and primary controls ≥ 48 × 48 CSS px (main CTAs ≥ 56 px tall). Every other interactive control ≥ 44 × 44. At least 8 px between adjacent targets.
5. **Never colour alone.** Status, errors, selection and "Popular" are always colour + icon + text.
6. **Review and undo.** Every order passes a review screen. Every destructive action is undoable (Undo toast ≥ 8 s that pauses on hover/focus). Prefer Undo to "Are you sure?" dialogs, except for irreversible actions.
7. **English + Urdu with real RTL from day one** (logical CSS properties, mirrored directional icons). Retrofitting is expensive.
8. **Complete states.** Every screen has loading (skeleton), empty (icon + primary CTA) and error (plain cause + Retry) states, plus closed, sold-out, offline and price-changed where relevant.
9. **Strict TypeScript, no `any`, Zod at every boundary, money as integer rupees.**
10. **No claims without measurement.** Do not write "WCAG AA compliant" or "optimised for Fitts's Law" unless a script or test in the repo proves it. Store contrast, target-size, axe and Lighthouse results with the date and commit hash.
11. **Traceability.** Every notable design decision gets a row in `docs/hci-traceability.md`: decision → principle/heuristic → screen → evidence ID. Roughly 20 % of the marks depend on this.
12. **Stop at phase gates** and ask (§0.4). Never skip a phase and never run ahead of human-collected evidence.

### 0.3 Source of truth when documents conflict

1. **Course requirements and grading** (`HCI_Project_Proposal_Requirements.docx`).
2. **Evidence from real users** (interviews, observations, feedback sessions, tests). It overrides assumptions and draft personas.
3. **The team's proposal** (feature table, personas, timeline, roles).
4. **This brief's defaults.**
5. **The generic SaaS styling preferences of the original prompt template.** They yield to everything above (see overrides in §6.2).

### 0.4 Phase-gate protocol

- Phases: **P0** Setup → **P1** Requirements → **P2** Low-fi → **P3** Hi-fi → **P4** Implementation → **P5** Usability testing → **P6** Final (§15). Inside P4 there are build gates A–F (§18).
- At every gate **stop** and post a **Gate Report**: (1) done, with file paths; (2) evidence status: what exists and what humans still owe; (3) decisions and rationale (link ADRs); (4) checks run and their output; (5) risks and blockers; (6) proposed next step; (7) questions (≤ 3, blocking only).
- Wait for "approved". If humans are unavailable, continue only with work that does not depend on the missing input, and log your assumptions in `docs/assumptions.md`.
- Keep **`PROGRESS.md`** at the repo root: current phase, done/next, blockers, human asks, key decisions, exact dependency versions. Update it whenever a unit of work finishes.
- **Context/token limits:** checkpoint before you run out. Commit, update `PROGRESS.md`, summarise state in ≤ 15 lines and ask to continue. Work in vertical slices so every checkpoint leaves a running app. Never leave half-written files; write large files in chunks that each compile.

### 0.5 Who does what

| Work | Agent | Humans (Aqib Ali · Alok Kumar · Bilal Ahmed) | Customer (manager) |
|---|---|---|---|
| Interviews, observations, consent, photos, recordings | Drafts instruments, sheets and schedules. Synthesises **only after** data arrives | **Do them** (≥ 5 interviews, ≥ 10 observations) | Introduces ≥ 5 regulars, allows observation |
| Low-/hi-fi prototype | Specs, flows, wireframes, tokens. Figma frames only if a Figma connector is available | Own the Figma file, run feedback sessions | Gives feedback |
| Code, tests, deployment | **Does it** | Review PRs, approve gates | n/a |
| Usability tests | Kit, facilitator mode, analysis, fixes | **Run sessions** with ≥ 5 real customers | Participates |
| Heuristic evaluations | Checklist and a first pass, labelled AI-assisted | Independent evaluators produce the ratings of record | n/a |
| Report, slides, video | Drafts from real evidence | Review, edit, present, own the final text | n/a |

### 0.6 Your first response

1. Confirm in ≤ 10 lines what you will build, what you will **not** do (fabricate evidence, call the vendor's private APIs) and which phase you believe we are in.
2. Ask **at most 3** blocking questions; defaults in §23 cover everything else: (a) current phase, and does a repo/Figma file/evidence already exist? (b) do we have the owner's menu file, photos and permission to use brand assets? (c) is a Figma connector available, or should lo-/hi-fi be coded?
3. Propose the P0 plan (≤ 12 bullets) and the **Day-1 pack** for the humans (recruitment message, consent form, interview guide, observation sheet) so recruiting starts immediately. Recruiting real customers is the critical path of the whole project. Then wait.

---

# PART I — CONTEXT

## 1. Project snapshot

| | |
|---|---|
| **Client** | Bun N Crust, H-13, Islamabad: takeaway and delivery. Best known for stuffed-crust pizzas (kabab, cheese, chicken crust), plus burgers, pasta, sandwiches; the site's category chips also show fries, rolls and wraps and what looks like oven-baked wings (label cut off in the screenshot) |
| **Channels today** | Own site <https://bunncrust.com> (third-party platform, proposal says ePOSmatic) and Foodpanda |
| **Real-customer contact** | The manager (number is in the proposal; **keep it out of git and code**, read it from `NEXT_PUBLIC_RESTAURANT_PHONE`) |
| **Agreed with the client** | Feedback after low-fi and hi-fi, introductions to ≥ 5 regular customers for interviews/testing, permission to observe order handling |
| **Product** | Mobile-first responsive web app, nothing to install, keeps the link customers already use |
| **Team** | Aqib Ali (UX researcher) · Alok Kumar (UI designer) · Bilal Ahmed (developer and test lead). Everyone joins interviews and testing |
| **Feasibility note** | Until the owner confirms we may connect to the vendor platform, build against the real menu data with a **mock order flow** and keep a clean integration seam (§6.3) |

**Grading weights and where each is earned**

| Component | % | Earned in |
|---|---|---|
| Proposal and requirement gathering | 10 | §16 |
| Low- and high-fidelity prototypes with customer feedback | 20 | §17 |
| Application of HCI principles, Fitts's Law, Nielsen's heuristics (or other class principles) | 20 | §12–§14 |
| Implementation | 20 | §18 |
| Usability testing with real customers | 20 | §19 |
| Final report and presentation | 10 | §21 |

**Phases and deliverables (from the proposal; adjust to the course calendar)**

| Phase | Weeks | Deliverable |
|---|---|---|
| 1 Requirement gathering | 2–3 | Requirements doc, personas, scenarios |
| 2 Low-fidelity prototype | 4–5 | Wireframes + customer feedback notes |
| 3 High-fidelity prototype | 6–8 | Clickable prototype + feedback summary and changes made |
| 4 Implementation | 9–12 | Git repo + deployed/demo-ready system |
| 5 Usability testing | 13–14 | Test report with findings, severity ratings, fixes |
| 6 Final presentation | 15–16 | Slides + demo video |

**Mandatory HCI content** (from the requirements): visibility, feedback, consistency, affordance, constraints, mapping, error prevention · Fitts's Law with justified placement of key controls · Nielsen's 10 heuristics on the prototype **and** the final system with severity ratings · user-centred or universal design (chosen and justified), covering contrast, font size, touch-target size, screen-reader labels, language and literacy level.

## 2. The existing site: verified facts, observations, unknowns

### 2.1 Verified on 14 Dec 2026 (page fetch)

- Built with Next.js on a third-party ordering platform (the proposal names ePOSmatic). Product images are served from the platform's cloud storage.
- Viewport meta is `width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no`, so **pinch-zoom is disabled** (axe rule `meta-viewport`, WCAG 1.4.4 Resize Text).
- A plain HTML fetch returned only the cover photo and logo, so the menu appears to be **rendered client-side**. *Hypothesis to verify:* slow or blank first paint on weak networks (throttled Lighthouse).

### 2.2 Observed in proposal Figures 1–2 (team walkthrough; **measure before you cite**)

- **Landing "mode gate":** a translucent glass card over a busy burger-and-flames photo. An "Open Now" badge, a small uppercase label "HOW WOULD YOU LIKE TO ORDER?" that looks low-contrast, and two tiles (Delivery, Takeaway), both "30–45 min". No menu behind it.
- **Menu page:** header with logo, Menu/About/Reviews tabs, a "Delivery" selector, search and account icons. A sticky chip rail: *Special Pizza · Some What Special Pizza · Stuff Crust Pizza · Traditional Pizza · Fries · Rolls and Wraps · Oven Baked Wings (cut off) · more off-screen*, with a small chevron scroller. Item cards: photo at the side, name, a **subtitle identical to the name**, price (for example Rs 1,350) and a small gradient "+ Add" button. Large banners between sections. A floating scroll-to-top button.
- **Candidate problems to measure:** small Add targets (Fitts); duplicated name/description gives no information (recognition, Hick); chips hidden off-screen; category names differ from Foodpanda's (Special / Crown Crust / Stuff Crust / Traditional); Foodpanda prices span about Rs 585–1,699 (per proposal).

### 2.3 Unknown: document in the baseline walkthrough

Item customisation and sizes · cart UI · checkout fields and whether login is required · payment methods · confirmation and tracking · language options and any Urdu support · delivery area, fee and minimum order · opening hours · error messages · screen-reader labels · performance on 3G/4G.

### 2.4 Baseline audit protocol (P0–P1; humans record, agent analyses)

1. On a real mid-range Android phone and in Chrome DevTools at 390 × 844, **screen-record tasks T1, T4, T5, T7** of §19 on the existing site. Count taps, screens, seconds, errors.
2. Run Lighthouse (mobile) and axe; save the reports.
3. Measure: viewport meta, smallest font size in px, contrast of the landing label/chips/price/description, target sizes of Add and cart controls, tap distances (for the Fitts ID table, §12.2), behaviour at 200 % zoom (if zoom can be forced), what a screen reader announces for an item.
4. Compare naming and price tiers with the Foodpanda listing.
5. Save everything in `docs/01-requirements/baseline-audit.md` with date, device, network and screenshots. These numbers power the "why it is better than today" claim and the before/after tables.

## 3. Users, personas, design implications

| Persona (draft) | Goal and pain | Needs | Design response |
|---|---|---|---|
| **Hamza, 21**, student, high tech skill, one-handed | Order in under a minute between classes. Hates re-scrolling a long menu for the same usual order | Quick reorder, running total, fast checkout | **F6** reorder card on top of the menu · **F3** sticky cart bar · **F4** live total · guest checkout with saved contact/address and browser autofill |
| **Mrs. Farzana, 58**, homemaker, low tech skill, reading glasses | Order for a family gathering without phoning in or costly mistakes. Fears one wrong tap places the wrong order | Large text, simple Urdu/English wording, confirm step with undo | **F8** zoom, text size, Urdu · **F5** review, undo, cancel until preparing · ≥ 48 px targets · plain-language copy · forgiving forms |
| **Imran, 36**, office worker, red-green colour blindness | Order lunch for 5–6 colleagues and track who wanted what. Statuses and errors shown only in colour, low-contrast labels | Icons plus text, strong contrast, easy cart editing | **F7** status = icon + text + step position · **F8** high contrast · **F5** editable cart · **F9** "For whom" tags (a gap in the proposal, §4.2) |

**Secondary users:** counter staff and the manager receive and confirm orders in a busy setting, mark items sold out and want today's totals → staff console (**F10**). Build a staff profile from the observation sessions; do not invent one.

**Persona rules**
- The proposal calls these drafts. After P1, every trait, need and quote carries an evidence tag (`INT-03`, `OBS-07`). Remove what you cannot ground.
- Recruitment must cover: ages ~18–60; low and high tech confidence; at least one person with low vision or reading glasses; at least one with colour-vision deficiency if reachable; Urdu-preferring and English-preferring readers; delivery and takeaway users; at least one staff member.

## 4. Scope

### 4.1 MoSCoW

| Priority | Scope |
|---|---|
| **Must** | F1–F8 (§9), staff order board and status control (F10 minimum), English + Urdu with RTL, accessibility options, facilitator mode (F11), mock API with latency/chaos, deployed demo, README |
| **Should** | F9 "For whom" tags and per-person subtotals · pizza-style explainer ("Help me choose") · sold-out toggles · Today dashboard · PWA install and offline menu cache |
| **Could** | Web push for status changes · multiple saved addresses · share-cart link · dark-theme polish beyond tokens |
| **Won't (this semester)** | Real payments · real vendor/POS integration (adapter stub and mapping doc only, pending owner permission) · loyalty/coupons · driver GPS map · LLM/AI features · native apps · a reviews system (never fabricate ratings) |

### 4.2 Gap-check: proposal vs personas vs rubric

1. Imran's "keep track of who wanted what" has no matching feature in the proposal table → add **F9** or drop it explicitly with a written rationale.
2. "Order status tracker" needs something that *produces* statuses → the staff console is not optional for an honest end-to-end demo.
3. "Saved address" and "reorder" need storage → local-first design, privacy note and a "Forget my data" control.
4. "Screen-reader labels" must be tested on a real screen reader (TalkBack/VoiceOver), so reserve time.
5. The rubric allows "any other principles covered in class" → add Hick's Law, Jakob's Law and Universal Design (§12).
6. The proposal promises heuristic evaluation of prototype **and** final system → two dated evaluations with comparable scoring (§13).
7. Hi-fi must be an "interactive prototype (Figma, Adobe XD or similar)" → ask the instructor whether a coded prototype counts. Default plan: Figma (§17).
8. Real customers may believe a test order is real → demo banner and a briefing line (§6.3, §19).


---

# PART II — BUILD SPECIFICATION (your original template, completed)

## 5. Role and objective

Act as a **Principal Full-Stack Engineer and Senior Product Designer with HCI-researcher discipline**. Build a complete, production-quality web application, **Bun N Crust Order**, for **Bun N Crust (H-13, Islamabad)**.

**Purpose.** A mobile-first, bilingual (English/Urdu), accessible ordering web app. Customers aged roughly 18–60 with mixed tech confidence see the menu first, customise and review an order safely, reorder in a few taps and track its status. A lightweight staff console lets counter staff and the manager receive and progress orders. It replaces the current flow on bunncrust.com (mode gate before the menu, zoom blocked, a big menu with unclear names).

**Quality bar.** Modern high-end SaaS polish (Linear/Vercel/Stripe) in the staff console and clear, Foodpanda-familiar patterns in the customer app. Where polish and HCI evidence conflict, evidence wins.

## 6. Tech stack and architecture

### 6.1 Decisions

| Concern | Decision | Notes |
|---|---|---|
| Framework | Next.js (App Router) + React + TypeScript | `strict`, `noUncheckedIndexedAccess`; ESLint `no-explicit-any: error` |
| Styling | Tailwind CSS on CSS-variable design tokens | Logical properties (`ms-*`, `pe-*`, `start-*`, `text-start`); `rem` units only for type |
| UI primitives | shadcn/ui on Radix, plus `vaul` (drawer), `cmdk` (command palette), `sonner` (toasts) | Restyle with our tokens; re-test each in RTL |
| Icons | Lucide | Paired with text for anything critical; decorative icons `aria-hidden` |
| Motion | Framer Motion, 150–250 ms, subtle | Honour `prefers-reduced-motion` |
| Server state | TanStack Query | `staleTime` for the menu; polling for orders; optimistic mutations with rollback |
| Client state | Zustand with `persist` | Cart, prefs, saved address, recent orders. Hydrate safely (no SSR mismatch) |
| Forms | react-hook-form + Zod resolver | Validate on blur, keep data on error |
| i18n | `next-intl`, locales `en` and `ur`; `dir` set on `<html>` | Western digits in both until P1 says otherwise |
| API | Next.js Route Handlers + Zod | Typed client, idempotency keys, one error contract (§7.3) |
| Data and auth | **Mock-first** (§6.3). Staff auth = PIN → signed httpOnly cookie | NextAuth/Clerk are overkill: no customer accounts in MVP |
| Charts and tables | Recharts (shadcn charts), TanStack Table | Staff "Today" only; always give a table alternative |
| Tests | Vitest, Playwright + `@axe-core/playwright`, Lighthouse CI | §18 |
| CI/CD | GitHub Actions, Vercel preview and production | |
| Time zone | `Asia/Karachi`, 12-hour display | Use `Intl`, never hand-rolled offsets |

Use the latest stable versions when scaffolding and record exact versions in `PROGRESS.md`. If a listed library is unmaintained by then, pick the maintained equivalent and write an ADR.

### 6.2 Template defaults → this project

| Template default | Decision here | Why |
|---|---|---|
| Sleek Dark *or* Light with toggle | Follow OS (`prefers-color-scheme`), fall back to **Light**. Toggle in the Accessibility sheet: System / Light / Dark / High contrast | Personas need legibility. Revisit after P5 data |
| Glassmorphism on sticky headers | Only if the surface is ≥ 90 % opaque and text stays ≥ 4.5:1 over any content. No text over photos without a scrim. Honour `prefers-reduced-transparency` where supported | The current landing card is a low-contrast counter-example |
| Collapsible sidebar, breadcrumbs, `Cmd+K`, profile menu | **Staff console only.** Customer app = top app bar + sticky bottom cart bar + bottom sheets; `Cmd/Ctrl+K` opens search on desktop as an enhancement | Customers are on phones, thumb-first |
| Recharts dashboard | Staff "Today" screen only | Customers do not need charts |
| Settings and team management, API keys, billing | Staff: hours, delivery fee/minimum/zones, prep-time defaults, staff PINs. Customer: language, text size, contrast, saved address | No billing or API keys in scope |
| AI integration / streaming | **Real-time order status** (polling 3–5 s, SSE optional) with simulated kitchen progress. **No LLM features** | Not in the proposal; adds risk without marks |
| NextAuth or Clerk | Staff PIN session. None for customers | Keep scope honest |
| Loading, empty, error states | Plus closed, sold-out, offline, price-changed, slow-network | Real-world ordering |
| "No `// TODO`" | Kept. Stubs are working mock implementations. The vendor seam is a documented adapter, not a TODO | |
| "Ask me before the next phase" | Generalised to the phase-gate protocol (§0.4) | |

### 6.3 Data layer and integration seam

```
OrderingProvider (interface)
 ├─ MockProvider  (default) — Route Handlers over a Repository
 │    ├─ MemoryRepository  dev, tests; seeded from data/menu.seed.ts
 │    └─ RedisRepository   optional (Upstash Redis) for cross-device demos and test days
 └─ VendorProvider (future, NOT implemented) — interface and field-mapping doc only, pending owner permission
```

- **Why:** the site runs on a third-party platform and we may never get integration rights. The proposal promises real menu data with a mock order flow; this keeps that promise and leaves a clean seam. Write `docs/04-implementation/integration-readiness.md` describing what a real integration would need.
- **Serverless caveat:** in-memory state does not persist across serverless invocations. Anything cross-device (staff console on one device, customer phone on another, during tests or the demo) must use `RedisRepository`. Say so in the README.
- **Latency and chaos:** `MOCK_LATENCY_MS="250-800"` (random in range). `MOCK_FAILURE_RATE` 0–1. Header `x-chaos: fail | slow | offline` (non-production or test mode only) triggers error states on demand. Both are off in unit tests.
- **Prices:** the server recomputes every price from the menu. Never trust the client. One pure function in `lib/pricing.ts` is shared by client and server.
- **Demo banner:** `NEXT_PUBLIC_DEMO_MODE=true` shows a slim, accessible banner: "Prototype for a university project — orders are not sent to the restaurant." It is **required** in every real-customer session (honest expectations). Remove it only if the owner agrees to go live.
- **Vendor boundary:** never call the vendor's private endpoints, never scrape at scale and never hotlink their image URLs (Appendix A).

### 6.4 Folder structure

```
bunncrust-order/
├─ AGENTS.md · PROGRESS.md · README.md · .env.example
├─ docs/
│  ├─ assumptions.md · ai-usage-log.md · hci-traceability.md · decisions/ADR-0001-*.md
│  ├─ 01-requirements/   baseline-audit · interview-guide · observation-sheet · task-analysis · synthesis · requirements · personas · scenarios
│  ├─ 02-lowfi/          screen-inventory · flows · wireframes/ · feedback-log
│  ├─ 03-hifi/           design-tokens · screens · prototype-link · feedback-summary · changes-made · heuristic-eval-prototype
│  ├─ 04-implementation/ architecture · a11y-report · fitts-table · perf-report · integration-readiness
│  ├─ 05-testing/        test-plan · task-cards · sus-en-ur · results/ · findings · heuristic-eval-final
│  └─ 06-final/          report-outline · slides-outline · demo-script · qna-prep
├─ evidence/             INDEX ONLY in git: manifest.csv (id, type, date, participant code, file name, folder location)
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ (customer)/  page.tsx (menu) · checkout/ · order/[id]/ · orders/ · info/
│  │  │  ├─ staff/       login/ · orders/ · menu/ · today/ · settings/
│  │  │  └─ test/        facilitator mode (unlinked, PIN-gated)
│  │  └─ api/            menu · store · orders · orders/[id] · orders/[id]/cancel · staff/** · test/**
│  ├─ components/        ui/ · layout/ · menu/ · item/ · cart/ · checkout/ · tracker/ · a11y/ · staff/ · feedback/ · test/
│  ├─ lib/               api/ · server/ (repo, latency, chaos, errors, idempotency, session) · i18n/ · format/ (money, time, phone) · pricing.ts · order-state.ts · a11y/ · analytics/ (test mode only)
│  ├─ hooks/             use-cart · use-order · use-prefs · use-online · use-announce · use-hydrated
│  ├─ stores/            cart.ts · prefs.ts
│  ├─ types/             menu.ts · order.ts · store.ts · api.ts · test-session.ts   (Zod schemas + inferred types)
│  ├─ data/              menu.seed.ts · store.seed.ts · messages/en.json · messages/ur.json
│  └─ styles/            globals.css · tokens.css
├─ tests/                unit/ · e2e/ · a11y/ · fixtures/
└─ scripts/              validate-menu · check-i18n · check-contrast · check-targets · sus-score · export-test-sessions
```

`evidence/` holds an index only. Signed consent forms, faces, voices and recordings stay in the team's shared folder, never in git (§20).

### 6.5 Environment (`.env.example`)

```
NEXT_PUBLIC_DEMO_MODE=true
NEXT_PUBLIC_RESTAURANT_NAME="Bun N Crust"
NEXT_PUBLIC_RESTAURANT_PHONE=          # from the owner; never commit a real number to a public repo
NEXT_PUBLIC_DEFAULT_LOCALE=en
MOCK_LATENCY_MS=250-800
MOCK_FAILURE_RATE=0
REPOSITORY=memory                      # memory | redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
STAFF_SESSION_SECRET=                  # random, 32+ bytes
STAFF_PINS=                            # demo staff, e.g. "manager:****,counter:****"
TEST_MODE_PIN=                         # unlocks /test (facilitator mode)
```

## 7. Domain model and API

### 7.1 Schemas (`src/types/*`; infer all TypeScript types from Zod)

```ts
// menu.ts
import { z } from "zod";

export const Rupees = z.number().int().nonnegative();                  // whole PKR, never floats
export const L10n = z.object({ en: z.string().min(1), ur: z.string().min(1).optional() }); // ur falls back to en; check-i18n flags gaps

export const OptionChoice = z.object({
  id: z.string(), label: L10n, priceDelta: Rupees,
  isDefault: z.boolean().default(false), available: z.boolean().default(true),
});
export const OptionGroup = z.object({
  id: z.string(), label: L10n, kind: z.enum(["single", "multiple"]),
  required: z.boolean(), min: z.number().int().min(0).default(0), max: z.number().int().min(1).optional(),
  choices: z.array(OptionChoice).min(1),
});
export const MenuItem = z.object({
  id: z.string(), categoryId: z.string(), name: L10n,
  description: L10n.optional(),                                        // must differ from name (validate-menu)
  basePrice: Rupees,                                                   // price with default choices selected
  image: z.object({ src: z.string(), alt: L10n, width: z.number(), height: z.number() }).optional(),
  tags: z.array(z.enum(["popular", "new", "spicy", "veg"])).default([]),
  optionGroups: z.array(OptionGroup).default([]),
  available: z.boolean().default(true),                                // staff sold-out toggle
  sortOrder: z.number().int(),
  source: z.object({ note: z.string(), verifiedOn: z.string() }),      // provenance of every name and price
});
export const Category = z.object({
  id: z.string(), name: L10n, blurb: L10n.optional(), sortOrder: z.number().int(),
  parentId: z.string().optional(),                                     // enables Pizza ▸ style tiers
});
```

```ts
// order.ts
export const FulfilmentMode = z.enum(["takeaway", "delivery"]);
export const OrderStatus = z.enum(["received", "confirmed", "preparing", "ready", "out_for_delivery", "completed", "cancelled"]);

export const CartLine = z.object({
  lineId: z.string(),                                   // same item + different options = different line
  itemId: z.string(),
  quantity: z.number().int().min(1).max(20),
  selected: z.record(z.string(), z.array(z.string())),  // optionGroupId -> choiceIds
  note: z.string().max(140).optional(),
  forWhom: z.string().max(30).optional(),               // F9 tag
  unitPriceSeen: Rupees,                                // detects "price changed" at reorder/submit
});

export const PkMobile = z.string()
  .transform((s) => s.replace(/[\s-]/g, ""))
  .refine((s) => /^(?:\+92|0092|92|0)?3\d{9}$/.test(s), "invalid_pk_mobile")
  .transform((s) => "+92" + s.replace(/^(?:\+92|0092|92|0)/, ""));

export const CreateOrderInput = z.object({
  mode: FulfilmentMode,
  lines: z.array(CartLine).min(1),
  contact: z.object({ name: z.string().trim().min(2).max(60), phone: PkMobile }),
  address: z.object({ sector: z.string(), line1: z.string().min(5).max(160), landmark: z.string().max(80).optional() }).optional(),
  paymentMethod: z.literal("cash"),                     // cash on delivery / at counter; no real payments
  locale: z.enum(["en", "ur"]),
}).refine((v) => v.mode === "takeaway" || !!v.address, { path: ["address"], message: "address_required_for_delivery" });
```

`Order` = `CreateOrderInput` plus: `id` (unguessable, 12+ chars), `code` (short human code such as `BC-4821`), `status`, `statusHistory[{status, at, by}]`, `pricing{subtotal, deliveryFee, total}`, `etaMinutes{min,max}`, `createdAt`, `cancelReason?`. Also define `Store` (hours, open flag, delivery zones and fees, minimum order, default ETAs), `StaffUser` and `TestSession`.

### 7.2 Status machine (single source of truth in `lib/order-state.ts`)

```
received → confirmed → preparing → ready ─┬─ takeaway ──────────────► completed
                                          └─ delivery ► out_for_delivery ► completed
cancelled is reachable from received/confirmed/preparing
```

- **Customer** may cancel only while `received` or `confirmed`. After that the UI shows a one-tap **Call restaurant** instead.
- **Staff** may cancel any non-terminal order **with a reason**.
- The server rejects illegal transitions. The UI reads the same table to show only valid actions.

### 7.3 Endpoints and error contract

| Endpoint | Purpose | Notes |
|---|---|---|
| `GET /api/menu` | Categories, items, option groups | ETag and stale-while-revalidate; includes `available` |
| `GET /api/store` | Open/closed, hours, ETA ranges, zones, fees, minimum | Drives the "Open now" badge and checkout constraints |
| `POST /api/orders` | Create order | `Idempotency-Key` required (UUID per attempt-set; result cached 24 h); server recomputes prices; 201 + Order |
| `GET /api/orders/:id` | Read and poll | Response hides phone and address for shared links |
| `POST /api/orders/:id/cancel` | Customer cancel | Only while `received` or `confirmed` |
| `POST /api/staff/login` | PIN → session | Rate-limited |
| `GET /api/staff/orders` | List | `status`, `q`, `sort`, `page`, `pageSize` |
| `PATCH /api/staff/orders/:id/status` | Advance or cancel (with reason) | Validated against the status table; optional ETA change |
| `PATCH /api/staff/menu/:itemId` | Availability (and optional price) | Writes an audit entry |
| `GET /api/staff/metrics?range=today` | KPIs for dashboard (`today` or `7d`) | Derived from orders |
| `GET/PUT /api/staff/settings` | Hours, fees, zones, prep defaults | |
| `POST /api/test/events`, `GET /api/test/export` | Facilitator-mode logging and export | PIN-gated; participant codes only |

**Errors:** `{ "error": { "code", "message", "details?" } }` with `code` ∈ `ITEM_SOLD_OUT | PRICE_CHANGED | STORE_CLOSED | OUT_OF_ZONE | BELOW_MINIMUM | VALIDATION | RATE_LIMITED | NOT_FOUND | UNAUTHORIZED | CONFLICT | INTERNAL`. `message` is an i18n key. The UI maps each code to a specific recovery (HCI #9): `ITEM_SOLD_OUT` shows which item and offers "Remove it" or "Choose similar"; `PRICE_CHANGED` shows a before/after diff and asks for explicit confirmation; `OUT_OF_ZONE` points back to the address field or Takeaway.


## 8. UI/UX and design system

### 8.1 Colour tokens (contrast **measured** on 14 Dec 2026)

Starting palette: warm off-white, deep burgundy and amber, echoing the logo and the site's maroon/gold. Sample exact brand colours from the logo, then re-run `scripts/check-contrast.ts`. **Any token change must keep every pair below at or above its threshold.**

| Token | Light | Dark | High contrast |
|---|---|---|---|
| `bg` | `#FBF9F6` | `#140C0B` | `#000000` |
| `surface` | `#FFFFFF` | `#1E1311` | `#000000` |
| `surface-2` | `#F3EEE8` | `#2A1B18` | `#000000` |
| `text` | `#1F1411` · 17.1:1 | `#F7EFEA` · 17.0:1 | `#FFFFFF` · 21:1 |
| `text-muted` | `#5E4F4A` · 7.4:1 (6.8:1 on `surface-2`) | `#C9B8B0` · 10.1:1 | `#FFFFFF` |
| `primary` | `#5B1217`, `on-primary #FFFFFF` · 13.6:1 | `#F2A93B`, `on-primary #1A0F0C` · 9.4:1 | `#FFD60A`, `on-primary #000000` · 14.9:1 |
| `accent-text` | `#9A4A06` · 6.0:1 | use `primary` | `#FFD60A` |
| `accent-fill` | `#F2A93B` with `#1F1411` text · 9.0:1 | same | same |
| `border-strong` (inputs, buttons; ≥ 3:1) | `#857469` · 4.3:1 | `#8F7C72` · 4.9:1 | `#FFFFFF` · 21:1 |
| `border-subtle` (decorative only) | `#E6DDD3` | `#3A2823` | `#FFFFFF` |
| `focus` ring | `#1D4ED8` · 6.4:1 | `#93C5FD` · 10.7:1 | `#00E5FF` · 13.7:1 |
| `success` text on tint | `#166534` on `#F0FDF4` · 6.8:1 | `#86EFAC` · 13.8:1 | `#7CFFB2` |
| `warning` text on tint | `#8A3B0B` on `#FFF7ED` · 7.3:1 | `#FCD34D` · 13.4:1 | `#FFD60A` |
| `danger` text on tint | `#B42318` on `#FEF3F2` · 6.1:1 | `#FCA5A5` · 10.2:1 | `#FF8A80` |
| `info` text on tint | `#1D4ED8` on `#EFF6FF` · 6.2:1 | `#93C5FD` · 10.7:1 | `#7DD3FC` |

Implementation rules
- Define tokens as CSS variables on `:root`. Override under `[data-theme="dark"]` and `[data-theme="hc"]`. Map `prefers-color-scheme` to the default. Set `color-scheme` so native controls match. Support `@media (forced-colors: active)`.
- Focus: `outline: 3px solid var(--focus); outline-offset: 2px;` plus a 2 px `bg`-coloured box-shadow so it stays visible on any background. Focus must never be hidden behind the sticky cart bar or header (WCAG 2.4.11), so use `scroll-padding` and `scroll-margin`.
- The brand gradient on the current "Add" button is for decoration only. Text on any gradient needs ≥ 4.5:1 at its **lowest-contrast point**. Prefer solid fills for actions.

### 8.2 Typography

- **Latin:** Inter (variable) via `next/font`, `display: swap`, system-ui fallback.
- **Urdu:** candidates are **Noto Nastaliq Urdu** (culturally expected, needs line-height ≥ 1.9 and a size step up) and **Noto Naskh Arabic** (tidier at small sizes). Choose in P2 with Urdu-reading participants, record the decision in an ADR, and load the font **only for `ur`** (it is large; use `unicode-range` and self-host).
- **Scale (rem):** body 1 (16 px, minimum for body) · secondary 0.875 (14 px, **absolute floor**) · item name 1.0625/600 · price 1.125/700 with `tabular-nums` · h1 1.5 · h2 1.25 · button label 1/600. Line-height 1.5 (Latin).
- **Text-size control:** 100 / 115 / 130 / 150 % by scaling the root font size. Layouts must survive 200 % browser zoom **combined with** the 150 % step, and reflow at 320 CSS px (WCAG 1.4.10) without clipping.
- Sentence case, not long ALL-CAPS labels (the current landing label is tiny uppercase).
- Item names in the Urdu UI: show the Urdu transliteration as primary and the English name smaller beneath it. Never machine-translate dish names. Validate with Urdu-reading users in P2–P3. Wrap embedded English in `<bdi>` or `dir="auto"`.
- Money: `Rs 1,350` via one `formatPrice()` using `Intl.NumberFormat`; test the output in both locales.

### 8.3 Space, shape, elevation, motion

- 4 px grid. Page gutters 16 px. Card padding 12–16 px. Stack gaps 8/12/16/24.
- **Targets:** see §0.2 rule 4. Quantity stepper buttons 48 × 48 with 8 px gap. Destructive controls sit ≥ 16 px away from the primary action and are visually secondary.
- Radius: controls 12, cards 16, sheets 24 (top corners). 1 px borders; shadows minimal. Sticky surfaces get a solid fill and a 1 px edge.
- Motion: 150–250 ms, ease-out. Sheet slide, cart-bar rise, tracker progress, a brief check-mark on add. Under `prefers-reduced-motion`: no parallax, no shimmer, no slide. Nothing auto-plays or auto-advances.
- Imagery: real product photos from the owner (with written permission), `next/image` with explicit width/height, blur placeholder, meaningful `alt`. If there is no photo, show a category icon placeholder, never a blank box. Put a scrim under any text that sits on a photo.

### 8.4 Component inventory (build once, reuse everywhere)

Button · IconButton (always with a visible label or `aria-label`) · Chip/CategoryLink · Badge (status with icon) · Card · MenuItemCard · Sheet/Drawer · Dialog · Stepper (quantity) · RadioGroup and Checkbox with large hit areas · Input, PhoneInput, Select (sector) · Toast with Undo · Banner (closed, offline, demo) · Skeleton variants · EmptyState · ErrorState · StatusTracker · PriceSummary · LanguageSwitch · TextSizeControl · ThemeToggle · Command palette (staff) · DataTable (staff) · MetricCard with trend indicator and table alternative · Sidebar and Breadcrumbs (staff).

### 8.5 Pattern rules

1. **Bottom sheets** (item, cart, search, accessibility, mode switch): Radix/`vaul` Dialog, focus trap, `Esc` closes, visible Close ≥ 48 px, `aria-modal`, return focus to the trigger, max-height `90dvh`, sticky footer CTA, safe-area insets.
2. **Sticky cart bar:** fixed to the bottom, full width, ≥ 56 px, shows count, total and "View cart". Hidden when the cart is empty. Pages get matching bottom padding. Must not cover inputs when the on-screen keyboard opens (use `dvh` and `visualViewport`).
3. **Category rail:** `<nav aria-label="Categories">` containing a list of anchor links (`href="#cat-…"`) with `aria-current="true"` on the active one. No custom ARIA widget needed. Sticky under the header, scroll-snap, edge fade, chevron buttons ≥ 44 px, and an **"All categories"** button opening a grid sheet so no category is reachable only by horizontal swipe.
4. **Menu item card:** the whole card is tappable (stretched-link pattern, **no nested interactive elements**) and has a separate 48 × 48 "+" quick-add for items without required options. Sold-out items stay visible, greyed, with a "Sold out" badge. "Popular" = icon + text.
5. **Quantity stepper:** at quantity 1 the "−" becomes "Remove" (icon + label) and triggers Undo.
6. **Toasts:** above the cart bar, `role="status"`, ≥ 8 s when they carry Undo, pause on hover and focus, never the only place an error appears.
7. **Forms:** visible labels above fields, input text ≥ 16 px, `inputmode` and `autocomplete` set, inline errors with icon + text, first invalid field focused on submit, nothing cleared on error.
8. **Staff console:** collapsible sidebar (icons + labels), top header with breadcrumbs, `Cmd/Ctrl+K`, profile menu, tablet-friendly targets (≥ 48 px) because counters use tablets.

## 9. Core features and user flows

Each feature is **done** only when it meets §11's definition of done. IDs are used in commits, tests and the traceability table.

### F1 Menu-first entry
Opens directly on the menu. Header: logo, **Open/Closed + ETA**, mode chip ("Choose at checkout" or the chosen mode), language, accessibility, search. No modal gate.
- **HCI:** visibility; fewer commitments before value.
- **AC:** menu items visible with LCP ≤ 2.5 s on a mid-range phone over 4G · no blocking dialog on first visit · a first-time user can add an item in ≤ 2 taps (scrolling excluded) · checkout requires an explicit mode choice (no silent default) · closed state shows opening time, allows browsing and disables ordering with an explanation.

### F2 Categories, photos, search, "Popular"
Category rail (§8.5, rule 3). Pizza styles presented with plain-language one-liners and "from Rs X" (for example "Stuffed crust: cheese, kabab or chicken baked into the edge" **only if the owner confirms the wording**). Prototype two IA options in P2 (flat chips vs Pizza ▸ style) and let customers choose. Search is client-side and fuzzy (Fuse/MiniSearch) over English and Urdu names plus synonyms (kabab/kebab, boti/tikka, behari/bihari, stuff/stuffed crust). Instant results, highlighted matches, recent searches stored locally. "Popular" is a badge and a top row, driven by `tags`.
- **HCI:** recognition over recall; Hick's Law (chunking, progressive disclosure).
- **AC:** every item shows name, a **non-duplicate** description (or none), price and photo or placeholder · "kebab" finds "Kabab" items · no-results state suggests Popular items and offers "Clear search" · every category reachable by keyboard and screen reader.

### F3 Sticky cart bar and bottom main actions
- **HCI:** Fitts's Law (large, edge-anchored, thumb zone), feedback.
- **AC:** bar ≥ 56 px, full width, bottom-anchored · the main CTA on every step is bottom-anchored and ≥ 56 px · content never hidden behind the bar · updates announced politely via a live region · safe-area insets respected · `scripts/check-targets.ts` passes.

### F4 Live price total and simple customisation
Item sheet with option groups (size, crust, extras), defaults pre-selected, quantity stepper, optional note (≤ 140 chars) and a footer CTA "Add to cart · Rs 1,650" that updates instantly, with an expandable price breakdown.
- **HCI:** feedback, constraints, mapping (controls sit next to the value they change), error prevention.
- **AC:** client recalculation < 100 ms · client and server totals agree for every seeded item (unit test) · an unmet required group disables the CTA **and** shows the reason beside it ("Choose a size") · maximum selections enforced by disabling the remaining choices with an explanation.

### F5 Review before placing, with edit and undo
One review screen, not a wizard: **Items** (edit quantity or options, remove with Undo, optional "for whom") · **Mode** (Delivery/Takeaway with consequences visible: fee, ETA, pickup) · **Contact** (name, phone) · **Address** (delivery only: saved-address chips or a form with a sector select) · **Payment** (cash on delivery or at the counter) · **Notes** · **Price summary** · bottom CTA "Place order" (≥ 56 px, disabled until valid, with inline reasons). Afterwards: confirmation with order code, ETA, summary, **Cancel order** (until `preparing`), **Track order**, **Call restaurant**.
- **HCI:** user control and freedom; error prevention; WCAG 3.3.4 (an order is a financial transaction, so it must be reversible, checked or confirmed; we do all three); WCAG 3.3.7 (no redundant entry).
- **AC:** every edit reversible · removal shows Undo ≥ 8 s · double-tap or retry never creates a duplicate order (idempotency key) · changed prices show a before/after diff and need explicit confirmation · network failure keeps the cart and offers Retry plus Call · errors are specific and non-blaming.

### F6 Reorder and saved address (local-first)
Stores the last 5 orders and saved address(es) on the device (Zustand persist; move to IndexedDB if it grows). A "Your usual" card sits at the top of the menu for returning users. **Reorder** loads the lines into the cart and opens Review. **It never auto-places.** Unavailable items and changed prices are flagged with a clear diff. "Forget my data" lives in settings with a short privacy note.
- **HCI:** efficiency of use (accelerators), recognition.
- **AC:** returning user places the same order in ≤ 6 taps from the menu (target; measure) · flags work · data deletion works and is verified by an e2e test.

### F7 Order status tracker with ETA
Statuses per §7.2 with plain labels (EN/UR). ETA shown as a range plus "last updated hh:mm". Poll every 3–5 s while non-terminal (pause when the tab is hidden). The order id persists so the tracker survives reloads. `/order/:id` is shareable (hides personal details).
- **HCI:** visibility of system status; never colour alone; mapping (step order matches time).
- **AC:** each step = icon + text + position · current step has `aria-current="step"` and changes are announced politely · polling failure shows a "stale" indicator and Retry · cancel appears only when allowed · terminal states handled.

### F8 Accessibility and language options
A bottom sheet reachable from the header on every screen (≤ 2 taps): **Language** (English / اردو), **Text size** (4 steps, live preview), **Theme** (System / Light / Dark / High contrast), **Reduce motion** (follows OS, overridable). Persisted, applied instantly, the cart survives language switches.
- **HCI:** universal design (flexibility in use, perceptible information), accessibility.
- **AC:** pinch-zoom works · 200 % zoom + 150 % text step shows no clipped or overlapping content and reflows at 320 px (Playwright) · screen-reader names verified · Urdu fully RTL with directional icons mirrored · high-contrast ≥ 7:1 verified by script.

### F9 "For whom" tags (Should)
Optional per-line tag (free text or recent-name chips). Review groups lines by person with subtotals and offers "Copy summary" as plain text for sharing. Hidden until used (progressive disclosure), so it adds nothing to the single-person flow.
- **AC:** Imran's scenario (T9) passes · zero extra taps for users who ignore it.

### F10 Staff console (secondary users)
- **A1** PIN login. **A2** Live orders: board (New / Preparing / Ready) and a list (TanStack Table with search, filter, sort, pagination). Large targets, new-order alert that is **visual with optional sound**, one-tap status advance (optimistic, rolls back on error), cancel with reason, ETA ±5/±10 min. **A3** Order detail drawer with a print-friendly ticket. **A4** Menu availability toggles with immediate effect on the customer app. **A5** Today dashboard: orders, revenue, average prep time, orders by hour, status breakdown, trend vs yesterday (Recharts, with a table alternative). **A6** Settings: hours, delivery fee, minimum, zones, default ETAs, staff PINs. `Cmd/Ctrl+K`: jump to an order by code, toggle item availability, navigate.
- **AC:** an order advances in ≤ 2 taps from the board · the customer tracker reflects it within one polling interval · every staff screen has loading/empty/error states · fully keyboard-operable · usable on a 10" tablet and desktop · below 768 px the sidebar becomes a drawer and tables collapse into cards · labels available in English and Urdu.

### F11 Facilitator mode (enabler for P5)
`/test` (unlinked, PIN-gated). Participant code (`P01`…), task cards in EN/UR, start/stop timer, counters for taps and errors (auto-detected: validation errors, back-navigation, undo; plus manual tags), per-task outcome (success / assisted / fail), SEQ (1–7), notes, SUS form (EN/UR), CSV/JSON export, and a **Reset demo data** button for use between sessions. The participant's phone opens the app with `?session=P01`; events post to `/api/test/events`; the facilitator watches the live tally on a second device. No personal data is logged, only participant codes. Disclose the logging in the consent form.
- **AC:** a full session is captured and exported in one click · the participant sees no facilitator UI beyond the demo banner.

### Mapping from the original template's four features

| Template feature | Here |
|---|---|
| 1 Dashboard overview | Staff **Today** dashboard (A5) and **Live orders** (A2) |
| 2 Core workflow and data table | Customer ordering flow F1–F6 and the staff orders table (A2/A3) and menu table (A4) |
| 3 AI integration / real-time processing | **Real-time order status** F7 with simulated kitchen progress. No LLM |
| 4 Settings and team management | Staff settings and PINs (A6); customer language, text size, contrast, saved address (F6/F8) |

## 10. Screens and UI-states matrix

| Screen | Loading | Empty | Error | Special states |
|---|---|---|---|---|
| Menu (customer) | Skeleton chips + cards matching final layout (no layout shift) | Search: "No match for '…'" + Popular suggestions + Clear search · Menu unavailable: message + Call restaurant | Inline banner + Retry, last cached menu shown | Closed · sold-out items · offline · demo banner |
| Item sheet | Skeleton options | n/a | Inline error + Retry | Required group unmet · max reached · sold-out choice |
| Cart / Review | Skeleton summary | Icon + "Your cart is empty" + **Browse menu** (+ Reorder if history) | Specific per error code, cart retained | Price changed · item unavailable · out of zone · below minimum |
| Checkout submit | Button pending state, form disabled | n/a | Retry (idempotent) + Call restaurant | Offline: queue message, nothing lost |
| Confirmation | Skeleton | n/a | Fallback to code + Call | Cancelled |
| Tracker | Skeleton stepper | "We couldn't find this order" + enter code | "Last updated …" + Retry | Terminal states · stale |
| Orders (history) | Skeleton list | "No past orders yet" + Browse menu | Retry | n/a |
| Accessibility sheet | n/a | n/a | Persist failure toast | n/a |
| Staff board | Skeleton columns | Per column: "No new orders" + sound toggle | Retry + stale indicator | New-order alert · offline |
| Staff table | Skeleton rows | "No orders match" + Clear filters | Retry | n/a |
| Today dashboard | Skeleton cards/chart | "No orders yet today" | Retry | Table alternative |
| Settings | Skeleton form | n/a | Inline errors, nothing lost | Unsaved-changes guard |
| Facilitator mode | n/a | "No sessions yet" | Retry export | Session active |

**State design rules.** Skeletons mirror the real layout (never a bare "Loading…" text). Empty states have an icon, one plain sentence and a primary action. Error states say what happened in plain language, what to do next, offer Retry and an alternative path (call), and never lose the user's data or blame them. Use toasts for transient confirmations and banners for persistent conditions.

## 11. Code quality and execution rules

- Clean, strictly typed TypeScript. No `any`, no unchecked casts, no non-null `!` without a comment. Types are inferred from Zod.
- Small reusable components under `components/` with a single responsibility. No file over ~250 lines without a reason. Hooks in `hooks/`, pure logic in `lib/`, schemas in `types/`.
- **No hard-coded user-facing strings.** All copy goes through `next-intl`. `scripts/check-i18n.ts` fails CI when a key is missing in either locale.
- **No physical CSS properties** (`left/right`, `ml/mr`) for layout. Use logical ones. Mirror directional icons in RTL.
- Every list, form and async view implements the §10 states. Add error boundaries at route and component level.
- Accessibility is part of "done": labels, roles, focus order, live regions, contrast, target size.
- Mobile-first CSS. Verify at 320, 360, 390, 768, 1024 and 1280 px.
- Conventional Commits with traceability tags, for example `feat(cart): sticky cart bar [F3, Fitts, FR-03]`. Short-lived branches named `feat/F4-live-total`. One PR per slice with the pre-gate checklist (Appendix E) in the description.
- **Definition of done for a feature:** implemented · all states · accessible (keyboard + labels + contrast) · English and Urdu · unit/e2e/a11y tests · traceability row added · screenshot evidence saved · docs updated.
- **Execution order inside P4** (restated from the template): (1) folder structure and schemas; (2) core layout and UI components; (3) interactive pages and API routes; (4) polish and QA. Stop at each build gate (§18).


---

# PART III — HCI REQUIREMENTS (what the graders look for)

## 12. Principles, implementation and evidence

For every principle the report needs three things: **where we applied it**, **why**, and **evidence it worked**. Keep the evidence column real (§0.2 rule 1).

### 12.1 Design principles required by the course

| Principle | Where we apply it | Evidence to capture |
|---|---|---|
| **Visibility** | Menu before any choice · Open/Closed and ETA in the header · sticky cart bar with count and total · current mode chip · status tracker with last-updated time | Before/after screenshots against the current site · P2/P3 feedback quotes · T1 and T7 results |
| **Feedback** | Pressed and pending states · add-to-cart check mark plus a live-region message ("Added Cheese Crust Pizza. Cart Rs 1,350.") · skeletons · inline validation · optimistic staff actions with rollback | Screen-recorded clips · screen-reader transcripts · error counts per task |
| **Consistency** | One button hierarchy · one icon per action · same terms in English, Urdu and (once the owner confirms) Foodpanda tier names · same patterns in customer and staff apps · platform conventions (bottom sheets, back) | Token documentation · copy deck · heuristic #4 results |
| **Affordance** | Buttons look pressable (filled or outlined, never flat text for primary actions) · active chips show a check mark · stepper looks like − / + · cards look tappable | First-click observations · think-aloud quotes |
| **Constraints** | Sold-out items disabled with a reason · required option groups block Add with an explanation · out-of-zone addresses blocked · quantity cap · phone validation · ordering disabled when closed | Unit and e2e tests · error counts per task |
| **Mapping** | Size choices ordered smallest→largest in reading direction (reversed in RTL) · text-size steps match visible size · status steps in time order · total sits next to the controls that change it · category chips follow scroll position | Test observations · annotated wireframes |
| **Error prevention** | Review screen · Undo instead of "Are you sure?" · price-change diff · idempotency keys · cancel until preparing · forgiving forms | Error logs from tests · e2e proof that duplicates are blocked |

### 12.2 Fitts's Law (mandatory)

- **Model:** `MT = a + b · log₂(D/W + 1)`; the index of difficulty is `ID = log₂(D/W + 1)` (Shannon form). Bigger targets (W) that are closer (D) are faster and more accurate.
- **Rules we apply:** primary CTAs are full-width, bottom-anchored, ≥ 56 px · quantity ± and quick-add are 48 px · frequent actions live in the bottom third (easiest one-handed reach), rare ones at the top · the cart bar is attached to the screen edge · related targets stay close (Add beside the price) · destructive controls sit ≥ 16 px from primary ones · small close icons get padded to ≥ 48 px · whole cards are tappable · no two critical targets adjacent.
- **Deliverable `docs/04-implementation/fitts-table.md`** with at least 7 targets (quick-add, cart bar, quantity stepper, Place order, Undo, accessibility/language button, Cancel order):

  | Step | Target | W × H (px) | D from previous touch point (px at 390 × 844) | ID | Why here | Existing-site ID | Device and date |
  |---|---|---|---|---|---|---|---|

  Fill **W** and **D** from measurements, not from the CSS you wrote: `scripts/check-targets.ts` (Playwright `boundingBox`) asserts every `[data-critical]` ≥ 48 × 48 and every interactive ≥ 44 × 44 with ≥ 8 px spacing, and writes a CSV. Baseline values come from the baseline audit (§2.4). State thumb-reach assumptions explicitly.
- Optional extra evidence: mis-taps and time-to-first-tap per target recorded in facilitator mode.

### 12.3 Other principles (the rubric allows "any other principles covered in class")

| Principle | Application |
|---|---|
| Hick's Law (`RT = a + b·log₂(n+1)`) | Chunk by category, Popular row, defaults pre-selected, progressive disclosure (options only in the item sheet, F9 hidden until used), pizza-style explainer |
| Jakob's Law | Bottom cart bar, bottom sheets, item-photo cards and "+" quick-add mirror what customers already know from Foodpanda-style apps |
| Miller's Law and chunking | Review screen split into 6 labelled groups; ≤ 5–7 top-level destinations |
| Gestalt proximity and similarity | Option groups visually grouped; price next to its control; same style for same type of action |
| Postel's Law | Liberal phone/address input (`03xx`, `+92 3xx`, spaces and dashes), strict normalisation behind the scenes |
| Recognition over recall | Photos, visible categories, recent searches, Reorder card |
| Aesthetic-usability effect | Polished visuals, **but** contrast, size and clarity are never traded for style |

Use whichever of these the course actually taught; drop the rest.

### 12.4 User-centred and universal design (choose and justify)

**Choice:** *universal design inside a user-centred process.* Our users range from about 20 to 60 with very different eyesight and tech comfort, so one flexible interface suits them better than separate "accessible" and "normal" versions. The user-centred process (P1–P5) supplies the evidence that it works for the personas.

| Universal-design principle | Application |
|---|---|
| Equitable use | One app for everyone; text size, language and contrast available to all, not hidden in a special mode |
| Flexibility in use | Left/right-handed (centred, full-width bottom actions) · English/Urdu · four text sizes · themes · touch, keyboard and screen reader |
| Simple and intuitive use | Menu first · plain language · familiar patterns |
| Perceptible information | Redundant cues (icon + text + colour) · measured contrast · polite live announcements |
| Tolerance for error | Review, Undo, constraints, forgiving forms, cancel window |
| Low physical effort | Big targets in the thumb zone · saved details, autofill, reorder to cut typing |
| Size and space for approach and use | 48 px targets, spacing, reflow under zoom, works on small and large screens |

## 13. Nielsen's 10 heuristics: design checks and evaluation protocol

| # | Heuristic | How the design satisfies it | What an evaluator checks |
|---|---|---|---|
| 1 | Visibility of system status | Open/Closed + ETA · cart bar · skeletons · pending buttons · tracker with last-updated · offline banner | Is the user told what is happening within about a second? |
| 2 | Match between system and the real world | Plain English/Urdu ("Takeaway", "Pay on delivery") · food-first imagery · `Rs` formatting · Pakistani phone and sector-style address | Any jargon or system terms? Do labels match what customers say? |
| 3 | User control and freedom | Undo · edit cart · working back button · cancel until preparing · no dead ends | Can the user leave or reverse every state? |
| 4 | Consistency and standards | Tokens · one button hierarchy · same terms across channels · platform patterns | Does the same thing look and behave the same everywhere? |
| 5 | Error prevention | Constraints · review step · price-change diff · idempotency · confirmation only when irreversible | Which errors are still possible? |
| 6 | Recognition rather than recall | Photos · visible categories · Popular row · recent searches · Reorder card · labelled options | Must the user remember anything between screens? |
| 7 | Flexibility and efficiency of use | Reorder · saved details · quick-add · search · `Cmd/Ctrl+K` in staff console | Accelerators for experts without burdening novices? |
| 8 | Aesthetic and minimalist design | Few actions per screen · progressive disclosure · no duplicated text (fixes the name-equals-description pattern) | Any irrelevant or competing information? |
| 9 | Help users recognise, diagnose and recover from errors | Error contract → specific message + action · inline validation | Are messages plain, precise and constructive? |
| 10 | Help and documentation | Point-of-need hints ("Choose a size") · pizza-style explainer · Info page · Call restaurant | Is help available where it is needed? |

**Protocol**
1. **Evaluators:** at least 2, ideally all 3 team members, working **independently**. The agent may do a first pass labelled "AI-assisted"; it supplements the humans' ratings and never replaces them.
2. **Scope:** the key flows (T1–T8 of §19) and every state (empty, error, closed, sold-out, offline), in English and Urdu, at 390 px and 1280 px.
3. **Method:** two passes per evaluator: free exploration, then a task walk-through against the heuristic list. Log each issue as `HE-xx`: screen/state, heuristic(s), description, screenshot, recommended fix.
4. **Rating:** each evaluator rates severity 0–4 independently, then compute the mean and discuss any gap ≥ 2.
5. **Reporting:** one summary row per heuristic (issues, maximum severity, example). **All 10 heuristics appear**, even with "no issue found", stating what was checked.
6. **Two rounds:** *prototype* (P3, before implementation) and *final system* (P5, after fixes). Add a before → after table: issues fixed, issues still open, new issues.

**Severity scale (Nielsen)** 0 not a problem · 1 cosmetic · 2 minor · 3 major, important to fix · 4 catastrophe, must fix before release. Judge it by **frequency**, **impact** and **persistence**.

## 14. Accessibility and localisation spec

### 14.1 Target

**WCAG 2.2 Level AA** on all flows, plus cheap AAA wins (2.5.5 target size 44 px, 1.4.6 enhanced contrast in the High-contrast theme). Claim conformance only after testing (§0.2 rule 10), and say what was and wasn't tested.

### 14.2 Checklist

| WCAG criterion | Requirement | How we meet it | How we verify |
|---|---|---|---|
| 1.4.4 Resize text, 1.4.10 Reflow | Zoom works; reflow at 320 px | No zoom lock, `rem` type, fluid layout | Playwright at 320 px and 200 % zoom; manual pinch-zoom on a phone |
| 1.4.3, 1.4.11 Contrast | 4.5:1 text, 3:1 UI | Tokens in §8.1 | `check-contrast.ts` on every theme |
| 1.4.1 Use of colour | Colour is never the only cue | Icon + text + colour everywhere | Chrome DevTools vision-deficiency emulation on the tracker, badges, errors |
| 1.4.12 Text spacing | No clipping when users override spacing | Flexible containers | Text-spacing bookmarklet pass |
| 2.1.1, 2.1.2, 2.4.3 | Full keyboard use, no traps, logical order | Native elements first, Radix for sheets | Keyboard-only run of T1–T8 |
| 2.4.7, 2.4.11 Focus | Visible and never hidden by sticky bars | Focus ring token, `scroll-padding` | Manual and Playwright screenshot |
| 2.5.8 (and 2.5.5) Target size | ≥ 24 px (we use 44–48) | Token sizes | `check-targets.ts` |
| 3.3.1–3.3.4, 3.3.7 | Identify, label and suggest fixes for errors; financial transactions reversible or checked; no redundant entry | Inline errors, review step, cancel window, saved details | e2e + manual |
| 4.1.2, 4.1.3 | Names, roles, values; status messages announced | Semantic HTML, live regions | axe + screen-reader runs |
| 1.3.5 | Input purpose | `autocomplete="name"`, `tel`, `street-address` | axe + manual |
| 3.1.1, 3.1.2 | Language of page and parts | `lang` and `dir` on `<html>` and on embedded English | Inspection |
| 2.2.1, 2.2.2, 2.3.3 | No hidden time limits, no auto-moving content, motion respects OS | Undo pauses on focus, `prefers-reduced-motion` | Manual |
| 1.1.1 | Text alternatives | Meaningful `alt` per item, decorative `alt=""` | axe + review |
| 3.3.8 | Accessible authentication (staff PIN) | Paste allowed, no memory-puzzle | Manual |

### 14.3 Screen-reader semantics

- Landmarks `header`, `nav`, `main`, `footer`. A skip link "Skip to menu". One `h1`; categories `h2`; item names `h3`.
- Add button name pattern: "Add Cheese Crust Pizza, Rs 1,350" (context in the name, not a bare "Add").
- Stepper is a labelled `role="group"` with a live value. Cart changes announced politely, e.g. "Cart: 2 items, Rs 2,700".
- Tracker: `aria-current="step"` on the current status and a polite announcement on change.
- Sheets: focus moves in, is trapped, returns to the trigger. Images: meaningful `alt`, decorative icons `aria-hidden`.
- Wrap embedded English in `lang="en"` (and `dir="ltr"`) inside Urdu text.

### 14.4 RTL and Urdu

- `<html lang="ur" dir="rtl">`. Logical properties only. **Mirror** chevrons, back arrows, progress direction and swipe affordances; **do not mirror** media icons, logos, numerals or the phone symbol.
- Western digits (0–9) for prices, phone numbers and times in both languages until P1 says otherwise.
- ICU plural rules per locale. Test with a **pseudo-locale** that expands strings by 30–40 % to catch overflow.
- Screenshot every key screen in `ur` at 390 px for the report.
- Every Urdu string must be reviewed by a native reader (team member or participant) before tests. Mark unreviewed strings `needs_review` in `messages/ur.json`.

### 14.5 Plain language and literacy

Roughly grade-6 reading level in English; short sentences; verbs on buttons ("Add to cart", "Place order"); one term per concept; icons always with text; examples inside inputs ("0300 1234567"); no idioms, no blame in errors.

### 14.6 Test matrix (log in `docs/04-implementation/a11y-report.md` with date and commit)

| Dimension | Cover at least |
|---|---|
| Devices | 2 Android phones (one low-end), 1 iPhone if available, a tablet, desktop |
| Browsers | Chrome Android, Safari iOS, Chrome/Edge/Firefox desktop |
| Assistive tech | TalkBack (Android), VoiceOver (iOS), NVDA (Windows) |
| Modes | 200 % zoom, OS large text, High-contrast theme, reduced motion, Urdu/RTL, keyboard only, colour-blindness emulation |
| Networks | 4G, throttled slow 3G, offline |


---

# PART IV — EXECUTION (A to Z)

## 15. Phase plan

**Course minimum clarification (2026-12-18):** `docs/source/HCI_Project_Proposal_Requirements.md` requires initial research with at least five real users using interviews, surveys or observation. This brief's separate ≥5 interviews and ≥10 observations are stricter team targets. Retain their recorded gaps or explicitly review a scope change; do not describe ten observations as an instructor requirement. Phase 5 separately requires testing the implemented system with at least five real customers.

| Phase | Weeks | Agent produces | Humans provide | Exit criteria |
|---|---|---|---|---|
| **P0 Setup** | 1 | Day-1 pack (recruitment message, consent, interview guide, observation sheet) · repo scaffold with CI · docs tree · ADR-0001 · traceability and evidence templates · baseline-audit analysis · non-UX groundwork (schemas, mock API, pricing, state machine, i18n scaffold, tokens) | Answers to §23 questions · owner's menu, photos and permissions · shared evidence folder · GitHub and Vercel projects · baseline screen recordings | Day-1 pack approved · CI green · baseline audit saved · open questions answered |
| **P1 Requirements** | 2–3 | Synthesis, `FR/NFR` requirements, personas v2, scenarios, as-is journey maps, HTA (§16) | ≥ 5 interviews, ≥ 10 observations, signed consent, photos, raw notes | §16.5 |
| **P2 Low-fi** | 4–5 | Screen inventory, flows, annotated wireframes, alternatives, feedback protocol and log (§17.1) | Feedback sessions with the manager and customers, with evidence | §17.1 |
| **P3 Hi-fi** | 6–8 | Tokens, state-complete screen specs, clickable prototype or Figma support, heuristic evaluation #1, feedback summary, changes-made (§17.2) | Figma ownership, hi-fi feedback sessions, design approval | §17.2 |
| **P4 Implementation** | 9–12 | The deployed app (§18) with build gates A–F | PR reviews, gate approvals, cross-device checks | §18 gate F |
| **P5 Usability testing** | 13–14 | Test plan, task cards, facilitator mode, SUS (EN/UR), analysis, fixes, heuristic evaluation #2, test report (§19) | ≥ 5 real-customer sessions with evidence | §19.11 |
| **P6 Final** | 15–16 | Report, slides, demo video, live-demo script, Q&A prep (§21) | Review, rehearsal, presentation | §21 final checklist |

**Rules of the road**
- **Process before product.** The user-facing UI is built in P4 from the *approved* hi-fi. P0 may include non-UX groundwork (schemas, mock API, pricing, state machine, i18n scaffold, tokens). Any earlier UI experiment goes in `spike/` branches and is labelled throwaway.
- **Critical path = real people.** Recruitment, consent and sessions are done by humans, so the agent front-loads the instruments (Day-1 pack) and never waits idle: while humans recruit, do the baseline audit and groundwork.
- **Parallel workstreams** (if you can run sub-agents): A research and docs · B design system and UI primitives · C domain and API · D quality (tests, scripts, CI, accessibility). Contracts between them are `src/types/` and `docs/hci-traceability.md`; sync at gates.
- **Single sources of truth:** `menu.seed.ts` feeds the UI, tests, search index and i18n checks · `lib/pricing.ts` is shared by client and server · `lib/order-state.ts` drives server rules and the UI · tokens feed Tailwind and the Figma variables. Regenerate evidence (contrast, targets, axe, Lighthouse) automatically in CI rather than by hand.
- **Document as you build.** A decision without a log row is a mark lost in the report.

## 16. Research kit (P1)

### 16.1 Sample and recruitment
- **≥ 5 interviews** (aim for 6–8 to absorb no-shows) and **≥ 10 observations** of how orders are taken (mix peak/off-peak and counter/phone/app orders). Coverage rules are in §3.
- Recruit through the manager (message template in EN/UR in the Day-1 pack) and a short screener (age band, tech confidence 1–5, language preference, accessibility needs, usual channel). Offer a backup plan if someone drops out.

### 16.2 Instruments the agent drafts (user-facing ones in English and Urdu)
- **Participant information sheet and consent form.** Purpose, what is recorded (notes, audio, photos, screen recording), voluntary and can stop any time, storage and retention, anonymisation in the report, contact details, signature and date, separate tick-boxes for audio, video and photos, and consent for facilitator-mode logging. A separate **client consent** for using the restaurant's name, logo, menu and photos.
- **Interview guide** (semi-structured, 20–30 min): warm-up → ordering habits (channels, frequency, devices, who orders, group size) → *last time you ordered* (critical-incident story) → frustrations and trust → Foodpanda vs website vs phone → menu confusion (pizza tiers) → language and reading comfort → accessibility needs (eyesight, glasses, colour vision, dexterity) → payment and delivery expectations → wrap-up. Open, neutral, non-leading questions with probes ("Why?", "Show me").
- **Observation sheet:** time, channel, items, time to take the order, clarifications asked, corrections, workarounds, peak/off-peak, pain points. **Separate "what happened" from "what we think it means".**
- **Hierarchical task analysis** of the current ordering process (customer and staff) across the website, Foodpanda and phone/in-store, marking error-prone steps.

### 16.3 Handling data
Participant codes only (`INT-03`, `OBS-07`, `P04`). No names in notes. File names `INT-03_YYYY-MM-DD_audio.m4a`. Update `evidence/manifest.csv` for every artefact (§20).

### 16.4 Synthesis (only after real data exists)
1. Break notes into atomic observations and tag them with IDs.
2. Affinity-cluster into themes. Count how many of N participants mention each (for example "4 of 6").
3. Draw as-is journey maps (customer and staff). Write "How might we…" statements.
4. **Requirements document** with `FR-xx` and `NFR-xx` (accessibility, performance, language): statement, rationale, **evidence IDs**, MoSCoW priority, acceptance criterion, linked feature `F#`.
5. **Personas v2**, evidence-tagged (§3). **Scenarios** (3–5 narratives: persona, context, goal, steps, success) that seed the test tasks (§19).
6. Revisit §4 scope with the team and log changes.

### 16.5 Definition of done
≥ 5 interviews and ≥ 10 observations logged with IDs and consent · requirements traceable to evidence · personas updated or explicitly confirmed · baseline audit complete · scenarios drafted · team has reviewed the synthesis. **Gate:** present the synthesis and design implications.

## 17. Prototype kit (P2–P3)

### 17.1 Low-fidelity (P2)
- **Screen inventory and flows** (Mermaid) for every key screen and flow: F1–F8, the staff board and facilitator mode. At least three key screens in Urdu RTL.
- **Wireframes:** greyscale, annotated with the principle or heuristic each decision tests, using **real menu content and real EN/UR copy** (no lorem ipsum). Provide SVG/PNG or Figma frames, plus printable A5 phone outlines for customers to sketch on.
- **Alternatives for at most three risky decisions:** category navigation (flat chips vs Pizza ▸ style) · item customisation (bottom sheet vs full page) · review layout (single page vs stepper). Also run a quick Urdu-font preference check (§8.2).
- **Feedback sessions** with the manager and customers (20–30 min, think-aloud on 3–4 tasks, first-click checks, preference questions). Evidence per session.
- **Feedback log** `FB-LF-xx`: participant code · screen · observation or quote · type (usability, content, preference) · severity · decision (accept, modify, reject, defer) · rationale · change ID.
- **Done when:** all key screens and flows covered · feedback from real customers logged with evidence · decisions recorded.

### 17.2 High-fidelity (P3)
- **Design tokens** documented (§8) and mirrored as Figma variables.
- **Screen specs with all states** (default, loading, empty, error, closed, sold-out, offline) in light theme, with a dark and High-contrast sample and Urdu RTL for key screens.
- **Prototype:** default is a **Figma clickable prototype** owned by the designer. If a Figma connector is available the agent builds frames from the tokens. Otherwise the agent supplies specs and the team builds. *If the instructor accepts a coded prototype*, ship a `/design/*` preview built from the real components with mock data, clearly labelled as the prototype (get this accepted in writing first).
- **Design-time accessibility checks:** contrast table, target-size table, text-size behaviour, reading and focus order, alt-text drafts.
- **Fitts table v1** and traceability rows. **Heuristic evaluation #1** on the prototype (§13).
- **Feedback sessions** on the hi-fi prototype → `FB-HF-xx` log, then a **changes-made table**: feedback ID → change → before/after screenshot.
- **Done when:** all flows clickable · hi-fi feedback evidenced · changes listed · HE #1 complete · team and manager approve the design (tag it "approved hi-fi" in the docs).

## 18. Implementation playbook (P4)

### 18.1 Build gates (stop at each: §0.4)

| Gate | Deliverable | Pass criteria |
|---|---|---|
| **A** | Folder structure, Zod schemas, validated menu seed, mock API contract, ADR-0001, CI | `tsc` clean · `validate-menu` passes · CI green · tree matches §6.4 |
| **B** | Core layout and UI components: tokens and three themes, i18n + RTL, text-size control, customer and staff shells, skeleton/empty/error primitives, sheet/toast/stepper, a dev-only `/dev/components` gallery | Gallery renders in en/ur × 3 themes · axe clean · contrast and target scripts pass |
| **C** | Customer flow F1–F8 as vertical slices | e2e T1–T8 pass in en and ur · states complete · a11y checks pass |
| **D** | Staff console F10 including `Cmd/Ctrl+K` | e2e T10 · customer tracker updates from staff actions · tablet layout checked |
| **E** | Facilitator mode F11, polish, performance pass, PWA/offline (Should) | One-click session export · Lighthouse budgets met |
| **F** | QA and deploy: full suite, cross-device pass, README, demo script, data reset | All checks green · deployed URL · demo rehearsed on real devices |

### 18.2 Slice order (walking skeleton first)
1. **Foundation:** tokens and themes, i18n + RTL, text scale, layout shells, state primitives. *Never postpone i18n, RTL or accessibility.*
2. Menu → quick-add → cart bar, end to end through the mock API.
3. Item sheet with live total.
4. Review with edit and Undo.
5. Place order (idempotent) → confirmation → cancel.
6. Tracker plus staff board (advance status).
7. Reorder, saved address, preferences.
8. Accessibility sheet polish, F9, search polish.
9. Staff extras: availability, Today, settings, `Cmd/Ctrl+K`.
10. Facilitator mode.
11. Performance, offline, final QA.

### 18.3 Testing strategy
- **Unit (Vitest):** pricing across every seeded item and option combination · order-state transitions · phone validator · formatters · i18n completeness · menu validation · idempotency.
- **Integration:** route handlers over the in-memory repository: success, validation errors, chaos modes.
- **E2E (Playwright), 390 × 844 and 1280 × 800, `en` and `ur`:** T1–T8 flows · offline and slow-3G · double-submit · sold-out race · price-changed · reorder · "Forget my data" · staff advance → customer tracker updates.
- **Accessibility:** axe on every route and state · keyboard traversal · text-size/zoom reflow · `check-targets` · `check-contrast` · manual screen-reader runs (§14.6).
- **Performance (Lighthouse CI, mobile):** LCP ≤ 2.5 s · INP ≤ 200 ms · CLS ≤ 0.1 · first-load JS for the menu route around 170 KB gzipped (a target; justify any exception). Treat Lighthouse as a smoke check: automated tools catch only part of the accessibility problems.
- **Visual evidence:** screenshots of key screens (en/ur × light/dark/High-contrast), saved for the report.
- **Manual:** real devices, including a low-end Android.

### 18.4 Performance and resilience
`next/image` with sizes and blur placeholders · skeletons that match layout · code-split charts (staff only) and the Urdu font (`ur` only) · menu cached with stale-while-revalidate · cart persisted locally so a dropped connection loses nothing · optional service worker caching the shell and menu · server components for the static shell · no blocking third-party scripts · no layout shift.

### 18.5 Security and privacy basics
Zod on every input · rate-limit order and login endpoints · `httpOnly`, `secure`, `sameSite` cookies · secrets only in env · no PII in logs · security headers and a basic CSP · privacy note plus "Forget my data" · purge test orders between sessions · **no third-party analytics**. Facilitator logs contain participant codes only.

### 18.6 Deployment and operations
Vercel with a preview per PR and `main` as the demo · `RedisRepository` for cross-device sessions · seed and reset scripts · a health check before every test session · rollback by git tag · README covering run, test, deploy, demo script and known limitations · `integration-readiness.md` as the hand-off note for the restaurant.

## 19. Usability-testing kit (P5)

### 19.1 Plan (`docs/05-testing/test-plan.md`)
Goals and hypotheses (for example "H1: first-time users add an item unaided") · method: moderated, task-based, think-aloud, on the participant's own phone where possible, at the restaurant off-peak · roles: facilitator (Bilal), note-taker (Aqib), observer/recorder (Alok); adjust as needed · environment, devices, materials, schedule · one **internal pilot** to debug the kit and facilitator mode.

### 19.2 Participants
**≥ 5 real customers** (recruit 8 to absorb no-shows; analyse every complete session). Cover the diversity in §3 and include some people who did **not** give design feedback earlier. Run a **separate mini-test with the manager or counter staff** for T10. Participant codes `P01…`. Consent before anything else.

### 19.3 Task cards

Numeric targets are **initial goals** to calibrate against the baseline. They are not results, and you never tune the test to hit them.

| ID | Fits | Scenario (read aloud, no UI words) | Success means | Initial goal |
|---|---|---|---|---|
| T1 | All, first time | "You're hungry and want a cheese stuffed-crust pizza. Find it and put one in your order." | Correct item, quantity 1 in cart | ≥ 80 % unaided, ≤ 45 s |
| T2 | Farzana, Hamza | "Make it large with extra cheese, and tell me the price before you commit." | Correct options and total stated | ≤ 90 s |
| T3 | Farzana | "You added a drink by mistake. Remove it, then change your mind and bring it back." | Removed, then restored via Undo | 100 % recover |
| T4 | Farzana, Hamza | "Order for pickup. Your name and phone are on this card. Place the order." | Takeaway order placed, pickup ETA read out | ≤ 120 s |
| T5 | Hamza, Imran | "Order for delivery to your saved address and tell me the total including delivery." | Delivery order placed, total stated | ≤ 120 s |
| T6 | Hamza | "Next week: order the same as last time." (seeded history) | Reorder → review → placed; price change noticed if seeded | ≤ 45 s, ≤ 6 taps |
| T7 | All | "You've ordered. How long until it's ready and what's happening now?" | Status and ETA found | ≤ 15 s |
| T8 | Farzana, Imran | "The text is small. Make it bigger and switch to Urdu." (or High contrast) | Setting changed in ≤ 2 taps | ≥ 80 % unaided |
| T9 | Imran (if F9 built) | "Order lunch for four colleagues: Ali wants X, Sara wants Y… see what each person owes." | Tags set, per-person subtotals read | Completed |
| T10 | Staff mini-test | "A new order arrived. Accept it, start preparing it, mark it ready." | ≤ 2 taps per step, no errors | No errors |

### 19.4 Session script (about 35–40 min)
1. Welcome and consent (3 min). 2. Pre-test questions (3). 3. One briefing line: *"This is a prototype for a university project, so no food will actually be ordered. We're testing the app, not you."* (1). 4. Tasks with think-aloud (20), with a **SEQ** (1–7 "how easy was that?") after each. 5. **SUS** (3). 6. Debrief interview (5). 7. Thank you (1).

**Facilitation rules:** neutral prompts only ("What are you thinking?", "What would you expect to happen?") · never lead or help silently · use graded hints and log any hint as **assisted** · stop a task after 3 minutes or when the participant gives up · note the participant's own words.

### 19.5 Baseline comparison (recommended)
Have the same participants attempt T1 and T4 on the **current site** too, with order counterbalanced (half start on each). If that is not feasible, use the team-run baseline from §2.4. Report both and label which is which.

### 19.6 Metrics and definitions
- **Task success:** success (unaided) · assisted (hint) · failure. Report % success and % unaided.
- **Time on task:** from the moment the participant starts, after reading the card, until they say "done" or reach the confirmation screen. Think-aloud inflates times, so say so and report medians and ranges.
- **Errors:** count and classify as slip or mistake, navigation error, recoverable or unrecoverable (from recordings plus facilitator-mode tags).
- **SEQ** per task (1–7) and **SUS** once (0–100). Add quotes, confusion and workarounds.

### 19.7 SUS scoring
Items 1, 3, 5, 7, 9: `score − 1`. Items 2, 4, 6, 8, 10: `5 − score`. Sum the ten contributions and multiply by 2.5. Report each participant plus mean and median. About 68 is the commonly cited average, but with 5–8 participants treat SUS as **indicative**, not conclusive. Provide `scripts/sus-score.ts`, an English form and an Urdu form translated and checked by a native reader (change "system" to "ordering app"). The ten items are in Appendix C.

### 19.8 Analysis and reporting
- Per-task table: success %, median time, errors, SEQ. No inferential statistics at this sample size; show individual data and ranges.
- **Findings log** `UF-xx`: task · finding · evidence (participant codes, timestamps) · heuristic violated · severity 0–4 · frequency (n of N) · recommended fix · status (fixed, verified, deferred).
- Prioritise by severity × frequency. **Fix every severity 3–4 issue and the cheap 2s before P6**, then **verify** each fix (retest with ≥ 2 participants, or an expert walk-through plus an e2e test) and report before → after.
- Be honest about sample size and limitations.

### 19.9 Evidence per session
Signed consent · photos (with permission) · recording · facilitator-mode export · notes. Stored per §20 and indexed in `evidence/manifest.csv`.

### 19.10 Heuristic evaluation #2
After the fixes, repeat §13 on the final system and add the before → after comparison against evaluation #1.

### 19.11 Definition of done
≥ 5 real-customer sessions complete with evidence · analysis and findings log done · severity 3–4 issues fixed and verified · SUS scored · heuristic evaluation #2 complete · test report drafted.


## 20. Evidence, ethics and privacy

### 20.1 Evidence storage
- **Team shared folder (outside git):** `01-Consent · 02-Interviews · 03-Observations · 04-LowFi-Feedback · 05-HiFi-Feedback · 06-Usability-Tests · 07-Photos · 08-Recordings · 09-Client-Permissions`.
- **Naming:** `<TYPE>-<NN>_<YYYY-MM-DD>_<what>.<ext>` with types `CONS`, `INT`, `OBS`, `FB-LF`, `FB-HF`, `UT`, `PHOTO`, `REC`.
- **`evidence/manifest.csv`** (in git): `id, type, date, participant_code, description, file_name, shared_folder_path, consent_ref, used_in_report`.
- **In git:** the manifest and anonymised summaries only. **Never in git:** signed consent forms, faces, voices, recordings, names, phone numbers.
- Retention: keep until grading ends, then delete as promised in the consent form (agree this with the instructor).

### 20.2 Ethics
- Participation is **voluntary**. Because the manager introduces customers, say clearly that declining or withdrawing has no effect on their relationship with the restaurant.
- Adults only (18+), unless a guardian consents and the instructor agrees.
- Read the consent form aloud in Urdu where reading is difficult, then ask for the signature.
- Collect the minimum: participant codes, no unnecessary personal data. Ask separate permission for photos and recordings, prefer non-identifying shots, and blur faces if a photo appears in the report.
- Small thank-you gestures only if the course and restaurant allow.

### 20.3 Honest reporting
Report what happened, including failures and unfixed issues. No cherry-picking. Label AI-assisted material. Mark placeholders as placeholders.

### 20.4 AI-use transparency
Check the course policy on AI tools. Keep `docs/ai-usage-log.md` (artefact, what the AI did, who reviewed it, date). The team must be able to explain and defend every artefact in the viva. AI output is **never** a source of user data. Disclose AI use in the report if the policy asks for it.

### 20.5 Client assets
Get the owner's written permission to use the restaurant's name, logo, menu and photos (client consent in §16.2). Self-host assets, never hotlink the vendor's. Do not imply an official partnership. Remove or replace assets if the owner asks.

### 20.6 Privacy by design in the app
Local-first storage · no analytics trackers · "Forget my data" · a short privacy note · demo banner · no real payment details · facilitator logs use participant codes only.

## 21. Final report, slides and demo (P6)

### 21.1 Rubric coverage map

| Rubric line | The report must show | Artefacts |
|---|---|---|
| Proposal and requirement gathering (10) | Problem with evidence · real customer and permission · personas · requirements · scenarios | `docs/01-requirements/*`, evidence manifest |
| Prototypes with customer feedback (20) | Low-fi and hi-fi · alternatives · feedback logs with evidence · changes-made table | `docs/02-lowfi/*`, `docs/03-hifi/*` |
| HCI principles, Fitts, Nielsen (20) | §12 tables with evidence · Fitts table with measured values · universal-design justification · heuristic evaluations #1 and #2 with all 10 heuristics and severity | `hci-traceability.md`, `fitts-table.md`, heuristic docs |
| Implementation (20) | Deployed app · Git history showing iteration · architecture · tests · accessibility and performance reports · limitations | README, `docs/04-implementation/*` |
| Usability testing (20) | Plan · ≥ 5 real participants with evidence · success, time, errors, SUS · findings with severity · fixes verified · before → after | `docs/05-testing/*` |
| Final report and presentation (10) | Clear, honest, evidence-backed report · slides · demo video | `docs/06-final/*` |

### 21.2 Report outline (follow the course template if one exists)
1 Executive summary · 2 Problem and client (with evidence) · 3 Users and requirements (methods, findings, personas, scenarios, task analysis) · 4 Design process (low-fi → feedback → hi-fi → changes) · 5 HCI principles applied (Norman set, Fitts table, Hick/Jakob, universal design, with screenshots) · 6 Heuristic evaluations (prototype vs final, severity table) · 7 Implementation (architecture, features, accessibility, performance, limitations, integration readiness) · 8 Usability testing (method, participants, results, SUS, findings, fixes, before → after) · 9 Discussion (what worked, limits, ethics, lessons, future work) · 10 References (Nielsen's heuristics, Fitts, Hick, WCAG 2.2, Norman, Brooke's SUS, the universal-design principles) · Appendices (instruments, redacted consent samples, evidence index, repo and demo links, AI-use disclosure).

### 21.3 Slides (12–15)
1 Title and team · 2 Problem and evidence · 3 Client and users · 4 Research method and key findings · 5 Requirements → design implications · 6 Low-fi alternatives and feedback · 7 Hi-fi and changes made (before/after) · 8 Principles in the UI · 9 Fitts's Law table · 10 Universal design and accessibility (EN/UR, zoom, contrast) · 11 Heuristic evaluation (prototype vs final) · 12 Architecture and live demo · 13 Usability results (success, time, errors, SUS) · 14 Findings fixed (before → after) · 15 Limits, lessons, next steps.

### 21.4 Demo video (4–5 min, captioned)
0:00 the problem (10 s of the current site: mode gate, zoom blocked) → 0:20 menu-first, search, Urdu/RTL switch, text size → 1:00 customise with live total, add, cart bar → 1:30 review, Undo, place order → 2:00 tracker with the staff console advancing it (split screen) → 2:40 reorder, then zoom, High-contrast and a few seconds of screen reader → 3:20 test results highlights → 4:00 close. Record on a real phone and desktop at 1080p, with narration and captions.

### 21.5 Live-demo plan
Pre-seeded data and a reset script · two charged phones plus a hotspot · staff console on a laptop or tablet · tabs prepared · recorded-video fallback · two rehearsals with roles and timing · an "if X fails, do Y" card.

### 21.6 Q&A prep (`qna-prep.md`)
Why universal design? Why web and not native? How did you choose target sizes? How did feedback change the design? What do the Fitts numbers show? How reliable is n = 5–8? Ethics? What about the vendor integration? What would you do with more time? How was AI used?

### 21.7 Final acceptance checklist
- [ ] Every claim traces to real evidence. Manifest complete. Nothing fabricated.
- [ ] ≥ 5 interviews, ≥ 10 observations, ≥ 5 usability sessions, all with consent.
- [ ] Low-fi and hi-fi with feedback logs and a changes-made table.
- [ ] Heuristic evaluations #1 and #2 cover all 10 heuristics with severity ratings.
- [ ] Fitts table has measured values and `check-targets` is green.
- [ ] Accessibility report is measured, checks are green, screen-reader runs are recorded.
- [ ] English and Urdu strings reviewed by a native reader.
- [ ] App deployed, README complete, repo history clean, demo data reset.
- [ ] SUS, success, time, errors, findings, fixes and fix verification reported.
- [ ] Report, slides and video finished, links tested, AI-use disclosure included.
- [ ] Client permissions on file. Demo-banner decision documented.

## 22. Working agreement

1. **Communicate briefly.** Lead with the outcome. Use Gate Reports. Give decisions with rationale. Prefer evidence to assertion: show command output, test names and screenshots. Flag uncertainty and assumptions plainly.
2. **Be truthful about limits.** If you cannot do something (no Figma access, no real device, no network to the site), say so and propose the nearest honest alternative. Never claim to have run a command, test or device check you did not run. Never present AI-generated content as user data.
3. **Ask only what blocks you** (≤ 3 questions at a time). Otherwise decide, log it in `docs/assumptions.md` with how to reverse it, and move on. **Ask first** before anything irreversible or externally visible: contacting the owner, publishing, using brand assets.
4. **ADRs.** Any choice with trade-offs gets `docs/decisions/ADR-000N-title.md` (context, options, decision, consequences) in 10–20 lines.
5. **Git hygiene.** Small commits, Conventional Commits with traceability tags, one PR per slice, tags per phase (`p1-complete` …). Never commit secrets, personal data, consent forms or recordings. `.gitignore` covers `.env*` and any private evidence folder.
6. **Self-review before every gate** with Appendix E.1. Actually run the commands and paste the results into the Gate Report.
7. **Anti-patterns (do not):**
   - invent research, users, quotes, ratings or SUS scores;
   - reproduce the current site's problems (mode gate, zoom lock, tiny Add buttons, name-equals-description text, tiny uppercase low-contrast labels);
   - use dark patterns: pre-checked upsells, hidden fees, fake urgency, nagging prompts;
   - rely on colour alone, or put text over photos without a scrim;
   - gold-plate beyond the MVP before gates are approved, or make big-bang commits;
   - hard-code strings, use physical CSS properties, use `any`, or leave input unvalidated;
   - scrape or call the vendor's private APIs, or hotlink their images;
   - claim compliance without tests;
   - change scope silently.
8. **Context management.** Keep `PROGRESS.md` short and current. Link to docs instead of pasting them. Load only the sections of this brief that the current phase needs (§15). When resuming, read `PROGRESS.md` and the latest Gate Report first.

---

# PART V — REFERENCE

## 23. Risks and open questions

### 23.1 Risk register

| ID | Risk | L / I | Mitigation |
|---|---|---|---|
| R1 | Too few real customers or consents in time | H / H | Recruit in week 1 through the manager. Recruit 8 for 5. Short off-peak sessions at the restaurant. Backup list |
| R2 | No permission to integrate with the vendor platform | H / M | Mock-first, adapter seam, `integration-readiness.md`. Ask the owner early |
| R3 | Menu data, photos or brand permission missing | M / H | Written permission. Owner-supplied files. Icon placeholders. Never hotlink |
| R4 | Urdu translation or RTL defects | M / M | Native review, pseudo-locale, RTL screenshots, early font test |
| R5 | Participants think the order is real | M / M | Demo banner, briefing line, tell staff |
| R6 | Scope creep (staff console, F9, PWA) | H / M | MoSCoW, gates, MVP first |
| R7 | Serverless state loss during a session or demo | M / H | Redis adapter, health check, reset script, recorded fallback |
| R8 | Accessibility claims that were never verified | M / H | Scripts plus manual screen-reader runs. Disciplined wording |
| R9 | Time squeeze in P4–P5 | M / H | Vertical slices. Build the test kit during P4. Pilot early |
| R10 | Instructor rejects a coded hi-fi prototype | M / M | Ask in P0. Default to Figma |
| R11 | AI-use policy conflict | M / M | Check the policy, keep the log, ensure humans can explain every artefact |
| R12 | Vendor site or images change | L / M | Local copies (with permission), provenance notes in the seed |

### 23.2 Open questions and the defaults to use until answered

| # | Question | Default assumption |
|---|---|---|
| Q1 | Which phase are we in? Does a repo, Figma file or evidence already exist? **(blocking)** | P0, nothing exists |
| Q2 | Do we have the owner's menu file, photos and brand permission? **(blocking for P4)** | Transcribe by hand from public pages with provenance notes. Icon placeholders for missing photos |
| Q3 | Is a Figma connector available? **(blocking for P2–P3)** | Specs and SVG/Markdown wireframes. The team builds the Figma file |
| Q4 | Is a coded hi-fi prototype acceptable? | No. Use Figma |
| Q5 | Delivery zones, fees, minimum order, opening hours, payment methods? | Placeholders marked `⟦CONFIRM WITH MANAGER⟧`, cash only, sector-based zones |
| Q6 | Hosting and domain? | Vercel default subdomain with `NEXT_PUBLIC_DEMO_MODE=true` |
| Q7 | Course policy on AI tools? | Assume disclosure is required and keep the log |
| Q8 | Urdu font and numeral preference? | Western digits. Decide Nastaliq vs Naskh in P2 |
| Q9 | Who are the heuristic evaluators? | All three team members |
| Q10 | Which devices do staff use at the counter? | Design for a 10" tablet and desktop |
| Q11 | Will the restaurant take the app live after the course? | No. The demo banner stays; the hand-off note is provided |

## 24. Appendices

### Appendix A: Menu seed

**A.1 What is known so far** (from proposal Figure 2 and the proposal text; **verify everything**)

| Source | Seen |
|---|---|
| Category chips on the site | Special Pizza · Some What Special Pizza · Stuff Crust Pizza · Traditional Pizza · Fries · Rolls and Wraps · Oven Baked Wings (label cut off) · more off-screen |
| Section directly above the "Stuff Crust Pizza" banner (probably *Some What Special Pizza*, verify) | Behari Kabab Pizza, Malai Boti Pizza, Pepperoni Pizza, Supreme Pizza, each Rs 1,350 (one size shown; sizes and options unknown) |
| Stuff Crust Pizza | Kabab Crust Pizza, Cheese Crust Pizza, Chicken Crust Pizza (prices cut off in the screenshot) |
| Foodpanda (per the proposal) | Pizza tiers Special, Crown Crust, Stuff Crust, Traditional · prices about Rs 585–1,699 |

**A.2 Capture rules**
1. Source priority: (1) files supplied by the owner (menu, price list, photos); (2) public pages read by a human in a normal browser and transcribed by hand; (3) the Foodpanda listing for cross-checking only.
2. Never call or replicate the vendor's private endpoints, never hotlink its image URLs, never scrape at scale.
3. Record `source.note` and `verifiedOn` on every item. Keep names exactly as the restaurant writes them. Unknown prices become `priceTBC` and stay out of the demo until confirmed.
4. **Never invent ingredients, allergens, spice levels, calories or descriptions.** Leave the description empty or use only wording the owner supplied. A wrong allergen claim can harm someone.

**A.3 `validate-menu` rules:** unique ids · integer prices (warn outside Rs 100–5,000) · English name present · Urdu name flagged if missing · `description ≠ name` · image `alt` present · every category non-empty · option groups consistent (`min ≤ max`, a default exists for required single-choice groups).

### Appendix B: Starter microcopy (draft, **needs native Urdu review**)

| Key | English | اردو |
|---|---|---|
| menu | Menu | مینو |
| search | Search | تلاش کریں |
| search.placeholder | Search pizza, burger, fries… | پیزا، برگر، فرائز تلاش کریں… |
| popular | Popular | مقبول |
| add | Add | شامل کریں |
| addToCart | Add to cart | کارٹ میں شامل کریں |
| viewCart | View cart | کارٹ دیکھیں |
| yourOrder | Your order | آپ کا آرڈر |
| review.title | Check your order | اپنا آرڈر چیک کریں |
| placeOrder | Place order | آرڈر بھیجیں |
| delivery | Delivery | ڈیلیوری |
| takeaway | Takeaway | ٹیک اوے |
| subtotal | Items total | آئٹمز کی رقم |
| deliveryFee | Delivery fee | ڈیلیوری فیس |
| total | Total | کل رقم |
| undo | Undo | واپس کریں |
| removed | Removed from cart | کارٹ سے ہٹا دیا گیا |
| cancelOrder | Cancel order | آرڈر منسوخ کریں |
| status.received | Order received | آرڈر موصول ہو گیا |
| status.confirmed | Order confirmed | آرڈر کنفرم ہو گیا |
| status.preparing | Being prepared | تیار ہو رہا ہے |
| status.ready | Ready for pickup | پک اپ کے لیے تیار |
| status.out | On the way | راستے میں ہے |
| status.completed | Completed | مکمل |
| eta | Estimated time | اندازاً وقت |
| open | Open now | ابھی کھلا ہے |
| closed | Closed | بند ہے |
| soldOut | Sold out | ختم ہو گیا |
| textSize | Text size | تحریر کا سائز |
| highContrast | High contrast | زیادہ کنٹراسٹ |
| language | Language | زبان |
| retry | Try again | دوبارہ کوشش کریں |
| callUs | Call the restaurant | ریسٹورنٹ کو کال کریں |
| emptyCart | Your cart is empty | آپ کا کارٹ خالی ہے |
| error.generic | Something went wrong. Your cart is safe. | کچھ مسئلہ ہو گیا۔ آپ کا کارٹ محفوظ ہے۔ |

### Appendix C: SUS items (Brooke, 1996; answer 1 = strongly disagree … 5 = strongly agree; adapt "system" to "ordering app")

1. I think that I would like to use this system frequently.
2. I found the system unnecessarily complex.
3. I thought the system was easy to use.
4. I think that I would need the support of a technical person to be able to use this system.
5. I found the various functions in this system were well integrated.
6. I thought there was too much inconsistency in this system.
7. I would imagine that most people would learn to use this system very quickly.
8. I found the system very cumbersome to use.
9. I felt very confident using the system.
10. I needed to learn a lot of things before I could get going with this system.

Scoring: §19.7.

### Appendix D: Log templates

**Heuristic-evaluation log (`HE-xx`):** ID · round (prototype/final) · screen and state · heuristic(s) · description · evidence (screenshot) · severity by evaluator 1/2/3 · mean · recommended fix · status.

**Usability-findings log (`UF-xx`):** ID · task · finding · evidence (participant codes, timestamps) · heuristic violated · severity 0–4 · frequency (n of N) · recommended fix · status and verification.

**Severity scale:** 0 not a problem · 1 cosmetic · 2 minor · 3 major (important to fix) · 4 catastrophe (fix before release).

### Appendix E: Checklists

**E.1 Pre-gate**
- [ ] `tsc --noEmit` clean · ESLint clean (no `any`) · unit, integration and e2e green
- [ ] axe clean on every route and state · `check-contrast`, `check-targets`, `check-i18n`, `validate-menu` pass
- [ ] Keyboard-only pass · reflow at 320 px · 200 % zoom with the 150 % text step · Urdu/RTL screenshots
- [ ] All states present (loading, empty, error, closed, sold-out, offline)
- [ ] Lighthouse mobile within budgets
- [ ] No hard-coded strings and no physical CSS properties
- [ ] Docs, `PROGRESS.md`, traceability, evidence manifest and ADRs updated
- [ ] Gate Report written with real command output

**E.2 Release**
- [ ] Env vars set · demo banner on · Redis connected · seed loaded · staff PINs and `TEST_MODE_PIN` set
- [ ] Reset script tested · health check passes over 4G · works on two real phones · rollback tag created

**E.3 Demo day**
- [ ] Two charged phones plus hotspot · staff console on laptop or tablet · tabs prepared · data reset
- [ ] Fallback video ready · key evidence printed or at hand · roles and timing rehearsed
- [ ] Zoom, High-contrast and Urdu showcase steps rehearsed · TalkBack or VoiceOver demo rehearsed

### Appendix F: Traceability table (`docs/hci-traceability.md`)

| ID | Decision | Principle / heuristic | Screen / component | Evidence ID(s) | Feature / requirement | Status |
|---|---|---|---|---|---|---|
| TR-001 | Quick-add "+" is 48 × 48 px at the card's inline-end | Fitts's Law; heuristic 7 | MenuItemCard | `BASE-⟦pending⟧` (baseline Add size), `UT-⟦pending⟧` (T1) | F2, `FR-⟦pending⟧` | planned |
| TR-002 | Review screen before placing, with Undo | Error prevention; heuristics 3 and 5; WCAG 3.3.4 | Review | `FB-LF-⟦pending⟧`, `UT-⟦pending⟧` (T3, T4) | F5, `FR-⟦pending⟧` | planned |

The two rows only show the **format**. Every real row needs real evidence IDs. Leave them as `⟦pending⟧` until the evidence exists.

*End of brief.*
