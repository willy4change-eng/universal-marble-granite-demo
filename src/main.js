import { stoneCanvas } from './stones.js';
import { playIntro } from './intro.js';
import catalogData from '../data/catalog.json';

// Load web fonts only after the first page has had time to become interactive.
// The stylesheet is third-party and should never sit on the page's critical path.
const loadDisplayFonts=()=>{
  if(document.querySelector('[data-display-fonts]'))return;
  const link=document.createElement('link');
  link.rel='stylesheet';link.dataset.displayFonts='true';
  link.href='https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Manrope:wght@400;500;600;700&display=swap';
  document.head.append(link);
};
document.addEventListener('DOMContentLoaded',loadDisplayFonts,{once:true});

const $ = id => document.getElementById(id);
// The public catalogue is already part of this deployment. Keep first paint and
// event binding independent of the API server waking from an idle state.
let catalog = catalogData;
async function loadCatalog(){
  return catalog;
}
window.__track = (type, id) => { fetch('/api/track', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ type, id }), keepalive:true }).catch(() => {}); };
const track = window.__track;

function nyNow(){
  const parts = new Intl.DateTimeFormat('en-US', { timeZone:'America/New_York', weekday:'short', hour:'numeric', minute:'numeric', hour12:false }).formatToParts(new Date());
  const get = t => parts.find(p => p.type === t).value;
  return { dow: { Sun:0, Mon:1, Tue:2, Wed:3, Thu:4, Fri:5, Sat:6 }[get('weekday')], h: (parseInt(get('hour'), 10) % 24) + parseInt(get('minute'), 10) / 60 };
}
function clockLabel(hour){
  if (hour === 12) return '12pm';
  if (hour === 0) return '12am';
  return (hour > 12 ? hour - 12 : hour) + (hour > 12 ? 'pm' : 'am');
}
const ICONS = {
  countertops: '<svg viewBox="0 0 48 48"><path d="M4 18h40v6H4zM8 24v15M40 24v15M16 18v-5h8v5"/></svg>',
  vanities: '<svg viewBox="0 0 48 48"><path d="M6 20h36M10 20v18h28V20M24 20v-9h7M17 29h14"/></svg>',
  fireplaces: '<svg viewBox="0 0 48 48"><path d="M6 40V10h36v30M13 40V19h22v21M24 36c-5-2-6-7-2-11 1 3 4 3 4 6 1-1 2-2 2-4 3 3 2 7-4 9z"/></svg>'
};

