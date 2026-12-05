import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const $ = id => document.getElementById('sr-' + id);
const canvas = $('stage');
const W = 16, D = 12, H = 4.2, EYE = 1.62;
const OFFSET = { gallery: 0, kitchen: 40, spa: 80, living: 120 };
const EXTRA_ROOMS = [{ id:'living', name:'Living & Fireplace', blurb:'Bookmatched feature walls, statement fireplaces and living-room stone.' }];

/* ---------- stone texture generator ---------- */
const STONES = {
  'calacatta-oro':      { base:'#f2ede4', cloud:'#cfc6b6', vein:'#b5964f', veins:16, vw:3.2, angle:.7,  rough:.18 },
  'nero-marquina':      { base:'#121212', cloud:'#2a2a2a', vein:'#f4f4f4', veins:14, vw:2.6, angle:-.6, rough:.12 },
  'travertino-navona':  { base:'#d8c6a4', cloud:'#bfa87f', vein:'#a58e66', veins:46, vw:1.4, angle:0,   rough:.55 },
  'verde-alpi':         { base:'#1d4a39', cloud:'#2f6e55', vein:'#d3e6da', veins:22, vw:2.2, angle:.3,  rough:.14 },
  'arabescato-corchia': { base:'#ebebec', cloud:'#b9bcc3', vein:'#7d818b', veins:24, vw:2.8, angle:1.0, rough:.2  },
  'onice-miele':        { base:'#cdbda0', cloud:'#e6dcc6', vein:'#a89878', veins:18, vw:2.2, angle:.5,  rough:.35 },
};
function rng(seed){ let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
function rgba(hex, a){ const n = parseInt(hex.slice(1), 16); return `rgba(${n>>16},${(n>>8)&255},${n&255},${a})`; }
function stoneCanvas(spec, size = 768, seed = 7){
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d', { alpha:false }); const r = rng(seed);
  g.fillStyle = spec.base; g.fillRect(0,0,size,size);
  // Large, soft mineral clouds give each slab depth before the veins are drawn.
  for(let i=0;i<90;i++){
    const x=r()*size,y=r()*size,rx=28+r()*260,ry=18+r()*190;
    g.save();g.translate(x,y);g.rotate((r()-.5)*1.7);g.scale(1,ry/rx);
    const gr=g.createRadialGradient(0,0,0,0,0,rx);
    gr.addColorStop(0,rgba(spec.cloud,.035+r()*.12));
    gr.addColorStop(.58,rgba(spec.cloud,.025+r()*.045));
    gr.addColorStop(1,rgba(spec.cloud,0));
    g.fillStyle=gr;g.beginPath();g.arc(0,0,rx,0,Math.PI*2);g.fill();g.restore();
  }
  // Fine mineral grain: restrained multi-scale noise, not a flat computer gradient.
  const image=g.getImageData(0,0,size,size),px=image.data;
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    const i=(y*size+x)*4;
    const n=(r()-.5)*5.5 + Math.sin(x*.035+y*.019)*.75 + Math.sin(x*.009-y*.013)*.9;
    px[i]=Math.max(0,Math.min(255,px[i]+n));
    px[i+1]=Math.max(0,Math.min(255,px[i+1]+n));
    px[i+2]=Math.max(0,Math.min(255,px[i+2]+n));
  }
  g.putImageData(image,0,0);
  g.lineCap='round';g.lineJoin='round';
  const drawVein=(pts,w,alpha)=>{
    const path=()=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<pts.length-1;k++){const a=pts[k],b=pts[k+1];g.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);}g.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);};
    path();g.strokeStyle=rgba(spec.vein,alpha*.17);g.lineWidth=w*7.2;g.stroke();
    path();g.strokeStyle=rgba(spec.vein,alpha*.42);g.lineWidth=w*2.2;g.stroke();
    path();g.strokeStyle=rgba(spec.vein,alpha);g.lineWidth=Math.max(.38,w*.3);g.stroke();
    // A fine highlight/shadow pair gives the mineral fracture a little depth.
    g.save();g.translate(-.7,-.55);path();g.strokeStyle='rgba(255,255,255,.11)';g.lineWidth=Math.max(.35,w*.16);g.stroke();g.restore();
  };
  const primary=Math.max(7,Math.round(spec.veins*.55));
  for(let i=0;i<primary;i++){
    let x=r()*size,y=r()*size,ang=spec.angle+(r()-.5)*.52;
    const steps=24+Math.floor(r()*30),w=spec.vw*(.48+r()*1.1),pts=[[x,y]];
    for(let k=0;k<steps;k++){
      ang+=(r()-.5)*.34;
      x+=Math.cos(ang)*size/31;y+=Math.sin(ang)*size/31;
      pts.push([x,y]);
    }
    drawVein(pts,w,.42+r()*.5);
    // Fine offshoots follow the geological direction instead of appearing as random scratches.
    if(i%2===0){
      const at=Math.floor(pts.length*(.28+r()*.48)),p=pts[at],branch=[];
      let bx=p[0],by=p[1],ba=ang+(r()-.5)*1.05;
      branch.push([bx,by]);
      for(let k=0;k<8+Math.floor(r()*8);k++){ba+=(r()-.5)*.42;bx+=Math.cos(ba)*size/58;by+=Math.sin(ba)*size/58;branch.push([bx,by]);}
      drawVein(branch,w*.28,.24+r()*.25);
    }
  }
  // Sparse hairline mineral threads and natural flecks finish the slab without over-patterning it.
  for(let i=0;i<Math.round(spec.veins*1.7);i++){
    let x=r()*size,y=r()*size,a=spec.angle+(r()-.5)*.9;
    g.beginPath();g.moveTo(x,y);
    for(let k=0;k<10;k++){a+=(r()-.5)*.48;x+=Math.cos(a)*size/105;y+=Math.sin(a)*size/105;g.lineTo(x,y);}
    g.strokeStyle=rgba(spec.vein,.08+r()*.18);g.lineWidth=.35+r()*.55;g.stroke();
  }
  for(let i=0;i<size*1.3;i++){
    const x=r()*size,y=r()*size,a=.018+r()*.055;
    g.fillStyle=rgba(spec.vein,a);g.fillRect(x,y,.4+r()*.9,.4+r()*.9);
  }
  return c;
}
function tex(canvas, rx = 1, ry = 1){
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  // Mobile GPUs pay a large cost for high anisotropy on every architectural surface.
  t.anisotropy = Math.min(renderer?.capabilities?.getMaxAnisotropy?.() || 1, matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches ? 2 : 8);
  return t;
}
function contactShadowCanvas(size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');
  const grad=g.createRadialGradient(size/2,size/2,2,size/2,size/2,size*.49);
  grad.addColorStop(0,'rgba(12,9,6,.34)');grad.addColorStop(.38,'rgba(12,9,6,.2)');grad.addColorStop(.72,'rgba(12,9,6,.07)');grad.addColorStop(1,'rgba(12,9,6,0)');
  g.fillStyle=grad;g.fillRect(0,0,size,size);return c;
}
function floorShadow(group,x,z,w,d,opacity=.4){
  const mat=mats.contactShadow.clone();mat.opacity=opacity;
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);
  mesh.rotation.x=-Math.PI/2;mesh.position.set(x,.026,z);mesh.renderOrder=1;group.add(mesh);return mesh;
}

