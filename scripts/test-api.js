const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');
const fs = require('node:fs');

const root = path.resolve(__dirname, '..');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'umg-api-test-'));
const adminToken = 'test-admin-token-that-is-long-enough';
const inventoryToken = 'test-inventory-token-that-is-long-enough';
let server, base;

async function freePort() {
  return await new Promise((resolve, reject) => {
    const s = net.createServer();
    s.once('error', reject);
    s.listen(0, '127.0.0.1', () => {
      const port = s.address().port;
      s.close(err => err ? reject(err) : resolve(port));
    });
  });
}
async function waitReady(url, child) {
  for (let i = 0; i < 80; i++) {
    if (child.exitCode !== null) throw new Error('Test server exited before ready');
    try {
      const r = await fetch(url + '/api/healthz');
      if (r.ok) return;
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  throw new Error('Test server did not become ready');
}
const adminHeaders = { 'x-admin-token': adminToken, 'content-type': 'application/json' };

before(async () => {
  const port = await freePort();
  base = 'http://127.0.0.1:' + port;
  server = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, NODE_ENV: 'test', PORT: String(port), DATA_DIR: dataDir,
      ADMIN_TOKEN: adminToken, INVENTORY_SYNC_TOKEN: inventoryToken,
      BOOKING_NOTIFY_EMAIL: 'unverified@example.com', BOOKING_NOTIFY_PHONE: '+12125550123' },
    stdio: 'ignore'
  });
  await waitReady(base, server);
});

after(() => {
  if (server && server.exitCode === null) server.kill('SIGTERM');
  fs.rmSync(dataDir, { recursive: true, force: true });
});



test('API blocks cross-origin state-changing requests', async () => {
  const r = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json','origin':'https://attacker.example'}, body:JSON.stringify({name:'Test User',email:'test@example.com'}) });
  assert.equal(r.status, 403);
  const fetchMetadata = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json','sec-fetch-site':'cross-site'}, body:JSON.stringify({name:'Test User',email:'test@example.com'}) });
  assert.equal(fetchMetadata.status, 403);
});

test('API rejects non-JSON, malformed, primitive and oversized request bodies safely', async () => {
  const wrongType = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'text/plain'}, body:'name=attacker' });
  assert.equal(wrongType.status, 415);
  const primitive = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:'[]' });
  assert.equal(primitive.status, 400);
  const malformed = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:'{"name":' });
  assert.equal(malformed.status, 400);
  const oversized = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({message:'x'.repeat(5*1024*1024)}) });
  assert.equal(oversized.status, 413);
});

test('server rejects object coercion in customer text fields', async () => {
  const r = await fetch(base + '/api/appointments', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name:{toString:'malicious'},email:'valid@example.com'}) });
  assert.equal(r.status, 400);
});

