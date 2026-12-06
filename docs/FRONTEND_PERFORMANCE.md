# Frontend Performance Notes

**Scope:** Public demo page and interactive showroom. These figures are CI smoke-test measurements, not a production SLA or a substitute for real-device field measurements.

## Changes

- The public catalogue is imported from the same checked-in `data/catalog.json` file used by the server. Initial page rendering and control initialization no longer depend on a request to `/api/catalog`.
- Inventory remains a non-critical background request. Quote submissions, appointment availability/submissions, tracking and other API-backed actions still depend on the web service being awake.
- The 3D showroom module is loaded only after a visitor opens the showroom.
- The decorative hero WebGL is deferred until after the intro and skipped on coarse-pointer, data-saver and low-capability devices. The interactive 3D showroom remains available on supported mobile devices.
- Phones and constrained devices use a static luxury title card instead of the particle intro. Capable desktops use a shortened, lower-resolution, 30fps particle intro. The page marks its core content ready before optional catalogue enhancements finish, and detailed stone-preview canvases are generated only as their cards approach the viewport.
- Fingerprinted frontend chunks can be cached for repeat visits; the stable HTML and entrypoint remain revalidated.

## CI smoke measurements

Latest passing Playwright Chromium run (2026-12-06):

| Measurement | Desktop test context | Mobile test context |
|---|---:|---:|
| DOMContentLoaded | 192 ms | 376 ms |
| Initialized page ready | 221 ms | 424 ms |
| Initial JavaScript transfer | 33,340 bytes | 33,340 bytes |
| Initial `/api/catalog` request | None | None |

The browser checks also confirm that the showroom chunk is not requested before the showroom is opened, the mobile constrained-device path avoids loading the decorative hero / showroom chunks before use, and the mobile showroom can still be opened and navigated.

These numbers are one CI run against a local test server and Chromium. They do not measure Render's network path, real iPhone Safari, Android hardware, or a sleeping Render instance. Do not quote them as guaranteed visitor load times.

## Remaining performance limits

- The Render Free instance can sleep. The first request to an API endpoint after inactivity can still wait for the service to wake. Frontend code cannot remove that platform-level cold start.
- A real always-on hosting plan can reduce the service wake-up delay, but no plan or billing change has been made.
- WebGL performance varies substantially by device, browser, thermal state, graphics driver and available GPU. Automated SwiftShader rendering is useful for regression coverage but is not representative of hardware-accelerated frame rates.
- Physical-device testing on current iPhone Safari and Android browsers remains required before production acceptance.
- The demo still uses temporary JSON storage and is not approved for real customer information.

## Regression budgets

The Playwright suite fails if:
- Desktop or mobile page initialization exceeds 3 seconds in the local CI smoke environment.
- Mobile initial JavaScript transfer exceeds 100,000 bytes.
- Initial page setup requests `/api/catalog`.
- The showroom bundle is loaded before the visitor opens the showroom.
- Mobile loads decorative hero / showroom WebGL chunks before use.
- Existing desktop WebGL and mobile showroom interaction checks fail.
