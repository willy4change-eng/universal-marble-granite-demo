# Production Gap Register — Universal Marble & Granite

**Status:** Active engineering record. This is not a security certification or guarantee that the application has no vulnerabilities.  
**Environment inspected:** Public Render demo and current repository architecture as of 2026-12-06.

## Release decision

**NO-GO for real customer information or production appointments.** Keep the current site labelled as a demo until every P0 item below is completed, tested and accepted by the business owner.

## P0 — launch blockers

| ID | Gap | Current evidence | Required closure evidence | Owner |
|---|---|---|---|---|
| P0-01 | Durable transactional database | Estimates, bookings, inventory, stats and notification settings are JSON files under DATA_DIR. | Owner-approved PostgreSQL; migration with row counts/checksums; transaction and uniqueness tests; rollback plan. | Developer + owner |
| P0-02 | Durable customer-photo storage | Image data is embedded in JSON records. | Private object storage, strict content validation, malware scanning decision, access control, retention/deletion and tested backup. | Developer + owner |
| P0-03 | Real identity and access control | One shared ADMIN_TOKEN gates all admin routes. | Individual owner/staff identities, role permissions, secure password hashing, session expiry/revocation, MFA policy, account recovery and audit events. | Developer |
| P0-04 | Multi-instance booking correctness | One-process concurrency test passes; JSON storage is not transaction-safe across processes/instances. | Database transaction plus unique active-slot constraint; multi-process and integration test. | Developer |
| P0-05 | Provider notification delivery | SMTP/Twilio credentials and verified business recipients are not configured on demo. | Owner-controlled sender account, separately verified recipients, delivery/failure status, consent and test messages. | Owner + developer |
| P0-06 | Backup and disaster recovery | Manual export/restore only; no scheduled off-site backup or restore drill. | Automated encrypted off-site backups, retention, restore test record, agreed RPO/RTO and owner access. | Owner + developer |
| P0-07 | Legal/privacy approval | Privacy, terms, photo consent and retention terms are not approved for production. | Business attorney-approved notices and documented data lifecycle. | Owner + counsel |
| P0-08 | Production account ownership | Demo is in developer-controlled Render/GitHub accounts. | Client-controlled hosting, repository, domain, database, storage, mail/SMS and billing accounts; documented transfer. | Owner + developer |
| P0-09 | Content and media rights | Some imagery and catalogue entries are illustrative; owner approval is outstanding. | Signed content/media approval; real inventory and claims checked by the business. | Owner |
| P0-10 | Verified customer proof | The public gallery is explicitly labelled concept imagery; no approved customer case studies or verified testimonial feed is present. | Owner-approved installation photos, project descriptions, customer permissions, and a canonical review-profile URL; never invent reviews or ratings. | Owner |

## P1 — required hardening before a public launch

| ID | Gap | Required closure evidence |
|---|---|---|
| P1-01 | CSP permits inline scripts/styles | Replace inline allowances with nonces or hashes; test all pages, admin pages, fonts, 3D assets and form flows. |
| P1-02 | Rate limits are process-local | Use shared rate-limit storage or provider edge controls; test bypass and distributed behavior. |
| P1-03 | OTP challenge state is process-local | Persist short-lived verification challenges with attempt counters, expiry and atomic single-use consumption. |
| P1-04 | Notification delivery is fire-and-forget | Durable outbox/queue, retry policy, deduplication, delivery states and dead-letter visibility. Never blindly retry a non-idempotent provider send. |
| P1-05 | No durable audit trail | Record actor, action, target, timestamp and outcome for admin changes without storing secrets or unnecessary customer content. |
| P1-06 | Restore validation is broad | Apply strict per-record schemas, reject duplicate IDs/unknown statuses and run restore in a transaction. |
| P1-07 | Monitoring and alerting are absent | External uptime checks, application error reporting, provider failure alerts and cost thresholds. Render Free cold-start measured at about 12 seconds; no always-on upgrade or keep-warm service has been configured. |
| P1-08 | Physical-device QA incomplete | Automated desktop/mobile Chromium and operations smoke suite passes; complete physical iOS Safari, Android and desktop acceptance matrix before production. |
| P1-09 | Accessibility not signed off | Keyboard, focus, contrast, screen reader, reduced motion and form-error audit. |
| P1-10 | Production load baseline incomplete | Core page-ready, mobile transfer, room-build and showroom initialization budgets are recorded; still run representative production-like load tests and record p95 latency, errors and resource usage. |
| P1-11 | No separate staging-to-production promotion | Separate staging and production secrets/data; documented release, rollback and smoke-test process. |
| P1-12 | Secret rotation is manual | Document rotation and incident revocation for admin, database, SMTP, SMS and inventory credentials. |

## P2 — scale-dependent / later

- CDN, load balancing, read replicas, Kubernetes, message brokers beyond the required notification worker, distributed tracing and enterprise SSO are not justified until measured business requirements support them.
- API versioning should be introduced only with a backward-compatible migration plan.
- Feature flags, profiling and advanced capacity automation can follow the initial production baseline.

## Verified safeguards already present in the demo

- Express request body size limit and JSON-only write requests.
- Same-origin / Fetch Metadata checks for state-changing API requests.
- Security headers and a CSP (currently still permits inline script/style).
- Admin API token gate, timing-safe comparison, no-store responses and per-process throttles.
- Estimate input checks and image MIME/signature/size validation.
- Appointment slot validation and one-process concurrent same-slot API test.
- Owner backup export and restore endpoints with notification recipients preserved.
- Request IDs, structured request logs that avoid customer payloads, provider timeouts and graceful shutdown.
- CI dependency audit, API integration tests and frontend build.

These controls reduce specific risks; they do not prove the absence of vulnerabilities.

## Threat scenarios that must be tested

1. A leaked shared admin token permits access to all admin functions until rotated.
2. Multiple app processes can accept the same appointment slot because file writes are not transactional.
3. A restart/deploy or free-instance lifecycle can lose demo records.
4. A provider timeout can leave a request saved but its notification undelivered; current fire-and-forget handling does not give the owner a durable delivery queue.
5. A compromised staff browser can expose the shared token while it is in use.
6. A malicious or malformed restore file can introduce operational records with unexpected shapes; restore validation must be tightened before production.
7. An upload can consume storage and request-processing capacity even when its type/signature is valid; durable private storage and quota controls are still needed.
8. A third-party outage, expired credential or changed supplier API can break notifications or inventory sync without durable alerting.

## Acceptance rule

A gap is closed only when:
- the implementation is merged;
- automated tests pass;
- the deployed release is verified;
- relevant runtime/browser/restore tests have evidence;
- the owner accepts the behavior and operating responsibility.

Never change a status to PASS based only on a code edit.

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]