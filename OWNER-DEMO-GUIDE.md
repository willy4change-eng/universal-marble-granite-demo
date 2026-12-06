# Universal Marble & Granite — Owner Demonstration Guide

## Purpose
A short, guided demonstration of the proposed website upgrade. This is a preview for discussion, not a claim that every third-party integration is live.

## Before the meeting
- Open the public website on a laptop and have a phone available for the mobile view.
- Confirm the site is running and that the 3D showroom loads.
- Use only approved demonstration/test records. Do not enter real customer details during the demo.
- Keep administrator credentials and private configuration out of view.
- Have the owner confirm business details, product inventory, service descriptions, and any photography before launch.

## 8–10 minute walkthrough

### 1. Public storefront (1 minute)
Show the landing page, navigation, contact details, and responsive layout. Explain that the design is intended to present the business as a premium stone showroom and make it easier for customers to explore before contacting the team.

### 2. Interactive 3D showroom (2–3 minutes)
- Show the Slab Gallery.
- Switch to Kitchen Countertops.
- Switch to Vanities & Baths.
- Explain that the current showroom scene and stone visuals are a presentation/demo layer. They must be reviewed against the company's real inventory and approved photography before being represented as exact stock.

### 3. Customer inquiries and quotes (1 minute)
Demonstrate the estimate/quote inquiry flow using clearly marked test information. Explain how requests are stored for staff review.

### 4. Appointment requests (1–2 minutes)
Show the appointment request flow and availability checks. Explain that staff can review requests and update their status in the admin area. Do not promise a confirmed appointment until staff has accepted it.

### 5. Staff Login and operations (1–2 minutes)
Use the Staff Login link in the public website footer to reach the admin portal. Show the available request and operations views. Keep the private admin token out of the presentation and do not share it on screen or in documents.

### 6. Close with launch requirements (1 minute)
Explain what needs the owner's approval or accounts before launch:
- Confirm the contracting legal entity and authorized signatory.
- Verify business address, phone, email, hours, services, product descriptions, and prices.
- Supply approved current product photography and inventory data.
- Authorize and configure the supplier inventory feed if live inventory is required.
- Authorize email/SMS provider credentials privately if notifications are required; delivery is not active until configured and tested.
- Decide who owns and pays for the domain, hosting, and any third-party services.

## Accurate status to disclose
- Automated API integration tests and the production bundle build pass in the GitHub Actions verification workflow.
- A Playwright Chromium browser smoke suite now passes in CI for desktop WebGL initialization, 3D showroom room switching, intro replay, mobile viewport overflow, and operations notification-provider safeguards.
- The browser suite uses a temporary local test server and isolated test data; it does not verify real email/SMS delivery or production customer-data persistence.
- This automated smoke pass is not physical-device QA or cross-browser certification. Real iPhone Safari/Android checks, independent security testing, and production cutover validation remain outstanding.
- The deployed demo responds successfully at the homepage and health endpoint; verify the current deployment separately before presenting a new release as live.
- The showroom is procedural 3D, not a photorealistic scan of the company's actual stock.
- Supplier inventory integration is not connected to a live supplier.
- Email/SMS delivery requires owner-authorized provider credentials and verification; do not represent it as active.
- Hosting/deployment and final owner account handoff still need to be agreed and completed.

## Mobile and reliability review
- Open the deployed demo on a real phone and check the navigation, hero, material cards, 3D showroom controls, room switching, visualizer, estimate form, and contact details.
- Rotate the phone to landscape and repeat the showroom checks.
- The current free preview can sleep when idle; allow for a cold-start delay. This is a hosting-plan limitation, not proof that the website is broken.
- The first page experience has been optimized: the public catalogue is bundled with the page so initial content and controls do not wait for the API server to wake; third-party display fonts load after the initial page is ready; the cinematic intro is shorter, uses a lightweight static title card on phones / constrained devices, and uses a capped particle animation on capable desktops; the decorative hero WebGL is deferred and skipped on constrained devices; the full 3D showroom is loaded only when opened; inventory loads in the background; and repeated showroom geometry is batched to reduce rendering work. Constrained devices use smaller procedural textures, lighter materials, a lower render resolution, a low-power WebGL preference, and a 30fps render cap; materials for secondary rooms are deferred until those rooms are selected. CI browser tests confirm the mobile showroom can open and close, but headless software-rendered startup times are highly variable and do not replace testing on a real iPhone or Android device. The Render free-plan wake-up delay can still affect background inventory, form submissions, and other API-backed actions after inactivity; an always-on hosting plan is needed to remove that platform-level delay.
- The demo still uses temporary file storage. Never enter real customer records.

## Questions for the owner
1. Which legal business entity will own and sign for the website?
2. Who is authorized to approve the project and sign the agreement?
3. Which products, materials, services, prices, and photos should appear?
4. Is there a supplier inventory feed or system the company wants connected?
5. Which staff email address should receive new requests, and who should receive customer status notifications?
6. Which domain and hosting account should own the final deployment?

## Commercial and handoff boundary
No project price or payment terms are stated in this guide. They remain to be discussed and written into the agreement before signature. Ongoing maintenance, daily request handling, hosting charges, third-party subscriptions, and future feature work should be separately agreed in writing.