// Reusable, geometry-shared Kentia palm. Every room uses the same individually
// tapered leaflets, curved rachises and stone planter language as the spa.
let kentiaTemplate=null, kentiaPotMaterial=null, kentiaSoilMaterial=null;
function addKentiaPlanter(group,x,z,scale=1,potHeight=.39,rTop=.205,rBottom=.165,potColor=0xd8cbbb){
  if(!kentiaTemplate){
    kentiaTemplate=new THREE.Group();
    const stemMat=new THREE.MeshStandardMaterial({color:0x806b48,roughness:.86});
    const midribMat=new THREE.MeshStandardMaterial({color:0x9ba77a,roughness:.82});
    const greens=[
      new THREE.MeshStandardMaterial({color:0x344f39,roughness:.9,side:THREE.DoubleSide}),
      new THREE.MeshStandardMaterial({color:0x496747,roughness:.9,side:THREE.DoubleSide}),
      new THREE.MeshStandardMaterial({color:0x5b754d,roughness:.92,side:THREE.DoubleSide})
    ];
    const makeLeaf=(base,tip,width,material)=>{
      const axis=new THREE.Vector3().subVectors(tip,base);
      const side=new THREE.Vector3(-axis.z,0,axis.x).normalize();
      if(side.lengthSq()<.01)side.set(1,0,0);
      const verts=[],indices=[],steps=9,across=4;
      for(let j=0;j<=steps;j++){
        const t=j/steps,center=base.clone().addScaledVector(axis,t);
        const half=width*Math.pow(Math.sin(Math.PI*t),.78);
        for(let k=0;k<=across;k++){
          const u=k/across*2-1,p=center.clone().addScaledVector(side,u*half);
          p.y+=.035*Math.sin(Math.PI*t)*(1-u*u);
          p.addScaledVector(axis.clone().normalize(),-.018*Math.abs(u)*Math.sin(Math.PI*t));
          verts.push(p.x,p.y,p.z);
        }
      }
      for(let j=0;j<steps;j++)for(let k=0;k<across;k++){
        const a=j*(across+1)+k,b=a+across+1;indices.push(a,b,a+1,b,b+1,a+1);
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));geo.setIndex(indices);geo.computeVertexNormals();
      kentiaTemplate.add(new THREE.Mesh(geo,material));
      const mid=new THREE.CatmullRomCurve3([base.clone(),base.clone().lerp(tip,.38).add(new THREE.Vector3(0,.025,0)),base.clone().lerp(tip,.72),tip.clone()]);
      kentiaTemplate.add(new THREE.Mesh(new THREE.TubeGeometry(mid,12,.006,5,false),midribMat));
    };
    for(let f=0;f<5;f++){
      const angle=f*Math.PI*2/5+.28,radial=new THREE.Vector3(Math.cos(angle),0,Math.sin(angle));
      const side=new THREE.Vector3(-radial.z,0,radial.x);
      const reach=.66+(f%2)*.12,height=1.18+(f%3)*.12;
      const rachis=new THREE.CatmullRomCurve3([
        new THREE.Vector3(0,.05,0),radial.clone().multiplyScalar(.22).add(new THREE.Vector3(0,.52,0)),
        radial.clone().multiplyScalar(.55).add(new THREE.Vector3(0,height*.88,0)),
        radial.clone().multiplyScalar(reach).add(new THREE.Vector3(0,height,0))
      ]);
      kentiaTemplate.add(new THREE.Mesh(new THREE.TubeGeometry(rachis,24,.012,7,false),stemMat));
      for(let n=2;n<=12;n++){
        const t=n/14,center=rachis.getPoint(t),tangent=rachis.getTangent(t).normalize();
        const length=(.43*Math.sin(Math.PI*t)+.06)*(1-(f%2)*.12);
        for(const sign of [-1,1]){
          const direction=side.clone().multiplyScalar(sign).addScaledVector(radial,.16).add(new THREE.Vector3(0,-.2,0)).normalize();
          const base=center.clone().addScaledVector(tangent,.012),tip=base.clone().addScaledVector(direction,length);
          makeLeaf(base,tip,.052+(1-t)*.018,greens[(f+n+(sign>0?1:0))%greens.length]);
        }
      }
    }
    const moss=new THREE.Mesh(new THREE.SphereGeometry(.14,20,12),new THREE.MeshStandardMaterial({color:0x536044,roughness:1}));
    moss.scale.set(1,.18,1);moss.position.set(0,.025,0);kentiaTemplate.add(moss);
    kentiaPotMaterial=new THREE.MeshPhysicalMaterial({color:0xd8cbbb,roughness:.36,clearcoat:.18});
    kentiaSoilMaterial=new THREE.MeshStandardMaterial({color:0x30251d,roughness:1});
  }
  const planter=new THREE.Group();planter.position.set(x,0,z);planter.scale.setScalar(scale);group.add(planter);
  const potMat=potColor===0xd8cbbb?kentiaPotMaterial:new THREE.MeshPhysicalMaterial({color:potColor,roughness:.4,clearcoat:.12});
  const pot=new THREE.Mesh(new THREE.CylinderGeometry(rTop,rBottom,potHeight,48,1,false),potMat);
  pot.position.y=potHeight/2;planter.add(pot);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(rTop-.007,.018,10,48),potMat);
  rim.position.y=potHeight-.008;planter.add(rim);
  const soil=new THREE.Mesh(new THREE.CircleGeometry(rTop-.031,40),kentiaSoilMaterial);
  soil.rotation.x=-Math.PI/2;soil.position.y=potHeight+.002;planter.add(soil);
  const foliage=kentiaTemplate.clone(true);foliage.position.y=potHeight+.004;planter.add(foliage);
  return planter;
}

function floorCanvas(size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');
  g.fillStyle='#c9b99e';g.fillRect(0,0,size,size);
  const r=rng(4817);
  for(let i=0;i<7000;i++){const v=145+Math.floor(r()*65);g.fillStyle='rgba('+v+','+(v-7)+','+(v-18)+','+(.012+r()*.025)+')';g.fillRect(r()*size,r()*size,1+r()*2,1+r()*2);}
  g.strokeStyle='rgba(72,59,43,.16)';g.lineWidth=2;
  for(let i=1;i<3;i++){const q=size*i/3;g.beginPath();g.moveTo(q,0);g.lineTo(q,size);g.moveTo(0,q);g.lineTo(size,q);g.stroke();}
  g.strokeStyle='rgba(255,248,232,.18)';g.lineWidth=1;
  for(let i=1;i<3;i++){const q=size*i/3+2;g.beginPath();g.moveTo(q,0);g.lineTo(q,size);g.moveTo(0,q);g.lineTo(size,q);g.stroke();}
  return c;
}

/* ---------- state ---------- */
let catalog = null, renderer, scene, camera, started = false, running = false, firstFrameLogged = false;
const rooms = {};           // id -> { group, stands, doors, products, lights, hotspots[] }
let current = null, standIdx = 0, moving = false, releaseFadeAfterRender = false, hideLoadingAfterRender = false;
let yaw = 0, pitch = 0, targetYaw = 0, targetPitch = 0, fov = 68;
let lightingMode='day', keyLightRef=null, hemiLightRef=null, fillLightRef=null;
let stoneFinish='polished';
const clickables = [];      // meshes/sprites for raycast
const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
const mats = {};            // shared materials
const stoneCanvases = {};
const showroomSurfaces = []; // individually swappable stone surfaces
const animatedFlames = [];
const animatedFireLights = [];

/* ---------- helpers ---------- */
function track(type, id){ if (window.__track) return window.__track(type, id); fetch('/api/track', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({type, id}), keepalive:true }).catch(()=>{}); }
const ease = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;