test('public site exposes keyboard skip navigation and an honest demo data notice', async () => {
  const home = await fetch(base + '/');
  assert.equal(home.status, 200);
  const html = await home.text();
  assert.match(html, /class=\"skip-link\" href=\"#top\"/);
  assert.match(html, /href=\"\/privacy\">Demo data notice/);
  const notice = await fetch(base + '/privacy');
  assert.equal(notice.status, 200);
  const body = await notice.text();
  assert.match(body, /Do not submit real customer/);
  assert.match(body, /does not upload the room photo/);
  assert.match(body, /demo disclosure only/);
});

test('health and public catalog are available', async () => {
  const health = await fetch(base + '/api/healthz');
  assert.equal(health.status, 200);
  assert.equal(health.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(health.headers.get('x-frame-options'), 'DENY');
  assert.match(health.headers.get('content-security-policy') || '', /frame-ancestors 'none'/);
  assert.match(health.headers.get('content-security-policy') || '', /connect-src 'self' blob:/, 'blob: is required for local GLTF texture URLs');
  assert.equal(health.headers.get('x-powered-by'), null);
  assert.match(health.headers.get('x-request-id') || '', /^[0-9a-f-]{36}$/i);
  assert.equal((await health.json()).ok, true);
  const catalog = await fetch(base + '/api/catalog');
  assert.equal(catalog.status, 200);
  assert.ok((await catalog.json()).projects.length > 0);
});

test('admin endpoints reject missing token and accept valid token', async () => {
  assert.equal((await fetch(base + '/api/admin/appointments')).status, 401);
  const r = await fetch(base + '/api/admin/appointments', { headers: adminHeaders });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), []);
});

test('appointment validation, slot holds, status updates and release work', async () => {
  const d = new Date();
  d.setDate(d.getDate() + 2);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  const date = [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  const slots = await (await fetch(base + '/api/availability?date=' + date)).json();
  assert.ok(slots.slots.some(x => x.available), 'weekday should have an available appointment slot');
  const time = slots.slots.find(x => x.available).time;
  const body = { name: 'API Test Customer', email: 'test@example.com', phone: '+12125550123',
    project: 'countertops', date, time, message: 'Automated test only' };
  assert.equal((await fetch(base + '/api/appointments', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({...body,email:'bad'}) })).status, 400);
  const created = await fetch(base + '/api/appointments', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body) });
  assert.equal(created.status, 201);
  const booking = await created.json();
  assert.equal(booking.status, 'pending');
  const duplicate = await fetch(base + '/api/appointments', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body) });
  assert.equal(duplicate.status, 409);
  const adminList = await fetch(base + '/api/admin/appointments', { headers:adminHeaders });
  assert.equal((await adminList.json()).length, 1);
  const confirmed = await fetch(base + '/api/admin/appointments/' + booking.id, { method:'PATCH', headers:adminHeaders, body:JSON.stringify({status:'confirmed'}) });
  assert.equal(confirmed.status, 200);
  const declined = await fetch(base + '/api/admin/appointments/' + booking.id, { method:'PATCH', headers:adminHeaders, body:JSON.stringify({status:'declined'}) });
  assert.equal(declined.status, 200);
  const afterDecline = await fetch(base + '/api/availability?date=' + date);
  assert.equal((await afterDecline.json()).slots.find(x => x.time === time).available, true);
});

test('inventory sync requires token and updates public stock', async () => {
  const payload = { items: [{ id:'test-slab-1', name:'Test marble slab', quantity:2, unit:'slab', imageUrl:'' }] };
  const denied = await fetch(base + '/api/inventory/sync', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(payload) });
  assert.equal(denied.status, 401);
  const synced = await fetch(base + '/api/inventory/sync', { method:'POST', headers:{'content-type':'application/json','x-inventory-token':inventoryToken}, body:JSON.stringify(payload) });
  assert.equal(synced.status, 200);
  assert.equal((await synced.json()).count, 1);
  const stock = await (await fetch(base + '/api/inventory')).json();
  assert.equal(stock.items[0].name, 'Test marble slab');
  assert.equal(stock.items[0].quantity, 2);
});

test('owner backup export is protected and includes the operational data sets', async () => {
  assert.equal((await fetch(base + '/api/admin/backup')).status, 401);
  const response = await fetch(base + '/api/admin/backup', { headers: adminHeaders });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-disposition') || '', /attachment; filename="universal-marble-granite-backup-/);
  const backup = await response.json();
  assert.equal(backup.format, 'umg-owner-backup');
  assert.equal(backup.version, 1);
  assert.ok(Array.isArray(backup.quotes));
  assert.ok(Array.isArray(backup.appointments));
  assert.ok(Array.isArray(backup.inventory) || Array.isArray(backup.inventory.items));
  assert.ok(backup.stats && typeof backup.stats === 'object');
  assert.ok(backup.notificationSettings && typeof backup.notificationSettings === 'object');
});

