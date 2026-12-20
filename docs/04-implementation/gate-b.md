# P4 Gate B · Components and layout

2026-12-19 · Working tree based on `99ed5bc`. Gate A was approved by the user. Gate B implementation is ready for review, with browser acceptance checks open.

## 1. Deliverables

| Area | Implementation | Current behaviour |
|---|---|---|
| Shells | `src/components/layout/shells.tsx`, `src/app/[locale]/(customer)/{page,loading,error}.tsx` | Bilingual demo notice, skip link, header, optional bottom bar, loading and retry. Call explains the missing number until a public number is provided. |
| Preferences | `src/components/a11y/display.tsx`, `src/stores/prefs.ts`, `src/app/[locale]/layout.tsx` | Zustand store per provider, validated local storage after hydration, system/light/dark/high contrast, text steps 100/115/130/150%, reduced motion, explicit language routes. |
| Styles and language | `src/styles/{globals,tokens}.css`, `src/styles/fonts/`, `src/data/messages/{en,ur,ur.review-status}.json` | R1 palette, logical layout, Inter Latin, Noto Sans Arabic with bundled license and isolated Latin amounts. Urdu strings still need review. |
| Controls | `src/components/ui/{button,sheet}.tsx`, `src/components/cart/stepper.tsx` | Labelled semantic buttons, disabled/pending states, modal dialog, focus restoration and quantity controls. |
| Feedback | `src/components/feedback/{states,undo}.tsx` | Skeleton, empty, retry, closed, offline, pending-price, sold-out and changed-price messages. Ten-second Undo timer restarts after focus, hover or page visibility pauses. |
| Gallery | `src/app/[locale]/dev/components/{page,gallery}.tsx` | Customer sample, staff board and feedback states. No order submission, guest checkout, staff authentication or real staff data. |
| Verification | `tests/unit/components.test.tsx`, `scripts/{check-contrast,check-built-locales,check-targets}.ts`, `.github/workflows/ci.yml` | Server-rendered markup, static document checks, token checks and browser suite. See limits below. |

## 2. Evidence status

The design source is the user-approved [R1 page](https://www.figma.com/design/lFFBzBV81FWAFrA1oaNEkv?node-id=146-30). Inspected customer frames 146:31 and 146:646, display frames 146:200 and 149:38, and staff frame 146:838 using the school account. No Figma changes or participant testing. The earlier Maze responses are specific to the original versions. The included sample remains six interviews and nine observations. One observation is still missing from the team target.

Independent Alok review, human heuristics, participant and evidence classification, owner facts and permissions, native Urdu and physical-device review, and testing the implemented app with at least five real customers remain open.

## 3. Decisions

- Retain the R1 colour tokens and typography. Use wrapping controls and flexible heights to accommodate text scaling and RTL. The display sheet applies changes immediately and reports a storage failure. The device motion preference also applies.
- Use native buttons, select and modal dialog with existing Lucide icons. The school project can build without installing a separate component library. Test focus containment and return in a browser before sign-off.
- The developer preview uses one existing priced item and only keeps sample quantity, pending removal and selected view in session storage. The actual multi-line cart, item navigation and reviewed checkout belong to Gate C. The staff sample contains no orders and shows no operational claims.
- See TR-036–039 and ASM-14–15. The current public entry is a setup screen with working display controls. The development gallery is excluded from customer navigation.

## 4. Local validation

Selected output from `npm run check:all` follows. Strict TypeScript and ESLint passed without diagnostics. The ten new tests use React server rendering or pure data functions. They do not run a browser.

```text
 Test Files  7 passed (7)
      Tests  45 passed (45)
validate-menu PASS: 2 categories, 7 items (4 active, 3 priceTBC), 0 warnings.
check-i18n PASS: 96 keys matched between en.json and ur.json (Urdu native review status: needs_review).
check-contrast PASS: 60 token pairs verified across light, dark, and hc themes.
```

Contrast measurements use the working tree on 2026-12-19, based on `99ed5bc`. The token file SHA-256 is `cfaf020d147c4570da5d8fa475f084ebfef9739cec5e3b43ff956f66332fd158` and the updated check script SHA-256 is `9fb885ace6228a8c3c54352800f690058063fa4fc3a7af7670899e2089784df8`. The script checks 20 configured pairs per theme, including a 7:1 minimum in high contrast. This measures tokens only.

Production build and `npm run check-built-locales` both exited successfully. The generated gallery documents contained the Next.js not-found signal.

```text
 ✓ Generating static pages (11/11)
/en PASS (ltr, viewport, demo configuration, display controls, production gallery guard)
/ur PASS (rtl, viewport, demo configuration, display controls, production gallery guard)
```

## 5. Open checks and risks

- A clean scratch install using `npm ci --offline --ignore-scripts` installed 432 packages. Normal lifecycle scripts remain enabled in the repository. Next development server startup in this sandbox returned `listen EPERM: operation not permitted 127.0.0.1:3000`. Chrome startup separately failed on a socket permission error. Hosted CI has not run on this working tree.
- No measured gallery pass for axe, target geometry, spacing, appearance, focus, keyboard, live announcements, scale reflow or Undo timing. No physical zoom or TalkBack result. No real customer or staff flow is claimed.
- No Git commit, tag, push, deployment or evidence change. ZIP and extracted source files remain untracked. The `private-evidence/` directory stays ignored.

## 6. Next step

The CI job starts Next development mode and runs `npm run check-targets` in Chrome. It covers both locales, three explicit themes, menu and staff samples, modal sheets, feedback, 320 px reflow at 150% text, control sizes and gaps, axe, keyboard dismissal, quantity changes, Undo after eight seconds and language navigation. The script writes `test-results/gallery.json`. [Local commands](../../README.md#gate-b-component-gallery) are also available. Retain the results with the tested revision and resolve any failures before claiming a full Gate B pass.

## 7. Approval

The user approved proceeding to Gate C on 2026-12-19. Browser checks remain open. This approval establishes no measured browser or human review result.
