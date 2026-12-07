import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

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
    kentiaPotMaterial=physicalSurfaceMaterial({color:0xd8cbbb,roughness:.36,clearcoat:.18});
    kentiaSoilMaterial=new THREE.MeshStandardMaterial({color:0x30251d,roughness:1});
  }
  const planter=new THREE.Group();planter.position.set(x,0,z);planter.scale.setScalar(scale);group.add(planter);
  const potMat=potColor===0xd8cbbb?kentiaPotMaterial:physicalSurfaceMaterial({color:potColor,roughness:.4,clearcoat:.12});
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
let SOFTWARE_RENDERER=false;
let LOW_POWER_RENDER=matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches||
  (navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory&&navigator.deviceMemory<=4);
function standardSurfaceMaterial(options){
  const settings={...options};
  // On phones and constrained GPUs, the color texture carries the visual grain;
  // a second bump-map sample adds shader work without a useful small-screen gain.
  if(LOW_POWER_RENDER){delete settings.bumpMap;delete settings.bumpScale;}
  return new THREE.MeshStandardMaterial(settings);
}
function physicalSurfaceMaterial(options){
  if(!LOW_POWER_RENDER)return new THREE.MeshPhysicalMaterial(options);
  const fallback={color:options.color,map:options.map,roughness:options.roughness,metalness:options.metalness,
    transparent:options.transparent,opacity:options.opacity,depthWrite:options.depthWrite,
    side:options.side,envMapIntensity:options.envMapIntensity};
  Object.keys(fallback).forEach(key=>{if(fallback[key]===undefined)delete fallback[key];});
  return new THREE.MeshStandardMaterial(fallback);
}
const clickables = [];      // meshes/sprites for raycast
const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
const mats = {};            // shared materials
const stoneCanvases = {};
const showroomSurfaces = []; // individually swappable stone surfaces
const animatedFlames = [];
const animatedFireLights = [];
const qaRenderedRooms=new Set();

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
  // Smaller procedural maps on phones reduce CPU texture generation and GPU upload
  // work while remaining sharp at the mobile showroom's reduced render scale.
  const textureSize=LOW_POWER_RENDER?160:256;
  const plasterMap=tex(plasterCanvas(textureSize),2.2,1.4);
  mats.plaster=standardSurfaceMaterial({color:0xffffff,map:plasterMap,roughness:.98,bumpMap:plasterMap,bumpScale:.006});
  mats.ceiling=new THREE.MeshBasicMaterial({color:0xf3eee5,side:THREE.DoubleSide});
  mats.dark=new THREE.MeshStandardMaterial({color:0x1c1a17,roughness:.6,metalness:.3});
  mats.brass=new THREE.MeshStandardMaterial({color:0xc9a15a,roughness:.3,metalness:.9});
  const woodMap=tex(woodCanvas(textureSize),1.2,1.8);
  mats.walnut=standardSurfaceMaterial({color:0xffffff,map:woodMap,roughness:.58,metalness:0,bumpMap:woodMap,bumpScale:.018});
  mats.glow=new THREE.MeshBasicMaterial({color:0xfff0d0});
  mats.warmGlow=new THREE.MeshBasicMaterial({color:0xffd9a0});
  mats.kitchenHardware=new THREE.MeshStandardMaterial({color:0xb78d51,roughness:.27,metalness:.86});
  const floorTexture=tex(floorCanvas(textureSize),2.2,2.2);
  mats.floor=standardSurfaceMaterial({map:floorTexture,roughness:.78,metalness:0,bumpMap:floorTexture,bumpScale:.009});
  const contactTexture=new THREE.CanvasTexture(contactShadowCanvas(textureSize));contactTexture.colorSpace=THREE.SRGBColorSpace;
  mats.contactShadow=new THREE.MeshBasicMaterial({map:contactTexture,transparent:true,opacity:.42,depthWrite:false,side:THREE.DoubleSide});
  for(const [id,spec] of Object.entries(STONES)){
    const cv=stoneCanvas(spec,textureSize,id.length*97+id.charCodeAt(0));
    stoneCanvases[id]=cv;
    const colorMap=tex(cv),polished=spec.rough<.3;
    mats[id]=new THREE.MeshStandardMaterial({map:colorMap,bumpMap:colorMap,bumpScale:spec.rough>.4?.009:.004,roughness:spec.rough,metalness:0,envMapIntensity:polished?1.35:.78});
    mats[id].userData.stoneId=id;
    mats[id+':floor']=mats.floor;
  }
}
let secondaryMaterialsReady=false;
function makeSecondaryMaterials(){
  if(secondaryMaterialsReady)return;
  const textureSize=LOW_POWER_RENDER?160:256;
  mats.glass=physicalSurfaceMaterial({color:0xe2e9e8,transparent:true,opacity:.16,roughness:.12,metalness:.02,transmission:.24,thickness:.18,depthWrite:false,envMapIntensity:1.05,side:THREE.DoubleSide});
  const linenMap=tex(textileCanvas('#cbbfa9',textureSize),2.5,2.5);
  const rugMap=tex(rugCanvas(textureSize),3.2,2.2);
  const leatherMap=tex(leatherCanvas(textureSize),2.4,1.6);
  mats.fabric=standardSurfaceMaterial({color:0xffffff,map:linenMap,roughness:.96,bumpMap:linenMap,bumpScale:.018});
  mats.upholstery=standardSurfaceMaterial({color:0xffffff,map:tex(textileCanvas('#938879',textureSize),3,2),roughness:.98,bumpMap:linenMap,bumpScale:.022});
  mats.rug=standardSurfaceMaterial({color:0xffffff,map:rugMap,roughness:1,bumpMap:rugMap,bumpScale:.028});
  mats.leather=physicalSurfaceMaterial({color:0xffffff,map:leatherMap,roughness:.66,clearcoat:.12,clearcoatRoughness:.5,bumpMap:leatherMap,bumpScale:.012});
  const sofaMap=tex(textileCanvas('#b5a38e',textureSize),3.1,2.1);
  mats.sofa=standardSurfaceMaterial({color:0xb5a38e,map:sofaMap,roughness:.96,bumpMap:sofaMap,bumpScale:.01});
  mats.ceramic=physicalSurfaceMaterial({color:0xd8cbb7,roughness:.28,clearcoat:.4});
  mats.blackGlass=physicalSurfaceMaterial({color:0x111416,roughness:.12,metalness:.28,clearcoat:1,clearcoatRoughness:.08});
  mats.steel=new THREE.MeshStandardMaterial({color:0x9ba2a3,roughness:.26,metalness:.82});
  mats.kitchenIvory=physicalSurfaceMaterial({color:0xece7dd,roughness:.72,metalness:0,clearcoat:.08,clearcoatRoughness:.7});
  mats.kitchenInset=new THREE.MeshStandardMaterial({color:0xf8f5ee,roughness:.82});
  mats.appliance=new THREE.MeshStandardMaterial({color:0x9ba2a4,roughness:.24,metalness:.84});
  mats.applianceGlass=physicalSurfaceMaterial({color:0x101416,roughness:.12,metalness:.28,clearcoat:1,clearcoatRoughness:.08});
  secondaryMaterialsReady=true;
}
// Reuse immutable geometry for repeated cabinet panels, trim, frames and rounded details.
const boxGeometryCache=new Map(), roundedGeometryCache=new Map();
const geometryKey=values=>values.map(v=>Number(v).toFixed(5)).join(':');
function box(group, w, h, d, mat, x, y, z){
  const key=geometryKey([w,h,d]);
  let geometry=boxGeometryCache.get(key);
  if(!geometry){geometry=new THREE.BoxGeometry(w,h,d);boxGeometryCache.set(key,geometry);}
  const m = new THREE.Mesh(geometry, mat); m.position.set(x, y, z); group.add(m); return m;
}
function softBox(group,w,h,d,mat,x,y,z,r=.035){
  const radius=Math.min(r,w*.44,h*.44,d*.44),key=geometryKey([w,h,d,radius,6]);
  let geometry=roundedGeometryCache.get(key);
  if(!geometry){geometry=new RoundedBoxGeometry(w,h,d,6,radius);roundedGeometryCache.set(key,geometry);}
  const m=new THREE.Mesh(geometry,mat);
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
function instanceRepeatedStaticMeshes(root){
  root.updateWorldMatrix(true,true);
  const inverseRoot=root.matrixWorld.clone().invert(),byGeometry=new Map();
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||mesh.visible===false||Object.keys(mesh.userData||{}).length||
       Array.isArray(mesh.material)||mesh.material.transparent||mesh.material.opacity!==1||
       mesh.renderOrder!==0||mesh.morphTargetInfluences||mesh.children.length)return;
    let byMaterial=byGeometry.get(mesh.geometry);
    if(!byMaterial){byMaterial=new Map();byGeometry.set(mesh.geometry,byMaterial);}
    const list=byMaterial.get(mesh.material)||[];
    list.push(mesh);byMaterial.set(mesh.material,list);
  });
  let instances=0,drawsSaved=0;
  for(const [geometry,byMaterial] of byGeometry)for(const [material,meshes] of byMaterial){
    if(meshes.length<2)continue;
    const batch=new THREE.InstancedMesh(geometry,material,meshes.length);
    batch.name='optimized-static-batch';
    meshes.forEach((mesh,index)=>{
      mesh.updateWorldMatrix(true,false);
      batch.setMatrixAt(index,inverseRoot.clone().multiply(mesh.matrixWorld));
      mesh.parent?.remove(mesh);
    });
    batch.instanceMatrix.needsUpdate=true;
    root.add(batch);instances++;drawsSaved+=meshes.length-1;
  }
  return {instances,drawsSaved};
}
function mergeStaticMeshes(root){
  root.updateWorldMatrix(true,true);
  const inverseRoot=root.matrixWorld.clone().invert(),batches=new Map();
  const signature=geometry=>{
    const attrs=Object.entries(geometry.attributes).sort(([a],[b])=>a.localeCompare(b))
      .map(([name,a])=>name+':'+a.itemSize+':'+a.normalized+':'+a.array.constructor.name).join('|');
    return (geometry.index?'indexed:'+geometry.index.array.constructor.name:'nonindexed')+'|'+attrs;
  };
  root.traverse(mesh=>{
    if(!mesh.isMesh||mesh.isInstancedMesh||mesh.visible===false||Object.keys(mesh.userData||{}).length||
       Array.isArray(mesh.material)||mesh.material.transparent||mesh.material.opacity!==1||
       mesh.material.alphaTest>0||mesh.renderOrder!==0||mesh.morphTargetInfluences||mesh.children.length||
       mesh.geometry.drawRange.start!==0||mesh.geometry.drawRange.count!==Infinity)return;
    let bySignature=batches.get(mesh.material);
    if(!bySignature){bySignature=new Map();batches.set(mesh.material,bySignature);}
    const key=signature(mesh.geometry),list=bySignature.get(key)||[];
    list.push(mesh);bySignature.set(key,list);
  });
  let mergedGroups=0,drawCallsSaved=0;
  for(const [material,bySignature] of batches)for(const meshes of bySignature.values()){
    if(meshes.length<2)continue;
    const transformed=[];
    for(const mesh of meshes){
      mesh.updateWorldMatrix(true,false);
      const geometry=mesh.geometry.clone();
      geometry.applyMatrix4(inverseRoot.clone().multiply(mesh.matrixWorld));
      geometry.clearGroups();transformed.push(geometry);
    }
    let merged;
    try{merged=mergeGeometries(transformed,false);}catch(error){console.warn('Static showroom geometry merge skipped:',error);}
    transformed.forEach(geometry=>geometry.dispose());
    if(!merged)continue;
    merged.computeBoundingSphere();
    root.add(new THREE.Mesh(merged,material));
    meshes.forEach(mesh=>mesh.parent?.remove(mesh));
    mergedGroups++;drawCallsSaved+=meshes.length-1;
  }
  return {mergedGroups,drawCallsSaved};
}
function registerRoom(key, group, def){
  let meshCount=0;
  group.traverse(o=>{if(o.isMesh){meshCount++;o.castShadow=false;o.receiveShadow=false;}});
  const batching=instanceRepeatedStaticMeshes(group),merging=mergeStaticMeshes(group);
  if(window.__UMG_QA)console.info('UMG_ROOM_GEOMETRY',JSON.stringify({room:key,meshes:meshCount,instancedBatches:batching.instances,mergedGroups:merging.mergedGroups,drawCallsSaved:batching.drawsSaved+merging.drawCallsSaved,boxGeometries:boxGeometryCache.size,roundedGeometries:roundedGeometryCache.size}));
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
  makeSecondaryMaterials();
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
    const globe=new THREE.Mesh(new THREE.SphereGeometry(.185,32,24),physicalSurfaceMaterial({color:0xf5eee1,roughness:.22,metalness:.01,transmission:.18,thickness:.12,ior:1.42,clearcoat:.35,side:THREE.DoubleSide}));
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
  const oilBottle=new THREE.Mesh(new THREE.CylinderGeometry(.055,.072,.24,20),physicalSurfaceMaterial({color:0x66704a,roughness:.18,transmission:.12,clearcoat:.6}));
  oilBottle.position.set(-1.82,1.13,-.68);g.add(oilBottle);
  const oilNeck=new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,.075,16),mats.brass);oilNeck.position.set(-1.82,1.285,-.68);g.add(oilNeck);
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(.16,28,16,0,Math.PI*2,0,Math.PI/2),physicalSurfaceMaterial({color:0xd8cbb7,roughness:.24,clearcoat:.45}));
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
  ],32),physicalSurfaceMaterial({color:0xe7dfd1,roughness:.23,metalness:.025,clearcoat:.65,clearcoatRoughness:.2}));
  floralVase.position.set(-1.68,1.0,-.52);g.add(floralVase);
  const floralStemMat=new THREE.MeshStandardMaterial({color:0x68734f,roughness:.9});
  const petalMats=[
    physicalSurfaceMaterial({color:0xf4eee2,roughness:.48,subsurface:0.12,side:THREE.DoubleSide}),
    physicalSurfaceMaterial({color:0xe8ddca,roughness:.52,subsurface:0.1,side:THREE.DoubleSide})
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
  }
  // Fine floor bands and deeper window reveals keep the distant facades from reading as blank boxes.
  buildingSpecs.forEach(b=>{
    for(let row=3;row<b.rows;row+=3){
      const y=-1.25+1.0+row*((b.h-2.1)/Math.max(1,b.rows-1))-.17;
      const band=new THREE.Mesh(new THREE.BoxGeometry(.055,.035,b.w*.84),ledgeMat);
      band.position.set(b.x+b.d/2+.025,y,b.z);exterior.add(band);
    }
  });
  g.add(exterior);
  // Tailored ivory linen curtains frame the glazing without covering the view.
  const curtainMat=new THREE.MeshStandardMaterial({
    color:0xe7dfd1,roughness:.98,side:THREE.DoubleSide,metalness:0
  });
  const curtainX=-W/2+.19;
  const curtainTop=3.43, curtainBottom=.76, curtainHeight=curtainTop-curtainBottom;
  for(const [center,width] of [[-3.08,.88],[1.08,.88]]){
    const geo=new THREE.PlaneGeometry(width,curtainHeight,36,24);
    const pos=geo.attributes.position;
    for(let j=0;j<pos.count;j++){
      const u=(pos.getX(j)+width/2)/width;
      const v=(pos.getY(j)+curtainHeight/2)/curtainHeight;
      const pleat=Math.cos(u*Math.PI*22)*(.035+.012*Math.sin(v*Math.PI));
      const softHem=Math.pow(Math.max(0,1-v),5)*.035*Math.cos(u*Math.PI*4);
      pos.setZ(j,pleat+softHem);
    }
    geo.computeVertexNormals();
    const panel=new THREE.Mesh(geo,curtainMat);
    panel.position.set(curtainX,(curtainTop+curtainBottom)/2,center);
    panel.rotation.y=Math.PI/2;g.add(panel);
    for(let k=0;k<9;k++){
      const eyelet=new THREE.Mesh(new THREE.TorusGeometry(.035,.009,6,12),mats.kitchenHardware);
      eyelet.rotation.x=Math.PI/2;
      eyelet.position.set(curtainX,curtainTop-.035,center-width/2+.055+k*(width-.11)/8);
      g.add(eyelet);
    }
    const hem=new THREE.Mesh(new THREE.BoxGeometry(.025,.035,width),mats.kitchenIvory);
    hem.position.set(curtainX+.018,curtainBottom+.018,center);g.add(hem);
  }
  const curtainRod=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,5.45,12),mats.kitchenHardware);
  curtainRod.rotation.x=Math.PI/2;curtainRod.position.set(curtainX,3.49,-1);g.add(curtainRod);
  for(const z of [-3.78,1.78]){
    const finial=new THREE.Mesh(new THREE.SphereGeometry(.065,12,10),mats.kitchenHardware);
    finial.position.set(curtainX,3.49,z);g.add(finial);
  }
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(5,2.7),physicalSurfaceMaterial({
    color:0xe5eeee,transparent:true,opacity:.045,roughness:.08,metalness:.04,
    transmission:.22,thickness:.018,side:THREE.DoubleSide,depthWrite:false
  }));
  glass.position.set(-W/2+.075,2,-1);glass.rotation.y=Math.PI/2;g.add(glass);
  for(const z of [-3.55,1.55])box(g,.085,2.86,.085,mats.dark,-W/2+.02,2,z);
  for(const y of [.66,3.34])box(g,.085,.085,5.08,mats.dark,-W/2+.02,y,-1);
  box(g,.09,2.68,.07,mats.dark,-W/2+.015,2,-1);
  box(g,.2,.075,5.16,mats.kitchenHardware,-W/2+.1,.62,-1);

  const d1=door(g,'right',2.5,'Vanities & Baths','spa');
  const d2=door(g,'left',4.0,'Slab Gallery','gallery');
  registerRoom('kitchen',g,{
    stands:[[-4.15,4.25],[4.4,1.0],[0,-.25]],
    doors:[d1,d2],
    products:[
      {id:'calacatta-oro',pos:[0,1.15,-.62]},
      {id:'arabescato-corchia',pos:[-.3,1.85,-5.9]},
      {id:'nero-marquina',pos:[3.3,1.0,-5.45]},
      {id:'travertino-navona',pos:[4.2,.2,2.8]}
    ],
    lights:[[-4,3.4,0],[4,3.4,0],[0,3.4,3],[0,3.4,-4]]
  });
}
function buildLiving(){
  makeSecondaryMaterials();
  livingFallbackGroup=new THREE.Group();livingFallbackGroup.name='living-chair-fallbacks';
  livingSofaFallbackGroup=new THREE.Group();livingSofaFallbackGroup.name='living-sofa-fallback';
  livingFallbacks.chairs=[];
  const g=new THREE.Group();
  shell(g,mats.floor);
  downlights(g,[[-5,-3],[0,-3],[5,-3],[-5,2],[5,2]]);
  // Full-width walnut architecture gives the fireplace a richer, more photographic backdrop.
  box(g,12.4,3.62,.22,mats.walnut,-.8,2.02,-5.86);
  box(g,1.65,3.22,.12,mats.dark,-5.55,2.02,-5.68);
  box(g,2.72,3.22,.12,mats.dark,3.18,2.02,-5.68);
  for(const x of [-6.28,-6.02,-5.76,-5.5,-5.24,-4.98,2.0,2.26,2.52,2.78,3.04,3.3,3.56,3.82,4.08,4.34]){
    box(g,.045,3.05,.075,mats.walnut,x,2.02,-5.57);
  }
  for(const x of [-4.78,1.82,4.55]){
    const reveal=new THREE.Mesh(new THREE.BoxGeometry(.018,2.95,.02),mats.warmGlow);
    reveal.position.set(x,2.02,-5.54);g.add(reveal);
  }
  slab(g,'arabescato-corchia',3.05,3.28,-2.82,2.05,-5.64,0,'living');
  slab(g,'arabescato-corchia',3.05,3.28,.25,2.05,-5.64,0,'living',true);
  brassFrame(g,-2.82,2.05,-5.53,3.18,3.4);
  brassFrame(g,.25,2.05,-5.53,3.18,3.4);
  // Recessed linear fireplace, black glass bed and softly glowing flame forms.
  box(g,3.35,1.12,.25,mats.blackGlass,-1.28,.78,-5.42);
  box(g,3.62,.12,.42,mats['nero-marquina'],-1.28,.17,-5.26);
  box(g,3.62,.075,.42,mats['nero-marquina'],-1.28,1.39,-5.26);
  const fireCanvas=document.createElement('canvas');fireCanvas.width=fireCanvas.height=256;const fg=fireCanvas.getContext('2d');
  const fireGlow=fg.createRadialGradient(128,164,8,128,142,128);fireGlow.addColorStop(0,'rgba(255,245,196,.98)');fireGlow.addColorStop(.24,'rgba(255,178,75,.94)');fireGlow.addColorStop(.58,'rgba(255,94,28,.72)');fireGlow.addColorStop(1,'rgba(255,62,12,0)');
  fg.fillStyle=fireGlow;fg.fillRect(0,0,256,256);fg.beginPath();fg.moveTo(128,250);fg.bezierCurveTo(48,210,80,150,112,112);fg.bezierCurveTo(112,76,132,45,154,14);fg.bezierCurveTo(155,83,222,123,181,203);fg.bezierCurveTo(166,234,148,246,128,250);fg.fillStyle='rgba(255,178,74,.82)';fg.fill();
  const fireTex=new THREE.CanvasTexture(fireCanvas);fireTex.colorSpace=THREE.SRGBColorSpace;
  const fireMat=new THREE.SpriteMaterial({map:fireTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  for(let i=0;i<7;i++){const flame=new THREE.Sprite(fireMat);const sx=.36+(i%3)*.07,sy=.62+(i%2)*.13;flame.scale.set(sx,sy,1);flame.position.set(-2.72+i*.48,.69,-5.2);flame.userData={baseX:sx,baseY:sy,phase:i*.83};g.add(flame);animatedFlames.push(flame);}
  // Dark ceramic fire media, charred oak logs and glowing ember points beneath the flames.
  for(let i=0;i<5;i++){const log=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.62,12),new THREE.MeshStandardMaterial({color:0x211914,roughness:.92}));log.rotation.z=(i%2?-.16:.12);log.position.set(-2.45+i*.58,.29,-5.12);g.add(log);}
  for(let i=0;i<18;i++){const ember=new THREE.Mesh(new THREE.SphereGeometry(.025+(i%3)*.008,8,6),new THREE.MeshBasicMaterial({color:i%2?0xff6b2d:0xffc06a}));ember.position.set(-2.85+(i*37%100)/100*3.1,.29+(i%3)*.025,-5.08);g.add(ember);}
  const fireLight=new THREE.PointLight(0xff9a4b,2.6,5,2);fireLight.position.set(-1.28,.82,-4.95);g.add(fireLight);animatedFireLights.push(fireLight);
  const wallWash=new THREE.SpotLight(0xffe2bd,16,9,Math.PI/5,.72,1.3);wallWash.position.set(-1.2,3.9,-3.65);wallWash.target.position.set(-1.2,2.05,-5.55);g.add(wallWash,wallWash.target);
  // Paired architectural sconces add a human-scale layer to the bookmatched feature wall.
  for(const x of [-4.82,2.25]){
    const backplate=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.035,28),mats.brass);
    backplate.rotation.x=Math.PI/2;backplate.position.set(x,2.72,-5.49);g.add(backplate);
    const stem=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.34,16),mats.brass);
    stem.position.set(x,2.91,-5.34);g.add(stem);
    const shade=new THREE.Mesh(new THREE.CylinderGeometry(.105,.16,.22,24,1,true),mats.ceramic);
    shade.position.set(x,3.12,-5.34);g.add(shade);
    const sconceGlow=new THREE.PointLight(0xffd7a5,.42,2.6,2);
    sconceGlow.position.set(x,3.02,-5.08);g.add(sconceGlow);
  }
  // Floating walnut media console and fine brass reveal.
  softBox(g,4.8,.34,.52,mats.walnut,3.1,.48,-5.05,.045);
  box(g,4.45,.035,.04,mats.brass,3.1,.67,-4.78);
  for(let i=0;i<7;i++)box(g,.018,.25,.012,mats.dark,1.25+i*.6,.48,-4.78);
  // A bespoke curved, low-profile sectional replaces the generic white sofa.
  // The continuous wraparound back, separate seat cushions and dark plinth give it
  // the proportions and material richness of a high-end residential furniture piece.
  const sofaGroup=new THREE.Group();sofaGroup.name='luxury-curved-sectional-sofa';
  softBox(sofaGroup,4.42,.22,1.34,mats.dark,0,.2,1.72,.11);
  softBox(sofaGroup,4.3,.34,1.34,mats.sofa,0,.43,1.72,.2);
  for(const x of [-1.72,1.72])for(const z of [1.18,2.25]){
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(.04,.055,.17,18),mats.kitchenHardware);
    foot.position.set(x,.085,z);sofaGroup.add(foot);
  }
  // Three deep, individually crowned seat cushions with generous rounded edges.
  for(const x of [-1.36,0,1.36]){
    const seat=softBox(sofaGroup,1.28,.23,1.08,mats.sofa,x,.66,1.78,.13);
    seat.rotation.x=-.012;
    const pipingMat=new THREE.MeshStandardMaterial({color:0x6e5b4a,roughness:.96});
    const piping=new THREE.Mesh(new THREE.TorusGeometry(.5,.008,6,48),pipingMat);
    piping.scale.set(1.18,.28,.72);piping.position.set(x,.78,1.77);sofaGroup.add(piping);
  }
  // The sculpted back sweeps around both arms instead of ending as a flat box.
  const backCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.08,.91,1.68),new THREE.Vector3(-2.02,1.02,1.38),
    new THREE.Vector3(-1.78,1.08,1.18),new THREE.Vector3(-1.35,1.12,1.12),
    new THREE.Vector3(0,1.14,1.1),new THREE.Vector3(1.35,1.12,1.12),
    new THREE.Vector3(1.78,1.08,1.18),new THREE.Vector3(2.02,1.02,1.38),
    new THREE.Vector3(2.08,.91,1.68)
  ]);
  const wrapBack=new THREE.Mesh(new THREE.TubeGeometry(backCurve,88,.24,20,false),mats.sofa);
  sofaGroup.add(wrapBack);
  const backPipingCurve=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.0,1.06,1.34),new THREE.Vector3(-1.72,1.2,1.0),
    new THREE.Vector3(-1.25,1.25,.94),new THREE.Vector3(0,1.27,.92),
    new THREE.Vector3(1.25,1.25,.94),new THREE.Vector3(1.72,1.2,1.0),
    new THREE.Vector3(2.0,1.06,1.34)
  ]);
  const piping=new THREE.Mesh(new THREE.TubeGeometry(backPipingCurve,72,.012,8,false),new THREE.MeshStandardMaterial({color:0xb9a58e,roughness:.92}));
  sofaGroup.add(piping);
  // Soft inset back pads add comfort and break up the continuous silhouette.
  for(const x of [-1.34,0,1.34]){
    const pad=softBox(sofaGroup,1.22,.62,.3,mats.sofa,x,1.08,1.27,.17);
    pad.rotation.z=x<0?-.018:x>0?.018:0;
  }
  // Tailored lumbar cushions in a lighter woven accent fabric, not round decorative balls.
  const accentMap=tex(textileCanvas('#b6a28a'),2,2);
  const accentMat=physicalSurfaceMaterial({color:0xffffff,map:accentMap,roughness:.96,bumpMap:accentMap,bumpScale:.014});
  for(const [x,y,z,rot] of [[-1.48,.91,1.58,-.17],[1.48,.91,1.58,.17]]){
    const pillow=softBox(sofaGroup,.56,.38,.2,accentMat,x,y,z,.14);
    pillow.rotation.z=rot;
  }
  // Set the sectional against the right side and turn it inward; the fireplace's
  // full central sightline stays open from the entrance and the main camera.
  sofaGroup.position.set(3.2,0,-.72);sofaGroup.rotation.y=-1.0;sofaGroup.scale.set(.74,.92,.84);livingSofaFallbackGroup.add(sofaGroup);
  // A floating, full-width stone hearth gives the fireplace a believable architectural base.
  softBox(g,4.28,.16,.78,mats.dark,-1.28,.105,-4.72,.065);
  softStoneBox(g,4.42,.105,.88,'nero-marquina',-1.28,.235,-4.72,'living',.055);
  box(g,4.12,.018,.022,mats.brass,-1.28,.292,-4.265);
  const hearthWash=new THREE.Mesh(new THREE.BoxGeometry(3.7,.014,.018),new THREE.MeshBasicMaterial({color:0xffd4a0,toneMapped:false}));
  hearthWash.position.set(-1.28,.035,-4.255);g.add(hearthWash);
  const hearthBounce=new THREE.PointLight(0xffc98c,.22,2.2,2);hearthBounce.position.set(-1.28,.13,-4.18);g.add(hearthBounce);
  // A fine shadow reveal separates the hearth from the floor like a custom stone installation.
  box(g,3.92,.025,.055,mats.dark,-1.28,.025,-4.25);
  // A quiet double-bound rug edge gives the seating zone a tailored, made-to-measure finish.
  const rugBinding=new THREE.MeshBasicMaterial({color:0xb6a184,transparent:true,opacity:.42});
  for(const [w,d,x,z] of [[10.35,.018,0,-3.56],[10.35,.018,0,1.72],[.018,5.28,-5.16,-.92],[.018,5.28,5.16,-.92]]){
    const edge=new THREE.Mesh(new THREE.BoxGeometry(w,.004,d),rugBinding);
    edge.position.set(x,.043,z);g.add(edge);
  }
  // A generous, low-pile wool rug anchors the seating group and visually separates it
  // from the hard stone floor. Soft contact shadows keep every piece grounded.
  const livingRug=new THREE.Mesh(new THREE.PlaneGeometry(10.6,5.35),mats.rug);
  livingRug.rotation.x=-Math.PI/2;livingRug.position.set(0,.035,-.92);g.add(livingRug);
  floorShadow(g,3.2,-.72,1.65,3.55,.34);
  floorShadow(g,-3.7,-.45,1.35,3.15,.28);
  // A low sculptural stone coffee table is centred between the seating pieces.
  // Its centre follows the sectional's real transformed footprint, not the room origin.
  const tableX=-.95,tableZ=-.28;
  softBox(g,2.05,.18,1.08,mats.dark,tableX,.48,tableZ,.2);
  softStoneBox(g,2.18,.12,1.16,'nero-marquina',tableX,.61,tableZ,'living',.14);
  for(const x of [tableX-.66,tableX+.66])for(const z of [tableZ-.29,tableZ+.29]){
    const leg=new THREE.Mesh(new THREE.CylinderGeometry(.032,.052,.42,20),mats.brass);leg.position.set(x,.25,z);g.add(leg);
  }
  for(let i=0;i<3;i++){const book=softBox(g,.46,.045,.3,i===1?mats.fabric:mats.dark,tableX-.28+i*.12,.71,tableZ-.04+i*.035,.012);book.rotation.y=-.12+i*.08;g.add(book);}
  const bowl=new THREE.Mesh(new THREE.SphereGeometry(.16,32,20,0,Math.PI*2,0,Math.PI/2),mats.ceramic);bowl.position.set(tableX+.58,.74,tableZ+.08);g.add(bowl);
  // Keep the fireplace's central sightline open: the two lounge chairs sit wide
  // at the edges of the rug, angled inward toward the conversation area.
  const chairPlacements=[[-3.65,-1.85],[-3.75,.95]];
  for(const [chairIndex,[x,z]] of chairPlacements.entries()){
    const chair=new THREE.Group();chair.name='sculpted-barrel-lounge-chair-'+chairIndex;
    // Layered timber plinth, upholstered shell and separate leather cushions
    // give the procedural fallback a believable furniture silhouette.
    softBox(chair,1.18,.13,.96,mats.dark,0,.235,0,.085);
    softBox(chair,1.12,.24,.94,mats.walnut,0,.405,.015,.12);
    softBox(chair,1.08,.24,.9,mats.sofa,0,.51,.025,.17);
    const seatCushion=softBox(chair,.91,.19,.78,mats.leather,0,.655,.105,.12);
    seatCushion.rotation.x=-.025;
    const seatEdge=new THREE.CatmullRomCurve3([
      new THREE.Vector3(-.43,.735,-.27),new THREE.Vector3(-.39,.748,-.31),
      new THREE.Vector3(.39,.748,-.31),new THREE.Vector3(.43,.735,-.27),
      new THREE.Vector3(.43,.735,.43),new THREE.Vector3(-.43,.735,.43)
    ],true,'centripetal');
    chair.add(new THREE.Mesh(new THREE.TubeGeometry(seatEdge,72,.008,7,true),new THREE.MeshStandardMaterial({color:0x9d8b75,roughness:.92})));
    // Continuous padded horseshoe arms rise into a curved, supportive barrel back.
    const wrapCurve=new THREE.CatmullRomCurve3([
      new THREE.Vector3(-.58,.62,.16),new THREE.Vector3(-.62,.83,-.08),
      new THREE.Vector3(-.55,1.04,-.34),new THREE.Vector3(-.34,1.17,-.51),
      new THREE.Vector3(0,1.2,-.55),new THREE.Vector3(.34,1.17,-.51),
      new THREE.Vector3(.55,1.04,-.34),new THREE.Vector3(.62,.83,-.08),
      new THREE.Vector3(.58,.62,.16)
    ]);
    chair.add(new THREE.Mesh(new THREE.TubeGeometry(wrapCurve,88,.155,20,false),mats.sofa));
    const backPad=softBox(chair,.82,.43,.16,mats.leather,0,.94,-.385,.105);
    backPad.rotation.x=-.12;
    const backSeam=new THREE.CatmullRomCurve3([
      new THREE.Vector3(-.35,.77,-.48),new THREE.Vector3(-.4,.91,-.49),
      new THREE.Vector3(-.32,1.12,-.49),new THREE.Vector3(0,1.145,-.49),
      new THREE.Vector3(.32,1.12,-.49),new THREE.Vector3(.4,.91,-.49),
      new THREE.Vector3(.35,.77,-.48)
    ]);
    chair.add(new THREE.Mesh(new THREE.TubeGeometry(backSeam,64,.007,7,false),new THREE.MeshStandardMaterial({color:0x9d8b75,roughness:.94})));
    for(const sx of [-.53,.53]){
      const armPad=softBox(chair,.19,.16,.58,mats.sofa,sx,.76,.015,.075);
      armPad.rotation.x=-.035;
    }
    const buttonMat=new THREE.MeshStandardMaterial({color:0x76634f,roughness:.88});
    for(const xButton of [-.19,.19]){
      const button=new THREE.Mesh(new THREE.SphereGeometry(.018,12,8),buttonMat);
      button.position.set(xButton,.94,-.485);chair.add(button);
    }
    // Tapered walnut legs with small brass ferrules complete the two-tone finish.
    for(const sx of [-1,1])for(const sz of [-1,1]){
      const leg=new THREE.Mesh(new THREE.CylinderGeometry(.022,.038,.29,18),mats.walnut);
      leg.position.set(sx*.45,.16,sz*.35);leg.rotation.z=sx*.075;leg.rotation.x=-sz*.055;chair.add(leg);
      const ferrule=new THREE.Mesh(new THREE.CylinderGeometry(.035,.039,.055,16),mats.kitchenHardware);
      ferrule.position.set(sx*.46,.035,sz*.36);chair.add(ferrule);
    }
    const dx=tableX-x,dz=tableZ-z;chair.rotation.y=Math.atan2(dx,dz);chair.position.set(x,0,z);
    livingFallbackGroup.add(chair);
    livingFallbacks.chairs.push({position:[x,0,z],rotationY:chair.rotation.y});
    floorShadow(g,x,z,1.12,1.26,.34);
  }
  // A pair of restrained stone-and-brass nesting details completes the coffee-table vignette.
  const coasterMat=new THREE.MeshStandardMaterial({color:0xc9b99f,roughness:.72});
  for(let i=0;i<2;i++){
    const coaster=new THREE.Mesh(new THREE.CylinderGeometry(.105,.105,.012,32),coasterMat);
    coaster.position.set(tableX+.12+i*.22,.685,tableZ+.31);g.add(coaster);
  }
  const vesselNeck=new THREE.Mesh(new THREE.CylinderGeometry(.055,.09,.14,24),mats.ceramic);
  vesselNeck.position.set(tableX+.58,.84,tableZ+.08);g.add(vesselNeck);
  // Side table, ceramic vase and a sculptural indoor plant.
  softBox(g,.72,.48,.7,mats.walnut,-6.55,.28,-.92,.08);
  const vase=new THREE.Mesh(new THREE.CylinderGeometry(.14,.2,.42,28),mats.ceramic);vase.position.set(-6.55,.75,-.92);g.add(vase);
  const lampTable=softBox(g,.82,.12,.68,mats.walnut,6.45,.52,-2.95,.06);
  const sideLampStem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.04,.42,16),mats.brass);sideLampStem.position.set(6.45,.79,-2.95);g.add(sideLampStem);
  const sideLampShade=new THREE.Mesh(new THREE.CylinderGeometry(.16,.27,.3,32,1,true),mats.fabric);sideLampShade.position.set(6.45,1.15,-2.95);g.add(sideLampShade);
  const lampGlow=new THREE.PointLight(0xffd5a0,1.15,3,2);lampGlow.position.set(6.45,1.12,-2.95);g.add(lampGlow);
  // The living room repeats the same carefully modeled Kentia, scaled for its corner.
  addKentiaPlanter(g,6.55,3.25,1.02,.55,.30,.23,0x71685c);
  // Tall bronze-framed glazing with a layered city silhouette and soft daylight.
  const city=document.createElement('canvas');city.width=768;city.height=512;const cg=city.getContext('2d');
  const sky=cg.createLinearGradient(0,0,0,512);sky.addColorStop(0,'#7f98a2');sky.addColorStop(.5,'#d8c6ac');sky.addColorStop(1,'#b9a88f');cg.fillStyle=sky;cg.fillRect(0,0,768,512);
  const glow=cg.createRadialGradient(560,110,5,560,110,190);glow.addColorStop(0,'rgba(255,236,194,.8)');glow.addColorStop(1,'rgba(255,236,194,0)');cg.fillStyle=glow;cg.fillRect(300,0,468,350);
  for(let layer=0;layer<3;layer++){let x=-10;while(x<780){const w=28+((x*7+layer*31)%55+55)%55,h=90+((x*11+layer*71)%210+210)%210;cg.fillStyle=['#829093','#5d7075','#3c5055'][layer];cg.fillRect(x,430-h,w,h);cg.fillStyle='rgba(247,218,168,.35)';for(let yy=450-h;yy<420;yy+=22)for(let xx=x+6;xx<x+w-4;xx+=13)cg.fillRect(xx,yy,5,8);x+=w+4;}}
  const cityTex=new THREE.CanvasTexture(city);cityTex.colorSpace=THREE.SRGBColorSpace;
  const win=new THREE.Mesh(new THREE.PlaneGeometry(3.5,3),new THREE.MeshBasicMaterial({map:cityTex}));win.position.set(W/2-.045,2.1,1.1);win.rotation.y=-Math.PI/2;g.add(win);
  for(const z of [-.7,2.9])box(g,.08,3.1,.08,mats.dark,W/2-.02,2.1,z);
  for(const y of [.58,3.62])box(g,.08,.08,3.68,mats.dark,W/2-.02,y,1.1);
  box(g,.08,3,.07,mats.dark,W/2-.015,2.1,1.1);
  // Tailored sheer drapery softens the glazing and gives the room a finished residential scale.
  const curtainMat=new THREE.MeshStandardMaterial({color:0xe5ddce,map:tex(textileCanvas('#d8cfbf'),1.4,2.8),roughness:.98,side:THREE.DoubleSide,transparent:true,opacity:.92});
  for(const [center,width] of [[-.48,.92],[2.68,.92]]){
    const geo=new THREE.PlaneGeometry(width,3.12,28,24);
    const pos=geo.attributes.position;
    for(let j=0;j<pos.count;j++){
      const u=(pos.getX(j)+width/2)/width;
      const pleat=Math.cos(u*Math.PI*18)*.035;
      pos.setZ(j,pleat);
    }
    geo.computeVertexNormals();
    const curtain=new THREE.Mesh(geo,curtainMat);curtain.position.set(W/2-.11,2.1,center);curtain.rotation.y=-Math.PI/2;g.add(curtain);
    for(let k=0;k<7;k++){
      const clip=new THREE.Mesh(new THREE.SphereGeometry(.025,10,8),mats.brass);
      clip.position.set(W/2-.12,3.66,center-width/2+.08+k*(width-.16)/6);g.add(clip);
    }
  }
  const curtainTrack=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,3.9,12),mats.brass);curtainTrack.rotation.x=Math.PI/2;curtainTrack.position.set(W/2-.1,3.72,1.1);g.add(curtainTrack);
  // Walnut ceiling fins and a suspended brass ring pendant. Fine drop cables
  // physically connect the fitting to the ceiling so it never reads as floating.
  for(let i=-6;i<=6;i++)box(g,.04,.045,10.6,mats.walnut,i*.58,H-.12,0);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.72,.025,12,80),mats.brass);ring.position.set(0,3.18,-.15);ring.rotation.x=Math.PI/2;g.add(ring);
  for(const [x,z] of [[-.68,-.15],[.68,-.15],[0,-.83]]){
    const drop=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.96,10),mats.kitchenHardware);
    drop.position.set(x,3.68,z);g.add(drop);
    const anchor=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.035,20),mats.kitchenHardware);
    anchor.position.set(x,4.15,z);g.add(anchor);
  }
  for(let i=0;i<6;i++){const bulb=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),mats.warmGlow);const a=i*Math.PI/3;bulb.position.set(Math.cos(a)*.62,3.15,-.15+Math.sin(a)*.62);g.add(bulb);}
  // Fluted walnut reveals, bronze trims and a stone hearth give the fireplace wall depth.
  for(const x of [-5.45,2.9])for(let i=0;i<9;i++)box(g,.035,3.15,.055,mats.walnut,x+i*.12,2.02,-5.62);
  for(const x of [-5.5,2.8])box(g,.025,3.35,.04,mats.brass,x,2.02,-5.55);
  box(g,4.0,.12,.62,mats['travertino-navona'],-1.28,.08,-5.12);
  // Decorative floor lamp with a linen shade beside the sectional.
  const lampStem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,1.8,16),mats.brass);lampStem.position.set(6.55,.95,-4.05);g.add(lampStem);
  const lampBase=new THREE.Mesh(new THREE.CylinderGeometry(.28,.32,.07,32),mats.dark);lampBase.position.set(6.55,.05,-4.05);g.add(lampBase);
  const shade=new THREE.Mesh(new THREE.CylinderGeometry(.22,.34,.42,32,1,true),mats.fabric);shade.position.set(6.55,1.92,-4.05);g.add(shade);
  const d=door(g,'left',-3.6,'The Slab Gallery','gallery');
  registerRoom('living',g,{stands:[[0,5.8],[-4.5,.8],[4.3,.8]],doors:[d],products:[{id:'arabescato-corchia',pos:[-1.28,2.05,-5.35]},{id:'nero-marquina',pos:[-.72,.75,.18]},{id:'calacatta-oro',pos:[-2.82,2.05,-5.35]}],lights:[[-4.2,3.4,-1.8],[3.8,3.4,-1.8],[-.8,3.4,3.6],[-.8,3.4,-4.2]]});
  // Keep the two replaceable fallback chairs in their own optimized group.
  // This lets a detailed desktop model replace them without touching the room's merged geometry.
  instanceRepeatedStaticMeshes(livingFallbackGroup);mergeStaticMeshes(livingFallbackGroup);
  instanceRepeatedStaticMeshes(livingSofaFallbackGroup);mergeStaticMeshes(livingSofaFallbackGroup);
  livingFallbackGroup.position.x=OFFSET.living;livingFallbackGroup.visible=false;scene.add(livingFallbackGroup);
  livingSofaFallbackGroup.position.x=OFFSET.living;livingSofaFallbackGroup.visible=false;scene.add(livingSofaFallbackGroup);
}