test('owner backup restore rejects invalid files and restores data without replacing verified recipients', async () => {
  assert.equal((await fetch(base + '/api/admin/restore', {method:'POST',headers:{'content-type':'application/json'},body:'{}'})).status,401);
  const invalid = await fetch(base + '/api/admin/restore', {method:'POST',headers:adminHeaders,body:JSON.stringify({format:'wrong',version:1})});
  assert.equal(invalid.status,400);
  const current = await (await fetch(base + '/api/admin/backup', {headers:adminHeaders})).json();
  const restoredQuotes = current.quotes.concat([{id:'restore-fixture',name:'Restore fixture'}]);
  const response = await fetch(base + '/api/admin/restore', {method:'POST',headers:adminHeaders,body:JSON.stringify({...current,quotes:restoredQuotes,notificationSettings:{verifiedEmail:'attacker@example.com'}})});
  assert.equal(response.status,200);
  const result = await response.json();
  assert.equal(result.restored.quotes,restoredQuotes.length);
  assert.equal(result.notificationRecipientsPreserved,true);
  const quotes = await (await fetch(base + '/api/admin/quotes',{headers:adminHeaders})).json();
  assert.ok(quotes.some(q=>q.id==='restore-fixture'));
  const status = await (await fetch(base + '/api/admin/notification-status',{headers:adminHeaders})).json();
  assert.equal(status.staffEmailAddress,'');
});

test('analytics tracking writes valid stats for the admin dashboard', async () => {
  const tracked = await fetch(base + '/api/track', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({type:'room',id:'kitchen'}) });
  assert.equal(tracked.status, 204);
  const stats = await fetch(base + '/api/admin/stats', { headers:adminHeaders });
  assert.equal((await stats.json()).room.kitchen, 1);
});

test('notification recipient settings are admin-protected and require real provider verification', async () => {
  assert.equal((await fetch(base + '/api/admin/notification-status')).status, 401);
  const status = await fetch(base + '/api/admin/notification-status', { headers: adminHeaders });
  assert.equal(status.status, 200);
  const settings = await status.json();
  assert.equal(settings.staffEmail, false);
  assert.equal(settings.staffPhone, false);
  const badEmail = await fetch(base + '/api/admin/notification-recipient/email/request', { method:'POST', headers:adminHeaders, body:JSON.stringify({email:'not-an-email'}) });
  assert.equal(badEmail.status, 400);
  const emailNoSender = await fetch(base + '/api/admin/notification-recipient/email/request', { method:'POST', headers:adminHeaders, body:JSON.stringify({email:'staff@example.com'}) });
  assert.equal(emailNoSender.status, 503);
  const phoneNoSender = await fetch(base + '/api/admin/notification-recipient/phone/request', { method:'POST', headers:adminHeaders, body:JSON.stringify({phone:'+12125550123'}) });
  assert.equal(phoneNoSender.status, 503);
  const invalidVerify = await fetch(base + '/api/admin/notification-recipient/email/verify', { method:'POST', headers:adminHeaders, body:JSON.stringify({code:'123456'}) });
  assert.equal(invalidVerify.status, 400);
});

test('quote endpoint validates input and stores a valid request', async () => {
  // Three maximum-size (1 MB) photos produce a JSON payload larger than the old 4 MB parser limit.
  const pngBytes = Buffer.alloc(1024 * 1024); Buffer.from([137,80,78,71,13,10,26,10]).copy(pngBytes);
  const photoData = 'data:image/png;base64,' + pngBytes.toString('base64');
  const attachments = Array.from({length:3}, (_, i) => ({name:'test-' + i + '.png',type:'image/png',data:photoData}));
  const tooMany = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name:'API Test',email:'test@example.com',attachments:[{}, {}, {}, {}]}) });
  assert.equal(tooMany.status, 400);
  const spoofedPhoto = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name:'API Test',email:'test@example.com',attachments:[{name:'fake.png',type:'image/png',data:'data:image/png;base64,aGVsbG8='}]}) });
  assert.equal(spoofedPhoto.status, 400);
  const invalidArea = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name:'API Test',email:'test@example.com',area:100001}) });
  assert.equal(invalidArea.status, 400);
  const invalidZip = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name:'API Test',email:'test@example.com',zip:'ABCDE'}) });
  assert.equal(invalidZip.status, 400);
  const good = await fetch(base + '/api/quotes', { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify({name:'API Test',email:'test@example.com',project:'countertops',material:'Quartzite',area:68,timeline:'Within 1–3 months',zip:'11101',message:'Automated test only',attachments}) });
  assert.equal(good.status, 201);
  const list = await fetch(base + '/api/admin/quotes', { headers:adminHeaders });
  const saved = await list.json();
  const savedQuote = saved.find(q => q.name === 'API Test');
  assert.ok(savedQuote);
  assert.equal(savedQuote.attachments.length, 3);
  assert.equal(savedQuote.material, 'Quartzite');
  assert.equal(savedQuote.area, 68);
  assert.equal(savedQuote.timeline, 'Within 1–3 months');
  assert.equal(savedQuote.zip, '11101');
});