function ringTexture(label){
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  g.beginPath(); g.arc(64, 64, 46, 0, Math.PI*2); g.fillStyle = 'rgba(12,10,8,.55)'; g.fill();
  g.lineWidth = 5; g.strokeStyle = '#ecd29a'; g.stroke();
  g.fillStyle = '#ecd29a'; g.font = '600 56px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, 64, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function labelTexture(text){
  const c = document.createElement('canvas'); c.width = 512; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = 'rgba(12,10,8,.78)'; g.beginPath(); g.roundRect(6, 20, 500, 88, 44); g.fill();
  g.lineWidth = 3; g.strokeStyle = '#dcb870'; g.stroke();
  g.fillStyle = '#f4ede1'; g.font = '500 34px Inter, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text + '  →', 256, 66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ---------- room building ---------- */
function makeMaterials(){
  const plasterMap=tex(plasterCanvas(),2.2,1.4);
  mats.plaster = new THREE.MeshStandardMaterial({ color:0xffffff, map:plasterMap, roughness:.98, bumpMap:plasterMap, bumpScale:.006 });
  mats.ceiling = new THREE.MeshBasicMaterial({ color:0xf3eee5, side:THREE.DoubleSide });
  mats.dark    = new THREE.MeshStandardMaterial({ color:0x1c1a17, roughness:.6, metalness:.3 });
  mats.brass   = new THREE.MeshStandardMaterial({ color:0xc9a15a, roughness:.3, metalness:.9 });
  const woodMap=tex(woodCanvas(),1.2,1.8);
  mats.walnut  = new THREE.MeshStandardMaterial({ color:0xffffff, map:woodMap, roughness:.58, metalness:0, bumpMap:woodMap, bumpScale:.018 });
  mats.glow    = new THREE.MeshBasicMaterial({ color:0xfff0d0 });
  mats.warmGlow= new THREE.MeshBasicMaterial({ color:0xffd9a0 });
  mats.glass   = new THREE.MeshPhysicalMaterial({ color:0xe2e9e8, transparent:true, opacity:.16, roughness:.12, metalness:.02, transmission:.24, thickness:.18, depthWrite:false, envMapIntensity:1.05, side:THREE.DoubleSide });
  const linenMap=tex(textileCanvas('#cbbfa9'),2.5,2.5);
  const rugMap=tex(rugCanvas(),3.2,2.2);
  const leatherMap=tex(leatherCanvas(),2.4,1.6);
  mats.fabric  = new THREE.MeshStandardMaterial({ color:0xffffff, map:linenMap, roughness:.96, bumpMap:linenMap, bumpScale:.018 });
  mats.upholstery = new THREE.MeshStandardMaterial({color:0xffffff,map:tex(textileCanvas('#938879'),3,2),roughness:.98,bumpMap:linenMap,bumpScale:.022});
  mats.rug = new THREE.MeshStandardMaterial({color:0xffffff,map:rugMap,roughness:1,bumpMap:rugMap,bumpScale:.028});
  mats.leather = new THREE.MeshPhysicalMaterial({color:0xffffff,map:leatherMap,roughness:.66,clearcoat:.12,clearcoatRoughness:.5,bumpMap:leatherMap,bumpScale:.012});
  const sofaMap=tex(textileCanvas('#b5a38e'),3.1,2.1);
  mats.sofa = new THREE.MeshStandardMaterial({color:0xb5a38e,map:sofaMap,roughness:.96,bumpMap:sofaMap,bumpScale:.01});
  mats.ceramic = new THREE.MeshPhysicalMaterial({color:0xd8cbb7,roughness:.28,clearcoat:.4});
  mats.blackGlass = new THREE.MeshPhysicalMaterial({color:0x111416,roughness:.12,metalness:.28,clearcoat:1,clearcoatRoughness:.08});
  mats.steel = new THREE.MeshStandardMaterial({color:0x9ba2a3,roughness:.26,metalness:.82});
  mats.kitchenIvory = new THREE.MeshPhysicalMaterial({color:0xece7dd,roughness:.72,metalness:0,clearcoat:.08,clearcoatRoughness:.7});
  mats.kitchenInset = new THREE.MeshStandardMaterial({color:0xf8f5ee,roughness:.82});
  mats.kitchenHardware = new THREE.MeshStandardMaterial({color:0xb78d51,roughness:.27,metalness:.86});
  mats.appliance = new THREE.MeshStandardMaterial({color:0x9ba2a4,roughness:.24,metalness:.84});
  mats.applianceGlass = new THREE.MeshPhysicalMaterial({color:0x101416,roughness:.12,metalness:.28,clearcoat:1,clearcoatRoughness:.08});
  const floorTexture=tex(floorCanvas(),2.2,2.2);
  mats.floor = new THREE.MeshStandardMaterial({ map:floorTexture, roughness:.78, metalness:0, bumpMap:floorTexture, bumpScale:.009 });
  const contactTexture=new THREE.CanvasTexture(contactShadowCanvas());contactTexture.colorSpace=THREE.SRGBColorSpace;
  mats.contactShadow=new THREE.MeshBasicMaterial({map:contactTexture,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide});
  for (const [id, spec] of Object.entries(STONES)){
    const cv = stoneCanvas(spec, 256, id.length * 97 + id.charCodeAt(0));
    stoneCanvases[id] = cv;
    const colorMap = tex(cv);
    // One shared slab texture keeps the stone detailed without expensive layered
    // clearcoat/roughness shaders that stall slower browsers on first render.
    const polished=spec.rough<.3;
    mats[id] = new THREE.MeshStandardMaterial({
      map:colorMap,bumpMap:colorMap,bumpScale:spec.rough>.4?.009:.004,
      roughness:spec.rough,metalness:0,envMapIntensity:polished?1.35:.78
    });
    mats[id].userData.stoneId=id;
    // Floor uses quiet large-format stone tile so the room does not compete with the slabs.
    mats[id + ':floor'] = mats.floor;
  }
}
function box(group, w, h, d, mat, x, y, z){
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); group.add(m); return m;
}
function softBox(group,w,h,d,mat,x,y,z,r=.035){
  const m=new THREE.Mesh(new RoundedBoxGeometry(w,h,d,8,Math.min(r,w*.44,h*.44,d*.44)),mat);
  m.position.set(x,y,z);group.add(m);return m;
}
function softStoneBox(group,w,h,d,id,x,y,z,target,r=.025){
  return stoneSurface(softBox(group,w,h,d,mats[id],x,y,z,r),target);
}
function plasterCanvas(size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),r=rng(2147);
  g.fillStyle='#e8e0d3';g.fillRect(0,0,size,size);
  for(let i=0;i<4500;i++){const v=Math.floor(205+r()*42),a=.025+r()*.055;g.fillStyle='rgba('+v+','+(v-3)+','+(v-10)+','+a+')';g.fillRect(r()*size,r()*size,1+r()*3,1+r()*3);}
  for(let i=0;i<48;i++){const x=r()*size,y=r()*size,rad=20+r()*100,gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(110,91,66,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
  return c;
}
function textileCanvas(base,size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),r=rng(base.charCodeAt(1)*127+512);
  g.fillStyle=base;g.fillRect(0,0,size,size);
  for(let i=0;i<size;i+=3){g.strokeStyle='rgba(255,255,255,.055)';g.lineWidth=1;g.beginPath();g.moveTo(i,0);g.lineTo(i,size);g.stroke();g.strokeStyle='rgba(25,20,16,.045)';g.beginPath();g.moveTo(0,i);g.lineTo(size,i);g.stroke();}
  for(let i=0;i<4500;i++){const a=.015+r()*.045;g.fillStyle=r()>.5?'rgba(255,255,255,'+a+')':'rgba(20,15,12,'+a+')';g.fillRect(r()*size,r()*size,1,1);}
  return c;
}
function rugCanvas(size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),r=rng(712);
  g.fillStyle='#74695e';g.fillRect(0,0,size,size);
  // Fine wool weave and a restrained double border like a hand-finished interior rug.
  for(let y=0;y<size;y+=3){g.strokeStyle='rgba(245,237,222,.045)';g.lineWidth=1;g.beginPath();g.moveTo(0,y);g.lineTo(size,y);g.stroke();}
  for(let x=0;x<size;x+=4){g.strokeStyle='rgba(38,31,24,.035)';g.lineWidth=1;g.beginPath();g.moveTo(x,0);g.lineTo(x,size);g.stroke();}
  for(let i=0;i<7000;i++){const a=.012+r()*.055;g.fillStyle=r()>.5?'rgba(255,255,255,'+a+')':'rgba(20,16,12,'+a+')';g.fillRect(r()*size,r()*size,1+r()*1.4,1);}
  g.strokeStyle='rgba(226,211,187,.34)';g.lineWidth=3;g.strokeRect(17,17,size-34,size-34);
  g.strokeStyle='rgba(47,38,30,.2)';g.lineWidth=1;g.strokeRect(25,25,size-50,size-50);
  return c;
}
function roughnessCanvas(roughness,size=512){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),r=rng(Math.round(roughness*10000)+91);
  const base=Math.round(212+roughness*38);g.fillStyle='rgb('+base+','+base+','+base+')';g.fillRect(0,0,size,size);
  for(let i=0;i<Math.floor(size*size*.42);i++){const v=Math.max(0,Math.min(255,base+(r()-.5)*30));g.fillStyle='rgb('+v+','+v+','+v+')';g.fillRect(r()*size,r()*size,1,1);}
  return c;
}
function leatherCanvas(size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d'),r=rng(3301);
  g.fillStyle='#49382d';g.fillRect(0,0,size,size);
  for(let i=0;i<110;i++){const x=r()*size,y=r()*size,rad=12+r()*65,gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,'rgba(206,169,132,.10)');gr.addColorStop(1,'rgba(8,5,3,0)');g.fillStyle=gr;g.fillRect(x-rad,y-rad,rad*2,rad*2);}
  for(let i=0;i<4500;i++){const a=.025+r()*.07;g.fillStyle=r()>.5?'rgba(225,193,157,'+a+')':'rgba(5,4,3,'+a+')';g.fillRect(r()*size,r()*size,1,1);}
  return c;
}
function woodCanvas(size=256){
  const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');const r=rng(9182);
  g.fillStyle='#5a3b27';g.fillRect(0,0,size,size);
  for(let i=0;i<115;i++){
    const y=(i/115)*size, drift=3+r()*10;
    g.beginPath();g.moveTo(0,y);
    for(let x=0;x<=size;x+=32)g.lineTo(x,y+Math.sin(x/49+i*.7)*drift+Math.sin(x/13+i)*1.2);
    g.strokeStyle=i%5===0?'rgba(205,158,104,.13)':'rgba(12,7,4,.11)';g.lineWidth=i%5===0?2.2:.8;g.stroke();
  }
  return c;
}
function stoneSurface(mesh, target){ mesh.userData.stoneTarget = target; showroomSurfaces.push(mesh); return mesh; }
function stoneBox(group,w,h,d,id,x,y,z,target){ return stoneSurface(box(group,w,h,d,mats[id],x,y,z),target); }
function stonePlane(group,w,h,id,x,y,z,target,rotationY=0){ const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mats[id]);m.position.set(x,y,z);m.rotation.y=rotationY;group.add(m);return stoneSurface(m,target); }
function brassFrame(group,cx,cy,z,w,h){
  const t=.025, depth=.035;
  box(group,t,h,depth,mats.brass,cx-w/2,cy,z);
  box(group,t,h,depth,mats.brass,cx+w/2,cy,z);
  box(group,w+t,t,depth,mats.brass,cx,cy-h/2,z);
  box(group,w+t,t,depth,mats.brass,cx,cy+h/2,z);
}
function ledBar(group,w,x,y,z,vertical=false){
  const geo=vertical?new THREE.BoxGeometry(.025,w,.025):new THREE.BoxGeometry(w,.025,.025);
  const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0xffd69a}));
  m.position.set(x,y,z);group.add(m);return m;
}
function shell(group, floorMat){
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), floorMat); floor.rotation.x = -Math.PI/2; group.add(floor);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mats.ceiling); ceil.rotation.x = Math.PI/2; ceil.position.y = H; group.add(ceil);
  const walls = [
    [W, 0, H/2, -D/2, 0], [W, 0, H/2, D/2, Math.PI], [D, -W/2, H/2, 0, Math.PI/2], [D, W/2, H/2, 0, -Math.PI/2],
  ];
  for (const [w, x, y, z, ry] of walls){
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), mats.plaster); m.position.set(x, y, z); m.rotation.y = ry; group.add(m);
  }
  // baseboards + ceiling cove glow
  box(group, W, .12, .05, mats.dark, 0, .06, -D/2 + .03); box(group, W, .12, .05, mats.dark, 0, .06, D/2 - .03);
  box(group, .05, .12, D, mats.dark, -W/2 + .03, .06, 0); box(group, .05, .12, D, mats.dark, W/2 - .03, .06, 0);
  box(group, W - .2, .03, .06, mats.warmGlow, 0, H - .06, -D/2 + .1); box(group, W - .2, .03, .06, mats.warmGlow, 0, H - .06, D/2 - .1);
  box(group, .06, .03, D - .2, mats.warmGlow, -W/2 + .1, H - .06, 0); box(group, .06, .03, D - .2, mats.warmGlow, W/2 - .1, H - .06, 0);
}
function downlights(group, pts){
  for (const [x, z] of pts){
    const trim=new THREE.Mesh(new THREE.CylinderGeometry(.145,.145,.025,32),mats.kitchenHardware);trim.position.set(x,H-.015,z);group.add(trim);
    const m = new THREE.Mesh(new THREE.CircleGeometry(.095,32), mats.glow);m.rotation.x=Math.PI/2;m.position.set(x,H-.002,z);group.add(m);
  }
}
function slab(group, id, w, h, x, y, z, ry = 0, target = null, mirrored = false){
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry;
  box(g, w + .12, h + .12, .05, mats.dark, 0, 0, -.03);
  let material=mats[id];
  if(mirrored){material=material.clone();if(material.map){material.map=material.map.clone();material.map.repeat.x=-1;material.map.offset.x=1;material.map.needsUpdate=true;}}
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, .08, 3, .018), material); g.add(m); if(target){stoneSurface(m,target);m.userData.stoneMirror=mirrored;}
  box(g, w + .2, .03, .12, mats.brass, 0, -h/2 - .1, .04);
  group.add(g); return g;
}
function door(group, wall, z, label, to){
  const g = new THREE.Group();
  const right = wall === 'right';
  g.position.set(right ? W/2 - .04 : -W/2 + .04, 1.2, z); g.rotation.y = right ? -Math.PI/2 : Math.PI/2;
  box(g, 1.5, 2.5, .06, mats.brass, 0, 0, 0);
  box(g, 1.3, 2.35, .08, mats.walnut, 0, -.02, .01);
  box(g, .05, .5, .06, mats.brass, .5, 0, .06);
  group.add(g);
  return { to, label, pos: new THREE.Vector3(right ? W/2 - .6 : -W/2 + .6, 1.35, z), wall };
}
function addHotspots(room, key){
  const r = rooms[key]; const off = OFFSET[key];
  // stand-point rings
  r.stands.forEach((s, i) => {
    const ring = new THREE.Mesh(new THREE.RingGeometry(.28, .38, 48), new THREE.MeshBasicMaterial({ color:0xecd29a, transparent:true, opacity:.9, side:THREE.DoubleSide, depthTest:false }));
    ring.rotation.x = -Math.PI/2; ring.position.set(s[0], .03, s[1]); ring.renderOrder = 5;
    const disc = new THREE.Mesh(new THREE.CircleGeometry(.28, 32), new THREE.MeshBasicMaterial({ color:0xecd29a, transparent:true, opacity:.18, side:THREE.DoubleSide, depthTest:false }));
    ring.add(disc); disc.position.z = 0;
    const hit = new THREE.Mesh(new THREE.CircleGeometry(.7, 16), new THREE.MeshBasicMaterial({ visible:false, side:THREE.DoubleSide }));
    ring.add(hit); hit.userData = { kind:'stand', room:key, index:i }; clickables.push(hit);
    ring.userData.standIndex = i; room.add(ring); r.rings.push(ring);
  });
  // doors
  r.doors.forEach(d => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTexture(d.label), transparent:true, depthTest:false }));
    s.scale.set(1.9, .475, 1); s.position.copy(d.pos); s.position.y = 2.85; s.renderOrder = 6;
    s.userData = { kind:'door', to:d.to }; room.add(s); clickables.push(s); r.sprites.push(s);
  });
  // product hotspots
  r.products.forEach(p => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ringTexture('+'), transparent:true, depthTest:false }));
    s.scale.set(.46, .46, 1); s.position.set(...p.pos); s.renderOrder = 7;
    s.userData = { kind:'product', id:p.id, base:.46 }; room.add(s); clickables.push(s); r.sprites.push(s);
  });
}
function registerRoom(key, group, def){
  group.traverse(o=>{if(o.isMesh){o.castShadow=false;o.receiveShadow=false;}});
  group.position.x = OFFSET[key]; group.visible = false; scene.add(group);
  rooms[key] = { group, rings:[], sprites:[], ...def };
  addHotspots(group, key);
}

