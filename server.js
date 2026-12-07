const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const DATA_DIR = path.resolve(process.env.DATA_DIR || path.join(ROOT, 'data'));
fs.mkdirSync(DATA_DIR, { recursive: true });
const CATALOG = path.join(ROOT, 'data', 'catalog.json');
const QUOTES = path.join(DATA_DIR, 'quotes.json');
const STATS = path.join(DATA_DIR, 'stats.json');
const BOOKINGS = path.join(DATA_DIR, 'bookings.json');
const INVENTORY = path.join(DATA_DIR, 'inventory.json');
const NOTIFY_SETTINGS = path.join(DATA_DIR, 'notification-settings.json');
if (process.env.NODE_ENV === 'production' && (!process.env.ADMIN_TOKEN || process.env.ADMIN_TOKEN.length < 32)) throw new Error('ADMIN_TOKEN must be configured in production and contain at least 32 characters.');
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || crypto.randomBytes(32).toString('hex');
const PROVIDER_TIMEOUT_MS = Math.max(1000, Math.min(30000, Number(process.env.PROVIDER_TIMEOUT_MS || 10000)));
const catalog = JSON.parse(fs.readFileSync(CATALOG, 'utf8'));
const readJson = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { if (e.code === 'ENOENT') return d; throw e; } };
const writeJson = (f, o) => { const t = f + '.' + process.pid + '.' + crypto.randomUUID() + '.tmp'; fs.writeFileSync(t, JSON.stringify(o, null, 2), { mode: 0o600 }); fs.renameSync(t, f); };
for (const [f, d] of [[QUOTES, []], [STATS, {room:{},stone:{},cta:{}}], [BOOKINGS, []], [INVENTORY, []]]) if (!fs.existsSync(f)) writeJson(f, d);

