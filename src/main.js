import { initHero } from './hero3d.js';
import { openShowroom } from './showroom.js';
import { stoneCanvas } from './stones.js';
import { playIntro } from './intro.js';

const $ = id => document.getElementById(id);
let catalog = null;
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
  try { const r = await fetch('/api/catalog'); if (!r.ok) throw 0; catalog = await r.json(); } catch { document.body.classList.add('ready'); return; }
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
  // cards
  const cards = $('cards');
  catalog.projects.filter(p => p.id !== 'other').forEach((p, i) => {
    const a = document.createElement('article'); a.className = 'card glass reveal'; a.style.transitionDelay = (i * 100) + 'ms';
    a.innerHTML = `${ICONS[p.id] || ''}<span class="num">0${i + 1}</span><h3>${p.name}</h3><p>${p.text}</p><button class="link" data-project="${p.id}">Ask about this project →</button>`;
    cards.appendChild(a);
  });
  // swatches
  const sw = $('swatches');
  catalog.stones.forEach((s, i) => {
    const el = document.createElement('article'); el.className = 'sw glass reveal'; el.style.transitionDelay = (i * 70) + 'ms'; el.setAttribute('aria-label', s.name + ' – open in the 3D showroom');
    const ph = document.createElement('div'); ph.className = 'ph'; ph.appendChild(stoneCanvas(s.id));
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
  // Inventory is populated only from the stock feed, never inferred from sample renders.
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
  // Interactive surface studio: controls update one shared selection state.
  const studio=$('studio-stage'), studioStones=$('studio-stones');
  if(studio&&studioStones){
    const roomNames={kitchen:'Warm modern kitchen',bath:'Quiet luxury bathroom',fireplace:'Statement fireplace'};
    const roomButtons=$('studio-rooms');
    const finishButtons=document.querySelectorAll('[data-finish-choice]');
    const syncButtons=(container,attribute,value)=>container?.querySelectorAll('button').forEach(button=>{
      const active=button.dataset[attribute]===value;
      button.classList.toggle('active',active);
      button.setAttribute('aria-pressed',String(active));
    });
    const launchStudioPreview=()=>startShowroom('surface-studio',{
      room:studio.dataset.room==='bath'?'spa':studio.dataset.room==='fireplace'?'living':'kitchen',
      stone:studio.dataset.stone,
      finish:studio.dataset.finish
    });
    const selectStone=id=>{
      const stone=catalog.stones.find(item=>item.id===id);if(!stone)return;
      studio.dataset.stone=stone.id;
      $('studio-selection').textContent=stone.name;
      $('studio-description').textContent=stone.blurb;
      syncButtons(studioStones,'stoneChoice',stone.id);
      studio.setAttribute('aria-label',(roomNames[studio.dataset.room]||'Room')+' with '+stone.name+' in the live 3D showroom');
    };
    const selectRoom=id=>{
      if(!roomNames[id])return;
      studio.dataset.room=id;
      $('studio-room-label').textContent=roomNames[id];
      syncButtons(roomButtons,'roomChoice',id);
      studio.setAttribute('aria-label',roomNames[id]+' with '+(catalog.stones.find(x=>x.id===studio.dataset.stone)?.name||'selected stone')+' in the live 3D showroom');
    };
    const selectFinish=id=>{
      if(!['polished','honed'].includes(id))return;
      studio.dataset.finish=id;
      syncButtons(studio,'finishChoice',id);
    };
    const swatches=['linear-gradient(135deg,#eee9df,#b59b79)','linear-gradient(135deg,#171717,#77716b)','linear-gradient(135deg,#e0d2bc,#a88e6b)','linear-gradient(135deg,#243b31,#8b9b86)','linear-gradient(135deg,#eee,#999)','linear-gradient(135deg,#e8d5b7,#aa8459)'];
    catalog.stones.forEach((stone,index)=>{
      const button=document.createElement('button');button.type='button';button.dataset.stoneChoice=stone.id;button.setAttribute('aria-pressed','false');
      const dot=document.createElement('i');dot.setAttribute('aria-hidden','true');dot.style.setProperty('--swatch',swatches[index%swatches.length]);
      const label=document.createElement('span');label.textContent=stone.name;
      button.append(dot,label);studioStones.append(button);
    });
    studioStones.addEventListener('click',event=>{
      const button=event.target.closest('button[data-stone-choice]');
      if(button&&studioStones.contains(button)){selectStone(button.dataset.stoneChoice);launchStudioPreview();}
    });
    roomButtons?.addEventListener('click',event=>{
      const button=event.target.closest('button[data-room-choice]');
      if(button&&roomButtons.contains(button)){selectRoom(button.dataset.roomChoice);launchStudioPreview();}
    });
    finishButtons.forEach(button=>button.addEventListener('click',()=>{selectFinish(button.dataset.finishChoice);launchStudioPreview();}));
    $('studio-open-3d')?.addEventListener('click',launchStudioPreview);
    selectStone(catalog.stones[0]?.id);
    selectRoom(studio.dataset.room||'kitchen');
    selectFinish(studio.dataset.finish||'polished');
    $('studio-ask')?.addEventListener('click',()=>{
      const stone=catalog.stones.find(item=>item.id===studio.dataset.stone);
      if(stone)window.__askStone(stone);
    });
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
let heroStarted = false;
function ensureHero(){
  if (heroStarted) return hero;
  heroStarted = true;
  try { hero = initHero($('bg'), { delayIntro:true }); }
  catch (error) { console.warn('Decorative hero animation unavailable; continuing with the website.', error); }
  if (!hero) $('bg').style.display = 'none';
  else if ($('sr-wrap')?.classList.contains('open')) hero.pause(true);
  return hero;
}
async function startShowroom(from, previewOptions={}){
  // A fast visitor can click before the catalog request finishes. Never silently
  // discard that first click; fetch the small catalog and continue into the room.
  if(!catalog){
    try{const r=await fetch('/api/catalog');if(!r.ok)throw new Error('Catalog unavailable');catalog=await r.json();}
    catch(error){console.error('Showroom catalog could not be loaded:',error);return;}
  }
  track('cta',from);hero&&hero.pause(true);openShowroom(catalog,previewOptions);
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
  let revealed = false, finished = false;
  const intro = $('intro');
  let safetyTimer;
  const reveal = () => {
    if (revealed) return;
    revealed = true;
    document.body.classList.add('ready');
    document.body.classList.remove('lock');
    // Paint the real page first; initialize the decorative WebGL hero afterward.
    if (hero) hero.go(!!replay);
    else setTimeout(() => { const h = ensureHero(); if (h) h.go(!!replay); }, 250);
  };
  const finish = () => {
    if (finished) return;
    finished = true;
    clearTimeout(safetyTimer);
    reveal();
    if (intro){ intro.classList.remove('on','out'); intro.classList.add('off'); }
    document.body.classList.remove('lock');
  };
  // Never let the decorative intro hold the actual website hostage.
  safetyTimer = setTimeout(finish, 2800);
  try { playIntro({ onReveal: reveal, onDone: finish }); }
  catch (error) {
    console.warn('Cinematic intro unavailable; showing the full website.', error);
    finish();
  }
}
init().catch(error => {
  console.error('Optional page enhancement failed; keeping the website visible.', error);
  document.body.classList.add('ready');
});
runIntro(false);
$('replay').addEventListener('click', e => {
  e.preventDefault();
  scrollTo({ top:0, behavior:'smooth' });
  runIntro(true);
});
