# Universal Marble & Granite — Client Document Pack

These are working templates for discussion, not legal advice or signed agreements. Have a New York business attorney review the agreement, privacy/terms documents, intellectual-property terms, and any clauses involving a minor before anyone signs.

## Before sending anything for signature

- [ ] Confirm the exact contracting legal entity from its formation/tax records. Two similarly named corporations appeared in preliminary research; do not guess which one is the client.
- [ ] Confirm the authorized owner/officer or other person allowed to sign.
- [ ] Confirm developer's legal name and correct spelling for signature blocks.
- [ ] Because the developer is under 18, have a parent/legal guardian and a New York attorney review the contracting and payment arrangement before signing or accepting payment.
- [ ] Confirm scope, deliverables, timeline, revision rounds, acceptance tests and exclusions.
- [ ] Keep all price and payment fields blank until expressly agreed in writing. These templates intentionally do not fill them in.

## Documents in this pack

1. [Project proposal](client/01-project-proposal.md) — sales overview, objectives, scope, deliverables and dependencies.
2. [Website development & purchase agreement](client/02-development-purchase-agreement.md) — contract template with blank commercial terms.
3. [Handover & acceptance form](client/03-handover-acceptance.md) — acceptance, account transfer and sign-off.
4. [Additional work / change order](client/04-change-order.md) — written approval for scope changes.
5. [Invoice template](client/05-invoice-template.md) — blank amount and payment fields; issue only after commercial terms are agreed.
6. [Owner handover guide](client/06-owner-handover-guide.md) — owner account, domain, hosting, backups and operating instructions.
7. [Business content approval](client/07-content-and-brand-approval.md) — sign-off for logos, inventory, photos, pricing and claims.

## Engineering and production-control documents

- [Production gap register](PRODUCTION_GAP_REGISTER.md) — ranked launch blockers and remaining risks.
- [Production cutover runbook](PRODUCTION_CUTOVER_RUNBOOK.md) — owner approvals, database migration, account setup, launch and rollback gates.
- [Security test plan](SECURITY_TEST_PLAN.md) — required API, identity, upload, booking, resilience and browser tests.
- [Instagram engineering checklist](INSTAGRAM_ENGINEERING_CHECKLIST.md) — item-by-item status of the six reference screenshots.
- [OpenAPI contract](openapi.yaml) — current demo API description.

## Additional documents required before production launch

- Privacy notice and website terms, reviewed by the business's attorney.
- Customer photo/upload consent and retention/deletion policy.
- Written authorization to use the business name, logo, photography, product data and supplier content.
- Data-processing / vendor list: hosting, database, file storage, email, SMS, analytics and supplier integrations.
- Owner-approved account and access list, including who owns each service and who can administer it.
- Backup and disaster-recovery runbook with an actual restore-test record.
- Production acceptance / security test report.
- Domain and hosting transfer record.
- Optional support/maintenance agreement only if separately requested and priced.

Do not put passwords, API keys, app passwords, recovery codes or secret tokens in these documents. Transfer access through each provider's invitation or secure credential-sharing flow.
