const { chromium } = require('playwright');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const net = require('node:net');

const root = __dirname;
const adminToken = process.env.QA_ADMIN_TOKEN || 'qa-only-token-that-is-long-enough-for-tests';
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'umg-browser-qa-'));
let server;
let browser;
let serverOutput = '';

async function freePort() {
  return new Promise((resolve, reject) => {
    const listener = net.createServer();
    listener.once('error', reject);
    listener.listen(0, '127.0.0.1', () => {
      const port = listener.address().port;
      listener.close(error => error ? reject(error) : resolve(port));
    });
  });
}

async function waitReady(url) {
  for (let attempt = 0; attempt < 100; attempt++) {
    if (server && server.exitCode !== null) throw new Error('QA server exited before becoming ready.');
    try {
      const response = await fetch(url + '/api/healthz');
      if (response.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('QA server did not become ready.');
}

async function waitForShowroomFade(page, label) {
  try {
    await page.locator('#sr-fade.on').waitFor({ state: 'detached', timeout: 60000 });
  } catch (error) {
    const state = await page.evaluate(() => {
      const wrap = document.querySelector('#sr-wrap');
      const fade = document.querySelector('#sr-fade');
      const loader = document.querySelector('#sr-loading');
      const canvas = document.querySelector('#sr-stage');
      const gl = canvas && (canvas.getContext('webgl2') || canvas.getContext('webgl'));
      return {
        hidden: document.hidden,
        visibility: document.visibilityState,
        wrapOpen: !!wrap?.classList.contains('open'),
        fadeExists: !!fade,
        fadeClass: fade?.className || null,
        loaderClass: loader?.className || null,
        roomName: document.querySelector('#sr-roomName')?.textContent || null,
        canvasSize: canvas ? [canvas.width, canvas.height] : null,
        webglContextLost: gl ? gl.isContextLost() : null,
        showroomState: window.__UMG_QA_STATE || null
      };
    });
    console.error('SHOWROOM_FADE_TIMEOUT', label, JSON.stringify(state));
    throw error;
  }
}

async function main() {
  const port = await freePort();
  const base = 'http://127.0.0.1:' + port;
  server = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: {
      ...process.env,
      NODE_ENV: 'test',
      PORT: String(port),
      DATA_DIR: dataDir,
      ADMIN_TOKEN: adminToken,
      // Never let CI inherit real provider credentials and send messages to QA fixtures.
      SMTP_HOST: '',
      SMTP_FROM: '',
      SMTP_USER: '',
      SMTP_PASS: '',
      TWILIO_ACCOUNT_SID: '',
      TWILIO_AUTH_TOKEN: '',
      TWILIO_API_KEY: '',
      TWILIO_API_SECRET: '',
      TWILIO_FROM: ''
    },
    stdio: ['ignore', 'pipe', 'pipe']
  });
    server.stdout.on('data', chunk => { serverOutput = (serverOutput + chunk).slice(-6000); });
  server.stderr.on('data', chunk => { serverOutput = (serverOutput + chunk).slice(-6000); });
  await waitReady(base);

  browser = await chromium.launch({
    headless: true,
    // CI uses Playwright's pinned Chromium; local developers may point at an
    // already-installed Chrome to avoid downloading a second browser build.
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    args: [
      '--no-sandbox',
      '--disable-dev-shm-usage',
      '--enable-webgl',
      '--ignore-gpu-blocklist',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--disable-features=Vulkan'
    ]
  });

  const errors = [];
  const httpErrors = [];
  const pageRequests = [];
  const page = await browser.newPage({ viewport: { width: 1440, height: 950 } });
  page.on('request', request => pageRequests.push(request.url()));
  page.setDefaultTimeout(15000);
  page.setDefaultNavigationTimeout(45000);
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.addInitScript(() => {
    window.__UMG_QA = true;
    // Keep the desktop smoke path on the high-capability renderer; the separate
    // mobile context intentionally exercises the constrained-device fallback.
    Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 8 });
    Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 8 });
  });
  page.on('pageerror', error => { errors.push(error.message); console.error('BROWSER_PAGE_ERROR', error.message); });
  page.on('console', message => { if (message.type() === 'error') { errors.push('desktop console: '+message.text()); console.error('BROWSER_CONSOLE_ERROR', message.text()); } else if (message.text().includes('UMG_ROOM_BUILD_MS') || message.text().includes('UMG_ROOM_GEOMETRY') || message.text().includes('UMG_RENDER_STATS') || message.text().includes('UMG_SHADER_PREPARE_MS') || message.text().includes('UMG_BOOT_STEP')) console.log('SHOWROOM_PERF', message.text()); });
  page.on('response', response => {
    if (response.url().startsWith(base) && response.status() >= 400) {
      httpErrors.push(response.status() + ' ' + response.url());
    }
  });

  await page.goto(base + '/', { waitUntil: 'domcontentloaded' });
  // Exercise the skip control before the deliberately short cinematic intro
  // completes on its own; then measure the ready page independently.
  // Exercise the intro's keyboard skip path immediately. The pointer target
  // intentionally becomes non-interactive during its final fade-out.
  await page.waitForFunction(() => {
    const intro = document.querySelector('#intro');
    return intro?.classList.contains('off') || typeof document.querySelector('#skip')?.onclick === 'function';
  }, null, { timeout: 8000 });
  const introAlreadyOff = await page.locator('#intro').evaluate(element => element.classList.contains('off'));
  if (!introAlreadyOff) {
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.querySelector('#intro')?.classList.contains('off'), null, { timeout: 5000 });
  }
  console.log('INTRO_DISMISS_RESPONSIVE_OK');
  await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 5000 });
  const initialMetrics = await page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const scripts = performance.getEntriesByType('resource').filter(entry => /\.js(?:$|\?)/.test(entry.name));
    return {
      domContentLoadedMs: Math.round(nav?.domContentLoadedEventEnd || 0),
      jsResourceCount: scripts.length,
      jsTransferBytes: scripts.reduce((sum, entry) => sum + (entry.transferSize || 0), 0),
      catalogApiRequested: performance.getEntriesByType('resource').some(entry => entry.name.includes('/api/catalog'))
    };
  });
  initialMetrics.pageReadyWallMs = await page.evaluate(() => Math.round(performance.getEntriesByName('umg-page-ready')[0]?.startTime || 0));
  console.log('INITIAL_PAGE_PERFORMANCE', JSON.stringify(initialMetrics));
  if (initialMetrics.pageReadyWallMs > 3000) throw new Error('Page did not become interactive within the 3-second smoke-test budget.');
  if (initialMetrics.catalogApiRequested || pageRequests.some(url => url.includes('/api/catalog'))) {
    throw new Error('Public page initialization must not wait for the API catalogue endpoint.');
  }
  console.log('PAGE_INIT_API_INDEPENDENT_OK');
  if (pageRequests.some(url => /\/chunks\/showroom-/.test(url))) {
    throw new Error('The 3D showroom module must remain unloaded until a visitor opens the showroom.');
  }
  console.log('SHOWROOM_MODULE_LAZY_LOAD_OK');
  await page.waitForFunction(() => {
    const canvas = document.querySelector('#bg');
    return canvas && canvas.width > innerWidth * .8 && canvas.height > innerHeight * .8;
  }, null, { timeout: 10000 });
  const heroCanvas = await page.locator('#bg').evaluate(canvas => ({
    width: canvas.width,
    height: canvas.height,
    webgl: !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  }));
  if (!heroCanvas.width || !heroCanvas.height || !heroCanvas.webgl) throw new Error('Hero WebGL canvas did not initialize.');
  console.log('HERO_CANVAS', JSON.stringify(heroCanvas));

  const desktopShowroomButton = page.locator('[data-showroom="section"]');
  if (!(await desktopShowroomButton.isVisible())) throw new Error('Desktop showroom entry control is not visible.');
  await desktopShowroomButton.evaluate(button => button.click());
  await page.waitForFunction(() => document.querySelector('#sr-wrap').classList.contains('open'));
  await page.waitForFunction(() => document.querySelectorAll('#sr-rooms button').length >= 3, null, { timeout: 15000 });
  await page.waitForFunction(() => { const loader = document.querySelector('#sr-loading'); return !loader || !loader.classList.contains('show'); }, null, { timeout: 45000 });
  await waitForShowroomFade(page, 'desktop');
  const roomButtons = page.locator('#sr-rooms button');
  const roomLabels = await roomButtons.allTextContents();
  if (!roomLabels.some(label => /kitchen/i.test(label))) throw new Error('Kitchen room control is missing.');
  await roomButtons.filter({ hasText: 'Kitchen' }).click();
  await page.waitForFunction(() => document.querySelector('#sr-roomName').textContent.toLowerCase().includes('kitchen'), null, { timeout: 45000 });
  await waitForShowroomFade(page, 'desktop-kitchen');
  console.log('ROOM_KITCHEN', await page.locator('#sr-roomName').innerText());
  await roomButtons.filter({ hasText: 'Bathroom' }).click();
  await page.waitForFunction(() => /bath|vanit/i.test(document.querySelector('#sr-roomName').textContent), null, { timeout: 45000 });
  await waitForShowroomFade(page, 'desktop-bathroom');
  console.log('ROOM_BATHROOM', await page.locator('#sr-roomName').innerText());
  const armchairResponsePromise=page.waitForResponse(response=>new URL(response.url()).pathname==='/models/oak-leather-armchair.glb',{timeout:12000});
  const sofaResponsePromise=page.waitForResponse(response=>new URL(response.url()).pathname==='/models/haven-sofa.glb',{timeout:12000});
  await roomButtons.filter({ hasText: /Living/ }).click();
  await page.waitForFunction(() => /living/i.test(document.querySelector('#sr-roomName').textContent), null, { timeout: 45000 });
  const [armchairResponse,sofaResponse]=await Promise.all([armchairResponsePromise,sofaResponsePromise]);
  if(!armchairResponse.ok()||!sofaResponse.ok())throw new Error('Desktop living-room furniture assets did not load successfully.');
  await waitForShowroomFade(page, 'desktop-living');
  console.log('ROOM_LIVING', await page.locator('#sr-roomName').innerText());
  console.log('DESKTOP_FURNITURE_ASSETS_OK',armchairResponse.status(),sofaResponse.status());
  await page.locator('#sr-closeSr').click();
  await page.waitForFunction(() => { const wrap = document.querySelector('#sr-wrap'); return !wrap.classList.contains('open') && getComputedStyle(wrap).visibility === 'hidden' && !document.body.classList.contains('lock'); }, null, { timeout: 25000 });

  await page.evaluate(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    document.querySelector('#replay').scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  await page.waitForTimeout(1000);
  const reducedMotion = await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  console.log('PREFERS_REDUCED_MOTION', reducedMotion);
  await page.evaluate(() => {
    window.__UMG_QA_REPLAY_ON_SEEN = false;
    const intro = document.querySelector('#intro');
    new MutationObserver(() => {
      if (intro.classList.contains('on')) window.__UMG_QA_REPLAY_ON_SEEN = true;
    }).observe(intro, { attributes: true, attributeFilter: ['class'] });
  });
  console.log('REPLAY_LINK_BEFORE', await page.locator('#replay').evaluate(link => { const rect=link.getBoundingClientRect(); const top=document.elementFromPoint(rect.left+rect.width/2,rect.top+rect.height/2); return { visible: !!(link.offsetWidth || link.offsetHeight), introClass: document.querySelector('#intro').className, bodyClass: document.body.className, hash: location.hash, handlerHit: window.__UMG_QA_REPLAY_HANDLER || false, topElement: top?.tagName, topId: top?.id, topClass: top?.className, pointerEvents: getComputedStyle(link).pointerEvents }; }));
  await page.locator('#replay').evaluate(link => link.click());
  if (reducedMotion) {
    await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 5000 });
    console.log('INTRO_REPLAY_REDUCED_MOTION_OK');
  } else {
    // CI's software-rendered canvas can complete the full intro before a
    // later assertion runs. Observe the transient .on state rather than
    // requiring it to remain present after the animation has finished.
    await page.waitForFunction(() => window.__UMG_QA_REPLAY_ON_SEEN === true, null, { timeout: 15000 });
    if (await page.locator('#intro').evaluate(el => el.classList.contains('on'))) {
      await page.locator('#skip').evaluate(button => button.click());
    }
    await page.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 15000 });
    console.log('INTRO_REPLAY_OK');
  }
  console.log('DESKTOP_FLOW_COMPLETE');

  // Disable smooth scrolling in the automation viewport so Playwright's
  // stability checks do not wait on a deliberately animated page scroll.
  await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  for (const id of ['work', 'stone', 'showroom', 'appointments', 'visit']) {
    await page.locator('#' + id).evaluate(el => el.scrollIntoView({ behavior:'instant', block:'start' }));
  }
  await page.locator('#stone').evaluate(el => el.scrollIntoView({ behavior:'instant', block:'start' }));
  await page.waitForFunction(() => document.querySelectorAll('.sw canvas[data-stone-rendered="true"]').length >= 6, null, { timeout: 5000 });
  console.log('DESKTOP_STONE_PREVIEWS_LAZY_RENDERED');
  await page.evaluate(() => scrollTo(0, 0));
  // Stop the desktop hero / WebGL render loop before exercising the mobile
  // context so two simultaneous scenes do not distort the mobile smoke budget.
  await page.close();
  console.log('DESKTOP_PAGE_CLOSED_BEFORE_MOBILE');
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const mobileRequests = [];
  mobile.on('request', request => mobileRequests.push(request.url()));
  await mobile.addInitScript(() => { window.__UMG_QA = true; });
  mobile.setDefaultTimeout(15000);
  mobile.setDefaultNavigationTimeout(45000);
  mobile.on('pageerror', error => { errors.push('mobile: ' + error.message); console.error('MOBILE_PAGE_ERROR', error.message); });
  mobile.on('console', message => { if (message.type() === 'error') { errors.push('mobile console: '+message.text()); console.error('MOBILE_CONSOLE_ERROR', message.text()); } else if (message.text().includes('UMG_BOOT_STEP') || message.text().includes('UMG_ROOM_BUILD_MS') || message.text().includes('UMG_SHADER_PREPARE_MS')) console.log('MOBILE_SHOWROOM_PERF', message.text()); });
  await mobile.goto(base + '/', { waitUntil: 'domcontentloaded' });
  // The mobile intro is decorative; isolate showroom QA from its animation
  // after the actual page-ready mark has been reached.
  await mobile.waitForFunction(() => document.body.classList.contains('ready'), null, { timeout: 5000 });
  await mobile.evaluate(() => { document.querySelector('#intro')?.classList.add('off'); document.body.classList.remove('lock'); });
  await mobile.waitForFunction(() => {const c=document.querySelector('#bg');return c?.width>0&&c.style.width===innerWidth+'px'&&c.height>200;}, null, { timeout: 5000 });
  const mobileMetrics = await mobile.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const scripts = performance.getEntriesByType('resource').filter(entry => /\.js(?:$|\?)/.test(entry.name));
    return {
      domContentLoadedMs: Math.round(nav?.domContentLoadedEventEnd || 0),
      jsResourceCount: scripts.length,
      jsTransferBytes: scripts.reduce((sum, entry) => sum + (entry.transferSize || 0), 0),
      catalogApiRequested: performance.getEntriesByType('resource').some(entry => entry.name.includes('/api/catalog'))
    };
  });
  mobileMetrics.pageReadyWallMs = await mobile.evaluate(() => Math.round(performance.getEntriesByName('umg-page-ready')[0]?.startTime || 0));
  console.log('MOBILE_PAGE_PERFORMANCE', JSON.stringify(mobileMetrics));
  if (mobileMetrics.pageReadyWallMs > 3000 || mobileMetrics.jsTransferBytes > 100000 || mobileMetrics.catalogApiRequested) {
    throw new Error('Mobile first-page performance budget was exceeded.');
  }
  if (mobileRequests.some(url => /\/chunks\/(?:hero3d|showroom)-/.test(url))) {
    throw new Error('Decorative hero and 3D showroom modules should not load on a constrained mobile device before showroom use.');
  }
  console.log('MOBILE_PAGE_READY_AND_LAZY_MODULES_OK');
  const mobileGlobe=await mobile.evaluate(()=>{const canvas=document.querySelector('#bg');const ctx=canvas?.getContext('2d');return {width:canvas?.width||0,height:canvas?.height||0,context:ctx?'2d':'unavailable',opacity:getComputedStyle(canvas).opacity};});
  console.log('MOBILE_GLOBE_READY',JSON.stringify(mobileGlobe));
  if(!mobileGlobe.width||!mobileGlobe.height||mobileGlobe.context!=='2d')throw new Error('The optimized mobile globe did not initialize.');
  await mobile.screenshot({path:path.join(root,'docs/evidence/mobile-globe-2026-12-06.png'),fullPage:false});
  for(const width of [360,390,430]){
    await mobile.setViewportSize({width,height:844});
    const mobileWidth=await mobile.evaluate(()=>({viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth}));
    console.log('MOBILE_WIDTH',width,JSON.stringify(mobileWidth));
    if(mobileWidth.document>mobileWidth.viewport+1)throw new Error('Mobile page has horizontal overflow at '+width+'px.');
  }
  await mobile.setViewportSize({width:390,height:844});
  console.log('MOBILE_WIDTH_OK');
  const mobileNav = mobile.locator('.nav nav');
  const navBefore = await mobileNav.evaluate(nav => ({ clientWidth:nav.clientWidth, scrollWidth:nav.scrollWidth, overflowX:getComputedStyle(nav).overflowX }));
  if (navBefore.scrollWidth > navBefore.clientWidth + 1 && !['auto','scroll'].includes(navBefore.overflowX)) throw new Error('Mobile navigation links are clipped without a horizontal scroll affordance.');
  await mobileNav.evaluate(nav => { nav.scrollLeft = nav.scrollWidth; });
  const visitLinkVisible = await mobileNav.locator('a[href="#visit"]').evaluate(link => {
    const nav = link.closest('nav'), linkRect = link.getBoundingClientRect(), navRect = nav.getBoundingClientRect();
    return linkRect.left >= navRect.left - 1 && linkRect.right <= navRect.right + 1;
  });
  if (!visitLinkVisible) throw new Error('The final mobile navigation link cannot be scrolled fully into view.');
  await mobileNav.evaluate(nav => { nav.scrollLeft = 0; });
  console.log('MOBILE_NAVIGATION_SCROLL_REACHABLE_OK', JSON.stringify(navBefore));
  const mobileShowroomButton = mobile.locator('[data-showroom="section"]');
  if (!(await mobileShowroomButton.isVisible())) throw new Error('Mobile showroom entry control is not visible.');
  await mobileShowroomButton.evaluate(button => button.click());
  await mobile.waitForFunction(() => document.querySelector('#sr-wrap').classList.contains('open'));
  console.log('MOBILE_SHOWROOM_OPEN');
  // Headless Chromium may use SwiftShader rather than a phone GPU. Keep a
  // generous startup ceiling so this test measures the real path without
  // treating software-renderer initialization variance as an app hang.
  await mobile.waitForFunction(() => document.querySelectorAll('#sr-rooms button').length >= 3, null, { timeout: 30000 });
  await mobile.waitForFunction(() => { const loader = document.querySelector('#sr-loading'); return !loader || !loader.classList.contains('show'); }, null, { timeout: 30000 });
  const mobileGpu = await mobile.evaluate(() => {
    const canvas=document.querySelector('#sr-stage'),gl=canvas&&(canvas.getContext('webgl2')||canvas.getContext('webgl'));
    return gl?.getParameter(gl.RENDERER)||'unavailable';
  });
  console.log('MOBILE_WEBGL_RENDERER', mobileGpu);
  await waitForShowroomFade(mobile, 'mobile');
  if (!(await mobile.locator('#sr-stage').isVisible())) throw new Error('Mobile 3D showroom stage is not visible.');
  await mobile.screenshot({path:path.join(root,'docs/evidence/mobile-showroom-2026-12-06.png'),fullPage:false});
  await mobile.locator('#sr-rooms button[data-room="living"]').evaluate(button=>button.click());
  await mobile.waitForFunction(() => /living/i.test(document.querySelector('#sr-roomName').textContent), null, { timeout: 45000 });
  await waitForShowroomFade(mobile, 'mobile-living');
  if(mobileRequests.some(url=>url.includes('/models/oak-leather-armchair.glb')||url.includes('/models/haven-sofa.glb')))throw new Error('Mobile should keep procedural furniture and avoid desktop GLB downloads.');
  console.log('MOBILE_PROCEDURAL_FURNITURE_FALLBACK_OK');
  await mobile.locator('#sr-closeSr').click();
  await mobile.waitForFunction(() => { const wrap = document.querySelector('#sr-wrap'); return !wrap.classList.contains('open') && getComputedStyle(wrap).visibility === 'hidden' && !document.body.classList.contains('lock'); }, null, { timeout: 10000 });
  console.log('MOBILE_SHOWROOM_OPEN_CLOSE_OK');
  await mobile.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
  for (const id of ['work', 'stone', 'showroom', 'surface-studio', 'appointments', 'visit']) {
    await mobile.locator('#' + id).evaluate(el => el.scrollIntoView({ behavior:'instant', block:'start' }));
  }
  await mobile.locator('#surface-studio').evaluate(el=>{document.documentElement.style.scrollBehavior='auto';window.scrollTo(0,el.getBoundingClientRect().top+scrollY);});
  const studioClearance=await mobile.evaluate(()=>{const heading=document.querySelector('#surface-studio .head').getBoundingClientRect(),nav=document.querySelector('.nav').getBoundingClientRect();return {headingTop:Math.round(heading.top),navBottom:Math.round(nav.bottom),clear:heading.top>=nav.bottom+8};});
  console.log('MOBILE_SURFACE_STUDIO_CLEARANCE',JSON.stringify(studioClearance));
  if(!studioClearance.clear)throw new Error('Surface Studio heading is obscured by the mobile navigation.');
  await mobile.locator('#stone').evaluate(el => el.scrollIntoView({ behavior:'instant', block:'start' }));
  await mobile.waitForFunction(() => document.querySelectorAll('.sw canvas[data-stone-rendered="true"]').length >= 1, null, { timeout: 5000 });
  console.log('MOBILE_STONE_PREVIEW_LAZY_RENDERED');
  await mobile.close();
  console.log('MOBILE_SCROLL_AND_CLOSE_COMPLETE');

  const operations = await browser.newPage();
  operations.setDefaultTimeout(15000);
  operations.setDefaultNavigationTimeout(45000);
  operations.on('pageerror', error => errors.push('operations: ' + error.message));
  await operations.goto(base + '/operations', { waitUntil: 'domcontentloaded' });
  console.log('OPERATIONS_PAGE_READY');
  await operations.locator('#token').fill(adminToken);
  await operations.locator('#connect').click();
  await operations.waitForFunction(() => !document.querySelector('#app').hidden, null, { timeout: 10000 });
  console.log('OPERATIONS_CONNECTED');
  for (const selector of ['#staffEmail', '#staffPhone', '#verifyEmailCode', '#verifyPhoneCode']) {
    if (!(await operations.locator(selector).isVisible())) throw new Error('Operations recipient control is missing: ' + selector);
  }
  await operations.locator('#staffEmail').fill('qa@example.com');
  await operations.locator('#requestEmailCode').click();
  await operations.waitForFunction(() => document.querySelector('#emailRecipientMsg').textContent.includes('Configure an email sender'));
  await operations.locator('#staffPhone').fill('+12125550123');
  await operations.locator('#requestPhoneCode').click();
  await operations.waitForFunction(() => document.querySelector('#phoneRecipientMsg').textContent.includes('Could not send verification SMS'));
  await operations.locator('#testNotifications').click();
  await operations.waitForFunction(() => document.querySelector('#testResult').textContent.includes('No notification sender'));
  console.log('OPERATIONS_DASHBOARD_AND_PROVIDER_GATES_OK');

  if (errors.length || httpErrors.length) {
    throw new Error('Browser QA failures. Page errors: ' + JSON.stringify(errors) + '; HTTP errors: ' + JSON.stringify(httpErrors));
  }
  console.log('PAGE_ERRORS', JSON.stringify(errors));
  console.log('HTTP_ERRORS', JSON.stringify(httpErrors));
  console.log('BROWSER_QA_PASSED');
  console.log('CLOSING_OPERATIONS_PAGE');
  await operations.close();
  console.log('OPERATIONS_PAGE_CLOSED');
  console.log('CLOSING_DESKTOP_PAGE');
  await page.close();
  console.log('DESKTOP_PAGE_CLOSED');
}

main().catch(error => {
  console.error(error.stack || error);
  if (server && server.exitCode === null) {
    console.error('QA server output:', serverOutput);
  }
  process.exitCode = 1;
}).finally(async () => {
  if (browser) { console.log('QA_BROWSER_CLOSE_BEGIN'); await browser.close().catch(error => console.error('QA_BROWSER_CLOSE_ERROR', error.message)); console.log('QA_BROWSER_CLOSE_DONE'); }
  if (server && server.exitCode === null) {
    console.log('QA_SERVER_STOP_BEGIN');
    server.kill('SIGTERM');
    await new Promise(resolve => {
      const timeout = setTimeout(() => {
        if (server.exitCode === null) server.kill('SIGKILL');
        resolve();
      }, 5000);
      server.once('exit', () => { clearTimeout(timeout); resolve(); });
    });
  }
  fs.rmSync(dataDir, { recursive: true, force: true });
  console.log('QA_CLEANUP_DONE');
});

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]