const app = express();
app.disable('x-powered-by');
// Correlate requests without recording customer data, query strings, tokens, or IP addresses.
app.use((req,res,next)=>{
  req.requestId=crypto.randomUUID();
  const started=Date.now();
  res.set('X-Request-Id',req.requestId);
  res.on('finish',()=>console.log(JSON.stringify({level:'info',event:'http_request',requestId:req.requestId,method:req.method,path:req.path,status:res.statusCode,durationMs:Date.now()-started})));
  next();
});
// Render terminates TLS at its edge proxy; trust only the directly connected proxy hop.
app.set('trust proxy', 1);
app.use((req,res,next)=>{
  res.set({
    'X-Content-Type-Options':'nosniff',
    'Referrer-Policy':'strict-origin-when-cross-origin',
    'X-Frame-Options':'DENY',
    'X-Permitted-Cross-Domain-Policies':'none',
    'X-DNS-Prefetch-Control':'off',
    'Cross-Origin-Resource-Policy':'same-origin',
    'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
    'Content-Security-Policy':"default-src 'self'; base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; media-src 'self' blob: https:; connect-src 'self' blob:; worker-src 'self' blob:"
  });
  if(req.secure)res.set('Strict-Transport-Security','max-age=31536000; includeSubDomains');
  next();
});
app.use(express.json({limit:'5mb',strict:true,type:'application/json'}));
// All API writes use JSON objects. Reject alternate encodings and primitive/array bodies
// before route handlers can accidentally coerce attacker-controlled values.
app.use('/api',(req,res,next)=>{
  if(!['POST','PUT','PATCH','DELETE'].includes(req.method))return next();
  if(!req.is('application/json'))return res.status(415).json({error:'Content-Type must be application/json.'});
  if(!req.body||typeof req.body!=='object'||Array.isArray(req.body)||Object.getPrototypeOf(req.body)!==Object.prototype)return res.status(400).json({error:'Request body must be a JSON object.'});
  next();
});
app.use('/api',(req,res,next)=>{
  if(!['POST','PUT','PATCH','DELETE'].includes(req.method))return next();
  const origin=req.get('origin');
  if(origin){
    let parsed;
    try{parsed=new URL(origin);}catch{return res.status(403).json({error:'Cross-origin request rejected.'});}
    const expected=req.protocol+'://'+req.get('host');
    if(parsed.origin!==expected)return res.status(403).json({error:'Cross-origin request rejected.'});
  }
  if(req.get('sec-fetch-site')==='cross-site')return res.status(403).json({error:'Cross-site request rejected.'});
  next();
});
const hits = new Map();
const limit = (max, ms) => (req,res,next) => { const k=req.ip+req.path, now=Date.now(); const a=(hits.get(k)||[]).filter(t=>now-t<ms); if(hits.size>5000)for(const [key,v] of hits)if(!v.length||now-v[v.length-1]>120000)hits.delete(key); if(a.length>=max)return res.status(429).json({error:'Too many requests. Please try again shortly.'});a.push(now);hits.set(k,a);next(); };
const adminAttempts = new Map();
function adminThrottle(req,res,next){
  const key=req.ip||req.socket.remoteAddress||'unknown',now=Date.now(),windowMs=60000;
  const recent=(adminAttempts.get(key)||[]).filter(ts=>now-ts<windowMs);
  if(recent.length>=30)return res.status(429).json({error:'Too many admin requests. Please wait one minute and try again.'});
  recent.push(now);adminAttempts.set(key,recent);
  if(adminAttempts.size>5000)for(const [ip,times] of adminAttempts)if(!times.length||now-times[times.length-1]>windowMs)adminAttempts.delete(ip);
  next();
}
function admin(req,res,next){res.set('Cache-Control','no-store');const a=Buffer.from(req.get('x-admin-token')||''),b=Buffer.from(ADMIN_TOKEN);if(a.length===b.length&&crypto.timingSafeEqual(a,b))return next();res.status(401).json({error:'Unauthorized'});}
app.use('/api/admin',adminThrottle,admin);
const validEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s);
const clean = (v,n=1000)=>typeof v==='string'?v.trim().slice(0,n):'';
const emailProvider = () => {
  if (process.env.RESEND_API_KEY && process.env.SMTP_FROM) return 'resend';
  if (process.env.SMTP_HOST && process.env.SMTP_FROM && process.env.SMTP_USER && process.env.SMTP_PASS) return 'smtp';
  return '';
};
const emailTransport = () => {
  if (emailProvider() !== 'smtp') return null;
  return nodemailer.createTransport({host:process.env.SMTP_HOST,port:Number(process.env.SMTP_PORT||587),secure:process.env.SMTP_SECURE==='true',auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS},connectionTimeout:PROVIDER_TIMEOUT_MS,greetingTimeout:PROVIDER_TIMEOUT_MS,socketTimeout:PROVIDER_TIMEOUT_MS});
};
async function notify({to,subject,text,html}) {
  const provider=emailProvider(); if(!provider||!to)return false;
  try{
    if(provider==='resend'){
      const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.SMTP_FROM,to:[to],subject,text,html,reply_to:process.env.EMAIL_REPLY_TO||undefined}),signal:AbortSignal.timeout(PROVIDER_TIMEOUT_MS)});
      if(!response.ok){console.error('Email notification failed: Resend API returned HTTP '+response.status);return false;}
      return true;
    }
    const tx=emailTransport(); if(!tx)return false;
    await tx.sendMail({from:process.env.SMTP_FROM,to,subject,text,html,replyTo:process.env.EMAIL_REPLY_TO||undefined});return true;
  }catch(e){console.error('Email notification failed:',e.message);return false;}
}
async function sms(to,body) {
  const {TWILIO_ACCOUNT_SID:sid,TWILIO_AUTH_TOKEN:token,TWILIO_API_KEY:key,TWILIO_API_SECRET:secret,TWILIO_FROM:from}=process.env;
  const username=key||sid,password=secret||token;
  if(!sid||!username||!password||!from||!to)return false;
  try{const auth=Buffer.from(username+':'+password).toString('base64');const form=new URLSearchParams({To:to,From:from,Body:body});const r=await fetch('https://api.twilio.com/2010-04-01/Accounts/'+sid+'/Messages.json',{method:'POST',headers:{Authorization:'Basic '+auth,'Content-Type':'application/x-www-form-urlencoded'},body:form,signal:AbortSignal.timeout(PROVIDER_TIMEOUT_MS)});if(!r.ok)console.error('SMS notification failed:',r.status);return r.ok;}catch(e){console.error('SMS notification failed:',e.message);return false;}
}
const pendingRecipientCodes = new Map();
const notifySettings = () => readJson(NOTIFY_SETTINGS, {});
const notificationRecipients = () => { const s=notifySettings(); return { email:s.verifiedEmail||'', phone:s.verifiedPhone||'' }; };
function issueCode(key, destination, channel){ const code=String(crypto.randomInt(100000,1000000)); pendingRecipientCodes.set(key,{hash:crypto.createHash('sha256').update(code).digest('hex'),destination,expires:Date.now()+10*60*1000}); return code; }
function consumeCode(key,code){ const p=pendingRecipientCodes.get(key); pendingRecipientCodes.delete(key); return !!p&&p.expires>Date.now()&&crypto.timingSafeEqual(Buffer.from(p.hash),Buffer.from(crypto.createHash('sha256').update(String(code||'')).digest('hex'))); }
async function notifyNewBooking(b){
 const lines='Appointment request: '+b.name+'\n'+b.email+'\n'+b.phone+'\n'+b.date+' at '+b.time+'\nProject: '+b.project+'\nDetails: '+b.message, r=notificationRecipients();
 await notify({to:r.email,subject:'New appointment request',text:lines});
 await sms(r.phone,lines);
}
async function notifyBookingStatus(b){
 const status=b.status==='confirmed'?'confirmed':'declined';
 const msg='Your appointment request for '+b.date+' at '+b.time+' has been '+status+'. Universal Marble & Granite';
 await notify({to:b.email,subject:'Appointment '+status,text:msg});
 await sms(b.phone,msg);
}
function dateKey(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const d=new Date(s+'T12:00:00Z');return !Number.isNaN(+d)&&d.toISOString().slice(0,10)===s;}
function weekday(s){return new Date(s+'T12:00:00Z').getUTCDay();}
const slotMinutes=Math.max(15,Math.min(240,Number(process.env.APPOINTMENT_SLOT_MINUTES||60)));
function slotList(date){
 const day=weekday(date), hours=catalog.business.hours[day];
 if(!hours)return [];
 const out=[];for(let m=hours[0]*60;m+slotMinutes<=hours[1]*60;m+=slotMinutes){const hh=String(Math.floor(m/60)).padStart(2,'0'),mm=String(m%60).padStart(2,'0');out.push(hh+':'+mm);}
 return out;
}
function available(date,time,excludeId){
 const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const p=t=>parts.find(x=>x.type===t).value;const today=p('year')+'-'+p('month')+'-'+p('day'),now=p('hour')+':'+p('minute');
 if(date<today||(date===today&&time<=now))return false;
 const all=readJson(BOOKINGS,[]);
 return slotList(date).includes(time)&&!all.some(b=>b.id!==excludeId&&b.date===date&&b.time===time&&['pending','confirmed'].includes(b.status));
}
app.get('/api/healthz',(req,res)=>res.json({ok:true,service:'universal-marble-granite',timestamp:new Date().toISOString()}));
app.get('/api/catalog',(req,res)=>res.json(catalog));
app.get('/api/availability',limit(60,60000),(req,res)=>{const date=clean(req.query.date,10);if(!dateKey(date))return res.status(400).json({error:'Choose a valid date.'});const all=readJson(BOOKINGS,[]);res.json({date,slotMinutes,slots:slotList(date).map(time=>({time,available:available(date,time)}))});});
app.post('/api/quotes',limit(5,60000),(req,res)=>{
 const b=req.body||{},incoming=Object.prototype.hasOwnProperty.call(b,'attachments')?b.attachments:[];
 if(!Array.isArray(incoming))return res.status(400).json({error:'Project photos must be uploaded as an image list.'});
 if(incoming.length>3)return res.status(400).json({error:'Please upload no more than three project photos.'});
 const attachments=[];
 for(const x of incoming){
  const type=clean(x&&x.type,40),data=x&&typeof x.data==='string'?x.data:'';
  if(!['image/jpeg','image/png','image/webp'].includes(type)||!data.startsWith('data:'+type+';base64,'))return res.status(400).json({error:'Each project photo must be a JPG, PNG or WebP image no larger than 1 MB.'});
  const encoded=data.slice(data.indexOf(',')+1);
  if(!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(encoded))return res.status(400).json({error:'One of the project photos is not a valid image file.'});
  const bytes=Buffer.from(encoded,'base64'),isJpeg=bytes.length>=3&&bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff,isPng=bytes.length>=8&&bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])),isWebp=bytes.length>=12&&bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP';
  if(bytes.length>1024*1024||!(type==='image/jpeg'&&isJpeg||type==='image/png'&&isPng||type==='image/webp'&&isWebp))return res.status(400).json({error:'Each project photo must be a valid JPG, PNG or WebP image no larger than 1 MB.'});
  attachments.push({name:clean(x.name,100),type,data});
 }
 const areaRaw=b.area==null?'':String(b.area).trim(),area=areaRaw===''?'':Number(areaRaw);
 const q={name:clean(b.name,100),email:clean(b.email,160),phone:clean(b.phone,30),project:clean(b.project,60),visit:clean(b.visit,10),material:clean(b.material,60),area,timeline:clean(b.timeline,40),zip:clean(b.zip,10),message:clean(b.message,800),attachments};
 if(q.name.length<2)return res.status(400).json({error:'Please enter your name.'});
 if(!validEmail(q.email))return res.status(400).json({error:'Please enter a valid email.'});
 if(q.project&&!catalog.projects.some(p=>p.id===q.project))return res.status(400).json({error:'Unknown project type.'});
 if(q.phone&&!/^[+()\d .-]{7,30}$/.test(q.phone))return res.status(400).json({error:'Please enter a valid phone number.'});
 if(q.visit&&!dateKey(q.visit))return res.status(400).json({error:'Please enter a valid preferred date.'});
 if(q.material&&!['Marble','Granite','Quartz','Quartzite','Natural stone','Not sure'].includes(q.material))return res.status(400).json({error:'Choose a valid material preference.'});
 if(q.area!==''&&(!Number.isFinite(q.area)||q.area<1||q.area>100000))return res.status(400).json({error:'Enter an approximate area between 1 and 100,000 square feet.'});
 if(q.timeline&&!['Ready to start','Within 1–3 months','Within 3–6 months','Researching'].includes(q.timeline))return res.status(400).json({error:'Choose a valid project timeline.'});
 if(q.zip&&!/^\d{5}(?:-\d{4})?$/.test(q.zip))return res.status(400).json({error:'Enter a valid 5-digit ZIP code.'});
 const list=readJson(QUOTES,[]),entry={id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:'new',...q};list.push(entry);writeJson(QUOTES,list);
 const alertText='New estimate request from '+q.name+'\n'+q.email+'\n'+q.phone+'\nProject: '+q.project+'\nMaterial: '+(q.material||'Not specified')+'\nApprox. area: '+(q.area||'Not specified')+' sq ft\nTimeline: '+(q.timeline||'Not specified')+'\nProject ZIP: '+(q.zip||'Not specified')+'\n'+q.message, recipients=notificationRecipients();notify({to:recipients.email,subject:'New estimate request',text:alertText}).catch(()=>{});sms(recipients.phone,alertText).catch(()=>{});
 res.status(201).json({ok:true,id:entry.id});
});
app.post('/api/appointments',limit(5,60000),(req,res)=>{
 const b=req.body||{},v={name:clean(b.name,100),email:clean(b.email,160),phone:clean(b.phone,30),project:clean(b.project,60),date:clean(b.date,10),time:clean(b.time,5),message:clean(b.message,800)};
 if(v.name.length<2)return res.status(400).json({error:'Please enter your name.'});
 if(!validEmail(v.email))return res.status(400).json({error:'Please enter a valid email.'});
 if(!v.phone||!(/^[+()\d .-]{7,30}$/.test(v.phone)))return res.status(400).json({error:'A valid phone number is required for appointment coordination.'});
 const nowParts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date());const getPart=t=>nowParts.find(p=>p.type===t).value;const today=getPart('year')+'-'+getPart('month')+'-'+getPart('day'),nowTime=getPart('hour')+':'+getPart('minute');if(!dateKey(v.date)||v.date<today||(v.date===today&&v.time<=nowTime))return res.status(400).json({error:'Choose a future appointment time.'});
 if(!/^(?:[01]\d|2[0-3]):(?:00|15|30|45)$/.test(v.time))return res.status(400).json({error:'Choose a valid appointment time.'});
 if(v.project&&!catalog.projects.some(p=>p.id===v.project))return res.status(400).json({error:'Unknown project type.'});
 if(!available(v.date,v.time))return res.status(409).json({error:'That time is no longer available. Please choose another slot.'});
 const all=readJson(BOOKINGS,[]),bkg={id:crypto.randomUUID(),createdAt:new Date().toISOString(),status:'pending',...v};all.push(bkg);writeJson(BOOKINGS,all);
 notifyNewBooking(bkg).catch(()=>{});
 res.status(201).json({ok:true,id:bkg.id,status:bkg.status,message:'Request received. The shop will confirm by email or phone.'});
});
app.post('/api/track',limit(120,60000),(req,res)=>{const {type,id}=req.body||{};if(!['room','stone','cta'].includes(type)||typeof id!=='string'||!/^[a-z0-9_-]{1,60}$/i.test(id))return res.status(400).end();const s=readJson(STATS,{room:{},stone:{},cta:{}});s[type]=s[type]||{};if(!Object.prototype.hasOwnProperty.call(s[type],id)&&Object.keys(s[type]).length>=100)return res.status(429).json({error:'Analytics capacity reached.'});const current=Number(s[type][id]||0);if(!Number.isSafeInteger(current)||current<0)return res.status(500).json({error:'Analytics data requires repair.'});s[type][id]=Math.min(current+1,Number.MAX_SAFE_INTEGER);writeJson(STATS,s);res.status(204).end();});