// Load detailed living-room furniture only when a capable desktop enters the room.
// Mobile and data-saver visitors keep the optimized procedural sofa and armchairs.
let livingAssetsLoaded={chairs:false,sofa:false};
let livingAssetsPromises={chairs:null,sofa:null};
let livingFallbackGroup=null,livingSofaFallbackGroup=null;
const livingFallbacks={chairs:[]};
function placeLoadedModel(model,targetWidth,position,rotationY=0){
  model.updateMatrixWorld(true);
  const initial=new THREE.Box3().setFromObject(model),size=initial.getSize(new THREE.Vector3());
  if(!size.x||!size.y||!size.z)return null;
  model.scale.setScalar(targetWidth/size.x);model.rotation.y=rotationY;model.updateMatrixWorld(true);
  const bounds=new THREE.Box3().setFromObject(model),center=bounds.getCenter(new THREE.Vector3());
  model.position.set(position[0]-center.x,-bounds.min.y,position[2]-center.z);model.updateMatrixWorld(true);
  model.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;});
  return model;
}
function styleLoadedFurniture(model){
  model.traverse(o=>{
    if(!o.isMesh)return;
    const source=Array.isArray(o.material)?o.material:[o.material];
    const materials=source.map(material=>{
      const copy=material.clone(),label=(copy.name||'').toLowerCase();
      if(label.includes('pillow')){copy.color.set(0xa96f48);copy.roughness=.62;copy.metalness=.02;}
      else if(label.includes('legs')){copy.color.set(0xb08a5a);copy.roughness=.66;}
      else if(label.includes('oatmeal')){copy.color.set(0xd7c3a5);copy.roughness=.82;}
      else if(label.includes('linen cord')){copy.color.set(0xc3a783);copy.roughness=.86;}
      else if(label.includes('smoked walnut')){copy.color.set(0x98734d);copy.roughness=.58;}
      copy.needsUpdate=true;return copy;
    });
    o.material=Array.isArray(o.material)?materials:materials[0];
  });
}
function loadOneLivingAsset(key,url,targetWidth,placements,fallbackGroup){
  return new Promise(resolve=>{
    const loader=new GLTFLoader();let settled=false;
    const timeout=setTimeout(()=>{
      settled=true;console.warn('Detailed '+key+' model timed out; keeping the procedural fallback.');resolve(false);
    },3500);
    loader.load(url,gltf=>{
      if(settled)return;
      clearTimeout(timeout);
      const models=placements.map(item=>placeLoadedModel(gltf.scene.clone(true),targetWidth,item.position,item.rotationY||0));
      if(models.some(model=>!model)){settled=true;resolve(false);return;}
      models.forEach(model=>{styleLoadedFurniture(model);rooms.living.group.add(model);});
      livingAssetsLoaded[key]=true;
      if(fallbackGroup)fallbackGroup.visible=false;
      settled=true;resolve(true);
    },undefined,error=>{
      if(settled)return;
      clearTimeout(timeout);settled=true;
      console.warn('Detailed '+key+' model unavailable; keeping the procedural fallback.',error);
      resolve(false);
    });
  });
}
function loadLivingAssets(){
  const constrained=matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches||navigator.connection?.saveData===true;
  if(constrained||!rooms.living)return Promise.resolve(false);
  const tasks=[];
  if(livingAssetsLoaded.chairs){}else if(livingAssetsPromises.chairs)tasks.push(livingAssetsPromises.chairs);else{
    livingAssetsPromises.chairs=loadOneLivingAsset('armchair','/models/oak-leather-armchair.glb',1.28,livingFallbacks.chairs,livingFallbackGroup).then(ok=>{livingAssetsPromises.chairs=null;return ok;});
    tasks.push(livingAssetsPromises.chairs);
  }
  if(livingAssetsLoaded.sofa){}else if(livingAssetsPromises.sofa)tasks.push(livingAssetsPromises.sofa);else{
    livingAssetsPromises.sofa=loadOneLivingAsset('sofa','/models/haven-sofa.glb',3.2,[{position:[3.2,0,-.72],rotationY:-1.0}],livingSofaFallbackGroup).then(ok=>{livingAssetsPromises.sofa=null;return ok;});
    tasks.push(livingAssetsPromises.sofa);
  }
  return tasks.length?Promise.all(tasks).then(results=>results.every(Boolean)):Promise.resolve(true);
}
function buildSpa(){
  makeSecondaryMaterials();
  const g = new THREE.Group();
  shell(g, mats.floor);
  const spaFloor=g.children.find(o=>o.isMesh && o.geometry?.type==='PlaneGeometry');
  if(spaFloor){spaFloor.material=mats['travertino-navona'].clone();spaFloor.material.roughness=.64;spaFloor.material.envMapIntensity=.62;}
  downlights(g, [[-4,-2],[0,-2],[4,-2],[-4,3],[4,3]]);
  // Backlit honey onyx is balanced by a separate full-height travertine slab at the bathing end.
  const glowBack = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 3.3), new THREE.MeshBasicMaterial({ color:0x2a2622 })); glowBack.position.set(-2.2, 1.9, -D/2 + .08); g.add(glowBack);
  const onyx = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 3.1), mats['onice-miele']); onyx.position.set(-2.2, 1.9, -D/2 + .1); g.add(onyx);
  box(g, 6.5, .06, .06, mats.brass, -2.2, .3, -D/2 + .1);
  const bathFeature=stonePlane(g,1.72,3.08,'travertino-navona',1.72,1.88,-5.91,'spa');
  bathFeature.material=bathFeature.material.clone();bathFeature.material.roughness=.62;bathFeature.material.envMapIntensity=.62;
  for(const x of [.84,2.60]){
    const edge=new THREE.Mesh(new THREE.BoxGeometry(.022,3.12,.035),mats.brass);edge.position.set(x,1.88,-5.875);g.add(edge);
  }
  const bathSlabHalo=new THREE.Mesh(new THREE.BoxGeometry(1.68,.018,.02),new THREE.MeshBasicMaterial({color:0xffd8a6,toneMapped:false}));bathSlabHalo.position.set(1.72,3.43,-5.86);g.add(bathSlabHalo);
  const bathSlabWash=new THREE.PointLight(0xffd3a0,.52,2.6,2);bathSlabWash.position.set(1.72,3.05,-5.42);g.add(bathSlabWash);
  // Double vanity suite: warm ivory joinery, a continuous stone top and a wide framed mirror.
  softBox(g,4.2,.78,.7,mats.walnut,4.65,.47,-5.58,.045);
  softStoneBox(g,4.34,.075,.82,'travertino-navona',4.65,.91,-5.58,'spa',.035);
  const vanityBack=stonePlane(g,4.35,2.45,'travertino-navona',4.65,2.18,-5.965,'spa');
  const mirrorMat=physicalSurfaceMaterial({color:0x9ba9aa,metalness:.42,roughness:.12,envMapIntensity:1.5,clearcoat:.7,clearcoatRoughness:.1});
  softBox(g,3.72,1.82,.075,mats.brass,4.65,2.18,-5.79,.18);
  softBox(g,3.56,1.68,.045,mirrorMat,4.65,2.18,-5.735,.16);
  for(const x of [2.72,6.58]){
    softBox(g,.07,.92,.08,mats.brass,x,2.2,-5.69,.03);
    const sconce=new THREE.Mesh(new THREE.CapsuleGeometry(.05,.5,6,14),mats.warmGlow);
    sconce.position.set(x,2.2,-5.61);g.add(sconce);
    const glow=new THREE.PointLight(0xffd5a0,.55,2.2,2);glow.position.set(x,2.2,-5.22);g.add(glow);
  }
  const basinOuter=physicalSurfaceMaterial({color:0xf0ece4,roughness:.24,clearcoat:.42,clearcoatRoughness:.22,side:THREE.DoubleSide});
  const basinProfile=[new THREE.Vector2(.025,.018),new THREE.Vector2(.27,.018),new THREE.Vector2(.38,.045),new THREE.Vector2(.445,.115),new THREE.Vector2(.46,.16),new THREE.Vector2(.435,.175),new THREE.Vector2(.39,.13),new THREE.Vector2(.32,.065),new THREE.Vector2(.13,.038),new THREE.Vector2(.025,.038)];
  for(const x of [3.55,5.75]){
    const basin=new THREE.Mesh(new THREE.LatheGeometry(basinProfile,64),basinOuter);basin.position.set(x,.91,-5.55);g.add(basin);
    const drain=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.012,24),mats.brass);drain.position.set(x,.955,-5.55);g.add(drain);
    // Continuous drawn-brass swan-neck spout: one smooth tube, not stacked cylinders.
    const tapPath=new THREE.CatmullRomCurve3([
      new THREE.Vector3(x,1.02,-5.18),new THREE.Vector3(x,1.22,-5.18),
      new THREE.Vector3(x,1.36,-5.18),new THREE.Vector3(x,1.36,-5.06),
      new THREE.Vector3(x,1.25,-5.00)
    ]);
    const tapArc=new THREE.Mesh(new THREE.TubeGeometry(tapPath,32,.021,12,false),mats.brass);g.add(tapArc);
    const aerator=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.018,18),mats.steel);
    aerator.rotation.x=Math.PI/2;aerator.position.set(x,1.25,-4.995);g.add(aerator);
    const mixer=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.045,20),mats.brass);
    mixer.position.set(x+.17,1.035,-5.18);g.add(mixer);
    const mixerLever=new THREE.Mesh(new THREE.BoxGeometry(.025,.018,.13),mats.brass);
    mixerLever.position.set(x+.17,1.08,-5.18);g.add(mixerLever);
  }
  // Drawer fronts and slim brass pulls reinforce the floating custom joinery.
  for(const x of [3.35,4.65,5.95]){
    softBox(g,1.12,.48,.04,mats.walnut,x,.48,-5.17,.025);
    box(g,.32,.018,.025,mats.brass,x,.53,-5.125);
  }
  // Fine vertical walnut fluting turns the vanity front into furniture-grade joinery.
  for(let i=0;i<25;i++){
    const flute=new THREE.Mesh(new THREE.BoxGeometry(.012,.34,.012),mats.walnut);
    flute.position.set(2.98+i*.139,.48,-5.143);g.add(flute);
  }
  box(g,3.85,.025,.035,mats.warmGlow,4.65,1.05,-5.11);
  const towelRail=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,1.0,16),mats.brass);
  towelRail.rotation.z=Math.PI/2;towelRail.position.set(6.45,1.04,-4.98);g.add(towelRail);
  const foldedTowel=softBox(g,.4,.08,.26,mats.fabric,6.1,1.0,-5.08,.025);
  const vanityGlow=new THREE.PointLight(0xffd8a8,1.15,3.8,2);vanityGlow.position.set(4.65,2.15,-5.0);g.add(vanityGlow);
  // A fine bevel and concealed top-edge wash give the mirror a more convincing inset installation.
  const mirrorBevelMat=new THREE.MeshStandardMaterial({color:0xd2b98e,metalness:.68,roughness:.28});
  for(const [x,y,w,h] of [[4.65,3.045,3.48,.018],[4.65,1.315,3.48,.018],[2.91,2.18,.018,1.73],[6.39,2.18,.018,1.73]]){
    const bevel=new THREE.Mesh(new THREE.BoxGeometry(w,h,.012),mirrorBevelMat);bevel.position.set(x,y,-5.70);g.add(bevel);
  }
  const mirrorTopWash=new THREE.PointLight(0xffdfb5,.32,2.8,2);mirrorTopWash.position.set(4.65,3.0,-5.28);g.add(mirrorTopWash);
  // Concealed under-vanity wash creates a believable floating shadow and soft floor bounce.
  const toeGlow=new THREE.PointLight(0xffc987,.42,2.6,2);toeGlow.position.set(4.65,.22,-4.92);g.add(toeGlow);
  const vanityFloorWash=new THREE.Mesh(new THREE.BoxGeometry(3.55,.012,.035),new THREE.MeshBasicMaterial({color:0xffd7a8,toneMapped:false}));
  vanityFloorWash.position.set(4.65,.105,-5.08);g.add(vanityFloorWash);
  const toeReveal=new THREE.Mesh(new THREE.BoxGeometry(3.62,.018,.018),new THREE.MeshBasicMaterial({color:0xffd4a0,toneMapped:false}));
  toeReveal.position.set(4.65,.105,-5.0);g.add(toeReveal);
  // Small, irregular stone edge returns make the slab surround read as real thickness.
  for(const x of [2.48,6.82]){
    const returnEdge=new THREE.Mesh(new THREE.BoxGeometry(.045,2.46,.075),mats['travertino-navona']);
    returnEdge.position.set(x,2.18,-5.88);g.add(returnEdge);
  }
  // A concealed warm halo behind the mirror and a fine illuminated reveal around the onyx.
  const mirrorHalo=new THREE.MeshBasicMaterial({color:0xffd59a,toneMapped:false});
  for(const [x,y,w,h] of [[4.65,3.1,3.65,.025],[4.65,1.26,3.65,.025],[2.78,2.18,.025,1.84],[6.52,2.18,.025,1.84]]){
    const strip=new THREE.Mesh(new THREE.BoxGeometry(w,h,.018),mirrorHalo);strip.position.set(x,y,-5.825);g.add(strip);
  }
  for(const x of [-5.34,.94]){
    const reveal=new THREE.Mesh(new THREE.BoxGeometry(.026,2.92,.025),mirrorHalo);reveal.position.set(x,1.92,-5.82);g.add(reveal);
    const wash=new THREE.PointLight(0xffc982,.72,2.5,2);wash.position.set(x,2.05,-5.5);g.add(wash);
  }
  // Slim vertical stone ribs make the backlit honey-onyx wall feel architectural, not flat.
  for(let i=0;i<13;i++){
    const x=-5.05+i*.47;
    const rib=new THREE.Mesh(new THREE.BoxGeometry(.018,2.82,.035),new THREE.MeshStandardMaterial({color:0x8f7657,roughness:.5,metalness:.12}));
    rib.position.set(x,1.92,-5.78);g.add(rib);
  }

  // Wall-hung sculptural WC in its own quiet bay, with a concealed cistern and flush plate.
  const wcPorcelain=physicalSurfaceMaterial({color:0xeeeae2,roughness:.2,clearcoat:.78,clearcoatRoughness:.13});
  softBox(g,.72,.92,.22,mats['travertino-navona'],-5.15,2.12,-5.79,.055);
  softBox(g,.34,.48,.12,mats.dark,-5.15,2.18,-5.64,.035);
  softBox(g,.25,.39,.035,mats.brass,-5.15,2.18,-5.55,.025);
  const wcBody=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),wcPorcelain);wcBody.scale.set(.48,.22,.61);wcBody.position.set(-5.15,.48,-5.02);g.add(wcBody);
  const wcSeat=new THREE.Mesh(new THREE.TorusGeometry(.39,.035,12,48),wcPorcelain);wcSeat.scale.set(1,.72,1.28);wcSeat.rotation.x=Math.PI/2;wcSeat.position.set(-5.15,.65,-5.0);g.add(wcSeat);
  const wcBowl=new THREE.Mesh(new THREE.SphereGeometry(1,32,20),physicalSurfaceMaterial({color:0x8b9692,roughness:.14,metalness:.05}));wcBowl.scale.set(.31,.035,.42);wcBowl.position.set(-5.15,.665,-5.02);g.add(wcBowl);
  const wcFoot=new THREE.Mesh(new THREE.BoxGeometry(.32,.18,.34),wcPorcelain);wcFoot.position.set(-5.15,.2,-5.13);g.add(wcFoot);
  const wcShadow=floorShadow(g,-5.15,-4.98,1.15,.9,.28);
  // Freestanding sculptural bath: a discreet waste, overflow and soft inner waterline
  // give the basin believable functional details without adding visual clutter.
  const tubWasteRing=new THREE.Mesh(new THREE.TorusGeometry(.052,.008,8,40),mats.steel);
  tubWasteRing.rotation.x=Math.PI/2;tubWasteRing.position.set(2.2,.562,-.16);g.add(tubWasteRing);
  const tubWaste=new THREE.Mesh(new THREE.CircleGeometry(.044,32),mats.dark);
  tubWaste.rotation.x=-Math.PI/2;tubWaste.position.set(2.2,.563,-.16);g.add(tubWaste);
  const tubOverflow=new THREE.Mesh(new THREE.CircleGeometry(.032,24),mats.steel);
  tubOverflow.position.set(2.2,.59,-.515);g.add(tubOverflow);
  const tubOverflowInset=new THREE.Mesh(new THREE.CircleGeometry(.017,20),mats.dark);
  tubOverflowInset.position.set(2.2,.59,-.511);g.add(tubOverflowInset);
  // freestanding tub
  const tubProfile=[new THREE.Vector2(.42,.10),new THREE.Vector2(.62,.12),new THREE.Vector2(.78,.2),new THREE.Vector2(.9,.38),new THREE.Vector2(.94,.58),new THREE.Vector2(.91,.68),new THREE.Vector2(.84,.7),new THREE.Vector2(.79,.63),new THREE.Vector2(.75,.48),new THREE.Vector2(.64,.28),new THREE.Vector2(.46,.2)];
  const tubStone=mats['travertino-navona'].clone();tubStone.roughness=.48;tubStone.envMapIntensity=.72;
  const tubOuter=new THREE.Mesh(new THREE.LatheGeometry(tubProfile,128),tubStone);
  tubOuter.scale.z=.72;tubOuter.position.set(2.2,0,0);g.add(tubOuter);
  // A warm porcelain inner shell separates the bathing surface from the stone exterior.
  const tubLinerMat=physicalSurfaceMaterial({color:0xeee9df,roughness:.2,metalness:.015,clearcoat:.82,clearcoatRoughness:.12,side:THREE.DoubleSide});
  const tubLinerProfile=[new THREE.Vector2(.43,.215),new THREE.Vector2(.57,.255),new THREE.Vector2(.69,.36),new THREE.Vector2(.765,.51),new THREE.Vector2(.79,.615),new THREE.Vector2(.805,.638)];
  const tubLiner=new THREE.Mesh(new THREE.LatheGeometry(tubLinerProfile,128),tubLinerMat);
  tubLiner.scale.z=.72;tubLiner.position.set(2.2,0,0);g.add(tubLiner);
  const tubRim=new THREE.Mesh(new THREE.TorusGeometry(.875,.032,16,128),tubStone);tubRim.scale.z=.72;tubRim.rotation.x=Math.PI/2;tubRim.position.set(2.2,.66,0);g.add(tubRim);
  // A fine inner lip catches the warm light and makes the cast-stone edge read as solid.
  const innerLip=new THREE.Mesh(new THREE.TorusGeometry(.815,.012,10,128),new THREE.MeshStandardMaterial({color:0xe9ddc9,roughness:.42}));
  innerLip.scale.z=.72;innerLip.rotation.x=Math.PI/2;innerLip.position.set(2.2,.645,0);g.add(innerLip);
  const tubWaterMat=physicalSurfaceMaterial({color:0x91a9a7,roughness:.075,metalness:.035,transparent:true,opacity:.72,clearcoat:1,clearcoatRoughness:.045,ior:1.333,thickness:.12,envMapIntensity:1.15});
  const tubWater=new THREE.Mesh(new THREE.CircleGeometry(.72,128),tubWaterMat);
  tubWater.rotation.x=-Math.PI/2;tubWater.scale.y=.72;tubWater.position.set(2.2,.55,0);g.add(tubWater);
  // Sculptural floor-mounted tub filler with a curved reach, hand control and weighted base.
  const fillerBase=new THREE.Mesh(new THREE.CylinderGeometry(.13,.16,.055,32),mats.brass);fillerBase.position.set(3.28,.04,.28);g.add(fillerBase);
  const fillerStem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.045,.92,24),mats.brass);fillerStem.position.set(3.28,.5,.28);g.add(fillerStem);
  const fillerPath=new THREE.CatmullRomCurve3([
    new THREE.Vector3(3.28,.92,.28),new THREE.Vector3(3.16,.99,.28),
    new THREE.Vector3(2.99,.99,.28),new THREE.Vector3(2.91,.9,.28),
    new THREE.Vector3(2.91,.84,.28)
  ]);
  const fillerReach=new THREE.Mesh(new THREE.TubeGeometry(fillerPath,32,.027,12,false),mats.brass);g.add(fillerReach);
  const fillerNozzle=new THREE.Mesh(new THREE.CylinderGeometry(.034,.026,.055,20),mats.brass);fillerNozzle.position.set(2.91,.835,.28);g.add(fillerNozzle);
  const fillerHandle=new THREE.Mesh(new THREE.SphereGeometry(.065,20,14),mats.brass);fillerHandle.position.set(3.28,.79,.42);g.add(fillerHandle);
  // A restrained walnut bath caddy and carefully selected bath accessories complete the tub vignette.
  softBox(g,1.08,.055,.22,mats.walnut,2.2,.73,0,.025);
  const bathBottle=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,.19,20),mats.ceramic);bathBottle.position.set(2.48,.85,0);g.add(bathBottle);
  const bathCandle=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.09,20),mats.warmGlow);bathCandle.position.set(1.95,.81,0);g.add(bathCandle);
  const tubGlow=new THREE.PointLight(0xffd7a2,.65,3.2,2);tubGlow.position.set(2.2,1.25,-.05);g.add(tubGlow);
  const tubToeGlow=new THREE.PointLight(0xffc987,.18,2.4,2);tubToeGlow.position.set(2.2,.16,.02);g.add(tubToeGlow);
  const tubPlinth=new THREE.Mesh(new THREE.CylinderGeometry(1.02,1.02,.085,96),mats['travertino-navona']);
  tubPlinth.scale.z=.72;tubPlinth.position.set(2.2,.045,0);g.add(tubPlinth);
  floorShadow(g,2.2,0,2.15,1.55,.3);
  floorShadow(g,4.65,-5.12,3.85,.78,.22);
  const plinthReveal=new THREE.Mesh(new THREE.TorusGeometry(1.015,.009,8,96),mats.brass);
  plinthReveal.scale.z=.72;plinthReveal.rotation.x=Math.PI/2;plinthReveal.position.set(2.2,.084,0);g.add(plinthReveal);
  // A tailored floating shower perch: thick mitered stone seat, shadow-gap
  // underside and two recessed bronze supports keep the entry and floor clear.
  softBox(g,1.16,.19,.48,mats.dark,7.18,.325,4.02,.045);
  softStoneBox(g,1.22,.085,.55,'travertino-navona',7.18,.455,4.02,'spa',.035);
  const benchEdge=new THREE.Mesh(new THREE.BoxGeometry(1.12,.012,.018),mats.brass);
  benchEdge.position.set(7.18,.414,4.292);g.add(benchEdge);
  for(const x of [6.78,7.58]){
    const support=new THREE.Mesh(new THREE.BoxGeometry(.055,.22,.07),mats.brass);
    support.position.set(x,.205,4.0);g.add(support);
  }
  const benchGlow=new THREE.Mesh(new THREE.BoxGeometry(.82,.012,.025),new THREE.MeshBasicMaterial({color:0xffd6a0,toneMapped:false}));
  benchGlow.position.set(7.18,.095,4.245);g.add(benchGlow);
  const benchWash=new THREE.PointLight(0xffd2a0,.22,1.35,2);benchWash.position.set(7.18,.22,3.92);g.add(benchWash);
  // A quiet inset shower floor differentiates the wet zone from the main room.
  const showerFloor=new THREE.Mesh(new THREE.PlaneGeometry(1.42,2.12),mats['travertino-navona']);
  showerFloor.rotation.x=-Math.PI/2;showerFloor.position.set(7.18,.014,3.38);g.add(showerFloor);
  for(const z of [2.42,4.34]){
    const grout=new THREE.Mesh(new THREE.BoxGeometry(1.38,.003,.008),new THREE.MeshStandardMaterial({color:0x9b8c78,roughness:.95}));
    grout.position.set(7.18,.019,z);g.add(grout);
  }
  // Small-format honed stone mosaics add grip and scale to the wet-room floor.
  // The restrained staggered joints are deliberately low contrast.
  const mosaicJoint=new THREE.MeshStandardMaterial({color:0x9d907f,roughness:.96});
  for(let row=0;row<7;row++)for(let col=0;col<5;col++){
    const tile=new THREE.Mesh(new THREE.BoxGeometry(.258,.006,.278),mats['travertino-navona']);
    tile.position.set(6.67+col*.255+(row%2)*.012,.022,2.52+row*.275);g.add(tile);
    const joint=new THREE.Mesh(new THREE.BoxGeometry(.006,.002,.278),mosaicJoint);
    joint.position.set(6.80+col*.255+(row%2)*.012,.026,2.52+row*.275);g.add(joint);
  }
  // A soft recessed threshold light marks the change from dry stone to wet zone.
  const thresholdLight=new THREE.Mesh(new THREE.BoxGeometry(1.38,.012,.018),new THREE.MeshBasicMaterial({color:0xffd6a6,toneMapped:false}));
  thresholdLight.position.set(7.18,.052,2.22);g.add(thresholdLight);
  const thresholdWash=new THREE.PointLight(0xffd2a0,.16,1.2,2);thresholdWash.position.set(7.18,.18,2.35);g.add(thresholdWash);
  // A full-height bookmatched-look stone lining gives the shower a true slab finish.
  const showerSlab=stonePlane(g,2.55,2.92,'travertino-navona',7.965,1.62,3.28,'spa',Math.PI/2);
  showerSlab.material=showerSlab.material.clone();
  showerSlab.material.roughness=.34;
  showerSlab.material.bumpScale=.012;
  // Fine vertical bookmatch seam and slim edge profiles make the full-height
  // slab installation read as cut stone panels rather than a single flat texture.
  const slabJoint=new THREE.Mesh(new THREE.BoxGeometry(.012,2.88,.012),new THREE.MeshStandardMaterial({color:0x9c896f,roughness:.9}));
  slabJoint.position.set(7.944,1.62,3.28);g.add(slabJoint);
  for(const z of [1.98,4.58]){
    const reveal=new THREE.Mesh(new THREE.BoxGeometry(.025,2.96,.025),mats.brass);
    reveal.position.set(7.94,1.62,z);g.add(reveal);
  }
  // Walk-in shower details: slim brass hardware, rainfall head and a recessed stone niche.
  box(g,.04,2.6,2.4,mats.glass,W/2-1.6,1.3,3.4);
  box(g,1.6,2.6,.04,mats.glass,W/2-.8,1.3,2.2);
  box(g,.05,2.65,.05,mats.brass,W/2-1.6,1.3,2.2);
  // Oversized square rain head with a fine brushed-brass perimeter and a
  // satin-metal face. Its thin profile reads as a premium ceiling-style fitting.
  const showerHead=new THREE.Mesh(new THREE.BoxGeometry(.43,.035,.43),mats.brass);
  showerHead.position.set(7.34,2.62,3.3);g.add(showerHead);
  const rainFace=new THREE.Mesh(new THREE.BoxGeometry(.392,.012,.392),new THREE.MeshStandardMaterial({color:0xd8d5ce,roughness:.34,metalness:.62}));
  rainFace.position.set(7.34,2.598,3.3);g.add(rainFace);
  const showerArm=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.42,16),mats.brass);
  showerArm.rotation.z=Math.PI/2;showerArm.position.set(7.56,2.62,3.3);g.add(showerArm);
  // Individually recessed silicone outlets in a precise nine-by-nine pattern.
  for(let row=0;row<9;row++)for(let col=0;col<9;col++){
    const jet=new THREE.Mesh(new THREE.SphereGeometry(.0065,8,6),mats.dark);
    jet.position.set(7.34+(col-4)*.043,2.588,3.3+(row-4)*.043);g.add(jet);
  }
  // A braided flexible hose loops naturally from the thermostatic rail to the hand set.
  const hosePath=new THREE.CatmullRomCurve3([
    new THREE.Vector3(7.84,2.37,2.72),new THREE.Vector3(7.82,2.16,2.72),
    new THREE.Vector3(7.82,1.66,2.72),new THREE.Vector3(7.84,1.48,2.72),
    new THREE.Vector3(7.84,1.56,2.72)
  ]);
  const hose=new THREE.Mesh(new THREE.TubeGeometry(hosePath,36,.012,8,false),mats.steel);g.add(hose);
  const diverter=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.055,24),mats.brass);
  diverter.rotation.z=Math.PI/2;diverter.position.set(7.84,1.12,2.73);g.add(diverter);
  const diverterLever=new THREE.Mesh(new THREE.BoxGeometry(.16,.025,.025),mats.brass);
  diverterLever.position.set(7.84,1.2,2.73);g.add(diverterLever);
  // Properly recessed niche on the shower's right-hand slab: its width runs
  // along the wall, with a deep stone back, cut returns and a low brass sill.
  box(g,.075,.62,.9,mats.dark,7.89,1.72,1.9);
  box(g,.035,.54,.78,mats['travertino-navona'],7.845,1.72,1.9);
  box(g,.055,.035,.84,mats.brass,7.82,1.42,1.9);

  // Thermostatic mixer: clean round escutcheon, tactile temperature dial
  // and a short lever aligned with the handheld outlet.
  const mixerPlate=new THREE.Mesh(new THREE.CylinderGeometry(.115,.115,.035,40),mats.brass);
  mixerPlate.rotation.z=Math.PI/2;mixerPlate.position.set(7.84,1.12,2.52);g.add(mixerPlate);
  const mixerInset=new THREE.Mesh(new THREE.CylinderGeometry(.078,.078,.039,40),new THREE.MeshStandardMaterial({color:0x9d8053,roughness:.3,metalness:.82}));
  mixerInset.rotation.z=Math.PI/2;mixerInset.position.set(7.817,1.12,2.52);g.add(mixerInset);
  const controlStem=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.24,16),mats.brass);controlStem.position.set(7.84,1.3,2.52);g.add(controlStem);
  const tempMark=new THREE.Mesh(new THREE.BoxGeometry(.008,.075,.012),mats.warmGlow);
  tempMark.position.set(7.81,1.12,2.52);g.add(tempMark);

  // Full-height thermostatic shower column, properly anchored to the stone wall.
  // The slim backplate, concealed riser and machined collars create a coherent
  // fixture family instead of separate floating hardware pieces.
  const columnPlate=new THREE.Mesh(new THREE.BoxGeometry(.035,1.82,.16),new THREE.MeshStandardMaterial({color:0x8f7657,roughness:.34,metalness:.72}));
  columnPlate.position.set(7.91,1.62,2.72);g.add(columnPlate);
  const riser=new THREE.Mesh(new THREE.CylinderGeometry(.019,.019,1.62,20),mats.brass);
  riser.position.set(7.86,1.88,2.72);g.add(riser);
  for(const y of [.82,2.68]){
    const collar=new THREE.Mesh(new THREE.CylinderGeometry(.042,.042,.045,24),mats.brass);
    collar.rotation.z=Math.PI/2;collar.position.set(7.84,y,2.72);g.add(collar);
  }
  // Three compact body jets are aligned vertically on the same shower column.
  for(const y of [.82,1.27,1.72]){
    const jetBase=new THREE.Mesh(new THREE.CylinderGeometry(.073,.073,.045,32),mats.brass);
    jetBase.rotation.z=Math.PI/2;jetBase.position.set(7.82,y,2.72);g.add(jetBase);
    const jetFace=new THREE.Mesh(new THREE.CircleGeometry(.054,32),new THREE.MeshStandardMaterial({color:0xd8d5ce,roughness:.28,metalness:.5}));
    jetFace.rotation.y=Math.PI/2;jetFace.position.set(7.792,y,2.72);g.add(jetFace);
    for(let k=0;k<8;k++){
      const dot=new THREE.Mesh(new THREE.SphereGeometry(.0045,6,5),mats.dark);
      const angle=k*Math.PI/4;
      dot.position.set(7.786,y+Math.sin(angle)*.033,2.72+Math.cos(angle)*.033);g.add(dot);
    }
  }
  // Handset holder and a discreet lower hose guide complete the adjustable rail.
  const handRail=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,1.05,14),mats.brass);handRail.position.set(7.84,1.92,2.72);g.add(handRail);
  const handsetCradle=new THREE.Mesh(new THREE.TorusGeometry(.052,.012,8,24),mats.brass);
  handsetCradle.position.set(7.78,2.32,2.72);handsetCradle.rotation.y=Math.PI/2;g.add(handsetCradle);
  const hoseGuide=new THREE.Mesh(new THREE.TorusGeometry(.032,.009,8,20),mats.brass);
  hoseGuide.position.set(7.78,.96,2.72);hoseGuide.rotation.y=Math.PI/2;g.add(hoseGuide);
  const handShower=new THREE.Mesh(new THREE.CylinderGeometry(.065,.045,.22,20),mats.steel);handShower.position.set(7.84,2.42,2.72);handShower.rotation.z=-.18;g.add(handShower);
  // Two machined wall standoffs make the thermostatic column feel fixed to the slab.
  for(const y of [.94,2.42]){
    const boss=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.075,24),mats.brass);
    boss.rotation.z=Math.PI/2;boss.position.set(7.925,y,2.72);g.add(boss);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.012,20),mats.steel);
    cap.rotation.z=Math.PI/2;cap.position.set(7.969,y,2.72);g.add(cap);
  }
  // A discreet temperature scale and knurled selector add a manufactured finish.
  for(let i=0;i<7;i++){
    const tick=new THREE.Mesh(new THREE.BoxGeometry(.006,.018,.004),mats.warmGlow);
    tick.position.set(7.805,1.12,2.52-.052+i*.017);g.add(tick);
  }
  const selectorGrip=new THREE.Mesh(new THREE.TorusGeometry(.052,.008,8,32),mats.brass);
  selectorGrip.rotation.y=Math.PI/2;selectorGrip.position.set(7.79,1.12,2.52);g.add(selectorGrip);
  // Slim glass-edge seals and a low-profile stabilizer keep the enclosure grounded.
  const glassSeal=new THREE.Mesh(new THREE.BoxGeometry(.012,2.38,.018),new THREE.MeshStandardMaterial({color:0x87918e,roughness:.42,metalness:.24}));
  glassSeal.position.set(6.17,1.28,3.36);g.add(glassSeal);
  const stabilizer=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.46,12),mats.brass);
  stabilizer.rotation.z=Math.PI/2;stabilizer.position.set(6.55,2.53,2.42);g.add(stabilizer);
  const glassTop=new THREE.Mesh(new THREE.BoxGeometry(.035,.035,2.35),mats.brass);glassTop.position.set(6.4,2.62,3.4);g.add(glassTop);
  // A recessed shadow gap beneath the floating vanity keeps the cabinetry visually grounded.
  box(g,3.72,.035,.34,mats.dark,4.65,.075,-5.04);
  // Keep the vanity towel rail and folded linen as the single intentional towel detail.
  box(g,1.05,.86,.07,mats.dark,1.05,2.15,-5.58);
  box(g,.94,.74,.035,mats['travertino-navona'],1.05,2.15,-5.53);
  box(g,.88,.025,.05,mats.brass,1.05,1.82,-5.48);
  const nicheLight=new THREE.PointLight(0xffd5a0,.9,2.4,2);nicheLight.position.set(1.05,2.48,-5.18);g.add(nicheLight);
  // Bath-side stool, folded linen and a quiet plant add residential scale to the bathroom.
  softBox(g,.72,.34,.52,mats.walnut,.15,.28,1.15,.09);softBox(g,.64,.055,.46,mats.fabric,.15,.48,1.15,.055);
  for(const x of [-.1,.4]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.025,.035,.28,14),mats.brass);leg.position.set(x,.14,1.15);g.add(leg);}
  // The bathroom uses the master Kentia model and hand-finished stone planter.
  addKentiaPlanter(g,-5.9,2.35,1,.39,.205,.165,0xd8cbbb);
  // Small machined glass clamps and a full-height pull make the frameless enclosure feel installed.
  for(const [x,y,z] of [[6.16,.42,2.24],[6.16,2.12,2.24],[6.18,1.25,3.35]]){
    const clamp=new THREE.Mesh(new THREE.BoxGeometry(.065,.09,.055),mats.brass);
    clamp.position.set(x,y,z);g.add(clamp);
    const screw=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,.012,12),mats.steel);
    screw.rotation.x=Math.PI/2;screw.position.set(x,y,z+.031);g.add(screw);
  }
  // Frameless shower door hardware: discreet hinges, a long pull and a true glass edge.
  const showerDoor=new THREE.Mesh(new THREE.BoxGeometry(.018,2.48,1.08),physicalSurfaceMaterial({color:0xdce8e6,transparent:true,opacity:.13,roughness:.08,metalness:0,transmission:.72,thickness:.018}));
  showerDoor.position.set(6.18,1.28,2.82);g.add(showerDoor);
  for(const y of [.48,2.15]){
    const hinge=new THREE.Mesh(new THREE.BoxGeometry(.055,.19,.09),mats.brass);hinge.position.set(6.16,y,2.24);g.add(hinge);
  }
  const pullBar=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.58,16),mats.brass);pullBar.position.set(5.92,1.42,2.25);g.add(pullBar);
  for(const y of [1.17,1.67]){const pullMount=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,.07,16),mats.brass);pullMount.rotation.x=Math.PI/2;pullMount.position.set(5.92,y,2.25);g.add(pullMount);}
  // Recessed niche: shelves, jambs and product bottles now follow the wall plane.
  const nicheShelfMat=new THREE.MeshStandardMaterial({color:0xc7b49a,roughness:.32,metalness:.08});
  for(const y of [1.53,1.91]){
    const shelf=new THREE.Mesh(new THREE.BoxGeometry(.13,.035,.62),nicheShelfMat);shelf.position.set(7.82,y,1.9);g.add(shelf);
  }
  const nicheWash=new THREE.PointLight(0xffd39b,.38,1.1,2);nicheWash.position.set(7.72,2.02,1.9);g.add(nicheWash);
  const nicheGlow=new THREE.Mesh(new THREE.BoxGeometry(.018,.012,.48),new THREE.MeshBasicMaterial({color:0xffd5a0,toneMapped:false}));
  nicheGlow.position.set(7.77,2.115,1.9);g.add(nicheGlow);
  for(const z of [1.57,2.23]){
    const jamb=new THREE.Mesh(new THREE.BoxGeometry(.055,.66,.035),mats['travertino-navona']);
    jamb.position.set(7.82,1.82,z);g.add(jamb);
  }
  const nicheSill=new THREE.Mesh(new THREE.BoxGeometry(.16,.035,.68),mats.brass);
  nicheSill.position.set(7.82,1.48,1.9);g.add(nicheSill);
  const bottleMats=[new THREE.MeshStandardMaterial({color:0x8b6040,roughness:.28}),new THREE.MeshStandardMaterial({color:0xd8c9ae,roughness:.32}),new THREE.MeshStandardMaterial({color:0x56675e,roughness:.3})];
  for(const [z,y,mi,h] of [[1.69,1.72,0,.19],[1.9,1.72,1,.23],[2.1,2.1,2,.2]]){
    const bottle=new THREE.Mesh(new THREE.CylinderGeometry(.045,.052,h,20),bottleMats[mi]);bottle.position.set(7.76,y,z);g.add(bottle);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.035,12),mats.brass);cap.position.set(7.76,y+h/2+.018,z);g.add(cap);
  }
  // A neatly folded hotel towel on a heated rail and a small robe hook by the shower.
  const heatedRail=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.76,14),mats.brass);heatedRail.rotation.x=Math.PI/2;heatedRail.position.set(7.72,1.12,-.15);g.add(heatedRail);
  const hotelTowel=softBox(g,.23,.075,.46,mats.fabric,7.61,1.03,-.15,.025);
  const robeHook=new THREE.Mesh(new THREE.TorusGeometry(.07,.018,10,24,Math.PI*1.35),mats.brass);robeHook.position.set(7.72,1.85,-.72);g.add(robeHook);
  // Soft water rings catch the light without animated or costly particle effects.
  for(const radius of [.22,.38]){
    const ring=new THREE.Mesh(new THREE.TorusGeometry(radius,.006,6,64),physicalSurfaceMaterial({color:0xc5d8d4,roughness:.12,metalness:.12,transparent:true,opacity:.36,clearcoat:1}));
    ring.rotation.x=Math.PI/2;ring.scale.y=.72;ring.position.set(2.2,.557,0);g.add(ring);
  }
  // A second, fine shadow reveal at the wet-zone edge suggests a precise stone-to-stone joint.
  const showerPerimeterReveal=new THREE.Mesh(new THREE.BoxGeometry(2.25,.006,.012),mats.brass);
  showerPerimeterReveal.position.set(6.55,.014,4.54);g.add(showerPerimeterReveal);
  // Linear drain with a brushed-metal grate and fine slots, set flush to the shower floor.
  const showerDrain=new THREE.Mesh(new THREE.BoxGeometry(.13,.014,1.15),mats.steel);showerDrain.position.set(6.65,.018,3.35);g.add(showerDrain);
  for(let i=0;i<13;i++){
    const slot=new THREE.Mesh(new THREE.BoxGeometry(.018,.003,.055),mats.dark);
    slot.position.set(6.65,.026,2.83+i*.087);g.add(slot);
  }
  // A narrow threshold in matching stone keeps the wet zone visibly separated.
  softStoneBox(g,1.55,.045,.11,'travertino-navona',6.35,.035,2.18,'spa',.018);
  const bathMat=new THREE.Mesh(new THREE.PlaneGeometry(2.15,1.05),mats.rug);bathMat.rotation.x=-Math.PI/2;bathMat.position.set(4.65,.025,-3.55);g.add(bathMat);
  softStoneBox(g,1.25,.16,.42,'travertino-navona',6.6,.48,2.8,'spa',.045);
  // Large-format stone floor with restrained warm-grey grout; brass is kept
  // to the architectural perimeter instead of turning the whole floor into a grid.
  const floorJoint=new THREE.MeshStandardMaterial({color:0x8d8170,roughness:.94});
  for(let x=-6;x<=6;x+=3)box(g,.009,.003,11.5,floorJoint,x,.008,0);
  for(let z=-4.5;z<=4.5;z+=3)box(g,15.5,.003,.009,floorJoint,0,.008,z);
  for(const [w,d,x,z] of [[15.2,.018,0,-5.72],[15.2,.018,0,5.72],[.018,11.4,-7.62,0],[.018,11.4,7.62,0]]){
    box(g,w,.008,d,mats.brass,x,.012,z);
  }
  // A recessed perimeter cove adds a second, indirect lighting layer above the stone.
  const coveMat=new THREE.MeshBasicMaterial({color:0xffd5a0,toneMapped:false});
  for(const [w,d,x,z] of [[15.1,.025,0,-5.55],[15.1,.025,0,5.55],[.025,10.9,-7.45,0],[.025,10.9,7.45,0]]){
    const strip=new THREE.Mesh(new THREE.BoxGeometry(w,.012,d),coveMat);
    strip.position.set(x,H-.2,z);g.add(strip);
  }
  const coveGlow=new THREE.PointLight(0xffd2a0,.52,7,2);coveGlow.position.set(0,H-.42,-4.1);g.add(coveGlow);
  // Architectural walnut ceiling battens with warm concealed light.
  for(let x=-6;x<=6;x+=.62)box(g,.035,.045,10.8,mats.walnut,x,H-.12,0);
  // candles
  for (const [x, z] of [[.8, .9], [1.1, 1.0], [3.5, -.6]]){ const c = new THREE.Mesh(new THREE.CylinderGeometry(.04, .04, .1, 12), mats.warmGlow); c.position.set(x, .05, z); g.add(c); }
  const d = door(g, 'left', 3.5, 'Kitchen Countertops', 'kitchen');
  registerRoom('spa', g, {
    stands: [[3.15, 4.35], [-3.8, .2], [5.35, 3.15]],
    doors: [d],
    products: [ { id:'onice-miele', pos:[-2.2, 1.9, -D/2 + .4] }, { id:'nero-marquina', pos:[4.7, 1.12, -D/2 + .6] }, { id:'verde-alpi', pos:[4.7, 2.3, -D/2 + .4] }, { id:'travertino-navona', pos:[-1.2, .2, 1.6] } ],
    lights: [[-3,3.4,-1],[3,3.4,-1],[0,3.4,3],[-1,.9,-4.5]],
  });
}


