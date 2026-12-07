# Email and SMS notification setup

The site keeps the sending accounts separate from the staff recipients. SMTP/Twilio secrets belong only in the server environment (local `.env.local` or the hosting provider's secret environment settings). Never paste them into the website, browser, GitHub, or chat.

## 1. Recommended: Resend email API (works on Render Free)

Render Free web services block outbound SMTP ports 25, 465 and 587. The current demo runs on Render Free, so Gmail SMTP will not work from that deployment. Use Resend's HTTPS API instead; it uses normal outbound HTTPS and has a free tier for low-volume transactional messages.

1. The business owner creates the Resend account in an email they control.
2. Add a sending domain the business owns (ideally the same domain used by the website).
3. Add the SPF/DKIM DNS records Resend provides, then wait until the domain is verified. Do not change existing MX records unless the owner explicitly intends to move their mailbox provider.
4. Create a restricted API key for this website.
5. Set these server-only environment variables in Render: `RESEND_API_KEY` and `SMTP_FROM`. Use a sender address on the verified domain, for example `Universal Marble & Granite <notifications@yourdomain.com>`.
6. Optionally set `EMAIL_REPLY_TO` to an inbox the owner already checks (for example, their existing Gmail address). This is where replies from customers will go; it does not need to be a paid business mailbox.
7. Keep the staff notification recipient separately configurable in the Operations dashboard and verify the recipient address before use.
8. Send a test notification and confirm it arrives.

No paid mailbox is required just to send automated website notifications. The sending address must use a domain verified with the sending provider. Resend's current Free plan lists 3,000 emails/month and a 100-email daily limit; paid Pro is listed at $20/month for 50,000 emails/month. Check current pricing before the owner signs up.

## 1A. Alternative: Gmail SMTP on a host that permits SMTP

Gmail SMTP is supported by the application but **will not work from Render Free**, because Render blocks outbound SMTP ports. If the site is moved to a host that allows SMTP, the owner can use an authorized Gmail account:

1. Enable Google 2-Step Verification.
2. If the account offers App passwords, create one for this website. Use that 16-character app password as `SMTP_PASS`, not the normal Gmail password.
3. If App passwords are unavailable, use an approved OAuth-based integration instead; do not weaken the account's security.
4. Configure `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM`.

Port 587 uses STARTTLS. If a provider specifically supplies implicit TLS on port 465, use `SMTP_PORT=465` and `SMTP_SECURE=true`.

Google reference: https://support.google.com/mail/answer/185833

## 2. Twilio SMS sender

1. Sign in to the business-owned Twilio account.
2. Purchase or select an SMS-capable Twilio phone number and ensure its country, messaging and regulatory configuration permit the intended destinations.
3. In Twilio Console, create an API key and secret. Use API keys rather than the account's master Auth Token for the website.
4. Set the server environment:

```dotenv
TWILIO_ACCOUNT_SID=AC...
TWILIO_API_KEY=SK...
TWILIO_API_SECRET=...
TWILIO_FROM=+1...
```

Phone numbers must be in E.164 format, for example `+12125550123`. Trial accounts can only message verified recipient numbers and may include trial restrictions. Confirm billing, messaging permissions and consent requirements before launch.

Twilio reference: https://www.twilio.com/docs/messaging/quickstart

## 3. Set and verify staff recipients

1. Restart/redeploy the server after adding SMTP/Twilio secrets.
2. Open the owner's **Operations** page and sign in with the admin token.
3. Under **Staff notification recipients**, enter the staff email and choose **Send email verification code**. Enter the code received at that inbox and choose **Verify email**.
4. Enter the staff mobile number in international format, choose **Send SMS verification code**, then enter the received code and choose **Verify phone**.
5. Select **Send test notification**. Confirm that the staff inbox and phone receive the test before accepting real bookings.

Recipient settings are stored in the private server data directory with restrictive file permissions. Verification codes expire after 10 minutes, are stored as hashes in memory, and verification attempts are rate-limited. A server restart invalidates any outstanding code. The SMTP/Twilio sender credentials are never sent to the browser.

## 4. Notification behavior

- New estimate requests and appointment requests alert the verified staff recipients.
- Confirming or declining an appointment sends the customer a status message using the configured sending accounts.
- The sender account and staff destination are independent.
- A customer request is still saved if a provider is unavailable. Check the Operations status and send a test before launch.
- Do not use test recipients or trial credentials for live customer operations.

## 5. Deployment

For production, put `RESEND_API_KEY` (or approved SMTP credentials on an SMTP-capable host) and `SMTP_FROM` in the host's secret environment settings. Never put credentials in the browser, source files, Git commits or distributable ZIP. Keep the private recipient settings in durable storage so verified destinations survive deployments.

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]