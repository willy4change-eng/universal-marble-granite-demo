# Frontend Performance Notes

**Scope:** Public demo page and interactive showroom. These figures are CI smoke-test measurements, not a production SLA or a substitute for real-device field measurements.

## Changes

- The public catalogue is imported from the same checked-in `data/catalog.json` file used by the server. Initial page rendering and control initialization no longer depend on a request to `/api/catalog`.
- Inventory remains a non-critical background request. Quote submissions, appointment availability/submissions, tracking and other API-backed actions still depend on the web service being awake.
- The 3D showroom module is loaded only after a visitor opens the showroom.
- The decorative hero WebGL is deferred until after the intro and skipped on coarse-pointer, data-saver and low-capability devices. The interactive 3D showroom remains available on supported mobile devices.
- Phones and constrained devices use a static luxury title card instead of the particle intro. Capable desktops use a shortened, lower-resolution, 30fps particle intro. The page marks its core content ready before optional catalogue enhancements finish, and detailed stone-preview canvases are generated only as their cards approach the viewport.
- Google Fonts are requested after `DOMContentLoaded`, not as a render-blocking stylesheet. Text uses Georgia / system fallbacks until the display fonts arrive.
- The mobile showroom uses a low-power WebGL preference, skips the PMREM environment bake, caps rendering at 30fps, lowers render resolution and anisotropy, removes costly bump-map sampling, and uses 160px procedural texture maps. Materials used only in the kitchen, spa and living rooms are created when a visitor first enters those rooms rather than during initial gallery setup.
- Fingerprinted frontend chunks can be cached for repeat visits; the stable HTML and entrypoint remain revalidated.

## CI smoke measurements

Latest passing Playwright Chromium run (2026-12-06):

| Measurement | Desktop test context | Mobile test context |
|---|---:|---:|
| DOMContentLoaded | 97 ms | 217 ms |
| Application-ready mark | 97 ms | 217 ms |
| Initial JavaScript transfer | 34,379 bytes | 34,379 bytes |
| Initial `/api/catalog` request | None | None |

The browser checks also confirm that the showroom chunk is not requested before the showroom is opened, the mobile constrained-device path avoids loading the decorative hero / showroom chunks before use, and the mobile showroom can still be opened and navigated.

The latest CI run took about 19.2 seconds to initialize the mobile showroom and 7.3 seconds for the desktop test context. Those are headless CI WebGL measurements, not estimates for a real phone or desktop GPU; the software-rendered test environment can be highly variable. The mobile browser test uses a generous startup ceiling to validate that the room eventually initializes, not to certify a hardware frame rate or startup SLA.

The `umg-page-ready` measurement is the application's core initialization mark after its initial content / control setup; it is not a browser Time-to-Interactive metric and does not include completion of the decorative intro or later optional assets. The short intro remains visible until its animation finishes or the visitor dismisses it.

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
