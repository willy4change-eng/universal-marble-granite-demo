import * as THREE from 'three';

function darkMarble(size = 256){
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  g.fillStyle = '#1b1a1f'; g.fillRect(0, 0, size, size);
  let s = 5; const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 20; i++){ const x = r()*size, y = r()*size, rad = 30 + r()*90, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, 'rgba(90,86,96,.25)'); gr.addColorStop(1, 'rgba(90,86,96,0)'); g.fillStyle = gr; g.fillRect(0, 0, size, size); }
  g.lineCap = 'round';
  for (let i = 0; i < 10; i++){ let x = r()*size, y = r()*size, a = .7 + (r() - .5); g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 14; k++){ a += (r() - .5) * .8; x += Math.cos(a)*size/16; y += Math.sin(a)*size/16; g.lineTo(x, y); } g.strokeStyle = `rgba(214,170,110,${.2 + r()*.5})`; g.lineWidth = .8 + r()*2; g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const smooth = t => t * t * (3 - 2 * t);

export function initHero(canvas, opts = {}){
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias:false, powerPreference:'high-performance' }); } catch { return null; }
  const small = innerWidth < 760, N = small ? 150 : 360;
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? .85 : 1.05));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x040405);
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 60); camera.position.set(0, 0, 11);
  scene.add(new THREE.HemisphereLight(0x8a8fa8, 0x1a120c, .55));
  const key = new THREE.DirectionalLight(0xfff0dd, 1.6); key.position.set(4, 5, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8a3d, 2.2); rim.position.set(-6, -2, -3); scene.add(rim);
  const cursorLight = new THREE.PointLight(0xffa860, 60, 22, 2); cursorLight.position.set(0, 0, 5); scene.add(cursorLight);

  // two meshes: dark polished marble cubes + HDR glowing cubes
  const geo = new THREE.BoxGeometry(1, 1, 1);
  const own = new Uint8Array(N), idx = new Uint32Array(N); let nA = 0, nB = 0;
  for (let i = 0; i < N; i++){ own[i] = Math.random() < .24 ? 1 : 0; idx[i] = own[i] ? nB++ : nA++; }
  const stone = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ map: darkMarble(), roughness:.22, metalness:.15 }), nA);
  const glowMat = new THREE.MeshBasicMaterial({ color:0xffffff, toneMapped:false });
  const glow = new THREE.InstancedMesh(geo, glowMat, nB);
  const group = new THREE.Group(); group.add(stone, glow); scene.add(group);
  const pal = [[1.9, .8, .22], [1.9, 1.35, .6], [1.6, .45, .16], [2.1, 1.05, .35]], c = new THREE.Color();
  for (let i = 0; i < N; i++){
    if (own[i]){ const p = pal[Math.floor(Math.random() * pal.length)], k = .7 + Math.random() * .6; c.setRGB(p[0]*k, p[1]*k, p[2]*k); glow.setColorAt(idx[i], c); }
    else { const v = .75 + Math.random() * .5; c.setRGB(v, v, v); stone.setColorAt(idx[i], c); }
  }
  stone.instanceColor.needsUpdate = true; glow.instanceColor.needsUpdate = true;


  const T = [new Float32Array(N*3), new Float32Array(N*3), new Float32Array(N*3), new Float32Array(N*3)];
  const SC = [new Float32Array(N), new Float32Array(N), new Float32Array(N), new Float32Array(N)];
  const cols = Math.ceil(Math.sqrt(N * 1.9)), rows = Math.ceil(N / cols);
  for (let i = 0; i < N; i++){
    const y = 1 - (i / (N - 1)) * 2, rad = Math.sqrt(1 - y*y), th = i * 2.399963, sp = [Math.cos(th) * rad, y, Math.sin(th) * rad];
    T[0].set([sp[0]*2.1, sp[1]*2.1, sp[2]*2.1], i*3); SC[0][i] = .2 + Math.random()*.06;
    const cx = i % cols, cy = Math.floor(i / cols);
    T[1].set([(cx / cols - .5) * 7.4, (cy / rows - .5) * 4.2, Math.sin(cx * .35) * .12 + (Math.random() - .5) * .05], i*3); SC[1][i] = .2;
    const a = Math.random() * 6.283, b = Math.acos(2 * Math.random() - 1), rr = 3.4 + Math.random() * 5;
    T[2].set([rr * Math.sin(b) * Math.cos(a), rr * Math.sin(b) * Math.sin(a) * .7, rr * Math.cos(b) - 1], i*3); SC[2][i] = .1 + Math.random() * .4;
    T[3].set([sp[0]*1.5, sp[1]*1.5, sp[2]*1.5], i*3); SC[3][i] = .16;
  }
  const delay = new Float32Array(N).map(() => Math.random() * .45), rotSeed = new Float32Array(N * 3).map(() => Math.random() * 6.283);
  const dummy = new THREE.Object3D();
  const GROUP_POS = small ? [[0, 1.8, 0], [0, 1.3, -1], [0, 0, -2], [0, 1.4, 0]] : [[2.5, 0, 0], [0, .3, -.5], [0, 0, -1.5], [2.3, -.2, 0]];

  let introGo = !opts.delayIntro, mx = 0, my = 0, tmx = 0, tmy = 0, intro = 0, paused = false, inView = true, last = performance.now(), scrollF = 0;
  addEventListener('pointermove', e => { tmx = e.clientX / innerWidth - .5; tmy = e.clientY / innerHeight - .5; });
  function resize(){ renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); }
  addEventListener('resize', resize); resize();

  let frameId=0;
  function scheduleFrame(){
    if(!paused&&inView&&!document.hidden&&!frameId)frameId=requestAnimationFrame(frame);
  }
  function stopFrame(){
    if(frameId){cancelAnimationFrame(frameId);frameId=0;}
  }
  function frame(now){
    frameId=0;
    if(paused||!inView||document.hidden){last=now;return;}
    scheduleFrame();
    const dt = Math.min(.05, (now - last) / 1000); last = now; const time = now / 1000;
    if (introGo) intro = Math.min(1, intro + dt / 2.8);
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    scrollF += ((scrollY / max) * 3 - scrollF) * Math.min(1, dt * 5);
    const a = Math.min(2, Math.floor(scrollF)), f = scrollF - a;
    mx += (tmx - mx) * dt * 3; my += (tmy - my) * dt * 3;
    const Ta = T[a], Tb = T[a + 1], Sa = SC[a], Sb = SC[a + 1];
    for (let i = 0; i < N; i++){
      const d = delay[i], l = smooth(Math.min(1, Math.max(0, (f - d * .6) / (1 - d * .6)))), i3 = i * 3;
      let x = Ta[i3] + (Tb[i3] - Ta[i3]) * l, y = Ta[i3+1] + (Tb[i3+1] - Ta[i3+1]) * l, z = Ta[i3+2] + (Tb[i3+2] - Ta[i3+2]) * l, s = Sa[i] + (Sb[i] - Sa[i]) * l;
      const it = smooth(Math.min(1, Math.max(0, (intro - d * .8) / (1 - d * .8)))), k = 1 - it;
      x += (T[2][i3] * 1.7 - x) * k; y += (T[2][i3+1] * 1.7 - y) * k; z += (Math.min(T[2][i3+2] * 1.1, 3) - z) * k; s *= it * .9 + .1;
      dummy.position.set(x, y + Math.sin(time * .8 + rotSeed[i3]) * .03, z); dummy.scale.setScalar(s);
      dummy.rotation.set(rotSeed[i3] + time * .15 * k + k * 3, rotSeed[i3+1] + k * 3, rotSeed[i3+2]);
      if (k < .02 && l < .02 && a === 0) dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix(); (own[i] ? glow : stone).setMatrixAt(idx[i], dummy.matrix);
    }
    stone.instanceMatrix.needsUpdate = true; glow.instanceMatrix.needsUpdate = true;
    glowMat.color.setScalar(1.08 + Math.sin(time * 1.6) * .2);
    const g0 = GROUP_POS[a], g1 = GROUP_POS[a + 1], gl = smooth(f);
    group.position.set(g0[0] + (g1[0] - g0[0]) * gl, g0[1] + (g1[1] - g0[1]) * gl, g0[2] + (g1[2] - g0[2]) * gl);
    const slab = (a === 0 ? f : a === 1 ? 1 - f : 0);
    group.rotation.y += ((time * .25 * (1 - slab) + mx * .9) - group.rotation.y) * Math.min(1, dt * 3);
    group.rotation.x += ((my * .5 - slab * .35) - group.rotation.x) * Math.min(1, dt * 3);
    cursorLight.position.set(mx * 14 + group.position.x * .5, -my * 8, 4.5);
    renderer.render(scene, camera);
  }
  scheduleFrame();
  const viewObserver = new IntersectionObserver(entries=>{inView=!!entries[0]?.isIntersecting;if(!inView)stopFrame();else{last=performance.now();scheduleFrame();}},{threshold:0});
  viewObserver.observe(canvas);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFrame();else{last=performance.now();scheduleFrame();}});
  return {
    pause: v => { paused=!!v;if(paused)stopFrame();else{last=performance.now();scheduleFrame();} },
    go: reset => { if (reset) intro = 0; introGo = true; }
  };
}
