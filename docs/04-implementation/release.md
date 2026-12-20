# Gate F release and rehearsal

The customer, staff and facilitator workflows use a student demo. No payment or kitchen integration is enabled. Use only the synthetic fixtures in `tests/fixtures/checkout.ts`. Keep contact details, pairing links, PINs, session exports and consent records out of Git, terminal recordings and screenshots.

## Release preparation

1. Use Node 22, Chrome, Python 3 and Redis 6.2 or newer for the local release checks. Install locked dependencies with `npm ci`. Run `npm run check:all`, `npm run build`, `npm run check-built-locales` and `npm run check-shared -- --browsers`. The last command creates a temporary password-protected Redis on loopback, a small REST bridge and two independent production Next processes. Set `REDIS_SERVER` and `CHROME_PATH` if needed. All generated test credentials expire with the harness. Use the [README](../../README.md) for Lighthouse and the development gallery.
2. Connect the intended Vercel project to [Bilal-Ahmed4/BunNcrust](https://github.com/Bilal-Ahmed4/BunNcrust). Use the Next.js root, Node 22 and production branch `main`. Keep previews isolated. Give each trusted preview its own short-lived Redis database or credentials and namespace. Never supply release secrets to untrusted pull requests.
3. Use a dedicated Upstash Redis database. Set server variables in the correct deployment environment. Set the public demo banner at build time. Use one namespace per rehearsal and the same configuration for every instance serving it.

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_DEMO_MODE` | `true` |
| `REPOSITORY` | `redis` |
| `DEMO_NAMESPACE` | 1–64 letters, numbers, hyphens or underscores, unique for this demo |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | HTTPS REST endpoint and read/write token in private server settings |
| `STAFF_SESSION_SECRET` | At least 32 random bytes encoded for environment use |
| `STAFF_PINS` | Comma-separated manager and counter role/PIN pairs as in the README |
| `TEST_MODE_PIN` | A distinct 4–8 digit facilitator PIN. Leave unset when the study is disabled. |
| `MOCK_FAILURE_RATE` | `0` for the rehearsal |
| `NEXT_PUBLIC_RESTAURANT_PHONE` | Leave unset until the business authorizes public use |

4. In a private shell with the matching variables already exported, run `npm run demo:seed`. It creates one key only when absent. A second invocation verifies the existing record. The key expires 24 hours after creation by default, even while active. A new seed may explicitly set `DEMO_TTL_SECONDS` (1–60 days). The existing instructor demo key was extended to 1 February 2027 00:00 PKT without resetting it; see [demo readiness](demo-readiness.md). Use a fresh namespace for a new testing day. Leave ample time before expiry and export after each session. Never run the browser suites against a hosted database.
5. Verify the deployed HTTPS address, including `/api/health` on Wi-Fi and mobile data. Expect HTTP 200 with `ok`, `demoMode` and `storeOpen` true, provider `mock` and repository `redis`. HTTP 503 means stop and check the namespace, seed, endpoint, token and expiry. A healthy read alone does not prove writes work. Perform the rehearsal below. Verify that the public tracker excludes contact and handoff details.
6. Record the deployed URL, Git SHA, CI link and actual device results in the gate report. Tag only a known-good deployed and rehearsed revision. To roll back, redeploy the last verified release tag with its compatible settings and an isolated, newly seeded namespace. Recheck health and a synthetic order. Keep any live study export secure before changing configuration.

## Live demo script

| Role | Action | Observable result |
|---|---|---|
| Presenter | Show the demo notice on phone A. Search the English menu, enlarge text and switch to Urdu. | Search survives and layout changes direction. Zoom works. |
| Customer | Add the priced Behari Kabab Pizza, remove it and Undo. Assign labels to two lines. Choose delivery and enter the synthetic long note. | Review shows per-person amounts before delivery and a distinct fee. Nothing is submitted before confirmation. |
| Customer | Confirm once, then show the tracker. | One code appears. Keep the private tracking URL out of the recording. |
| Counter | On device B, sign in privately. Read the full note, accept, prepare and mark ready. | The phone updates while visible. Read back the actual status and estimate. |
| Presenter | Toggle availability and Undo. Warm the menu online, then reload offline, search and reconnect. | The menu changes on the phone. Offline browsing works and submission requires connectivity. |
| Facilitator | Use the [pilot procedure](../../README.md#gate-e-facilitator-demo) separately. Confirm the two windows are paired and run a synthetic task. End and download CSV or JSON privately. | Only the facilitator sees task controls. Verify the correct code, task counts and skipped ratings. |
| Operator | Verify exports, reset, sign out and clear all test browsers. | A fresh session has no prior order history, study or staff access. |

The facilitator reset clears orders, catalog changes and the study after the Undo window. It does not sign out staff. For a complete server reset, confirm no other team is using the namespace, save any authorized exports and run `npm run demo:reset -- "$DEMO_NAMESPACE"` in the private shell. This operation immediately clears all sessions, order and replay data and shared counters in that namespace. It does not extend expiry or remove browser data. Close private windows, clear site data and verify the empty board. Never reset a namespace while a participant is using it.

## Evidence to collect before release

| Check | Actual result and evidence reference |
|---|---|
| Hosted URL and health over mobile data | ⟦TO BE COLLECTED⟧ |
| Phone A and tablet or phone B, OS and browser versions, T10 and reset | ⟦TO BE COLLECTED⟧ |
| Low-end Android, text enlargement, pinch zoom, TalkBack or VoiceOver | ⟦TO BE COLLECTED⟧ |
| Installed offline launch and physical print sample | ⟦TO BE COLLECTED⟧ |
| Rehearsal date, release tag, rollback and fallback video | ⟦TO BE COLLECTED⟧ |
