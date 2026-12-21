# Authentic H-13 catalog assets · 20 December 2026

The user confirmed permission from Bun N Crust and requested original photos first, with relevant online alternatives only if necessary. The archived public-menu accessibility audit `private-evidence/baseline-audit/axe-03-menu.json` contains exact product image alt names and public media URLs from the 14–15 December storefront walkthrough (BASE-02/03). Each of the 84 advertised products matched one original storefront asset. The branch logo was also available. All 85 public image GETs succeeded; no restaurant private APIs or checkout actions were used. The public image files were downloaded, decoded, resized to at most 480 px and stored as local WebP assets. Three promotional contact footers (Azaadi Deal, Deal For 2, Deal For 3) were cropped to avoid publishing contact details. No raw audit or phone number is committed. A local contact sheet was inspected; some original assets are branded promotional graphics, rather than food photographs. No generic images or AI generated food pictures were added.

## Catalog facts

- 84 names and 21 categories are identified. The missing observed names were Pizza Deal 4, Special Family Deals and six Ice Cream scoop/weight entries. Pizza Deal 4's image confirms the contents of the adjacent unnamed Rs 5,100 row in the text capture (two party Traditional pizzas and 1.5 litre drink). Special Family Deals shows Rs 3,250 and its contents in the original promotional graphic. These are archived prices, not live quotes; promotional availability requires owner confirmation. Azaadi Deal and six ice cream entries (seven total) remain inquiry-only because prices were not established.
- Cheese Crust size choices were previously verified. Deal For 2 artwork explicitly offers a choice of five small pizza flavours and two pasta flavours at the displayed Rs 1,549 bundle price. The prototype preselects the first option in each group; all listed included choices have zero delta. Extra topping combinations and other item sizes remain unconfirmed. No ingredients or allergens inferred from photography.
- Every item points to a local image with actual dimensions and bilingual adjacent labels; `scripts/validate-menu.ts` checks local asset existence and size. The logo is decorative next to the brand name. Larger thumbnails and product detail images preserve the current layout at 320 px/150% text. Actual native Urdu review remains open.
- After successful deployment of `4207503`, a guarded atomic catalog update preserved the existing three orders, all non-catalog snapshot data except revision, and expiry (1 February 2027 00:00 PKT). Exact readback verified 84 items / 21 categories / 84 image references / 77 priced. No hosted reset or live restaurant order.

## Local verification

- `check:all` passed: 107 tests across 13 suites, 21 categories / 84 items / 77 priced / 7 pending / 84 local product images, 248 matched EN/UR strings, 60 token pairs. Five price-range warnings are actual captured prices (Rs 70–80 and Rs 5,100).
- Production build generated 29 pages, both built locale checks passed, and `git diff --check` passed. `check-catalog` passed 10 real Chrome samples: compact/expanded menu, 320px with 150% text, Cheese Crust size pricing, and Deal For 2 included-choice pricing across EN/UR. Synthetic local checks only.


## Final CI verification · recorded 21 December 2026 PKT

- [GitHub Actions run 50663062762](https://github.com/Bilal-Ahmed4/BunNcrust/actions/runs/50663062762) passed on `4207503`: 107 tests, 29 pages, both locales, 248 shared translation keys, 60 contrast pairs and 150 browser samples (58 customer, 14 staff, 14 facilitator, 6 polish, 4 recovery, 10 catalog and 44 gallery).
- CI verified shared Redis across independent production Next processes, concurrency, replay, logout and isolated reset. CI mobile laboratory LCP was 910 ms EN / 1,056 ms UR, CLS 0 / 0 and synthetic INP 64 / 40 ms; warmed offline search passed in both languages. These are not physical-device measurements.
- [Dated check record](checks-catalog-assets-2026-12-20.json) retains local sample details and CI results. Local shared run was interrupted before final exit could be captured; all five retained browser reports show zero errors, and the separate complete CI run passed.
- Vercel deployment succeeded. Complete live HTTPS customer/staff journey, real-phone checking, native Urdu review, owner confirmation of outstanding prices/options and real-participant evaluation remain open. Gate F is not closed.
