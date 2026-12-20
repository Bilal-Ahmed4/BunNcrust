# P3 design system handoff

Status: draft, 2026-12-18. Implementation source: `src/styles/tokens.css`. Figma local variables were inspected; values must be reconciled before approved hi-fi.

## Foundation mapping

| Role | CSS | Figma |
|---|---|---|
| Page/surface | --bg / --surface / --surface-2 | color/bg / color/surface / color/surface2 |
| Primary/secondary text | --text / --text-muted | color/text / color/textMuted |
| Main action | --primary / --on-primary | color/primary / color/onPrimary |
| Accent | --accent-text / --accent-fill / --on-accent-fill | color/accentText / color/accentFill / color/onAccentFill |
| Borders/focus | --border-strong / --border-subtle / --focus | color/borderStrong / color/borderSubtle / color/focus |
| Status | --success, --warning, --danger, --info and *-bg | color/successText, warningText, dangerText, infoText and *Bg |
| Targets | --target-min 44; --target-primary 48; --cta-height 56; --target-gap 8 px | target/min / primary / cta / gap |
| Radius | --radius-control 12; --radius-card 16; --radius-sheet 24 px | radius/control / card / sheet |

Light uses cream `#FBF9F6`, dark text `#1F1411`, maroon action `#5B1217`, white action text. Dark/HC values remain in the CSS source; no unmeasured rendered contrast pass is asserted. Existing token check results from older gates are historical and were not rerun for this documentation change.

## Existing reusable assets

| Node | Asset | Review note |
|---|---|---|
| 24:136 | Primary CTA | 56 px design height; retain labelled action and loading/disabled distinction |
| 24:138 | Demo banner | Keep distinct from real order status |
| 24:140 | Menu item available | Bind item/price separately; keep labels legible |
| 24:149 | Sold-out/price-TBC asset | Current name conflates two states. Split them before finalizing the component API |
| 24:159 | Mobile header | Call, locale and accessibility controls; action priority remains consistent |
| 24:170 | Sticky cart bar | Item count + total + action; preserve bottom safe area in implementation |

## Typography and language

English draft uses Inter. Key Urdu screens use Noto Sans Arabic with Latin runs where required; font-research U1 is actual Noto Nastaliq Urdu, U2 is a labelled stand-in, not actual Naskh. The final Urdu font decision remains proposed in ADR-0002 until a valid comparison and native review.

Implementation targets: body 14–16 px or larger, input text ≥16 px, no visible copy under 12 px; four text steps 100/115/130/150%; adequate Urdu line height; no clipped glyphs. Actual rendered type and reflow must be measured later.

## Components still to complete

Functional steppers, required/optional modifier groups, editable review rows, shared note, Takeaway state, Undo, price-change warning, inline validation, pending buttons, cancel states, staff transitions, and empty/error variants. The inventory is a handoff checklist, not a claim these assets already work.