test('analytics key cardinality is bounded to prevent persistent stats-file growth', async () => {
  for (let i=0;i<100;i++) {
    const r=await fetch(base+'/api/track',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'cta',id:'bounded-'+i})});
    assert.equal(r.status,204);
  }
  const overflow=await fetch(base+'/api/track',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:'cta',id:'bounded-overflow'})});
  assert.equal(overflow.status,429);
});
test('inventory rejects duplicate IDs, unsafe image URLs and unsupported statuses', async () => {
  const headers={...adminHeaders};
  const put=items=>fetch(base+'/api/admin/inventory',{method:'PUT',headers,body:JSON.stringify({items})});
  const baseItem={id:'safe-1',name:'Safe slab',quantity:1,status:'available',imageUrl:''};
  assert.equal((await put([baseItem,{...baseItem}])).status,400);
  assert.equal((await put([{...baseItem,imageUrl:'javascript:alert(1)'}])).status,400);
  assert.equal((await put([{...baseItem,imageUrl:'https://user:pass@example.com/slab.jpg'}])).status,400);
  assert.equal((await put([{...baseItem,status:'mystery'}])).status,400);
  assert.equal((await put([baseItem])).status,200);
});


test('simultaneous appointment requests for the same slot cannot both be accepted on one instance', async () => {
  const d = new Date();
  d.setDate(d.getDate() + 3);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  const date = [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
  const slots = await (await fetch(base + '/api/availability?date=' + date)).json();
  const time = slots.slots.find(x => x.available).time;
  const payload = { name:'Concurrent Test Customer', email:'concurrent@example.com', phone:'+12125550123',
    project:'countertops', date, time, message:'Automated concurrency test only' };
  const responses = await Promise.all(Array.from({length:5}, () => fetch(base + '/api/appointments', {
    method:'POST', headers:{'content-type':'application/json','x-forwarded-for':'203.0.113.42'}, body:JSON.stringify(payload)
  })));
  assert.equal(responses.filter(r => r.status === 201).length, 1);
  assert.equal(responses.filter(r => r.status === 409).length, 4);
});


test('Resend HTTPS sender is recognized without SMTP credentials', async () => {
  const port = await freePort();
  const isolatedDir = fs.mkdtempSync(path.join(os.tmpdir(), 'umg-resend-test-'));
  const child = spawn(process.execPath, ['server.js'], {
    cwd: root,
    env: { ...process.env, NODE_ENV: 'test', PORT: String(port), DATA_DIR: isolatedDir,
      ADMIN_TOKEN: adminToken, RESEND_API_KEY: 're_test_key_not_a_real_secret',
      SMTP_FROM: 'Universal Marble & Granite <notifications@example.com>', EMAIL_REPLY_TO: 'owner@gmail.com' },
    stdio: 'ignore'
  });
  const url = 'http://127.0.0.1:' + port;
  try {
    await waitReady(url, child);
    const response = await fetch(url + '/api/admin/notification-status', { headers: adminHeaders });
    assert.equal(response.status, 200);
    const status = await response.json();
    assert.equal(status.email, true);
    assert.equal(status.emailProvider, 'resend');
    assert.equal(status.replyTo, 'owner@gmail.com');
    assert.equal(status.staffEmail, false);
  } finally {
    if (child.exitCode === null) {
      child.kill('SIGTERM');
      await new Promise(resolve => { child.once('exit', resolve); setTimeout(resolve, 1500).unref(); });
    }
    fs.rmSync(isolatedDir, { recursive: true, force: true });
  }
});

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]