function buildGallery(){
  const g = new THREE.Group();
  shell(g, mats.floor);

  // A quieter architectural gallery: full-height stone elevations, warm metal
  // reveals and focused museum lighting keep the material—not the furniture—in focus.
  const backPanels = [
    {x:-5.55,id:'calacatta-oro',name:'CALACATTA ORO'},
    {x:-1.85,id:'nero-marquina',name:'NERO MARQUINA'},
    {x:1.85,id:'arabescato-corchia',name:'ARABESCATO'},
    {x:5.55,id:'verde-alpi',name:'VERDE ALPI'}
  ];
  backPanels.forEach(({x,id,name})=>{
    slab(g,id,3.48,3.16,x,1.93,-D/2+.16,0,null);
    brassFrame(g,x,1.93,-5.77,3.66,3.34);
    // Floating title rail with restrained engraved-style lettering.
    const plaque=new THREE.Group();plaque.position.set(x,.34,-5.76);
    box(plaque,1.82,.24,.055,mats.dark,0,0,0);
    box(plaque,1.72,.012,.012,mats.brass,0,-.105,.035);
    const c=document.createElement('canvas');c.width=512;c.height=80;
    const ctx=c.getContext('2d');ctx.fillStyle='#211b15';ctx.fillRect(0,0,512,80);
    ctx.fillStyle='#e7cf9d';ctx.font='500 29px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,256,40);
    const label=new THREE.Mesh(new THREE.PlaneGeometry(1.58,.16),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));
    label.position.set(0,0,.032);plaque.add(label);g.add(plaque);
    const wash=new THREE.SpotLight(0xffe2bd,11,8,Math.PI/6,.7,1.4);
    wash.position.set(x,3.86,-4.45);wash.target.position.set(x,1.95,-5.72);g.add(wash,wash.target);
  });

  // Side elevations continue the material story around the visitor.
  const sideDisplay=(side,z,id,name)=>{
    const x=side==='left'?-W/2+.16:W/2-.16;
    const rotation=side==='left'?Math.PI/2:-Math.PI/2;
    slab(g,id,2.72,3.02,x,1.91,z,rotation,null);
    const frame=new THREE.Group();frame.position.set(x+(side==='left'?.065:-.065),1.91,z);frame.rotation.y=rotation;
    const t=.026,w=2.88,h=3.18;
    box(frame,t,h,.035,mats.brass,-w/2,0,0);box(frame,t,h,.035,mats.brass,w/2,0,0);
    box(frame,w+t,t,.035,mats.brass,0,-h/2,0);box(frame,w+t,t,.035,mats.brass,0,h/2,0);
    g.add(frame);
    const plaque=new THREE.Group();plaque.position.set(x+(side==='left'?.09:-.09),.34,z);plaque.rotation.y=rotation;
    box(plaque,1.55,.22,.045,mats.dark,0,0,0);
    const c=document.createElement('canvas');c.width=440;c.height=72;const ctx=c.getContext('2d');
    ctx.fillStyle='#211b15';ctx.fillRect(0,0,440,72);ctx.fillStyle='#e7cf9d';
    ctx.font='500 25px Georgia';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(name,220,36);
    const label=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.14),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true}));
    label.position.z=.027;plaque.add(label);g.add(plaque);
    const wash=new THREE.SpotLight(0xffdfb5,8,7,Math.PI/5,.72,1.5);
    wash.position.set(x+(side==='left'?1.1:-1.1),3.65,z);wash.target.position.set(x,1.9,z);g.add(wash,wash.target);
  };
  sideDisplay('left',-2.65,'travertino-navona','TRAVERTINE');
  sideDisplay('left',2.25,'onice-miele','HONEY ONYX');
  // Re-space the right-wall feature stones as a pair, leaving a broad, unobstructed
  // approach to the kitchen doorway at z=4.25. The dark slab now sits well away
  // from the door rather than crowding its entry zone.
  sideDisplay('right',-3.45,'arabescato-corchia','ARABESCATO');
  sideDisplay('right',-0.25,'nero-marquina','NERO MARQUINA');

  // A low central material island presents hand-sized samples at a comfortable
  // viewing height, with generous circulation around all four sides.
  softBox(g,5.25,.62,1.72,mats.dark,0,.36,.15,.055);
  softBox(g,5.05,.09,1.55,mats.walnut,0,.715,.15,.035);
  softStoneBox(g,5.12,.075,1.62,'travertino-navona',0,.795,.15,null,.025);
  box(g,4.82,.018,.035,mats.brass,0,.84,-.63);
  box(g,4.82,.018,.035,mats.brass,0,.84,.93);
  // Six low-profile stone sample trays sit flat on the island so the feature
  // elevations remain completely visible from the entrance and the room's stands.
  const samples=[
    ['calacatta-oro','CALACATTA ORO',-1.62,-.19],
    ['nero-marquina','NERO MARQUINA',0,-.19],
    ['travertino-navona','TRAVERTINE',1.62,-.19],
    ['verde-alpi','VERDE ALPI',-1.62,.49],
    ['arabescato-corchia','ARABESCATO',0,.49],
    ['onice-miele','HONEY ONYX',1.62,.49]
  ];
  samples.forEach(([id,name,x,z])=>{
    const tray=new THREE.Group();tray.position.set(x,.855,z);
    softBox(tray,1.48,.045,.57,mats.dark,0,0,0,.018);
    const face=new THREE.Mesh(new RoundedBoxGeometry(1.39,.022,.48,3,.012),mats[id]);
    face.position.set(0,.031,-.025);tray.add(face);
    // Hairline brass perimeter makes each sample feel like a removable showroom insert.
    box(tray,1.42,.012,.014,mats.brass,0,.046,-.267);
    box(tray,1.42,.012,.014,mats.brass,0,.046,.217);
    box(tray,.014,.012,.48,mats.brass,-.704,.046,-.025);
    box(tray,.014,.012,.48,mats.brass,.704,.046,-.025);
    const tag=document.createElement('canvas');tag.width=384;tag.height=56;
    const tg=tag.getContext('2d');tg.fillStyle='#211b15';tg.fillRect(0,0,384,56);
    tg.fillStyle='#e7cf9d';tg.font='500 22px Georgia';tg.textAlign='center';tg.textBaseline='middle';tg.fillText(name,192,28);
    const tagMesh=new THREE.Mesh(new THREE.PlaneGeometry(.78,.105),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(tag),transparent:true,side:THREE.DoubleSide}));
    tagMesh.rotation.x=-Math.PI/2;tagMesh.position.set(0,.049,.155);tray.add(tagMesh);
    g.add(tray);
  });
  // Refined drawer fronts and continuous brass pulls give the island a bespoke finish.
  for(let i=-2;i<=2;i++){
    box(g,.72,.018,.012,mats.kitchenHardware,i*.86,.48,.997);
    box(g,.16,.025,.035,mats.brass,i*.86,.48,1.02);
  }
  // A discreet recessed toe-kick and end caps visually ground the display island.
  box(g,4.72,.075,.035,mats.dark,0,.12,1.025);
  for(const x of [-2.42,2.42])box(g,.035,.5,1.48,mats.brass,x,.39,.15);

  // Recessed ceiling rails and warm pin spots create an even, gallery-grade wash.
  for(let i=-6;i<=6;i++){
    box(g,.045,.055,10.6,mats.walnut,i*.54,H-.11,0);
  }
  for(const z of [-3.8,0,3.8])ledBar(g,11,0,H-.16,z);
  downlights(g,[[-5,-3],[0,-3],[5,-3],[-5,2],[0,2],[5,2]]);
  const perimeter=new THREE.Mesh(new THREE.BoxGeometry(11.8,.025,.035),mats.kitchenHardware);
  perimeter.position.set(0,H-.22,-4.45);g.add(perimeter);

  // Keep the visitor's first position open and the material island in clear view.
  const d=door(g,'right',4.25,'Kitchen Countertops','kitchen');
  registerRoom('gallery',g,{
    stands:[[0,4.2],[-4.35,-.15],[4.35,-.15]],
    doors:[d],
    products:[
      {id:'calacatta-oro',pos:[-5.55,1.95,-D/2+.34]},
      {id:'nero-marquina',pos:[-1.85,1.95,-D/2+.34]},
      {id:'arabescato-corchia',pos:[1.85,1.95,-D/2+.34]},
      {id:'verde-alpi',pos:[5.55,1.95,-D/2+.34]},
      {id:'travertino-navona',pos:[-W/2+.4,1.95,-2.65]},
      {id:'onice-miele',pos:[-W/2+.4,1.95,2.25]}
    ],
    lights:[[-4,3.5,-1],[4,3.5,-1],[0,3.6,3],[0,3.4,-4]]
  });
}
function buildKitchen(){
  const g=new THREE.Group();
  shell(g,mats.floor);

  // The kitchen has a real glazed opening, not a window plane hidden behind
  // the opaque shell wall. Replace only the left wall with four plaster returns.
  const oldWindowWall=g.children.find(m=>
    m.geometry?.type==='PlaneGeometry' &&
    Math.abs(m.position.x+W/2)<.001 &&
    Math.abs(m.position.y-H/2)<.001 &&
    Math.abs(m.position.z)<.001
  );
  if(oldWindowWall)g.remove(oldWindowWall);
  const wallPanel=(width,height,z,y)=>{
    const panel=new THREE.Mesh(new THREE.PlaneGeometry(width,height),mats.plaster);
    panel.position.set(-W/2,y,z);
    panel.rotation.y=Math.PI/2;
    g.add(panel);
  };
  // 5.1m-wide glazing, with full-height side piers and matching stone-height returns.
  wallPanel(2.45,H,-4.775,H/2);
  wallPanel(4.45,H,3.775,H/2);
  wallPanel(5.1,.66,-1,.33);
  wallPanel(5.1,.66,-1,3.67);

  downlights(g,[[-5,-3],[0,-3],[5,-3],[-5,2],[0,2],[5,2]]);
  // A restrained walnut canopy frames the island instead of covering the whole ceiling.
  for(let i=-3;i<=3;i++){
    const fin=new THREE.Mesh(new THREE.BoxGeometry(.026,.032,6.25),mats.walnut);
    fin.position.set(i*.62,4.075,-.62);g.add(fin);
  }
  const canopyEdge=new THREE.Mesh(new THREE.BoxGeometry(4.15,.018,.025),mats.kitchenHardware);
  canopyEdge.position.set(0,4.045,-3.78);g.add(canopyEdge);

  // A bright, tailored Shaker kitchen: warm ivory cabinetry, bookmatched marble,
  // brushed brass details and a large waterfall island as the room's centrepiece.
  const backZ=-5.58, frontZ=-5.17;
  softBox(g,7.55,.86,.76,mats.kitchenIvory,.35,.43,backZ,.035);
  box(g,7.42,.12,.08,mats.dark,.35,.12,-5.16);
  softStoneBox(g,7.82,.085,.9,'calacatta-oro',.35,.895,backZ,'kitchen',.025);
  stonePlane(g,8.35,1.62,'arabescato-corchia',.35,1.82,-5.965,'kitchen');
  box(g,8.42,.025,.045,mats.kitchenHardware,.35,2.65,-5.93);

  const cabinetFront=(x,y,z,w,h,handleSide='right')=>{
    box(g,w,h,.045,mats.kitchenIvory,x,y,z);
    box(g,w-.18,h-.18,.018,mats.kitchenInset,x,y,z+.03);
    // Fine Shaker rails create a recessed panel rather than a flat slab door.
    for(const sx of [-1,1])box(g,.055,h-.035,.018,mats.kitchenIvory,x+sx*(w/2-.035),y,z+.046);
    for(const sy of [-1,1])box(g,w-.035,.055,.018,mats.kitchenIvory,x,y+sy*(h/2-.035),z+.046);
    const hx=x+(handleSide==='right'?1:-1)*(w*.34);
    const pull=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.18,12),mats.kitchenHardware);
    pull.position.set(hx,y,z+.09);g.add(pull);
    const footA=new THREE.Mesh(new THREE.SphereGeometry(.025,12,8),mats.kitchenHardware);
    footA.position.set(hx,y-.09,z+.09);g.add(footA);
  };
  // Individual lower doors and drawers, with consistent reveals and warm brass pulls.
  for(const x of [-2.75,-1.48,1.06,2.33,3.6]){
    cabinetFront(x,.47,frontZ,1.17,.68);
    box(g,1.12,.018,.02,mats.dark,x,.82,frontZ+.018);
  }
  for(const x of [-2.1,.35,2.8]){
    box(g,2.28,.035,.025,mats.kitchenHardware,x,.985,frontZ+.07);
  }

  // Integrated refrigerator at the left and double wall ovens at the right.
  softBox(g,1.42,2.66,.86,mats.kitchenIvory,-4.72,1.36,-5.55,.025);
  softBox(g,1.28,2.48,.78,mats.appliance,-4.72,1.37,-5.48,.025);
  box(g,.61,2.38,.045,mats.applianceFace,-5.04,1.37,-5.055);
  box(g,.61,2.38,.045,mats.applianceFace,-4.40,1.37,-5.055);
  box(g,.025,2.15,.055,mats.dark,-4.72,1.39,-5.02);
  for(const x of [-4.94,-4.5]){
    box(g,.025,.78,.045,mats.kitchenHardware,x,1.43,-4.99);
    box(g,.025,.78,.045,mats.kitchenHardware,x,2.08,-4.99);
  }
  box(g,.34,.18,.025,mats.applianceGlass,-4.72,1.55,-5.005);
  box(g,.27,.055,.018,mats.kitchenHardware,-4.72,1.83,-4.98);
  // Tall oven housing with two black-glass appliances and subtle stainless controls.
  softBox(g,1.32,2.92,.82,mats.kitchenIvory,4.72,1.48,-5.56,.025);
  for(const y of [1.02,2.02]){
    softBox(g,1.02,.78,.075,mats.applianceGlass,4.72,y,-5.105,.035);
    box(g,.88,.045,.035,mats.appliance,4.72,y+.34,-5.055);
    box(g,.18,.025,.02,mats.kitchenHardware,4.72,y+.34,-5.025);
    for(const x of [4.42,4.72,5.02]){
      const dial=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.018,16),mats.kitchenHardware);
      dial.rotation.x=Math.PI/2;dial.position.set(x,y+.24,-5.045);g.add(dial);
    }
  }
  box(g,1.25,.08,.86,mats.kitchenIvory,4.72,2.99,-5.56);

  // Three framed upper cabinets leave a deliberate opening for the sculptural range hood.
  for(const x of [-3.05,1.55,3.45]){
    softBox(g,1.78,.96,.58,mats.kitchenIvory,x,3.18,-5.66,.025);
    cabinetFront(x,3.18,-5.345,1.62,.82);
    box(g,1.52,.018,.02,mats.kitchenHardware,x,2.73,-5.30);
  }
  // Statement brushed-steel hood and concealed extraction chimney above the range.
  const hoodFunnel=new THREE.Mesh(new THREE.CylinderGeometry(.27,.72,.82,8,1,false),mats.appliance);
  hoodFunnel.rotation.y=Math.PI/4;hoodFunnel.position.set(-.58,3.05,-5.72);g.add(hoodFunnel);
  softBox(g,.62,.68,.34,mats.appliance,-.58,3.78,-5.72,.025);
  softBox(g,1.92,.16,.78,mats.appliance,-.58,2.56,-5.56,.055);
  box(g,1.9,.035,.79,mats.kitchenHardware,-.58,2.47,-5.55);
  box(g,1.68,.035,.04,mats.dark,-.58,2.63,-5.13);
  // A wall-mounted articulated brass pot filler above the induction zone.
  const fillerBase=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.035,24),mats.kitchenHardware);
  fillerBase.rotation.x=Math.PI/2;fillerBase.position.set(-.58,1.83,-5.78);g.add(fillerBase);
  const fillerArmA=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.42,16),mats.kitchenHardware);
  fillerArmA.rotation.z=Math.PI/2;fillerArmA.position.set(-.79,1.83,-5.78);g.add(fillerArmA);
  const fillerJoint=new THREE.Mesh(new THREE.SphereGeometry(.045,16,12),mats.kitchenHardware);
  fillerJoint.position.set(-.99,1.83,-5.78);g.add(fillerJoint);
  const fillerArmB=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.34,16),mats.kitchenHardware);
  fillerArmB.rotation.z=Math.PI/2;fillerArmB.position.set(-1.16,1.83,-5.78);g.add(fillerArmB);
  const fillerDrop=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.12,16),mats.kitchenHardware);
  fillerDrop.position.set(-1.31,1.77,-5.78);g.add(fillerDrop);
  const fillerKnob=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.025,20),mats.kitchenHardware);
  fillerKnob.rotation.x=Math.PI/2;fillerKnob.position.set(-.58,1.83,-5.735);g.add(fillerKnob);

  // Induction surface, four subtle cooking zones and a built-in oven below.
  softBox(g,1.55,.025,.66,mats.applianceGlass,-.58,.96,-5.55,.025);
  for(const [x,z] of [[-.98,-5.34],[-.2,-5.34],[-.98,-5.76],[-.2,-5.76]]){
    const burner=new THREE.Mesh(new THREE.TorusGeometry(.16,.008,8,40),new THREE.MeshBasicMaterial({color:0xbfc4c2}));
    burner.rotation.x=-Math.PI/2;burner.position.set(x,.979,z);g.add(burner);
  }
  softBox(g,1.18,.58,.075,mats.applianceGlass,-.58,.48,-5.115,.025);
  box(g,1.04,.035,.035,mats.appliance,-.58,.78,-5.065);
  box(g,.9,.018,.018,mats.kitchenHardware,-.58,.72,-5.045);
  box(g,.25,.035,.018,mats.appliance,-.58,.16,-5.06);

  // The island is a thick Calacatta slab with full waterfall ends and a continuous front.
  softBox(g,4.48,.88,1.26,mats.kitchenIvory,0,.44,-.62,.045);
  softStoneBox(g,4.92,.105,1.62,'calacatta-oro',0,.925,-.62,'kitchen',.035);
  softStoneBox(g,.105,.88,1.48,'calacatta-oro',-2.245,.46,-.62,'kitchen',.025);
  softStoneBox(g,.105,.88,1.48,'calacatta-oro',2.245,.46,-.62,'kitchen',.025);
  softStoneBox(g,4.55,.86,.085,'calacatta-oro',0,.46,.055,'kitchen',.035);
  box(g,4.22,.055,.065,mats.dark,0,.09,.105);
  box(g,4.46,.018,.022,mats.kitchenHardware,0,.88,.105);

  // Furniture-grade walnut island face with calm fluting and three long brass pulls.
  softBox(g,4.08,.62,.055,mats.walnut,0,.46,.112,.025);
  for(let i=0;i<43;i++){
    const x=-1.98+i*.094;
    const flute=new THREE.Mesh(new THREE.BoxGeometry(.012,.54,.018),mats.kitchenHardware);
    flute.position.set(x,.46,.151);g.add(flute);
  }
  for(const x of [-1.28,0,1.28]){
    softBox(g,1.12,.31,.025,mats.walnut,x,.46,.165,.018);
    box(g,.78,.014,.018,mats.kitchenHardware,x,.46,.187);
  }
  box(g,4.12,.018,.022,mats.kitchenHardware,0,.79,.153);
  box(g,4.12,.018,.022,mats.kitchenHardware,0,.13,.153);
  // Deep undermount sink and tall arched brass mixer, set into the island worktop.
  softBox(g,.98,.035,.62,mats.appliance,1.05,.986,-.66,.08);
  softBox(g,.78,.018,.43,mats.applianceGlass,1.05,1.005,-.66,.07);
  const mixerStem=new THREE.Mesh(new THREE.CylinderGeometry(.027,.034,.38,20),mats.kitchenHardware);
  mixerStem.position.set(1.05,1.19,-1.14);g.add(mixerStem);
  const mixerArch=new THREE.Mesh(new THREE.TorusGeometry(.22,.027,12,40,Math.PI),mats.kitchenHardware);
  mixerArch.rotation.z=Math.PI;mixerArch.position.set(1.05,1.37,-1.14);g.add(mixerArch);
  const mixerSpout=new THREE.Mesh(new THREE.CylinderGeometry(.024,.024,.19,16),mats.kitchenHardware);
  mixerSpout.rotation.x=Math.PI/2;mixerSpout.position.set(1.05,1.27,-.96);g.add(mixerSpout);
  // Small, functional-looking sink details: a lever handle and a dark inset drain.
  const tapLever=new THREE.Mesh(new THREE.CylinderGeometry(.012,.016,.14,12),mats.kitchenHardware);
  tapLever.position.set(1.25,1.12,-1.13);tapLever.rotation.z=-.72;g.add(tapLever);
  const drainRing=new THREE.Mesh(new THREE.TorusGeometry(.065,.009,8,32),mats.steel);
  drainRing.rotation.x=-Math.PI/2;drainRing.position.set(1.05,.998,-.66);g.add(drainRing);
  const drainCore=new THREE.Mesh(new THREE.CircleGeometry(.043,24),mats.dark);
  drainCore.rotation.x=-Math.PI/2;drainCore.position.set(1.05,1.001,-.66);g.add(drainCore);
  // Three sculpted counter stools with rounded bucket backs, tailored seats and brass rails.
  for(const [stoolIndex,x] of [-1.55,1.55].entries()){
    const stool=new THREE.Group();stool.name='fallback-kitchen-stool-'+stoolIndex;stool.position.set(x,0,.92);
    const legMat=new THREE.MeshStandardMaterial({color:0x292622,metalness:.58,roughness:.32});
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const leg=new THREE.Mesh(new THREE.CylinderGeometry(.021,.034,.69,16),legMat);
      leg.position.set(sx*.19,.35,sz*.17);leg.rotation.z=sx*.045;leg.rotation.x=-sz*.04;stool.add(leg);
      const ferrule=new THREE.Mesh(new THREE.CylinderGeometry(.027,.03,.095,14),mats.kitchenHardware);
      ferrule.position.set(sx*.2,.075,sz*.18);stool.add(ferrule);
    }
    const rail=new THREE.Mesh(new THREE.TorusGeometry(.245,.013,8,48),mats.kitchenHardware);
    rail.rotation.x=Math.PI/2;rail.position.y=.29;stool.add(rail);
    const seatShell=new THREE.Mesh(new THREE.CylinderGeometry(.285,.27,.13,48),mats.walnut);
    seatShell.position.y=.69;stool.add(seatShell);
    const seat=new THREE.Mesh(new THREE.SphereGeometry(1,32,20),mats.upholstery);
    seat.scale.set(.285,.085,.285);seat.position.y=.785;stool.add(seat);
    const seatPiping=new THREE.Mesh(new THREE.TorusGeometry(.272,.009,8,48),mats.kitchenHardware);
    seatPiping.rotation.x=Math.PI/2;seatPiping.position.y=.79;stool.add(seatPiping);
    softBox(stool,.61,.49,.16,mats.upholstery,0,1.02,.22,.17);
    softBox(stool,.55,.42,.12,mats.upholstery,0,1.025,.13,.15);
    box(stool,.34,.014,.012,mats.kitchenHardware,0,1.0,.205);
    g.add(stool);
  }

  // Continuous concealed task lighting washes the full stone backsplash without visible fixtures.
  const backsplashWash=new THREE.Mesh(new THREE.BoxGeometry(7.35,.018,.025),new THREE.MeshBasicMaterial({color:0xffd9a6,toneMapped:false}));
  backsplashWash.position.set(.35,2.69,-5.24);g.add(backsplashWash);
  for(const x of [-2.55,0,2.55]){
    const taskLight=new THREE.PointLight(0xffd6a0,.38,2.4,2);
    taskLight.position.set(x,2.58,-5.02);g.add(taskLight);
  }
  // A recessed shadow line and warm toe-kick wash make the island feel built into the floor.
  box(g,4.12,.045,.045,mats.dark,0,.075,.105);
  const islandReveal=new THREE.Mesh(new THREE.BoxGeometry(3.85,.018,.02),new THREE.MeshBasicMaterial({color:0xffd29a,toneMapped:false}));
  islandReveal.position.set(0,.105,.16);g.add(islandReveal);
  const islandBounce=new THREE.PointLight(0xffc987,.28,2.8,2);islandBounce.position.set(0,.18,.34);g.add(islandBounce);

  // Three compact opal-glass pendants with fine brass collars and warm, controlled light.
  for(const x of [-1.48,0,1.48]){
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,1.05,8),mats.dark);
    cord.position.set(x,3.66,-.62);g.add(cord);
    const canopy=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.025,24),mats.kitchenHardware);
    canopy.position.set(x,4.16,-.62);g.add(canopy);
    const collar=new THREE.Mesh(new THREE.CylinderGeometry(.052,.065,.09,20),mats.kitchenHardware);
    collar.position.set(x,3.12,-.62);g.add(collar);
    const globe=new THREE.Mesh(new THREE.SphereGeometry(.185,32,24),new THREE.MeshPhysicalMaterial({color:0xf5eee1,roughness:.22,metalness:.01,transmission:.18,thickness:.12,ior:1.42,clearcoat:.35,side:THREE.DoubleSide}));
    globe.position.set(x,2.94,-.62);g.add(globe);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.065,20,16),new THREE.MeshStandardMaterial({color:0xffd9a0,emissive:0xffb95e,emissiveIntensity:.42,roughness:.32}));
    bulb.position.set(x,2.94,-.62);g.add(bulb);
    const point=new THREE.PointLight(0xffd7a7,.28,2.8,2);point.position.set(x,2.86,-.62);g.add(point);
  }

  // A honed stone upstand and shadow reveal make the island's seating face read as fitted joinery.
  box(g,4.18,.018,.018,mats.kitchenHardware,0,.985,.115);
  for(const x of [-1.88,-.94,0,.94,1.88]){
    const reveal=new THREE.Mesh(new THREE.BoxGeometry(.009,.54,.004),new THREE.MeshBasicMaterial({color:0x9c8b72,transparent:true,opacity:.24}));
    reveal.position.set(x,.47,.101);g.add(reveal);
  }
  // Discreet prep-board, oil bottle and a shallow stoneware bowl add believable scale.
  const board=softBox(g,.72,.035,.36,mats.walnut,-1.55,.995,-.72,.035);board.rotation.y=-.12;
  const boardGroove=new THREE.Mesh(new THREE.BoxGeometry(.56,.004,.006),mats.kitchenHardware);boardGroove.position.set(-1.55,1.014,-.72);boardGroove.rotation.y=-.12;g.add(boardGroove);
  const oilBottle=new THREE.Mesh(new THREE.CylinderGeometry(.055,.072,.24,20),new THREE.MeshPhysicalMaterial({color:0x66704a,roughness:.18,transmission:.12,clearcoat:.6}));
  oilBottle.position.set(-1.82,1.13,-.68);g.add(oilBottle);
  const oilNeck=new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,.075,16),mats.brass);oilNeck.position.set(-1.82,1.285,-.68);g.add(oilNeck);
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(.16,28,16,0,Math.PI*2,0,Math.PI/2),new THREE.MeshPhysicalMaterial({color:0xd8cbb7,roughness:.24,clearcoat:.45}));
  bowl.position.set(-2.25,.99,-.68);g.add(bowl);
  // Slim under-cabinet LED extrusion with a soft, continuous reflected wash.
  const ledExtrusion=new THREE.Mesh(new THREE.BoxGeometry(7.1,.025,.035),mats.dark);ledExtrusion.position.set(.35,2.68,-5.19);g.add(ledExtrusion);
  // Fine brass end panels and a discreet under-counter reveal sharpen the bespoke joinery.
  for(const x of [-3.62,4.32]){
    box(g,.035,.72,.045,mats.kitchenHardware,x,.48,-5.12);
  }
  // Recessed display niches, fine brass reveals and a clean styling vignette.
  for(const x of [2.35,3.55]){
    box(g,.82,.76,.05,mats.dark,x,2.12,-5.28);
    box(g,.74,.68,.025,mats.walnut,x,2.12,-5.245);
    box(g,.72,.018,.035,mats.kitchenHardware,x,1.78,-5.22);
    ledBar(g,.68,x,2.48,-5.21);
    const vessel=new THREE.Mesh(new THREE.CylinderGeometry(.075,.1,.22,24),mats.ceramic);
    vessel.position.set(x,1.94,-5.19);g.add(vessel);
  }
  // A low, sculptural centerpiece echoes the living-room arrangement: warm ivory ceramic,
  // fine branching stems and layered ivory blossoms with restrained champagne centres.
  const floralTray=softBox(g,.78,.035,.38,mats.kitchenHardware,-1.68,.99,-.52,.035);
  const floralVase=new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0,0),new THREE.Vector2(.09,.025),new THREE.Vector2(.15,.11),
    new THREE.Vector2(.16,.24),new THREE.Vector2(.12,.34),new THREE.Vector2(.075,.39),
    new THREE.Vector2(.07,.44),new THREE.Vector2(.1,.47)
  ],32),new THREE.MeshPhysicalMaterial({color:0xe7dfd1,roughness:.23,metalness:.025,clearcoat:.65,clearcoatRoughness:.2}));
  floralVase.position.set(-1.68,1.0,-.52);g.add(floralVase);
  const floralStemMat=new THREE.MeshStandardMaterial({color:0x68734f,roughness:.9});
  const petalMats=[
    new THREE.MeshPhysicalMaterial({color:0xf4eee2,roughness:.48,subsurface:0.12,side:THREE.DoubleSide}),
    new THREE.MeshPhysicalMaterial({color:0xe8ddca,roughness:.52,subsurface:0.1,side:THREE.DoubleSide})
  ];
  const flowerCenterMat=new THREE.MeshStandardMaterial({color:0xc6a46b,roughness:.58,metalness:.12});
  const flowerHeads=[[-1.91,1.82,-.54],[-1.53,1.93,-.58],[-1.72,2.0,-.43],[-1.38,1.83,-.48],[-1.88,1.96,-.35]];
  for(let i=0;i<flowerHeads.length;i++){
    const [fx,fy,fz]=flowerHeads[i],baseX=-1.68+(i-2)*.025,baseZ=-.52+(i%2)*.025;
    const curve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(baseX,1.42,baseZ),
      new THREE.Vector3(baseX+(fx-baseX)*.35,1.56,baseZ+(fz-baseZ)*.35),
      new THREE.Vector3(fx,fy-.1,fz)
    ]);
    const stem=new THREE.Mesh(new THREE.TubeGeometry(curve,18,.008,7,false),floralStemMat);g.add(stem);
    const bud=new THREE.Group();bud.position.set(fx,fy,fz);bud.scale.setScalar(.82);
    for(let p=0;p<7;p++){
      const angle=p*Math.PI*2/7,petal=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),petalMats[(i+p)%2]);
      petal.scale.set(.052,.092,.024);petal.position.set(Math.cos(angle)*.066,Math.sin(angle)*.066,0);
      petal.rotation.z=angle+Math.PI/2;bud.add(petal);
    }
    const heart=new THREE.Mesh(new THREE.SphereGeometry(.039,16,12),flowerCenterMat);heart.position.z=.022;bud.add(heart);
    const sepal=new THREE.Mesh(new THREE.SphereGeometry(.032,12,8),floralStemMat);sepal.scale.set(1,.65,1);sepal.position.y=-.06;bud.add(sepal);
    g.add(bud);
  }

  // A bespoke coffee and serving station fills the formerly blank right-hand wall.
  // Its stone counter, walnut back panels and lit display shelves are aligned to the side wall.
  softBox(g,.72,2.82,3.38,mats.walnut,7.42,1.48,-4.12,.045);
  box(g,.045,2.62,3.16,mats.dark,7.035,1.52,-4.12);
  box(g,.035,2.52,3.02,mats.kitchenIvory,7.0,1.52,-4.12);
  softStoneBox(g,.94,.09,3.5,'calacatta-oro',6.98,.965,-4.12,'kitchen',.025);
  // Vertical walnut battens and warm brass reveals make the niche read as crafted joinery.
  for(let i=0;i<13;i++){
    const z=-5.56+i*.24;
    box(g,.035,2.35,.035,mats.walnut,6.968,1.62,z);
  }
  for(const y of [1.62,2.22,2.82]){
    box(g,.42,.045,2.85,mats.kitchenHardware,6.72,y,-4.12);
    const led=new THREE.Mesh(new THREE.BoxGeometry(.025,.014,2.72),new THREE.MeshBasicMaterial({color:0xffd7a3,toneMapped:false}));
    led.position.set(6.48,y-.055,-4.12);g.add(led);
  }
  // Espresso machine, cup stack and serving vessels keep the coffee niche believable.
  softBox(g,.52,.42,.58,mats.appliance,6.63,1.25,-4.62,.06);
  box(g,.42,.16,.035,mats.applianceGlass,6.32,1.31,-4.62);
  box(g,.38,.035,.025,mats.kitchenHardware,6.29,1.48,-4.62);
  const espressoGroup=new THREE.Group();
  for(let i=0;i<3;i++){
    const cup=new THREE.Mesh(new THREE.CylinderGeometry(.095,.075,.105,24),mats.ceramic);
    cup.position.set(6.55,2.34,-5.28+i*.2);espressoGroup.add(cup);
    const saucer=new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.018,24),mats.kitchenHardware);
    saucer.position.set(6.55,2.28,-5.28+i*.2);espressoGroup.add(saucer);
  }
  g.add(espressoGroup);
  const servingVase=new THREE.Mesh(new THREE.LatheGeometry([new THREE.Vector2(0,0),new THREE.Vector2(.08,.02),new THREE.Vector2(.13,.16),new THREE.Vector2(.09,.28),new THREE.Vector2(.06,.34)],24),mats.ceramic);
  servingVase.position.set(6.55,2.24,-3.52);g.add(servingVase);
  // Deep drawers and a toe-kick recess ground the wall cabinetry to the floor.
  for(const z of [-5.15,-4.12,-3.09]){
    box(g,.035,.26,.94,mats.kitchenIvory,6.97,.42,z);
    box(g,.02,.018,.34,mats.kitchenHardware,6.935,.46,z);
  }
  box(g,.08,.055,3.15,mats.dark,7.0,.08,-4.12);

  // Real 3D exterior beyond the glazing: layered city blocks, recessed window grids,
  // rooflines, balconies and street trees create parallax instead of a painted backdrop.
  const exterior=new THREE.Group();
  // A softly graded blue-to-warm horizon gives the street view natural daylight.
  const skyCanvas=document.createElement('canvas');skyCanvas.width=1024;skyCanvas.height=512;
  const skyCtx=skyCanvas.getContext('2d');
  const skyGradient=skyCtx.createLinearGradient(0,0,0,512);
  skyGradient.addColorStop(0,'#8fb7ce');skyGradient.addColorStop(.55,'#c2d2d1');skyGradient.addColorStop(1,'#ead7bb');
  skyCtx.fillStyle=skyGradient;skyCtx.fillRect(0,0,1024,512);
  for(let i=0;i<7;i++){
    const x=90+i*145,y=80+(i%3)*48,rx=95+(i%2)*38;
    const cloud=skyCtx.createRadialGradient(x,y,8,x,y,rx);
    cloud.addColorStop(0,'rgba(255,255,255,.22)');cloud.addColorStop(1,'rgba(255,255,255,0)');
    skyCtx.fillStyle=cloud;skyCtx.fillRect(x-rx,y-rx/2,rx*2,rx);
  }
  const skyTexture=new THREE.CanvasTexture(skyCanvas);skyTexture.colorSpace=THREE.SRGBColorSpace;
  const skyMat=new THREE.MeshBasicMaterial({map:skyTexture,side:THREE.DoubleSide});
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(58,24),skyMat);
  sky.rotation.y=Math.PI/2;sky.position.set(-42,9,-1);exterior.add(sky);
  const hazeMat=new THREE.MeshBasicMaterial({color:0xd8d5c8,transparent:true,opacity:.26,side:THREE.DoubleSide,depthWrite:false});
  const haze=new THREE.Mesh(new THREE.PlaneGeometry(38,7),hazeMat);
  haze.rotation.y=Math.PI/2;haze.position.set(-31,3.1,-1);exterior.add(haze);
  const buildingSpecs=[
    // Near street frontage: varied brownstone and limestone mid-rises give the view scale.
    {x:-14.8,z:-6.2,w:4.4,h:8.2,d:1.55,c:0x9a8978,rows:9,cols:5},
    {x:-15.35,z:-.65,w:5.1,h:9.4,d:1.7,c:0xb0a18d,rows:11,cols:6},
    {x:-15.8,z:5.25,w:4.8,h:7.6,d:1.5,c:0x8b8175,rows:8,cols:5},
    // Distant towers sit behind the street frontage for a layered skyline.
    {x:-19.2,z:-6.8,w:4.8,h:10.2,d:1.15,c:0x8b8980,rows:12,cols:6},
    {x:-21.5,z:.2,w:4.9,h:13.8,d:1.25,c:0x9a9a91,rows:16,cols:6},
    {x:-26.5,z:-7.2,w:6.4,h:15.4,d:1.45,c:0x7e898b,rows:18,cols:7},
    {x:-29.8,z:5.6,w:5.8,h:12.1,d:1.35,c:0xa69c8d,rows:14,cols:7},
    {x:-35,z:-2.6,w:7.8,h:18.2,d:1.75,c:0x87969a,rows:20,cols:8},
    {x:-39,z:6.5,w:8.2,h:16.2,d:1.8,c:0x9d9b91,rows:18,cols:8}
  ];
  const windowMats=[
    new THREE.MeshStandardMaterial({color:0x314b57,roughness:.24,metalness:.18,emissive:0x101d22,emissiveIntensity:.12}),
    new THREE.MeshStandardMaterial({color:0x8ea6aa,roughness:.2,metalness:.28}),
    new THREE.MeshStandardMaterial({color:0x596c70,roughness:.28,metalness:.16})
  ];
  const ledgeMat=new THREE.MeshStandardMaterial({color:0xc2b9a8,roughness:.78});
  const roofMat=new THREE.MeshStandardMaterial({color:0x555b59,roughness:.92});
  buildingSpecs.forEach((b,bi)=>{
    const shellMat=new THREE.MeshStandardMaterial({color:b.c,roughness:.88});
    const building=new THREE.Mesh(new THREE.BoxGeometry(b.d,b.h,b.w),shellMat);
    building.position.set(b.x, b.h/2-1.25, b.z);exterior.add(building);
    // A projecting parapet and rooftop plant/mechanical details break the silhouette.
    const roof=new THREE.Mesh(new THREE.BoxGeometry(b.d+.18,.16,b.w+.18),roofMat);
    roof.position.set(b.x,b.h-1.25,b.z);exterior.add(roof);
    const penthouse=new THREE.Mesh(new THREE.BoxGeometry(b.d*.72,.72,b.w*.25),ledgeMat);
    penthouse.position.set(b.x-.03,b.h-.78,b.z+(bi%2?-.35:.35));exterior.add(penthouse);
    // Instanced recessed-looking glazing keeps the detailed facade inexpensive to render.
    const count=b.rows*b.cols, geo=new THREE.BoxGeometry(.03,.27,.22);
    const panes=new THREE.InstancedMesh(geo,windowMats[bi%windowMats.length],count);
    const dummy=new THREE.Object3D();let n=0;
    for(let row=0;row<b.rows;row++)for(let col=0;col<b.cols;col++){
      const y=-1.25+1.0+row*((b.h-2.1)/Math.max(1,b.rows-1));
      const z=b.z-b.w*.39+col*(b.w*.78/Math.max(1,b.cols-1));
      dummy.position.set(b.x+b.d/2+.016,y,z);dummy.updateMatrix();panes.setMatrixAt(n++,dummy.matrix);
    }
    panes.instanceMatrix.needsUpdate=true;exterior.add(panes);
    // Sparse continuous balcony bands give the nearer residential blocks believable scale.
    if(bi<4){
      for(let row=2;row<b.rows-1;row+=3){
        const balcony=new THREE.Mesh(new THREE.BoxGeometry(.32,.045,b.w*.78),ledgeMat);
        balcony.position.set(b.x+b.d/2+.13,-1.25+1.0+row*((b.h-2.1)/Math.max(1,b.rows-1))-.12,b.z);
        exterior.add(balcony);
        const rail=new THREE.Mesh(new THREE.BoxGeometry(.025,.19,b.w*.78),new THREE.MeshStandardMaterial({color:0x666d6b,metalness:.62,roughness:.38}));
        rail.position.set(b.x+b.d/2+.28,balcony.position.y+.12,b.z);exterior.add(rail);
      }
    }
  });
  // Street canopy sits between the window and the buildings; trunks and clustered crowns
  // have real volume and overlap naturally as the camera moves.
  const trunkMat=new THREE.MeshStandardMaterial({color:0x655344,roughness:1});
  const leafMats=[0x526c58,0x60765d,0x718365,0x7c896d].map(color=>new THREE.MeshStandardMaterial({color,roughness:.96}));
  // Fewer, finer street trees leave the architecture visible between the crowns.
  for(let i=0;i<5;i++){
    const z=-6.8+i*3.05,x=-12.2-(i%2)*.38,height=2.35+(i%3)*.24;
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.045,.075,height,10),trunkMat);
    trunk.position.set(x,height/2-.15,z);exterior.add(trunk);
    for(let j=0;j<9;j++){
      const angle=j*2.399+(i*.37),ring=j<6?.34:.18;
      const radius=.29+(j%3)*.045;
      const crown=new THREE.Mesh(new THREE.SphereGeometry(radius,16,12),leafMats[(i+j)%leafMats.length]);
      crown.position.set(x+Math.cos(angle)*ring,height-.02+(j%4)*.13,z+Math.sin(angle)*ring);
      crown.scale.set(1.05,.88,.98);exterior.add(crown);
    }
  }
  // A distant street plane anchors the scene; the glazing itself remains subtly reflective.
  const street=new THREE.Mesh(new THREE.PlaneGeometry(46,30),new THREE.MeshStandardMaterial({color:0x666d6c,roughness:.98}));
  street.rotation.x=-Math.PI/2;street.position.set(-25,-.12,-1);exterior.add(street);
  // Fine floor bands and deeper window reveals keep the distant facades from reading as blank boxes.
  buildingSpecs.forEach(b=>{
    for(let row=3;row<b.rows;row+=3){
      const y=-1.25+1.0+row*((b.h-2.1)/Math.max(1,b.rows-1))-.17;
      const band=new THREE.Mesh(new THREE.BoxGeometry(.055,.035,b.w*.84),ledgeMat);
      band.position.set(b.x+b.d/2+.025,y,b.z);exterior.add(band);
    }
  });
  g.add(exterior);
  // Street-level details make the view read as a small city scene, not a backdrop.
  const sidewalkMat=new THREE.MeshStandardMaterial({color:0xb4aa98,roughness:.96});
  const curbMat=new THREE.MeshStandardMaterial({color:0x777b78,roughness:.92});
  const sidewalk=new THREE.Mesh(new THREE.BoxGeometry(1.5,.16,30),sidewalkMat);
  sidewalk.position.set(-12.0,-.02,-1);exterior.add(sidewalk);
  const curb=new THREE.Mesh(new THREE.BoxGeometry(.22,.22,30),curbMat);
  curb.position.set(-12.82,.02,-1);exterior.add(curb);
  // Small planted street trees and warm street lamps sit at believable intervals.
  for(let i=0;i<4;i++){
    const z=-5.7+i*4.15,x=-11.25;
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.045,.065,1.75,9),trunkMat);
    trunk.position.set(x,.88,z);exterior.add(trunk);
    const crown=new THREE.Mesh(new THREE.SphereGeometry(.68,14,12),leafMats[i%leafMats.length]);
    crown.position.set(x,2.05,z);crown.scale.set(.82,1,.82);exterior.add(crown);
    const lamp=new THREE.Group();
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.025,.04,3.5,8),roofMat);
    pole.position.y=1.75;lamp.add(pole);
    const arm=new THREE.Mesh(new THREE.BoxGeometry(.48,.035,.035),roofMat);
    arm.position.set(.2,3.43,0);lamp.add(arm);
    const shade=new THREE.Mesh(new THREE.CylinderGeometry(.12,.16,.12,12),roofMat);
    shade.position.set(.42,3.36,0);lamp.add(shade);
    lamp.position.set(-11.45,.08,z+1.35);exterior.add(lamp);
  }
  // Parked cars add a restrained foreground cue; low geometry keeps mobile rendering light.
  const carPaints=[0x68777b,0x9b9182,0x343b40];
  for(let i=0;i<3;i++){
    const car=new THREE.Group();
    const body=new THREE.Mesh(new THREE.BoxGeometry(.72,.42,1.72),new THREE.MeshStandardMaterial({color:carPaints[i],metalness:.42,roughness:.34}));
    body.position.y=.43;car.add(body);
    const cabin=new THREE.Mesh(new THREE.BoxGeometry(.62,.38,.88),new THREE.MeshStandardMaterial({color:0x52646a,metalness:.18,roughness:.2}));
    cabin.position.set(0,.81,-.08);car.add(cabin);
    for(const z of [-.56,.56])for(const x of [-.39,.39]){
      const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.09,12),new THREE.MeshStandardMaterial({color:0x202326,roughness:.9}));
      wheel.rotation.z=Math.PI/2;wheel.position.set(x,.25,z);car.add(wheel);
    }
    car.position.set(-13.05,.02,-5.1+i*4.15);exterior.add(car);