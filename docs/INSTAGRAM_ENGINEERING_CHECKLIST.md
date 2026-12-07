# Instagram engineering checklist — Universal Marble & Granite

Audit basis: six screenshots uploaded on 2026-12-05 from the Instagram post by `hussam.qamar`. This is an implementation audit of the current demo repository, not a certification or penetration-test report.

## Status meanings

- **IMPLEMENTED** — code exists in the current `main` branch.
- **PARTIAL** — a limited/demo implementation exists, but the full production requirement is not met.
- **PROPOSED** — code exists only on a branch and is not merged or deployed.
- **MISSING** — no implementation was found in the inspected source.
- **NOT APPLICABLE NOW** — not justified by this single-service demo's current scale/architecture; reconsider if requirements change.
- **OWNER / PROVIDER DEPENDENCY** — requires owner-approved accounts, configuration, business decisions, or recurring services.
- **NOT VERIFIED** — source inspection alone is insufficient; requires a runtime, browser, load, security, or recovery test.

## Public-site content and trust audit

- The inspiration gallery is currently concept imagery and is labelled as such; it is not a verified portfolio of completed Universal projects. Replace it only with owner-approved photographs and captions.
- No customer testimonial/review section is currently published. Do not copy anonymous or conflicting third-party ratings into the site. Before adding reviews, obtain the owner-approved review profile URL and permission for any quoted customer text.
- A keyboard skip link and a demo data notice are being added as low-risk public-site improvements. The notice is a preview disclosure, not a production privacy policy.

## Current architecture facts

- Node.js / Express application.
- JSON files under `DATA_DIR` hold estimates, appointments, analytics, inventory and notification settings.
- Render Free web service; the ordinary filesystem is not durable production storage.
- Shared `ADMIN_TOKEN` protects admin APIs; it is not a user/staff account system.
- Email and Twilio notification code exists, but provider credentials are not configured on the current service.
- API tests and a frontend build run in GitHub Actions.
- Manual owner backup export and restore exist.
- This repository explicitly labels itself as a demo and says not to enter real customer information.

## Checklist from the screenshots

