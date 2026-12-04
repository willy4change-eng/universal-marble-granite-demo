const SPECS = {
  'calacatta-oro':      { base:'#f2ede4', cloud:'#cfc6b6', vein:'#b5964f', veins:16, vw:3.2, angle:.7 },
  'nero-marquina':      { base:'#121212', cloud:'#2a2a2a', vein:'#f4f4f4', veins:14, vw:2.6, angle:-.6 },
  'travertino-navona':  { base:'#d8c6a4', cloud:'#bfa87f', vein:'#a58e66', veins:46, vw:1.4, angle:0 },
  'verde-alpi':         { base:'#1d4a39', cloud:'#2f6e55', vein:'#d3e6da', veins:22, vw:2.2, angle:.3 },
  'arabescato-corchia': { base:'#ebebec', cloud:'#b9bcc3', vein:'#7d818b', veins:24, vw:2.8, angle:1.0 },
  'onice-miele':        { base:'#cdbda0', cloud:'#e6dcc6', vein:'#a89878', veins:18, vw:2.2, angle:.5 }
};
const rng = seed => { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); };
const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
export function stoneCanvas(id, w = 520, h = 340){
  const spec = SPECS[id], c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'), r = rng(id.length * 97 + id.charCodeAt(0)), S = Math.max(w, h);
  g.fillStyle = spec.base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 44; i++){ const x = r()*w, y = r()*h, rad = 40 + r()*150, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, rgba(spec.cloud, .1 + r()*.16)); gr.addColorStop(1, rgba(spec.cloud, 0)); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
  g.lineCap = 'round'; g.lineJoin = 'round';
  for (let i = 0; i < spec.veins; i++){
    let x = r()*w, y = r()*h, a = spec.angle + (r() - .5) * .9; const steps = 16 + Math.floor(r()*16), lw = spec.vw * (.35 + r());
    g.beginPath(); g.moveTo(x, y); for (let k = 0; k < steps; k++){ a += (r() - .5) * .75; x += Math.cos(a)*S/20; y += Math.sin(a)*S/20; g.lineTo(x, y); }
    g.strokeStyle = rgba(spec.vein, .22 + r()*.6); g.lineWidth = lw; g.stroke(); g.strokeStyle = rgba(spec.vein, .1); g.lineWidth = lw * 3.2; g.stroke();
  }
  return c;
}