async function init(){
  try { catalog = await loadCatalog(); } catch { document.body.classList.add('ready'); return; }
  const b = catalog.business;
  const projectSelect = $('a-project'); if (projectSelect) catalog.projects.forEach(p => { const o=document.createElement('option'); o.value=p.id; o.textContent=p.name; projectSelect.appendChild(o); });
  document.querySelectorAll('[data-b]').forEach(el => { const v = b[el.dataset.b]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-tel]').forEach(el => el.href = 'tel:' + b.phoneTel);
  document.querySelectorAll('[data-mail]').forEach(el => el.href = 'mailto:' + b.email);
  document.querySelectorAll('[data-ig]').forEach(el => el.href = b.instagram);
  document.querySelectorAll('[data-map]').forEach(el => el.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.address));
  const pill = $('status'); pill.querySelector('span').textContent = b.note || 'Call to confirm hours'; pill.classList.remove('open');
  // hours table with today highlighted
  const { dow } = nyNow(), names = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], order = [1,2,3,4,5,6,0];
  $('hours').innerHTML = order.map(d => { const t = b.hours[d]; const txt = t ? `${t[0]}:00am – ${t[1] - 12}:00pm` : d === 6 ? 'By appointment' : 'Closed'; return `<li class="${d === dow ? 'today' : ''}"><span>${names[d]}</span><span>${txt}</span></li>`; }).join('');
  // Core content and the main navigation / form / showroom handlers are ready.
  // Yield one paint before non-critical catalogue previews are progressively built.
  document.body.classList.add('ready');
  performance.mark?.('umg-page-ready');
  await new Promise(resolve => requestAnimationFrame(() => setTimeout(resolve, 0)));
  // cards
  const cards = $('cards');
  catalog.projects.filter(p => p.id !== 'other').forEach((p, i) => {
    const a = document.createElement('article'); a.className = 'card glass reveal'; a.style.transitionDelay = (i * 100) + 'ms';
    a.innerHTML = `${ICONS[p.id] || ''}<span class="num">0${i + 1}</span><h3>${p.name}</h3><p>${p.text}</p><button class="link" data-project="${p.id}">Ask about this project →</button>`;
    cards.appendChild(a);
  });
  // swatches — generate detailed stone canvases only as cards approach the viewport.
  const sw = $('swatches');
  const stonePreviewObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const target = entry.target, id = target.dataset.stonePreview;
      const rendered = stoneCanvas(id, 320, 210); rendered.dataset.stoneRendered = 'true';
      target.replaceWith(rendered); stonePreviewObserver.unobserve(target);
    });
  }, { rootMargin:'280px 0px' }) : null;
  catalog.stones.forEach((s, i) => {
    const el = document.createElement('article'); el.className = 'sw glass reveal'; el.style.transitionDelay = (i * 70) + 'ms'; el.setAttribute('aria-label', s.name + ' – open in the 3D showroom');
    const ph = document.createElement('div'); ph.className = 'ph';
    const preview = document.createElement('canvas'); preview.width = 320; preview.height = 210; preview.dataset.stonePreview = s.id;
    if (stonePreviewObserver) { ph.appendChild(preview); stonePreviewObserver.observe(preview); }
    else { const rendered = stoneCanvas(s.id, 320, 210); rendered.dataset.stoneRendered = 'true'; ph.appendChild(rendered); }
    const tx = document.createElement('div'); tx.className = 'tx'; tx.innerHTML = `<small>${s.type}</small><b>${s.name}</b><span>${s.use}</span>`;
    const actions=document.createElement('div');actions.className='stone-actions';const fav=document.createElement('button');fav.type='button';fav.textContent='♡ Save';fav.dataset.fav=s.id;const cmp=document.createElement('button');cmp.type='button';cmp.textContent='＋ Compare';cmp.dataset.compare=s.id;actions.append(fav,cmp);const view=document.createElement('button');view.type='button';view.className='stone-card-view';view.append(ph,tx);view.addEventListener('click',()=>{track('stone',s.id);startShowroom('swatch');});el.append(view,actions);sw.appendChild(el);
  });
  // Search, filter, favorites and side-by-side comparison for the sample stone library.
  const saved=new Set(), compared=new Set();
  const refreshStoneTools=()=>{$('compare-notice').textContent='';const q=($('stone-search')?.value||'').toLowerCase(),type=$('stone-filter')?.value||'all';sw.querySelectorAll('.sw').forEach((el,i)=>{const stone=catalog.stones[i],match=(!q||(stone.name+' '+stone.type+' '+stone.use).toLowerCase().includes(q))&&(type==='all'||stone.type.toLowerCase()===type.toLowerCase());el.hidden=!match;});$('compare-count').textContent=String(compared.size);$('compare-panel').hidden=compared.size===0;const selected=catalog.stones.filter(x=>compared.has(x.id));const target=$('compare-list');target.replaceChildren();if(!selected.length){const empty=document.createElement('p');empty.className='compare-empty';empty.textContent='Choose up to three stones using the ＋ Compare buttons.';target.append(empty);}else selected.forEach(x=>{const card=document.createElement('article');card.className='compare-card';const swatch=document.createElement('div');swatch.className='compare-swatch';swatch.style.setProperty('--swatch',({ 'calacatta-oro':'repeating-linear-gradient(130deg,transparent 0 24px,#b69c7b88 25px 27px,transparent 28px 62px),linear-gradient(120deg,#f3eee5,#c9c1b5)','nero-marquina':'repeating-linear-gradient(145deg,transparent 0 30px,#eee8dfaa 31px 33px,transparent 34px 70px),linear-gradient(120deg,#333,#101010)','travertino-navona':'repeating-linear-gradient(0deg,transparent 0 9px,#9b846455 10px 11px,transparent 12px 20px),linear-gradient(120deg,#e0d2bc,#b49d7e)','verde-alpi':'repeating-linear-gradient(135deg,transparent 0 35px,#b5c1a077 36px 38px,transparent 39px 80px),linear-gradient(120deg,#35443c,#15251e)','arabescato-corchia':'repeating-linear-gradient(145deg,transparent 0 26px,#888a9066 27px 30px,transparent 31px 66px),linear-gradient(120deg,#eeeae2,#c9c9c5)','onice-miele':'repeating-linear-gradient(120deg,transparent 0 38px,#a77d4b55 39px 41px,transparent 42px 80px),linear-gradient(120deg,#e5d0ae,#b99a70)'})[x.id]||'#b9ad9b');const copy=document.createElement('div');copy.className='compare-copy';const name=document.createElement('strong');name.textContent=x.name;const details=document.createElement('span');details.textContent=x.type+' · '+x.use;const care=document.createElement('span');care.textContent='Care: '+x.care;copy.append(name,details,care);card.append(swatch,copy);target.append(card);});};
  $('stone-search')?.addEventListener('input',refreshStoneTools);$('stone-filter')?.addEventListener('change',refreshStoneTools);
  // The top-level Compare selected control must take the customer to the comparison,
  // and explain the next step when no materials have been selected yet.
  $('compare-toggle')?.addEventListener('click',()=>{
    if(!compared.size){
      $('compare-list').textContent='Choose up to three stones below using the ＋ Compare buttons, then return here to review them side by side.';
      $('compare-panel').hidden=false;
      $('swatches').scrollIntoView({behavior:'smooth',block:'start'});
      return;
    }
    $('compare-panel').hidden=false;
    $('compare-panel').scrollIntoView({behavior:'smooth',block:'center'});
  });
  sw.addEventListener('click',e=>{const f=e.target.closest('[data-fav]'),c=e.target.closest('[data-compare]');if(f){const id=f.dataset.fav;saved.has(id)?saved.delete(id):saved.add(id);f.classList.toggle('on',saved.has(id));f.textContent=saved.has(id)?'♥ Saved':'♡ Save';}if(c){const id=c.dataset.compare;if(compared.has(id))compared.delete(id);else if(compared.size<3)compared.add(id);else{$('compare-notice').textContent='You can compare three stones at a time. Remove one to add another.';return;}c.classList.toggle('on',compared.has(id));c.textContent=compared.has(id)?'✓ Added':'＋ Compare';refreshStoneTools();}});
  $('compare-clear')?.addEventListener('click',()=>{compared.clear();sw.querySelectorAll('[data-compare]').forEach(b=>{b.classList.remove('on');b.textContent='＋ Compare';});refreshStoneTools();});
  // Inventory is non-critical: fetch it in the background so it cannot delay form setup or page interaction.
  (async()=>{
    try {
      const ir = await fetch('/api/inventory'); const inv = await ir.json();
      const list = $('inventory-list'), stamp = $('inventory-updated');
      if (inv.updatedAt) stamp.textContent = 'Stock feed updated ' + new Date(inv.updatedAt).toLocaleString() + '. Confirm availability with the shop before purchase.';
      if (Array.isArray(inv.items) && inv.items.length) {
        inv.items.filter(x => x.status !== 'hidden' && x.quantity > 0).forEach(x => {
          const card = document.createElement('article'); card.className='card glass';
          const h=document.createElement('h3');h.textContent=x.name;
          const p=document.createElement('p');p.textContent=[x.material,x.finish].filter(Boolean).join(' · ');
          const q=document.createElement('p');q.textContent='Available: '+x.quantity+' '+(x.unit||'slabs');
          card.append(h,p,q);list.appendChild(card);
        });
        if (!list.children.length) stamp.textContent='The latest stock feed reports no currently available items.';
      }
    } catch { $('inventory-updated').textContent='Live stock could not be loaded. Please ask the shop to confirm availability.'; }
  
  })();
  // Interactive surface studio: uses the approved illustrative stone catalogue only.
  const studio=$('studio-stage'), studioStones=$('studio-stones');
  if(studio&&studioStones){
    const roomNames={kitchen:'Warm modern kitchen',bath:'Quiet luxury bathroom',fireplace:'Statement fireplace'};
    const roomButtons=$('studio-rooms');
    const selectStone=id=>{const s=catalog.stones.find(x=>x.id===id);if(!s)return;studio.dataset.stone=id;$('studio-selection').textContent=s.name;$('studio-description').textContent=s.blurb;studioStones.querySelectorAll('button').forEach(b=>{const active=b.dataset.stoneChoice===id;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});};
    catalog.stones.forEach((s,i)=>{const button=document.createElement('button');button.type='button';button.dataset.stoneChoice=s.id;const dot=document.createElement('i');dot.style.setProperty('--swatch',['linear-gradient(135deg,#eee9df,#b59b79)','linear-gradient(135deg,#171717,#77716b)','linear-gradient(135deg,#e0d2bc,#a88e6b)','linear-gradient(135deg,#243b31,#8b9b86)','linear-gradient(135deg,#eee,#999)','linear-gradient(135deg,#e8d5b7,#aa8459)'][i%6]);const label=document.createElement('span');label.textContent=s.name;button.append(dot,label);button.addEventListener('click',()=>selectStone(s.id));studioStones.append(button);});
    roomButtons?.addEventListener('click',e=>{const b=e.target.closest('[data-room-choice]');if(!b)return;studio.dataset.room=b.dataset.roomChoice;$('studio-room-label').textContent=roomNames[b.dataset.roomChoice];roomButtons.querySelectorAll('button').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active));});});
    document.querySelectorAll('[data-finish-choice]').forEach(b=>b.addEventListener('click',()=>{studio.dataset.finish=b.dataset.finishChoice;document.querySelectorAll('[data-finish-choice]').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active));});}));
    selectStone(catalog.stones[0]?.id);
    $('studio-ask')?.addEventListener('click',()=>{const s=catalog.stones.find(x=>x.id===studio.dataset.stone);if(s)window.__askStone(s);});
  }
  // Personal room visualizer: local-only photo preview with a manual material brush.
  const rvCanvas=$('rv-canvas'), rvUpload=$('rv-upload');
  if(rvCanvas&&rvUpload){
    const rvCtx=rvCanvas.getContext('2d'), mask=document.createElement('canvas'), maskCtx=mask.getContext('2d'), texture=document.createElement('canvas'), textureCtx=texture.getContext('2d'), stoneBase=document.createElement('canvas'), stoneBaseCtx=stoneBase.getContext('2d');
    let roomImage=null, roomUrl=null, selectedStone=catalog.stones[0], brushMode='paint', drawing=false, lastPoint=null, undoStack=[];
    const palette={'calacatta-oro':['#eee9df','#c9bda9','#a98d69'],'nero-marquina':['#252525','#77716b','#e7e1d8'],'travertino-navona':['#dfd0b8','#bda783','#8f795b'],'verde-alpi':['#20372e','#506b58','#b7c4b0'],'arabescato-corchia':['#e9e7e1','#b9b8b3','#747a80'],'onice-miele':['#e5d0ad','#b99263','#896746']};
    const rvStones=$('rv-stones');
    const drawTexture=()=>{
      if(!roomImage||!selectedStone)return;
      const [base,mid,vein]=palette[selectedStone.id]||['#d8d0c3','#aaa08f','#776b5b'];
      const w=rvCanvas.width,h=rvCanvas.height;texture.width=stoneBase.width=w;texture.height=stoneBase.height=h;
      const g=stoneBaseCtx.createLinearGradient(0,0,w,h);g.addColorStop(0,base);g.addColorStop(.52,mid);g.addColorStop(1,base);
      stoneBaseCtx.clearRect(0,0,w,h);stoneBaseCtx.fillStyle=g;stoneBaseCtx.fillRect(0,0,w,h);
      let seed=selectedStone.id.split('').reduce((a,ch)=>a+ch.charCodeAt(0),17);
      const rand=()=>{seed=(seed*9301+49297)%233280;return seed/233280;};
      for(let i=0;i<Math.max(8,Math.round(w/90));i++){
        const x=-w*.15+rand()*w*1.3,y=rand()*h,spread=h*(.06+rand()*.16);
        stoneBaseCtx.beginPath();stoneBaseCtx.moveTo(x,y);
        stoneBaseCtx.bezierCurveTo(x+w*.12,y-spread,x+w*.2,y+spread,x+w*.36,y-spread*.25);
        stoneBaseCtx.bezierCurveTo(x+w*.5,y-spread*1.1,x+w*.65,y+spread,x+w*.9,y-spread*.5);
        stoneBaseCtx.strokeStyle=vein+(i%3===0?'99':'55');stoneBaseCtx.lineWidth=Math.max(1,w/650)*(i%3===0?2:1);stoneBaseCtx.stroke();
      }
      for(let i=0;i<Math.max(5,Math.round(w/150));i++){
        const x=rand()*w,y=rand()*h;stoneBaseCtx.beginPath();stoneBaseCtx.moveTo(x,y);stoneBaseCtx.lineTo(x+w*(.08+rand()*.18),y+h*(rand()-.5)*.12);
        stoneBaseCtx.strokeStyle=vein+'44';stoneBaseCtx.lineWidth=Math.max(1,w/900);stoneBaseCtx.stroke();
      }
    };
    const renderRoom=()=>{
      if(!roomImage)return;
      rvCtx.clearRect(0,0,rvCanvas.width,rvCanvas.height);rvCtx.drawImage(roomImage,0,0,rvCanvas.width,rvCanvas.height);
      textureCtx.globalCompositeOperation='source-over';textureCtx.clearRect(0,0,rvCanvas.width,rvCanvas.height);textureCtx.drawImage(stoneBase,0,0);
      textureCtx.globalCompositeOperation='destination-in';textureCtx.drawImage(mask,0,0);textureCtx.globalCompositeOperation='source-over';
      rvCtx.save();rvCtx.globalAlpha=.78;rvCtx.drawImage(texture,0,0);rvCtx.restore();
      rvCtx.save();rvCtx.globalAlpha=.16;rvCtx.globalCompositeOperation='screen';rvCtx.drawImage(mask,0,0);rvCtx.restore();
    };
    const pointFromEvent=e=>{const r=rvCanvas.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*rvCanvas.width,y:(e.clientY-r.top)/r.height*rvCanvas.height};};
    const paint=(a,b)=>{
      maskCtx.save();maskCtx.globalCompositeOperation=brushMode==='erase'?'destination-out':'source-over';
      maskCtx.strokeStyle='rgba(255,255,255,1)';maskCtx.fillStyle='rgba(255,255,255,1)';
      maskCtx.lineWidth=Number($('rv-size').value)*rvCanvas.width/Math.max(1,rvCanvas.getBoundingClientRect().width);
      maskCtx.lineCap='round';maskCtx.lineJoin='round';maskCtx.beginPath();maskCtx.moveTo(a.x,a.y);maskCtx.lineTo(b.x,b.y);maskCtx.stroke();
      maskCtx.beginPath();maskCtx.arc(b.x,b.y,maskCtx.lineWidth/2,0,Math.PI*2);maskCtx.fill();maskCtx.restore();renderRoom();
    };
    const updateUndo=()=>{$('rv-undo').disabled=!undoStack.length;};
    const chooseStone=s=>{
      selectedStone=s;$('rv-stone-name').textContent=s.name;$('rv-stone-blurb').textContent=s.blurb+' Illustrative only; confirm actual material and availability with the shop.';
      rvStones.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.rvStone===s.id));
      drawTexture();renderRoom();
    };
    catalog.stones.forEach(s=>{
      const b=document.createElement('button');b.type='button';b.dataset.rvStone=s.id;
      const colors=palette[s.id]||['#ddd','#aaa','#777'];const sw=document.createElement('i');sw.style.setProperty('--rv-swatch','linear-gradient(135deg,'+colors[0]+','+colors[1]+')');
      const label=document.createElement('span');label.textContent=s.name;b.append(sw,label);b.addEventListener('click',()=>chooseStone(s));rvStones.append(b);
    });
    chooseStone(selectedStone);
    rvUpload.addEventListener('change',()=>{
      const file=rvUpload.files&&rvUpload.files[0];if(!file)return;
      if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>8*1024*1024){$('rv-hint').textContent='Please choose a JPG, PNG or WebP photo no larger than 8 MB.';rvUpload.value='';return;}
      const nextUrl=URL.createObjectURL(file),img=new Image();
      img.onload=()=>{
        if(roomUrl)URL.revokeObjectURL(roomUrl);roomUrl=nextUrl;roomImage=img;
        const scale=Math.min(1,1600/Math.max(img.naturalWidth,img.naturalHeight));rvCanvas.width=Math.round(img.naturalWidth*scale);rvCanvas.height=Math.round(img.naturalHeight*scale);
        mask.width=texture.width=rvCanvas.width;mask.height=texture.height=rvCanvas.height;maskCtx.clearRect(0,0,mask.width,mask.height);
        undoStack=[];updateUndo();$('rv-empty').hidden=true;rvCanvas.classList.add('has-image');$('rv-tools').hidden=false;$('rv-download').disabled=false;
        $('rv-file-label').textContent=file.name.length>30?file.name.slice(0,27)+'…':file.name;$('rv-hint').textContent='Brush over the countertop, vanity or fireplace surround. Change stone looks at any time.';
        drawTexture();renderRoom();URL.revokeObjectURL(nextUrl);
      };
      img.onerror=()=>{$('rv-hint').textContent='That image could not be opened. Try another photo.';URL.revokeObjectURL(nextUrl);};
      img.src=nextUrl;
    });
    rvCanvas.addEventListener('pointerdown',e=>{
      if(!roomImage)return;e.preventDefault();undoStack.push(maskCtx.getImageData(0,0,mask.width,mask.height));if(undoStack.length>6)undoStack.shift();updateUndo();
      drawing=true;lastPoint=pointFromEvent(e);rvCanvas.setPointerCapture(e.pointerId);paint(lastPoint,lastPoint);
    });
    rvCanvas.addEventListener('pointermove',e=>{if(!drawing)return;const p=pointFromEvent(e);paint(lastPoint,p);lastPoint=p;});
    const stopPaint=()=>{drawing=false;lastPoint=null;};rvCanvas.addEventListener('pointerup',stopPaint);rvCanvas.addEventListener('pointercancel',stopPaint);rvCanvas.addEventListener('lostpointercapture',stopPaint);
    const setMode=mode=>{brushMode=mode;$('rv-brush').classList.toggle('active',mode==='paint');$('rv-erase').classList.toggle('active',mode==='erase');};
    $('rv-brush').addEventListener('click',()=>setMode('paint'));$('rv-erase').addEventListener('click',()=>setMode('erase'));
    $('rv-undo').addEventListener('click',()=>{const prev=undoStack.pop();if(prev)maskCtx.putImageData(prev,0,0);updateUndo();renderRoom();});
    $('rv-clear').addEventListener('click',()=>{if(!roomImage)return;undoStack.push(maskCtx.getImageData(0,0,mask.width,mask.height));if(undoStack.length>6)undoStack.shift();maskCtx.clearRect(0,0,mask.width,mask.height);updateUndo();renderRoom();});
    $('rv-size').addEventListener('input',e=>$('rv-size-value').textContent=e.target.value);
    $('rv-download').addEventListener('click',()=>{
      if(!roomImage)return;renderRoom();const a=document.createElement('a');a.download='my-stone-room-preview.png';a.href=rvCanvas.toDataURL('image/png');a.click();
    });
    $('rv-ask').addEventListener('click',()=>{if(selectedStone&&window.__askStone)window.__askStone(selectedStone);});
  }

  // chips
  const chips = $('chips'); catalog.projects.forEach(p => { const c = document.createElement('button'); c.type = 'button'; c.className = 'chip'; c.textContent = p.name; c.dataset.id = p.id; chips.appendChild(c); });
  const setProject = id => { $('project').value = id; chips.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.id === id)); };
  chips.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) setProject($('project').value === c.dataset.id ? '' : c.dataset.id); });
  cards.addEventListener('click', e => { const bt = e.target.closest('[data-project]'); if (!bt) return; track('cta', 'card-' + bt.dataset.project); setProject(bt.dataset.project); $('quote').scrollIntoView({ behavior:'smooth', block:'center' }); });
  window.__setProject = setProject;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

