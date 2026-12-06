# Owner Website Handover Guide

This guide is for the business owner and authorized staff. The owner should control all production accounts and billing.

## 1. Account ownership

Create production accounts using a business-controlled email address and business payment method. The owner should be the primary account holder for:
- Domain registrar and DNS.
- Hosting provider.
- GitHub repository / source code.
- Database and file storage.
- Email sender and SMS provider.
- Monitoring and backup destination.

Invite the developer only with the minimum access required for the agreed build. Do not share personal passwords. Use provider invitations, MFA and individual named accounts.

## 2. Staff access

Create separate accounts for each staff member if the production dashboard supports them. Assign only the permissions each person needs. Remove access promptly when staff leave. The current demo uses a shared admin token and is not an acceptable final staff identity model.

## 3. Daily operations

- Review new estimate requests and appointment requests.
- Confirm or decline appointment requests; a request is not a confirmed appointment until staff accepts it.
- Keep inventory and availability information current.
- Verify that notification delivery status is healthy.
- Do not enter sensitive payment-card or identity information into inquiry notes.

Exact screenshots and workflow instructions should be added after the production owner/staff dashboard is finalized.

## 4. Backups and recovery

- Confirm automated database backups and object-storage backup/versioning are enabled.
- Confirm retention and off-site destination.
- Run and record a restore test before launch and at the agreed interval.
- Keep an additional encrypted export in a business-controlled location.
- Do not store backup archives in public website folders or send them by ordinary email.

## 5. Changes and support

Only the owner should approve new features, new recurring services, domain/DNS changes, staff access changes and supplier integrations. The developer's post-handover support obligations are only those written in a separate signed agreement.

## 6. Security checklist

- MFA enabled on owner accounts.
- Individual staff access (no shared personal logins).
- Unique, strong passwords managed by the business password manager.
- Recovery email and phone controlled by the business.
- Former staff access removed.
- API credentials stored only in the host's secret manager.
- Sender accounts separated from notification recipients.
- Test estimate and appointment workflows after major changes.
- Backup restore test completed and recorded.
