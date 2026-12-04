# Email and SMS notification setup

The site keeps the sending accounts separate from the staff recipients. SMTP/Twilio secrets belong only in the server environment (local `.env.local` or the hosting provider's secret environment settings). Never paste them into the website, browser, GitHub, or chat.

## 1. Gmail SMTP sender

1. Sign in to the Google account that the business authorizes for sending website messages.
2. Enable Google 2-Step Verification.
3. If the account offers App passwords, create one for this website. Google creates a 16-character app password. Use that value as `SMTP_PASS`, not the normal Gmail password.
4. If App passwords are unavailable (for example, some managed Workspace accounts or Advanced Protection), ask the Workspace administrator to approve an OAuth-based mail integration instead; do not weaken the account's security.
5. Configure these server environment values:

```dotenv
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=authorized-sender@gmail.com
SMTP_PASS=the-google-app-password
SMTP_FROM="Universal Marble & Granite <authorized-sender@gmail.com>"
```

Port 587 uses STARTTLS. If the provider specifically supplies implicit TLS on port 465, use `SMTP_PORT=465` and `SMTP_SECURE=true`.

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

For production, put these secrets in the host's environment-variable/secret manager. Do not add them to `.env.example`, source files, Git commits or the distributable ZIP. Keep the private data directory on persistent storage so verified recipient settings survive deployments.