| Screenshot item | Status | Evidence / action |
|---|---|---|
| Load balancing | NOT APPLICABLE NOW | One small demo instance; no demonstrated traffic need. |
| Rate limiting | PARTIAL | In-memory per-process limits exist. They reset on restart and do not coordinate across instances. |
| Environment variables | IMPLEMENTED | Runtime configuration uses `process.env`. |
| Secrets management | PARTIAL | Secrets are environment variables; no managed secret rotation/vault workflow is configured. |
| Authentication | PARTIAL | Shared server-side admin token only; no individual user accounts. |
| Authorization | PARTIAL | Admin routes are token-gated; no granular role/permission model. |
| Input validation | PARTIAL | Explicit validation exists on estimate, appointment and inventory routes; coverage needs systematic tests. |
| Database migrations | MISSING | No database is configured; JSON files are used. |
| Backups | PARTIAL | Protected JSON export/restore exists; not a scheduled off-site backup service. |
| Caching | PARTIAL | Admin responses use no-store; static/public cache policy is not comprehensively designed. |
| CDNs | NOT APPLICABLE NOW | No measured global delivery requirement; can be added with production hosting decision. |
| Logging | IMPLEMENTED / PARTIAL | Request IDs and structured request/error logs are deployed; durable centralized log storage is not configured. |
| Monitoring | PARTIAL | Health endpoint exists; external uptime alerts and application error monitoring are absent. |
| Timeouts | IMPLEMENTED / NOT FULLY VERIFIED | SMTP/Twilio and HTTP server timeouts are deployed; end-to-end provider timeout behavior still needs runtime tests. |
| Exponential backoff | MISSING | No retry/backoff policy found. Avoid blind retries for non-idempotent email/SMS sends. |
| Idempotency | MISSING | Estimate and appointment POSTs do not expose durable idempotency keys. |
| Circuit breakers | MISSING | Provider calls have no circuit-breaker state. |
| Reverse proxies | IMPLEMENTED | Express trusts one proxy hop for Render edge TLS/IP handling. |
| API gateways | NOT APPLICABLE NOW | Single Express app; no separate gateway requirement. |
| Docker | NOT APPLICABLE NOW | Render currently builds/runs Node directly; no container requirement established. |
| CI/CD | IMPLEMENTED | GitHub Actions runs npm install, API tests and frontend build; deployment is Render auto-deploy. |
| Message queues | MISSING | Notifications run in request process; no durable queue. |
| HTTPS / TLS | OWNER / PROVIDER DEPENDENCY | Render supplies edge HTTPS; custom production domain and owner-controlled DNS are not configured. |
| Session management | MISSING | API uses a shared token header, not user sessions. |
| Two-factor authentication | MISSING | No TOTP/WebAuthn second factor for staff accounts. |
| SQL injection | NOT APPLICABLE TO CURRENT STORAGE | No SQL database or SQL queries exist. Re-audit when PostgreSQL is introduced. |
| XSS | PARTIAL | CSP and escaping protections exist in parts; complete output-context review and browser security tests are needed. |
| CSRF | PARTIAL / DESIGN-DEPENDENT | Admin API uses a custom token header rather than cookie authentication; there is no cookie session CSRF model. Review again when sessions are introduced. |
| Dependency vulnerabilities | IMPLEMENTED / CI VERIFIED | GitHub Actions runs `npm audit --audit-level=high`; latest main workflow passed. This is not a guarantee against zero-day or transitive runtime risks. |
| Principle of least privilege | PARTIAL | Admin token gates all admin APIs; no scoped roles, storage IAM or service-specific credentials. |
| Race conditions | PARTIAL — SINGLE INSTANCE TESTED | Automated test submits five simultaneous same-slot requests and verifies one accepted / four rejected on one Node instance. JSON storage is still not transaction-safe across multiple instances/processes; production requires PostgreSQL transaction + unique constraint. |
| Connection pooling | NOT APPLICABLE YET | No database connection exists; configure pool when PostgreSQL is adopted. |
| Database normalization | NOT APPLICABLE YET | No relational database schema exists. |
| Soft deletes | MISSING | Records are not modeled with soft-delete lifecycle/audit fields. |
| Data validation on server | PARTIAL | Important fields are validated, but a centralized schema/contract approach and complete route coverage are absent. |
| File upload security | PARTIAL | Type, signature, count and size checks exist; photos are embedded in JSON rather than durable object storage. |
| Webhooks | MISSING | No inbound webhook integration found. |
| Background jobs | MISSING | Notification work runs in the web process; no durable worker. |
| Cron jobs | MISSING | No scheduled job runner or scheduled backup configured. |
| Cache invalidation | MISSING | No explicit cache invalidation design. |
| Read replicas | NOT APPLICABLE NOW | No database yet and no read-volume evidence. |
| Horizontal vs vertical scaling | NOT APPLICABLE NOW | No capacity measurements; first establish durable storage and load baseline. |
| Stateless services | PARTIAL | App code is mostly request-based, but JSON data and in-memory limits/codes are instance-local. |
| Health checks | IMPLEMENTED | `/api/healthz` responds with service health metadata; dependency/readiness health is not included. |
| Graceful shutdown | IMPLEMENTED / CI BUILD VERIFIED | Bounded SIGTERM/SIGINT drain and HTTP server timeouts are present; long-running production shutdown behavior still needs runtime observation. |
| Alerting | MISSING | No external alerts for downtime, provider failure or error-rate thresholds. |
| Distributed tracing | NOT APPLICABLE NOW | Single service; request IDs are the initial correlation foundation. |
| Structured logging | IMPLEMENTED | Request IDs and structured request/error logs are present; no durable log aggregation or retention policy is configured. |
| Error tracking | MISSING | No Sentry-like or provider-native error tracking configured. |
| Uptime monitoring | MISSING | No external uptime monitor/alert destination configured. |
| Feature flags | MISSING | No centralized feature-flag system. |
| Staging environments | PARTIAL | Current deployment is a demo, but there is no separate production/staging promotion workflow. |
| Infrastructure as code | PARTIAL | Render configuration exists as YAML; full production environment and database infrastructure are not defined. |
| Code review | PARTIAL | GitHub pull requests are used for changes; branch protection and mandatory review rules not verified. |
| Branching strategies | PARTIAL | Feature branches and PRs are used; formal release strategy not defined. |
| Semantic versioning | PARTIAL | package.json has a version; release tags and compatibility policy not established. |
| API versioning | MISSING | The OpenAPI contract is documented, but endpoints remain unversioned; introduce `/api/v1` only with a backward-compatible migration plan. |
| API documentation | IMPLEMENTED | `docs/openapi.yaml` documents the current public and protected API contract; update it whenever routes or schemas change. |
| Unit vs integration vs end-to-end tests | PARTIAL | API integration tests, frontend build and Playwright Chromium browser smoke checks now run in CI (desktop page, WebGL showroom room switching, intro replay, mobile horizontal overflow and operations provider gates); broad unit coverage and physical-device/cross-browser end-to-end testing remain incomplete. |
| Load testing | MISSING | No repeatable load test or capacity baseline found. |
| Debugging | PARTIAL | Runtime logs, request IDs and structured error correlation are deployed; centralized diagnostics and retention remain unconfigured. |
| Profiling | MISSING | No profiling baseline or performance report. |
| Time zones | PARTIAL | Appointment availability uses America/New_York; date/time edge cases need dedicated tests. |
| Character encoding | PARTIAL | UTF-8 JSON and HTML are used; no dedicated encoding test suite. |
| Concurrency | PARTIAL — SINGLE INSTANCE TESTED | Same-slot concurrent HTTP requests are covered in CI for one process; multi-process and multi-instance safety remains unimplemented until transactional database migration. |
| Async / await | IMPLEMENTED | Async notification handlers and fetch are used. |
| Memory leaks | NOT VERIFIED | Requires long-running runtime monitoring and profiling. |
| Cost monitoring | MISSING | No budget/usage alerts or recurring-cost dashboard. |
| Disaster recovery | PARTIAL | Manual export/restore exists; off-site schedules, RPO/RTO and restore drills are absent. |
| Data privacy (GDPR) | NOT VERIFIED / JURISDICTION-DEPENDENT | Privacy notice, retention, consent, deletion and legal applicability require owner/legal review. |
| Accessibility | NOT VERIFIED | Semantic/keyboard/screen-reader audit not completed. |
| Mobile responsiveness | PARTIAL | Responsive CSS exists; latest physical iOS/Safari and Android device matrix is not signed off. |
| Performance budgets | MISSING | No documented budgets for bundle size, LCP, CLS, INP or image weight. |
| Technical debt | PARTIAL | Known debt is documented here; no issue-tracking/prioritization workflow is linked. |
| Reading documentation | IMPLEMENTED AS PROCESS | README documents demo limits and production steps; provider documentation still needs review during implementation. |
| Reading error messages | IMPLEMENTED AS PROCESS | Errors are inspected during debugging; no automated guarantee. |
| Content Security Policy | IMPLEMENTED | CSP is set; it still allows inline scripts/styles and needs nonce/hash hardening. |
| Security headers | IMPLEMENTED | Security response headers are configured in Express. |
| Clickjacking | IMPLEMENTED | `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'`. |
| SSRF | NOT APPLICABLE TO CURRENT ROUTES / NOT VERIFIED | No arbitrary server-side URL fetch route found; re-audit any future import/webhook proxy. |
| Open redirects | NOT APPLICABLE TO CURRENT ROUTES | No user-controlled redirect flow found in the inspected API. |
| Path traversal | NOT VERIFIED | No user-controlled filesystem path route identified; static/file paths still need security tests. |
| Command injection | NOT APPLICABLE TO CURRENT ROUTES | Server does not execute shell commands in the inspected route code. |
| Mass assignment | PARTIAL | Most fields are explicitly mapped; restore accepts object records and needs stricter per-record schemas before production. |
| IDOR | PARTIAL | Admin APIs are globally token-gated; no per-user object ownership model exists. |
| Brute-force protection | PARTIAL | Rate limits exist; admin token attempts and notification verification limits are in-memory and per-process. |
| Account lockout | NOT APPLICABLE TO TOKEN-ONLY ADMIN | No account/password login exists; add controls with real accounts. |
| Password reset flows | MISSING | No staff account/password system. |
| Magic links | MISSING | No account system. |
| Passkeys | MISSING | No account system. |
| Single sign-on (SSO) | NOT APPLICABLE NOW | Small owner/staff dashboard does not justify enterprise SSO. |
| Role-based access control | MISSING | No owner/staff role system. |
| Row-level security | NOT APPLICABLE YET | No PostgreSQL schema or user tenancy. |
| API keys | PARTIAL | Shared admin and inventory sync tokens exist; no per-client scoped key lifecycle. |
| Token expiration and refresh | MISSING | Static admin token has no expiry/rotation workflow. |
| Cookie flags (HttpOnly, Secure, SameSite) | NOT APPLICABLE TO TOKEN HEADER | No auth cookie session currently exists; required if cookie sessions are introduced. |
| Secret rotation | MISSING | Manual environment variable replacement only; no documented rotation runbook. |
| Audit logs | PARTIAL | No durable actor-attributed change log; structured request logs proposed do not replace an audit trail. |
| Encryption at rest | OWNER / PROVIDER DEPENDENCY | Depends on production database/object-storage encryption settings and backup handling; not configured/verified. |
| Encryption in transit | PARTIAL | Render edge HTTPS is provided; provider SMTP/Twilio transport security and custom domain require production verification. |
| Hashing vs encryption | NOT APPLICABLE TO CURRENT TOKEN MODEL | No password database; use modern password hashing for individual accounts and encryption only for recoverable secrets. |
| Salting | NOT APPLICABLE TO CURRENT TOKEN MODEL | No password hash store; must be implemented with account authentication. |
| Penetration testing | NOT VERIFIED | No independent penetration test or documented security assessment has been performed. |

