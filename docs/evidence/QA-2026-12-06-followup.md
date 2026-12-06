# Follow-up QA evidence — 2026-12-06

**Environment:** Local macOS development environment, Node.js, Playwright Chromium with SwiftShader for the desktop software-rendered WebGL run. Public endpoint checks were made against the deployed Render demo.

## Automated verification

| Check | Result |
|---|---|
| API integration suite | PASS — 16 tests, 0 failures |
| Frontend production build | PASS |
| Dependency audit | PASS — 0 vulnerabilities at high severity or above |
| Git whitespace / patch check | PASS |
| Full Playwright browser suite | PASS — exit code 0, runtime 195.54 seconds |
| Browser page errors | None |
| Browser HTTP errors | None |

## Browser coverage and measured results

- Desktop initial page-ready mark: 83 ms; JavaScript transfer: 34,677 bytes; one initial JavaScript resource.
- Mobile initial page-ready mark: 228 ms; JavaScript transfer: 34,677 bytes; one initial JavaScript resource.
- The public first page did not request the catalogue API or load the showroom module before the visitor opened the showroom.
- Intro dismissal and replay passed.
- Desktop kitchen, bathroom and living-room navigation passed.
- Desktop armchair and sofa GLB assets both returned HTTP 200.
- Mobile showroom opened and closed; procedural furniture fallback passed and desktop GLB assets were not requested.
- Mobile document width matched viewport widths at 360, 390 and 430 CSS pixels.
- Surface Studio heading cleared the mobile navigation.
- Stone previews rendered lazily on desktop and mobile.
- Operations dashboard connected with the QA-only token; SMTP/Twilio recipient and send-test gates correctly reported that providers were not configured.
- No real email or SMS provider credentials were inherited by the QA server.

## Live deployment smoke checks

The following deployed routes returned HTTP 200:
- /
- /privacy
- /operations
- /api/healthz
- /api/catalog
- /api/availability?date=2026-12-10

The home page contained the keyboard skip link and demo data notice. The privacy route displayed the demo disclosure.

## Performance interpretation

The browser test runs the desktop WebGL scene through software rendering (SwiftShader), not a physical visitor's GPU. The measured software-rendered showroom room transitions were substantially slower than the procedural room construction and shader-preparation steps; those figures are not representative of hardware-accelerated visitor performance. Mobile showroom boot completed in approximately 1.1 seconds in this test environment. These are smoke-test observations, not a production load test or a guarantee across devices.

## Remaining release blockers

The website remains a demo and is **not approved for real customer information or live production appointments**. The following still require owner-approved infrastructure or business decisions:

1. Durable transactional database and migration.
2. Private durable object storage for customer photos.
3. Individual staff identities, roles, secure sessions and recovery.
4. Transactional multi-instance appointment-slot protection.
5. Owner-controlled notification sender and verified recipients, plus durable delivery tracking.
6. Encrypted off-site backups and a successful restore drill.
7. Approved privacy, retention, deletion and photo-consent terms.
8. Client-owned hosting, repository, domain and provider accounts.
9. Owner-approved content, inventory and media rights.
10. Approved real installation photos and verified customer testimonials/review link.

No paid service, billing plan, production data, or provider credentials were changed during this QA run.