// section fx (dim 3D behind text-heavy sections)
const fxIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) document.body.classList.toggle('soft', e.target.dataset.fx === 'soft'); }), { rootMargin:'-45% 0px -50% 0px' });
document.querySelectorAll('[data-fx]').forEach(s => fxIO.observe(s));
addEventListener('scroll', () => $('nav').classList.toggle('solid', scrollY > 40), { passive:true });
// spotlight + magnetic
document.addEventListener('pointermove', e => { const g = e.target.closest && e.target.closest('.glass'); if (g){ const r = g.getBoundingClientRect(); g.style.setProperty('--mx', (e.clientX - r.left) + 'px'); g.style.setProperty('--my', (e.clientY - r.top) + 'px'); } });
document.querySelectorAll('[data-mag]').forEach(el => {
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; });
  el.addEventListener('pointerleave', () => { el.style.transform = ''; });
});

let hero = null;
let heroLoadPromise = null;
const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
const isCompactDevice = matchMedia('(pointer: coarse), (max-width: 760px)').matches;
const skipAnimatedHero = !!connection?.saveData ||
  (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2) ||
  (navigator.deviceMemory > 0 && navigator.deviceMemory <= 2);

// Phones get a purpose-built 2D particle globe: no Three.js download, no WebGL
// context contention with the room visualizer, and a restrained 30fps gold finish.
function initMobileGlobe(canvas){
  if(!canvas)return null;
  const ctx=canvas.getContext('2d',{alpha:true});if(!ctx)return null;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width=0,height=0,dpr=1,raf=0,paused=false,last=0,rotation=0;
  const points=Array.from({length:104},(_,i)=>{const y=1-(i/103)*2,r=Math.sqrt(1-y*y),a=i*2.3999632297;return{x:Math.cos(a)*r,y,z:Math.sin(a)*r,phase:(i%7)*.4};});
  function resize(){dpr=Math.min(devicePixelRatio||1,.85);width=innerWidth;height=innerHeight;canvas.width=Math.max(1,Math.round(width*dpr));canvas.height=Math.max(1,Math.round(height*dpr));canvas.style.width=width+'px';canvas.style.height=height+'px';ctx.setTransform(dpr,0,0,dpr,0,0);draw(0);}
  function draw(now){
    ctx.clearRect(0,0,width,height);
    const cx=width*.76,cy=height*.38,rad=Math.min(width*.29,height*.24,138);
    const glow=ctx.createRadialGradient(cx,cy,rad*.12,cx,cy,rad*1.42);glow.addColorStop(0,'rgba(190,145,83,.12)');glow.addColorStop(.65,'rgba(125,86,43,.045)');glow.addColorStop(1,'rgba(125,86,43,0)');ctx.fillStyle=glow;ctx.fillRect(cx-rad*1.5,cy-rad*1.5,rad*3,rad*3);
    ctx.strokeStyle='rgba(214,174,112,.18)';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(cx,cy,rad,rad*.34,-.28,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,cy,rad*.38,rad,-.28,0,Math.PI*2);ctx.stroke();
    const c=Math.cos(rotation),sn=Math.sin(rotation);
    for(const p of points){const x=p.x*c-p.z*sn,z=p.x*sn+p.z*c;const perspective=3.2/(3.2-z*.42),px=cx+x*rad*.92*perspective,py=cy+p.y*rad*.92*perspective,front=z>-.18,alpha=(front?.38:.12)+(front?.42:0)*Math.max(0,z),size=(front?1.2:.7)+(z+1)*.55;ctx.beginPath();ctx.fillStyle=front?`rgba(236,198,139,${alpha})`:`rgba(169,125,69,${alpha})`;ctx.shadowColor=front?'rgba(220,169,100,.65)':'transparent';ctx.shadowBlur=front?5:0;ctx.arc(px,py,size,0,Math.PI*2);ctx.fill();}
    ctx.shadowBlur=0;ctx.strokeStyle='rgba(226,188,128,.2)';ctx.lineWidth=1;ctx.beginPath();ctx.ellipse(cx,cy,rad*.93,rad*.93,-.28,0,Math.PI*2);ctx.stroke();
  }
  function frame(now){raf=0;if(paused||document.hidden)return;if(now-last<1000/30){raf=requestAnimationFrame(frame);return;}const dt=Math.min(.05,(now-last)/1000||0);last=now;rotation+=dt*.16;draw(now);raf=requestAnimationFrame(frame);}
  function start(){if(reduce){draw(0);return;}if(!raf&&!paused&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame);}}
  function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}}
  addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  resize();start();
  return{pause(v){paused=!!v;if(paused)stop();else start();},go(){rotation=0;draw(0);start();}};
}
function ensureHero(){
  if(heroLoadPromise) return heroLoadPromise;
  if(isCompactDevice){hero=initMobileGlobe($('bg'));heroLoadPromise=Promise.resolve(hero);return heroLoadPromise;}
  if(skipAnimatedHero){heroLoadPromise=Promise.resolve(null);return heroLoadPromise;}
  heroLoadPromise = import('./hero3d.js').then(({initHero})=>{
    hero = initHero($('bg'), { delayIntro:true });
    if(!hero) $('bg').style.display = 'none';
    else if($('sr-wrap')?.classList.contains('open')) hero.pause(true);
    return hero;
  }).catch(error=>{
    console.warn('Decorative hero animation unavailable; continuing with the website.', error);
    $('bg').style.display = 'none';
    return null;
  });
  return heroLoadPromise;
}
async function startShowroom(from){
  const wrap=$('sr-wrap'), loader=$('sr-loading');
  wrap.classList.add('open'); document.body.classList.add('lock'); loader?.classList.add('show');
  try{
    const [cat, showroomModule]=await Promise.all([loadCatalog(),import('./showroom.js')]);
    catalog=cat;track('cta',from);hero&&hero.pause(true);showroomModule.openShowroom(catalog);
  }catch(error){
    console.error('Showroom could not be loaded:',error);
    loader?.classList.remove('show');$('sr-nogl').classList.add('show');
  }
}
document.querySelectorAll('[data-showroom]').forEach(b => b.addEventListener('click', () => startShowroom(b.dataset.showroom)));
const wrap = $('sr-wrap'); new MutationObserver(() => { if (!wrap.classList.contains('open')) hero && hero.pause(false); }).observe(wrap, { attributes:true, attributeFilter:['class'] });
window.__askStone = s => { if (!s) return; $('message').value = `I'm interested in a stone like: ${s.name}. `; window.__setProject && window.__setProject('countertops'); track('cta', 'ask-' + s.id); $('quote').scrollIntoView({ behavior:'smooth', block:'center' }); setTimeout(() => $('message').focus(), 700); };