## Implementation work started

### PR #8 — safe resilience foundations (merged and deployed)

Branch: `audit/production-resilience-phase-1`

Implemented changes:
- SMTP connection/greeting/socket timeouts.
- Twilio request timeout.
- Request IDs and structured request/error logs that avoid customer payloads, query strings, tokens and IP addresses.
- `X-Request-Id` response header.
- Graceful SIGTERM/SIGINT shutdown and bounded connection drain.
- Explicit HTTP request/header/keep-alive timeouts.
- Test assertion for request ID.

PR: https://github.com/willy4change-eng/universal-marble-granite-demo/pull/8

Merged and deployed on 2026-12-05. CI passed. This closes the initial resilience-foundation work, but does not add durable log aggregation or a background job system.

## Latest verified additions (2026-12-06)

- `npm audit --audit-level=high` is now part of CI; latest main run passed.
- `docs/openapi.yaml` documents the current API surface.
- Same-instance concurrent appointment test is in CI: five simultaneous requests for one slot must yield one `201` and four `409` responses.
- Latest main CI run for commit `d74050bdc382242108be921f56508e0fe0356237` passed dependency audit, API tests and frontend build; Render deployment was confirmed `live`.
- This test does **not** establish cross-instance booking safety. JSON-file persistence and shared-token administration remain demo limitations.