app.get('/api/inventory',(req,res)=>{res.set('Cache-Control','no-store');const data=readJson(INVENTORY,[]);res.json({source:data.source||process.env.INVENTORY_SOURCE_NAME||'not-connected',updatedAt:data.updatedAt||null,items:Array.isArray(data)?data:(data.items||[])});});
app.post('/api/inventory/sync',limit(30,60000),(req,res)=>{
 const expected=process.env.INVENTORY_SYNC_TOKEN||'';const supplied=req.get('x-inventory-token')||'';
 if(expected.length<32||supplied.length!==expected.length||!crypto.timingSafeEqual(Buffer.from(supplied),Buffer.from(expected)))return res.status(401).json({error:'Inventory sync is not configured or token is invalid.'});
 const items=req.body&&req.body.items;if(!Array.isArray(items)||items.length>5000)return res.status(400).json({error:'Send an items array with at most 5000 items.'});
 const cleanItems=[],seenIds=new Set();for(const x of items){if(!x||typeof x!=='object'||Array.isArray(x))return res.status(400).json({error:'Each inventory item must be an object.'});const item={id:clean(x.id,80),name:clean(x.name,160),material:clean(x.material,80),finish:clean(x.finish,80),sku:clean(x.sku,100),quantity:Number(x.quantity),unit:clean(x.unit||'slab',20),status:clean(x.status||'available',30),imageUrl:clean(x.imageUrl,500)};if(!item.id||!item.name||!Number.isFinite(item.quantity)||item.quantity<0||item.quantity>100000||seenIds.has(item.id))return res.status(400).json({error:'Each inventory item needs a unique id, name and non-negative quantity.'});if(!['available','reserved','sold','unavailable'].includes(item.status))return res.status(400).json({error:'Inventory status must be available, reserved, sold or unavailable.'});if(item.imageUrl){let image;try{image=new URL(item.imageUrl);}catch{return res.status(400).json({error:'Inventory image URLs must be valid HTTPS URLs.'});}if(image.protocol!=='https:'||!image.hostname||image.username||image.password)return res.status(400).json({error:'Inventory image URLs must be valid HTTPS URLs without credentials.'});}seenIds.add(item.id);cleanItems.push(item);}
 writeJson(INVENTORY,{updatedAt:new Date().toISOString(),source:clean(process.env.INVENTORY_SOURCE_NAME||'external-sync',100),items:cleanItems});res.json({ok:true,count:cleanItems.length});
});
app.get('/api/admin/quotes',admin,(req,res)=>res.json(readJson(QUOTES,[]).map(q=>({status:'new',...q})).reverse()));
app.patch('/api/admin/quotes/:id',admin,(req,res)=>{const status=String((req.body||{}).status||'');if(!['new','contacted','won','archived'].includes(status))return res.status(400).json({error:'Invalid status'});const list=readJson(QUOTES,[]),q=list.find(x=>x.id===req.params.id);if(!q)return res.status(404).json({error:'Not found'});q.status=status;q.updatedAt=new Date().toISOString();writeJson(QUOTES,list);res.json(q);});
app.get('/api/admin/stats',admin,(req,res)=>res.json(readJson(STATS,{room:{},stone:{},cta:{}})));
app.get('/api/admin/backup',admin,(req,res)=>{
 const exportedAt=new Date().toISOString();
 const payload={format:'umg-owner-backup',version:1,exportedAt,quotes:readJson(QUOTES,[]),stats:readJson(STATS,{room:{},stone:{},cta:{}}),appointments:readJson(BOOKINGS,[]),inventory:readJson(INVENTORY,[]),notificationSettings:readJson(NOTIFY_SETTINGS,{})};
 res.set('Cache-Control','no-store');
 res.set('Content-Type','application/json; charset=utf-8');
 res.set('Content-Disposition','attachment; filename="universal-marble-granite-backup-'+exportedAt.slice(0,10)+'.json"');
 res.send(JSON.stringify(payload,null,2));
});
app.post('/api/admin/restore',admin,limit(2,600000),(req,res)=>{
 const backup=req.body||{};
 const plain=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 const inventoryOk=Array.isArray(backup.inventory)||(plain(backup.inventory)&&Array.isArray(backup.inventory.items));
 if(backup.format!=='umg-owner-backup'||backup.version!==1||!Array.isArray(backup.quotes)||!Array.isArray(backup.appointments)||!plain(backup.stats)||!inventoryOk||backup.quotes.length>10000||backup.appointments.length>10000||(Array.isArray(backup.inventory)?backup.inventory.length:backup.inventory.items.length)>5000||!backup.quotes.every(plain)||!backup.appointments.every(plain))return res.status(400).json({error:'Backup file is invalid or uses an unsupported format.'});
 // Restore only the operational data. Verified notification recipients are deliberately
 // preserved from the current installation so importing a backup cannot silently reroute alerts.
 const targets=[[QUOTES,backup.quotes],[STATS,backup.stats],[BOOKINGS,backup.appointments],[INVENTORY,backup.inventory]];
 const previous=targets.map(([file])=>[file,readJson(file,null)]),written=[];
 try{for(const [file,data] of targets){writeJson(file,data);written.push(file);}}
 catch(err){for(const [file,data] of previous.reverse()){try{if(data===null)fs.rmSync(file,{force:true});else writeJson(file,data);}catch(rollbackError){console.error('Restore rollback failed:',rollbackError.message);}}console.error('Backup restore failed:',err.message);return res.status(500).json({error:'Restore failed. The previous data was preserved where possible.'});}
 res.json({ok:true,restored:{quotes:backup.quotes.length,appointments:backup.appointments.length,inventory:Array.isArray(backup.inventory)?backup.inventory.length:backup.inventory.items.length},notificationRecipientsPreserved:true});
});
app.get('/api/admin/appointments',admin,(req,res)=>res.json(readJson(BOOKINGS,[]).slice().reverse()));
app.patch('/api/admin/appointments/:id',admin,(req,res)=>{const status=clean(req.body&&req.body.status,20);if(!['confirmed','declined','completed','cancelled'].includes(status))return res.status(400).json({error:'Invalid appointment status.'});const all=readJson(BOOKINGS,[]),b=all.find(x=>x.id===req.params.id);if(!b)return res.status(404).json({error:'Not found'});const previous=b.status;if(status==='confirmed'&&!available(b.date,b.time,b.id))return res.status(409).json({error:'That slot has already been booked.'});b.status=status;b.updatedAt=new Date().toISOString();writeJson(BOOKINGS,all);if(['confirmed','declined'].includes(status)&&previous!==status)notifyBookingStatus(b).catch(()=>{});res.json(b);});
app.get('/api/admin/inventory',admin,(req,res)=>res.json(readJson(INVENTORY,[])));
app.put('/api/admin/inventory',admin,(req,res)=>{const items=req.body&&req.body.items;if(!Array.isArray(items)||items.length>5000)return res.status(400).json({error:'Send an items array.'});const seen=new Set(),cleaned=[];for(const x of items){if(!x||typeof x!=='object'||Array.isArray(x))return res.status(400).json({error:'Every inventory item must be an object.'});const item={id:clean(x.id,80),name:clean(x.name,160),material:clean(x.material,80),finish:clean(x.finish,80),sku:clean(x.sku,100),quantity:Number(x.quantity),unit:clean(x.unit||'slab',20),status:clean(x.status||'available',30),imageUrl:clean(x.imageUrl,500)};if(!item.id||!item.name||!Number.isFinite(item.quantity)||item.quantity<0||item.quantity>100000||seen.has(item.id))return res.status(400).json({error:'Every item needs a unique id, name and valid non-negative quantity.'});if(!['available','reserved','sold','unavailable'].includes(item.status))return res.status(400).json({error:'Inventory status must be available, reserved, sold or unavailable.'});if(item.imageUrl){let image;try{image=new URL(item.imageUrl);}catch{return res.status(400).json({error:'Inventory image URLs must be valid HTTPS URLs.'});}if(image.protocol!=='https:'||!image.hostname||image.username||image.password)return res.status(400).json({error:'Inventory image URLs must be valid HTTPS URLs without credentials.'});}seen.add(item.id);cleaned.push(item);}const data={updatedAt:new Date().toISOString(),source:'admin-managed',items:cleaned};writeJson(INVENTORY,data);res.json({ok:true,count:data.items.length,updatedAt:data.updatedAt});});
app.post('/api/admin/notification-recipient/email/request',admin,limit(5,60000),async(req,res)=>{const email=clean(req.body&&req.body.email,160).toLowerCase();if(!validEmail(email))return res.status(400).json({error:'Enter a valid staff email address.'});if(!emailProvider())return res.status(503).json({error:'Configure an email sender before verifying a staff email.'});const code=issueCode('email',email,'email');const sent=await notify({to:email,subject:'Verify website notification address',text:'Your verification code is '+code+'. It expires in 10 minutes.'});if(!sent)return res.status(502).json({error:'Could not send the verification email. Check the configured email provider and verified sender domain.'});res.json({ok:true,message:'Verification code sent. It expires in 10 minutes.'});});
app.post('/api/admin/notification-recipient/email/verify',admin,limit(10,600000),(req,res)=>{const code=clean(req.body&&req.body.code,6),pending=pendingRecipientCodes.get('email');if(!/^\d{6}$/.test(code)||!consumeCode('email',code))return res.status(400).json({error:'The verification code is invalid or expired.'});const s=notifySettings();s.verifiedEmail=pending.destination;writeJson(NOTIFY_SETTINGS,s);res.json({ok:true,email:s.verifiedEmail});});
app.post('/api/admin/notification-recipient/phone/request',admin,limit(5,60000),async(req,res)=>{const phone=clean(req.body&&req.body.phone,20);if(!/^\+[1-9]\d{7,14}$/.test(phone))return res.status(400).json({error:'Enter a phone number in international format, e.g. +12125550123.'});const code=issueCode('phone',phone,'sms'),sent=await sms(phone,'Your website notification verification code is '+code+'. It expires in 10 minutes.');if(!sent){pendingRecipientCodes.delete('phone');return res.status(503).json({error:'Could not send verification SMS. Check Twilio settings and sender number.'});}res.json({ok:true,message:'Verification text sent. It expires in 10 minutes.'});});
app.post('/api/admin/notification-recipient/phone/verify',admin,limit(10,600000),(req,res)=>{const code=clean(req.body&&req.body.code,6),pending=pendingRecipientCodes.get('phone');if(!/^\d{6}$/.test(code)||!consumeCode('phone',code))return res.status(400).json({error:'The verification code is invalid or expired.'});const s=notifySettings();s.verifiedPhone=pending.destination;writeJson(NOTIFY_SETTINGS,s);res.json({ok:true,phone:s.verifiedPhone});});
app.get('/api/admin/notification-status',admin,(req,res)=>{const r=notificationRecipients(),s=notifySettings();res.json({email:!!emailProvider(),emailProvider:emailProvider()||'Not configured',replyTo:process.env.EMAIL_REPLY_TO||'Not set',staffEmail:!!r.email,staffEmailAddress:r.email,staffEmailVerified:!!s.verifiedEmail,sms:!!(process.env.TWILIO_ACCOUNT_SID&&(process.env.TWILIO_AUTH_TOKEN||(process.env.TWILIO_API_KEY&&process.env.TWILIO_API_SECRET))&&process.env.TWILIO_FROM),staffPhone:!!r.phone,staffPhoneNumber:r.phone,staffPhoneVerified:!!s.verifiedPhone,inventorySync:!!process.env.INVENTORY_SYNC_TOKEN,inventorySource:process.env.INVENTORY_SOURCE_NAME||'Not connected'});});
app.post('/api/admin/test-notifications',admin,async(req,res)=>{const recipients=notificationRecipients(),emailReady=!!(emailProvider()&&recipients.email),smsReady=!!(process.env.TWILIO_ACCOUNT_SID&&(process.env.TWILIO_AUTH_TOKEN||(process.env.TWILIO_API_KEY&&process.env.TWILIO_API_SECRET))&&process.env.TWILIO_FROM&&recipients.phone);if(!emailReady&&!smsReady)return res.status(503).json({error:'No notification sender and verified recipient are configured.'});const message='Test notification from the Universal Marble & Granite website.';const emailSent=emailReady?await notify({to:recipients.email,subject:'Website notification test',text:message}):false;const smsSent=smsReady?await sms(recipients.phone,message):false;res.json({emailConfigured:emailReady,emailSent,smsConfigured:smsReady,smsSent});});