/* ---------- navigation ---------- */
const lightPool = [];
function setRoomLights(key){
  const r = rooms[key];
  lightPool.forEach((l, i) => { const p = r.lights[i % r.lights.length]; l.position.set(p[0] + OFFSET[key], Math.min(p[1], 2.9), p[2]); });
}
function setStoneFinish(finish){
  stoneFinish=finish==='honed'?'honed':'polished';
  const liveMaterials=new Set([...Object.keys(STONES).map(id=>mats[id]),...showroomSurfaces.map(mesh=>mesh.material)]);
  for(const material of liveMaterials){
    const spec=STONES[material?.userData?.stoneId];if(!spec)continue;
    const honed=stoneFinish==='honed';
    material.roughness=honed?Math.max(.52,spec.rough):spec.rough;
    material.envMapIntensity=honed?.72:(spec.rough<.3?1.35:.78);

  }
  document.querySelectorAll('#sr-wrap [data-finish]').forEach(b=>{const active=b.dataset.finish===stoneFinish;b.classList.toggle('on',active);b.setAttribute('aria-pressed',String(active));});
}
function setLightingMode(mode){
  lightingMode=mode==='evening'?'evening':'day';
  const evening=lightingMode==='evening';
  if(keyLightRef)keyLightRef.intensity=evening?.62:1.65;
  if(hemiLightRef)hemiLightRef.intensity=evening?.34:.58;
  if(fillLightRef)fillLightRef.intensity=evening?.1:.22;
  if(renderer)renderer.toneMappingExposure=evening?.82:.9;
  if(scene)scene.background.setHex(evening?0x100e0c:0x171512);
  lightPool.forEach(l=>l.intensity=evening?5.1:3.8);
  document.querySelectorAll('[data-light]').forEach(b=>b.classList.toggle('on',b.dataset.light===lightingMode));
  document.querySelectorAll('[data-light]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.light===lightingMode)));
}
const ROOM_ORDER=['gallery','kitchen','spa','living'];
const roomBuilders={gallery:buildGallery,kitchen:buildKitchen,spa:buildSpa,living:buildLiving};
// Rooms are created only when selected. Prebuilding hidden interiors competes
// with the active WebGL scene for CPU/GPU memory and caused Safari stalls.
function mobileRoomCamera(key, index=standIdx){
  if(!matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches)return;
  const s=rooms[key]?.stands[index]||rooms[key]?.stands[0];
  if(!s)return;
  const aspect=innerWidth/Math.max(1,innerHeight);
  // The narrower the portrait viewport, the farther back the camera sits.
  // This is isolated to phones/tablets; desktop framing remains byte-for-byte equivalent.
  const portrait=Math.max(0,Math.min(1,(.9-aspect)/.48));
  const living=key==='living';
  const pullback=(living?1.85:.5)+portrait*(living?1.55:1.5);
  camera.position.set(s[0]+OFFSET[key],living?1.62:EYE,s[1]+pullback);
  camera.fov=(living?78:72)+portrait*(living?5:8);
  camera.updateProjectionMatrix();
}
function showRoom(key, silent){
  Object.entries(rooms).forEach(([k, r]) => r.group.visible = k === key);
  current = key; standIdx = 0; setRoomLights(key);
  if(livingFallbackGroup)livingFallbackGroup.visible=key==='living'&&!livingAssetsLoaded.chairs;
  if(livingSofaFallbackGroup)livingSofaFallbackGroup.visible=key==='living'&&!livingAssetsLoaded.sofa;

  const s = rooms[key].stands[0], mobile=matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches;
  const eye = key === 'living' ? 1.62 : EYE;
  if(mobile)mobileRoomCamera(key,0);
  else{
    camera.position.set(s[0] + OFFSET[key], eye, s[1]);
    camera.fov = key === 'living' ? 72 : fov;
    camera.updateProjectionMatrix();
  }
  targetYaw = yaw = key === 'living' ? .12 : key === 'spa' ? -.72 : key === 'kitchen' ? .65 : 0; targetPitch = pitch = key === 'living' ? (mobile ? -.24 : -.12) : (mobile ? -.20 : -.03);
  const def = catalog.rooms.find(r => r.id === key) || EXTRA_ROOMS.find(r => r.id === key), idx = ROOM_ORDER.indexOf(key) + 1;
  $('roomName').textContent = def.name; $('roomBlurb').textContent = def.blurb; $('roomIdx').textContent = `Room ${idx} of ${ROOM_ORDER.length}`;
  document.querySelectorAll('#sr-rooms button').forEach(b => b.classList.toggle('on', b.dataset.room === key));
  rooms[key].rings.forEach((r, i) => r.visible = i !== standIdx);
  if (!silent) track('room', key);
}
function changeRoom(key){
  if (moving || key === current || (!rooms[key] && !roomBuilders[key])) return;
  moving = true; closePanel();
  $('fade').classList.add('on');
  const needsBuild=!rooms[key];
  if(needsBuild){
    $('loading').querySelector('p').textContent='Preparing '+(EXTRA_ROOMS.find(r=>r.id===key)?.name||catalog.rooms.find(r=>r.id===key)?.name||'the room');
    $('loading').querySelector('small').textContent='Arranging the room and stone displays…';
    $('loading').classList.add('show');
  }
  // Let the fade and preparation message paint before creating a room's geometry.
  requestAnimationFrame(()=>requestAnimationFrame(async()=>{
    try{
      const buildStarted=performance.now();
      if(needsBuild)roomBuilders[key]?.();
      if(needsBuild&&window.__UMG_QA)console.info('UMG_ROOM_BUILD_MS',key,Math.round(performance.now()-buildStarted));
      showRoom(key);
      // Pause drawing while a first-visit room and its optional desktop furniture are prepared.
      // The loading veil remains visible, so no partially built scene is exposed.
      running=false;
      if(key==='living')await loadLivingAssets();
      const compileStarted=performance.now();
      await prepareVisibleScene();
      if(window.__UMG_QA)console.info('UMG_SHADER_PREPARE_MS',key,Math.round(performance.now()-compileStarted));
      if(!$('wrap').classList.contains('open')){moving=false;return;}
      releaseFadeAfterRender=true;
      hideLoadingAfterRender=needsBuild;
      clock.getDelta();running=true;requestAnimationFrame(frame);
    }catch(error){
      console.error('Room could not be prepared:',key,error);
      $('roomBlurb').textContent='This room could not be prepared. Please try again.';
      $('loading').classList.remove('show');releaseFadeAfterRender=false;$('fade').classList.remove('on');moving=false;
      running=true;clock.getDelta();requestAnimationFrame(frame);
    }
  }));
}
function moveTo(index){
  if (moving || index === standIdx) return;
  const r = rooms[current], s = r.stands[index], off = OFFSET[current];
  const from = camera.position.clone(), mobile=matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches;
  const aspect=innerWidth/Math.max(1,innerHeight),portrait=Math.max(0,Math.min(1,(.9-aspect)/.48));
  const to = new THREE.Vector3(s[0] + off, EYE, s[1] + (mobile ? .5+portrait*1.5 : 0));
  const dir = to.clone().sub(from), dist = dir.length(), heading = Math.atan2(-dir.x, -dir.z);
  moving = true; closePanel();
  const dur = Math.min(1.6, .7 + dist * .12), t0 = performance.now(), y0 = targetYaw;
  let dy = heading - y0; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
  (function step(now){
    const t = Math.min(1, (now - t0) / (dur * 1000)), e = ease(t);
    camera.position.lerpVectors(from, to, e);
    if (t < .6) targetYaw = y0 + dy * ease(t / .6) * .35;
    if (t < 1) requestAnimationFrame(step); else { standIdx = index; rooms[current].rings.forEach((rg, i) => rg.visible = i !== standIdx); moving = false; }
  })(t0);
}

/* ---------- panel ---------- */
let activeStone = null;
function openPanel(id){
  const p = catalog.stones.find(x => x.id === id); if (!p) return;
  document.querySelectorAll('#sr-wrap [data-finish]').forEach(b=>b.classList.toggle('on',b.dataset.finish===stoneFinish));
  activeStone = p; track('stone', id);
  $('pType').textContent = p.type; $('pName').textContent = p.name; $('pBlurb').textContent = p.blurb;
  $('pUse').textContent = p.use; $('pCare').textContent = p.care;
  const g = $('swatch').getContext('2d'), cv = stoneCanvases[id]; g.drawImage(cv, 0, 0, cv.width, cv.width * 420/640, 0, 0, 640, 420);
  $('panel').classList.add('open');
}
function closePanel(){ $('panel').classList.remove('open'); }
function applyStoneToRoom(id,target){
  const material=mats[id]; if(!material)return;
  showroomSurfaces.filter(mesh=>mesh.userData.stoneTarget===target).forEach(mesh=>{
    if(mesh.userData.stoneMirror){const mirrored=material.clone();if(mirrored.map){mirrored.map=mirrored.map.clone();mirrored.map.repeat.x=-1;mirrored.map.offset.x=1;mirrored.map.needsUpdate=true;}mesh.material=mirrored;}
    else mesh.material=material;
  });
  const room=target==='spa'?'spa':target==='living'?'living':'kitchen';
  closePanel();
  if(current===room){ track('stone_preview',id+'-'+target); return; }
  changeRoom(room); track('stone_preview',id+'-'+target);
}

/* ---------- input ---------- */
let dragging = false, lastX = 0, lastY = 0, moved = 0;
const activePointers = new Map();
let pinchStartDistance = 0, pinchStartFov = 0;
const pointerDistance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
function pick(e){
  const r = canvas.getBoundingClientRect(); pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  raycaster.setFromCamera(pointer, camera);
  const live = clickables.filter(o => { let p = o; while (p){ if (p.visible === false) return false; p = p.parent; } return true; });
  const hits = raycaster.intersectObjects(live, false); return hits.length ? hits[0] : null;
}
function setFov(v){ fov = Math.max(36, Math.min(88, v)); camera.fov = fov; camera.updateProjectionMatrix(); }
canvas.addEventListener('pointerdown', e => {
  if (!running) return;
  activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(activePointers.size===2){
    const pts=[...activePointers.values()];pinchStartDistance=pointerDistance(pts[0],pts[1]);pinchStartFov=camera.fov;
    dragging=false;moved=10;canvas.classList.remove('drag');
  }else if(activePointers.size===1){
    dragging=true;moved=0;lastX=e.clientX;lastY=e.clientY;canvas.classList.add('drag');
  }
  try{canvas.setPointerCapture(e.pointerId)}catch{}
});
canvas.addEventListener('pointermove', e => {
  if(activePointers.has(e.pointerId))activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(activePointers.size>=2){
    const pts=[...activePointers.values()],distance=pointerDistance(pts[0],pts[1]);
    if(pinchStartDistance>0)setFov(pinchStartFov+(pinchStartDistance-distance)*.075);
    moved=10;return;
  }
  if (dragging){
    const dx = e.clientX - lastX, dy = e.clientY - lastY; lastX = e.clientX; lastY = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    const k = (fov / 68) * (e.pointerType === 'touch' ? .005 : .0042); targetYaw += dx * k; targetPitch = Math.max(-.9, Math.min(.9, targetPitch + dy * k));
  } else if (running && e.pointerType === 'mouse') canvas.classList.toggle('point', !!pick(e));
});
function endPointer(e){
  const wasSingle=activePointers.size===1;activePointers.delete(e.pointerId);
  if(activePointers.size<2)pinchStartDistance=0;
  if(!wasSingle||!dragging){if(activePointers.size===0){dragging=false;canvas.classList.remove('drag')}return;}
  dragging=false;canvas.classList.remove('drag');
  if (moved < 6 && running && !moving){
    const hit = pick(e); if (!hit) return; const u = hit.object.userData;
    if (u.kind === 'stand') moveTo(u.index); else if (u.kind === 'door') changeRoom(u.to); else if (u.kind === 'product') openPanel(u.id);
  }
}
canvas.addEventListener('pointerup',endPointer);
canvas.addEventListener('pointercancel',e=>{activePointers.delete(e.pointerId);dragging=false;canvas.classList.remove('drag');pinchStartDistance=0;});
canvas.addEventListener('wheel', e => { if (!running) return; e.preventDefault(); setFov(fov + e.deltaY * .04); }, { passive:false });
addEventListener('keydown', e => {
  if (!running) return;
  if (e.key === 'Escape'){ if ($('panel').classList.contains('open')) closePanel(); else closeShowroom(); return; }
  const s = .12; if (e.key === 'ArrowLeft') targetYaw += s; else if (e.key === 'ArrowRight') targetYaw -= s; else if (e.key === 'ArrowUp') targetPitch = Math.min(1.1, targetPitch + s); else if (e.key === 'ArrowDown') targetPitch = Math.max(-1.1, targetPitch - s);
});

/* ---------- loop & lifecycle ---------- */
const clock = new THREE.Clock();
function prepareVisibleScene(){
  // Do not precompile shaders before the first frame. Some graphics drivers
  // block synchronously inside compileAsync(), before a Promise timeout can
  // even be registered. Let the first visible render compile only what it needs.
  return Promise.resolve();
}
let showroomFrameInterval=LOW_POWER_RENDER?1000/30:1000/60;
let lastShowroomFrameAt=0;
function frame(now=performance.now()){
  if (!running) return;
  // Cap rendering to 30fps on phones / constrained devices. The animation
  // remains continuous while avoiding redundant full-scene GPU work at 60fps.
  if(lastShowroomFrameAt&&now-lastShowroomFrameAt<showroomFrameInterval){requestAnimationFrame(frame);return;}
  lastShowroomFrameAt=now;
  const dt = Math.min(.05, clock.getDelta()), t = clock.elapsedTime;
  yaw += (targetYaw - yaw) * Math.min(1, dt * 9); pitch += (targetPitch - pitch) * Math.min(1, dt * 9);
  camera.rotation.set(pitch, yaw, 0, 'YXZ');
  const r = rooms[current], pulse = 1 + Math.sin(t * 2.6) * .09;
  r.sprites.forEach(s => { if (s.userData.kind === 'product'){ const b = s.userData.base * pulse; s.scale.set(b, b, 1); } });
  animatedFlames.forEach(f=>{if(!f.parent?.visible)return;const p=t*8+f.userData.phase;f.scale.set(f.userData.baseX*(.91+Math.sin(p)*.12),f.userData.baseY*(.9+Math.sin(p*1.17)*.16),1);f.rotation.z=Math.sin(p*.7)*.09;});
  animatedFireLights.forEach((l,i)=>{if(l.parent?.visible)l.intensity=2.25+Math.sin(t*7+i)*.55+Math.sin(t*11+i*.7)*.18;});
  r.rings.forEach(ring => { const s = 1 + Math.sin(t * 2.2 + ring.userData.standIndex) * .07; ring.scale.set(s, s, 1); });
  const renderStarted=performance.now();
  renderer.render(scene, camera);
  if(window.__UMG_QA&&!qaRenderedRooms.has(current)){qaRenderedRooms.add(current);console.info('UMG_RENDER_STATS',JSON.stringify({room:current,renderMs:Math.round(performance.now()-renderStarted),drawCalls:renderer.info.render.calls,programs:renderer.info.programs?.length||0}));}
  if(!firstFrameLogged){firstFrameLogged=true;$('loading').classList.remove('show');}
  if(releaseFadeAfterRender){releaseFadeAfterRender=false;$('fade').classList.remove('on');moving=false;}
  if(hideLoadingAfterRender){hideLoadingAfterRender=false;$('loading').classList.remove('show');}
  requestAnimationFrame(frame);
}
function resize(){
  if (!renderer) return;
  const mobile=matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches;
  // Keep the 3D scene crisp on capable devices, but cap render resolution on
  // constrained GPUs to reduce fragment work during navigation and interaction.
  const renderCap=SOFTWARE_RENDERER?.42:LOW_POWER_RENDER?(mobile ? .9 : .78):(mobile ? .9 : 1);
  const dpr=Math.min(window.devicePixelRatio||1,renderCap);
  if(Math.abs(renderer.getPixelRatio()-dpr)>.01)renderer.setPixelRatio(dpr);
  renderer.setSize(innerWidth,innerHeight,false);
  camera.aspect=innerWidth/innerHeight;
  if(current&&mobile)mobileRoomCamera(current);
  else if(current){camera.fov=current==='living'?72:fov;camera.updateProjectionMatrix();}
  else camera.updateProjectionMatrix();
}
addEventListener('resize',resize);
addEventListener('orientationchange',()=>setTimeout(resize,180));
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){running=false;return;}
  if($('wrap').classList.contains('open')&&started&&!running){resize();clock.getDelta();running=true;requestAnimationFrame(frame);}
});