## Production implementation sequence

1. **Data foundation:** owner-approved PostgreSQL and durable photo storage; schema/migrations, transactions, unique appointment-slot constraint, connection pooling and tested migration/rollback.
2. **Identity and authorization:** individual owner/staff accounts, password hashing, secure sessions, CSRF for cookie-authenticated actions, MFA/passkeys if justified, RBAC, token expiry/rotation, audit records.
3. **Durable operations:** idempotency keys, durable notification/background queue, bounded retries with exponential backoff only where safe, provider timeouts, failure visibility, scheduled off-site backups and restore drills.
4. **Security hardening:** schema validation on every route, CSP nonce/hash migration, upload scanning/storage controls, threat-model review, dependency audit, automated security tests and independent penetration test.
5. **Observability and delivery:** staging/production separation, structured log aggregation, error tracking, uptime alerts, metrics, cost alerts, feature flags, API docs/versioning and release/rollback procedures.
6. **Quality and scale:** unit/integration/browser tests, accessibility audit, real-device mobile tests, load tests, profiling, performance budgets and capacity-based scaling decisions.

## Release rule

Do not collect real customer data until durable database/file storage, concurrency-safe appointment booking, real owner/staff authentication, provider configuration, privacy review, backup/restore testing and production acceptance are complete. No paid resource, domain change, or owner account change is authorized by this audit document.


## New production control documents (2026-12-06)

- `docs/PRODUCTION_GAP_REGISTER.md` ranks P0 launch blockers, P1 hardening and P2 scale-dependent work. Current release decision remains NO-GO for real customer data.
- `docs/PRODUCTION_CUTOVER_RUNBOOK.md` documents owner approval gates, client-owned infrastructure, migration, identity, uploads, notification outbox, verification and rollback.
- `docs/SECURITY_TEST_PLAN.md` records concrete tests required for API, authorization, uploads, booking concurrency, provider failures, backups and physical-device browser QA.
- These are implementation plans and evidence requirements, not claims that the unimplemented production controls now exist.

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]