# Universal Marble & Granite — Demo

Unofficial website concept for review. This is not an authorized production website. Product imagery and stone renders are illustrative; inventory, services, prices, business details, supplier integrations, and notification delivery require owner verification and approval.

This repository is intended for a temporary demo deployment only. Do not submit real customer information.

## Demo limitations

- The current Render preview runs on the free web-service plan. Free instances can spin down when idle, so the first request after inactivity may be delayed; a code change cannot remove this server wake-up delay. An always-on paid service or a separately hosted static frontend is required to avoid that cold start.
- The frontend now uses a small ES-module entrypoint, loads the decorative hero and full 3D showroom code on demand, fetches inventory in the background, and caches content-hashed JavaScript chunks for repeat visits. The initial cinematic intro is shorter. The showroom also reuses and merges static geometry, and uses a lighter material path on constrained devices to reduce WebGL work. These changes reduce browser-side work but do not prevent a sleeping Render instance from delaying the first HTML/API response.
- The preview does not have an approved persistent production database or durable file storage. Do not rely on demo inquiries, bookings, uploaded photos, or other records being retained across restarts or deployments.
- Email and SMS delivery must not be treated as active until the business owner supplies and approves the sender credentials and verifies the intended staff recipients.
- The admin area is protected by a server-side `ADMIN_TOKEN` environment variable. This is a demo access mechanism, not a separate owner-managed account system. Do not publish or share the token. The owner-only JSON backup export and restore endpoints are available for demo recovery; restore preserves the currently verified notification recipients and is not a substitute for scheduled off-site backups.
- Sample stone catalogue entries and project imagery are illustrative. Replace them only with business-approved product names, photos, pricing, and inventory information.

## Verification

Run the same checks used by GitHub Actions:

```bash
npm ci --include=dev
npm audit --audit-level=high
npm test
npm run build
```

The GitHub Actions workflow in `.github/workflows/verify.yml` runs these checks on pushes to `main` and pull requests. The CI workflow runs a dependency audit, API integration tests and a frontend build on pushes and pull requests.

## Browser regression QA

Install the Playwright-managed Chromium browser and run the desktop/mobile/operations smoke suite:

```bash
npx playwright install chromium
npm run qa:browser
```

The browser suite starts its own local test server on an available port and uses a temporary data directory plus a test-only admin token. It does not need `.env.local` and does not send real email or SMS. GitHub Actions installs Chromium with system dependencies and runs the suite after the dependency audit, API tests and frontend build.

## Before any production launch

1. Obtain written owner approval for the scope, business identity, authorized content, and launch date.
2. Confirm legal business name, contact details, hours, services, prices, inventory, and all published claims with the owner.
3. Configure persistent database and file storage, backups, retention, and restore testing. Choose the hosting/storage plan with the owner; do not assume demo storage is durable.
4. Replace the shared demo token with a secure owner/staff account system, unique credentials, role permissions, password recovery, and access audit controls.
5. Configure and test email/SMS sender credentials separately from verified notification recipients. Verify consent, routing, delivery, and failure handling.
6. Review privacy notice, customer-upload handling, data retention/deletion, security headers, rate limits, and applicable legal requirements.
7. Test the production domain, HTTPS, mobile layouts, accessibility, forms, upload limits, admin workflows, monitoring, backups, and recovery.
8. Complete written handover: repository/source ownership, hosting account ownership, domain access, admin access, operating instructions, backup/restore process, and any separately agreed support terms.

Until these steps are completed and accepted by the owner, keep this project labelled and operated as a demo only.


## Visual asset credits
- New York City street photograph in the kitchen window: Laura Tancredi via [Pexels](https://www.pexels.com/photo/residential-buildings-and-towers-on-city-street-7078707/), used under the Pexels free license.


For local browser QA, the script uses Playwright's installed Chromium by default. If you already have Chrome installed and do not want a second browser download, set PLAYWRIGHT_CHROMIUM_EXECUTABLE to its executable path before running npm run qa:browser. CI continues to use its pinned Playwright browser.

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]