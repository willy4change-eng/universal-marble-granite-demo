# Security Test Plan — Universal Marble & Granite

This plan defines evidence needed before production acceptance. A passing CI run is not a penetration test.

## API boundary tests

- Reject missing, malformed, primitive, oversized and unsupported request bodies.
- Reject cross-origin writes and cross-site Fetch Metadata.
- Confirm all admin endpoints return 401 without a valid credential.
- Confirm all admin responses use Cache-Control: no-store.
- Confirm Content-Security-Policy permits blob: in connect-src for locally generated GLTF texture URLs while keeping other connections same-origin.
- Confirm inventory sync rejects missing, short, malformed and incorrect credentials.
- Confirm rate limits behave as documented and are tested behind the production proxy.
- Confirm unknown API routes return JSON 404 and do not fall through to public HTML.

## Authorization tests

For every admin route, test:
- unauthenticated request;
- invalid token;
- valid owner;
- staff role without permission;
- inactive/revoked account;
- cross-record access attempt.

Current demo has only a shared token, so role tests cannot pass until individual identities/RBAC are implemented.

## Input and output tests

- Strings, numbers, arrays, null and objects in every field.
- Oversized Unicode, control characters and HTML/JS payloads.
- Invalid dates, leap days, impossible calendar dates and DST boundaries.
- Duplicate IDs, invalid statuses and malformed restore payloads.
- HTML escaping in every user-controlled field rendered in operations/admin screens.
- File type/signature mismatch, oversized file, malformed base64, image dimension abuse and duplicate uploads.

## Booking tests

- Same slot submitted simultaneously by multiple processes/instances.
- Same request retried after network timeout.
- Booking status transitions and slot release/reacquisition.
- DST spring-forward and fall-back dates in America/New_York.
- Past times, closed days, invalid slot increments and timezone conversion.
- Notification outbox created exactly once with appointment commit.

## Resilience tests

- SMTP and SMS provider timeout, authentication failure, rate limit and outage.
- Process restart during request and during notification send.
- Database connection loss and recovery.
- Object-storage failure and partial upload.
- Worker restart, retry exhaustion and dead-letter visibility.
- Backup restore into clean staging environment.

## Browser/device tests

Automated Playwright Chromium smoke coverage checks the public desktop page, WebGL initialization, showroom room switching, desktop armchair/sofa GLBs and embedded textures, mobile procedural-furniture fallback, intro replay, mobile viewport horizontal overflow, Surface Studio heading clearance, and operations notification-provider gates. The 2026-12-06 local run passed with no browser console or HTTP errors; see [QA evidence](evidence/QA-2026-12-06.md). This is a regression smoke suite, not cross-browser certification.

- Desktop current Safari, Chrome and Firefox.
- iPhone Safari portrait and landscape on physical device.
- Android Chrome on physical device.
- Keyboard-only navigation, screen reader labels, visible focus and reduced motion.
- 3D showroom fallback if WebGL is unavailable.
- Forms with slow network, failed requests and repeated taps.

## Evidence record

| Test run | Commit / deploy | Environment | Result | Evidence link | Reviewer |
|---|---|---|---|---|---|
| 2026-12-06 | 55b3623 + local working-tree changes | macOS, Node, Playwright/system Chrome 158, SwiftShader | PASS: 15 API tests, build, audit (0 vulnerabilities), desktop/mobile/operations browser suite; no browser or HTTP errors | [Local QA evidence](evidence/QA-2026-12-06.md) | Local automated run |

Do not mark a test as passed unless the run was executed and its evidence retained.

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]