function boot(){
  const bootStarted=performance.now();
  const mobile = matchMedia('(max-width: 760px), (max-height: 520px) and (pointer: coarse)').matches;
  // Safari and some integrated-GPU drivers are sensitive to context attributes.
  // Create WebGL2 explicitly with conservative attributes, trying a small set of
  // compatible power preferences before declaring 3D unavailable. Supplying the
  // successfully-created context to Three.js prevents a second context request.
  const contextOptions=[
    {alpha:false,antialias:false,depth:true,stencil:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'default',failIfMajorPerformanceCaveat:false},
    {alpha:false,antialias:false,depth:true,stencil:false,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'high-performance',failIfMajorPerformanceCaveat:false},
    {alpha:false,antialias:false,depth:true,stencil:false,powerPreference:'low-power',failIfMajorPerformanceCaveat:false},
    {alpha:false,antialias:false,depth:true,stencil:false}
  ];
  let gl=null,contextError=null;
  for(const attributes of contextOptions){
    try{gl=canvas.getContext('webgl2',attributes);if(gl)break;}
    catch(error){contextError=error;}
  }
  if(!gl){
    console.warn('Showroom could not obtain a WebGL2 context; using the accessible Surface Studio fallback.',contextError||'WebGL2 unavailable');
    $('nogl').classList.add('show'); return false;
  }
  try { renderer = new THREE.WebGLRenderer({ canvas, context:gl, antialias:false, alpha:false, powerPreference:'default', stencil:false, failIfMajorPerformanceCaveat:false }); }
  catch (error) {
    console.error('Showroom renderer initialization failed after WebGL2 context creation.',error);
    $('nogl').classList.add('show'); return false;
  }
  // Detect software WebGL renderers (common on remote desktops and machines
  // without hardware acceleration) and switch to a deliberately lean profile.
  // This prevents an expensive desktop-quality scene from appearing frozen.
  // Reuse the WebGL2 context created above; requesting another context here
  // would be redundant and could hide browser-specific context failures.
  const debugInfo=gl?.getExtension('WEBGL_debug_renderer_info');
  const gpuName=debugInfo?gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL):'';
  const rendererName=gl?.getParameter(gl.RENDERER)||'';
  const detectedGpu=gpuName||rendererName;
  const softwareRenderer=/swiftshader|llvmpipe|software rasterizer/i.test(detectedGpu)||/HeadlessChrome/i.test(navigator.userAgent);
  if(softwareRenderer){SOFTWARE_RENDERER=true;LOW_POWER_RENDER=true;showroomFrameInterval=1000/30;if(window.__UMG_QA)console.info('UMG_SOFTWARE_RENDERER_FALLBACK',detectedGpu||'headless software renderer');}
  if(window.__UMG_QA)console.info('UMG_GPU_RENDERER',detectedGpu||'renderer details unavailable');
  if(window.__UMG_QA)console.info('UMG_BOOT_STEP','renderer',Math.round(performance.now()-bootStarted));
  // A controlled render scale keeps Safari, integrated GPUs and software WebGL responsive.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1, SOFTWARE_RENDERER ? .42 : LOW_POWER_RENDER ? (mobile ? .9 : .68) : (mobile ? .9 : 1)));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
  // Keep soft real shadows on desktop for depth; mobile uses the lighter no-shadow path.
  // Static contact-shadow decals are used instead of expensive real-time shadow maps.
  renderer.shadowMap.enabled=false;
  scene = new THREE.Scene(); scene.background = new THREE.Color(0x171512);
  if(!LOW_POWER_RENDER){
    // Do not make the visitor wait for an environment-map bake before the first
    // showroom frame. Start with the direct architectural lights, then enrich
    // reflections during idle time once the room is already visible.
    const enrichEnvironment=()=>{
      if(!renderer||!scene||!$('wrap').classList.contains('open')||scene.environment)return;
      try{
        const pmrem=new THREE.PMREMGenerator(renderer);const studio=new RoomEnvironment();
        const environment=pmrem.fromScene(studio,.04).texture;scene.environment=environment;scene.environmentIntensity=.82;
        studio.dispose();pmrem.dispose();
      }catch(error){console.warn('Optional showroom environment reflections unavailable; using direct studio lighting.',error);}
    };
    if('requestIdleCallback' in window)requestIdleCallback(enrichEnvironment,{timeout:2400});
    else setTimeout(enrichEnvironment,1200);
  }else{
    // Avoid the costly PMREM environment bake on phones. The stone color maps
    // and direct studio lighting retain the material read without blocking entry.
    scene.environment=null;scene.environmentIntensity=0;
  }
  if(window.__UMG_QA)console.info('UMG_BOOT_STEP','environment',Math.round(performance.now()-bootStarted));
  camera = new THREE.PerspectiveCamera(mobile ? 64 : fov, innerWidth / innerHeight, .05, 80);
  hemiLightRef=new THREE.HemisphereLight(0xfff4e6, 0x51483c, .58);scene.add(hemiLightRef);
  const keyLight=new THREE.DirectionalLight(0xffedcf,1.65);keyLightRef=keyLight;keyLight.position.set(-3,7,5);
  keyLight.castShadow=false;
  scene.add(keyLight);
  const fillLight=new THREE.DirectionalLight(0xc8d7e8,.22);fillLightRef=fillLight;fillLight.position.set(5,4,-3);scene.add(fillLight);
  for (let i = 0; i < 2; i++){ const l = new THREE.PointLight(0xffdfb8, 3.8, 19, 2); scene.add(l); lightPool.push(l); }
  makeMaterials(); setStoneFinish('polished');
  if(window.__UMG_QA)console.info('UMG_BOOT_STEP','materials',Math.round(performance.now()-bootStarted));
  // Build only the first room on open. The other detailed interiors are created
  // the first time they are selected, preventing one long frozen startup on Safari.
  buildGallery();
  if(window.__UMG_QA)console.info('UMG_BOOT_STEP','gallery',Math.round(performance.now()-bootStarted));
  const nav = $('rooms'); [...catalog.rooms,...EXTRA_ROOMS].forEach(r => { const b = document.createElement('button'); b.textContent = r.name; b.dataset.room = r.id; b.onclick = () => changeRoom(r.id); nav.appendChild(b); });
  showRoom('gallery', true); setLightingMode('day'); started = true;
  if(window.__UMG_QA)console.info('UMG_BOOT_STEP','complete',Math.round(performance.now()-bootStarted));
  return true;
}
export function openShowroom(cat){
  catalog = cat; $('wrap').classList.add('open'); document.body.classList.add('lock');
  if(started){resize();showRoom('gallery');running=true;clock.getDelta();requestAnimationFrame(frame);return;}
  const loader=$('loading');loader?.classList.add('show');
  // Give Safari two paint frames to show a real loading state before GPU and
  // texture setup begins; the browser no longer appears to ignore the click.
  requestAnimationFrame(()=>requestAnimationFrame(async()=>{
    try{
      if(!boot()){loader?.classList.remove('show');return;}
      resize();showRoom('gallery');
      await prepareVisibleScene();
      if(!$('wrap').classList.contains('open'))return;
      running=true;clock.getDelta();requestAnimationFrame(frame);
    }catch(error){
      // Keep the visitor out of a permanent loading state, but preserve the
      // actual failure in diagnostics so scene/build bugs are not mislabelled
      // as browser WebGL incompatibility.
      console.error('Showroom scene startup failed:',error);
      $('nogl').classList.add('show');loader?.classList.remove('show');
      const message=$('nogl').querySelector('p');
      if(message)message.textContent='The 3D showroom could not finish starting in this browser. You can still explore the interactive stone and room preview below.';
    }
  }));
}
export function closeShowroom(){ running = false; closePanel(); $('wrap').classList.remove('open'); document.body.classList.remove('lock'); }
// A phone without a usable WebGL implementation must still have a complete
// path through the product experience. Release the full-screen overlay before
// taking visitors to the lightweight, touch-friendly Surface Studio.
$('nogl').querySelector('a[href="#surface-studio"]')?.addEventListener('click',event=>{
  event.preventDefault();
  closeShowroom();
  requestAnimationFrame(()=>document.getElementById('surface-studio')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'}));
});
// Mobile Safari may reclaim a graphics context under memory pressure. Stop the
// render loop and expose the accessible Surface Studio instead of leaving a
// frozen canvas or an endless loading overlay.
canvas.addEventListener('webglcontextlost',event=>{
  event.preventDefault();
  running=false;
  $('loading').classList.remove('show');
  $('nogl').classList.add('show');
  console.warn('Showroom WebGL context was lost; the Surface Studio fallback is available.');
});
export function askAboutStone(){ return activeStone; }
document.querySelectorAll('[data-light]').forEach(b=>b.addEventListener('click',()=>setLightingMode(b.dataset.light)));
document.querySelectorAll('#sr-wrap button[data-finish]').forEach(b=>b.addEventListener('click',()=>setStoneFinish(b.dataset.finish)));
$('closeSr').onclick = closeShowroom; $('closePanel').onclick = closePanel;
$('zin').onclick = () => setFov(fov - 8); $('zout').onclick = () => setFov(fov + 8);
$('pAsk').onclick = () => { const s = activeStone; closeShowroom(); window.__askStone && window.__askStone(s); };
$('pTryKitchen')?.addEventListener('click',()=>{if(activeStone)applyStoneToRoom(activeStone.id,'kitchen');});
$('pTryBathroom')?.addEventListener('click',()=>{if(activeStone)applyStoneToRoom(activeStone.id,'spa');});
$('pTryLiving')?.addEventListener('click',()=>{if(activeStone)applyStoneToRoom(activeStone.id,'living');});