app.use('/assets',express.static(path.join(ROOT,'public','assets'),{
  maxAge:'1y',
  immutable:true,
  setHeaders(res,filePath){
    // The entrypoint is stable-named and must revalidate; content-hashed chunks are immutable.
    if(path.basename(filePath)==='main.js')res.setHeader('Cache-Control','no-cache');
  }
}));
app.use(express.static(path.join(ROOT,'public'),{extensions:['html']}));
app.use('/api',(req,res)=>res.status(404).json({error:'Not found'}));
app.use((err,req,res,next)=>{
  if(err.type==='entity.parse.failed')return res.status(400).json({error:'Malformed JSON request body.'});
  if(err.type==='entity.too.large')return res.status(413).json({error:'Request body is too large.'});
  if(err.type==='charset.unsupported'||err.type==='encoding.unsupported')return res.status(415).json({error:'Unsupported request encoding.'});
  console.error(JSON.stringify({level:'error',event:'request_error',requestId:req.requestId||null,errorName:err.name||'Error',message:err.message||'Unknown error'}));
  res.status(500).json({error:'Server error',requestId:req.requestId||null});
});
const httpServer=app.listen(PORT,()=>console.log(JSON.stringify({level:'info',event:'server_started',port:PORT,adminTokenConfigured:!!process.env.ADMIN_TOKEN})));
httpServer.requestTimeout=15000;
httpServer.headersTimeout=20000;
httpServer.keepAliveTimeout=5000;
let shuttingDown=false;
function gracefulShutdown(signal){
  if(shuttingDown)return;
  shuttingDown=true;
  console.log(JSON.stringify({level:'info',event:'server_shutdown_started',signal}));
  const forceTimer=setTimeout(()=>{console.error(JSON.stringify({level:'error',event:'server_shutdown_timeout'}));httpServer.closeAllConnections?.();},10000);
  forceTimer.unref();
  httpServer.close(error=>{
    clearTimeout(forceTimer);
    if(error){console.error(JSON.stringify({level:'error',event:'server_shutdown_error',message:error.message}));process.exitCode=1;}
    else console.log(JSON.stringify({level:'info',event:'server_shutdown_complete'}));
  });
}
process.once('SIGTERM',()=>gracefulShutdown('SIGTERM'));
process.once('SIGINT',()=>gracefulShutdown('SIGINT'));

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]