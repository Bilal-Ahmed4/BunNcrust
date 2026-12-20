# Fitts's Law table v1 — prototype geometry

Date: 2026-12-18. Source: native Figma nodes, not application CSS or browser measurements.

Model: `ID = log2(D/W + 1)`. W is the target extent along the approach direction, which needs an explicit assumption. D is distance from the previous touch location to target centre. **No participant touch coordinates were collected, so D and ID remain unmeasured.** No movement time or speed improvement is claimed.

| Step / target | Figma node | Measured W × H (design px) | D | ID | Placement rationale / limitation | Existing-site comparison |
|---|---|---|---|---|---|---|
| Quick add | 25:47 | 96×48 | UNMEASURED | UNMEASURED | Beside item/price; local action. Opens detail in current draft | Historical baseline +Add 65×32; different capture/scope, not a matched trial |
| Cart CTA | 25:72 | 192×56 | UNMEASURED | UNMEASURED | Bottom persistent action; check thumb reach and safe area on phone | UNMEASURED |
| Quantity − / + | 40:63 / 40:66 | 48×48 each | UNMEASURED | UNMEASURED | Adjacent to quantity; currently inactive | Historical baseline 28×28; not a matched trial |
| Place order | 25:343 | 358×56 | UNMEASURED | UNMEASURED | Wide bottom CTA; must remain clear of keyboard and content | UNMEASURED |
| Undo | Not verified in P3 | UNMEASURED | UNMEASURED | UNMEASURED | Required ≥8-second action; must be separated from competing controls | Baseline reported absent; check source before final comparison |
| Language / accessibility | 25:16 / 25:18 | 48×48 each | UNMEASURED | UNMEASURED | Consistent header utility placement; not a frequent order action | UNMEASURED |
| Cancel order | 50:58 | 350×48 | UNMEASURED | UNMEASURED | Secondary action in tracker; eligibility and spacing need review | UNMEASURED |

Reference viewport: customer menu 390×844; current English review 390×1180. This is a design snapshot; device, browser, thumb origin and task sequence are not measured. Use conservative one-handed reach assumptions and validate with participants rather than claiming all header controls are easy to reach.

For P4/P5 replace/supplement with browser bounding boxes, ≥8 px gap checks, actual viewports/device/date/commit and an explicitly recorded previous touch point. Use projected W along that approach; compute ID only once D and W are established.

