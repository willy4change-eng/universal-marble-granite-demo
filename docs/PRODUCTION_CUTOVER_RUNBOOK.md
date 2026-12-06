# Production Cutover Runbook — Universal Marble & Granite

This is a gated implementation plan. It does not provision services or authorize recurring charges.

## Gate 0 — owner decisions (must happen first)

Obtain written owner approval for:
- exact legal entity and authorized representative;
- final feature scope and customer data collected;
- who owns and pays for hosting, domain, database, object storage, email, SMS and monitoring;
- approved monthly/annual spend limits;
- data retention, privacy, photo consent and customer communications;
- named owner/staff users and access roles;
- real business hours, appointment duration, inventory, product photos and claims.

Do not proceed to paid service creation without explicit approval.

## Gate 1 — client-owned infrastructure

Create accounts under the business's control. Require MFA on owner accounts. Developer access must be named, time-limited where possible and least-privilege.

Minimum services:
- Node hosting with production environment and HTTPS;
- managed PostgreSQL with automated backups and encryption at rest;
- private object storage for customer uploads and approved media;
- email sender account and SMS provider only if owner approves;
- external uptime/error monitoring;
- a business-controlled backup destination.

Do not reuse demo credentials, tokens or data directories. Store all production secrets in the host's secret manager.

## Gate 2 — data migration design

1. Freeze writes to the demo before export.
2. Download the owner backup over authenticated HTTPS.
3. Keep two encrypted copies in client-controlled storage.
4. Validate format/version and compute a SHA-256 checksum.
5. Import into a staging database first.
6. Compare counts for estimates, appointments and inventory; compare key totals and sample records.
7. Confirm photo bytes and references migrated correctly.
8. Obtain owner sign-off before production import.
9. Keep the source backup read-only until the production restore is tested.

Do not automatically migrate demo/sample/test rows as real customer records. Owner must identify what is genuine and what is test/demo content.

## Gate 3 — relational data and booking correctness

Proposed core tables:
- `users`: individual identities, normalized email, password hash, role, active state, MFA metadata, created/updated timestamps.
- `sessions`: hashed opaque session identifier, user, expiry, revocation and rotation metadata.
- `quotes`: customer contact, project details, status, timestamps and owner-visible assignment.
- `quote_files`: private object key, MIME, byte length, SHA-256, scan status and retention/deletion metadata.
- `appointments`: customer, local date/time, IANA time zone, UTC start/end, status, assigned staff/resource, idempotency key and timestamps.
- `inventory_items`: unique SKU/business item ID, name, material, finish, quantity, status, approved image reference and updated timestamp.
- `notification_settings`: verified staff recipients separate from sender configuration.
- `notification_outbox`: event, destination reference, provider, attempt count, next attempt, status and provider message ID; do not store credentials here.
- `audit_events`: actor, action, target type/id, timestamp, request ID and safe metadata.
- `idempotency_keys`: key, route/scope, request hash, stored result and expiry.

Booking transaction requirements:
- Begin a database transaction.
- Validate the requested business slot and current status inside the transaction.
- Insert with a database-enforced unique active-slot constraint (or unique resource/time constraint when resources are defined).
- Commit the appointment and notification-outbox event together.
- Return a conflict for a duplicate slot.
- Worker sends notifications after commit and records delivery result.
- Use idempotency keys to prevent duplicate form submissions from creating duplicate requests.

The exact schema and migration must be reviewed against the final approved workflow before implementation. Do not assume the current JSON field names are the final relational model.

## Gate 4 — authentication and authorization

- Create one account per owner/staff member.
- Use a vetted password hashing implementation (Argon2id preferred where supported).
- Use secure, HttpOnly, SameSite cookies; Secure in production.
- Rotate session identifiers after login and privilege changes.
- Enforce expiry, revocation, login throttling and account recovery.
- Add CSRF tokens to cookie-authenticated state-changing requests.
- Apply role checks on every admin route and object.
- Require MFA for owner/admin accounts.
- Log admin actions without logging secrets or unnecessary customer content.
- Remove shared ADMIN_TOKEN access from production after migration and verification.

## Gate 5 — uploads, privacy and notifications

- Validate file size, actual file signature, allowed format and image dimensions.
- Store uploads outside the public web root in private object storage.
- Use generated object keys, not user-provided file paths.
- Scan uploads where supported; quarantine uncertain files.
- Serve with short-lived signed URLs only to authorized users.
- Define customer consent, retention, deletion and backup-expiry rules.
- Verify notification recipients independently of SMTP/Twilio sender accounts.
- Use a transactional outbox, bounded retries, backoff, deduplication and delivery visibility.
- Never log provider credentials, verification codes, full customer messages or uploaded file contents.

## Gate 6 — pre-launch verification

- [ ] CI dependency audit, API tests and frontend build pass.
- [ ] Database migration and rollback tested on a staging copy.
- [ ] Two independent app processes cannot double-book a slot.
- [ ] Duplicate estimate/appointment submission behavior is idempotent.
- [ ] Owner/staff permissions tested with positive and negative cases.
- [ ] Session expiry, revocation, CSRF, login throttling and MFA tested.
- [ ] Upload validation, storage permissions, quota and deletion tested.
- [ ] Email and SMS delivery, failure and retry tested with owner-approved recipients.
- [ ] Backup restore drill completed from off-site backup.
- [ ] Privacy/terms/consent approved by business counsel.
- [ ] Accessibility, browser and real-device tests signed off.
- [ ] Load test and performance budget recorded.
- [ ] Monitoring and owner alerts verified.
- [ ] Domain, HTTPS and redirects verified.
- [ ] Production content and inventory approved by owner.
- [ ] Handover and acceptance forms signed.

## Gate 7 — release and rollback

1. Announce maintenance window and stop writes to old system.
2. Take final encrypted backup and record checksum.
3. Run migration and verify row counts/checksums.
4. Deploy the approved release.
5. Run health, form, booking, notification, admin and upload smoke tests.
6. Monitor errors, latency, queue depth and provider failures.
7. If acceptance checks fail, stop customer writes and execute the tested rollback plan; do not improvise a destructive reverse migration.
8. Record release ID, approver, test evidence and final owner acceptance.

## Operational ownership after handover

The business owner is responsible for billing, staff access, inventory accuracy, customer responses, privacy requests, provider accounts and routine backup review. Developer maintenance, monitoring and support are excluded unless a separate written agreement explicitly includes them.