const form = $('qform');
$('project-photos')?.addEventListener('change',e=>{const box=$('photo-preview');box.innerHTML='';Array.from(e.target.files||[]).slice(0,3).forEach(f=>{if(!f.type.startsWith('image/'))return;const img=document.createElement('img');img.alt='Selected project photo preview';img.src=URL.createObjectURL(f);box.appendChild(img);});});
form.addEventListener('submit', async e => {
  e.preventDefault(); const err = $('err'), btn = $('send'); err.textContent = '';
  const body = Object.fromEntries(new FormData(form).entries());
  const files=Array.from($('project-photos')?.files||[]);if(files.length>3){err.textContent='Please choose no more than three photos.';return;}if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>1024*1024)){err.textContent='Each photo must be JPG, PNG or WebP and no larger than 1 MB.';return;}
  try{body.attachments=await Promise.all(files.map(f=>new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve({name:f.name,type:f.type,data:reader.result});reader.onerror=reject;reader.readAsDataURL(f);})));}catch{err.textContent='Could not read one of the selected photos.';return;}
  if ((body.name || '').trim().length < 2){ err.textContent = 'Please enter your name.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email || '')){ err.textContent = 'Please enter a valid email.'; return; }
  btn.disabled = true; btn.querySelector('span').textContent = 'Sending…';
  try {
    const r = await fetch('/api/quotes', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) });
    const d = await r.json().catch(() => ({})); if (!r.ok) throw new Error(d.error || 'Something went wrong. Please try again.');
    form.reset();$('photo-preview').innerHTML=''; window.__setProject && window.__setProject(''); form.classList.add('hide'); $('thanks').classList.add('show');
  } catch (ex){ err.textContent = ex.message; }
  btn.disabled = false; btn.querySelector('span').textContent = 'Send my request';
});
$('again').onclick = () => { $('thanks').classList.remove('show'); form.classList.remove('hide'); };

