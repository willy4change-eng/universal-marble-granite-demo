// Cinematic intro: glowing particles converge into the wordmark, a light sweep, then a burst into the hero.
const ease = t => 1 - Math.pow(1 - t, 3);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function sprite(r, g, b){
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, `rgba(255,255,255,.58)`); gr.addColorStop(.14, `rgba(${r},${g},${b},.62)`); gr.addColorStop(.38, `rgba(${r},${g},${b},.16)`); gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return c;
}

export function playIntro({ onReveal, onDone } = {}){
  const el = document.getElementById('intro'), cv = document.getElementById('introc'), sub = document.getElementById('intro-sub'), skip = document.getElementById('skip');
  let revealed = false, finished = false, raf = 0;
  const reveal = () => { if (!revealed){ revealed = true; onReveal && onReveal(); } };
  const finish = () => {
    if (finished) return; finished = true; cancelAnimationFrame(raf); reveal();
    el.classList.add('out'); document.body.classList.remove('lock'); removeEventListener('keydown', onKey);
    setTimeout(() => { el.classList.remove('on'); el.classList.add('off'); sub.classList.remove('show'); onDone && onDone(); }, 480);
  };
  const onKey = e => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish(); };
  if (!el || !cv || matchMedia('(prefers-reduced-motion: reduce)').matches){ if (el) el.classList.add('off'); reveal(); onDone && onDone(); return; }

  el.classList.remove('off', 'out'); el.classList.add('on'); document.body.classList.add('lock');
  skip.onclick = finish; addEventListener('keydown', onKey);
  // Make the actual page interactive immediately; the cinematic layer is only
  // decorative and must never gate content behind font loading or canvas work.
  reveal();

  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const coarsePointer = matchMedia('(pointer: coarse)').matches;
  const lowPower = coarsePointer || !!connection?.saveData ||
    (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4) ||
    (navigator.deviceMemory > 0 && navigator.deviceMemory <= 4);
  const targetFrameMs = 1000 / 30;
  let lastFrame = 0;
  if (lowPower) {
    // Phones, data-saver users and low-core devices get a still luxury title
    // card instead of thousands of particle draw calls and a blocking canvas scan.
    const dpr = Math.min(devicePixelRatio || 1, .9), w = innerWidth, h = innerHeight;
    cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    const ctx = cv.getContext('2d');
    if (ctx) {
      ctx.scale(dpr, dpr);
      const glow = ctx.createRadialGradient(w / 2, h * .46, 0, w / 2, h * .46, Math.max(w * .5, 220));
      glow.addColorStop(0, 'rgba(180,139,82,.16)'); glow.addColorStop(1, 'rgba(5,5,6,0)');
      ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);
      const size = Math.min(112, Math.max(42, w * .155));
      ctx.font = '300 ' + size + 'px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#f2e6d1';
      ctx.shadowColor = 'rgba(214,174,112,.42)'; ctx.shadowBlur = 22;
      ctx.fillText('UNIVERSAL', w / 2, h * .46);
      ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(225,199,154,.62)'; ctx.lineWidth = 1;
      const rule = Math.min(w * .42, 420), y = h * .46 + size * .62;
      ctx.beginPath(); ctx.moveTo(w / 2 - rule / 2, h * .46 - size * .68);
      ctx.lineTo(w / 2 + rule / 2, h * .46 - size * .68);
      ctx.moveTo(w / 2 - rule / 2, y); ctx.lineTo(w / 2 + rule / 2, y); ctx.stroke();
      sub.style.top = y + 'px';
    }
    sub.classList.add('show');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) finish(); else setTimeout(finish, 650);
    return;
  }
  const fontReady = (document.fonts && document.fonts.load)
    ? Promise.race([document.fonts.load('300 120px "Cormorant Garamond"'), new Promise(r => setTimeout(r, 120))])
    : Promise.resolve();
  // Let the first page frame and its controls paint before preparing the optional
  // particle field. If a visitor skips the intro during this gap, no canvas work runs.
  fontReady.then(() => {
    if (finished) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
    if (finished) return;
    const renderScale = .8, dpr = Math.min(devicePixelRatio || 1, 1.1);
    const w = Math.max(1, Math.round(innerWidth * renderScale)), h = Math.max(1, Math.round(innerHeight * renderScale));
    cv.width = w * dpr; cv.height = h * dpr; cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px';
    const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);

    // sample the wordmark into target points
    const off = document.createElement('canvas'); off.width = w; off.height = h; const o = off.getContext('2d');
    const WORD = 'UNIVERSAL'; let fs = 200; const family = 'Cormorant Garamond, Georgia, serif';
    o.font = `300 ${fs}px ${family}`; if ('letterSpacing' in o) o.letterSpacing = (fs * .05) + 'px';
    const mw = o.measureText(WORD).width; fs = Math.floor(fs * Math.min(1, (w * .86) / mw));
    o.font = `300 ${fs}px ${family}`; if ('letterSpacing' in o) o.letterSpacing = (fs * .05) + 'px';
    o.fillStyle = '#fff'; o.textAlign = 'center'; o.textBaseline = 'middle'; const cy = h * .47; o.fillText(WORD, w / 2, cy);
    const img = o.getImageData(0, 0, w, h).data;
    const particleBudget = innerWidth < 700 ? 450 : 600;
    // Estimate a sampling stride once instead of repeatedly scanning the full
    // canvas at increasing resolutions on the main thread.
    const step = Math.max(3, Math.ceil(Math.sqrt((w * h * .18) / particleBudget)));
    const pts = [];
    for (let y = 0; y < h; y += step) for (let x = 0; x < w; x += step) {
      if (img[(y * w + x) * 4 + 3] > 150) pts.push(x, y);
    }
    const N = pts.length / 2, R = Math.max(w, h);
    const sx = new Float32Array(N), sy = new Float32Array(N), dl = new Float32Array(N), sd = new Float32Array(N), ci = new Uint8Array(N), sz = new Float32Array(N), bv = new Float32Array(N);
    for (let i = 0; i < N; i++){
      const a = Math.random() * 6.2832, r = R * (.55 + Math.random() * .7);
      sx[i] = w / 2 + Math.cos(a) * r; sy[i] = h / 2 + Math.sin(a) * r * .75; dl[i] = Math.random() * .55; sd[i] = Math.random() * 6.28;
      ci[i] = Math.random() < .55 ? 0 : Math.random() < .6 ? 1 : 2; sz[i] = (step * .82) * (.75 + Math.random() * .5); bv[i] = 160 + Math.random() * 520;
    }
    const sprites = [sprite(205, 157, 91), sprite(238, 207, 151), sprite(255, 246, 226)];
    sub.style.top = ((cy + fs * .62) / renderScale) + 'px';
    // Keep the brand moment cinematic but short; cap low-power devices at 30fps.
    const T_CONV = .78, T_HOLD = 1.05, T_END = 1.8, t0 = performance.now();

    function frame(now){
      if (finished) return;
      if (now - lastFrame < targetFrameMs - 1){ raf = requestAnimationFrame(frame); return; }
      lastFrame = now;
      const t = (now - t0) / 1000;
      ctx.globalCompositeOperation = 'source-over'; ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      // ambient glow behind the word
      const ga = clamp((t - .75) / 1.6) * (1 - clamp((t - T_HOLD) / .75)), gr = ctx.createRadialGradient(w / 2, cy, 0, w / 2, cy, Math.max(w * .48, 260));
      gr.addColorStop(0, `rgba(238,196,132,${.15 * ga})`); gr.addColorStop(.55, `rgba(154,119,75,${.065 * ga})`); gr.addColorStop(1, 'rgba(225,174,104,0)'); ctx.fillStyle = gr; ctx.fillRect(0, 0, w, h);
      // Fine architectural rules and a quiet light sweep frame the wordmark.
      const lineAlpha = clamp((t-.55)/.9) * (1-clamp((t-T_HOLD)/.5));
      ctx.globalAlpha=lineAlpha*.55;ctx.strokeStyle='rgba(225,199,154,.72)';ctx.lineWidth=1;
      const ruleW=Math.min(w*.42,420), ruleY=cy+fs*.55;
      ctx.beginPath();ctx.moveTo(w/2-ruleW/2,cy-fs*.62);ctx.lineTo(w/2+ruleW/2,cy-fs*.62);ctx.moveTo(w/2-ruleW/2,ruleY);ctx.lineTo(w/2+ruleW/2,ruleY);ctx.stroke();ctx.globalAlpha=1;
      const sweepX = w * (-.1 + 1.2 * clamp((t - .8) / .65)), bt = clamp((t - 1.48) / (T_END - 1.48));
      if (t > .88 && !sub.classList.contains('show')) sub.classList.add('show');
      if (t > T_HOLD) { reveal(); el.classList.add('burst'); }
      for (let i = 0; i < N; i++){
        const tx = pts[i * 2], ty = pts[i * 2 + 1];
        const p = ease(clamp((t - dl[i]) / (T_CONV - .55))), sw = (1 - p);
        let x = sx[i] + (tx - sx[i]) * p + Math.cos(sd[i] + t * 3) * sw * 46, y = sy[i] + (ty - sy[i]) * p + Math.sin(sd[i] + t * 3) * sw * 46;
        let a = .25 + .75 * p, s = sz[i];
        if (p >= 1){ x += Math.sin(t * 2.4 + sd[i]) * .6; y += Math.cos(t * 2.1 + sd[i]) * .6; }
        const d = (tx - sweepX) / 80, boost = Math.exp(-d * d); s *= 1 + boost * .35; a = Math.min(.78, a + boost * .12);
        if (bt > 0){ const dx = tx - w / 2, dy = ty - cy, L = Math.hypot(dx, dy) || 1, k = Math.pow(bt, 1.35) * Math.min(42,bv[i]*.09); x = tx + dx / L * k + Math.cos(sd[i]) * k * .12; y = ty + dy / L * k * .7 + Math.sin(sd[i]) * k * .12; a *= 1 - bt; s *= 1 + bt * .22; }
        ctx.globalAlpha = a; ctx.drawImage(sprites[ci[i]], x - s, y - s, s * 2, s * 2);
      }
      // Resolve the particle field into a genuinely readable wordmark. The crisp
      // type sits above the glow so the brand is never lost in the light effects.
      const titleAlpha = clamp((t - .48) / .28) * (1 - clamp((t - 1.74) / .06));
      if (titleAlpha > 0) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = titleAlpha;
        ctx.font = `300 ${fs}px ${family}`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = '#f7eddc'; ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0; ctx.fillText(WORD, w / 2, cy);
        ctx.globalAlpha = titleAlpha * .42; ctx.strokeStyle = '#fff3df'; ctx.lineWidth = Math.max(.6, fs / 420); ctx.strokeText(WORD, w / 2, cy);
      }
      ctx.globalAlpha = 1;
      if (t > T_HOLD + .42) el.classList.add('out');
      if (t >= T_END) return finish();
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    }));
  }).catch(error => {
    console.warn('Cinematic intro animation could not start; revealing the website.', error);
    finish();
  });
}

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]