// Appointment availability is always checked on the server again at submission time.
const apptForm = $('appointment-form'), apptDate = $('a-date'), apptTime = $('a-time');
if (apptForm) {
  const nyDate = new Intl.DateTimeFormat('en-CA', {timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  apptDate.min = nyDate;
  apptDate.addEventListener('change', async () => {
    apptTime.innerHTML = '<option value="">Checking availability…</option>';
    if (!apptDate.value) return;
    try {
      const r=await fetch('/api/availability?date='+encodeURIComponent(apptDate.value));
      const d=await r.json(); if(!r.ok)throw new Error(d.error||'Could not load times.');
      apptTime.innerHTML='<option value="">Choose an available time</option>';
      d.slots.filter(s=>s.available).forEach(s=>{const o=document.createElement('option');o.value=s.time;o.textContent=new Date('2000-01-01T'+s.time+':00').toLocaleTimeString([],{timeZone:'America/New_York',hour:'numeric',minute:'2-digit'});apptTime.appendChild(o);});
      if(!apptTime.options.length||apptTime.options.length===1)apptTime.innerHTML='<option value="">No times available — choose another date</option>';
    } catch(ex){apptTime.innerHTML='<option value="">Availability unavailable</option>';$('a-error').textContent=ex.message;}
  });
  apptForm.addEventListener('submit',async e=>{
    e.preventDefault();const err=$('a-error'),btn=$('a-submit');err.textContent='';
    const body=Object.fromEntries(new FormData(apptForm).entries());
    if(!body.name||body.name.trim().length<2){err.textContent='Please enter your name.';return;}
    if(!body.email||! /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(body.email)){err.textContent='Please enter a valid email.';return;}
    if(!body.date||!body.time||!body.phone){err.textContent='Please provide your phone, date and available time.';return;}
    btn.disabled=true;btn.querySelector('span').textContent='Requesting…';
    try{const r=await fetch('/api/appointments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const d=await r.json();if(!r.ok)throw new Error(d.error||'Could not request appointment.');apptForm.reset();apptForm.classList.add('hide');$('a-thanks').classList.add('show');}
    catch(ex){err.textContent=ex.message;if(apptDate.value)apptDate.dispatchEvent(new Event('change'));}
    finally{btn.disabled=false;btn.querySelector('span').textContent='Request appointment';}
  });
  $('a-again').onclick=()=>{$('a-thanks').classList.remove('show');apptForm.classList.remove('hide');apptTime.innerHTML='<option value="">Choose a date first</option>';};
}
// Run the original cinematic particle intro, but never let it trap visitors on a blank screen.
function runIntro(replay = false){
  let revealed = false, finished = false, heroStartScheduled = false;
  const intro = $('intro');
  let safetyTimer;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    document.body.classList.remove('lock');
  };
  const startHero = () => {
    if (heroStartScheduled) return;
    heroStartScheduled = true;
    if (hero) hero.go(!!replay);
    else ensureHero().then(h=>h&&h.go(!!replay));
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(safetyTimer);
    reveal();
    if (intro){ intro.classList.remove('on','out'); intro.classList.add('off'); }
    document.body.classList.remove('lock');
    // Decorative WebGL must not compete with the page's first interactive paint
    // or the intro animation. Start it only after the intro has fully finished.
    if ('requestIdleCallback' in window) requestIdleCallback(startHero,{timeout:1800});
    else setTimeout(startHero,250);
  };
  // Never let the decorative intro hold the actual website hostage.
  safetyTimer = setTimeout(finish, 2200);
  try { playIntro({ onReveal: reveal, onDone: finish }); }
  catch (error) {
    console.warn('Cinematic intro unavailable; showing the full website.', error);
    finish();
  }
}
init().catch(error => {
  console.error('Optional page enhancement failed; keeping the website visible.', error);
  document.body.classList.add('ready');
  performance.mark?.('umg-page-ready');
});
runIntro(false);
$('replay').addEventListener('click', e => {
  e.preventDefault();
  scrollTo({ top:0, behavior:'smooth' });
  runIntro(true);
});

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]