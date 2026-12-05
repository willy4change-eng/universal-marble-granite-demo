(()=>{var wd=0,Zc=1,Sd=2;var Sh=1,bd=2,Hn=3,ti=0,Wt=1,rt=2;var Kn=0,as=1,Vr=2,Jc=3,$c=4,Td=5,vi=100,Rd=101,Ad=102,Kc=103,jc=104,Cd=200,Pd=201,Ld=202,Id=203,Ia=204,Da=205,Dd=206,Ud=207,Hd=208,Nd=209,Od=210,Fd=211,Bd=212,kd=213,zd=214,Gd=0,Vd=1,Wd=2,Wr=3,Xd=4,qd=5,Yd=6,Zd=7,bh=0,Jd=1,$d=2,jn=0,Kd=1,jd=2,Qd=3,nr=4,eu=5,tu=6;var Th=300,hs=301,ds=302,Ua=303,Ha=304,Mo=306,Zs=1e3,En=1001,Na=1002,Yt=1003,Qc=1004;var Jo=1005;var hn=1006,nu=1007;var Js=1008;var Qn=1009,iu=1010,su=1011,Mc=1012,Rh=1013,Jn=1014,$n=1015,$s=1016,Ah=1017,Ch=1018,wi=1020,ru=1021,Mn=1023,ou=1024,au=1025,Si=1026,us=1027,cu=1028,Ph=1029,lu=1030,Lh=1031,Ih=1033,$o=33776,Ko=33777,jo=33778,Qo=33779,el=35840,tl=35841,nl=35842,il=35843,Dh=36196,sl=37492,rl=37496,ol=37808,al=37809,cl=37810,ll=37811,hl=37812,dl=37813,ul=37814,fl=37815,pl=37816,ml=37817,gl=37818,xl=37819,_l=37820,yl=37821,ea=36492,vl=36494,El=36495,hu=36283,Ml=36284,wl=36285,Sl=36286;var Xr=2300,qr=2301,ta=2302,bl=2400,Tl=2401,Rl=2402;var Uh=3e3,bi=3001,du=3200,uu=3201,Hh=0,fu=1,dn="",dt="srgb",Bn="srgb-linear",wc="display-p3",wo="display-p3-linear",Yr="linear",mt="srgb",Zr="rec709",Jr="p3";var Fi=7680;var Al=519,pu=512,mu=513,gu=514,Nh=515,xu=516,_u=517,yu=518,vu=519,Oa=35044;var Cl="300 es",Fa=1035,Fn=2e3,$r=2001,ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var na=Math.PI/180,Kr=180/Math.PI;function ei(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]).toLowerCase()}function Ot(n,e,t){return Math.max(e,Math.min(t,n))}function Eu(n,e){return(n%e+e)%e}function ia(n,e,t){return(1-t)*n+t*e}function Pl(n){return(n&n-1)===0&&n!==0}function Ba(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],f=i[2],u=i[5],g=i[8],_=s[0],m=s[3],p=s[6],y=s[1],x=s[4],w=s[7],P=s[2],S=s[5],A=s[8];return r[0]=a*_+o*y+c*P,r[3]=a*m+o*x+c*S,r[6]=a*p+o*w+c*A,r[1]=l*_+h*y+d*P,r[4]=l*m+h*x+d*S,r[7]=l*p+h*w+d*A,r[2]=f*_+u*y+g*P,r[5]=f*m+u*x+g*S,r[8]=f*p+u*w+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,f=o*c-h*r,u=l*r-a*c,g=t*d+i*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*l-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(sa.makeScale(e,t)),this}rotate(e){return this.premultiply(sa.makeRotation(-e)),this}translate(e,t){return this.premultiply(sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sa=new nt;function Oh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function jr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mu(){let n=jr("canvas");return n.style.display="block",n}var Ll={};function Ws(n){n in Ll||(Ll[n]=!0,console.warn(n))}var Il=new nt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dl=new nt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),mr={[Bn]:{transfer:Yr,primaries:Zr,toReference:n=>n,fromReference:n=>n},[dt]:{transfer:mt,primaries:Zr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[wo]:{transfer:Yr,primaries:Jr,toReference:n=>n.applyMatrix3(Dl),fromReference:n=>n.applyMatrix3(Il)},[wc]:{transfer:mt,primaries:Jr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Dl),fromReference:n=>n.applyMatrix3(Il).convertLinearToSRGB()}},wu=new Set([Bn,wo]),ht={enabled:!0,_workingColorSpace:Bn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!wu.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=mr[e].toReference,s=mr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return mr[n].primaries},getTransfer:function(n){return n===dn?Yr:mr[n].transfer}};function cs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Bi,Qr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=jr("canvas")),Bi.width=e.width,Bi.height=e.height;let i=Bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=cs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cs(t[i]/255)*255):t[i]=cs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Su=0,eo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=ei(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Qr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bu=0,un=class n extends ni{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=En,s=En,r=hn,a=Js,o=Mn,c=Qn,l=n.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=ei(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===bi?dt:dn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===dt?bi:Uh}set encoding(e){Ws("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===bi?dt:dn}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Th;un.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,w=(u+1)/2,P=(p+1)/2,S=(h+f)/4,A=(d+_)/4,B=(g+m)/4;return x>w&&x>P?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=A/i):w>P?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=S/s,r=B/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=A/r,s=B/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+u+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends ni{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(Ws("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===bi?dt:dn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new eo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends ka{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},to=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var za=class extends un{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ii=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],f=r[a+0],u=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=f,e[t+1]=u,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==f||l!==u||h!==g){let m=1-o,p=c*f+l*u+h*g+d*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),S=Math.atan2(P,p*y);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P}let w=o*y;if(c=c*m+f*w,l=l*m+u*w,h=h*m+g*w,d=d*m+_*w,m===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return e[t]=o*g+h*d+c*u-l*f,e[t+1]=c*g+h*f+l*d-o*u,e[t+2]=l*g+h*u+o*f-c*d,e[t+3]=h*g-o*d-c*f-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),f=c(i/2),u=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"YXZ":this._x=f*h*d+l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"ZXY":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d-f*u*g;break;case"ZYX":this._x=f*h*d-l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d+f*u*g;break;case"YZX":this._x=f*h*d+l*u*g,this._y=l*u*d+f*h*g,this._z=l*h*g-f*u*d,this._w=l*h*d-f*u*g;break;case"XZY":this._x=f*h*d-l*u*g,this._y=l*u*d-f*h*g,this._z=l*h*g+f*u*d,this._w=l*h*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],f=i+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ul.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ul.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return aa.copy(this).projectOnVector(e),this.sub(aa)}reflect(e){return this.sub(aa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ot(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new I,Ul=new ii,An=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gr.copy(i.boundingBox)),gr.applyMatrix4(e.matrixWorld),this.union(gr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Us),xr.subVectors(this.max,Us),ki.subVectors(e.a,Us),zi.subVectors(e.b,Us),Gi.subVectors(e.c,Us),Wn.subVectors(zi,ki),Xn.subVectors(Gi,zi),mi.subVectors(ki,Gi);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-mi.z,mi.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,mi.z,0,-mi.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-mi.y,mi.x,0];return!ca(t,ki,zi,Gi,xr)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,ki,zi,Gi,xr))?!1:(_r.crossVectors(Wn,Xn),t=[_r.x,_r.y,_r.z],ca(t,ki,zi,Gi,xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new I,new I,new I,new I,new I,new I,new I,new I],_n=new I,gr=new An,ki=new I,zi=new I,Gi=new I,Wn=new I,Xn=new I,mi=new I,Us=new I,xr=new I,_r=new I,gi=new I;function ca(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){gi.fromArray(n,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=i.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Tu=new An,Hs=new I,la=new I,Ti=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Tu.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Hs,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(la.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(la)),this.expandByPoint(Hs.copy(e.center).sub(la))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ln=new I,ha=new I,yr=new I,qn=new I,da=new I,vr=new I,ua=new I,no=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ha.copy(e).add(t).multiplyScalar(.5),yr.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(ha);let r=e.distanceTo(t)*.5,a=-this.direction.dot(yr),o=qn.dot(this.direction),c=-qn.dot(yr),l=qn.lengthSq(),h=Math.abs(1-a*a),d,f,u,g;if(h>0)if(d=a*c-o,f=a*o-c,g=r*h,d>=0)if(f>=-g)if(f<=g){let _=1/h;d*=_,f*=_,u=d*(d+a*f+2*o)+f*(a*d+f+2*c)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ha).addScaledVector(yr,f),u}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);let i=Ln.dot(this.direction),s=Ln.dot(Ln)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,i,s,r){da.subVectors(t,e),vr.subVectors(i,e),ua.crossVectors(da,vr);let a=this.direction.dot(ua),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);let c=o*this.direction.dot(vr.crossVectors(qn,vr));if(c<0)return null;let l=o*this.direction.dot(da.cross(qn));if(l<0||c+l>a)return null;let h=-o*qn.dot(ua);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class n{constructor(e,t,i,s,r,a,o,c,l,h,d,f,u,g,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,f,u,g,_,m)}set(e,t,i,s,r,a,o,c,l,h,d,f,u,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Vi.setFromMatrixColumn(e,0).length(),r=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,u=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=u+g*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=g+u*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,u=c*d,g=l*h,_=l*d;t[0]=f+_*o,t[4]=g*o-u,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=u*o-g,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,u=c*d,g=l*h,_=l*d;t[0]=f-_*o,t[4]=-a*d,t[8]=g+u*o,t[1]=u+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,u=a*d,g=o*h,_=o*d;t[0]=c*h,t[4]=g*l-u,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=u*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,u=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=_-f*d,t[8]=g*d+u,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*d+g,t[10]=f-_*d}else if(e.order==="XZY"){let f=a*c,u=a*l,g=o*c,_=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=f*d+_,t[5]=a*h,t[9]=u*d-g,t[2]=g*d-u,t[6]=o*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ru,e,Au)}lookAt(e,t,i){let s=this.elements;return en.subVectors(e,t),en.lengthSq()===0&&(en.z=1),en.normalize(),Yn.crossVectors(i,en),Yn.lengthSq()===0&&(Math.abs(i.z)===1?en.x+=1e-4:en.z+=1e-4,en.normalize(),Yn.crossVectors(i,en)),Yn.normalize(),Er.crossVectors(en,Yn),s[0]=Yn.x,s[4]=Er.x,s[8]=en.x,s[1]=Yn.y,s[5]=Er.y,s[9]=en.y,s[2]=Yn.z,s[6]=Er.z,s[10]=en.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],f=i[9],u=i[13],g=i[2],_=i[6],m=i[10],p=i[14],y=i[3],x=i[7],w=i[11],P=i[15],S=s[0],A=s[4],B=s[8],E=s[12],b=s[1],k=s[5],J=s[9],le=s[13],N=s[2],F=s[6],W=s[10],te=s[14],j=s[3],Z=s[7],oe=s[11],$=s[15];return r[0]=a*S+o*b+c*N+l*j,r[4]=a*A+o*k+c*F+l*Z,r[8]=a*B+o*J+c*W+l*oe,r[12]=a*E+o*le+c*te+l*$,r[1]=h*S+d*b+f*N+u*j,r[5]=h*A+d*k+f*F+u*Z,r[9]=h*B+d*J+f*W+u*oe,r[13]=h*E+d*le+f*te+u*$,r[2]=g*S+_*b+m*N+p*j,r[6]=g*A+_*k+m*F+p*Z,r[10]=g*B+_*J+m*W+p*oe,r[14]=g*E+_*le+m*te+p*$,r[3]=y*S+x*b+w*N+P*j,r[7]=y*A+x*k+w*F+P*Z,r[11]=y*B+x*J+w*W+P*oe,r[15]=y*E+x*le+w*te+P*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],f=e[10],u=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*c*d-s*l*d-r*o*f+i*l*f+s*o*u-i*c*u)+_*(+t*c*u-t*l*f+r*a*f-s*a*u+s*l*h-r*c*h)+m*(+t*l*d-t*o*u-r*a*d+i*a*u+r*o*h-i*l*h)+p*(-s*o*h-t*c*d+t*o*f+s*a*d-i*a*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],f=e[10],u=e[11],g=e[12],_=e[13],m=e[14],p=e[15],y=d*m*l-_*f*l+_*c*u-o*m*u-d*c*p+o*f*p,x=g*f*l-h*m*l-g*c*u+a*m*u+h*c*p-a*f*p,w=h*_*l-g*d*l+g*o*u-a*_*u-h*o*p+a*d*p,P=g*d*c-h*_*c-g*o*f+a*_*f+h*o*m-a*d*m,S=t*y+i*x+s*w+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=y*A,e[1]=(_*f*r-d*m*r-_*s*u+i*m*u+d*s*p-i*f*p)*A,e[2]=(o*m*r-_*c*r+_*s*l-i*m*l-o*s*p+i*c*p)*A,e[3]=(d*c*r-o*f*r-d*s*l+i*f*l+o*s*u-i*c*u)*A,e[4]=x*A,e[5]=(h*m*r-g*f*r+g*s*u-t*m*u-h*s*p+t*f*p)*A,e[6]=(g*c*r-a*m*r-g*s*l+t*m*l+a*s*p-t*c*p)*A,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*u+t*c*u)*A,e[8]=w*A,e[9]=(g*d*r-h*_*r-g*i*u+t*_*u+h*i*p-t*d*p)*A,e[10]=(a*_*r-g*o*r+g*i*l-t*_*l-a*i*p+t*o*p)*A,e[11]=(h*o*r-a*d*r-h*i*l+t*d*l+a*i*u-t*o*u)*A,e[12]=P*A,e[13]=(h*_*s-g*d*s+g*i*f-t*_*f-h*i*m+t*d*m)*A,e[14]=(g*o*s-a*_*s-g*i*c+t*_*c+a*i*m-t*o*m)*A,e[15]=(a*d*s-h*o*s+h*i*c-t*d*c-a*i*f+t*o*f)*A,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,f=r*l,u=r*h,g=r*d,_=a*h,m=a*d,p=o*d,y=c*l,x=c*h,w=c*d,P=i.x,S=i.y,A=i.z;return s[0]=(1-(_+p))*P,s[1]=(u+w)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(u-w)*S,s[5]=(1-(f+p))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+x)*A,s[9]=(m-y)*A,s[10]=(1-(f+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Vi.set(s[0],s[1],s[2]).length(),a=Vi.set(s[4],s[5],s[6]).length(),o=Vi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);let l=1/r,h=1/a,d=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=d,yn.elements[9]*=d,yn.elements[10]*=d,t.setFromRotationMatrix(yn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Fn){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),u,g;if(o===Fn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===$r)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Fn){let c=this.elements,l=1/(t-e),h=1/(i-s),d=1/(a-r),f=(t+e)*l,u=(i+s)*h,g,_;if(o===Fn)g=(a+r)*d,_=-2*d;else if(o===$r)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Vi=new I,yn=new Et,Ru=new I(0,0,0),Au=new I(1,1,1),Yn=new I,Er=new I,en=new I,Hl=new Et,Nl=new ii,io=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nl.setFromEuler(this),this.setFromQuaternion(Nl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};io.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cu=0,Ol=new I,Wi=new ii,In=new Et,Mr=new I,Ns=new I,Pu=new I,Lu=new ii,Fl=new I(1,0,0),Bl=new I(0,1,0),kl=new I(0,0,1),Iu={type:"added"},Du={type:"removed"},bt=class n extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new io,i=new ii,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new nt}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Fl,e)}rotateY(e){return this.rotateOnAxis(Bl,e)}rotateZ(e){return this.rotateOnAxis(kl,e)}translateOnAxis(e,t){return Ol.copy(e).applyQuaternion(this.quaternion),this.position.add(Ol.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fl,e)}translateY(e){return this.translateOnAxis(Bl,e)}translateZ(e){return this.translateOnAxis(kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Mr.copy(e):Mr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ns.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(Ns,Mr,this.up):In.lookAt(Mr,Ns,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(In),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Iu)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Du)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,e,Pu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ns,Lu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),u=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};bt.DEFAULT_UP=new I(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new I,Dn=new I,fa=new I,Un=new I,Xi=new I,qi=new I,zl=new I,pa=new I,ma=new I,ga=new I,wr=!1,Mi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),vn.subVectors(e,t),s.cross(vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){vn.subVectors(s,t),Dn.subVectors(i,t),fa.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(Dn),c=vn.dot(fa),l=Dn.dot(Dn),h=Dn.dot(fa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-u-g,g,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getUV(e,t,i,s,r,a,o,c){return wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wr=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Un)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Un.x),c.addScaledVector(a,Un.y),c.addScaledVector(o,Un.z),c)}static isFrontFacing(e,t,i,s){return vn.subVectors(i,t),Dn.subVectors(e,t),vn.cross(Dn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),vn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return wr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),wr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Xi.subVectors(s,i),qi.subVectors(r,i),pa.subVectors(e,i);let c=Xi.dot(pa),l=qi.dot(pa);if(c<=0&&l<=0)return t.copy(i);ma.subVectors(e,s);let h=Xi.dot(ma),d=qi.dot(ma);if(h>=0&&d<=h)return t.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Xi,a);ga.subVectors(e,r);let u=Xi.dot(ga),g=qi.dot(ga);if(g>=0&&u<=g)return t.copy(r);let _=u*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(qi,o);let m=h*g-u*d;if(m<=0&&d-h>=0&&u-g>=0)return zl.subVectors(r,s),o=(d-h)/(d-h+(u-g)),t.copy(s).addScaledVector(zl,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(i).addScaledVector(Xi,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},Sr={h:0,s:0,l:0};function xa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ht.workingColorSpace){if(e=Eu(e,1),t=Ot(t,0,1),i=Ot(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=xa(a,r,e+1/3),this.g=xa(a,r,e),this.b=xa(a,r,e-1/3)}return ht.toWorkingColorSpace(this,s),this}setStyle(e,t=dt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let i=Fh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return ht.fromWorkingColorSpace(Vt.copy(this),e),Math.round(Ot(Vt.r*255,0,255))*65536+Math.round(Ot(Vt.g*255,0,255))*256+Math.round(Ot(Vt.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.fromWorkingColorSpace(Vt.copy(this),t);let i=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.fromWorkingColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=dt){ht.fromWorkingColorSpace(Vt.copy(this),e);let t=Vt.r,i=Vt.g,s=Vt.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(Sr);let i=ia(Zn.h,Sr.h,t),s=ia(Zn.s,Sr.s,t),r=ia(Zn.l,Sr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ze;Ze.NAMES=Fh;var Uu=0,si=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=as,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ia,this.blendDst=Da,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Al,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==ti&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ia&&(i.blendSrc=this.blendSrc),this.blendDst!==Da&&(i.blendDst=this.blendDst),this.blendEquation!==vi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Al&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},je=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ct=new I,br=new ae,$t=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Oa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXY(t,br.x,br.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix3(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyMatrix4(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.applyNormalMatrix(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ct.fromBufferAttribute(this,t),Ct.transformDirection(e),this.setXYZ(t,Ct.x,Ct.y,Ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=On(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=On(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=On(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=On(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=On(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oa&&(e.usage=this.usage),e}};var so=class extends $t{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ro=class extends $t{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends $t{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Hu=0,ln=new Et,_a=new bt,Yi=new I,tn=new An,Os=new An,Nt=new I,Bt=class n extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Oh(e)?ro:so)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new nt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,i){return ln.makeTranslation(e,t,i),this.applyMatrix4(ln),this}scale(e,t,i){return ln.makeScale(e,t,i),this.applyMatrix4(ln),this}lookAt(e){return _a.lookAt(e),_a.updateMatrix(),this.applyMatrix4(_a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(tn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(tn.min,Os.min),tn.expandByPoint(Nt),Nt.addVectors(tn.max,Os.max),tn.expandByPoint(Nt)):(tn.expandByPoint(Os.min),tn.expandByPoint(Os.max))}tn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Nt.fromBufferAttribute(o,l),c&&(Yi.fromBufferAttribute(e,l),Nt.add(Yi)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new I,h[b]=new I;let d=new I,f=new I,u=new I,g=new ae,_=new ae,m=new ae,p=new I,y=new I;function x(b,k,J){d.fromArray(s,b*3),f.fromArray(s,k*3),u.fromArray(s,J*3),g.fromArray(a,b*2),_.fromArray(a,k*2),m.fromArray(a,J*2),f.sub(d),u.sub(d),_.sub(g),m.sub(g);let le=1/(_.x*m.y-m.x*_.y);isFinite(le)&&(p.copy(f).multiplyScalar(m.y).addScaledVector(u,-_.y).multiplyScalar(le),y.copy(u).multiplyScalar(_.x).addScaledVector(f,-m.x).multiplyScalar(le),l[b].add(p),l[k].add(p),l[J].add(p),h[b].add(y),h[k].add(y),h[J].add(y))}let w=this.groups;w.length===0&&(w=[{start:0,count:i.length}]);for(let b=0,k=w.length;b<k;++b){let J=w[b],le=J.start,N=J.count;for(let F=le,W=le+N;F<W;F+=3)x(i[F+0],i[F+1],i[F+2])}let P=new I,S=new I,A=new I,B=new I;function E(b){A.fromArray(r,b*3),B.copy(A);let k=l[b];P.copy(k),P.sub(A.multiplyScalar(A.dot(k))).normalize(),S.crossVectors(B,k);let le=S.dot(h[b])<0?-1:1;c[b*4]=P.x,c[b*4+1]=P.y,c[b*4+2]=P.z,c[b*4+3]=le}for(let b=0,k=w.length;b<k;++b){let J=w[b],le=J.start,N=J.count;for(let F=le,W=le+N;F<W;F+=3)E(i[F+0]),E(i[F+1]),E(i[F+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $t(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,h=new I,d=new I;if(e)for(let f=0,u=e.count;f<u;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=t.count;f<u;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,f=new l.constructor(c.length*h),u=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?u=c[_]*o.data.stride+o.offset:u=c[_]*h;for(let p=0;p<h;p++)f[g++]=l[u++]}return new $t(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let f=l[h],u=e(f,i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gl=new Et,xi=new no,Tr=new Ti,Vl=new I,Zi=new I,Ji=new I,$i=new I,ya=new I,Rr=new I,Ar=new ae,Cr=new ae,Pr=new ae,Wl=new I,Xl=new I,ql=new I,Lr=new I,Ir=new I,L=class extends bt{constructor(e=new Bt,t=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],d=r[c];h!==0&&(ya.fromBufferAttribute(d,e),a?Rr.addScaledVector(ya,h):Rr.addScaledVector(ya.sub(t),h))}t.add(Rr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(r),xi.copy(e.ray).recast(e.near),!(Tr.containsPoint(xi.origin)===!1&&(xi.intersectSphere(Tr,Vl)===null||xi.origin.distanceToSquared(Vl)>(e.far-e.near)**2))&&(Gl.copy(r).invert(),xi.copy(e.ray).applyMatrix4(Gl),!(i.boundingBox!==null&&xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,xi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),x=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let w=y,P=x;w<P;w+=3){let S=o.getX(w),A=o.getX(w+1),B=o.getX(w+2);s=Dr(this,p,e,i,l,h,d,S,A,B),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),x=o.getX(m+1),w=o.getX(m+2);s=Dr(this,a,e,i,l,h,d,y,x,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let w=y,P=x;w<P;w+=3){let S=w,A=w+1,B=w+2;s=Dr(this,p,e,i,l,h,d,S,A,B),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(c.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,w=m+2;s=Dr(this,a,e,i,l,h,d,y,x,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Nu(n,e,t,i,s,r,a,o){let c;if(e.side===Wt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===ti,o),c===null)return null;Ir.copy(o),Ir.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ir);return l<t.near||l>t.far?null:{distance:l,point:Ir.clone(),object:n}}function Dr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Zi),n.getVertexPosition(c,Ji),n.getVertexPosition(l,$i);let h=Nu(n,e,t,i,Zi,Ji,$i,Lr);if(h){s&&(Ar.fromBufferAttribute(s,o),Cr.fromBufferAttribute(s,c),Pr.fromBufferAttribute(s,l),h.uv=Mi.getInterpolation(Lr,Zi,Ji,$i,Ar,Cr,Pr,new ae)),r&&(Ar.fromBufferAttribute(r,o),Cr.fromBufferAttribute(r,c),Pr.fromBufferAttribute(r,l),h.uv1=Mi.getInterpolation(Lr,Zi,Ji,$i,Ar,Cr,Pr,new ae),h.uv2=h.uv1),a&&(Wl.fromBufferAttribute(a,o),Xl.fromBufferAttribute(a,c),ql.fromBufferAttribute(a,l),h.normal=Mi.getInterpolation(Lr,Zi,Ji,$i,Wl,Xl,ql,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};Mi.getNormal(Zi,Ji,$i,d.normal),h.face=d}return h}var Te=class n extends Bt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],f=0,u=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2));function g(_,m,p,y,x,w,P,S,A,B,E){let b=w/A,k=P/B,J=w/2,le=P/2,N=S/2,F=A+1,W=B+1,te=0,j=0,Z=new I;for(let oe=0;oe<W;oe++){let $=oe*k-le;for(let _e=0;_e<F;_e++){let Y=_e*b-J;Z[_]=Y*y,Z[m]=$*x,Z[p]=N,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[p]=S>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(_e/A),d.push(1-oe/B),te+=1}}for(let oe=0;oe<B;oe++)for(let $=0;$<A;$++){let _e=f+$+F*oe,Y=f+$+F*(oe+1),se=f+($+1)+F*(oe+1),ve=f+($+1)+F*oe;c.push(_e,Y,ve),c.push(Y,se,ve),j+=6}o.addGroup(u,j,E),u+=j,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function qt(n){let e={};for(let t=0;t<n.length;t++){let i=fs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ou(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Bh(n){return n.getRenderTarget()===null?n.outputColorSpace:ht.workingColorSpace}var Fu={clone:fs,merge:qt},Bu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},oo=class extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Fn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pt=class extends oo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,ji=1,Ga=class extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(Ki,ji,e,t);s.layers=this.layers,this.add(s);let r=new Pt(Ki,ji,e,t);r.layers=this.layers,this.add(r);let a=new Pt(Ki,ji,e,t);a.layers=this.layers,this.add(a);let o=new Pt(Ki,ji,e,t);o.layers=this.layers,this.add(o);let c=new Pt(Ki,ji,e,t);c.layers=this.layers,this.add(c);let l=new Pt(Ki,ji,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ao=class extends un{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:hs,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Va=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(Ws("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===bi?dt:dn),this.texture=new ao(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Te(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wt,blending:Kn});r.uniforms.tEquirect.value=t;let a=new L(s,r),o=t.minFilter;return t.minFilter===Js&&(t.minFilter=hn),new Ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},va=new I,zu=new I,Gu=new nt,Nn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=va.subVectors(i,t).cross(zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(va),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gu.getNormalMatrix(e),s=this.coplanarPoint(va).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},_i=new Ti,Ur=new I,js=class{constructor(e=new Nn,t=new Nn,i=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Fn){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],u=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],x=s[14],w=s[15];if(i[0].setComponents(c-r,f-l,m-u,w-p).normalize(),i[1].setComponents(c+r,f+l,m+u,w+p).normalize(),i[2].setComponents(c+a,f+h,m+g,w+y).normalize(),i[3].setComponents(c-a,f-h,m-g,w-y).normalize(),i[4].setComponents(c-o,f-d,m-_,w-x).normalize(),t===Fn)i[5].setComponents(c+o,f+d,m+_,w+x).normalize();else if(t===$r)i[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ur.x=s.normal.x>0?e.max.x:e.min.x,Ur.y=s.normal.y>0?e.max.y:e.min.y,Ur.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Vu(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let d=l.array,f=l.usage,u=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,f),l.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function r(l,h,d){let f=h.array,u=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,l),u.count===-1&&g.length===0&&n.bufferSubData(d,0,f),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];t?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}u.count!==-1&&(t?n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f,u.offset,u.count):n.bufferSubData(d,u.offset*f.BYTES_PER_ELEMENT,f.subarray(u.offset,u.offset+u.count)),u.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=i.get(l);(!f||f.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=i.get(l);if(d===void 0)i.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:a,remove:o,update:c}}var gt=class n extends Bt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,f=t/c,u=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*f-a;for(let x=0;x<l;x++){let w=x*d-r;g.push(w,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let x=y+l*p,w=y+l*(p+1),P=y+1+l*(p+1),S=y+1+l*p;u.push(x,w,S),u.push(w,P,S)}this.setIndex(u),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Wu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zu=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$u=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ku=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Qu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ff=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,pf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,xf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,bf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,If=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Df=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Wf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Xf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Kf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );

	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,tp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,rp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,op=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,up=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_p=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,vp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Cp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Pp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Up=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Np=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$p=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Kp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,jp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Qp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,im=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,om=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,um=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,vm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Wu,alphahash_pars_fragment:Xu,alphamap_fragment:qu,alphamap_pars_fragment:Yu,alphatest_fragment:Zu,alphatest_pars_fragment:Ju,aomap_fragment:$u,aomap_pars_fragment:Ku,batching_pars_vertex:ju,batching_vertex:Qu,begin_vertex:ef,beginnormal_vertex:tf,bsdfs:nf,iridescence_fragment:sf,bumpmap_pars_fragment:rf,clipping_planes_fragment:of,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:cf,clipping_planes_vertex:lf,color_fragment:hf,color_pars_fragment:df,color_pars_vertex:uf,color_vertex:ff,common:pf,cube_uv_reflection_fragment:mf,defaultnormal_vertex:gf,displacementmap_pars_vertex:xf,displacementmap_vertex:_f,emissivemap_fragment:yf,emissivemap_pars_fragment:vf,colorspace_fragment:Ef,colorspace_pars_fragment:Mf,envmap_fragment:wf,envmap_common_pars_fragment:Sf,envmap_pars_fragment:bf,envmap_pars_vertex:Tf,envmap_physical_pars_fragment:Ff,envmap_vertex:Rf,fog_vertex:Af,fog_pars_vertex:Cf,fog_fragment:Pf,fog_pars_fragment:Lf,gradientmap_pars_fragment:If,lightmap_fragment:Df,lightmap_pars_fragment:Uf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Nf,lights_pars_begin:Of,lights_toon_fragment:Bf,lights_toon_pars_fragment:kf,lights_phong_fragment:zf,lights_phong_pars_fragment:Gf,lights_physical_fragment:Vf,lights_physical_pars_fragment:Wf,lights_fragment_begin:Xf,lights_fragment_maps:qf,lights_fragment_end:Yf,logdepthbuf_fragment:Zf,logdepthbuf_pars_fragment:Jf,logdepthbuf_pars_vertex:$f,logdepthbuf_vertex:Kf,map_fragment:jf,map_pars_fragment:Qf,map_particle_fragment:ep,map_particle_pars_fragment:tp,metalnessmap_fragment:np,metalnessmap_pars_fragment:ip,morphcolor_vertex:sp,morphnormal_vertex:rp,morphtarget_pars_vertex:op,morphtarget_vertex:ap,normal_fragment_begin:cp,normal_fragment_maps:lp,normal_pars_fragment:hp,normal_pars_vertex:dp,normal_vertex:up,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:pp,clearcoat_normal_fragment_maps:mp,clearcoat_pars_fragment:gp,iridescence_pars_fragment:xp,opaque_fragment:_p,packing:yp,premultiplied_alpha_fragment:vp,project_vertex:Ep,dithering_fragment:Mp,dithering_pars_fragment:wp,roughnessmap_fragment:Sp,roughnessmap_pars_fragment:bp,shadowmap_pars_fragment:Tp,shadowmap_pars_vertex:Rp,shadowmap_vertex:Ap,shadowmask_pars_fragment:Cp,skinbase_vertex:Pp,skinning_pars_vertex:Lp,skinning_vertex:Ip,skinnormal_vertex:Dp,specularmap_fragment:Up,specularmap_pars_fragment:Hp,tonemapping_fragment:Np,tonemapping_pars_fragment:Op,transmission_fragment:Fp,transmission_pars_fragment:Bp,uv_pars_fragment:kp,uv_pars_vertex:zp,uv_vertex:Gp,worldpos_vertex:Vp,background_vert:Wp,background_frag:Xp,backgroundCube_vert:qp,backgroundCube_frag:Yp,cube_vert:Zp,cube_frag:Jp,depth_vert:$p,depth_frag:Kp,distanceRGBA_vert:jp,distanceRGBA_frag:Qp,equirect_vert:em,equirect_frag:tm,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:om,meshlambert_frag:am,meshmatcap_vert:cm,meshmatcap_frag:lm,meshnormal_vert:hm,meshnormal_frag:dm,meshphong_vert:um,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:xm,points_vert:_m,points_frag:ym,shadow_vert:vm,shadow_frag:Em,sprite_vert:Mm,sprite_frag:wm},Ce={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Rn={basic:{uniforms:qt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:qt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:qt([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:qt([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:qt([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Ze(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:qt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:qt([Ce.points,Ce.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:qt([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:qt([Ce.common,Ce.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:qt([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:qt([Ce.sprite,Ce.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:qt([Ce.common,Ce.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:qt([Ce.lights,Ce.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Rn.physical={uniforms:qt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Hr={r:0,b:0,g:0};function Sm(n,e,t,i,s,r,a){let o=new Ze(0),c=r===!0?0:1,l,h,d=null,f=0,u=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?_(o,c):x&&x.isColor&&(_(x,1),y=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Mo)?(h===void 0&&(h=new L(new Te(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:fs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ht.getTransfer(x.colorSpace)!==mt,(d!==x||f!==x.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new L(new gt(2,2),new zn({name:"BackgroundMaterial",uniforms:fs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=ht.getTransfer(x.colorSpace)!==mt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(Hr,Bh(n)),i.buffers.color.setClear(Hr.r,Hr.g,Hr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:g}}function bm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function d(N,F,W,te,j){let Z=!1;if(a){let oe=_(te,W,F);l!==oe&&(l=oe,u(l.object)),Z=p(N,te,W,j),Z&&y(N,te,W,j)}else{let oe=F.wireframe===!0;(l.geometry!==te.id||l.program!==W.id||l.wireframe!==oe)&&(l.geometry=te.id,l.program=W.id,l.wireframe=oe,Z=!0)}j!==null&&t.update(j,n.ELEMENT_ARRAY_BUFFER),(Z||h)&&(h=!1,B(N,F,W,te),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function u(N){return i.isWebGL2?n.bindVertexArray(N):r.bindVertexArrayOES(N)}function g(N){return i.isWebGL2?n.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function _(N,F,W){let te=W.wireframe===!0,j=o[N.id];j===void 0&&(j={},o[N.id]=j);let Z=j[F.id];Z===void 0&&(Z={},j[F.id]=Z);let oe=Z[te];return oe===void 0&&(oe=m(f()),Z[te]=oe),oe}function m(N){let F=[],W=[],te=[];for(let j=0;j<s;j++)F[j]=0,W[j]=0,te[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:te,object:N,attributes:{},index:null}}function p(N,F,W,te){let j=l.attributes,Z=F.attributes,oe=0,$=W.getAttributes();for(let _e in $)if($[_e].location>=0){let se=j[_e],ve=Z[_e];if(ve===void 0&&(_e==="instanceMatrix"&&N.instanceMatrix&&(ve=N.instanceMatrix),_e==="instanceColor"&&N.instanceColor&&(ve=N.instanceColor)),se===void 0||se.attribute!==ve||ve&&se.data!==ve.data)return!0;oe++}return l.attributesNum!==oe||l.index!==te}function y(N,F,W,te){let j={},Z=F.attributes,oe=0,$=W.getAttributes();for(let _e in $)if($[_e].location>=0){let se=Z[_e];se===void 0&&(_e==="instanceMatrix"&&N.instanceMatrix&&(se=N.instanceMatrix),_e==="instanceColor"&&N.instanceColor&&(se=N.instanceColor));let ve={};ve.attribute=se,se&&se.data&&(ve.data=se.data),j[_e]=ve,oe++}l.attributes=j,l.attributesNum=oe,l.index=te}function x(){let N=l.newAttributes;for(let F=0,W=N.length;F<W;F++)N[F]=0}function w(N){P(N,0)}function P(N,F){let W=l.newAttributes,te=l.enabledAttributes,j=l.attributeDivisors;W[N]=1,te[N]===0&&(n.enableVertexAttribArray(N),te[N]=1),j[N]!==F&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,F),j[N]=F)}function S(){let N=l.newAttributes,F=l.enabledAttributes;for(let W=0,te=F.length;W<te;W++)F[W]!==N[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function A(N,F,W,te,j,Z,oe){oe===!0?n.vertexAttribIPointer(N,F,W,j,Z):n.vertexAttribPointer(N,F,W,te,j,Z)}function B(N,F,W,te){if(i.isWebGL2===!1&&(N.isInstancedMesh||te.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let j=te.attributes,Z=W.getAttributes(),oe=F.defaultAttributeValues;for(let $ in Z){let _e=Z[$];if(_e.location>=0){let Y=j[$];if(Y===void 0&&($==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),$==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let se=Y.normalized,ve=Y.itemSize,ee=t.get(Y);if(ee===void 0)continue;let O=ee.buffer,K=ee.type,X=ee.bytesPerElement,ne=i.isWebGL2===!0&&(K===n.INT||K===n.UNSIGNED_INT||Y.gpuType===Rh);if(Y.isInterleavedBufferAttribute){let Ae=Y.data,z=Ae.stride,Be=Y.offset;if(Ae.isInstancedInterleavedBuffer){for(let be=0;be<_e.locationSize;be++)P(_e.location+be,Ae.meshPerAttribute);N.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let be=0;be<_e.locationSize;be++)w(_e.location+be);n.bindBuffer(n.ARRAY_BUFFER,O);for(let be=0;be<_e.locationSize;be++)A(_e.location+be,ve/_e.locationSize,K,se,z*X,(Be+ve/_e.locationSize*be)*X,ne)}else{if(Y.isInstancedBufferAttribute){for(let Ae=0;Ae<_e.locationSize;Ae++)P(_e.location+Ae,Y.meshPerAttribute);N.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ae=0;Ae<_e.locationSize;Ae++)w(_e.location+Ae);n.bindBuffer(n.ARRAY_BUFFER,O);for(let Ae=0;Ae<_e.locationSize;Ae++)A(_e.location+Ae,ve/_e.locationSize,K,se,ve*X,ve/_e.locationSize*Ae*X,ne)}}else if(oe!==void 0){let se=oe[$];if(se!==void 0)switch(se.length){case 2:n.vertexAttrib2fv(_e.location,se);break;case 3:n.vertexAttrib3fv(_e.location,se);break;case 4:n.vertexAttrib4fv(_e.location,se);break;default:n.vertexAttrib1fv(_e.location,se)}}}}S()}function E(){J();for(let N in o){let F=o[N];for(let W in F){let te=F[W];for(let j in te)g(te[j].object),delete te[j];delete F[W]}delete o[N]}}function b(N){if(o[N.id]===void 0)return;let F=o[N.id];for(let W in F){let te=F[W];for(let j in te)g(te[j].object),delete te[j];delete F[W]}delete o[N.id]}function k(N){for(let F in o){let W=o[F];if(W[N.id]===void 0)continue;let te=W[N.id];for(let j in te)g(te[j].object),delete te[j];delete W[N.id]}}function J(){le(),h=!0,l!==c&&(l=c,u(l.object))}function le(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:J,resetDefaultState:le,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfProgram:k,initAttributes:x,enableAttribute:w,disableUnusedAttributes:S}}function Tm(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function c(h,d,f){if(f===0)return;let u,g;if(s)u=n,g="drawArraysInstanced";else if(u=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",u===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}u[g](r,h,d,f),t.update(d,r,f)}function l(h,d,f){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<f;g++)this.render(h[g],d[g]);else{u.multiDrawArraysWEBGL(r,h,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Rm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=f>0,w=a||e.has("OES_texture_float"),P=x&&w,S=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:u,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:w,floatVertexTextures:P,maxSamples:S}}function Am(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Nn,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:i,x=y*4,w=p.clippingState||null;c.value=w,w=h(g,f,x,u);for(let P=0;P!==x;++P)w[P]=t[P];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,u,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=u+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,w=u;x!==_;++x,w+=4)a.copy(d[x]).applyMatrix4(y,o),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Cm(n){let e=new WeakMap;function t(a,o){return o===Ua?a.mapping=hs:o===Ha&&(a.mapping=ds),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ua||o===Ha)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Va(c.height/2);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var co=class extends oo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},rs=4,Yl=[.125,.215,.35,.446,.526,.582],Ei=20,Ea=new co,Zl=new Ze,Ma=null,wa=0,Sa=0,yi=(1+Math.sqrt(5))/2,Qi=1/yi,Jl=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,yi,Qi),new I(0,yi,-Qi),new I(Qi,0,yi),new I(-Qi,0,yi),new I(yi,Qi,0),new I(-yi,Qi,0)],ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Ma=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ma,wa,Sa),e.scissorTest=!1,Nr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ma=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:$s,format:Mn,colorSpace:Bn,depthBuffer:!1},s=$l(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pm(r)),this._blurMaterial=Lm(r,e,t)}return s}_compileMaterial(e){let t=new L(this._lodPlanes[0],e);this._renderer.compile(t,Ea)}_sceneToCubeUV(e,t,i,s){let o=new Pt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Zl),h.toneMapping=jn,h.autoClear=!1;let u=new je({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new L(new Te,u),_=!1,m=e.background;m?m.isColor&&(u.color.copy(m),e.background=null,_=!0):(u.color.copy(Zl),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;Nr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===hs||e.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new L(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Nr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Ea)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Jl[(s-1)%Jl.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new L(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ei-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let p=[],y=0;for(let A=0;A<Ei;++A){let B=A/_,E=Math.exp(-B*B/2);p.push(E),A===0?y+=E:A<m&&(y+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/y;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let w=this._sizeLods[s],P=3*w*(s>x-rs?s-x+rs:0),S=4*(this._cubeSize-w);Nr(t,P,S,3*w,2*w),c.setRenderTarget(t),c.render(d,Ea)}};function Pm(n){let e=[],t=[],i=[],s=n,r=n-rs+1+Yl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-rs?c=Yl[a-n+rs-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*u),x=new Float32Array(m*g*u),w=new Float32Array(p*g*u);for(let S=0;S<u;S++){let A=S%3*2/3-1,B=S>2?0:-1,E=[A,B,0,A+2/3,B,0,A+2/3,B+1,0,A,B,0,A+2/3,B+1,0,A,B+1,0];y.set(E,_*g*S),x.set(f,m*g*S);let b=[S,S,S,S,S,S];w.set(b,p*g*S)}let P=new Bt;P.setAttribute("position",new $t(y,_)),P.setAttribute("uv",new $t(x,m)),P.setAttribute("faceIndex",new $t(w,p)),e.push(P),s>rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $l(n,e,t){let i=new kn(n,e,t);return i.texture.mapping=Mo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Nr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Lm(n,e,t){let i=new Float32Array(Ei),s=new I(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Kl(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function jl(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Sc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Im(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ua||c===Ha,h=c===hs||c===ds;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new ps(n)),d=l?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(l&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new ps(n));let f=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Dm(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Um(n,e,t,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let _=f.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(e.remove(u),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let g in f)e.update(f[g],n.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let _=u[g];for(let m=0,p=_.length;m<p;m++)e.update(_[m],n.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,_=0;if(u!==null){let y=u.array;_=u.version;for(let x=0,w=y.length;x<w;x+=3){let P=y[x+0],S=y[x+1],A=y[x+2];f.push(P,S,S,A,A,P)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,w=y.length/3-1;x<w;x+=3){let P=x+0,S=x+1,A=x+2;f.push(P,S,S,A,A,P)}}else return;let m=new(Oh(f)?ro:so)(f,1);m.version=_;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Hm(n,e,t,i){let s=i.isWebGL2,r;function a(u){r=u}let o,c;function l(u){o=u.type,c=u.bytesPerElement}function h(u,g){n.drawElements(r,g,o,u*c),t.update(g,r,1)}function d(u,g,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,u*c,_),t.update(g,r,_)}function f(u,g,_){if(_===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(u[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,u,0,_);let p=0;for(let y=0;y<_;y++)p+=g[y];t.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function Nm(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Om(n,e){return n[0]-e[0]}function Fm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Bm(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new vt,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(e.isWebGL2===!0){let u=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=u!==void 0?u.length:0,_=r.get(h);if(_===void 0||_.count!==g){let N=function(){J.dispose(),r.delete(h),h.removeEventListener("dispose",N)};_!==void 0&&_.texture.dispose();let y=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],S=h.morphAttributes.normal||[],A=h.morphAttributes.color||[],B=0;y===!0&&(B=1),x===!0&&(B=2),w===!0&&(B=3);let E=h.attributes.position.count*B,b=1;E>e.maxTextureSize&&(b=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let k=new Float32Array(E*b*4*g),J=new to(k,E,b,g);J.type=$n,J.needsUpdate=!0;let le=B*4;for(let F=0;F<g;F++){let W=P[F],te=S[F],j=A[F],Z=E*b*4*F;for(let oe=0;oe<W.count;oe++){let $=oe*le;y===!0&&(a.fromBufferAttribute(W,oe),k[Z+$+0]=a.x,k[Z+$+1]=a.y,k[Z+$+2]=a.z,k[Z+$+3]=0),x===!0&&(a.fromBufferAttribute(te,oe),k[Z+$+4]=a.x,k[Z+$+5]=a.y,k[Z+$+6]=a.z,k[Z+$+7]=0),w===!0&&(a.fromBufferAttribute(j,oe),k[Z+$+8]=a.x,k[Z+$+9]=a.y,k[Z+$+10]=a.z,k[Z+$+11]=j.itemSize===4?a.w:1)}}_={count:g,texture:J,size:new ae(E,b)},r.set(h,_),h.addEventListener("dispose",N)}let m=0;for(let y=0;y<f.length;y++)m+=f[y];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let u=f===void 0?0:f.length,g=i[h.id];if(g===void 0||g.length!==u){g=[];for(let x=0;x<u;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<u;x++){let w=g[x];w[0]=x,w[1]=f[x]}g.sort(Fm);for(let x=0;x<8;x++)x<u&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Om);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let w=o[x],P=w[0],S=w[1];P!==Number.MAX_SAFE_INTEGER&&S?(_&&h.getAttribute("morphTarget"+x)!==_[P]&&h.setAttribute("morphTarget"+x,_[P]),m&&h.getAttribute("morphNormal"+x)!==m[P]&&h.setAttribute("morphNormal"+x,m[P]),s[x]=S,p+=S):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",y),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function km(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,d=e.get(c,h);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var lo=class extends un{constructor(e,t,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:Si,h!==Si&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Si&&(i=Jn),i===void 0&&h===us&&(i=wi),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Yt,this.minFilter=c!==void 0?c:Yt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zh=new un,Gh=new lo(1,1);Gh.compareFunction=Nh;var Vh=new to,Wh=new za,Xh=new ao,Ql=[],eh=[],th=new Float32Array(16),nh=new Float32Array(9),ih=new Float32Array(4);function vs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ql[s];if(r===void 0&&(r=new Float32Array(s),Ql[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function So(n,e){let t=eh[e];t===void 0&&(t=new Int32Array(e),eh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function zm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Gm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function Vm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function Wm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function Xm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;ih.set(i),n.uniformMatrix2fv(this.addr,!1,ih),It(t,i)}}function qm(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;nh.set(i),n.uniformMatrix3fv(this.addr,!1,nh),It(t,i)}}function Ym(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;th.set(i),n.uniformMatrix4fv(this.addr,!1,th),It(t,i)}}function Zm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function $m(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function Km(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function jm(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qm(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function e0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function t0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function n0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Gh:zh;t.setTexture2D(e||r,s)}function i0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wh,s)}function s0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Xh,s)}function r0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Vh,s)}function o0(n){switch(n){case 5126:return zm;case 35664:return Gm;case 35665:return Vm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return Zm;case 35667:case 35671:return Jm;case 35668:case 35672:return $m;case 35669:case 35673:return Km;case 5125:return jm;case 36294:return Qm;case 36295:return e0;case 36296:return t0;case 35678:case 36198:case 36298:case 36306:case 35682:return n0;case 35679:case 36299:case 36307:return i0;case 35680:case 36300:case 36308:case 36293:return s0;case 36289:case 36303:case 36311:case 36292:return r0}}function a0(n,e){n.uniform1fv(this.addr,e)}function c0(n,e){let t=vs(e,this.size,2);n.uniform2fv(this.addr,t)}function l0(n,e){let t=vs(e,this.size,3);n.uniform3fv(this.addr,t)}function h0(n,e){let t=vs(e,this.size,4);n.uniform4fv(this.addr,t)}function d0(n,e){let t=vs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function u0(n,e){let t=vs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function f0(n,e){let t=vs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function p0(n,e){n.uniform1iv(this.addr,e)}function m0(n,e){n.uniform2iv(this.addr,e)}function g0(n,e){n.uniform3iv(this.addr,e)}function x0(n,e){n.uniform4iv(this.addr,e)}function _0(n,e){n.uniform1uiv(this.addr,e)}function y0(n,e){n.uniform2uiv(this.addr,e)}function v0(n,e){n.uniform3uiv(this.addr,e)}function E0(n,e){n.uniform4uiv(this.addr,e)}function M0(n,e,t){let i=this.cache,s=e.length,r=So(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||zh,r[a])}function w0(n,e,t){let i=this.cache,s=e.length,r=So(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wh,r[a])}function S0(n,e,t){let i=this.cache,s=e.length,r=So(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Xh,r[a])}function b0(n,e,t){let i=this.cache,s=e.length,r=So(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Vh,r[a])}function T0(n){switch(n){case 5126:return a0;case 35664:return c0;case 35665:return l0;case 35666:return h0;case 35674:return d0;case 35675:return u0;case 35676:return f0;case 5124:case 35670:return p0;case 35667:case 35671:return m0;case 35668:case 35672:return g0;case 35669:case 35673:return x0;case 5125:return _0;case 36294:return y0;case 36295:return v0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}var Wa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=o0(t.type)}},Xa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}},qa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ba=/(\w+)(\])?(\[|\.)?/g;function sh(n,e){n.seq.push(e),n.map[e.id]=e}function R0(n,e,t){let i=n.name,s=i.length;for(ba.lastIndex=0;;){let r=ba.exec(i),a=ba.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){sh(t,l===void 0?new Wa(o,n,e):new Xa(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new qa(o),sh(t,d)),t=d}}}var ls=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);R0(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function rh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var A0=37297,C0=0;function P0(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function L0(n){let e=ht.getPrimaries(ht.workingColorSpace),t=ht.getPrimaries(n),i;switch(e===t?i="":e===Jr&&t===Zr?i="LinearDisplayP3ToLinearSRGB":e===Zr&&t===Jr&&(i="LinearSRGBToLinearDisplayP3"),n){case Bn:case wo:return[i,"LinearTransferOETF"];case dt:case wc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function oh(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+P0(n.getShaderSource(e),a)}else return s}function I0(n,e){let t=L0(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function D0(n,e){let t;switch(e){case Kd:t="Linear";break;case jd:t="Reinhard";break;case Qd:t="OptimizedCineon";break;case nr:t="ACESFilmic";break;case tu:t="AgX";break;case eu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function U0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(os).join(`
`)}function H0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(os).join(`
`)}function N0(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function O0(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function os(n){return n!==""}function ah(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ch(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var F0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ya(n){return n.replace(F0,k0)}var B0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function k0(n,e){let t=Ke[e];if(t===void 0){let i=B0.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ya(t)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lh(n){return n.replace(z0,G0)}function G0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function V0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===bd?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Hn&&(e="SHADOWMAP_TYPE_VSM"),e}function W0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case hs:case ds:e="ENVMAP_TYPE_CUBE";break;case Mo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function X0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ds&&(e="ENVMAP_MODE_REFRACTION"),e}function q0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case bh:e="ENVMAP_BLENDING_MULTIPLY";break;case Jd:e="ENVMAP_BLENDING_MIX";break;case $d:e="ENVMAP_BLENDING_ADD";break}return e}function Y0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Z0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=V0(t),l=W0(t),h=X0(t),d=q0(t),f=Y0(t),u=t.isWebGL2?"":U0(t),g=H0(t),_=N0(r),m=s.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(os).join(`
`),p.length>0&&(p+=`
`),y=[u,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(os).join(`
`),y.length>0&&(y+=`
`)):(p=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(os).join(`
`),y=[u,hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==jn?"#define TONE_MAPPING":"",t.toneMapping!==jn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==jn?D0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,I0("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(os).join(`
`)),a=Ya(a),a=ah(a,t),a=ch(a,t),o=Ya(o),o=ah(o,t),o=ch(o,t),a=lh(a),o=lh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Cl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let w=x+p+a,P=x+y+o,S=rh(s,s.VERTEX_SHADER,w),A=rh(s,s.FRAGMENT_SHADER,P);s.attachShader(m,S),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(J){if(n.debug.checkShaderErrors){let le=s.getProgramInfoLog(m).trim(),N=s.getShaderInfoLog(S).trim(),F=s.getShaderInfoLog(A).trim(),W=!0,te=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,S,A);else{let j=oh(s,S,"vertex"),Z=oh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+le+`
`+j+`
`+Z)}else le!==""?console.warn("THREE.WebGLProgram: Program Info Log:",le):(N===""||F==="")&&(te=!1);te&&(J.diagnostics={runnable:W,programLog:le,vertexShader:{log:N,prefix:p},fragmentShader:{log:F,prefix:y}})}s.deleteShader(S),s.deleteShader(A),E=new ls(s,m),b=O0(s,m)}let E;this.getUniforms=function(){return E===void 0&&B(this),E};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(m,A0)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C0++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=A,this}var J0=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Ja(e),t.set(e,i)),i}},Ja=class{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}};function $0(n,e,t,i,s,r,a){let o=new Ks,c=new Za,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return E===0?"uv":`uv${E}`}function m(E,b,k,J,le){let N=J.fog,F=le.geometry,W=E.isMeshStandardMaterial?J.environment:null,te=(E.isMeshStandardMaterial?t:e).get(E.envMap||W),j=te&&te.mapping===Mo?te.image.height:null,Z=g[E.type];E.precision!==null&&(u=s.getMaxPrecision(E.precision),u!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",u,"instead."));let oe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=oe!==void 0?oe.length:0,_e=0;F.morphAttributes.position!==void 0&&(_e=1),F.morphAttributes.normal!==void 0&&(_e=2),F.morphAttributes.color!==void 0&&(_e=3);let Y,se,ve,ee;if(Z){let Ft=Rn[Z];Y=Ft.vertexShader,se=Ft.fragmentShader}else Y=E.vertexShader,se=E.fragmentShader,c.update(E),ve=c.getVertexShaderID(E),ee=c.getFragmentShaderID(E);let O=n.getRenderTarget(),K=le.isInstancedMesh===!0,X=le.isBatchedMesh===!0,ne=!!E.map,Ae=!!E.matcap,z=!!te,Be=!!E.aoMap,be=!!E.lightMap,xe=!!E.bumpMap,Ee=!!E.normalMap,Ye=!!E.displacementMap,ke=!!E.emissiveMap,R=!!E.metalnessMap,M=!!E.roughnessMap,q=E.anisotropy>0,fe=E.clearcoat>0,ie=E.iridescence>0,he=E.sheen>0,Ie=E.transmission>0,ge=q&&!!E.anisotropyMap,Le=fe&&!!E.clearcoatMap,Oe=fe&&!!E.clearcoatNormalMap,Ve=fe&&!!E.clearcoatRoughnessMap,pe=ie&&!!E.iridescenceMap,H=ie&&!!E.iridescenceThicknessMap,Q=he&&!!E.sheenColorMap,ce=he&&!!E.sheenRoughnessMap,me=!!E.specularMap,de=!!E.specularColorMap,Pe=!!E.specularIntensityMap,He=Ie&&!!E.transmissionMap,Xe=Ie&&!!E.thicknessMap,Ue=!!E.gradientMap,ue=!!E.alphaMap,U=E.alphaTest>0,ye=!!E.alphaHash,Me=!!E.extensions,Fe=!!F.attributes.uv1,Ge=!!F.attributes.uv2,ot=!!F.attributes.uv3,at=jn;return E.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(at=n.toneMapping),{isWebGL2:h,shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:Y,fragmentShader:se,defines:E.defines,customVertexShaderID:ve,customFragmentShaderID:ee,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:u,batching:X,instancing:K,instancingColor:K&&le.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Bn,map:ne,matcap:Ae,envMap:z,envMapMode:z&&te.mapping,envMapCubeUVHeight:j,aoMap:Be,lightMap:be,bumpMap:xe,normalMap:Ee,displacementMap:f&&Ye,emissiveMap:ke,normalMapObjectSpace:Ee&&E.normalMapType===fu,normalMapTangentSpace:Ee&&E.normalMapType===Hh,metalnessMap:R,roughnessMap:M,anisotropy:q,anisotropyMap:ge,clearcoat:fe,clearcoatMap:Le,clearcoatNormalMap:Oe,clearcoatRoughnessMap:Ve,iridescence:ie,iridescenceMap:pe,iridescenceThicknessMap:H,sheen:he,sheenColorMap:Q,sheenRoughnessMap:ce,specularMap:me,specularColorMap:de,specularIntensityMap:Pe,transmission:Ie,transmissionMap:He,thicknessMap:Xe,gradientMap:Ue,opaque:E.transparent===!1&&E.blending===as,alphaMap:ue,alphaTest:U,alphaHash:ye,combine:E.combine,mapUv:ne&&_(E.map.channel),aoMapUv:Be&&_(E.aoMap.channel),lightMapUv:be&&_(E.lightMap.channel),bumpMapUv:xe&&_(E.bumpMap.channel),normalMapUv:Ee&&_(E.normalMap.channel),displacementMapUv:Ye&&_(E.displacementMap.channel),emissiveMapUv:ke&&_(E.emissiveMap.channel),metalnessMapUv:R&&_(E.metalnessMap.channel),roughnessMapUv:M&&_(E.roughnessMap.channel),anisotropyMapUv:ge&&_(E.anisotropyMap.channel),clearcoatMapUv:Le&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Oe&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:H&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:ce&&_(E.sheenRoughnessMap.channel),specularMapUv:me&&_(E.specularMap.channel),specularColorMapUv:de&&_(E.specularColorMap.channel),specularIntensityMapUv:Pe&&_(E.specularIntensityMap.channel),transmissionMapUv:He&&_(E.transmissionMap.channel),thicknessMapUv:Xe&&_(E.thicknessMap.channel),alphaMapUv:ue&&_(E.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Ee||q),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Fe,vertexUv2s:Ge,vertexUv3s:ot,pointsUvs:le.isPoints===!0&&!!F.attributes.uv&&(ne||ue),fog:!!N,useFog:E.fog===!0,fogExp2:N&&N.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:le.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:_e,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,useLegacyLights:n._useLegacyLights,decodeVideoTexture:ne&&E.map.isVideoTexture===!0&&ht.getTransfer(E.map.colorSpace)===mt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rt,flipSided:E.side===Wt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:Me&&E.extensions.derivatives===!0,extensionFragDepth:Me&&E.extensions.fragDepth===!0,extensionDrawBuffers:Me&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:Me&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Me&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function p(E){let b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(let k in E.defines)b.push(k),b.push(E.defines[k]);return E.isRawShaderMaterial===!1&&(y(b,E),x(b,E),b.push(n.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function y(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function x(E,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),E.push(o.mask)}function w(E){let b=g[E.type],k;if(b){let J=Rn[b];k=Fu.clone(J.uniforms)}else k=E.uniforms;return k}function P(E,b){let k;for(let J=0,le=l.length;J<le;J++){let N=l[J];if(N.cacheKey===b){k=N,++k.usedTimes;break}}return k===void 0&&(k=new Z0(n,b,E,r),l.push(k)),k}function S(E){if(--E.usedTimes===0){let b=l.indexOf(E);l[b]=l[l.length-1],l.pop(),E.destroy()}}function A(E){c.remove(E)}function B(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:P,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:B}}function K0(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function j0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function uh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,f,u,g,_,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),e++,p}function o(d,f,u,g,_,m){let p=a(d,f,u,g,_,m);u.transmission>0?i.push(p):u.transparent===!0?s.push(p):t.push(p)}function c(d,f,u,g,_,m){let p=a(d,f,u,g,_,m);u.transmission>0?i.unshift(p):u.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||j0),i.length>1&&i.sort(f||dh),s.length>1&&s.sort(f||dh)}function h(){for(let d=e,f=n.length;d<f;d++){let u=n[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Q0(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new uh,n.set(i,[a])):s>=r.length?(a=new uh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function eg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ze};break;case"SpotLight":t={position:new I,direction:new I,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":t={color:new Ze,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function tg(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ng=0;function ig(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sg(n,e){let t=new eg,i=tg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Et,o=new Et;function c(h,d){let f=0,u=0,g=0;for(let J=0;J<9;J++)s.probe[J].set(0,0,0);let _=0,m=0,p=0,y=0,x=0,w=0,P=0,S=0,A=0,B=0,E=0;h.sort(ig);let b=d===!0?Math.PI:1;for(let J=0,le=h.length;J<le;J++){let N=h[J],F=N.color,W=N.intensity,te=N.distance,j=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=F.r*W*b,u+=F.g*W*b,g+=F.b*W*b;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(N.sh.coefficients[Z],W);E++}else if(N.isDirectionalLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity*b),N.castShadow){let oe=N.shadow,$=i.get(N);$.shadowBias=oe.bias,$.shadowNormalBias=oe.normalBias,$.shadowRadius=oe.radius,$.shadowMapSize=oe.mapSize,s.directionalShadow[_]=$,s.directionalShadowMap[_]=j,s.directionalShadowMatrix[_]=N.shadow.matrix,w++}s.directional[_]=Z,_++}else if(N.isSpotLight){let Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(F).multiplyScalar(W*b),Z.distance=te,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,s.spot[p]=Z;let oe=N.shadow;if(N.map&&(s.spotLightMap[A]=N.map,A++,oe.updateMatrices(N),N.castShadow&&B++),s.spotLightMatrix[p]=oe.matrix,N.castShadow){let $=i.get(N);$.shadowBias=oe.bias,$.shadowNormalBias=oe.normalBias,$.shadowRadius=oe.radius,$.shadowMapSize=oe.mapSize,s.spotShadow[p]=$,s.spotShadowMap[p]=j,S++}p++}else if(N.isRectAreaLight){let Z=t.get(N);Z.color.copy(F).multiplyScalar(W),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),s.rectArea[y]=Z,y++}else if(N.isPointLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity*b),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let oe=N.shadow,$=i.get(N);$.shadowBias=oe.bias,$.shadowNormalBias=oe.normalBias,$.shadowRadius=oe.radius,$.shadowMapSize=oe.mapSize,$.shadowCameraNear=oe.camera.near,$.shadowCameraFar=oe.camera.far,s.pointShadow[m]=$,s.pointShadowMap[m]=j,s.pointShadowMatrix[m]=N.shadow.matrix,P++}s.point[m]=Z,m++}else if(N.isHemisphereLight){let Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(W*b),Z.groundColor.copy(N.groundColor).multiplyScalar(W*b),s.hemi[x]=Z,x++}}y>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_FLOAT_1,s.rectAreaLTC2=Ce.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Ce.LTC_HALF_1,s.rectAreaLTC2=Ce.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=u,s.ambient[2]=g;let k=s.hash;(k.directionalLength!==_||k.pointLength!==m||k.spotLength!==p||k.rectAreaLength!==y||k.hemiLength!==x||k.numDirectionalShadows!==w||k.numPointShadows!==P||k.numSpotShadows!==S||k.numSpotMaps!==A||k.numLightProbes!==E)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=w,s.directionalShadowMap.length=w,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=S,s.spotShadowMap.length=S,s.directionalShadowMatrix.length=w,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=S+A-B,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=E,k.directionalLength=_,k.pointLength=m,k.spotLength=p,k.rectAreaLength=y,k.hemiLength=x,k.numDirectionalShadows=w,k.numPointShadows=P,k.numSpotShadows=S,k.numSpotMaps=A,k.numLightProbes=E,s.version=ng++)}function l(h,d){let f=0,u=0,g=0,_=0,m=0,p=d.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let w=h[y];if(w.isDirectionalLight){let P=s.directional[f];P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),f++}else if(w.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(w.isRectAreaLight){let P=s.rectArea[_];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(p),o.identity(),a.copy(w.matrixWorld),a.premultiply(p),o.extractRotation(a),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){let P=s.point[u];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(p),u++}else if(w.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function fh(n,e){let t=new sg(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function c(d){t.setup(i,d)}function l(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function rg(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new fh(n,e),t.set(r,[c])):a>=o.length?(c=new fh(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var $a=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ka=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ag=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function cg(n,e,t){let i=new js,s=new ae,r=new ae,a=new vt,o=new $a({depthPacking:uu}),c=new Ka,l={},h=t.maxTextureSize,d={[ti]:Wt,[Wt]:ti,[rt]:rt},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:og,fragmentShader:ag}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Bt;g.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new L(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(S,A,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let E=n.getRenderTarget(),b=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),J=n.state;J.setBlending(Kn),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let le=p!==Hn&&this.type===Hn,N=p===Hn&&this.type!==Hn;for(let F=0,W=S.length;F<W;F++){let te=S[F],j=te.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let Z=j.getFrameExtents();if(s.multiply(Z),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,j.mapSize.y=r.y)),j.map===null||le===!0||N===!0){let $=this.type!==Hn?{minFilter:Yt,magFilter:Yt}:{};j.map!==null&&j.map.dispose(),j.map=new kn(s.x,s.y,$),j.map.texture.name=te.name+".shadowMap",j.camera.updateProjectionMatrix()}n.setRenderTarget(j.map),n.clear();let oe=j.getViewportCount();for(let $=0;$<oe;$++){let _e=j.getViewport($);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),J.viewport(a),j.updateMatrices(te,$),i=j.getFrustum(),w(A,B,j.camera,te,this.type)}j.isPointLightShadow!==!0&&this.type===Hn&&y(j,B),j.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,b,k)};function y(S,A){let B=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,u.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,B,f,_,null),u.uniforms.shadow_pass.value=S.mapPass.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,B,u,_,null)}function x(S,A,B,E){let b=null,k=B.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(k!==void 0)b=k;else if(b=B.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let J=b.uuid,le=A.uuid,N=l[J];N===void 0&&(N={},l[J]=N);let F=N[le];F===void 0&&(F=b.clone(),N[le]=F,A.addEventListener("dispose",P)),b=F}if(b.visible=A.visible,b.wireframe=A.wireframe,E===Hn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:d[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let J=n.properties.get(b);J.light=B}return b}function w(S,A,B,E,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===Hn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld);let le=e.update(S),N=S.material;if(Array.isArray(N)){let F=le.groups;for(let W=0,te=F.length;W<te;W++){let j=F[W],Z=N[j.materialIndex];if(Z&&Z.visible){let oe=x(S,Z,E,b);S.onBeforeShadow(n,S,A,B,le,oe,j),n.renderBufferDirect(B,null,le,oe,S,j),S.onAfterShadow(n,S,A,B,le,oe,j)}}}else if(N.visible){let F=x(S,N,E,b);S.onBeforeShadow(n,S,A,B,le,F,null),n.renderBufferDirect(B,null,le,F,S,null),S.onAfterShadow(n,S,A,B,le,F,null)}}let J=S.children;for(let le=0,N=J.length;le<N;le++)w(J[le],A,B,E,b)}function P(S){S.target.removeEventListener("dispose",P);for(let B in l){let E=l[B],b=S.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}function lg(n,e,t){let i=t.isWebGL2;function s(){let U=!1,ye=new vt,Me=null,Fe=new vt(0,0,0,0);return{setMask:function(Ge){Me!==Ge&&!U&&(n.colorMask(Ge,Ge,Ge,Ge),Me=Ge)},setLocked:function(Ge){U=Ge},setClear:function(Ge,ot,at,Rt,Ft){Ft===!0&&(Ge*=Rt,ot*=Rt,at*=Rt),ye.set(Ge,ot,at,Rt),Fe.equals(ye)===!1&&(n.clearColor(Ge,ot,at,Rt),Fe.copy(ye))},reset:function(){U=!1,Me=null,Fe.set(-1,0,0,0)}}}function r(){let U=!1,ye=null,Me=null,Fe=null;return{setTest:function(Ge){Ge?X(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(Ge){ye!==Ge&&!U&&(n.depthMask(Ge),ye=Ge)},setFunc:function(Ge){if(Me!==Ge){switch(Ge){case Gd:n.depthFunc(n.NEVER);break;case Vd:n.depthFunc(n.ALWAYS);break;case Wd:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case Xd:n.depthFunc(n.EQUAL);break;case qd:n.depthFunc(n.GEQUAL);break;case Yd:n.depthFunc(n.GREATER);break;case Zd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Ge}},setLocked:function(Ge){U=Ge},setClear:function(Ge){Fe!==Ge&&(n.clearDepth(Ge),Fe=Ge)},reset:function(){U=!1,ye=null,Me=null,Fe=null}}}function a(){let U=!1,ye=null,Me=null,Fe=null,Ge=null,ot=null,at=null,Rt=null,Ft=null;return{setTest:function(ct){U||(ct?X(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(ct){ye!==ct&&!U&&(n.stencilMask(ct),ye=ct)},setFunc:function(ct,Ut,jt){(Me!==ct||Fe!==Ut||Ge!==jt)&&(n.stencilFunc(ct,Ut,jt),Me=ct,Fe=Ut,Ge=jt)},setOp:function(ct,Ut,jt){(ot!==ct||at!==Ut||Rt!==jt)&&(n.stencilOp(ct,Ut,jt),ot=ct,at=Ut,Rt=jt)},setLocked:function(ct){U=ct},setClear:function(ct){Ft!==ct&&(n.clearStencil(ct),Ft=ct)},reset:function(){U=!1,ye=null,Me=null,Fe=null,Ge=null,ot=null,at=null,Rt=null,Ft=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,d=new WeakMap,f={},u={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,w=null,P=null,S=null,A=null,B=null,E=new Ze(0,0,0),b=0,k=!1,J=null,le=null,N=null,F=null,W=null,te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,Z=0,oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(oe)[1]),j=Z>=1):oe.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),j=Z>=2);let $=null,_e={},Y=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),ve=new vt().fromArray(Y),ee=new vt().fromArray(se);function O(U,ye,Me,Fe){let Ge=new Uint8Array(4),ot=n.createTexture();n.bindTexture(U,ot),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let at=0;at<Me;at++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(ye,0,n.RGBA,1,1,Fe,0,n.RGBA,n.UNSIGNED_BYTE,Ge):n.texImage2D(ye+at,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ge);return ot}let K={};K[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(K[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),X(n.DEPTH_TEST),c.setFunc(Wr),ke(!1),R(Zc),X(n.CULL_FACE),Ee(Kn);function X(U){f[U]!==!0&&(n.enable(U),f[U]=!0)}function ne(U){f[U]!==!1&&(n.disable(U),f[U]=!1)}function Ae(U,ye){return u[U]!==ye?(n.bindFramebuffer(U,ye),u[U]=ye,i&&(U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye)),!0):!1}function z(U,ye){let Me=_,Fe=!1;if(U)if(Me=g.get(ye),Me===void 0&&(Me=[],g.set(ye,Me)),U.isWebGLMultipleRenderTargets){let Ge=U.texture;if(Me.length!==Ge.length||Me[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,at=Ge.length;ot<at;ot++)Me[ot]=n.COLOR_ATTACHMENT0+ot;Me.length=Ge.length,Fe=!0}}else Me[0]!==n.COLOR_ATTACHMENT0&&(Me[0]=n.COLOR_ATTACHMENT0,Fe=!0);else Me[0]!==n.BACK&&(Me[0]=n.BACK,Fe=!0);Fe&&(t.isWebGL2?n.drawBuffers(Me):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(Me))}function Be(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let be={[vi]:n.FUNC_ADD,[Rd]:n.FUNC_SUBTRACT,[Ad]:n.FUNC_REVERSE_SUBTRACT};if(i)be[Kc]=n.MIN,be[jc]=n.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(be[Kc]=U.MIN_EXT,be[jc]=U.MAX_EXT)}let xe={[Cd]:n.ZERO,[Pd]:n.ONE,[Ld]:n.SRC_COLOR,[Ia]:n.SRC_ALPHA,[Od]:n.SRC_ALPHA_SATURATE,[Hd]:n.DST_COLOR,[Dd]:n.DST_ALPHA,[Id]:n.ONE_MINUS_SRC_COLOR,[Da]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Ud]:n.ONE_MINUS_DST_ALPHA,[Fd]:n.CONSTANT_COLOR,[Bd]:n.ONE_MINUS_CONSTANT_COLOR,[kd]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ee(U,ye,Me,Fe,Ge,ot,at,Rt,Ft,ct){if(U===Kn){p===!0&&(ne(n.BLEND),p=!1);return}if(p===!1&&(X(n.BLEND),p=!0),U!==Td){if(U!==y||ct!==k){if((x!==vi||S!==vi)&&(n.blendEquation(n.FUNC_ADD),x=vi,S=vi),ct)switch(U){case as:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case Jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Jc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case $c:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,P=null,A=null,B=null,E.set(0,0,0),b=0,y=U,k=ct}return}Ge=Ge||ye,ot=ot||Me,at=at||Fe,(ye!==x||Ge!==S)&&(n.blendEquationSeparate(be[ye],be[Ge]),x=ye,S=Ge),(Me!==w||Fe!==P||ot!==A||at!==B)&&(n.blendFuncSeparate(xe[Me],xe[Fe],xe[ot],xe[at]),w=Me,P=Fe,A=ot,B=at),(Rt.equals(E)===!1||Ft!==b)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Ft),E.copy(Rt),b=Ft),y=U,k=!1}function Ye(U,ye){U.side===rt?ne(n.CULL_FACE):X(n.CULL_FACE);let Me=U.side===Wt;ye&&(Me=!Me),ke(Me),U.blending===as&&U.transparent===!1?Ee(Kn):Ee(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);let Fe=U.stencilWrite;l.setTest(Fe),Fe&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),q(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?X(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ke(U){J!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),J=U)}function R(U){U!==wd?(X(n.CULL_FACE),U!==le&&(U===Zc?n.cullFace(n.BACK):U===Sd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),le=U}function M(U){U!==N&&(j&&n.lineWidth(U),N=U)}function q(U,ye,Me){U?(X(n.POLYGON_OFFSET_FILL),(F!==ye||W!==Me)&&(n.polygonOffset(ye,Me),F=ye,W=Me)):ne(n.POLYGON_OFFSET_FILL)}function fe(U){U?X(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function ie(U){U===void 0&&(U=n.TEXTURE0+te-1),$!==U&&(n.activeTexture(U),$=U)}function he(U,ye,Me){Me===void 0&&($===null?Me=n.TEXTURE0+te-1:Me=$);let Fe=_e[Me];Fe===void 0&&(Fe={type:void 0,texture:void 0},_e[Me]=Fe),(Fe.type!==U||Fe.texture!==ye)&&($!==Me&&(n.activeTexture(Me),$=Me),n.bindTexture(U,ye||K[U]),Fe.type=U,Fe.texture=ye)}function Ie(){let U=_e[$];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ge(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Oe(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ve(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function H(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(U){ve.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ve.copy(U))}function He(U){ee.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),ee.copy(U))}function Xe(U,ye){let Me=d.get(ye);Me===void 0&&(Me=new WeakMap,d.set(ye,Me));let Fe=Me.get(U);Fe===void 0&&(Fe=n.getUniformBlockIndex(ye,U.name),Me.set(U,Fe))}function Ue(U,ye){let Fe=d.get(ye).get(U);h.get(ye)!==Fe&&(n.uniformBlockBinding(ye,Fe,U.__bindingPointIndex),h.set(ye,Fe))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},$=null,_e={},u={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,w=null,P=null,S=null,A=null,B=null,E=new Ze(0,0,0),b=0,k=!1,J=null,le=null,N=null,F=null,W=null,ve.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:X,disable:ne,bindFramebuffer:Ae,drawBuffers:z,useProgram:Be,setBlending:Ee,setMaterial:Ye,setFlipSided:ke,setCullFace:R,setLineWidth:M,setPolygonOffset:q,setScissorTest:fe,activeTexture:ie,bindTexture:he,unbindTexture:Ie,compressedTexImage2D:ge,compressedTexImage3D:Le,texImage2D:me,texImage3D:de,updateUBOMapping:Xe,uniformBlockBinding:Ue,texStorage2D:Q,texStorage3D:ce,texSubImage2D:Oe,texSubImage3D:Ve,compressedTexSubImage2D:pe,compressedTexSubImage3D:H,scissor:Pe,viewport:He,reset:ue}}function hg(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return u?new OffscreenCanvas(R,M):jr("canvas")}function _(R,M,q,fe){let ie=1;if((R.width>fe||R.height>fe)&&(ie=fe/Math.max(R.width,R.height)),ie<1||M===!0)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap){let he=M?Ba:Math.floor,Ie=he(ie*R.width),ge=he(ie*R.height);d===void 0&&(d=g(Ie,ge));let Le=q?g(Ie,ge):d;return Le.width=Ie,Le.height=ge,Le.getContext("2d").drawImage(R,0,0,Ie,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+R.width+"x"+R.height+") to ("+Ie+"x"+ge+")."),Le}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+R.width+"x"+R.height+")."),R;return R}function m(R){return Pl(R.width)&&Pl(R.height)}function p(R){return o?!1:R.wrapS!==En||R.wrapT!==En||R.minFilter!==Yt&&R.minFilter!==hn}function y(R,M){return R.generateMipmaps&&M&&R.minFilter!==Yt&&R.minFilter!==hn}function x(R){n.generateMipmap(R)}function w(R,M,q,fe,ie=!1){if(o===!1)return M;if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let he=M;if(M===n.RED&&(q===n.FLOAT&&(he=n.R32F),q===n.HALF_FLOAT&&(he=n.R16F),q===n.UNSIGNED_BYTE&&(he=n.R8)),M===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(he=n.R8UI),q===n.UNSIGNED_SHORT&&(he=n.R16UI),q===n.UNSIGNED_INT&&(he=n.R32UI),q===n.BYTE&&(he=n.R8I),q===n.SHORT&&(he=n.R16I),q===n.INT&&(he=n.R32I)),M===n.RG&&(q===n.FLOAT&&(he=n.RG32F),q===n.HALF_FLOAT&&(he=n.RG16F),q===n.UNSIGNED_BYTE&&(he=n.RG8)),M===n.RGBA){let Ie=ie?Yr:ht.getTransfer(fe);q===n.FLOAT&&(he=n.RGBA32F),q===n.HALF_FLOAT&&(he=n.RGBA16F),q===n.UNSIGNED_BYTE&&(he=Ie===mt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function P(R,M,q){return y(R,q)===!0||R.isFramebufferTexture&&R.minFilter!==Yt&&R.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function S(R){return R===Yt||R===Qc||R===Jo?n.NEAREST:n.LINEAR}function A(R){let M=R.target;M.removeEventListener("dispose",A),E(M),M.isVideoTexture&&h.delete(M)}function B(R){let M=R.target;M.removeEventListener("dispose",B),k(M)}function E(R){let M=i.get(R);if(M.__webglInit===void 0)return;let q=R.source,fe=f.get(q);if(fe){let ie=fe[M.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(R),Object.keys(fe).length===0&&f.delete(q)}i.remove(R)}function b(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let q=R.source,fe=f.get(q);delete fe[M.__cacheKey],a.memory.textures--}function k(R){let M=R.texture,q=i.get(R),fe=i.get(M);if(fe.__webglTexture!==void 0&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(q.__webglFramebuffer[ie]))for(let he=0;he<q.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(q.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(q.__webglFramebuffer[ie]);q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer[ie])}else{if(Array.isArray(q.__webglFramebuffer))for(let ie=0;ie<q.__webglFramebuffer.length;ie++)n.deleteFramebuffer(q.__webglFramebuffer[ie]);else n.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&n.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&n.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let ie=0;ie<q.__webglColorRenderbuffer.length;ie++)q.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(q.__webglColorRenderbuffer[ie]);q.__webglDepthRenderbuffer&&n.deleteRenderbuffer(q.__webglDepthRenderbuffer)}if(R.isWebGLMultipleRenderTargets)for(let ie=0,he=M.length;ie<he;ie++){let Ie=i.get(M[ie]);Ie.__webglTexture&&(n.deleteTexture(Ie.__webglTexture),a.memory.textures--),i.remove(M[ie])}i.remove(M),i.remove(R)}let J=0;function le(){J=0}function N(){let R=J;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),J+=1,R}function F(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function W(R,M){let q=i.get(R);if(R.isVideoTexture&&Ye(R),R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){let fe=R.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(q,R,M);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+M)}function te(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ve(q,R,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+M)}function j(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ve(q,R,M);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+M)}function Z(R,M){let q=i.get(R);if(R.version>0&&q.__version!==R.version){ee(q,R,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+M)}let oe={[Zs]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},$={[Yt]:n.NEAREST,[Qc]:n.NEAREST_MIPMAP_NEAREST,[Jo]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[nu]:n.LINEAR_MIPMAP_NEAREST,[Js]:n.LINEAR_MIPMAP_LINEAR},_e={[pu]:n.NEVER,[vu]:n.ALWAYS,[mu]:n.LESS,[Nh]:n.LEQUAL,[gu]:n.EQUAL,[yu]:n.GEQUAL,[xu]:n.GREATER,[_u]:n.NOTEQUAL};function Y(R,M,q){if(q?(n.texParameteri(R,n.TEXTURE_WRAP_S,oe[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,oe[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,oe[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,$[M.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,$[M.minFilter])):(n.texParameteri(R,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(R,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(M.wrapS!==En||M.wrapT!==En)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(R,n.TEXTURE_MAG_FILTER,S(M.magFilter)),n.texParameteri(R,n.TEXTURE_MIN_FILTER,S(M.minFilter)),M.minFilter!==Yt&&M.minFilter!==hn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,_e[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let fe=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===Yt||M.minFilter!==Jo&&M.minFilter!==Js||M.type===$n&&e.has("OES_texture_float_linear")===!1||o===!1&&M.type===$s&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||i.get(M).__currentAnisotropy)&&(n.texParameterf(R,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy)}}function se(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",A));let fe=M.source,ie=f.get(fe);ie===void 0&&(ie={},f.set(fe,ie));let he=F(M);if(he!==R.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[he].usedTimes++;let Ie=ie[R.__cacheKey];Ie!==void 0&&(ie[R.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(M)),R.__cacheKey=he,R.__webglTexture=ie[he].texture}return q}function ve(R,M,q){let fe=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(fe=n.TEXTURE_3D);let ie=se(R,M),he=M.source;t.bindTexture(fe,R.__webglTexture,n.TEXTURE0+q);let Ie=i.get(he);if(he.version!==Ie.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let ge=ht.getPrimaries(ht.workingColorSpace),Le=M.colorSpace===dn?null:ht.getPrimaries(M.colorSpace),Oe=M.colorSpace===dn||ge===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let Ve=p(M)&&m(M.image)===!1,pe=_(M.image,Ve,!1,s.maxTextureSize);pe=ke(M,pe);let H=m(pe)||o,Q=r.convert(M.format,M.colorSpace),ce=r.convert(M.type),me=w(M.internalFormat,Q,ce,M.colorSpace,M.isVideoTexture);Y(fe,M,H);let de,Pe=M.mipmaps,He=o&&M.isVideoTexture!==!0&&me!==Dh,Xe=Ie.__version===void 0||ie===!0,Ue=P(M,pe,H);if(M.isDepthTexture)me=n.DEPTH_COMPONENT,o?M.type===$n?me=n.DEPTH_COMPONENT32F:M.type===Jn?me=n.DEPTH_COMPONENT24:M.type===wi?me=n.DEPTH24_STENCIL8:me=n.DEPTH_COMPONENT16:M.type===$n&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Si&&me===n.DEPTH_COMPONENT&&M.type!==Mc&&M.type!==Jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=Jn,ce=r.convert(M.type)),M.format===us&&me===n.DEPTH_COMPONENT&&(me=n.DEPTH_STENCIL,M.type!==wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=wi,ce=r.convert(M.type))),Xe&&(He?t.texStorage2D(n.TEXTURE_2D,1,me,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,me,pe.width,pe.height,0,Q,ce,null));else if(M.isDataTexture)if(Pe.length>0&&H){He&&Xe&&t.texStorage2D(n.TEXTURE_2D,Ue,me,Pe[0].width,Pe[0].height);for(let ue=0,U=Pe.length;ue<U;ue++)de=Pe[ue],He?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,de.width,de.height,Q,ce,de.data):t.texImage2D(n.TEXTURE_2D,ue,me,de.width,de.height,0,Q,ce,de.data);M.generateMipmaps=!1}else He?(Xe&&t.texStorage2D(n.TEXTURE_2D,Ue,me,pe.width,pe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Q,ce,pe.data)):t.texImage2D(n.TEXTURE_2D,0,me,pe.width,pe.height,0,Q,ce,pe.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){He&&Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,me,Pe[0].width,Pe[0].height,pe.depth);for(let ue=0,U=Pe.length;ue<U;ue++)de=Pe[ue],M.format!==Mn?Q!==null?He?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,de.width,de.height,pe.depth,Q,de.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,me,de.width,de.height,pe.depth,0,de.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,de.width,de.height,pe.depth,Q,ce,de.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,me,de.width,de.height,pe.depth,0,Q,ce,de.data)}else{He&&Xe&&t.texStorage2D(n.TEXTURE_2D,Ue,me,Pe[0].width,Pe[0].height);for(let ue=0,U=Pe.length;ue<U;ue++)de=Pe[ue],M.format!==Mn?Q!==null?He?t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,de.width,de.height,Q,de.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,me,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,de.width,de.height,Q,ce,de.data):t.texImage2D(n.TEXTURE_2D,ue,me,de.width,de.height,0,Q,ce,de.data)}else if(M.isDataArrayTexture)He?(Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,me,pe.width,pe.height,pe.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Q,ce,pe.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,me,pe.width,pe.height,pe.depth,0,Q,ce,pe.data);else if(M.isData3DTexture)He?(Xe&&t.texStorage3D(n.TEXTURE_3D,Ue,me,pe.width,pe.height,pe.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Q,ce,pe.data)):t.texImage3D(n.TEXTURE_3D,0,me,pe.width,pe.height,pe.depth,0,Q,ce,pe.data);else if(M.isFramebufferTexture){if(Xe)if(He)t.texStorage2D(n.TEXTURE_2D,Ue,me,pe.width,pe.height);else{let ue=pe.width,U=pe.height;for(let ye=0;ye<Ue;ye++)t.texImage2D(n.TEXTURE_2D,ye,me,ue,U,0,Q,ce,null),ue>>=1,U>>=1}}else if(Pe.length>0&&H){He&&Xe&&t.texStorage2D(n.TEXTURE_2D,Ue,me,Pe[0].width,Pe[0].height);for(let ue=0,U=Pe.length;ue<U;ue++)de=Pe[ue],He?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Q,ce,de):t.texImage2D(n.TEXTURE_2D,ue,me,Q,ce,de);M.generateMipmaps=!1}else He?(Xe&&t.texStorage2D(n.TEXTURE_2D,Ue,me,pe.width,pe.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,Q,ce,pe)):t.texImage2D(n.TEXTURE_2D,0,me,Q,ce,pe);y(M,H)&&x(fe),Ie.__version=he.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function ee(R,M,q){if(M.image.length!==6)return;let fe=se(R,M),ie=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+q);let he=i.get(ie);if(ie.version!==he.__version||fe===!0){t.activeTexture(n.TEXTURE0+q);let Ie=ht.getPrimaries(ht.workingColorSpace),ge=M.colorSpace===dn?null:ht.getPrimaries(M.colorSpace),Le=M.colorSpace===dn||Ie===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Oe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ve=M.image[0]&&M.image[0].isDataTexture,pe=[];for(let ue=0;ue<6;ue++)!Oe&&!Ve?pe[ue]=_(M.image[ue],!1,!0,s.maxCubemapSize):pe[ue]=Ve?M.image[ue].image:M.image[ue],pe[ue]=ke(M,pe[ue]);let H=pe[0],Q=m(H)||o,ce=r.convert(M.format,M.colorSpace),me=r.convert(M.type),de=w(M.internalFormat,ce,me,M.colorSpace),Pe=o&&M.isVideoTexture!==!0,He=he.__version===void 0||fe===!0,Xe=P(M,H,Q);Y(n.TEXTURE_CUBE_MAP,M,Q);let Ue;if(Oe){Pe&&He&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,de,H.width,H.height);for(let ue=0;ue<6;ue++){Ue=pe[ue].mipmaps;for(let U=0;U<Ue.length;U++){let ye=Ue[U];M.format!==Mn?ce!==null?Pe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,0,0,ye.width,ye.height,ce,ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,de,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,0,0,ye.width,ye.height,ce,me,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,de,ye.width,ye.height,0,ce,me,ye.data)}}}else{Ue=M.mipmaps,Pe&&He&&(Ue.length>0&&Xe++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Xe,de,pe[0].width,pe[0].height));for(let ue=0;ue<6;ue++)if(Ve){Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,pe[ue].width,pe[ue].height,ce,me,pe[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,de,pe[ue].width,pe[ue].height,0,ce,me,pe[ue].data);for(let U=0;U<Ue.length;U++){let Me=Ue[U].image[ue].image;Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,0,0,Me.width,Me.height,ce,me,Me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,de,Me.width,Me.height,0,ce,me,Me.data)}}else{Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,ce,me,pe[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,de,ce,me,pe[ue]);for(let U=0;U<Ue.length;U++){let ye=Ue[U];Pe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,0,0,ce,me,ye.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,de,ce,me,ye.image[ue])}}}y(M,Q)&&x(n.TEXTURE_CUBE_MAP),he.__version=ie.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function O(R,M,q,fe,ie,he){let Ie=r.convert(q.format,q.colorSpace),ge=r.convert(q.type),Le=w(q.internalFormat,Ie,ge,q.colorSpace);if(!i.get(M).__hasExternalTextures){let Ve=Math.max(1,M.width>>he),pe=Math.max(1,M.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,Le,Ve,pe,M.depth,0,Ie,ge,null):t.texImage2D(ie,he,Le,Ve,pe,0,Ie,ge,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),Ee(M)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ie,i.get(q).__webglTexture,0,xe(M)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ie,i.get(q).__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(R,M,q){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer&&!M.stencilBuffer){let fe=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(q||Ee(M)){let ie=M.depthTexture;ie&&ie.isDepthTexture&&(ie.type===$n?fe=n.DEPTH_COMPONENT32F:ie.type===Jn&&(fe=n.DEPTH_COMPONENT24));let he=xe(M);Ee(M)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,fe,M.width,M.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,he,fe,M.width,M.height)}else n.renderbufferStorage(n.RENDERBUFFER,fe,M.width,M.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,R)}else if(M.depthBuffer&&M.stencilBuffer){let fe=xe(M);q&&Ee(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,n.DEPTH24_STENCIL8,M.width,M.height):Ee(M)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,n.DEPTH24_STENCIL8,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,R)}else{let fe=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ie=0;ie<fe.length;ie++){let he=fe[ie],Ie=r.convert(he.format,he.colorSpace),ge=r.convert(he.type),Le=w(he.internalFormat,Ie,ge,he.colorSpace),Oe=xe(M);q&&Ee(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Le,M.width,M.height):Ee(M)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Le,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Le,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function X(R,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);let fe=i.get(M.depthTexture).__webglTexture,ie=xe(M);if(M.depthTexture.format===Si)Ee(M)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(M.depthTexture.format===us)Ee(M)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function ne(R){let M=i.get(R),q=R.isWebGLCubeRenderTarget===!0;if(R.depthTexture&&!M.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");X(M.__webglFramebuffer,R)}else if(q){M.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[fe]),M.__webglDepthbuffer[fe]=n.createRenderbuffer(),K(M.__webglDepthbuffer[fe],R,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=n.createRenderbuffer(),K(M.__webglDepthbuffer,R,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(R,M,q){let fe=i.get(R);M!==void 0&&O(fe.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ne(R)}function z(R){let M=R.texture,q=i.get(R),fe=i.get(M);R.addEventListener("dispose",B),R.isWebGLMultipleRenderTargets!==!0&&(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=M.version,a.memory.textures++);let ie=R.isWebGLCubeRenderTarget===!0,he=R.isWebGLMultipleRenderTargets===!0,Ie=m(R)||o;if(ie){q.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(o&&M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer[ge]=[];for(let Le=0;Le<M.mipmaps.length;Le++)q.__webglFramebuffer[ge][Le]=n.createFramebuffer()}else q.__webglFramebuffer[ge]=n.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ge=0;ge<M.mipmaps.length;ge++)q.__webglFramebuffer[ge]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(he)if(s.drawBuffers){let ge=R.texture;for(let Le=0,Oe=ge.length;Le<Oe;Le++){let Ve=i.get(ge[Le]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&R.samples>0&&Ee(R)===!1){let ge=he?M:[M];q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Le=0;Le<ge.length;Le++){let Oe=ge[Le];q.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Le]);let Ve=r.convert(Oe.format,Oe.colorSpace),pe=r.convert(Oe.type),H=w(Oe.internalFormat,Ve,pe,Oe.colorSpace,R.isXRRenderTarget===!0),Q=xe(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,H,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,q.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),K(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Y(n.TEXTURE_CUBE_MAP,M,Ie);for(let ge=0;ge<6;ge++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)O(q.__webglFramebuffer[ge][Le],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Le);else O(q.__webglFramebuffer[ge],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);y(M,Ie)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){let ge=R.texture;for(let Le=0,Oe=ge.length;Le<Oe;Le++){let Ve=ge[Le],pe=i.get(Ve);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),Y(n.TEXTURE_2D,Ve,Ie),O(q.__webglFramebuffer,R,Ve,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),y(Ve,Ie)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let ge=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(o?ge=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ge,fe.__webglTexture),Y(ge,M,Ie),o&&M.mipmaps&&M.mipmaps.length>0)for(let Le=0;Le<M.mipmaps.length;Le++)O(q.__webglFramebuffer[Le],R,M,n.COLOR_ATTACHMENT0,ge,Le);else O(q.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,ge,0);y(M,Ie)&&x(ge),t.unbindTexture()}R.depthBuffer&&ne(R)}function Be(R){let M=m(R)||o,q=R.isWebGLMultipleRenderTargets===!0?R.texture:[R.texture];for(let fe=0,ie=q.length;fe<ie;fe++){let he=q[fe];if(y(he,M)){let Ie=R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ge=i.get(he).__webglTexture;t.bindTexture(Ie,ge),x(Ie),t.unbindTexture()}}}function be(R){if(o&&R.samples>0&&Ee(R)===!1){let M=R.isWebGLMultipleRenderTargets?R.texture:[R.texture],q=R.width,fe=R.height,ie=n.COLOR_BUFFER_BIT,he=[],Ie=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(R),Le=R.isWebGLMultipleRenderTargets===!0;if(Le)for(let Oe=0;Oe<M.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Oe=0;Oe<M.length;Oe++){he.push(n.COLOR_ATTACHMENT0+Oe),R.depthBuffer&&he.push(Ie);let Ve=ge.__ignoreDepthValues!==void 0?ge.__ignoreDepthValues:!1;if(Ve===!1&&(R.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),Le&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Oe]),Ve===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ie]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ie])),Le){let pe=i.get(M[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pe,0)}n.blitFramebuffer(0,0,q,fe,0,0,q,fe,ie,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,he)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let Oe=0;Oe<M.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Oe]);let Ve=i.get(M[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,Ve,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}}function xe(R){return Math.min(s.maxSamples,R.samples)}function Ee(R){let M=i.get(R);return o&&R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ye(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function ke(R,M){let q=R.colorSpace,fe=R.format,ie=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||R.format===Fa||q!==Bn&&q!==dn&&(ht.getTransfer(q)===mt?o===!1?e.has("EXT_sRGB")===!0&&fe===Mn?(R.format=Fa,R.minFilter=hn,R.generateMipmaps=!1):M=Qr.sRGBToLinear(M):(fe!==Mn||ie!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),M}this.allocateTextureUnit=N,this.resetTextureUnits=le,this.setTexture2D=W,this.setTexture2DArray=te,this.setTexture3D=j,this.setTextureCube=Z,this.rebindTextures=Ae,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=O,this.useMultisampledRTT=Ee}function dg(n,e,t){let i=t.isWebGL2;function s(r,a=dn){let o,c=ht.getTransfer(a);if(r===Qn)return n.UNSIGNED_BYTE;if(r===Ah)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Ch)return n.UNSIGNED_SHORT_5_5_5_1;if(r===iu)return n.BYTE;if(r===su)return n.SHORT;if(r===Mc)return n.UNSIGNED_SHORT;if(r===Rh)return n.INT;if(r===Jn)return n.UNSIGNED_INT;if(r===$n)return n.FLOAT;if(r===$s)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ru)return n.ALPHA;if(r===Mn)return n.RGBA;if(r===ou)return n.LUMINANCE;if(r===au)return n.LUMINANCE_ALPHA;if(r===Si)return n.DEPTH_COMPONENT;if(r===us)return n.DEPTH_STENCIL;if(r===Fa)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===cu)return n.RED;if(r===Ph)return n.RED_INTEGER;if(r===lu)return n.RG;if(r===Lh)return n.RG_INTEGER;if(r===Ih)return n.RGBA_INTEGER;if(r===$o||r===Ko||r===jo||r===Qo)if(c===mt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===$o)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===$o)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ko)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===el||r===tl||r===nl||r===il)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===el)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===nl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===il)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Dh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===sl||r===rl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===sl)return c===mt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===rl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ol||r===al||r===cl||r===ll||r===hl||r===dl||r===ul||r===fl||r===pl||r===ml||r===gl||r===xl||r===_l||r===yl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ol)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===al)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===cl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ll)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===hl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===dl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ul)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===fl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===pl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ml)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===gl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===xl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===_l)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===yl)return c===mt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ea||r===vl||r===El)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===ea)return c===mt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===El)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===hu||r===Ml||r===wl||r===Sl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===ea)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Ml)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===wl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Sl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===wi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ja=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lt=class extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qa=class extends ni{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,g=null,_=t.getContextAttributes(),m=null,p=null,y=[],x=[],w=new ae,P=null,S=new Pt;S.layers.enable(1),S.viewport=new vt;let A=new Pt;A.layers.enable(2),A.viewport=new vt;let B=[S,A],E=new ja;E.layers.enable(1),E.layers.enable(2);let b=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let se=y[Y];return se===void 0&&(se=new Xs,y[Y]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Y){let se=y[Y];return se===void 0&&(se=new Xs,y[Y]=se),se.getGripSpace()},this.getHand=function(Y){let se=y[Y];return se===void 0&&(se=new Xs,y[Y]=se),se.getHandSpace()};function J(Y){let se=x.indexOf(Y.inputSource);if(se===-1)return;let ve=y[se];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,l||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function le(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",le),s.removeEventListener("inputsourceschange",N);for(let Y=0;Y<y.length;Y++){let se=x[Y];se!==null&&(x[Y]=null,y[Y].disconnect(se))}b=null,k=null,e.setRenderTarget(m),u=null,f=null,d=null,s=null,p=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",le),s.addEventListener("inputsourceschange",N),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(w),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let se={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),p=new kn(u.framebufferWidth,u.framebufferHeight,{format:Mn,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let se=null,ve=null,ee=null;_.depth&&(ee=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=_.stencil?us:Si,ve=_.stencil?wi:Jn);let O={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(O),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new kn(f.textureWidth,f.textureHeight,{format:Mn,type:Qn,depthTexture:new lo(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let K=e.properties.get(p);K.__ignoreDepthValues=f.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function N(Y){for(let se=0;se<Y.removed.length;se++){let ve=Y.removed[se],ee=x.indexOf(ve);ee>=0&&(x[ee]=null,y[ee].disconnect(ve))}for(let se=0;se<Y.added.length;se++){let ve=Y.added[se],ee=x.indexOf(ve);if(ee===-1){for(let K=0;K<y.length;K++)if(K>=x.length){x.push(ve),ee=K;break}else if(x[K]===null){x[K]=ve,ee=K;break}if(ee===-1)break}let O=y[ee];O&&O.connect(ve)}}let F=new I,W=new I;function te(Y,se,ve){F.setFromMatrixPosition(se.matrixWorld),W.setFromMatrixPosition(ve.matrixWorld);let ee=F.distanceTo(W),O=se.projectionMatrix.elements,K=ve.projectionMatrix.elements,X=O[14]/(O[10]-1),ne=O[14]/(O[10]+1),Ae=(O[9]+1)/O[5],z=(O[9]-1)/O[5],Be=(O[8]-1)/O[0],be=(K[8]+1)/K[0],xe=X*Be,Ee=X*be,Ye=ee/(-Be+be),ke=Ye*-Be;se.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ke),Y.translateZ(Ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let R=X+Ye,M=ne+Ye,q=xe-ke,fe=Ee+(ee-ke),ie=Ae*ne/M*R,he=z*ne/M*R;Y.projectionMatrix.makePerspective(q,fe,ie,he,R,M),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function j(Y,se){se===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(se.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;E.near=A.near=S.near=Y.near,E.far=A.far=S.far=Y.far,(b!==E.near||k!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),b=E.near,k=E.far);let se=Y.parent,ve=E.cameras;j(E,se);for(let ee=0;ee<ve.length;ee++)j(ve[ee],se);ve.length===2?te(E,S,A):E.projectionMatrix.copy(S.projectionMatrix),Z(Y,E,se)};function Z(Y,se,ve){ve===null?Y.matrix.copy(se.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(se.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(se.projectionMatrix),Y.projectionMatrixInverse.copy(se.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Kr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)};let oe=null;function $(Y,se){if(h=se.getViewerPose(l||a),g=se,h!==null){let ve=h.views;u!==null&&(e.setRenderTargetFramebuffer(p,u.framebuffer),e.setRenderTarget(p));let ee=!1;ve.length!==E.cameras.length&&(E.cameras.length=0,ee=!0);for(let O=0;O<ve.length;O++){let K=ve[O],X=null;if(u!==null)X=u.getViewport(K);else{let Ae=d.getViewSubImage(f,K);X=Ae.viewport,O===0&&(e.setRenderTargetTextures(p,Ae.colorTexture,f.ignoreDepthValues?void 0:Ae.depthStencilTexture),e.setRenderTarget(p))}let ne=B[O];ne===void 0&&(ne=new Pt,ne.layers.enable(O),ne.viewport=new vt,B[O]=ne),ne.matrix.fromArray(K.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(K.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(X.x,X.y,X.width,X.height),O===0&&(E.matrix.copy(ne.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ee===!0&&E.cameras.push(ne)}}for(let ve=0;ve<y.length;ve++){let ee=x[ve],O=y[ve];ee!==null&&O!==void 0&&O.update(ee,se,l||a)}oe&&oe(Y,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let _e=new kh;_e.setAnimationLoop($),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}};function fg(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Bh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,w)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Wt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Wt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Wt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function pg(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let w=x.program;i.uniformBlockBinding(y,w)}function l(y,x){let w=s[y.id];w===void 0&&(g(y),w=h(y),s[y.id]=w,y.addEventListener("dispose",m));let P=x.program;i.updateUBOMapping(y,P);let S=e.render.frame;r[y.id]!==S&&(f(y),r[y.id]=S)}function h(y){let x=d();y.__bindingPointIndex=x;let w=n.createBuffer(),P=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,P,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,w),w}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let x=s[y.id],w=y.uniforms,P=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,A=w.length;S<A;S++){let B=Array.isArray(w[S])?w[S]:[w[S]];for(let E=0,b=B.length;E<b;E++){let k=B[E];if(u(k,S,E,P)===!0){let J=k.__offset,le=Array.isArray(k.value)?k.value:[k.value],N=0;for(let F=0;F<le.length;F++){let W=le[F],te=_(W);typeof W=="number"||typeof W=="boolean"?(k.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,J+N,k.__data)):W.isMatrix3?(k.__data[0]=W.elements[0],k.__data[1]=W.elements[1],k.__data[2]=W.elements[2],k.__data[3]=0,k.__data[4]=W.elements[3],k.__data[5]=W.elements[4],k.__data[6]=W.elements[5],k.__data[7]=0,k.__data[8]=W.elements[6],k.__data[9]=W.elements[7],k.__data[10]=W.elements[8],k.__data[11]=0):(W.toArray(k.__data,N),N+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,J,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,x,w,P){let S=y.value,A=x+"_"+w;if(P[A]===void 0)return typeof S=="number"||typeof S=="boolean"?P[A]=S:P[A]=S.clone(),!0;{let B=P[A];if(typeof S=="number"||typeof S=="boolean"){if(B!==S)return P[A]=S,!0}else if(B.equals(S)===!1)return B.copy(S),!0}return!1}function g(y){let x=y.uniforms,w=0,P=16;for(let A=0,B=x.length;A<B;A++){let E=Array.isArray(x[A])?x[A]:[x[A]];for(let b=0,k=E.length;b<k;b++){let J=E[b],le=Array.isArray(J.value)?J.value:[J.value];for(let N=0,F=le.length;N<F;N++){let W=le[N],te=_(W),j=w%P;j!==0&&P-j<te.boundary&&(w+=P-j),J.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=w,w+=te.storage}}}let S=w%P;return S>0&&(w+=P-S),y.__size=w,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let w=a.indexOf(x.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ri=class{constructor(e={}){let{canvas:t=Mu(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let u=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dt,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;let x=this,w=!1,P=0,S=0,A=null,B=-1,E=null,b=new vt,k=new vt,J=null,le=new Ze(0),N=0,F=t.width,W=t.height,te=1,j=null,Z=null,oe=new vt(0,0,F,W),$=new vt(0,0,F,W),_e=!1,Y=new js,se=!1,ve=!1,ee=null,O=new Et,K=new ae,X=new I,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ae(){return A===null?te:1}let z=i;function Be(T,C){for(let D=0;D<T.length;D++){let G=T[D],V=t.getContext(G,C);if(V!==null)return V}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ye,!1),z===null){let C=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&C.shift(),z=Be(C,T),z===null)throw Be(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let be,xe,Ee,Ye,ke,R,M,q,fe,ie,he,Ie,ge,Le,Oe,Ve,pe,H,Q,ce,me,de,Pe,He;function Xe(){be=new Dm(z),xe=new Rm(z,be,e),be.init(xe),de=new dg(z,be,xe),Ee=new lg(z,be,xe),Ye=new Nm(z),ke=new K0,R=new hg(z,be,Ee,ke,xe,de,Ye),M=new Cm(x),q=new Im(x),fe=new Vu(z,xe),Pe=new bm(z,be,fe,xe),ie=new Um(z,fe,Ye,Pe),he=new km(z,ie,fe,Ye),Q=new Bm(z,xe,R),Ve=new Am(ke),Ie=new $0(x,M,q,be,xe,Pe,Ve),ge=new fg(x,ke),Le=new Q0,Oe=new rg(be,xe),H=new Sm(x,M,q,Ee,he,f,c),pe=new cg(x,he,xe),He=new pg(z,Ye,xe,Ee),ce=new Tm(z,be,Ye,xe),me=new Hm(z,be,Ye,xe),Ye.programs=Ie.programs,x.capabilities=xe,x.extensions=be,x.properties=ke,x.renderLists=Le,x.shadowMap=pe,x.state=Ee,x.info=Ye}Xe();let Ue=new Qa(x,z);this.xr=Ue,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(T){T!==void 0&&(te=T,this.setSize(F,W,!1))},this.getSize=function(T){return T.set(F,W)},this.setSize=function(T,C,D=!0){if(Ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,W=C,t.width=Math.floor(T*te),t.height=Math.floor(C*te),D===!0&&(t.style.width=T+"px",t.style.height=C+"px"),this.setViewport(0,0,T,C)},this.getDrawingBufferSize=function(T){return T.set(F*te,W*te).floor()},this.setDrawingBufferSize=function(T,C,D){F=T,W=C,te=D,t.width=Math.floor(T*D),t.height=Math.floor(C*D),this.setViewport(0,0,T,C)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(oe)},this.setViewport=function(T,C,D,G){T.isVector4?oe.set(T.x,T.y,T.z,T.w):oe.set(T,C,D,G),Ee.viewport(b.copy(oe).multiplyScalar(te).floor())},this.getScissor=function(T){return T.copy($)},this.setScissor=function(T,C,D,G){T.isVector4?$.set(T.x,T.y,T.z,T.w):$.set(T,C,D,G),Ee.scissor(k.copy($).multiplyScalar(te).floor())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){Ee.setScissorTest(_e=T)},this.setOpaqueSort=function(T){j=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(H.getClearColor())},this.setClearColor=function(){H.setClearColor.apply(H,arguments)},this.getClearAlpha=function(){return H.getClearAlpha()},this.setClearAlpha=function(){H.setClearAlpha.apply(H,arguments)},this.clear=function(T=!0,C=!0,D=!0){let G=0;if(T){let V=!1;if(A!==null){let we=A.texture.format;V=we===Ih||we===Lh||we===Ph}if(V){let we=A.texture.type,Ne=we===Qn||we===Jn||we===Mc||we===wi||we===Ah||we===Ch,We=H.getClearColor(),qe=H.getClearAlpha(),et=We.r,Je=We.g,$e=We.b;Ne?(u[0]=et,u[1]=Je,u[2]=$e,u[3]=qe,z.clearBufferuiv(z.COLOR,0,u)):(g[0]=et,g[1]=Je,g[2]=$e,g[3]=qe,z.clearBufferiv(z.COLOR,0,g))}else G|=z.COLOR_BUFFER_BIT}C&&(G|=z.DEPTH_BUFFER_BIT),D&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Le.dispose(),Oe.dispose(),ke.dispose(),M.dispose(),q.dispose(),he.dispose(),Pe.dispose(),He.dispose(),Ie.dispose(),Ue.dispose(),Ue.removeEventListener("sessionstart",Ft),Ue.removeEventListener("sessionend",ct),ee&&(ee.dispose(),ee=null),Ut.stop()};function ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let T=Ye.autoReset,C=pe.enabled,D=pe.autoUpdate,G=pe.needsUpdate,V=pe.type;Xe(),Ye.autoReset=T,pe.enabled=C,pe.autoUpdate=D,pe.needsUpdate=G,pe.type=V}function ye(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Me(T){let C=T.target;C.removeEventListener("dispose",Me),Fe(C)}function Fe(T){Ge(T),ke.remove(T)}function Ge(T){let C=ke.get(T).programs;C!==void 0&&(C.forEach(function(D){Ie.releaseProgram(D)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,C,D,G,V,we){C===null&&(C=ne);let Ne=V.isMesh&&V.matrixWorld.determinant()<0,We=fr(T,C,D,G,V);Ee.setMaterial(G,Ne);let qe=D.index,et=1;if(G.wireframe===!0){if(qe=ie.getWireframeAttribute(D),qe===void 0)return;et=2}let Je=D.drawRange,$e=D.attributes.position,At=Je.start*et,Qt=(Je.start+Je.count)*et;we!==null&&(At=Math.max(At,we.start*et),Qt=Math.min(Qt,(we.start+we.count)*et)),qe!==null?(At=Math.max(At,0),Qt=Math.min(Qt,qe.count)):$e!=null&&(At=Math.max(At,0),Qt=Math.min(Qt,$e.count));let Ht=Qt-At;if(Ht<0||Ht===1/0)return;Pe.setup(V,G,We,D,qe);let Cn,wt=ce;if(qe!==null&&(Cn=fe.get(qe),wt=me,wt.setIndex(Cn)),V.isMesh)G.wireframe===!0?(Ee.setLineWidth(G.wireframeLinewidth*Ae()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if(V.isLine){let tt=G.linewidth;tt===void 0&&(tt=1),Ee.setLineWidth(tt*Ae()),V.isLineSegments?wt.setMode(z.LINES):V.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else V.isPoints?wt.setMode(z.POINTS):V.isSprite&&wt.setMode(z.TRIANGLES);if(V.isBatchedMesh)wt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)wt.renderInstances(At,Ht,V.count);else if(D.isInstancedBufferGeometry){let tt=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Xo=Math.min(D.instanceCount,tt);wt.renderInstances(At,Ht,Xo)}else wt.render(At,Ht)};function ot(T,C,D){T.transparent===!0&&T.side===rt&&T.forceSinglePass===!1?(T.side=Wt,T.needsUpdate=!0,ui(T,C,D),T.side=ti,T.needsUpdate=!0,ui(T,C,D),T.side=rt):ui(T,C,D)}this.compile=function(T,C,D=null){D===null&&(D=T),m=Oe.get(D),m.init(),y.push(m),D.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),T!==D&&T.traverseVisible(function(V){V.isLight&&V.layers.test(C.layers)&&(m.pushLight(V),V.castShadow&&m.pushShadow(V))}),m.setupLights(x._useLegacyLights);let G=new Set;return T.traverse(function(V){let we=V.material;if(we)if(Array.isArray(we))for(let Ne=0;Ne<we.length;Ne++){let We=we[Ne];ot(We,D,V),G.add(We)}else ot(we,D,V),G.add(we)}),y.pop(),m=null,G},this.compileAsync=function(T,C,D=null){let G=this.compile(T,C,D);return new Promise(V=>{function we(){if(G.forEach(function(Ne){ke.get(Ne).currentProgram.isReady()&&G.delete(Ne)}),G.size===0){V(T);return}setTimeout(we,10)}be.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let at=null;function Rt(T){at&&at(T)}function Ft(){Ut.stop()}function ct(){Ut.start()}let Ut=new kh;Ut.setAnimationLoop(Rt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(T){at=T,Ue.setAnimationLoop(T),T===null?Ut.stop():Ut.start()},Ue.addEventListener("sessionstart",Ft),Ue.addEventListener("sessionend",ct),this.render=function(T,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Ue.enabled===!0&&Ue.isPresenting===!0&&(Ue.cameraAutoUpdate===!0&&Ue.updateCamera(C),C=Ue.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,C,A),m=Oe.get(T,y.length),m.init(),y.push(m),O.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),Y.setFromProjectionMatrix(O),ve=this.localClippingEnabled,se=Ve.init(this.clippingPlanes,ve),_=Le.get(T,p.length),_.init(),p.push(_),jt(T,C,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(j,Z),this.info.render.frame++,se===!0&&Ve.beginShadows();let D=m.state.shadowsArray;if(pe.render(D,T,C),se===!0&&Ve.endShadows(),this.info.autoReset===!0&&this.info.reset(),H.render(_,T),m.setupLights(x._useLegacyLights),C.isArrayCamera){let G=C.cameras;for(let V=0,we=G.length;V<we;V++){let Ne=G[V];ur(_,T,Ne,Ne.viewport)}}else ur(_,T,C);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(x,T,C),Pe.resetDefaultState(),B=-1,E=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function jt(T,C,D,G){if(T.visible===!1)return;if(T.layers.test(C.layers)){if(T.isGroup)D=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(C);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){G&&X.setFromMatrixPosition(T.matrixWorld).applyMatrix4(O);let Ne=he.update(T),We=T.material;We.visible&&_.push(T,Ne,We,D,X.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let Ne=he.update(T),We=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),X.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),X.copy(Ne.boundingSphere.center)),X.applyMatrix4(T.matrixWorld).applyMatrix4(O)),Array.isArray(We)){let qe=Ne.groups;for(let et=0,Je=qe.length;et<Je;et++){let $e=qe[et],At=We[$e.materialIndex];At&&At.visible&&_.push(T,Ne,At,D,X.z,$e)}}else We.visible&&_.push(T,Ne,We,D,X.z,null)}}let we=T.children;for(let Ne=0,We=we.length;Ne<We;Ne++)jt(we[Ne],C,D,G)}function ur(T,C,D,G){let V=T.opaque,we=T.transmissive,Ne=T.transparent;m.setupLightsView(D),se===!0&&Ve.setGlobalState(x.clippingPlanes,D),we.length>0&&Cs(V,we,C,D),G&&Ee.viewport(b.copy(G)),V.length>0&&Ps(V,C,D),we.length>0&&Ps(we,C,D),Ne.length>0&&Ps(Ne,C,D),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Cs(T,C,D,G){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;let we=xe.isWebGL2;ee===null&&(ee=new kn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")?$s:Qn,minFilter:Js,samples:we?4:0})),x.getDrawingBufferSize(K),we?ee.setSize(K.x,K.y):ee.setSize(Ba(K.x),Ba(K.y));let Ne=x.getRenderTarget();x.setRenderTarget(ee),x.getClearColor(le),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear();let We=x.toneMapping;x.toneMapping=jn,Ps(T,D,G),R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee);let qe=!1;for(let et=0,Je=C.length;et<Je;et++){let $e=C[et],At=$e.object,Qt=$e.geometry,Ht=$e.material,Cn=$e.group;if(Ht.side===rt&&At.layers.test(G.layers)){let wt=Ht.side;Ht.side=Wt,Ht.needsUpdate=!0,Ls(At,D,G,Qt,Ht,Cn),Ht.side=wt,Ht.needsUpdate=!0,qe=!0}}qe===!0&&(R.updateMultisampleRenderTarget(ee),R.updateRenderTargetMipmap(ee)),x.setRenderTarget(Ne),x.setClearColor(le,N),x.toneMapping=We}function Ps(T,C,D){let G=C.isScene===!0?C.overrideMaterial:null;for(let V=0,we=T.length;V<we;V++){let Ne=T[V],We=Ne.object,qe=Ne.geometry,et=G===null?Ne.material:G,Je=Ne.group;We.layers.test(D.layers)&&Ls(We,C,D,qe,et,Je)}}function Ls(T,C,D,G,V,we){T.onBeforeRender(x,C,D,G,V,we),T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(x,C,D,G,T,we),V.transparent===!0&&V.side===rt&&V.forceSinglePass===!1?(V.side=Wt,V.needsUpdate=!0,x.renderBufferDirect(D,C,G,V,T,we),V.side=ti,V.needsUpdate=!0,x.renderBufferDirect(D,C,G,V,T,we),V.side=rt):x.renderBufferDirect(D,C,G,V,T,we),T.onAfterRender(x,C,D,G,V,we)}function ui(T,C,D){C.isScene!==!0&&(C=ne);let G=ke.get(T),V=m.state.lights,we=m.state.shadowsArray,Ne=V.state.version,We=Ie.getParameters(T,V.state,we,C,D),qe=Ie.getProgramCacheKey(We),et=G.programs;G.environment=T.isMeshStandardMaterial?C.environment:null,G.fog=C.fog,G.envMap=(T.isMeshStandardMaterial?q:M).get(T.envMap||G.environment),et===void 0&&(T.addEventListener("dispose",Me),et=new Map,G.programs=et);let Je=et.get(qe);if(Je!==void 0){if(G.currentProgram===Je&&G.lightsStateVersion===Ne)return Oi(T,We),Je}else We.uniforms=Ie.getUniforms(T),T.onBuild(D,We,x),T.onBeforeCompile(We,x),Je=Ie.acquireProgram(We,qe),et.set(qe,Je),G.uniforms=We.uniforms;let $e=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=Ve.uniform),Oi(T,We),G.needsLights=pr(T),G.lightsStateVersion=Ne,G.needsLights&&($e.ambientLightColor.value=V.state.ambient,$e.lightProbe.value=V.state.probe,$e.directionalLights.value=V.state.directional,$e.directionalLightShadows.value=V.state.directionalShadow,$e.spotLights.value=V.state.spot,$e.spotLightShadows.value=V.state.spotShadow,$e.rectAreaLights.value=V.state.rectArea,$e.ltc_1.value=V.state.rectAreaLTC1,$e.ltc_2.value=V.state.rectAreaLTC2,$e.pointLights.value=V.state.point,$e.pointLightShadows.value=V.state.pointShadow,$e.hemisphereLights.value=V.state.hemi,$e.directionalShadowMap.value=V.state.directionalShadowMap,$e.directionalShadowMatrix.value=V.state.directionalShadowMatrix,$e.spotShadowMap.value=V.state.spotShadowMap,$e.spotLightMatrix.value=V.state.spotLightMatrix,$e.spotLightMap.value=V.state.spotLightMap,$e.pointShadowMap.value=V.state.pointShadowMap,$e.pointShadowMatrix.value=V.state.pointShadowMatrix),G.currentProgram=Je,G.uniformsList=null,Je}function Is(T){if(T.uniformsList===null){let C=T.currentProgram.getUniforms();T.uniformsList=ls.seqWithValue(C.seq,T.uniforms)}return T.uniformsList}function Oi(T,C){let D=ke.get(T);D.outputColorSpace=C.outputColorSpace,D.batching=C.batching,D.instancing=C.instancing,D.instancingColor=C.instancingColor,D.skinning=C.skinning,D.morphTargets=C.morphTargets,D.morphNormals=C.morphNormals,D.morphColors=C.morphColors,D.morphTargetsCount=C.morphTargetsCount,D.numClippingPlanes=C.numClippingPlanes,D.numIntersection=C.numClipIntersection,D.vertexAlphas=C.vertexAlphas,D.vertexTangents=C.vertexTangents,D.toneMapping=C.toneMapping}function fr(T,C,D,G,V){C.isScene!==!0&&(C=ne),R.resetTextureUnits();let we=C.fog,Ne=G.isMeshStandardMaterial?C.environment:null,We=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bn,qe=(G.isMeshStandardMaterial?q:M).get(G.envMap||Ne),et=G.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,Je=!!D.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),$e=!!D.morphAttributes.position,At=!!D.morphAttributes.normal,Qt=!!D.morphAttributes.color,Ht=jn;G.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ht=x.toneMapping);let Cn=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,wt=Cn!==void 0?Cn.length:0,tt=ke.get(G),Xo=m.state.lights;if(se===!0&&(ve===!0||T!==E)){let cn=T===E&&G.id===B;Ve.setState(G,T,cn)}let St=!1;G.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Xo.state.version||tt.outputColorSpace!==We||V.isBatchedMesh&&tt.batching===!1||!V.isBatchedMesh&&tt.batching===!0||V.isInstancedMesh&&tt.instancing===!1||!V.isInstancedMesh&&tt.instancing===!0||V.isSkinnedMesh&&tt.skinning===!1||!V.isSkinnedMesh&&tt.skinning===!0||V.isInstancedMesh&&tt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&tt.instancingColor===!1&&V.instanceColor!==null||tt.envMap!==qe||G.fog===!0&&tt.fog!==we||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==Ve.numPlanes||tt.numIntersection!==Ve.numIntersection)||tt.vertexAlphas!==et||tt.vertexTangents!==Je||tt.morphTargets!==$e||tt.morphNormals!==At||tt.morphColors!==Qt||tt.toneMapping!==Ht||xe.isWebGL2===!0&&tt.morphTargetsCount!==wt)&&(St=!0):(St=!0,tt.__version=G.version);let fi=tt.currentProgram;St===!0&&(fi=ui(G,C,V));let qc=!1,Ds=!1,qo=!1,zt=fi.getUniforms(),pi=tt.uniforms;if(Ee.useProgram(fi.program)&&(qc=!0,Ds=!0,qo=!0),G.id!==B&&(B=G.id,Ds=!0),qc||E!==T){zt.setValue(z,"projectionMatrix",T.projectionMatrix),zt.setValue(z,"viewMatrix",T.matrixWorldInverse);let cn=zt.map.cameraPosition;cn!==void 0&&cn.setValue(z,X.setFromMatrixPosition(T.matrixWorld)),xe.logarithmicDepthBuffer&&zt.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&zt.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,Ds=!0,qo=!0)}if(V.isSkinnedMesh){zt.setOptional(z,V,"bindMatrix"),zt.setOptional(z,V,"bindMatrixInverse");let cn=V.skeleton;cn&&(xe.floatVertexTextures?(cn.boneTexture===null&&cn.computeBoneTexture(),zt.setValue(z,"boneTexture",cn.boneTexture,R)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(zt.setOptional(z,V,"batchingTexture"),zt.setValue(z,"batchingTexture",V._matricesTexture,R));let Yo=D.morphAttributes;if((Yo.position!==void 0||Yo.normal!==void 0||Yo.color!==void 0&&xe.isWebGL2===!0)&&Q.update(V,D,fi),(Ds||tt.receiveShadow!==V.receiveShadow)&&(tt.receiveShadow=V.receiveShadow,zt.setValue(z,"receiveShadow",V.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(pi.envMap.value=qe,pi.flipEnvMap.value=qe.isCubeTexture&&qe.isRenderTargetTexture===!1?-1:1),Ds&&(zt.setValue(z,"toneMappingExposure",x.toneMappingExposure),tt.needsLights&&Wo(pi,qo),we&&G.fog===!0&&ge.refreshFogUniforms(pi,we),ge.refreshMaterialUniforms(pi,G,te,W,ee),ls.upload(z,Is(tt),pi,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(ls.upload(z,Is(tt),pi,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&zt.setValue(z,"center",V.center),zt.setValue(z,"modelViewMatrix",V.modelViewMatrix),zt.setValue(z,"normalMatrix",V.normalMatrix),zt.setValue(z,"modelMatrix",V.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let cn=G.uniformsGroups;for(let Zo=0,Md=cn.length;Zo<Md;Zo++)if(xe.isWebGL2){let Yc=cn[Zo];He.update(Yc,fi),He.bind(Yc,fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return fi}function Wo(T,C){T.ambientLightColor.needsUpdate=C,T.lightProbe.needsUpdate=C,T.directionalLights.needsUpdate=C,T.directionalLightShadows.needsUpdate=C,T.pointLights.needsUpdate=C,T.pointLightShadows.needsUpdate=C,T.spotLights.needsUpdate=C,T.spotLightShadows.needsUpdate=C,T.rectAreaLights.needsUpdate=C,T.hemisphereLights.needsUpdate=C}function pr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,C,D){ke.get(T.texture).__webglTexture=C,ke.get(T.depthTexture).__webglTexture=D;let G=ke.get(T);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=D===void 0,G.__autoAllocateDepthBuffer||be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,C){let D=ke.get(T);D.__webglFramebuffer=C,D.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(T,C=0,D=0){A=T,P=C,S=D;let G=!0,V=null,we=!1,Ne=!1;if(T){let qe=ke.get(T);qe.__useDefaultFramebuffer!==void 0?(Ee.bindFramebuffer(z.FRAMEBUFFER,null),G=!1):qe.__webglFramebuffer===void 0?R.setupRenderTarget(T):qe.__hasExternalTextures&&R.rebindTextures(T,ke.get(T.texture).__webglTexture,ke.get(T.depthTexture).__webglTexture);let et=T.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Ne=!0);let Je=ke.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Je[C])?V=Je[C][D]:V=Je[C],we=!0):xe.isWebGL2&&T.samples>0&&R.useMultisampledRTT(T)===!1?V=ke.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?V=Je[D]:V=Je,b.copy(T.viewport),k.copy(T.scissor),J=T.scissorTest}else b.copy(oe).multiplyScalar(te).floor(),k.copy($).multiplyScalar(te).floor(),J=_e;if(Ee.bindFramebuffer(z.FRAMEBUFFER,V)&&xe.drawBuffers&&G&&Ee.drawBuffers(T,V),Ee.viewport(b),Ee.scissor(k),Ee.setScissorTest(J),we){let qe=ke.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+C,qe.__webglTexture,D)}else if(Ne){let qe=ke.get(T.texture),et=C||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,D||0,et)}B=-1},this.readRenderTargetPixels=function(T,C,D,G,V,we,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=ke.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(We=We[Ne]),We){Ee.bindFramebuffer(z.FRAMEBUFFER,We);try{let qe=T.texture,et=qe.format,Je=qe.type;if(et!==Mn&&de.convert(et)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $e=Je===$s&&(be.has("EXT_color_buffer_half_float")||xe.isWebGL2&&be.has("EXT_color_buffer_float"));if(Je!==Qn&&de.convert(Je)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Je===$n&&(xe.isWebGL2||be.has("OES_texture_float")||be.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=T.width-G&&D>=0&&D<=T.height-V&&z.readPixels(C,D,G,V,de.convert(et),de.convert(Je),we)}finally{let qe=A!==null?ke.get(A).__webglFramebuffer:null;Ee.bindFramebuffer(z.FRAMEBUFFER,qe)}}},this.copyFramebufferToTexture=function(T,C,D=0){let G=Math.pow(2,-D),V=Math.floor(C.image.width*G),we=Math.floor(C.image.height*G);R.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,D,0,0,T.x,T.y,V,we),Ee.unbindTexture()},this.copyTextureToTexture=function(T,C,D,G=0){let V=C.image.width,we=C.image.height,Ne=de.convert(D.format),We=de.convert(D.type);R.setTexture2D(D,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,D.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,D.unpackAlignment),C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,G,T.x,T.y,V,we,Ne,We,C.image.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,G,T.x,T.y,C.mipmaps[0].width,C.mipmaps[0].height,Ne,C.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,G,T.x,T.y,Ne,We,C.image),G===0&&D.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ee.unbindTexture()},this.copyTextureToTexture3D=function(T,C,D,G,V=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let we=T.max.x-T.min.x+1,Ne=T.max.y-T.min.y+1,We=T.max.z-T.min.z+1,qe=de.convert(G.format),et=de.convert(G.type),Je;if(G.isData3DTexture)R.setTexture3D(G,0),Je=z.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)R.setTexture2DArray(G,0),Je=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,G.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,G.unpackAlignment);let $e=z.getParameter(z.UNPACK_ROW_LENGTH),At=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Qt=z.getParameter(z.UNPACK_SKIP_PIXELS),Ht=z.getParameter(z.UNPACK_SKIP_ROWS),Cn=z.getParameter(z.UNPACK_SKIP_IMAGES),wt=D.isCompressedTexture?D.mipmaps[V]:D.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,T.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,T.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,T.min.z),D.isDataTexture||D.isData3DTexture?z.texSubImage3D(Je,V,C.x,C.y,C.z,we,Ne,We,qe,et,wt.data):D.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(Je,V,C.x,C.y,C.z,we,Ne,We,qe,wt.data)):z.texSubImage3D(Je,V,C.x,C.y,C.z,we,Ne,We,qe,et,wt),z.pixelStorei(z.UNPACK_ROW_LENGTH,$e),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,At),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Qt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ht),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Cn),V===0&&G.generateMipmaps&&z.generateMipmap(Je),Ee.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),Ee.unbindTexture()},this.resetState=function(){P=0,S=0,A=null,Ee.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===wc?"display-p3":"srgb",t.unpackColorSpace=ht.workingColorSpace===wo?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===dt?bi:Uh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===bi?dt:Bn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ec=class extends Ri{};ec.prototype.isWebGL1Renderer=!0;var ri=class extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},tc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oa,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Xt=new I,ho=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=On(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=On(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=On(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=On(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),i=ft(i,this.array),s=ft(s,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new $t(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ai=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},es,Fs=new I,ts=new I,ns=new I,is=new ae,Bs=new ae,qh=new Et,Or=new I,ks=new I,Fr=new I,ph=new ae,Ta=new ae,mh=new ae,ms=class extends bt{constructor(e=new Ai){if(super(),this.isSprite=!0,this.type="Sprite",es===void 0){es=new Bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new tc(t,5);es.setIndex([0,1,2,0,2,3]),es.setAttribute("position",new ho(i,3,0,!1)),es.setAttribute("uv",new ho(i,2,3,!1))}this.geometry=es,this.material=e,this.center=new ae(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ts.setFromMatrixScale(this.matrixWorld),qh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ts.multiplyScalar(-ns.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Br(Or.set(-.5,-.5,0),ns,a,ts,s,r),Br(ks.set(.5,-.5,0),ns,a,ts,s,r),Br(Fr.set(.5,.5,0),ns,a,ts,s,r),ph.set(0,0),Ta.set(1,0),mh.set(1,1);let o=e.ray.intersectTriangle(Or,ks,Fr,!1,Fs);if(o===null&&(Br(ks.set(-.5,.5,0),ns,a,ts,s,r),Ta.set(0,1),o=e.ray.intersectTriangle(Or,Fr,ks,!1,Fs),o===null))return;let c=e.ray.origin.distanceTo(Fs);c<e.near||c>e.far||t.push({distance:c,point:Fs.clone(),uv:Mi.getInterpolation(Fs,Or,ks,Fr,ph,Ta,mh,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Br(n,e,t,i,s,r){is.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Bs.x=r*is.x-s*is.y,Bs.y=s*is.x+r*is.y):Bs.copy(is),n.copy(e),n.x+=Bs.x,n.y+=Bs.y,n.applyMatrix4(qh)}var uo=class extends $t{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new Et,gh=new Et,kr=[],xh=new An,mg=new Et,zs=new L,Gs=new Ti,Ci=class extends L{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(i*16),16),this.instanceColor=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,mg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),xh.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(xh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ss),Gs.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let i=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(i),e.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),gh.multiplyMatrices(i,ss),zs.matrixWorld=gh,zs.raycast(e,kr);for(let a=0,o=kr.length;a<o;a++){let c=kr[a];c.instanceId=r,c.object=this,t.push(c)}kr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Zt=class extends un{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ae:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,c=new Et;for(let u=0;u<=e;u++){let g=u/e;s[u]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ot(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Ot(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Qs=class extends fn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new ae,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends Qs{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+d)+(c-o)/d;f*=h,u*=h,s(a,o,f,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var zr=new I,Ra=new bc,Aa=new bc,Ca=new bc,nn=class extends fn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),l=zr);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Ra.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,g,_,m),Aa.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,g,_,m),Ca.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Ra.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),Aa.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),Ca.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return i.set(Ra.calc(c),Aa.calc(c),Ca.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function _h(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function gg(n,e){let t=1-n;return t*t*e}function xg(n,e){return 2*(1-n)*n*e}function _g(n,e){return n*n*e}function qs(n,e,t,i){return gg(n,e)+xg(n,t)+_g(n,i)}function yg(n,e){let t=1-n;return t*t*t*e}function vg(n,e){let t=1-n;return 3*t*t*n*e}function Eg(n,e){return 3*(1-n)*n*n*e}function Mg(n,e){return n*n*n*e}function Ys(n,e,t,i,s){return yg(n,e)+vg(n,t)+Eg(n,i)+Mg(n,s)}var fo=class extends fn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ys(e,s.x,r.x,a.x,o.x),Ys(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ic=class extends fn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ys(e,s.x,r.x,a.x,o.x),Ys(e,s.y,r.y,a.y,o.y),Ys(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},po=class extends fn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends fn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends fn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qs(e,s.x,r.x,a.x),qs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends fn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qs(e,s.x,r.x,a.x),qs(e,s.y,r.y,a.y),qs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(_h(o,c.x,l.x,h.x,d.x),_h(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:nn,CubicBezierCurve:fo,CubicBezierCurve3:ic,EllipseCurve:Qs,LineCurve:po,LineCurve3:sc,QuadraticBezierCurve:mo,QuadraticBezierCurve3:go,SplineCurve:xo}),oc=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new rc[s.type]().fromJSON(s))}return this}},ac=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new po(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new mo(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new fo(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new xo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Qs(e,t,i,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Gn=class n extends Bt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ot(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new I,f=new ae,u=new I,g=new I,_=new I,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),c.push(u.x,u.y,u.z),_.copy(g)}for(let y=0;y<=t;y++){let x=i+y*h*s,w=Math.sin(x),P=Math.cos(x);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*w,d.y=e[S].y,d.z=e[S].x*P,a.push(d.x,d.y,d.z),f.x=y/t,f.y=S/(e.length-1),o.push(f.x,f.y);let A=c[3*S+0]*w,B=c[3*S+1],E=c[3*S+0]*P;l.push(A,B,E)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let w=x+y*e.length,P=w,S=w+e.length,A=w+e.length+1,B=w+1;r.push(P,S,B),r.push(A,B,S)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},_o=class n extends Gn{constructor(e=1,t=1,i=4,s=8){let r=new ac;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},sn=class n extends Bt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new I,h=new ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let u=i+d/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Re=class n extends Bt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],g=0,_=[],m=i/2,p=0;y(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(u,2));function y(){let w=new I,P=new I,S=0,A=(t-e)/i;for(let B=0;B<=r;B++){let E=[],b=B/r,k=b*(t-e)+e;for(let J=0;J<=s;J++){let le=J/s,N=le*c+o,F=Math.sin(N),W=Math.cos(N);P.x=k*F,P.y=-b*i+m,P.z=k*W,d.push(P.x,P.y,P.z),w.set(F,A,W).normalize(),f.push(w.x,w.y,w.z),u.push(le,1-b),E.push(g++)}_.push(E)}for(let B=0;B<s;B++)for(let E=0;E<r;E++){let b=_[E][B],k=_[E+1][B],J=_[E+1][B+1],le=_[E][B+1];h.push(b,k,le),h.push(k,J,le),S+=6}l.addGroup(p,S,0),p+=S}function x(w){let P=g,S=new ae,A=new I,B=0,E=w===!0?e:t,b=w===!0?1:-1;for(let J=1;J<=s;J++)d.push(0,m*b,0),f.push(0,b,0),u.push(.5,.5),g++;let k=g;for(let J=0;J<=s;J++){let N=J/s*c+o,F=Math.cos(N),W=Math.sin(N);A.x=E*W,A.y=m*b,A.z=E*F,d.push(A.x,A.y,A.z),f.push(0,b,0),S.x=F*.5+.5,S.y=W*.5*b+.5,u.push(S.x,S.y),g++}for(let J=0;J<s;J++){let le=P+J,N=k+J;w===!0?h.push(N,N+1,le):h.push(N+1,N,le),B+=3}l.addGroup(p,B,w===!0?1:2),p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yo=class n extends Bt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,f=(t-e)/s,u=new I,g=new ae;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;u.x=d*Math.cos(p),u.y=d*Math.sin(p),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let y=p+m,x=y,w=y+i+1,P=y+i+2,S=y+1;o.push(x,w,S),o.push(w,P,S)}}this.setIndex(o),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xt=class n extends Bt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new I,f=new I,u=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let y=[],x=p/i,w=0;p===0&&a===0?w=.5/t:p===i&&c===Math.PI&&(w=-.5/t);for(let P=0;P<=t;P++){let S=P/t;d.x=-e*Math.cos(s+S*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+S*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(S+w,1-x),y.push(l++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){let x=h[p][y+1],w=h[p][y],P=h[p+1][y],S=h[p+1][y+1];(p!==0||a>0)&&u.push(x,w,S),(p!==i-1||c<Math.PI)&&u.push(w,P,S)}this.setIndex(u),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Tt=class n extends Bt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new I,d=new I,f=new I;for(let u=0;u<=i;u++)for(let g=0;g<=s;g++){let _=g/s*r,m=u/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=s;g++){let _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,y=(s+1)*u+g;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var pn=class n extends Bt{constructor(e=new go(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new ae,h=new I,d=[],f=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(u,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),y(),p()}function m(x){h=e.getPointAt(x/t,h);let w=a.normals[x],P=a.binormals[x];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,B=Math.sin(A),E=-Math.cos(A);c.x=E*w.x+B*P.x,c.y=E*w.y+B*P.y,c.z=E*w.z+B*P.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,d.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let w=1;w<=s;w++){let P=(s+1)*(x-1)+(w-1),S=(s+1)*x+(w-1),A=(s+1)*x+w,B=(s+1)*(x-1)+w;g.push(P,S,B),g.push(S,A,B)}}function y(){for(let x=0;x<=t;x++)for(let w=0;w<=s;w++)l.x=x/t,l.y=w/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var De=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},pt=class extends De{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Gr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var gs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends gs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bl,endingEnd:bl}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tl:r=e,o=2*t-i;break;case Rl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tl:a=e,c=2*i-t;break;case Rl:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(i-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-u)*m+(1.5+u)*_+.5*g,w=u*m-u*_;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+y*a[l+P]+x*a[c+P]+w*a[d+P];return r}},lc=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[c+f]*h;return r}},hc=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return ta}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&wg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ta,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*i,f=d-i,u=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[f+g]||_!==t[u+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*i,f=a*i;for(let u=0;u!==i;++u)t[f+u]=t[d+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=qr;var Pi=class extends wn{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Xr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends wn{};dc.prototype.ValueTypeName="color";var uc=class extends wn{};uc.prototype.ValueTypeName="number";var fc=class extends gs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)ii.slerpFlat(r,0,a,l-o,a,l,c);return r}},er=class extends wn{InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.DefaultInterpolation=qr;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends wn{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Xr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends wn{};pc.prototype.ValueTypeName="vector";var mc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null}}},Sg=new mc,gc=class{constructor(e){this.manager=e!==void 0?e:Sg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gc.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=class extends bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},_s=class extends xs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pa=new Et,yh=new I,vh=new I,tr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;yh.setFromMatrixPosition(e.matrixWorld),t.position.copy(yh),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Pa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xc=class extends tr{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=Kr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ys=class extends xs{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new xc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Eh=new Et,Vs=new I,La=new I,_c=class extends tr{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Vs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Vs),La.copy(i.position),La.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(La),i.updateMatrixWorld(),s.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Eh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}},ut=class extends xs{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _c}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yc=class extends tr{constructor(){super(new co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oi=class extends xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Mh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Mh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Mh(){return(typeof performance>"u"?Date:performance).now()}var Tc="\\[\\]\\.:\\/",bg=new RegExp("["+Tc+"]","g"),Rc="[^"+Tc+"]",Tg="[^"+Tc.replace("\\.","")+"]",Rg=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Ag=/(WCOD+)?/.source.replace("WCOD",Tg),Cg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),Pg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),Lg=new RegExp("^"+Rg+Ag+Cg+Pg+"$"),Ig=["material","materials","bones","map"],vc=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bg,"")}static parseTrackName(e){let t=Lg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=vc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var Eo=class{constructor(e,t,i=0,s=1/0){this.ray=new no(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Ec(e,this,i,t),i.sort(wh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Ec(e[s],this,i,t);return i.sort(wh),i}};function wh(n,e){return n.distance-e.distance}function Ec(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ec(s[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Dg(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d");t.fillStyle="#1b1a1f",t.fillRect(0,0,n,n);let i=5,s=()=>(i=i*1664525+1013904223>>>0)/4294967296;for(let a=0;a<20;a++){let o=s()*n,c=s()*n,l=30+s()*90,h=t.createRadialGradient(o,c,0,o,c,l);h.addColorStop(0,"rgba(90,86,96,.25)"),h.addColorStop(1,"rgba(90,86,96,0)"),t.fillStyle=h,t.fillRect(0,0,n,n)}t.lineCap="round";for(let a=0;a<10;a++){let o=s()*n,c=s()*n,l=.7+(s()-.5);t.beginPath(),t.moveTo(o,c);for(let h=0;h<14;h++)l+=(s()-.5)*.8,o+=Math.cos(l)*n/16,c+=Math.sin(l)*n/16,t.lineTo(o,c);t.strokeStyle=`rgba(214,170,110,${.2+s()*.5})`,t.lineWidth=.8+s()*2,t.stroke()}let r=new Zt(e);return r.colorSpace=dt,r}var Ac=n=>n*n*(3-2*n);function Zh(n,e={}){let t;try{t=new Ri({canvas:n,antialias:!1,powerPreference:"high-performance"})}catch{return null}let i=innerWidth<760,s=i?150:360;t.setPixelRatio(Math.min(devicePixelRatio,i?.85:1.05)),t.toneMapping=nr,t.toneMappingExposure=1.05;let r=new ri;r.background=new Ze(263173);let a=new Pt(38,1,.1,60);a.position.set(0,0,11),r.add(new _s(9080744,1708556,.55));let o=new oi(16773341,1.6);o.position.set(4,5,6),r.add(o);let c=new oi(16747069,2.2);c.position.set(-6,-2,-3),r.add(c);let l=new ut(16754784,60,22,2);l.position.set(0,0,5),r.add(l);let h=new Te(1,1,1),d=new Uint8Array(s),f=new Uint32Array(s),u=0,g=0;for(let X=0;X<s;X++)d[X]=Math.random()<.24?1:0,f[X]=d[X]?g++:u++;let _=new Ci(h,new De({map:Dg(),roughness:.22,metalness:.15}),u),m=new je({color:16777215,toneMapped:!1}),p=new Ci(h,m,g),y=new lt;y.add(_,p),r.add(y);let x=[[1.9,.8,.22],[1.9,1.35,.6],[1.6,.45,.16],[2.1,1.05,.35]],w=new Ze;for(let X=0;X<s;X++)if(d[X]){let ne=x[Math.floor(Math.random()*x.length)],Ae=.7+Math.random()*.6;w.setRGB(ne[0]*Ae,ne[1]*Ae,ne[2]*Ae),p.setColorAt(f[X],w)}else{let ne=.75+Math.random()*.5;w.setRGB(ne,ne,ne),_.setColorAt(f[X],w)}_.instanceColor.needsUpdate=!0,p.instanceColor.needsUpdate=!0;let P=[new Float32Array(s*3),new Float32Array(s*3),new Float32Array(s*3),new Float32Array(s*3)],S=[new Float32Array(s),new Float32Array(s),new Float32Array(s),new Float32Array(s)],A=Math.ceil(Math.sqrt(s*1.9)),B=Math.ceil(s/A);for(let X=0;X<s;X++){let ne=1-X/(s-1)*2,Ae=Math.sqrt(1-ne*ne),z=X*2.399963,Be=[Math.cos(z)*Ae,ne,Math.sin(z)*Ae];P[0].set([Be[0]*2.1,Be[1]*2.1,Be[2]*2.1],X*3),S[0][X]=.2+Math.random()*.06;let be=X%A,xe=Math.floor(X/A);P[1].set([(be/A-.5)*7.4,(xe/B-.5)*4.2,Math.sin(be*.35)*.12+(Math.random()-.5)*.05],X*3),S[1][X]=.2;let Ee=Math.random()*6.283,Ye=Math.acos(2*Math.random()-1),ke=3.4+Math.random()*5;P[2].set([ke*Math.sin(Ye)*Math.cos(Ee),ke*Math.sin(Ye)*Math.sin(Ee)*.7,ke*Math.cos(Ye)-1],X*3),S[2][X]=.1+Math.random()*.4,P[3].set([Be[0]*1.5,Be[1]*1.5,Be[2]*1.5],X*3),S[3][X]=.16}let E=new Float32Array(s).map(()=>Math.random()*.45),b=new Float32Array(s*3).map(()=>Math.random()*6.283),k=new bt,J=i?[[0,1.8,0],[0,1.3,-1],[0,0,-2],[0,1.4,0]]:[[2.5,0,0],[0,.3,-.5],[0,0,-1.5],[2.3,-.2,0]],le=!e.delayIntro,N=0,F=0,W=0,te=0,j=0,Z=!1,oe=!0,$=performance.now(),_e=0;addEventListener("pointermove",X=>{W=X.clientX/innerWidth-.5,te=X.clientY/innerHeight-.5});function Y(){t.setSize(innerWidth,innerHeight,!1),a.aspect=innerWidth/innerHeight,a.updateProjectionMatrix()}addEventListener("resize",Y),Y();let se=0;function ve(){!Z&&oe&&!document.hidden&&!se&&(se=requestAnimationFrame(O))}function ee(){se&&(cancelAnimationFrame(se),se=0)}function O(X){if(se=0,Z||!oe||document.hidden){$=X;return}ve();let ne=Math.min(.05,(X-$)/1e3);$=X;let Ae=X/1e3;le&&(j=Math.min(1,j+ne/2.8));let z=Math.max(1,document.documentElement.scrollHeight-innerHeight);_e+=(scrollY/z*3-_e)*Math.min(1,ne*5);let Be=Math.min(2,Math.floor(_e)),be=_e-Be;N+=(W-N)*ne*3,F+=(te-F)*ne*3;let xe=P[Be],Ee=P[Be+1],Ye=S[Be],ke=S[Be+1];for(let ie=0;ie<s;ie++){let he=E[ie],Ie=Ac(Math.min(1,Math.max(0,(be-he*.6)/(1-he*.6)))),ge=ie*3,Le=xe[ge]+(Ee[ge]-xe[ge])*Ie,Oe=xe[ge+1]+(Ee[ge+1]-xe[ge+1])*Ie,Ve=xe[ge+2]+(Ee[ge+2]-xe[ge+2])*Ie,pe=Ye[ie]+(ke[ie]-Ye[ie])*Ie,H=Ac(Math.min(1,Math.max(0,(j-he*.8)/(1-he*.8)))),Q=1-H;Le+=(P[2][ge]*1.7-Le)*Q,Oe+=(P[2][ge+1]*1.7-Oe)*Q,Ve+=(Math.min(P[2][ge+2]*1.1,3)-Ve)*Q,pe*=H*.9+.1,k.position.set(Le,Oe+Math.sin(Ae*.8+b[ge])*.03,Ve),k.scale.setScalar(pe),k.rotation.set(b[ge]+Ae*.15*Q+Q*3,b[ge+1]+Q*3,b[ge+2]),Q<.02&&Ie<.02&&Be===0&&k.rotation.set(0,0,0),k.updateMatrix(),(d[ie]?p:_).setMatrixAt(f[ie],k.matrix)}_.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,m.color.setScalar(1.08+Math.sin(Ae*1.6)*.2);let R=J[Be],M=J[Be+1],q=Ac(be);y.position.set(R[0]+(M[0]-R[0])*q,R[1]+(M[1]-R[1])*q,R[2]+(M[2]-R[2])*q);let fe=Be===0?be:Be===1?1-be:0;y.rotation.y+=(Ae*.25*(1-fe)+N*.9-y.rotation.y)*Math.min(1,ne*3),y.rotation.x+=(F*.5-fe*.35-y.rotation.x)*Math.min(1,ne*3),l.position.set(N*14+y.position.x*.5,-F*8,4.5),t.render(r,a)}return ve(),new IntersectionObserver(X=>{oe=!!X[0]?.isIntersecting,oe?($=performance.now(),ve()):ee()},{threshold:0}).observe(n),document.addEventListener("visibilitychange",()=>{document.hidden?ee():($=performance.now(),ve())}),{pause:X=>{Z=!!X,Z?ee():($=performance.now(),ve())},go:X=>{X&&(j=0),le=!0}}}var bo=class extends ri{constructor(e=null){super();let t=new Te;t.deleteAttribute("uv");let i=new De({side:Wt}),s=new De,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new ut(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new L(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let c=new L(t,s);c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),this.add(c);let l=new L(t,s);l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),this.add(l);let h=new L(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new L(t,s);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let f=new L(t,s);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);let u=new L(t,s);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let g=new L(t,Es(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let _=new L(t,Es(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let m=new L(t,Es(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new L(t,Es(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new L(t,Es(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let x=new L(t,Es(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Es(n){let e=new je;return e.color.setScalar(n),e}var ir=new I;function mn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;ir.copy(e),ir[i]=0,ir.normalize();let l=.5*a/(a+o),h=1-ir.angleTo(n)/c;return Math.sign(ir[t])===1?h*l:o/(a+o)+l+l*(1-h)}var Ms=class extends Te{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,c=new I,l=new I(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,g=new I,_=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),c.copy(o),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[m+0]=l.x*Math.sign(o.x)+c.x*r,h[m+1]=l.y*Math.sign(o.y)+c.y*r,h[m+2]=l.z*Math.sign(o.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/u)){case 0:g.set(1,0,0),f[p+0]=mn(g,c,"z","y",r,i),f[p+1]=1-mn(g,c,"y","z",r,t);break;case 1:g.set(-1,0,0),f[p+0]=1-mn(g,c,"z","y",r,i),f[p+1]=1-mn(g,c,"y","z",r,t);break;case 2:g.set(0,1,0),f[p+0]=1-mn(g,c,"x","z",r,e),f[p+1]=mn(g,c,"z","x",r,i);break;case 3:g.set(0,-1,0),f[p+0]=1-mn(g,c,"x","z",r,e),f[p+1]=1-mn(g,c,"z","x",r,i);break;case 4:g.set(0,0,1),f[p+0]=1-mn(g,c,"x","y",r,e),f[p+1]=1-mn(g,c,"y","x",r,t);break;case 5:g.set(0,0,-1),f[p+0]=mn(g,c,"x","y",r,e),f[p+1]=1-mn(g,c,"y","x",r,t);break}}};var it=n=>document.getElementById("sr-"+n),Kt=it("stage"),Qe=16,_t=12,Mt=4.2,Nc=1.62,bs={gallery:0,kitchen:40,spa:80,living:120},Oc=[{id:"living",name:"Living & Fireplace",blurb:"Bookmatched feature walls, statement fireplaces and living-room stone."}],Cc={"calacatta-oro":{base:"#f2ede4",cloud:"#cfc6b6",vein:"#b5964f",veins:16,vw:3.2,angle:.7,rough:.18},"nero-marquina":{base:"#121212",cloud:"#2a2a2a",vein:"#f4f4f4",veins:14,vw:2.6,angle:-.6,rough:.12},"travertino-navona":{base:"#d8c6a4",cloud:"#bfa87f",vein:"#a58e66",veins:46,vw:1.4,angle:0,rough:.55},"verde-alpi":{base:"#1d4a39",cloud:"#2f6e55",vein:"#d3e6da",veins:22,vw:2.2,angle:.3,rough:.14},"arabescato-corchia":{base:"#ebebec",cloud:"#b9bcc3",vein:"#7d818b",veins:24,vw:2.8,angle:1,rough:.2},"onice-miele":{base:"#cdbda0",cloud:"#e6dcc6",vein:"#a89878",veins:18,vw:2.2,angle:.5,rough:.35}};function Hi(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function ai(n,e){let t=parseInt(n.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`}function Ug(n,e=768,t=7){let i=document.createElement("canvas");i.width=i.height=e;let s=i.getContext("2d",{alpha:!1}),r=Hi(t);s.fillStyle=n.base,s.fillRect(0,0,e,e);for(let h=0;h<90;h++){let d=r()*e,f=r()*e,u=28+r()*260,g=18+r()*190;s.save(),s.translate(d,f),s.rotate((r()-.5)*1.7),s.scale(1,g/u);let _=s.createRadialGradient(0,0,0,0,0,u);_.addColorStop(0,ai(n.cloud,.035+r()*.12)),_.addColorStop(.58,ai(n.cloud,.025+r()*.045)),_.addColorStop(1,ai(n.cloud,0)),s.fillStyle=_,s.beginPath(),s.arc(0,0,u,0,Math.PI*2),s.fill(),s.restore()}let a=s.getImageData(0,0,e,e),o=a.data;for(let h=0;h<e;h++)for(let d=0;d<e;d++){let f=(h*e+d)*4,u=(r()-.5)*5.5+Math.sin(d*.035+h*.019)*.75+Math.sin(d*.009-h*.013)*.9;o[f]=Math.max(0,Math.min(255,o[f]+u)),o[f+1]=Math.max(0,Math.min(255,o[f+1]+u)),o[f+2]=Math.max(0,Math.min(255,o[f+2]+u))}s.putImageData(a,0,0),s.lineCap="round",s.lineJoin="round";let c=(h,d,f)=>{let u=()=>{s.beginPath(),s.moveTo(h[0][0],h[0][1]);for(let g=1;g<h.length-1;g++){let _=h[g],m=h[g+1];s.quadraticCurveTo(_[0],_[1],(_[0]+m[0])/2,(_[1]+m[1])/2)}s.lineTo(h[h.length-1][0],h[h.length-1][1])};u(),s.strokeStyle=ai(n.vein,f*.17),s.lineWidth=d*7.2,s.stroke(),u(),s.strokeStyle=ai(n.vein,f*.42),s.lineWidth=d*2.2,s.stroke(),u(),s.strokeStyle=ai(n.vein,f),s.lineWidth=Math.max(.38,d*.3),s.stroke(),s.save(),s.translate(-.7,-.55),u(),s.strokeStyle="rgba(255,255,255,.11)",s.lineWidth=Math.max(.35,d*.16),s.stroke(),s.restore()},l=Math.max(7,Math.round(n.veins*.55));for(let h=0;h<l;h++){let d=r()*e,f=r()*e,u=n.angle+(r()-.5)*.52,g=24+Math.floor(r()*30),_=n.vw*(.48+r()*1.1),m=[[d,f]];for(let p=0;p<g;p++)u+=(r()-.5)*.34,d+=Math.cos(u)*e/31,f+=Math.sin(u)*e/31,m.push([d,f]);if(c(m,_,.42+r()*.5),h%2===0){let p=Math.floor(m.length*(.28+r()*.48)),y=m[p],x=[],w=y[0],P=y[1],S=u+(r()-.5)*1.05;x.push([w,P]);for(let A=0;A<8+Math.floor(r()*8);A++)S+=(r()-.5)*.42,w+=Math.cos(S)*e/58,P+=Math.sin(S)*e/58,x.push([w,P]);c(x,_*.28,.24+r()*.25)}}for(let h=0;h<Math.round(n.veins*1.7);h++){let d=r()*e,f=r()*e,u=n.angle+(r()-.5)*.9;s.beginPath(),s.moveTo(d,f);for(let g=0;g<10;g++)u+=(r()-.5)*.48,d+=Math.cos(u)*e/105,f+=Math.sin(u)*e/105,s.lineTo(d,f);s.strokeStyle=ai(n.vein,.08+r()*.18),s.lineWidth=.35+r()*.55,s.stroke()}for(let h=0;h<e*1.3;h++){let d=r()*e,f=r()*e,u=.018+r()*.055;s.fillStyle=ai(n.vein,u),s.fillRect(d,f,.4+r()*.9,.4+r()*.9)}return i}function Sn(n,e=1,t=1){let i=new Zt(n);return i.colorSpace=dt,i.wrapS=i.wrapT=Zs,i.repeat.set(e,t),i.anisotropy=Math.min(Jt?.capabilities?.getMaxAnisotropy?.()||1,matchMedia("(max-width: 760px), (max-height: 520px) and (pointer: coarse)").matches?2:8),i}function Hg(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=t.createRadialGradient(n/2,n/2,2,n/2,n/2,n*.49);return i.addColorStop(0,"rgba(12,9,6,.34)"),i.addColorStop(.38,"rgba(12,9,6,.2)"),i.addColorStop(.72,"rgba(12,9,6,.07)"),i.addColorStop(1,"rgba(12,9,6,0)"),t.fillStyle=i,t.fillRect(0,0,n,n),e}function ws(n,e,t,i,s,r=.4){let a=v.contactShadow.clone();a.opacity=r;let o=new L(new gt(i,s),a);return o.rotation.x=-Math.PI/2,o.position.set(e,.026,t),o.renderOrder=1,n.add(o),o}var Ii=null,Jh=null,$h=null;function id(n,e,t,i=1,s=.39,r=.205,a=.165,o=14207931){if(!Ii){Ii=new lt;let g=new De({color:8416072,roughness:.86}),_=new De({color:10200954,roughness:.82}),m=[new De({color:3428153,roughness:.9,side:rt}),new De({color:4810567,roughness:.9,side:rt}),new De({color:5993805,roughness:.92,side:rt})],p=(x,w,P,S)=>{let A=new I().subVectors(w,x),B=new I(-A.z,0,A.x).normalize();B.lengthSq()<.01&&B.set(1,0,0);let E=[],b=[],k=9,J=4;for(let F=0;F<=k;F++){let W=F/k,te=x.clone().addScaledVector(A,W),j=P*Math.pow(Math.sin(Math.PI*W),.78);for(let Z=0;Z<=J;Z++){let oe=Z/J*2-1,$=te.clone().addScaledVector(B,oe*j);$.y+=.035*Math.sin(Math.PI*W)*(1-oe*oe),$.addScaledVector(A.clone().normalize(),-.018*Math.abs(oe)*Math.sin(Math.PI*W)),E.push($.x,$.y,$.z)}}for(let F=0;F<k;F++)for(let W=0;W<J;W++){let te=F*(J+1)+W,j=te+J+1;b.push(te,j,te+1,j,j+1,te+1)}let le=new Bt;le.setAttribute("position",new st(E,3)),le.setIndex(b),le.computeVertexNormals(),Ii.add(new L(le,S));let N=new nn([x.clone(),x.clone().lerp(w,.38).add(new I(0,.025,0)),x.clone().lerp(w,.72),w.clone()]);Ii.add(new L(new pn(N,12,.006,5,!1),_))};for(let x=0;x<5;x++){let w=x*Math.PI*2/5+.28,P=new I(Math.cos(w),0,Math.sin(w)),S=new I(-P.z,0,P.x),A=.66+x%2*.12,B=1.18+x%3*.12,E=new nn([new I(0,.05,0),P.clone().multiplyScalar(.22).add(new I(0,.52,0)),P.clone().multiplyScalar(.55).add(new I(0,B*.88,0)),P.clone().multiplyScalar(A).add(new I(0,B,0))]);Ii.add(new L(new pn(E,24,.012,7,!1),g));for(let b=2;b<=12;b++){let k=b/14,J=E.getPoint(k),le=E.getTangent(k).normalize(),N=(.43*Math.sin(Math.PI*k)+.06)*(1-x%2*.12);for(let F of[-1,1]){let W=S.clone().multiplyScalar(F).addScaledVector(P,.16).add(new I(0,-.2,0)).normalize(),te=J.clone().addScaledVector(le,.012),j=te.clone().addScaledVector(W,N);p(te,j,.052+(1-k)*.018,m[(x+b+(F>0?1:0))%m.length])}}}let y=new L(new xt(.14,20,12),new De({color:5464132,roughness:1}));y.scale.set(1,.18,1),y.position.set(0,.025,0),Ii.add(y),Jh=new pt({color:14207931,roughness:.36,clearcoat:.18}),$h=new De({color:3155229,roughness:1})}let c=new lt;c.position.set(e,0,t),c.scale.setScalar(i),n.add(c);let l=o===14207931?Jh:new pt({color:o,roughness:.4,clearcoat:.12}),h=new L(new Re(r,a,s,48,1,!1),l);h.position.y=s/2,c.add(h);let d=new L(new Tt(r-.007,.018,10,48),l);d.position.y=s-.008,c.add(d);let f=new L(new sn(r-.031,40),$h);f.rotation.x=-Math.PI/2,f.position.y=s+.002,c.add(f);let u=Ii.clone(!0);return u.position.y=s+.004,c.add(u),c}function Ng(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d");t.fillStyle="#c9b99e",t.fillRect(0,0,n,n);let i=Hi(4817);for(let s=0;s<7e3;s++){let r=145+Math.floor(i()*65);t.fillStyle="rgba("+r+","+(r-7)+","+(r-18)+","+(.012+i()*.025)+")",t.fillRect(i()*n,i()*n,1+i()*2,1+i()*2)}t.strokeStyle="rgba(72,59,43,.16)",t.lineWidth=2;for(let s=1;s<3;s++){let r=n*s/3;t.beginPath(),t.moveTo(r,0),t.lineTo(r,n),t.moveTo(0,r),t.lineTo(n,r),t.stroke()}t.strokeStyle="rgba(255,248,232,.18)",t.lineWidth=1;for(let s=1;s<3;s++){let r=n*s/3+2;t.beginPath(),t.moveTo(r,0),t.lineTo(r,n),t.moveTo(0,r),t.lineTo(n,r),t.stroke()}return e}var hr=null,Jt,gn,Dt,Fc=!1,xn=!1,Kh=!1,an={},bn=null,Ss=0,li=!1,Io=!1,Pc=!1,Ro=0,Ao=0,Ui=0,ci=0,Vn=68,To="day",Lc=null,Do=null,Ic=null,Co="polished",Po=[],jh=new Eo,Qh=new ae,v={},sd={},Bc=[],rd=[],od=[];function Uo(n,e){if(window.__track)return window.__track(n,e);fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:n,id:e}),keepalive:!0}).catch(()=>{})}var ed=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2;function Og(n){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.beginPath(),t.arc(64,64,46,0,Math.PI*2),t.fillStyle="rgba(12,10,8,.55)",t.fill(),t.lineWidth=5,t.strokeStyle="#ecd29a",t.stroke(),t.fillStyle="#ecd29a",t.font="600 56px Inter, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n,64,68);let i=new Zt(e);return i.colorSpace=dt,i}function Fg(n){let e=document.createElement("canvas");e.width=512,e.height=128;let t=e.getContext("2d");t.fillStyle="rgba(12,10,8,.78)",t.beginPath(),t.roundRect(6,20,500,88,44),t.fill(),t.lineWidth=3,t.strokeStyle="#dcb870",t.stroke(),t.fillStyle="#f4ede1",t.font="500 34px Inter, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(n+"  \u2192",256,66);let i=new Zt(e);return i.colorSpace=dt,i}function Bg(){let n=Sn(kg(),2.2,1.4);v.plaster=new De({color:16777215,map:n,roughness:.98,bumpMap:n,bumpScale:.006}),v.ceiling=new je({color:15986405,side:rt}),v.dark=new De({color:1841687,roughness:.6,metalness:.3}),v.brass=new De({color:13214042,roughness:.3,metalness:.9});let e=Sn(Vg(),1.2,1.8);v.walnut=new De({color:16777215,map:e,roughness:.58,metalness:0,bumpMap:e,bumpScale:.018}),v.glow=new je({color:16773328}),v.warmGlow=new je({color:16767392}),v.glass=new pt({color:14871016,transparent:!0,opacity:.16,roughness:.12,metalness:.02,transmission:.24,thickness:.18,depthWrite:!1,envMapIntensity:1.05,side:rt});let t=Sn(sr("#cbbfa9"),2.5,2.5),i=Sn(zg(),3.2,2.2),s=Sn(Gg(),2.4,1.6);v.fabric=new De({color:16777215,map:t,roughness:.96,bumpMap:t,bumpScale:.018}),v.upholstery=new De({color:16777215,map:Sn(sr("#938879"),3,2),roughness:.98,bumpMap:t,bumpScale:.022}),v.rug=new De({color:16777215,map:i,roughness:1,bumpMap:i,bumpScale:.028}),v.leather=new pt({color:16777215,map:s,roughness:.66,clearcoat:.12,clearcoatRoughness:.5,bumpMap:s,bumpScale:.012});let r=Sn(sr("#b5a38e"),3.1,2.1);v.sofa=new De({color:11903886,map:r,roughness:.96,bumpMap:r,bumpScale:.01}),v.ceramic=new pt({color:14207927,roughness:.28,clearcoat:.4}),v.blackGlass=new pt({color:1119254,roughness:.12,metalness:.28,clearcoat:1,clearcoatRoughness:.08}),v.steel=new De({color:10199715,roughness:.26,metalness:.82}),v.kitchenIvory=new pt({color:15525853,roughness:.72,metalness:0,clearcoat:.08,clearcoatRoughness:.7}),v.kitchenInset=new De({color:16315886,roughness:.82}),v.kitchenHardware=new De({color:12029265,roughness:.27,metalness:.86}),v.appliance=new De({color:10199716,roughness:.24,metalness:.84}),v.applianceGlass=new pt({color:1053718,roughness:.12,metalness:.28,clearcoat:1,clearcoatRoughness:.08});let a=Sn(Ng(),2.2,2.2);v.floor=new De({map:a,roughness:.78,metalness:0,bumpMap:a,bumpScale:.009});let o=new Zt(Hg());o.colorSpace=dt,v.contactShadow=new je({map:o,transparent:!0,opacity:.42,depthWrite:!1,side:rt});for(let[c,l]of Object.entries(Cc)){let h=Ug(l,256,c.length*97+c.charCodeAt(0));sd[c]=h;let d=Sn(h),f=l.rough<.3;v[c]=new De({map:d,bumpMap:d,bumpScale:l.rough>.4?.009:.004,roughness:l.rough,metalness:0,envMapIntensity:f?1.35:.78}),v[c].userData.stoneId=c,v[c+":floor"]=v.floor}}function re(n,e,t,i,s,r,a,o){let c=new L(new Te(e,t,i),s);return c.position.set(r,a,o),n.add(c),c}function ze(n,e,t,i,s,r,a,o,c=.035){let l=new L(new Ms(e,t,i,8,Math.min(c,e*.44,t*.44,i*.44)),s);return l.position.set(r,a,o),n.add(l),l}function rn(n,e,t,i,s,r,a,o,c,l=.025){return kc(ze(n,e,t,i,v[s],r,a,o,l),c)}function kg(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=Hi(2147);t.fillStyle="#e8e0d3",t.fillRect(0,0,n,n);for(let s=0;s<4500;s++){let r=Math.floor(205+i()*42),a=.025+i()*.055;t.fillStyle="rgba("+r+","+(r-3)+","+(r-10)+","+a+")",t.fillRect(i()*n,i()*n,1+i()*3,1+i()*3)}for(let s=0;s<48;s++){let r=i()*n,a=i()*n,o=20+i()*100,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(255,255,255,.08)"),c.addColorStop(1,"rgba(110,91,66,0)"),t.fillStyle=c,t.fillRect(r-o,a-o,o*2,o*2)}return e}function sr(n,e=256){let t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),s=Hi(n.charCodeAt(1)*127+512);i.fillStyle=n,i.fillRect(0,0,e,e);for(let r=0;r<e;r+=3)i.strokeStyle="rgba(255,255,255,.055)",i.lineWidth=1,i.beginPath(),i.moveTo(r,0),i.lineTo(r,e),i.stroke(),i.strokeStyle="rgba(25,20,16,.045)",i.beginPath(),i.moveTo(0,r),i.lineTo(e,r),i.stroke();for(let r=0;r<4500;r++){let a=.015+s()*.045;i.fillStyle=s()>.5?"rgba(255,255,255,"+a+")":"rgba(20,15,12,"+a+")",i.fillRect(s()*e,s()*e,1,1)}return t}function zg(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=Hi(712);t.fillStyle="#74695e",t.fillRect(0,0,n,n);for(let s=0;s<n;s+=3)t.strokeStyle="rgba(245,237,222,.045)",t.lineWidth=1,t.beginPath(),t.moveTo(0,s),t.lineTo(n,s),t.stroke();for(let s=0;s<n;s+=4)t.strokeStyle="rgba(38,31,24,.035)",t.lineWidth=1,t.beginPath(),t.moveTo(s,0),t.lineTo(s,n),t.stroke();for(let s=0;s<7e3;s++){let r=.012+i()*.055;t.fillStyle=i()>.5?"rgba(255,255,255,"+r+")":"rgba(20,16,12,"+r+")",t.fillRect(i()*n,i()*n,1+i()*1.4,1)}return t.strokeStyle="rgba(226,211,187,.34)",t.lineWidth=3,t.strokeRect(17,17,n-34,n-34),t.strokeStyle="rgba(47,38,30,.2)",t.lineWidth=1,t.strokeRect(25,25,n-50,n-50),e}function Gg(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=Hi(3301);t.fillStyle="#49382d",t.fillRect(0,0,n,n);for(let s=0;s<110;s++){let r=i()*n,a=i()*n,o=12+i()*65,c=t.createRadialGradient(r,a,0,r,a,o);c.addColorStop(0,"rgba(206,169,132,.10)"),c.addColorStop(1,"rgba(8,5,3,0)"),t.fillStyle=c,t.fillRect(r-o,a-o,o*2,o*2)}for(let s=0;s<4500;s++){let r=.025+i()*.07;t.fillStyle=i()>.5?"rgba(225,193,157,"+r+")":"rgba(5,4,3,"+r+")",t.fillRect(i()*n,i()*n,1,1)}return e}function Vg(n=256){let e=document.createElement("canvas");e.width=e.height=n;let t=e.getContext("2d"),i=Hi(9182);t.fillStyle="#5a3b27",t.fillRect(0,0,n,n);for(let s=0;s<115;s++){let r=s/115*n,a=3+i()*10;t.beginPath(),t.moveTo(0,r);for(let o=0;o<=n;o+=32)t.lineTo(o,r+Math.sin(o/49+s*.7)*a+Math.sin(o/13+s)*1.2);t.strokeStyle=s%5===0?"rgba(205,158,104,.13)":"rgba(12,7,4,.11)",t.lineWidth=s%5===0?2.2:.8,t.stroke()}return e}function kc(n,e){return n.userData.stoneTarget=e,Bc.push(n),n}function Lo(n,e,t,i,s,r,a,o,c=0){let l=new L(new gt(e,t),v[i]);return l.position.set(s,r,a),l.rotation.y=c,n.add(l),kc(l,o)}function Dc(n,e,t,i,s,r){re(n,.025,r,.035,v.brass,e-s/2,t,i),re(n,.025,r,.035,v.brass,e+s/2,t,i),re(n,s+.025,.025,.035,v.brass,e,t-r/2,i),re(n,s+.025,.025,.035,v.brass,e,t+r/2,i)}function ad(n,e,t,i,s,r=!1){let a=r?new Te(.025,e,.025):new Te(e,.025,.025),o=new L(a,new je({color:16766618}));return o.position.set(t,i,s),n.add(o),o}function Fo(n,e){let t=new L(new gt(Qe,_t),e);t.rotation.x=-Math.PI/2,n.add(t);let i=new L(new gt(Qe,_t),v.ceiling);i.rotation.x=Math.PI/2,i.position.y=Mt,n.add(i);let s=[[Qe,0,Mt/2,-_t/2,0],[Qe,0,Mt/2,_t/2,Math.PI],[_t,-Qe/2,Mt/2,0,Math.PI/2],[_t,Qe/2,Mt/2,0,-Math.PI/2]];for(let[r,a,o,c,l]of s){let h=new L(new gt(r,Mt),v.plaster);h.position.set(a,o,c),h.rotation.y=l,n.add(h)}re(n,Qe,.12,.05,v.dark,0,.06,-_t/2+.03),re(n,Qe,.12,.05,v.dark,0,.06,_t/2-.03),re(n,.05,.12,_t,v.dark,-Qe/2+.03,.06,0),re(n,.05,.12,_t,v.dark,Qe/2-.03,.06,0),re(n,Qe-.2,.03,.06,v.warmGlow,0,Mt-.06,-_t/2+.1),re(n,Qe-.2,.03,.06,v.warmGlow,0,Mt-.06,_t/2-.1),re(n,.06,.03,_t-.2,v.warmGlow,-Qe/2+.1,Mt-.06,0),re(n,.06,.03,_t-.2,v.warmGlow,Qe/2-.1,Mt-.06,0)}function Bo(n,e){for(let[t,i]of e){let s=new L(new Re(.145,.145,.025,32),v.kitchenHardware);s.position.set(t,Mt-.015,i),n.add(s);let r=new L(new sn(.095,32),v.glow);r.rotation.x=Math.PI/2,r.position.set(t,Mt-.002,i),n.add(r)}}function Ho(n,e,t,i,s,r,a,o=0,c=null,l=!1){let h=new lt;h.position.set(s,r,a),h.rotation.y=o,re(h,t+.12,i+.12,.05,v.dark,0,0,-.03);let d=v[e];l&&(d=d.clone(),d.map&&(d.map=d.map.clone(),d.map.repeat.x=-1,d.map.offset.x=1,d.map.needsUpdate=!0));let f=new L(new Ms(t,i,.08,3,.018),d);return h.add(f),c&&(kc(f,c),f.userData.stoneMirror=l),re(h,t+.2,.03,.12,v.brass,0,-i/2-.1,.04),n.add(h),h}function rr(n,e,t,i,s){let r=new lt,a=e==="right";return r.position.set(a?Qe/2-.04:-Qe/2+.04,1.2,t),r.rotation.y=a?-Math.PI/2:Math.PI/2,re(r,1.5,2.5,.06,v.brass,0,0,0),re(r,1.3,2.35,.08,v.walnut,0,-.02,.01),re(r,.05,.5,.06,v.brass,.5,0,.06),n.add(r),{to:s,label:i,pos:new I(a?Qe/2-.6:-Qe/2+.6,1.35,t),wall:e}}function Wg(n,e){let t=an[e],i=bs[e];t.stands.forEach((s,r)=>{let a=new L(new yo(.28,.38,48),new je({color:15520410,transparent:!0,opacity:.9,side:rt,depthTest:!1}));a.rotation.x=-Math.PI/2,a.position.set(s[0],.03,s[1]),a.renderOrder=5;let o=new L(new sn(.28,32),new je({color:15520410,transparent:!0,opacity:.18,side:rt,depthTest:!1}));a.add(o),o.position.z=0;let c=new L(new sn(.7,16),new je({visible:!1,side:rt}));a.add(c),c.userData={kind:"stand",room:e,index:r},Po.push(c),a.userData.standIndex=r,n.add(a),t.rings.push(a)}),t.doors.forEach(s=>{let r=new ms(new Ai({map:Fg(s.label),transparent:!0,depthTest:!1}));r.scale.set(1.9,.475,1),r.position.copy(s.pos),r.position.y=2.85,r.renderOrder=6,r.userData={kind:"door",to:s.to},n.add(r),Po.push(r),t.sprites.push(r)}),t.products.forEach(s=>{let r=new ms(new Ai({map:Og("+"),transparent:!0,depthTest:!1}));r.scale.set(.46,.46,1),r.position.set(...s.pos),r.renderOrder=7,r.userData={kind:"product",id:s.id,base:.46},n.add(r),Po.push(r),t.sprites.push(r)})}function ko(n,e,t){e.traverse(i=>{i.isMesh&&(i.castShadow=!1,i.receiveShadow=!1)}),e.position.x=bs[n],e.visible=!1,gn.add(e),an[n]={group:e,rings:[],sprites:[],...t},Wg(e,n)}function cd(){let n=new lt;Fo(n,v.floor),[{x:-5.55,id:"calacatta-oro",name:"CALACATTA ORO"},{x:-1.85,id:"nero-marquina",name:"NERO MARQUINA"},{x:1.85,id:"arabescato-corchia",name:"ARABESCATO"},{x:5.55,id:"verde-alpi",name:"VERDE ALPI"}].forEach(({x:a,id:o,name:c})=>{Ho(n,o,3.48,3.16,a,1.93,-_t/2+.16,0,null),Dc(n,a,1.93,-5.77,3.66,3.34);let l=new lt;l.position.set(a,.34,-5.76),re(l,1.82,.24,.055,v.dark,0,0,0),re(l,1.72,.012,.012,v.brass,0,-.105,.035);let h=document.createElement("canvas");h.width=512,h.height=80;let d=h.getContext("2d");d.fillStyle="#211b15",d.fillRect(0,0,512,80),d.fillStyle="#e7cf9d",d.font="500 29px Georgia",d.textAlign="center",d.textBaseline="middle",d.fillText(c,256,40);let f=new L(new gt(1.58,.16),new je({map:new Zt(h),transparent:!0}));f.position.set(0,0,.032),l.add(f),n.add(l);let u=new ys(16769725,11,8,Math.PI/6,.7,1.4);u.position.set(a,3.86,-4.45),u.target.position.set(a,1.95,-5.72),n.add(u,u.target)});let t=(a,o,c,l)=>{let h=a==="left"?-Qe/2+.16:Qe/2-.16,d=a==="left"?Math.PI/2:-Math.PI/2;Ho(n,c,2.72,3.02,h,1.91,o,d,null);let f=new lt;f.position.set(h+(a==="left"?.065:-.065),1.91,o),f.rotation.y=d;let u=.026,g=2.88,_=3.18;re(f,u,_,.035,v.brass,-g/2,0,0),re(f,u,_,.035,v.brass,g/2,0,0),re(f,g+u,u,.035,v.brass,0,-_/2,0),re(f,g+u,u,.035,v.brass,0,_/2,0),n.add(f);let m=new lt;m.position.set(h+(a==="left"?.09:-.09),.34,o),m.rotation.y=d,re(m,1.55,.22,.045,v.dark,0,0,0);let p=document.createElement("canvas");p.width=440,p.height=72;let y=p.getContext("2d");y.fillStyle="#211b15",y.fillRect(0,0,440,72),y.fillStyle="#e7cf9d",y.font="500 25px Georgia",y.textAlign="center",y.textBaseline="middle",y.fillText(l,220,36);let x=new L(new gt(1.3,.14),new je({map:new Zt(p),transparent:!0}));x.position.z=.027,m.add(x),n.add(m);let w=new ys(16768949,8,7,Math.PI/5,.72,1.5);w.position.set(h+(a==="left"?1.1:-1.1),3.65,o),w.target.position.set(h,1.9,o),n.add(w,w.target)};t("left",-2.65,"travertino-navona","TRAVERTINE"),t("left",2.25,"onice-miele","HONEY ONYX"),t("right",-3.45,"arabescato-corchia","ARABESCATO"),t("right",-.25,"nero-marquina","NERO MARQUINA"),ze(n,5.25,.62,1.72,v.dark,0,.36,.15,.055),ze(n,5.05,.09,1.55,v.walnut,0,.715,.15,.035),rn(n,5.12,.075,1.62,"travertino-navona",0,.795,.15,null,.025),re(n,4.82,.018,.035,v.brass,0,.84,-.63),re(n,4.82,.018,.035,v.brass,0,.84,.93),[["calacatta-oro","CALACATTA ORO",-1.62,-.19],["nero-marquina","NERO MARQUINA",0,-.19],["travertino-navona","TRAVERTINE",1.62,-.19],["verde-alpi","VERDE ALPI",-1.62,.49],["arabescato-corchia","ARABESCATO",0,.49],["onice-miele","HONEY ONYX",1.62,.49]].forEach(([a,o,c,l])=>{let h=new lt;h.position.set(c,.855,l),ze(h,1.48,.045,.57,v.dark,0,0,0,.018);let d=new L(new Ms(1.39,.022,.48,3,.012),v[a]);d.position.set(0,.031,-.025),h.add(d),re(h,1.42,.012,.014,v.brass,0,.046,-.267),re(h,1.42,.012,.014,v.brass,0,.046,.217),re(h,.014,.012,.48,v.brass,-.704,.046,-.025),re(h,.014,.012,.48,v.brass,.704,.046,-.025);let f=document.createElement("canvas");f.width=384,f.height=56;let u=f.getContext("2d");u.fillStyle="#211b15",u.fillRect(0,0,384,56),u.fillStyle="#e7cf9d",u.font="500 22px Georgia",u.textAlign="center",u.textBaseline="middle",u.fillText(o,192,28);let g=new L(new gt(.78,.105),new je({map:new Zt(f),transparent:!0,side:rt}));g.rotation.x=-Math.PI/2,g.position.set(0,.049,.155),h.add(g),n.add(h)});for(let a=-2;a<=2;a++)re(n,.72,.018,.012,v.kitchenHardware,a*.86,.48,.997),re(n,.16,.025,.035,v.brass,a*.86,.48,1.02);re(n,4.72,.075,.035,v.dark,0,.12,1.025);for(let a of[-2.42,2.42])re(n,.035,.5,1.48,v.brass,a,.39,.15);for(let a=-6;a<=6;a++)re(n,.045,.055,10.6,v.walnut,a*.54,Mt-.11,0);for(let a of[-3.8,0,3.8])ad(n,11,0,Mt-.16,a);Bo(n,[[-5,-3],[0,-3],[5,-3],[-5,2],[0,2],[5,2]]);let s=new L(new Te(11.8,.025,.035),v.kitchenHardware);s.position.set(0,Mt-.22,-4.45),n.add(s);let r=rr(n,"right",4.25,"Kitchen Countertops","kitchen");ko("gallery",n,{stands:[[0,4.2],[-4.35,-.15],[4.35,-.15]],doors:[r],products:[{id:"calacatta-oro",pos:[-5.55,1.95,-_t/2+.34]},{id:"nero-marquina",pos:[-1.85,1.95,-_t/2+.34]},{id:"arabescato-corchia",pos:[1.85,1.95,-_t/2+.34]},{id:"verde-alpi",pos:[5.55,1.95,-_t/2+.34]},{id:"travertino-navona",pos:[-Qe/2+.4,1.95,-2.65]},{id:"onice-miele",pos:[-Qe/2+.4,1.95,2.25]}],lights:[[-4,3.5,-1],[4,3.5,-1],[0,3.6,3],[0,3.4,-4]]})}function Xg(){let n=new lt;Fo(n,v.floor);let e=n.children.find(H=>H.geometry?.type==="PlaneGeometry"&&Math.abs(H.position.x+Qe/2)<.001&&Math.abs(H.position.y-Mt/2)<.001&&Math.abs(H.position.z)<.001);e&&n.remove(e);let t=(H,Q,ce,me)=>{let de=new L(new gt(H,Q),v.plaster);de.position.set(-Qe/2,me,ce),de.rotation.y=Math.PI/2,n.add(de)};t(2.45,Mt,-4.775,Mt/2),t(4.45,Mt,3.775,Mt/2),t(5.1,.66,-1,.33),t(5.1,.66,-1,3.67),Bo(n,[[-5,-3],[0,-3],[5,-3],[-5,2],[0,2],[5,2]]);for(let H=-3;H<=3;H++){let Q=new L(new Te(.026,.032,6.25),v.walnut);Q.position.set(H*.62,4.075,-.62),n.add(Q)}let i=new L(new Te(4.15,.018,.025),v.kitchenHardware);i.position.set(0,4.045,-3.78),n.add(i);let s=-5.58,r=-5.17;ze(n,7.55,.86,.76,v.kitchenIvory,.35,.43,s,.035),re(n,7.42,.12,.08,v.dark,.35,.12,-5.16),rn(n,7.82,.085,.9,"calacatta-oro",.35,.895,s,"kitchen",.025),Lo(n,8.35,1.62,"arabescato-corchia",.35,1.82,-5.965,"kitchen"),re(n,8.42,.025,.045,v.kitchenHardware,.35,2.65,-5.93);let a=(H,Q,ce,me,de,Pe="right")=>{re(n,me,de,.045,v.kitchenIvory,H,Q,ce),re(n,me-.18,de-.18,.018,v.kitchenInset,H,Q,ce+.03);for(let ue of[-1,1])re(n,.055,de-.035,.018,v.kitchenIvory,H+ue*(me/2-.035),Q,ce+.046);for(let ue of[-1,1])re(n,me-.035,.055,.018,v.kitchenIvory,H,Q+ue*(de/2-.035),ce+.046);let He=H+(Pe==="right"?1:-1)*(me*.34),Xe=new L(new Re(.018,.018,.18,12),v.kitchenHardware);Xe.position.set(He,Q,ce+.09),n.add(Xe);let Ue=new L(new xt(.025,12,8),v.kitchenHardware);Ue.position.set(He,Q-.09,ce+.09),n.add(Ue)};for(let H of[-2.75,-1.48,1.06,2.33,3.6])a(H,.47,r,1.17,.68),re(n,1.12,.018,.02,v.dark,H,.82,r+.018);for(let H of[-2.1,.35,2.8])re(n,2.28,.035,.025,v.kitchenHardware,H,.985,r+.07);ze(n,1.42,2.66,.86,v.kitchenIvory,-4.72,1.36,-5.55,.025),ze(n,1.28,2.48,.78,v.appliance,-4.72,1.37,-5.48,.025),re(n,.61,2.38,.045,v.applianceFace,-5.04,1.37,-5.055),re(n,.61,2.38,.045,v.applianceFace,-4.4,1.37,-5.055),re(n,.025,2.15,.055,v.dark,-4.72,1.39,-5.02);for(let H of[-4.94,-4.5])re(n,.025,.78,.045,v.kitchenHardware,H,1.43,-4.99),re(n,.025,.78,.045,v.kitchenHardware,H,2.08,-4.99);re(n,.34,.18,.025,v.applianceGlass,-4.72,1.55,-5.005),re(n,.27,.055,.018,v.kitchenHardware,-4.72,1.83,-4.98),ze(n,1.32,2.92,.82,v.kitchenIvory,4.72,1.48,-5.56,.025);for(let H of[1.02,2.02]){ze(n,1.02,.78,.075,v.applianceGlass,4.72,H,-5.105,.035),re(n,.88,.045,.035,v.appliance,4.72,H+.34,-5.055),re(n,.18,.025,.02,v.kitchenHardware,4.72,H+.34,-5.025);for(let Q of[4.42,4.72,5.02]){let ce=new L(new Re(.025,.025,.018,16),v.kitchenHardware);ce.rotation.x=Math.PI/2,ce.position.set(Q,H+.24,-5.045),n.add(ce)}}re(n,1.25,.08,.86,v.kitchenIvory,4.72,2.99,-5.56);for(let H of[-3.05,1.55,3.45])ze(n,1.78,.96,.58,v.kitchenIvory,H,3.18,-5.66,.025),a(H,3.18,-5.345,1.62,.82),re(n,1.52,.018,.02,v.kitchenHardware,H,2.73,-5.3);let o=new L(new Re(.27,.72,.82,8,1,!1),v.appliance);o.rotation.y=Math.PI/4,o.position.set(-.58,3.05,-5.72),n.add(o),ze(n,.62,.68,.34,v.appliance,-.58,3.78,-5.72,.025),ze(n,1.92,.16,.78,v.appliance,-.58,2.56,-5.56,.055),re(n,1.9,.035,.79,v.kitchenHardware,-.58,2.47,-5.55),re(n,1.68,.035,.04,v.dark,-.58,2.63,-5.13);let c=new L(new Re(.075,.075,.035,24),v.kitchenHardware);c.rotation.x=Math.PI/2,c.position.set(-.58,1.83,-5.78),n.add(c);let l=new L(new Re(.022,.022,.42,16),v.kitchenHardware);l.rotation.z=Math.PI/2,l.position.set(-.79,1.83,-5.78),n.add(l);let h=new L(new xt(.045,16,12),v.kitchenHardware);h.position.set(-.99,1.83,-5.78),n.add(h);let d=new L(new Re(.018,.018,.34,16),v.kitchenHardware);d.rotation.z=Math.PI/2,d.position.set(-1.16,1.83,-5.78),n.add(d);let f=new L(new Re(.018,.018,.12,16),v.kitchenHardware);f.position.set(-1.31,1.77,-5.78),n.add(f);let u=new L(new Re(.035,.035,.025,20),v.kitchenHardware);u.rotation.x=Math.PI/2,u.position.set(-.58,1.83,-5.735),n.add(u),ze(n,1.55,.025,.66,v.applianceGlass,-.58,.96,-5.55,.025);for(let[H,Q]of[[-.98,-5.34],[-.2,-5.34],[-.98,-5.76],[-.2,-5.76]]){let ce=new L(new Tt(.16,.008,8,40),new je({color:12567746}));ce.rotation.x=-Math.PI/2,ce.position.set(H,.979,Q),n.add(ce)}ze(n,1.18,.58,.075,v.applianceGlass,-.58,.48,-5.115,.025),re(n,1.04,.035,.035,v.appliance,-.58,.78,-5.065),re(n,.9,.018,.018,v.kitchenHardware,-.58,.72,-5.045),re(n,.25,.035,.018,v.appliance,-.58,.16,-5.06),ze(n,4.48,.88,1.26,v.kitchenIvory,0,.44,-.62,.045),rn(n,4.92,.105,1.62,"calacatta-oro",0,.925,-.62,"kitchen",.035),rn(n,.105,.88,1.48,"calacatta-oro",-2.245,.46,-.62,"kitchen",.025),rn(n,.105,.88,1.48,"calacatta-oro",2.245,.46,-.62,"kitchen",.025),rn(n,4.55,.86,.085,"calacatta-oro",0,.46,.055,"kitchen",.035),re(n,4.22,.055,.065,v.dark,0,.09,.105),re(n,4.46,.018,.022,v.kitchenHardware,0,.88,.105),ze(n,4.08,.62,.055,v.walnut,0,.46,.112,.025);for(let H=0;H<43;H++){let Q=-1.98+H*.094,ce=new L(new Te(.012,.54,.018),v.kitchenHardware);ce.position.set(Q,.46,.151),n.add(ce)}for(let H of[-1.28,0,1.28])ze(n,1.12,.31,.025,v.walnut,H,.46,.165,.018),re(n,.78,.014,.018,v.kitchenHardware,H,.46,.187);re(n,4.12,.018,.022,v.kitchenHardware,0,.79,.153),re(n,4.12,.018,.022,v.kitchenHardware,0,.13,.153),ze(n,.98,.035,.62,v.appliance,1.05,.986,-.66,.08),ze(n,.78,.018,.43,v.applianceGlass,1.05,1.005,-.66,.07);let g=new L(new Re(.027,.034,.38,20),v.kitchenHardware);g.position.set(1.05,1.19,-1.14),n.add(g);let _=new L(new Tt(.22,.027,12,40,Math.PI),v.kitchenHardware);_.rotation.z=Math.PI,_.position.set(1.05,1.37,-1.14),n.add(_);let m=new L(new Re(.024,.024,.19,16),v.kitchenHardware);m.rotation.x=Math.PI/2,m.position.set(1.05,1.27,-.96),n.add(m);let p=new L(new Re(.012,.016,.14,12),v.kitchenHardware);p.position.set(1.25,1.12,-1.13),p.rotation.z=-.72,n.add(p);let y=new L(new Tt(.065,.009,8,32),v.steel);y.rotation.x=-Math.PI/2,y.position.set(1.05,.998,-.66),n.add(y);let x=new L(new sn(.043,24),v.dark);x.rotation.x=-Math.PI/2,x.position.set(1.05,1.001,-.66),n.add(x);for(let[H,Q]of[-1.55,1.55].entries()){let ce=new lt;ce.name="fallback-kitchen-stool-"+H,ce.position.set(Q,0,.92);let me=new De({color:2696738,metalness:.58,roughness:.32});for(let Ue of[-1,1])for(let ue of[-1,1]){let U=new L(new Re(.021,.034,.69,16),me);U.position.set(Ue*.19,.35,ue*.17),U.rotation.z=Ue*.045,U.rotation.x=-ue*.04,ce.add(U);let ye=new L(new Re(.027,.03,.095,14),v.kitchenHardware);ye.position.set(Ue*.2,.075,ue*.18),ce.add(ye)}let de=new L(new Tt(.245,.013,8,48),v.kitchenHardware);de.rotation.x=Math.PI/2,de.position.y=.29,ce.add(de);let Pe=new L(new Re(.285,.27,.13,48),v.walnut);Pe.position.y=.69,ce.add(Pe);let He=new L(new xt(1,32,20),v.upholstery);He.scale.set(.285,.085,.285),He.position.y=.785,ce.add(He);let Xe=new L(new Tt(.272,.009,8,48),v.kitchenHardware);Xe.rotation.x=Math.PI/2,Xe.position.y=.79,ce.add(Xe),ze(ce,.61,.49,.16,v.upholstery,0,1.02,.22,.17),ze(ce,.55,.42,.12,v.upholstery,0,1.025,.13,.15),re(ce,.34,.014,.012,v.kitchenHardware,0,1,.205),n.add(ce)}let w=new L(new Te(7.35,.018,.025),new je({color:16767398,toneMapped:!1}));w.position.set(.35,2.69,-5.24),n.add(w);for(let H of[-2.55,0,2.55]){let Q=new ut(16766624,.38,2.4,2);Q.position.set(H,2.58,-5.02),n.add(Q)}re(n,4.12,.045,.045,v.dark,0,.075,.105);let P=new L(new Te(3.85,.018,.02),new je({color:16765594,toneMapped:!1}));P.position.set(0,.105,.16),n.add(P);let S=new ut(16763271,.28,2.8,2);S.position.set(0,.18,.34),n.add(S);for(let H of[-1.48,0,1.48]){let Q=new L(new Re(.006,.006,1.05,8),v.dark);Q.position.set(H,3.66,-.62),n.add(Q);let ce=new L(new Re(.07,.07,.025,24),v.kitchenHardware);ce.position.set(H,4.16,-.62),n.add(ce);let me=new L(new Re(.052,.065,.09,20),v.kitchenHardware);me.position.set(H,3.12,-.62),n.add(me);let de=new L(new xt(.185,32,24),new pt({color:16117473,roughness:.22,metalness:.01,transmission:.18,thickness:.12,ior:1.42,clearcoat:.35,side:rt}));de.position.set(H,2.94,-.62),n.add(de);let Pe=new L(new xt(.065,20,16),new De({color:16767392,emissive:16759134,emissiveIntensity:.42,roughness:.32}));Pe.position.set(H,2.94,-.62),n.add(Pe);let He=new ut(16766887,.28,2.8,2);He.position.set(H,2.86,-.62),n.add(He)}re(n,4.18,.018,.018,v.kitchenHardware,0,.985,.115);for(let H of[-1.88,-.94,0,.94,1.88]){let Q=new L(new Te(.009,.54,.004),new je({color:10259314,transparent:!0,opacity:.24}));Q.position.set(H,.47,.101),n.add(Q)}let A=ze(n,.72,.035,.36,v.walnut,-1.55,.995,-.72,.035);A.rotation.y=-.12;let B=new L(new Te(.56,.004,.006),v.kitchenHardware);B.position.set(-1.55,1.014,-.72),B.rotation.y=-.12,n.add(B);let E=new L(new Re(.055,.072,.24,20),new pt({color:6713418,roughness:.18,transmission:.12,clearcoat:.6}));E.position.set(-1.82,1.13,-.68),n.add(E);let b=new L(new Re(.022,.03,.075,16),v.brass);b.position.set(-1.82,1.285,-.68),n.add(b);let k=new L(new xt(.16,28,16,0,Math.PI*2,0,Math.PI/2),new pt({color:14207927,roughness:.24,clearcoat:.45}));k.position.set(-2.25,.99,-.68),n.add(k);let J=new L(new Te(7.1,.025,.035),v.dark);J.position.set(.35,2.68,-5.19),n.add(J);for(let H of[-3.62,4.32])re(n,.035,.72,.045,v.kitchenHardware,H,.48,-5.12);for(let H of[2.35,3.55]){re(n,.82,.76,.05,v.dark,H,2.12,-5.28),re(n,.74,.68,.025,v.walnut,H,2.12,-5.245),re(n,.72,.018,.035,v.kitchenHardware,H,1.78,-5.22),ad(n,.68,H,2.48,-5.21);let Q=new L(new Re(.075,.1,.22,24),v.ceramic);Q.position.set(H,1.94,-5.19),n.add(Q)}let le=ze(n,.78,.035,.38,v.kitchenHardware,-1.68,.99,-.52,.035),N=new L(new Gn([new ae(0,0),new ae(.09,.025),new ae(.15,.11),new ae(.16,.24),new ae(.12,.34),new ae(.075,.39),new ae(.07,.44),new ae(.1,.47)],32),new pt({color:15196113,roughness:.23,metalness:.025,clearcoat:.65,clearcoatRoughness:.2}));N.position.set(-1.68,1,-.52),n.add(N);let F=new De({color:6845263,roughness:.9}),W=[new pt({color:16051938,roughness:.48,subsurface:.12,side:rt}),new pt({color:15261130,roughness:.52,subsurface:.1,side:rt})],te=new De({color:13018219,roughness:.58,metalness:.12}),j=[[-1.91,1.82,-.54],[-1.53,1.93,-.58],[-1.72,2,-.43],[-1.38,1.83,-.48],[-1.88,1.96,-.35]];for(let H=0;H<j.length;H++){let[Q,ce,me]=j[H],de=-1.68+(H-2)*.025,Pe=-.52+H%2*.025,He=new nn([new I(de,1.42,Pe),new I(de+(Q-de)*.35,1.56,Pe+(me-Pe)*.35),new I(Q,ce-.1,me)]),Xe=new L(new pn(He,18,.008,7,!1),F);n.add(Xe);let Ue=new lt;Ue.position.set(Q,ce,me),Ue.scale.setScalar(.82);for(let ye=0;ye<7;ye++){let Me=ye*Math.PI*2/7,Fe=new L(new xt(1,14,10),W[(H+ye)%2]);Fe.scale.set(.052,.092,.024),Fe.position.set(Math.cos(Me)*.066,Math.sin(Me)*.066,0),Fe.rotation.z=Me+Math.PI/2,Ue.add(Fe)}let ue=new L(new xt(.039,16,12),te);ue.position.z=.022,Ue.add(ue);let U=new L(new xt(.032,12,8),F);U.scale.set(1,.65,1),U.position.y=-.06,Ue.add(U),n.add(Ue)}ze(n,.72,2.82,3.38,v.walnut,7.42,1.48,-4.12,.045),re(n,.045,2.62,3.16,v.dark,7.035,1.52,-4.12),re(n,.035,2.52,3.02,v.kitchenIvory,7,1.52,-4.12),rn(n,.94,.09,3.5,"calacatta-oro",6.98,.965,-4.12,"kitchen",.025);for(let H=0;H<13;H++){let Q=-5.56+H*.24;re(n,.035,2.35,.035,v.walnut,6.968,1.62,Q)}for(let H of[1.62,2.22,2.82]){re(n,.42,.045,2.85,v.kitchenHardware,6.72,H,-4.12);let Q=new L(new Te(.025,.014,2.72),new je({color:16766883,toneMapped:!1}));Q.position.set(6.48,H-.055,-4.12),n.add(Q)}ze(n,.52,.42,.58,v.appliance,6.63,1.25,-4.62,.06),re(n,.42,.16,.035,v.applianceGlass,6.32,1.31,-4.62),re(n,.38,.035,.025,v.kitchenHardware,6.29,1.48,-4.62);let Z=new lt;for(let H=0;H<3;H++){let Q=new L(new Re(.095,.075,.105,24),v.ceramic);Q.position.set(6.55,2.34,-5.28+H*.2),Z.add(Q);let ce=new L(new Re(.13,.13,.018,24),v.kitchenHardware);ce.position.set(6.55,2.28,-5.28+H*.2),Z.add(ce)}n.add(Z);let oe=new L(new Gn([new ae(0,0),new ae(.08,.02),new ae(.13,.16),new ae(.09,.28),new ae(.06,.34)],24),v.ceramic);oe.position.set(6.55,2.24,-3.52),n.add(oe);for(let H of[-5.15,-4.12,-3.09])re(n,.035,.26,.94,v.kitchenIvory,6.97,.42,H),re(n,.02,.018,.34,v.kitchenHardware,6.935,.46,H);re(n,.08,.055,3.15,v.dark,7,.08,-4.12);let $=new lt,_e=document.createElement("canvas");_e.width=1024,_e.height=512;let Y=_e.getContext("2d"),se=Y.createLinearGradient(0,0,0,512);se.addColorStop(0,"#8fb7ce"),se.addColorStop(.55,"#c2d2d1"),se.addColorStop(1,"#ead7bb"),Y.fillStyle=se,Y.fillRect(0,0,1024,512);for(let H=0;H<7;H++){let Q=90+H*145,ce=80+H%3*48,me=95+H%2*38,de=Y.createRadialGradient(Q,ce,8,Q,ce,me);de.addColorStop(0,"rgba(255,255,255,.22)"),de.addColorStop(1,"rgba(255,255,255,0)"),Y.fillStyle=de,Y.fillRect(Q-me,ce-me/2,me*2,me)}let ve=new Zt(_e);ve.colorSpace=dt;let ee=new je({map:ve,side:rt}),O=new L(new gt(58,24),ee);O.rotation.y=Math.PI/2,O.position.set(-42,9,-1),$.add(O);let K=new je({color:14210504,transparent:!0,opacity:.26,side:rt,depthWrite:!1}),X=new L(new gt(38,7),K);X.rotation.y=Math.PI/2,X.position.set(-31,3.1,-1),$.add(X);let ne=[{x:-14.8,z:-6.2,w:4.4,h:8.2,d:1.55,c:10127736,rows:9,cols:5},{x:-15.35,z:-.65,w:5.1,h:9.4,d:1.7,c:11575693,rows:11,cols:6},{x:-15.8,z:5.25,w:4.8,h:7.6,d:1.5,c:9142645,rows:8,cols:5},{x:-19.2,z:-6.8,w:4.8,h:10.2,d:1.15,c:9144704,rows:12,cols:6},{x:-21.5,z:.2,w:4.9,h:13.8,d:1.25,c:10132113,rows:16,cols:6},{x:-26.5,z:-7.2,w:6.4,h:15.4,d:1.45,c:8292747,rows:18,cols:7},{x:-29.8,z:5.6,w:5.8,h:12.1,d:1.35,c:10919053,rows:14,cols:7},{x:-35,z:-2.6,w:7.8,h:18.2,d:1.75,c:8885914,rows:20,cols:8},{x:-39,z:6.5,w:8.2,h:16.2,d:1.8,c:10328977,rows:18,cols:8}],Ae=[new De({color:3230551,roughness:.24,metalness:.18,emissive:1056034,emissiveIntensity:.12}),new De({color:9348778,roughness:.2,metalness:.28}),new De({color:5860464,roughness:.28,metalness:.16})],z=new De({color:12761512,roughness:.78}),Be=new De({color:5593945,roughness:.92});ne.forEach((H,Q)=>{let ce=new De({color:H.c,roughness:.88}),me=new L(new Te(H.d,H.h,H.w),ce);me.position.set(H.x,H.h/2-1.25,H.z),$.add(me);let de=new L(new Te(H.d+.18,.16,H.w+.18),Be);de.position.set(H.x,H.h-1.25,H.z),$.add(de);let Pe=new L(new Te(H.d*.72,.72,H.w*.25),z);Pe.position.set(H.x-.03,H.h-.78,H.z+(Q%2?-.35:.35)),$.add(Pe);let He=H.rows*H.cols,Xe=new Te(.03,.27,.22),Ue=new Ci(Xe,Ae[Q%Ae.length],He),ue=new bt,U=0;for(let ye=0;ye<H.rows;ye++)for(let Me=0;Me<H.cols;Me++){let Fe=-.25+ye*((H.h-2.1)/Math.max(1,H.rows-1)),Ge=H.z-H.w*.39+Me*(H.w*.78/Math.max(1,H.cols-1));ue.position.set(H.x+H.d/2+.016,Fe,Ge),ue.updateMatrix(),Ue.setMatrixAt(U++,ue.matrix)}if(Ue.instanceMatrix.needsUpdate=!0,$.add(Ue),Q<4)for(let ye=2;ye<H.rows-1;ye+=3){let Me=new L(new Te(.32,.045,H.w*.78),z);Me.position.set(H.x+H.d/2+.13,-1.25+1+ye*((H.h-2.1)/Math.max(1,H.rows-1))-.12,H.z),$.add(Me);let Fe=new L(new Te(.025,.19,H.w*.78),new De({color:6712683,metalness:.62,roughness:.38}));Fe.position.set(H.x+H.d/2+.28,Me.position.y+.12,H.z),$.add(Fe)}});let be=new De({color:6640452,roughness:1}),xe=[5401688,6321757,7439205,8161645].map(H=>new De({color:H,roughness:.96}));for(let H=0;H<5;H++){let Q=-6.8+H*3.05,ce=-12.2-H%2*.38,me=2.35+H%3*.24,de=new L(new Re(.045,.075,me,10),be);de.position.set(ce,me/2-.15,Q),$.add(de);for(let Pe=0;Pe<9;Pe++){let He=Pe*2.399+H*.37,Xe=Pe<6?.34:.18,Ue=.29+Pe%3*.045,ue=new L(new xt(Ue,16,12),xe[(H+Pe)%xe.length]);ue.position.set(ce+Math.cos(He)*Xe,me-.02+Pe%4*.13,Q+Math.sin(He)*Xe),ue.scale.set(1.05,.88,.98),$.add(ue)}}let Ee=new L(new gt(46,30),new De({color:6712684,roughness:.98}));Ee.rotation.x=-Math.PI/2,Ee.position.set(-25,-.12,-1),$.add(Ee),ne.forEach(H=>{for(let Q=3;Q<H.rows;Q+=3){let ce=-.25+Q*((H.h-2.1)/Math.max(1,H.rows-1))-.17,me=new L(new Te(.055,.035,H.w*.84),z);me.position.set(H.x+H.d/2+.025,ce,H.z),$.add(me)}}),n.add($);let Ye=new De({color:11840152,roughness:.96}),ke=new De({color:7830392,roughness:.92}),R=new L(new Te(1.5,.16,30),Ye);R.position.set(-12,-.02,-1),$.add(R);let M=new L(new Te(.22,.22,30),ke);M.position.set(-12.82,.02,-1),$.add(M);for(let H=0;H<4;H++){let Q=-5.7+H*4.15,ce=-11.25,me=new L(new Re(.045,.065,1.75,9),be);me.position.set(ce,.88,Q),$.add(me);let de=new L(new xt(.68,14,12),xe[H%xe.length]);de.position.set(ce,2.05,Q),de.scale.set(.82,1,.82),$.add(de);let Pe=new lt,He=new L(new Re(.025,.04,3.5,8),Be);He.position.y=1.75,Pe.add(He);let Xe=new L(new Te(.48,.035,.035),Be);Xe.position.set(.2,3.43,0),Pe.add(Xe);let Ue=new L(new Re(.12,.16,.12,12),Be);Ue.position.set(.42,3.36,0),Pe.add(Ue),Pe.position.set(-11.45,.08,Q+1.35),$.add(Pe)}let q=[6846331,10195330,3423040];for(let H=0;H<3;H++){let Q=new lt,ce=new L(new Te(.72,.42,1.72),new De({color:q[H],metalness:.42,roughness:.34}));ce.position.y=.43,Q.add(ce);let me=new L(new Te(.62,.38,.88),new De({color:5399658,metalness:.18,roughness:.2}));me.position.set(0,.81,-.08),Q.add(me);for(let de of[-.56,.56])for(let Pe of[-.39,.39]){let He=new L(new Re(.14,.14,.09,12),new De({color:2106150,roughness:.9}));He.rotation.z=Math.PI/2,He.position.set(Pe,.25,de),Q.add(He)}Q.position.set(-13.05,.02,-5.1+H*4.15),$.add(Q)}ne.forEach(H=>{for(let Q=3;Q<H.rows;Q+=3){let ce=-.25+Q*((H.h-2.1)/Math.max(1,H.rows-1))-.17,me=new L(new Te(.055,.035,H.w*.84),z);me.position.set(H.x+H.d/2+.025,ce,H.z),$.add(me)}}),n.add($);let fe=new De({color:15196113,roughness:.98,side:rt,metalness:0}),ie=-Qe/2+.19,he=3.43,Ie=.76,ge=he-Ie;for(let[H,Q]of[[-3.08,.88],[1.08,.88]]){let ce=new gt(Q,ge,36,24),me=ce.attributes.position;for(let He=0;He<me.count;He++){let Xe=(me.getX(He)+Q/2)/Q,Ue=(me.getY(He)+ge/2)/ge,ue=Math.cos(Xe*Math.PI*22)*(.035+.012*Math.sin(Ue*Math.PI)),U=Math.pow(Math.max(0,1-Ue),5)*.035*Math.cos(Xe*Math.PI*4);me.setZ(He,ue+U)}ce.computeVertexNormals();let de=new L(ce,fe);de.position.set(ie,(he+Ie)/2,H),de.rotation.y=Math.PI/2,n.add(de);for(let He=0;He<9;He++){let Xe=new L(new Tt(.035,.009,6,12),v.kitchenHardware);Xe.rotation.x=Math.PI/2,Xe.position.set(ie,he-.035,H-Q/2+.055+He*(Q-.11)/8),n.add(Xe)}let Pe=new L(new Te(.025,.035,Q),v.kitchenIvory);Pe.position.set(ie+.018,Ie+.018,H),n.add(Pe)}let Le=new L(new Re(.022,.022,5.45,12),v.kitchenHardware);Le.rotation.x=Math.PI/2,Le.position.set(ie,3.49,-1),n.add(Le);for(let H of[-3.78,1.78]){let Q=new L(new xt(.065,12,10),v.kitchenHardware);Q.position.set(ie,3.49,H),n.add(Q)}let Oe=new L(new gt(5,2.7),new pt({color:15068910,transparent:!0,opacity:.045,roughness:.08,metalness:.04,transmission:.22,thickness:.018,side:rt,depthWrite:!1}));Oe.position.set(-Qe/2+.075,2,-1),Oe.rotation.y=Math.PI/2,n.add(Oe);for(let H of[-3.55,1.55])re(n,.085,2.86,.085,v.dark,-Qe/2+.02,2,H);for(let H of[.66,3.34])re(n,.085,.085,5.08,v.dark,-Qe/2+.02,H,-1);re(n,.09,2.68,.07,v.dark,-Qe/2+.015,2,-1),re(n,.2,.075,5.16,v.kitchenHardware,-Qe/2+.1,.62,-1);let Ve=rr(n,"right",2.5,"Vanities & Baths","spa"),pe=rr(n,"left",4,"Slab Gallery","gallery");ko("kitchen",n,{stands:[[-4.15,4.25],[4.4,1],[0,-.25]],doors:[Ve,pe],products:[{id:"calacatta-oro",pos:[0,1.15,-.62]},{id:"arabescato-corchia",pos:[-.3,1.85,-5.9]},{id:"nero-marquina",pos:[3.3,1,-5.45]},{id:"travertino-navona",pos:[4.2,.2,2.8]}],lights:[[-4,3.4,0],[4,3.4,0],[0,3.4,3],[0,3.4,-4]]})}function qg(){let n=new lt;Fo(n,v.floor),Bo(n,[[-5,-3],[0,-3],[5,-3],[-5,2],[5,2]]),re(n,12.4,3.62,.22,v.walnut,-.8,2.02,-5.86),re(n,1.65,3.22,.12,v.dark,-5.55,2.02,-5.68),re(n,2.72,3.22,.12,v.dark,3.18,2.02,-5.68);for(let O of[-6.28,-6.02,-5.76,-5.5,-5.24,-4.98,2,2.26,2.52,2.78,3.04,3.3,3.56,3.82,4.08,4.34])re(n,.045,3.05,.075,v.walnut,O,2.02,-5.57);for(let O of[-4.78,1.82,4.55]){let K=new L(new Te(.018,2.95,.02),v.warmGlow);K.position.set(O,2.02,-5.54),n.add(K)}Ho(n,"arabescato-corchia",3.05,3.28,-2.82,2.05,-5.64,0,"living"),Ho(n,"arabescato-corchia",3.05,3.28,.25,2.05,-5.64,0,"living",!0),Dc(n,-2.82,2.05,-5.53,3.18,3.4),Dc(n,.25,2.05,-5.53,3.18,3.4),re(n,3.35,1.12,.25,v.blackGlass,-1.28,.78,-5.42),re(n,3.62,.12,.42,v["nero-marquina"],-1.28,.17,-5.26),re(n,3.62,.075,.42,v["nero-marquina"],-1.28,1.39,-5.26);let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),i=t.createRadialGradient(128,164,8,128,142,128);i.addColorStop(0,"rgba(255,245,196,.98)"),i.addColorStop(.24,"rgba(255,178,75,.94)"),i.addColorStop(.58,"rgba(255,94,28,.72)"),i.addColorStop(1,"rgba(255,62,12,0)"),t.fillStyle=i,t.fillRect(0,0,256,256),t.beginPath(),t.moveTo(128,250),t.bezierCurveTo(48,210,80,150,112,112),t.bezierCurveTo(112,76,132,45,154,14),t.bezierCurveTo(155,83,222,123,181,203),t.bezierCurveTo(166,234,148,246,128,250),t.fillStyle="rgba(255,178,74,.82)",t.fill();let s=new Zt(e);s.colorSpace=dt;let r=new Ai({map:s,transparent:!0,depthWrite:!1,blending:Vr});for(let O=0;O<7;O++){let K=new ms(r),X=.36+O%3*.07,ne=.62+O%2*.13;K.scale.set(X,ne,1),K.position.set(-2.72+O*.48,.69,-5.2),K.userData={baseX:X,baseY:ne,phase:O*.83},n.add(K),rd.push(K)}for(let O=0;O<5;O++){let K=new L(new Re(.045,.055,.62,12),new De({color:2169108,roughness:.92}));K.rotation.z=O%2?-.16:.12,K.position.set(-2.45+O*.58,.29,-5.12),n.add(K)}for(let O=0;O<18;O++){let K=new L(new xt(.025+O%3*.008,8,6),new je({color:O%2?16739117:16760938}));K.position.set(-2.85+O*37%100/100*3.1,.29+O%3*.025,-5.08),n.add(K)}let a=new ut(16751179,2.6,5,2);a.position.set(-1.28,.82,-4.95),n.add(a),od.push(a);let o=new ys(16769725,16,9,Math.PI/5,.72,1.3);o.position.set(-1.2,3.9,-3.65),o.target.position.set(-1.2,2.05,-5.55),n.add(o,o.target);for(let O of[-4.82,2.25]){let K=new L(new Re(.105,.105,.035,28),v.brass);K.rotation.x=Math.PI/2,K.position.set(O,2.72,-5.49),n.add(K);let X=new L(new Re(.022,.022,.34,16),v.brass);X.position.set(O,2.91,-5.34),n.add(X);let ne=new L(new Re(.105,.16,.22,24,1,!0),v.ceramic);ne.position.set(O,3.12,-5.34),n.add(ne);let Ae=new ut(16766885,.42,2.6,2);Ae.position.set(O,3.02,-5.08),n.add(Ae)}ze(n,4.8,.34,.52,v.walnut,3.1,.48,-5.05,.045),re(n,4.45,.035,.04,v.brass,3.1,.67,-4.78);for(let O=0;O<7;O++)re(n,.018,.25,.012,v.dark,1.25+O*.6,.48,-4.78);let c=new lt;c.name="luxury-curved-sectional-sofa",ze(c,4.42,.22,1.34,v.dark,0,.2,1.72,.11),ze(c,4.3,.34,1.34,v.sofa,0,.43,1.72,.2);for(let O of[-1.72,1.72])for(let K of[1.18,2.25]){let X=new L(new Re(.04,.055,.17,18),v.kitchenHardware);X.position.set(O,.085,K),c.add(X)}for(let O of[-1.36,0,1.36]){let K=ze(c,1.28,.23,1.08,v.sofa,O,.66,1.78,.13);K.rotation.x=-.012;let X=new De({color:7232330,roughness:.96}),ne=new L(new Tt(.5,.008,6,48),X);ne.scale.set(1.18,.28,.72),ne.position.set(O,.78,1.77),c.add(ne)}let l=new nn([new I(-2.08,.91,1.68),new I(-2.02,1.02,1.38),new I(-1.78,1.08,1.18),new I(-1.35,1.12,1.12),new I(0,1.14,1.1),new I(1.35,1.12,1.12),new I(1.78,1.08,1.18),new I(2.02,1.02,1.38),new I(2.08,.91,1.68)]),h=new L(new pn(l,88,.24,20,!1),v.sofa);c.add(h);let d=new nn([new I(-2,1.06,1.34),new I(-1.72,1.2,1),new I(-1.25,1.25,.94),new I(0,1.27,.92),new I(1.25,1.25,.94),new I(1.72,1.2,1),new I(2,1.06,1.34)]),f=new L(new pn(d,72,.012,8,!1),new De({color:12166542,roughness:.92}));c.add(f);for(let O of[-1.34,0,1.34]){let K=ze(c,1.22,.62,.3,v.sofa,O,1.08,1.27,.17);K.rotation.z=O<0?-.018:O>0?.018:0}let u=Sn(sr("#b6a28a"),2,2),g=new pt({color:16777215,map:u,roughness:.96,bumpMap:u,bumpScale:.014});for(let[O,K,X,ne]of[[-1.48,.91,1.58,-.17],[1.48,.91,1.58,.17]]){let Ae=ze(c,.56,.38,.2,g,O,K,X,.14);Ae.rotation.z=ne}c.position.set(3.2,0,-.72),c.rotation.y=-1,c.scale.set(.74,.92,.84),n.add(c),ze(n,4.28,.16,.78,v.dark,-1.28,.105,-4.72,.065),rn(n,4.42,.105,.88,"nero-marquina",-1.28,.235,-4.72,"living",.055),re(n,4.12,.018,.022,v.brass,-1.28,.292,-4.265);let _=new L(new Te(3.7,.014,.018),new je({color:16766112,toneMapped:!1}));_.position.set(-1.28,.035,-4.255),n.add(_);let m=new ut(16763276,.22,2.2,2);m.position.set(-1.28,.13,-4.18),n.add(m),re(n,3.92,.025,.055,v.dark,-1.28,.025,-4.25);let p=new je({color:11968900,transparent:!0,opacity:.42});for(let[O,K,X,ne]of[[10.35,.018,0,-3.56],[10.35,.018,0,1.72],[.018,5.28,-5.16,-.92],[.018,5.28,5.16,-.92]]){let Ae=new L(new Te(O,.004,K),p);Ae.position.set(X,.043,ne),n.add(Ae)}let y=new L(new gt(10.6,5.35),v.rug);y.rotation.x=-Math.PI/2,y.position.set(0,.035,-.92),n.add(y),ws(n,3.2,-.72,1.65,3.55,.34),ws(n,-3.7,-.45,1.35,3.15,.28);let x=-.95,w=-.28;ze(n,2.05,.18,1.08,v.dark,x,.48,w,.2),rn(n,2.18,.12,1.16,"nero-marquina",x,.61,w,"living",.14);for(let O of[x-.66,x+.66])for(let K of[w-.29,w+.29]){let X=new L(new Re(.032,.052,.42,20),v.brass);X.position.set(O,.25,K),n.add(X)}for(let O=0;O<3;O++){let K=ze(n,.46,.045,.3,O===1?v.fabric:v.dark,x-.28+O*.12,.71,w-.04+O*.035,.012);K.rotation.y=-.12+O*.08,n.add(K)}let P=new L(new xt(.16,32,20,0,Math.PI*2,0,Math.PI/2),v.ceramic);P.position.set(x+.58,.74,w+.08),n.add(P);let S=[[-3.65,-1.85],[-3.75,.95]];for(let[O,[K,X]]of S.entries()){let ne=new lt;ne.name="sculpted-barrel-lounge-chair-"+O,ze(ne,1.24,.16,1.02,v.walnut,0,.24,0,.09),ze(ne,1.12,.2,.94,v.sofa,0,.49,.04,.18),ze(ne,1.02,.15,.84,v.fabric,0,.61,.06,.16);let Ae=new nn([new I(-.58,.72,-.04),new I(-.58,.94,-.25),new I(-.42,1.08,-.48),new I(0,1.12,-.56),new I(.42,1.08,-.48),new I(.58,.94,-.25),new I(.58,.72,-.04)]);ne.add(new L(new pn(Ae,56,.13,16,!1),v.sofa)),ze(ne,.86,.42,.14,v.fabric,0,.91,-.39,.1);for(let be of[-.53,.53])ze(ne,.2,.27,.68,v.sofa,be,.68,.1,.09);for(let be of[-.48,.48])for(let xe of[-.34,.34]){let Ee=new L(new Re(.022,.032,.2,16),v.brass);Ee.position.set(be,.1,xe),ne.add(Ee)}let z=x-K,Be=w-X;ne.rotation.y=Math.atan2(z,Be),ne.position.set(K,0,X),n.add(ne),ws(n,K,X,.98,1.18,.3)}let A=new De({color:13220255,roughness:.72});for(let O=0;O<2;O++){let K=new L(new Re(.105,.105,.012,32),A);K.position.set(x+.12+O*.22,.685,w+.31),n.add(K)}let B=new L(new Re(.055,.09,.14,24),v.ceramic);B.position.set(x+.58,.84,w+.08),n.add(B),ze(n,.72,.48,.7,v.walnut,-6.55,.28,-.92,.08);let E=new L(new Re(.14,.2,.42,28),v.ceramic);E.position.set(-6.55,.75,-.92),n.add(E);let b=ze(n,.82,.12,.68,v.walnut,6.45,.52,-2.95,.06),k=new L(new Re(.025,.04,.42,16),v.brass);k.position.set(6.45,.79,-2.95),n.add(k);let J=new L(new Re(.16,.27,.3,32,1,!0),v.fabric);J.position.set(6.45,1.15,-2.95),n.add(J);let le=new ut(16766368,1.15,3,2);le.position.set(6.45,1.12,-2.95),n.add(le),id(n,6.55,3.25,1.02,.55,.3,.23,7432284);let N=document.createElement("canvas");N.width=768,N.height=512;let F=N.getContext("2d"),W=F.createLinearGradient(0,0,0,512);W.addColorStop(0,"#7f98a2"),W.addColorStop(.5,"#d8c6ac"),W.addColorStop(1,"#b9a88f"),F.fillStyle=W,F.fillRect(0,0,768,512);let te=F.createRadialGradient(560,110,5,560,110,190);te.addColorStop(0,"rgba(255,236,194,.8)"),te.addColorStop(1,"rgba(255,236,194,0)"),F.fillStyle=te,F.fillRect(300,0,468,350);for(let O=0;O<3;O++){let K=-10;for(;K<780;){let X=28+((K*7+O*31)%55+55)%55,ne=90+((K*11+O*71)%210+210)%210;F.fillStyle=["#829093","#5d7075","#3c5055"][O],F.fillRect(K,430-ne,X,ne),F.fillStyle="rgba(247,218,168,.35)";for(let Ae=450-ne;Ae<420;Ae+=22)for(let z=K+6;z<K+X-4;z+=13)F.fillRect(z,Ae,5,8);K+=X+4}}let j=new Zt(N);j.colorSpace=dt;let Z=new L(new gt(3.5,3),new je({map:j}));Z.position.set(Qe/2-.045,2.1,1.1),Z.rotation.y=-Math.PI/2,n.add(Z);for(let O of[-.7,2.9])re(n,.08,3.1,.08,v.dark,Qe/2-.02,2.1,O);for(let O of[.58,3.62])re(n,.08,.08,3.68,v.dark,Qe/2-.02,O,1.1);re(n,.08,3,.07,v.dark,Qe/2-.015,2.1,1.1);let oe=new De({color:15064526,map:Sn(sr("#d8cfbf"),1.4,2.8),roughness:.98,side:rt,transparent:!0,opacity:.92});for(let[O,K]of[[-.48,.92],[2.68,.92]]){let X=new gt(K,3.12,28,24),ne=X.attributes.position;for(let z=0;z<ne.count;z++){let Be=(ne.getX(z)+K/2)/K,be=Math.cos(Be*Math.PI*18)*.035;ne.setZ(z,be)}X.computeVertexNormals();let Ae=new L(X,oe);Ae.position.set(Qe/2-.11,2.1,O),Ae.rotation.y=-Math.PI/2,n.add(Ae);for(let z=0;z<7;z++){let Be=new L(new xt(.025,10,8),v.brass);Be.position.set(Qe/2-.12,3.66,O-K/2+.08+z*(K-.16)/6),n.add(Be)}}let $=new L(new Re(.025,.025,3.9,12),v.brass);$.rotation.x=Math.PI/2,$.position.set(Qe/2-.1,3.72,1.1),n.add($);for(let O=-6;O<=6;O++)re(n,.04,.045,10.6,v.walnut,O*.58,Mt-.12,0);let _e=new L(new Tt(.72,.025,12,80),v.brass);_e.position.set(0,3.18,-.15),_e.rotation.x=Math.PI/2,n.add(_e);for(let[O,K]of[[-.68,-.15],[.68,-.15],[0,-.83]]){let X=new L(new Re(.009,.009,.96,10),v.kitchenHardware);X.position.set(O,3.68,K),n.add(X);let ne=new L(new Re(.045,.045,.035,20),v.kitchenHardware);ne.position.set(O,4.15,K),n.add(ne)}for(let O=0;O<6;O++){let K=new L(new xt(.075,16,12),v.warmGlow),X=O*Math.PI/3;K.position.set(Math.cos(X)*.62,3.15,-.15+Math.sin(X)*.62),n.add(K)}for(let O of[-5.45,2.9])for(let K=0;K<9;K++)re(n,.035,3.15,.055,v.walnut,O+K*.12,2.02,-5.62);for(let O of[-5.5,2.8])re(n,.025,3.35,.04,v.brass,O,2.02,-5.55);re(n,4,.12,.62,v["travertino-navona"],-1.28,.08,-5.12);let Y=new L(new Re(.025,.035,1.8,16),v.brass);Y.position.set(6.55,.95,-4.05),n.add(Y);let se=new L(new Re(.28,.32,.07,32),v.dark);se.position.set(6.55,.05,-4.05),n.add(se);let ve=new L(new Re(.22,.34,.42,32,1,!0),v.fabric);ve.position.set(6.55,1.92,-4.05),n.add(ve);let ee=rr(n,"left",-3.6,"The Slab Gallery","gallery");ko("living",n,{stands:[[0,5.8],[-4.5,.8],[4.3,.8]],doors:[ee],products:[{id:"arabescato-corchia",pos:[-1.28,2.05,-5.35]},{id:"nero-marquina",pos:[-.72,.75,.18]},{id:"calacatta-oro",pos:[-2.82,2.05,-5.35]}],lights:[[-4.2,3.4,-1.8],[3.8,3.4,-1.8],[-.8,3.4,3.6],[-.8,3.4,-4.2]]})}var Yg=!1;function Zg(){Yg=!0}function Jg(){let n=new lt;Fo(n,v.floor);let e=n.children.find(C=>C.isMesh&&C.geometry?.type==="PlaneGeometry");e&&(e.material=v["travertino-navona"].clone(),e.material.roughness=.64,e.material.envMapIntensity=.62),Bo(n,[[-4,-2],[0,-2],[4,-2],[-4,3],[4,3]]);let t=new L(new gt(6.4,3.3),new je({color:2762274}));t.position.set(-2.2,1.9,-_t/2+.08),n.add(t);let i=new L(new gt(6.2,3.1),v["onice-miele"]);i.position.set(-2.2,1.9,-_t/2+.1),n.add(i),re(n,6.5,.06,.06,v.brass,-2.2,.3,-_t/2+.1);let s=Lo(n,1.72,3.08,"travertino-navona",1.72,1.88,-5.91,"spa");s.material=s.material.clone(),s.material.roughness=.62,s.material.envMapIntensity=.62;for(let C of[.84,2.6]){let D=new L(new Te(.022,3.12,.035),v.brass);D.position.set(C,1.88,-5.875),n.add(D)}let r=new L(new Te(1.68,.018,.02),new je({color:16767142,toneMapped:!1}));r.position.set(1.72,3.43,-5.86),n.add(r);let a=new ut(16765856,.52,2.6,2);a.position.set(1.72,3.05,-5.42),n.add(a),ze(n,4.2,.78,.7,v.walnut,4.65,.47,-5.58,.045),rn(n,4.34,.075,.82,"travertino-navona",4.65,.91,-5.58,"spa",.035);let o=Lo(n,4.35,2.45,"travertino-navona",4.65,2.18,-5.965,"spa"),c=new pt({color:10201514,metalness:.42,roughness:.12,envMapIntensity:1.5,clearcoat:.7,clearcoatRoughness:.1});ze(n,3.72,1.82,.075,v.brass,4.65,2.18,-5.79,.18),ze(n,3.56,1.68,.045,c,4.65,2.18,-5.735,.16);for(let C of[2.72,6.58]){ze(n,.07,.92,.08,v.brass,C,2.2,-5.69,.03);let D=new L(new _o(.05,.5,6,14),v.warmGlow);D.position.set(C,2.2,-5.61),n.add(D);let G=new ut(16766368,.55,2.2,2);G.position.set(C,2.2,-5.22),n.add(G)}let l=new pt({color:15789284,roughness:.24,clearcoat:.42,clearcoatRoughness:.22,side:rt}),h=[new ae(.025,.018),new ae(.27,.018),new ae(.38,.045),new ae(.445,.115),new ae(.46,.16),new ae(.435,.175),new ae(.39,.13),new ae(.32,.065),new ae(.13,.038),new ae(.025,.038)];for(let C of[3.55,5.75]){let D=new L(new Gn(h,64),l);D.position.set(C,.91,-5.55),n.add(D);let G=new L(new Re(.045,.045,.012,24),v.brass);G.position.set(C,.955,-5.55),n.add(G);let V=new nn([new I(C,1.02,-5.18),new I(C,1.22,-5.18),new I(C,1.36,-5.18),new I(C,1.36,-5.06),new I(C,1.25,-5)]),we=new L(new pn(V,32,.021,12,!1),v.brass);n.add(we);let Ne=new L(new Re(.022,.022,.018,18),v.steel);Ne.rotation.x=Math.PI/2,Ne.position.set(C,1.25,-4.995),n.add(Ne);let We=new L(new Re(.035,.035,.045,20),v.brass);We.position.set(C+.17,1.035,-5.18),n.add(We);let qe=new L(new Te(.025,.018,.13),v.brass);qe.position.set(C+.17,1.08,-5.18),n.add(qe)}for(let C of[3.35,4.65,5.95])ze(n,1.12,.48,.04,v.walnut,C,.48,-5.17,.025),re(n,.32,.018,.025,v.brass,C,.53,-5.125);for(let C=0;C<25;C++){let D=new L(new Te(.012,.34,.012),v.walnut);D.position.set(2.98+C*.139,.48,-5.143),n.add(D)}re(n,3.85,.025,.035,v.warmGlow,4.65,1.05,-5.11);let d=new L(new Re(.022,.022,1,16),v.brass);d.rotation.z=Math.PI/2,d.position.set(6.45,1.04,-4.98),n.add(d);let f=ze(n,.4,.08,.26,v.fabric,6.1,1,-5.08,.025),u=new ut(16767144,1.15,3.8,2);u.position.set(4.65,2.15,-5),n.add(u);let g=new De({color:13810062,metalness:.68,roughness:.28});for(let[C,D,G,V]of[[4.65,3.045,3.48,.018],[4.65,1.315,3.48,.018],[2.91,2.18,.018,1.73],[6.39,2.18,.018,1.73]]){let we=new L(new Te(G,V,.012),g);we.position.set(C,D,-5.7),n.add(we)}let _=new ut(16768949,.32,2.8,2);_.position.set(4.65,3,-5.28),n.add(_);let m=new ut(16763271,.42,2.6,2);m.position.set(4.65,.22,-4.92),n.add(m);let p=new L(new Te(3.55,.012,.035),new je({color:16766888,toneMapped:!1}));p.position.set(4.65,.105,-5.08),n.add(p);let y=new L(new Te(3.62,.018,.018),new je({color:16766112,toneMapped:!1}));y.position.set(4.65,.105,-5),n.add(y);for(let C of[2.48,6.82]){let D=new L(new Te(.045,2.46,.075),v["travertino-navona"]);D.position.set(C,2.18,-5.88),n.add(D)}let x=new je({color:16766362,toneMapped:!1});for(let[C,D,G,V]of[[4.65,3.1,3.65,.025],[4.65,1.26,3.65,.025],[2.78,2.18,.025,1.84],[6.52,2.18,.025,1.84]]){let we=new L(new Te(G,V,.018),x);we.position.set(C,D,-5.825),n.add(we)}for(let C of[-5.34,.94]){let D=new L(new Te(.026,2.92,.025),x);D.position.set(C,1.92,-5.82),n.add(D);let G=new ut(16763266,.72,2.5,2);G.position.set(C,2.05,-5.5),n.add(G)}for(let C=0;C<13;C++){let D=-5.05+C*.47,G=new L(new Te(.018,2.82,.035),new De({color:9401943,roughness:.5,metalness:.12}));G.position.set(D,1.92,-5.78),n.add(G)}let w=new pt({color:15657698,roughness:.2,clearcoat:.78,clearcoatRoughness:.13});ze(n,.72,.92,.22,v["travertino-navona"],-5.15,2.12,-5.79,.055),ze(n,.34,.48,.12,v.dark,-5.15,2.18,-5.64,.035),ze(n,.25,.39,.035,v.brass,-5.15,2.18,-5.55,.025);let P=new L(new xt(1,40,28),w);P.scale.set(.48,.22,.61),P.position.set(-5.15,.48,-5.02),n.add(P);let S=new L(new Tt(.39,.035,12,48),w);S.scale.set(1,.72,1.28),S.rotation.x=Math.PI/2,S.position.set(-5.15,.65,-5),n.add(S);let A=new L(new xt(1,32,20),new pt({color:9148050,roughness:.14,metalness:.05}));A.scale.set(.31,.035,.42),A.position.set(-5.15,.665,-5.02),n.add(A);let B=new L(new Te(.32,.18,.34),w);B.position.set(-5.15,.2,-5.13),n.add(B);let E=ws(n,-5.15,-4.98,1.15,.9,.28),b=new L(new Tt(.052,.008,8,40),v.steel);b.rotation.x=Math.PI/2,b.position.set(2.2,.562,-.16),n.add(b);let k=new L(new sn(.044,32),v.dark);k.rotation.x=-Math.PI/2,k.position.set(2.2,.563,-.16),n.add(k);let J=new L(new sn(.032,24),v.steel);J.position.set(2.2,.59,-.515),n.add(J);let le=new L(new sn(.017,20),v.dark);le.position.set(2.2,.59,-.511),n.add(le);let N=[new ae(.42,.1),new ae(.62,.12),new ae(.78,.2),new ae(.9,.38),new ae(.94,.58),new ae(.91,.68),new ae(.84,.7),new ae(.79,.63),new ae(.75,.48),new ae(.64,.28),new ae(.46,.2)],F=v["travertino-navona"].clone();F.roughness=.48,F.envMapIntensity=.72;let W=new L(new Gn(N,128),F);W.scale.z=.72,W.position.set(2.2,0,0),n.add(W);let te=new pt({color:15657439,roughness:.2,metalness:.015,clearcoat:.82,clearcoatRoughness:.12,side:rt}),j=[new ae(.43,.215),new ae(.57,.255),new ae(.69,.36),new ae(.765,.51),new ae(.79,.615),new ae(.805,.638)],Z=new L(new Gn(j,128),te);Z.scale.z=.72,Z.position.set(2.2,0,0),n.add(Z);let oe=new L(new Tt(.875,.032,16,128),F);oe.scale.z=.72,oe.rotation.x=Math.PI/2,oe.position.set(2.2,.66,0),n.add(oe);let $=new L(new Tt(.815,.012,10,128),new De({color:15326665,roughness:.42}));$.scale.z=.72,$.rotation.x=Math.PI/2,$.position.set(2.2,.645,0),n.add($);let _e=new pt({color:9546151,roughness:.075,metalness:.035,transparent:!0,opacity:.72,clearcoat:1,clearcoatRoughness:.045,ior:1.333,thickness:.12,envMapIntensity:1.15}),Y=new L(new sn(.72,128),_e);Y.rotation.x=-Math.PI/2,Y.scale.y=.72,Y.position.set(2.2,.55,0),n.add(Y);let se=new L(new Re(.13,.16,.055,32),v.brass);se.position.set(3.28,.04,.28),n.add(se);let ve=new L(new Re(.035,.045,.92,24),v.brass);ve.position.set(3.28,.5,.28),n.add(ve);let ee=new nn([new I(3.28,.92,.28),new I(3.16,.99,.28),new I(2.99,.99,.28),new I(2.91,.9,.28),new I(2.91,.84,.28)]),O=new L(new pn(ee,32,.027,12,!1),v.brass);n.add(O);let K=new L(new Re(.034,.026,.055,20),v.brass);K.position.set(2.91,.835,.28),n.add(K);let X=new L(new xt(.065,20,14),v.brass);X.position.set(3.28,.79,.42),n.add(X),ze(n,1.08,.055,.22,v.walnut,2.2,.73,0,.025);let ne=new L(new Re(.045,.055,.19,20),v.ceramic);ne.position.set(2.48,.85,0),n.add(ne);let Ae=new L(new Re(.045,.045,.09,20),v.warmGlow);Ae.position.set(1.95,.81,0),n.add(Ae);let z=new ut(16766882,.65,3.2,2);z.position.set(2.2,1.25,-.05),n.add(z);let Be=new ut(16763271,.18,2.4,2);Be.position.set(2.2,.16,.02),n.add(Be);let be=new L(new Re(1.02,1.02,.085,96),v["travertino-navona"]);be.scale.z=.72,be.position.set(2.2,.045,0),n.add(be),ws(n,2.2,0,2.15,1.55,.3),ws(n,4.65,-5.12,3.85,.78,.22);let xe=new L(new Tt(1.015,.009,8,96),v.brass);xe.scale.z=.72,xe.rotation.x=Math.PI/2,xe.position.set(2.2,.084,0),n.add(xe),ze(n,1.16,.19,.48,v.dark,7.18,.325,4.02,.045),rn(n,1.22,.085,.55,"travertino-navona",7.18,.455,4.02,"spa",.035);let Ee=new L(new Te(1.12,.012,.018),v.brass);Ee.position.set(7.18,.414,4.292),n.add(Ee);for(let C of[6.78,7.58]){let D=new L(new Te(.055,.22,.07),v.brass);D.position.set(C,.205,4),n.add(D)}let Ye=new L(new Te(.82,.012,.025),new je({color:16766624,toneMapped:!1}));Ye.position.set(7.18,.095,4.245),n.add(Ye);let ke=new ut(16765600,.22,1.35,2);ke.position.set(7.18,.22,3.92),n.add(ke);let R=new L(new gt(1.42,2.12),v["travertino-navona"]);R.rotation.x=-Math.PI/2,R.position.set(7.18,.014,3.38),n.add(R);for(let C of[2.42,4.34]){let D=new L(new Te(1.38,.003,.008),new De({color:10194040,roughness:.95}));D.position.set(7.18,.019,C),n.add(D)}let M=new De({color:10326143,roughness:.96});for(let C=0;C<7;C++)for(let D=0;D<5;D++){let G=new L(new Te(.258,.006,.278),v["travertino-navona"]);G.position.set(6.67+D*.255+C%2*.012,.022,2.52+C*.275),n.add(G);let V=new L(new Te(.006,.002,.278),M);V.position.set(6.8+D*.255+C%2*.012,.026,2.52+C*.275),n.add(V)}let q=new L(new Te(1.38,.012,.018),new je({color:16766630,toneMapped:!1}));q.position.set(7.18,.052,2.22),n.add(q);let fe=new ut(16765600,.16,1.2,2);fe.position.set(7.18,.18,2.35),n.add(fe);let ie=Lo(n,2.55,2.92,"travertino-navona",7.965,1.62,3.28,"spa",Math.PI/2);ie.material=ie.material.clone(),ie.material.roughness=.34,ie.material.bumpScale=.012;let he=new L(new Te(.012,2.88,.012),new De({color:10258799,roughness:.9}));he.position.set(7.944,1.62,3.28),n.add(he);for(let C of[1.98,4.58]){let D=new L(new Te(.025,2.96,.025),v.brass);D.position.set(7.94,1.62,C),n.add(D)}re(n,.04,2.6,2.4,v.glass,Qe/2-1.6,1.3,3.4),re(n,1.6,2.6,.04,v.glass,Qe/2-.8,1.3,2.2),re(n,.05,2.65,.05,v.brass,Qe/2-1.6,1.3,2.2);let Ie=new L(new Te(.43,.035,.43),v.brass);Ie.position.set(7.34,2.62,3.3),n.add(Ie);let ge=new L(new Te(.392,.012,.392),new De({color:14210510,roughness:.34,metalness:.62}));ge.position.set(7.34,2.598,3.3),n.add(ge);let Le=new L(new Re(.025,.025,.42,16),v.brass);Le.rotation.z=Math.PI/2,Le.position.set(7.56,2.62,3.3),n.add(Le);for(let C=0;C<9;C++)for(let D=0;D<9;D++){let G=new L(new xt(.0065,8,6),v.dark);G.position.set(7.34+(D-4)*.043,2.588,3.3+(C-4)*.043),n.add(G)}let Oe=new nn([new I(7.84,2.37,2.72),new I(7.82,2.16,2.72),new I(7.82,1.66,2.72),new I(7.84,1.48,2.72),new I(7.84,1.56,2.72)]),Ve=new L(new pn(Oe,36,.012,8,!1),v.steel);n.add(Ve);let pe=new L(new Re(.055,.055,.055,24),v.brass);pe.rotation.z=Math.PI/2,pe.position.set(7.84,1.12,2.73),n.add(pe);let H=new L(new Te(.16,.025,.025),v.brass);H.position.set(7.84,1.2,2.73),n.add(H),re(n,.075,.62,.9,v.dark,7.89,1.72,1.9),re(n,.035,.54,.78,v["travertino-navona"],7.845,1.72,1.9),re(n,.055,.035,.84,v.brass,7.82,1.42,1.9);let Q=new L(new Re(.115,.115,.035,40),v.brass);Q.rotation.z=Math.PI/2,Q.position.set(7.84,1.12,2.52),n.add(Q);let ce=new L(new Re(.078,.078,.039,40),new De({color:10322003,roughness:.3,metalness:.82}));ce.rotation.z=Math.PI/2,ce.position.set(7.817,1.12,2.52),n.add(ce);let me=new L(new Re(.025,.025,.24,16),v.brass);me.position.set(7.84,1.3,2.52),n.add(me);let de=new L(new Te(.008,.075,.012),v.warmGlow);de.position.set(7.81,1.12,2.52),n.add(de);let Pe=new L(new Te(.035,1.82,.16),new De({color:9401943,roughness:.34,metalness:.72}));Pe.position.set(7.91,1.62,2.72),n.add(Pe);let He=new L(new Re(.019,.019,1.62,20),v.brass);He.position.set(7.86,1.88,2.72),n.add(He);for(let C of[.82,2.68]){let D=new L(new Re(.042,.042,.045,24),v.brass);D.rotation.z=Math.PI/2,D.position.set(7.84,C,2.72),n.add(D)}for(let C of[.82,1.27,1.72]){let D=new L(new Re(.073,.073,.045,32),v.brass);D.rotation.z=Math.PI/2,D.position.set(7.82,C,2.72),n.add(D);let G=new L(new sn(.054,32),new De({color:14210510,roughness:.28,metalness:.5}));G.rotation.y=Math.PI/2,G.position.set(7.792,C,2.72),n.add(G);for(let V=0;V<8;V++){let we=new L(new xt(.0045,6,5),v.dark),Ne=V*Math.PI/4;we.position.set(7.786,C+Math.sin(Ne)*.033,2.72+Math.cos(Ne)*.033),n.add(we)}}let Xe=new L(new Re(.018,.018,1.05,14),v.brass);Xe.position.set(7.84,1.92,2.72),n.add(Xe);let Ue=new L(new Tt(.052,.012,8,24),v.brass);Ue.position.set(7.78,2.32,2.72),Ue.rotation.y=Math.PI/2,n.add(Ue);let ue=new L(new Tt(.032,.009,8,20),v.brass);ue.position.set(7.78,.96,2.72),ue.rotation.y=Math.PI/2,n.add(ue);let U=new L(new Re(.065,.045,.22,20),v.steel);U.position.set(7.84,2.42,2.72),U.rotation.z=-.18,n.add(U);for(let C of[.94,2.42]){let D=new L(new Re(.045,.045,.075,24),v.brass);D.rotation.z=Math.PI/2,D.position.set(7.925,C,2.72),n.add(D);let G=new L(new Re(.022,.022,.012,20),v.steel);G.rotation.z=Math.PI/2,G.position.set(7.969,C,2.72),n.add(G)}for(let C=0;C<7;C++){let D=new L(new Te(.006,.018,.004),v.warmGlow);D.position.set(7.805,1.12,2.52-.052+C*.017),n.add(D)}let ye=new L(new Tt(.052,.008,8,32),v.brass);ye.rotation.y=Math.PI/2,ye.position.set(7.79,1.12,2.52),n.add(ye);let Me=new L(new Te(.012,2.38,.018),new De({color:8884622,roughness:.42,metalness:.24}));Me.position.set(6.17,1.28,3.36),n.add(Me);let Fe=new L(new Re(.014,.014,.46,12),v.brass);Fe.rotation.z=Math.PI/2,Fe.position.set(6.55,2.53,2.42),n.add(Fe);let Ge=new L(new Te(.035,.035,2.35),v.brass);Ge.position.set(6.4,2.62,3.4),n.add(Ge),re(n,3.72,.035,.34,v.dark,4.65,.075,-5.04),re(n,1.05,.86,.07,v.dark,1.05,2.15,-5.58),re(n,.94,.74,.035,v["travertino-navona"],1.05,2.15,-5.53),re(n,.88,.025,.05,v.brass,1.05,1.82,-5.48);let ot=new ut(16766368,.9,2.4,2);ot.position.set(1.05,2.48,-5.18),n.add(ot),ze(n,.72,.34,.52,v.walnut,.15,.28,1.15,.09),ze(n,.64,.055,.46,v.fabric,.15,.48,1.15,.055);for(let C of[-.1,.4]){let D=new L(new Re(.025,.035,.28,14),v.brass);D.position.set(C,.14,1.15),n.add(D)}id(n,-5.9,2.35,1,.39,.205,.165,14207931);for(let[C,D,G]of[[6.16,.42,2.24],[6.16,2.12,2.24],[6.18,1.25,3.35]]){let V=new L(new Te(.065,.09,.055),v.brass);V.position.set(C,D,G),n.add(V);let we=new L(new Re(.012,.012,.012,12),v.steel);we.rotation.x=Math.PI/2,we.position.set(C,D,G+.031),n.add(we)}let at=new L(new Te(.018,2.48,1.08),new pt({color:14477542,transparent:!0,opacity:.13,roughness:.08,metalness:0,transmission:.72,thickness:.018}));at.position.set(6.18,1.28,2.82),n.add(at);for(let C of[.48,2.15]){let D=new L(new Te(.055,.19,.09),v.brass);D.position.set(6.16,C,2.24),n.add(D)}let Rt=new L(new Re(.022,.022,.58,16),v.brass);Rt.position.set(5.92,1.42,2.25),n.add(Rt);for(let C of[1.17,1.67]){let D=new L(new Re(.035,.035,.07,16),v.brass);D.rotation.x=Math.PI/2,D.position.set(5.92,C,2.25),n.add(D)}let Ft=new De({color:13087898,roughness:.32,metalness:.08});for(let C of[1.53,1.91]){let D=new L(new Te(.13,.035,.62),Ft);D.position.set(7.82,C,1.9),n.add(D)}let ct=new ut(16765851,.38,1.1,2);ct.position.set(7.72,2.02,1.9),n.add(ct);let Ut=new L(new Te(.018,.012,.48),new je({color:16766368,toneMapped:!1}));Ut.position.set(7.77,2.115,1.9),n.add(Ut);for(let C of[1.57,2.23]){let D=new L(new Te(.055,.66,.035),v["travertino-navona"]);D.position.set(7.82,1.82,C),n.add(D)}let jt=new L(new Te(.16,.035,.68),v.brass);jt.position.set(7.82,1.48,1.9),n.add(jt);let ur=[new De({color:9134144,roughness:.28}),new De({color:14207406,roughness:.32}),new De({color:5662558,roughness:.3})];for(let[C,D,G,V]of[[1.69,1.72,0,.19],[1.9,1.72,1,.23],[2.1,2.1,2,.2]]){let we=new L(new Re(.045,.052,V,20),ur[G]);we.position.set(7.76,D,C),n.add(we);let Ne=new L(new Re(.018,.018,.035,12),v.brass);Ne.position.set(7.76,D+V/2+.018,C),n.add(Ne)}let Cs=new L(new Re(.018,.018,.76,14),v.brass);Cs.rotation.x=Math.PI/2,Cs.position.set(7.72,1.12,-.15),n.add(Cs);let Ps=ze(n,.23,.075,.46,v.fabric,7.61,1.03,-.15,.025),Ls=new L(new Tt(.07,.018,10,24,Math.PI*1.35),v.brass);Ls.position.set(7.72,1.85,-.72),n.add(Ls);for(let C of[.22,.38]){let D=new L(new Tt(C,.006,6,64),new pt({color:12966100,roughness:.12,metalness:.12,transparent:!0,opacity:.36,clearcoat:1}));D.rotation.x=Math.PI/2,D.scale.y=.72,D.position.set(2.2,.557,0),n.add(D)}let ui=new L(new Te(2.25,.006,.012),v.brass);ui.position.set(6.55,.014,4.54),n.add(ui);let Is=new L(new Te(.13,.014,1.15),v.steel);Is.position.set(6.65,.018,3.35),n.add(Is);for(let C=0;C<13;C++){let D=new L(new Te(.018,.003,.055),v.dark);D.position.set(6.65,.026,2.83+C*.087),n.add(D)}rn(n,1.55,.045,.11,"travertino-navona",6.35,.035,2.18,"spa",.018);let Oi=new L(new gt(2.15,1.05),v.rug);Oi.rotation.x=-Math.PI/2,Oi.position.set(4.65,.025,-3.55),n.add(Oi),rn(n,1.25,.16,.42,"travertino-navona",6.6,.48,2.8,"spa",.045);let fr=new De({color:9273712,roughness:.94});for(let C=-6;C<=6;C+=3)re(n,.009,.003,11.5,fr,C,.008,0);for(let C=-4.5;C<=4.5;C+=3)re(n,15.5,.003,.009,fr,0,.008,C);for(let[C,D,G,V]of[[15.2,.018,0,-5.72],[15.2,.018,0,5.72],[.018,11.4,-7.62,0],[.018,11.4,7.62,0]])re(n,C,.008,D,v.brass,G,.012,V);let Wo=new je({color:16766368,toneMapped:!1});for(let[C,D,G,V]of[[15.1,.025,0,-5.55],[15.1,.025,0,5.55],[.025,10.9,-7.45,0],[.025,10.9,7.45,0]]){let we=new L(new Te(C,.012,D),Wo);we.position.set(G,Mt-.2,V),n.add(we)}let pr=new ut(16765600,.52,7,2);pr.position.set(0,Mt-.42,-4.1),n.add(pr);for(let C=-6;C<=6;C+=.62)re(n,.035,.045,10.8,v.walnut,C,Mt-.12,0);for(let[C,D]of[[.8,.9],[1.1,1],[3.5,-.6]]){let G=new L(new Re(.04,.04,.1,12),v.warmGlow);G.position.set(C,.05,D),n.add(G)}let T=rr(n,"left",3.5,"Kitchen Countertops","kitchen");ko("spa",n,{stands:[[3.15,4.35],[-3.8,.2],[5.35,3.15]],doors:[T],products:[{id:"onice-miele",pos:[-2.2,1.9,-_t/2+.4]},{id:"nero-marquina",pos:[4.7,1.12,-_t/2+.6]},{id:"verde-alpi",pos:[4.7,2.3,-_t/2+.4]},{id:"travertino-navona",pos:[-1.2,.2,1.6]}],lights:[[-3,3.4,-1],[3,3.4,-1],[0,3.4,3],[-1,.9,-4.5]]})}var zc=[];function $g(n){let e=an[n];zc.forEach((t,i)=>{let s=e.lights[i%e.lights.length];t.position.set(s[0]+bs[n],Math.min(s[1],2.9),s[2])})}function ld(n){Co=n==="honed"?"honed":"polished";let e=new Set([...Object.keys(Cc).map(t=>v[t]),...Bc.map(t=>t.material)]);for(let t of e){let i=Cc[t?.userData?.stoneId];if(!i)continue;let s=Co==="honed";t.roughness=s?Math.max(.52,i.rough):i.rough,t.envMapIntensity=s?.72:i.rough<.3?1.35:.78}document.querySelectorAll("#sr-wrap [data-finish]").forEach(t=>{let i=t.dataset.finish===Co;t.classList.toggle("on",i),t.setAttribute("aria-pressed",String(i))})}function hd(n){To=n==="evening"?"evening":"day";let e=To==="evening";Lc&&(Lc.intensity=e?.62:1.65),Do&&(Do.intensity=e?.34:.58),Ic&&(Ic.intensity=e?.1:.22),Jt&&(Jt.toneMappingExposure=e?.82:.9),gn&&gn.background.setHex(e?1052172:1512722),zc.forEach(t=>t.intensity=e?5.1:3.8),document.querySelectorAll("[data-light]").forEach(t=>t.classList.toggle("on",t.dataset.light===To)),document.querySelectorAll("[data-light]").forEach(t=>t.setAttribute("aria-pressed",String(t.dataset.light===To)))}var td=["gallery","kitchen","spa","living"],nd={gallery:cd,kitchen:Xg,spa:Jg,living:qg};function dd(n,e=Ss){if(!matchMedia("(max-width: 760px), (max-height: 520px) and (pointer: coarse)").matches)return;let t=an[n]?.stands[e]||an[n]?.stands[0];if(!t)return;let i=innerWidth/Math.max(1,innerHeight),s=Math.max(0,Math.min(1,(.9-i)/.48)),r=n==="living",a=(r?1.85:.5)+s*(r?1.55:1.5);Dt.position.set(t[0]+bs[n],r?1.62:Nc,t[1]+a),Dt.fov=(r?78:72)+s*(r?5:8),Dt.updateProjectionMatrix()}function No(n,e){Object.entries(an).forEach(([o,c])=>c.group.visible=o===n),bn=n,Ss=0,$g(n),n==="living"&&Zg();let t=an[n].stands[0],i=matchMedia("(max-width: 760px), (max-height: 520px) and (pointer: coarse)").matches,s=n==="living"?1.62:Nc;i?dd(n,0):(Dt.position.set(t[0]+bs[n],s,t[1]),Dt.fov=n==="living"?72:Vn,Dt.updateProjectionMatrix()),Ui=Ro=n==="living"?.12:n==="spa"?-.72:n==="kitchen"?.65:0,ci=Ao=n==="living"?i?-.24:-.12:i?-.2:-.03;let r=hr.rooms.find(o=>o.id===n)||Oc.find(o=>o.id===n),a=td.indexOf(n)+1;it("roomName").textContent=r.name,it("roomBlurb").textContent=r.blurb,it("roomIdx").textContent=`Room ${a} of ${td.length}`,document.querySelectorAll("#sr-rooms button").forEach(o=>o.classList.toggle("on",o.dataset.room===n)),an[n].rings.forEach((o,c)=>o.visible=c!==Ss),e||Uo("room",n)}function Gc(n){if(li||n===bn||!an[n]&&!nd[n])return;li=!0,Ts(),it("fade").classList.add("on");let e=!an[n];e&&(it("loading").querySelector("p").textContent="Preparing "+(Oc.find(t=>t.id===n)?.name||hr.rooms.find(t=>t.id===n)?.name||"the room"),it("loading").querySelector("small").textContent="Arranging the room and stone displays\u2026",it("loading").classList.add("show")),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{e&&nd[n]?.(),No(n),Io=!0,Pc=e}catch(t){console.error("Room could not be prepared:",n,t),it("roomBlurb").textContent="This room could not be prepared. Please try again.",it("loading").classList.remove("show"),Io=!1,it("fade").classList.remove("on"),li=!1}}))}function Kg(n){if(li||n===Ss)return;let e=an[bn],t=e.stands[n],i=bs[bn],s=Dt.position.clone(),r=matchMedia("(max-width: 760px), (max-height: 520px) and (pointer: coarse)").matches,a=innerWidth/Math.max(1,innerHeight),o=Math.max(0,Math.min(1,(.9-a)/.48)),c=new I(t[0]+i,Nc,t[1]+(r?.5+o*1.5:0)),l=c.clone().sub(s),h=l.length(),d=Math.atan2(-l.x,-l.z);li=!0,Ts();let f=Math.min(1.6,.7+h*.12),u=performance.now(),g=Ui,_=d-g;_=Math.atan2(Math.sin(_),Math.cos(_)),(function m(p){let y=Math.min(1,(p-u)/(f*1e3)),x=ed(y);Dt.position.lerpVectors(s,c,x),y<.6&&(Ui=g+_*ed(y/.6)*.35),y<1?requestAnimationFrame(m):(Ss=n,an[bn].rings.forEach((w,P)=>w.visible=P!==Ss),li=!1)})(u)}var hi=null;function jg(n){let e=hr.stones.find(s=>s.id===n);if(!e)return;document.querySelectorAll("#sr-wrap [data-finish]").forEach(s=>s.classList.toggle("on",s.dataset.finish===Co)),hi=e,Uo("stone",n),it("pType").textContent=e.type,it("pName").textContent=e.name,it("pBlurb").textContent=e.blurb,it("pUse").textContent=e.use,it("pCare").textContent=e.care;let t=it("swatch").getContext("2d"),i=sd[n];t.drawImage(i,0,0,i.width,i.width*420/640,0,0,640,420),it("panel").classList.add("open")}function Ts(){it("panel").classList.remove("open")}function Vc(n,e){let t=v[n];if(!t)return;Bc.filter(s=>s.userData.stoneTarget===e).forEach(s=>{if(s.userData.stoneMirror){let r=t.clone();r.map&&(r.map=r.map.clone(),r.map.repeat.x=-1,r.map.offset.x=1,r.map.needsUpdate=!0),s.material=r}else s.material=t});let i=e==="spa"?"spa":e==="living"?"living":"kitchen";if(Ts(),bn===i){Uo("stone_preview",n+"-"+e);return}Gc(i),Uo("stone_preview",n+"-"+e)}var Di=!1,Uc=0,Hc=0,or=0,on=new Map,ar=0,ud=0,fd=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y);function pd(n){let e=Kt.getBoundingClientRect();Qh.set((n.clientX-e.left)/e.width*2-1,-((n.clientY-e.top)/e.height)*2+1),jh.setFromCamera(Qh,Dt);let t=Po.filter(s=>{let r=s;for(;r;){if(r.visible===!1)return!1;r=r.parent}return!0}),i=jh.intersectObjects(t,!1);return i.length?i[0]:null}function zo(n){Vn=Math.max(36,Math.min(88,n)),Dt.fov=Vn,Dt.updateProjectionMatrix()}Kt.addEventListener("pointerdown",n=>{if(xn){if(on.set(n.pointerId,{x:n.clientX,y:n.clientY}),on.size===2){let e=[...on.values()];ar=fd(e[0],e[1]),ud=Dt.fov,Di=!1,or=10,Kt.classList.remove("drag")}else on.size===1&&(Di=!0,or=0,Uc=n.clientX,Hc=n.clientY,Kt.classList.add("drag"));try{Kt.setPointerCapture(n.pointerId)}catch{}}});Kt.addEventListener("pointermove",n=>{if(on.has(n.pointerId)&&on.set(n.pointerId,{x:n.clientX,y:n.clientY}),on.size>=2){let e=[...on.values()],t=fd(e[0],e[1]);ar>0&&zo(ud+(ar-t)*.075),or=10;return}if(Di){let e=n.clientX-Uc,t=n.clientY-Hc;Uc=n.clientX,Hc=n.clientY,or+=Math.abs(e)+Math.abs(t);let i=Vn/68*(n.pointerType==="touch"?.005:.0042);Ui+=e*i,ci=Math.max(-.9,Math.min(.9,ci+t*i))}else xn&&n.pointerType==="mouse"&&Kt.classList.toggle("point",!!pd(n))});function Qg(n){let e=on.size===1;if(on.delete(n.pointerId),on.size<2&&(ar=0),!e||!Di){on.size===0&&(Di=!1,Kt.classList.remove("drag"));return}if(Di=!1,Kt.classList.remove("drag"),or<6&&xn&&!li){let t=pd(n);if(!t)return;let i=t.object.userData;i.kind==="stand"?Kg(i.index):i.kind==="door"?Gc(i.to):i.kind==="product"&&jg(i.id)}}Kt.addEventListener("pointerup",Qg);Kt.addEventListener("pointercancel",n=>{on.delete(n.pointerId),Di=!1,Kt.classList.remove("drag"),ar=0});Kt.addEventListener("wheel",n=>{xn&&(n.preventDefault(),zo(Vn+n.deltaY*.04))},{passive:!1});addEventListener("keydown",n=>{if(!xn)return;if(n.key==="Escape"){it("panel").classList.contains("open")?Ts():Wc();return}let e=.12;n.key==="ArrowLeft"?Ui+=e:n.key==="ArrowRight"?Ui-=e:n.key==="ArrowUp"?ci=Math.min(1.1,ci+e):n.key==="ArrowDown"&&(ci=Math.max(-1.1,ci-e))});var cr=new vo;function Oo(){if(!xn)return;let n=Math.min(.05,cr.getDelta()),e=cr.elapsedTime;Ro+=(Ui-Ro)*Math.min(1,n*9),Ao+=(ci-Ao)*Math.min(1,n*9),Dt.rotation.set(Ao,Ro,0,"YXZ");let t=an[bn],i=1+Math.sin(e*2.6)*.09;t.sprites.forEach(s=>{if(s.userData.kind==="product"){let r=s.userData.base*i;s.scale.set(r,r,1)}}),rd.forEach(s=>{if(!s.parent?.visible)return;let r=e*8+s.userData.phase;s.scale.set(s.userData.baseX*(.91+Math.sin(r)*.12),s.userData.baseY*(.9+Math.sin(r*1.17)*.16),1),s.rotation.z=Math.sin(r*.7)*.09}),od.forEach((s,r)=>{s.parent?.visible&&(s.intensity=2.25+Math.sin(e*7+r)*.55+Math.sin(e*11+r*.7)*.18)}),t.rings.forEach(s=>{let r=1+Math.sin(e*2.2+s.userData.standIndex)*.07;s.scale.set(r,r,1)}),Jt.render(gn,Dt),Kh||(Kh=!0,it("loading").classList.remove("show")),Io&&(Io=!1,it("fade").classList.remove("on"),li=!1),Pc&&(Pc=!1,it("loading").classList.remove("show")),requestAnimationFrame(Oo)}function lr(){if(!Jt)return;let n=matchMedia("(max-width: 760px), (max-height: 520px) and (pointer: coarse)").matches,e=Math.min(window.devicePixelRatio||1,n?.9:1);Math.abs(Jt.getPixelRatio()-e)>.01&&Jt.setPixelRatio(e),Jt.setSize(innerWidth,innerHeight,!1),Dt.aspect=innerWidth/innerHeight,bn&&n?dd(bn):(bn&&(Dt.fov=bn==="living"?72:Vn),Dt.updateProjectionMatrix())}addEventListener("resize",lr);addEventListener("orientationchange",()=>setTimeout(lr,180));document.addEventListener("visibilitychange",()=>{if(document.hidden){xn=!1;return}it("wrap").classList.contains("open")&&Fc&&!xn&&(lr(),cr.getDelta(),xn=!0,requestAnimationFrame(Oo))});function ex(){let n=matchMedia("(max-width: 760px), (max-height: 520px) and (pointer: coarse)").matches;try{Jt=new Ri({canvas:Kt,antialias:!1,powerPreference:"high-performance"})}catch{return it("nogl").classList.add("show"),!1}Jt.setPixelRatio(Math.min(window.devicePixelRatio||1,n?.9:1)),Jt.outputColorSpace=dt,Jt.toneMapping=nr,Jt.toneMappingExposure=.9,Jt.shadowMap.enabled=!1,gn=new ri,gn.background=new Ze(1512722);let e=new ps(Jt),t=new bo;gn.environment=e.fromScene(t,.04).texture,gn.environmentIntensity=.82,t.dispose(),e.dispose(),Dt=new Pt(n?64:Vn,innerWidth/innerHeight,.05,80),Do=new _s(16774374,5326908,.58),gn.add(Do);let i=new oi(16772559,1.65);Lc=i,i.position.set(-3,7,5),i.castShadow=!1,gn.add(i);let s=new oi(13162472,.22);Ic=s,s.position.set(5,4,-3),gn.add(s);for(let a=0;a<2;a++){let o=new ut(16768952,3.8,19,2);gn.add(o),zc.push(o)}Bg(),ld("polished"),cd();let r=it("rooms");return[...hr.rooms,...Oc].forEach(a=>{let o=document.createElement("button");o.textContent=a.name,o.dataset.room=a.id,o.onclick=()=>Gc(a.id),r.appendChild(o)}),No("gallery",!0),hd("day"),Fc=!0,!0}function md(n){if(hr=n,it("wrap").classList.add("open"),document.body.classList.add("lock"),Fc){lr(),No("gallery"),xn=!0,cr.getDelta(),requestAnimationFrame(Oo);return}let e=it("loading");e?.classList.add("show"),requestAnimationFrame(()=>requestAnimationFrame(()=>{try{if(!ex()){e?.classList.remove("show");return}lr(),No("gallery"),xn=!0,cr.getDelta(),requestAnimationFrame(Oo)}catch(t){console.error("Showroom startup failed:",t),it("nogl").classList.add("show"),e?.classList.remove("show")}}))}function Wc(){xn=!1,Ts(),it("wrap").classList.remove("open"),document.body.classList.remove("lock")}document.querySelectorAll("[data-light]").forEach(n=>n.addEventListener("click",()=>hd(n.dataset.light)));document.querySelectorAll("#sr-wrap button[data-finish]").forEach(n=>n.addEventListener("click",()=>ld(n.dataset.finish)));it("closeSr").onclick=Wc;it("closePanel").onclick=Ts;it("zin").onclick=()=>zo(Vn-8);it("zout").onclick=()=>zo(Vn+8);it("pAsk").onclick=()=>{let n=hi;Wc(),window.__askStone&&window.__askStone(n)};it("pTryKitchen")?.addEventListener("click",()=>{hi&&Vc(hi.id,"kitchen")});it("pTryBathroom")?.addEventListener("click",()=>{hi&&Vc(hi.id,"spa")});it("pTryLiving")?.addEventListener("click",()=>{hi&&Vc(hi.id,"living")});var tx={"calacatta-oro":{base:"#f2ede4",cloud:"#cfc6b6",vein:"#b5964f",veins:16,vw:3.2,angle:.7},"nero-marquina":{base:"#121212",cloud:"#2a2a2a",vein:"#f4f4f4",veins:14,vw:2.6,angle:-.6},"travertino-navona":{base:"#d8c6a4",cloud:"#bfa87f",vein:"#a58e66",veins:46,vw:1.4,angle:0},"verde-alpi":{base:"#1d4a39",cloud:"#2f6e55",vein:"#d3e6da",veins:22,vw:2.2,angle:.3},"arabescato-corchia":{base:"#ebebec",cloud:"#b9bcc3",vein:"#7d818b",veins:24,vw:2.8,angle:1},"onice-miele":{base:"#cdbda0",cloud:"#e6dcc6",vein:"#a89878",veins:18,vw:2.2,angle:.5}},nx=n=>{let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296},Go=(n,e)=>{let t=parseInt(n.slice(1),16);return`rgba(${t>>16},${t>>8&255},${t&255},${e})`};function gd(n,e=520,t=340){let i=tx[n],s=document.createElement("canvas");s.width=e,s.height=t;let r=s.getContext("2d"),a=nx(n.length*97+n.charCodeAt(0)),o=Math.max(e,t);r.fillStyle=i.base,r.fillRect(0,0,e,t);for(let c=0;c<44;c++){let l=a()*e,h=a()*t,d=40+a()*150,f=r.createRadialGradient(l,h,0,l,h,d);f.addColorStop(0,Go(i.cloud,.1+a()*.16)),f.addColorStop(1,Go(i.cloud,0)),r.fillStyle=f,r.fillRect(0,0,e,t)}r.lineCap="round",r.lineJoin="round";for(let c=0;c<i.veins;c++){let l=a()*e,h=a()*t,d=i.angle+(a()-.5)*.9,f=16+Math.floor(a()*16),u=i.vw*(.35+a());r.beginPath(),r.moveTo(l,h);for(let g=0;g<f;g++)d+=(a()-.5)*.75,l+=Math.cos(d)*o/20,h+=Math.sin(d)*o/20,r.lineTo(l,h);r.strokeStyle=Go(i.vein,.22+a()*.6),r.lineWidth=u,r.stroke(),r.strokeStyle=Go(i.vein,.1),r.lineWidth=u*3.2,r.stroke()}return s}var ix=n=>1-Math.pow(1-n,3),Ni=(n,e=0,t=1)=>Math.min(t,Math.max(e,n));function Xc(n,e,t){let i=document.createElement("canvas");i.width=i.height=64;let s=i.getContext("2d"),r=s.createRadialGradient(32,32,0,32,32,32);return r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.18,`rgba(${n},${e},${t},.95)`),r.addColorStop(.5,`rgba(${n},${e},${t},.28)`),r.addColorStop(1,`rgba(${n},${e},${t},0)`),s.fillStyle=r,s.fillRect(0,0,64,64),i}function xd({onReveal:n,onDone:e}={}){let t=document.getElementById("intro"),i=document.getElementById("introc"),s=document.getElementById("intro-sub"),r=document.getElementById("skip"),a=!1,o=!1,c=0,l=()=>{a||(a=!0,n&&n())},h=()=>{o||(o=!0,cancelAnimationFrame(c),l(),t.classList.add("out"),document.body.classList.remove("lock"),removeEventListener("keydown",d),setTimeout(()=>{t.classList.remove("on"),t.classList.add("off"),s.classList.remove("show"),e&&e()},800))},d=u=>{(u.key==="Escape"||u.key==="Enter"||u.key===" ")&&h()};if(!t||!i||matchMedia("(prefers-reduced-motion: reduce)").matches){t&&t.classList.add("off"),l(),e&&e();return}t.classList.remove("off","out"),t.classList.add("on"),document.body.classList.add("lock"),r.onclick=h,addEventListener("keydown",d),(document.fonts&&document.fonts.load?Promise.race([document.fonts.load("300 120px Fraunces"),new Promise(u=>setTimeout(u,700))]):Promise.resolve()).then(()=>{if(o)return;let u=Math.min(devicePixelRatio||1,1.5),g=innerWidth,_=innerHeight;i.width=g*u,i.height=_*u,i.style.width=g+"px",i.style.height=_+"px";let m=i.getContext("2d");m.scale(u,u);let p=document.createElement("canvas");p.width=g,p.height=_;let y=p.getContext("2d"),x="UNIVERSAL",w=200,P="Fraunces, Georgia, serif";y.font=`300 ${w}px ${P}`,"letterSpacing"in y&&(y.letterSpacing=w*.05+"px");let S=y.measureText(x).width;w=Math.floor(w*Math.min(1,g*.86/S)),y.font=`300 ${w}px ${P}`,"letterSpacing"in y&&(y.letterSpacing=w*.05+"px"),y.fillStyle="#fff",y.textAlign="center",y.textBaseline="middle";let A=_*.47;y.fillText(x,g/2,A);let B=y.getImageData(0,0,g,_).data,E=Math.max(3,Math.round(w/36)),b=[];for(;;){b=[];for(let ee=0;ee<_;ee+=E)for(let O=0;O<g;O+=E)B[(ee*g+O)*4+3]>150&&b.push(O,ee);if(b.length/2<=(innerWidth<700?1050:1850))break;E++}let k=b.length/2,J=Math.max(g,_),le=new Float32Array(k),N=new Float32Array(k),F=new Float32Array(k),W=new Float32Array(k),te=new Uint8Array(k),j=new Float32Array(k),Z=new Float32Array(k);for(let ee=0;ee<k;ee++){let O=Math.random()*6.2832,K=J*(.55+Math.random()*.7);le[ee]=g/2+Math.cos(O)*K,N[ee]=_/2+Math.sin(O)*K*.75,F[ee]=Math.random()*.55,W[ee]=Math.random()*6.28,te[ee]=Math.random()<.55?0:Math.random()<.6?1:2,j[ee]=E*1.9*(.7+Math.random()*.7),Z[ee]=160+Math.random()*520}let oe=[Xc(205,157,91),Xc(238,207,151),Xc(255,246,226)];s.style.top=A+w*.62+"px";let $=1.82,_e=2.72,Y=3.62,se=performance.now();function ve(ee){if(o)return;let O=(ee-se)/1e3;m.globalCompositeOperation="source-over",m.clearRect(0,0,g,_),m.globalCompositeOperation="lighter";let K=Ni((O-.75)/1.6)*(1-Ni((O-_e)/.75)),X=m.createRadialGradient(g/2,A,0,g/2,A,Math.max(g*.48,260));X.addColorStop(0,`rgba(238,196,132,${.15*K})`),X.addColorStop(.55,`rgba(154,119,75,${.065*K})`),X.addColorStop(1,"rgba(225,174,104,0)"),m.fillStyle=X,m.fillRect(0,0,g,_);let ne=Ni((O-.55)/.9)*(1-Ni((O-_e)/.5));m.globalAlpha=ne*.55,m.strokeStyle="rgba(225,199,154,.72)",m.lineWidth=1;let Ae=Math.min(g*.42,420),z=A+w*.55;m.beginPath(),m.moveTo(g/2-Ae/2,A-w*.62),m.lineTo(g/2+Ae/2,A-w*.62),m.moveTo(g/2-Ae/2,z),m.lineTo(g/2+Ae/2,z),m.stroke(),m.globalAlpha=1;let Be=g*(-.1+1.2*Ni((O-2)/1.2)),be=Ni((O-_e)/(Y-_e));O>1.5&&!s.classList.contains("show")&&s.classList.add("show"),O>_e&&(l(),t.classList.add("burst"));for(let xe=0;xe<k;xe++){let Ee=b[xe*2],Ye=b[xe*2+1],ke=ix(Ni((O-F[xe])/($-.55))),R=1-ke,M=le[xe]+(Ee-le[xe])*ke+Math.cos(W[xe]+O*3)*R*46,q=N[xe]+(Ye-N[xe])*ke+Math.sin(W[xe]+O*3)*R*46,fe=.25+.75*ke,ie=j[xe];ke>=1&&(M+=Math.sin(O*2.4+W[xe])*.6,q+=Math.cos(O*2.1+W[xe])*.6);let he=(Ee-Be)/64,Ie=Math.exp(-he*he);if(ie*=1+Ie*1.25,fe=Math.min(1,fe+Ie*.42),be>0){let ge=Ee-g/2,Le=Ye-A,Oe=Math.hypot(ge,Le)||1,Ve=Math.pow(be,1.35)*Math.min(42,Z[xe]*.09);M=Ee+ge/Oe*Ve+Math.cos(W[xe])*Ve*.12,q=Ye+Le/Oe*Ve*.7+Math.sin(W[xe])*Ve*.12,fe*=1-be,ie*=1+be*.22}m.globalAlpha=fe,m.drawImage(oe[te[xe]],M-ie,q-ie,ie*2,ie*2)}if(m.globalAlpha=1,O>_e+.1&&t.classList.add("out"),O>=Y)return h();c=requestAnimationFrame(ve)}c=requestAnimationFrame(ve)}).catch(u=>{console.warn("Cinematic intro animation could not start; revealing the website.",u),h()})}var Se=n=>document.getElementById(n),kt=null;window.__track=(n,e)=>{fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({type:n,id:e}),keepalive:!0}).catch(()=>{})};var Vo=window.__track;function sx(){let n=new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",weekday:"short",hour:"numeric",minute:"numeric",hour12:!1}).formatToParts(new Date),e=t=>n.find(i=>i.type===t).value;return{dow:{Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[e("weekday")],h:parseInt(e("hour"),10)%24+parseInt(e("minute"),10)/60}}var rx={countertops:'<svg viewBox="0 0 48 48"><path d="M4 18h40v6H4zM8 24v15M40 24v15M16 18v-5h8v5"/></svg>',vanities:'<svg viewBox="0 0 48 48"><path d="M6 20h36M10 20v18h28V20M24 20v-9h7M17 29h14"/></svg>',fireplaces:'<svg viewBox="0 0 48 48"><path d="M6 40V10h36v30M13 40V19h22v21M24 36c-5-2-6-7-2-11 1 3 4 3 4 6 1-1 2-2 2-4 3 3 2 7-4 9z"/></svg>'};async function ox(){try{let y=await fetch("/api/catalog");if(!y.ok)throw 0;kt=await y.json()}catch{document.body.classList.add("ready");return}let n=kt.business,e=Se("a-project");e&&kt.projects.forEach(y=>{let x=document.createElement("option");x.value=y.id,x.textContent=y.name,e.appendChild(x)}),document.querySelectorAll("[data-b]").forEach(y=>{let x=n[y.dataset.b];x&&(y.textContent=x)}),document.querySelectorAll("[data-tel]").forEach(y=>y.href="tel:"+n.phoneTel),document.querySelectorAll("[data-mail]").forEach(y=>y.href="mailto:"+n.email),document.querySelectorAll("[data-ig]").forEach(y=>y.href=n.instagram),document.querySelectorAll("[data-map]").forEach(y=>y.href="https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(n.address));let t=Se("status");t.querySelector("span").textContent=n.note||"Call to confirm hours",t.classList.remove("open");let{dow:i}=sx(),s=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],r=[1,2,3,4,5,6,0];Se("hours").innerHTML=r.map(y=>{let x=n.hours[y],w=x?`${x[0]}:00am \u2013 ${x[1]-12}:00pm`:y===6?"By appointment":"Closed";return`<li class="${y===i?"today":""}"><span>${s[y]}</span><span>${w}</span></li>`}).join("");let a=Se("cards");kt.projects.filter(y=>y.id!=="other").forEach((y,x)=>{let w=document.createElement("article");w.className="card glass reveal",w.style.transitionDelay=x*100+"ms",w.innerHTML=`${rx[y.id]||""}<span class="num">0${x+1}</span><h3>${y.name}</h3><p>${y.text}</p><button class="link" data-project="${y.id}">Ask about this project \u2192</button>`,a.appendChild(w)});let o=Se("swatches");kt.stones.forEach((y,x)=>{let w=document.createElement("article");w.className="sw glass reveal",w.style.transitionDelay=x*70+"ms",w.setAttribute("aria-label",y.name+" \u2013 open in the 3D showroom");let P=document.createElement("div");P.className="ph",P.appendChild(gd(y.id));let S=document.createElement("div");S.className="tx",S.innerHTML=`<small>${y.type}</small><b>${y.name}</b><span>${y.use}</span>`;let A=document.createElement("div");A.className="stone-actions";let B=document.createElement("button");B.type="button",B.textContent="\u2661 Save",B.dataset.fav=y.id;let E=document.createElement("button");E.type="button",E.textContent="\uFF0B Compare",E.dataset.compare=y.id,A.append(B,E);let b=document.createElement("button");b.type="button",b.className="stone-card-view",b.append(P,S),b.addEventListener("click",()=>{Vo("stone",y.id),vd("swatch")}),w.append(b,A),o.appendChild(w)});let c=new Set,l=new Set,h=()=>{Se("compare-notice").textContent="";let y=(Se("stone-search")?.value||"").toLowerCase(),x=Se("stone-filter")?.value||"all";o.querySelectorAll(".sw").forEach((S,A)=>{let B=kt.stones[A],E=(!y||(B.name+" "+B.type+" "+B.use).toLowerCase().includes(y))&&(x==="all"||B.type.toLowerCase()===x.toLowerCase());S.hidden=!E}),Se("compare-count").textContent=String(l.size),Se("compare-panel").hidden=l.size===0;let w=kt.stones.filter(S=>l.has(S.id)),P=Se("compare-list");if(P.replaceChildren(),w.length)w.forEach(S=>{let A=document.createElement("article");A.className="compare-card";let B=document.createElement("div");B.className="compare-swatch",B.style.setProperty("--swatch",{"calacatta-oro":"repeating-linear-gradient(130deg,transparent 0 24px,#b69c7b88 25px 27px,transparent 28px 62px),linear-gradient(120deg,#f3eee5,#c9c1b5)","nero-marquina":"repeating-linear-gradient(145deg,transparent 0 30px,#eee8dfaa 31px 33px,transparent 34px 70px),linear-gradient(120deg,#333,#101010)","travertino-navona":"repeating-linear-gradient(0deg,transparent 0 9px,#9b846455 10px 11px,transparent 12px 20px),linear-gradient(120deg,#e0d2bc,#b49d7e)","verde-alpi":"repeating-linear-gradient(135deg,transparent 0 35px,#b5c1a077 36px 38px,transparent 39px 80px),linear-gradient(120deg,#35443c,#15251e)","arabescato-corchia":"repeating-linear-gradient(145deg,transparent 0 26px,#888a9066 27px 30px,transparent 31px 66px),linear-gradient(120deg,#eeeae2,#c9c9c5)","onice-miele":"repeating-linear-gradient(120deg,transparent 0 38px,#a77d4b55 39px 41px,transparent 42px 80px),linear-gradient(120deg,#e5d0ae,#b99a70)"}[S.id]||"#b9ad9b");let E=document.createElement("div");E.className="compare-copy";let b=document.createElement("strong");b.textContent=S.name;let k=document.createElement("span");k.textContent=S.type+" \xB7 "+S.use;let J=document.createElement("span");J.textContent="Care: "+S.care,E.append(b,k,J),A.append(B,E),P.append(A)});else{let S=document.createElement("p");S.className="compare-empty",S.textContent="Choose up to three stones using the \uFF0B Compare buttons.",P.append(S)}};Se("stone-search")?.addEventListener("input",h),Se("stone-filter")?.addEventListener("change",h),Se("compare-toggle")?.addEventListener("click",()=>{if(!l.size){Se("compare-list").textContent="Choose up to three stones below using the \uFF0B Compare buttons, then return here to review them side by side.",Se("compare-panel").hidden=!1,Se("swatches").scrollIntoView({behavior:"smooth",block:"start"});return}Se("compare-panel").hidden=!1,Se("compare-panel").scrollIntoView({behavior:"smooth",block:"center"})}),o.addEventListener("click",y=>{let x=y.target.closest("[data-fav]"),w=y.target.closest("[data-compare]");if(x){let P=x.dataset.fav;c.has(P)?c.delete(P):c.add(P),x.classList.toggle("on",c.has(P)),x.textContent=c.has(P)?"\u2665 Saved":"\u2661 Save"}if(w){let P=w.dataset.compare;if(l.has(P))l.delete(P);else if(l.size<3)l.add(P);else{Se("compare-notice").textContent="You can compare three stones at a time. Remove one to add another.";return}w.classList.toggle("on",l.has(P)),w.textContent=l.has(P)?"\u2713 Added":"\uFF0B Compare",h()}}),Se("compare-clear")?.addEventListener("click",()=>{l.clear(),o.querySelectorAll("[data-compare]").forEach(y=>{y.classList.remove("on"),y.textContent="\uFF0B Compare"}),h()});try{let x=await(await fetch("/api/inventory")).json(),w=Se("inventory-list"),P=Se("inventory-updated");x.updatedAt&&(P.textContent="Stock feed updated "+new Date(x.updatedAt).toLocaleString()+". Confirm availability with the shop before purchase."),Array.isArray(x.items)&&x.items.length&&(x.items.filter(S=>S.status!=="hidden"&&S.quantity>0).forEach(S=>{let A=document.createElement("article");A.className="card glass";let B=document.createElement("h3");B.textContent=S.name;let E=document.createElement("p");E.textContent=[S.material,S.finish].filter(Boolean).join(" \xB7 ");let b=document.createElement("p");b.textContent="Available: "+S.quantity+" "+(S.unit||"slabs"),A.append(B,E,b),w.appendChild(A)}),w.children.length||(P.textContent="The latest stock feed reports no currently available items."))}catch{Se("inventory-updated").textContent="Live stock could not be loaded. Please ask the shop to confirm availability."}let d=Se("studio-stage"),f=Se("studio-stones");if(d&&f){let y={kitchen:"Warm modern kitchen",bath:"Quiet luxury bathroom",fireplace:"Statement fireplace"},x=Se("studio-rooms"),w=P=>{let S=kt.stones.find(A=>A.id===P);S&&(d.dataset.stone=P,Se("studio-selection").textContent=S.name,Se("studio-description").textContent=S.blurb,f.querySelectorAll("button").forEach(A=>A.classList.toggle("active",A.dataset.stoneChoice===P)))};kt.stones.forEach((P,S)=>{let A=document.createElement("button");A.type="button",A.dataset.stoneChoice=P.id;let B=document.createElement("i");B.style.setProperty("--swatch",["linear-gradient(135deg,#eee9df,#b59b79)","linear-gradient(135deg,#171717,#77716b)","linear-gradient(135deg,#e0d2bc,#a88e6b)","linear-gradient(135deg,#243b31,#8b9b86)","linear-gradient(135deg,#eee,#999)","linear-gradient(135deg,#e8d5b7,#aa8459)"][S%6]);let E=document.createElement("span");E.textContent=P.name,A.append(B,E),A.addEventListener("click",()=>w(P.id)),f.append(A)}),x?.addEventListener("click",P=>{let S=P.target.closest("[data-room-choice]");S&&(d.dataset.room=S.dataset.roomChoice,Se("studio-room-label").textContent=y[S.dataset.roomChoice],x.querySelectorAll("button").forEach(A=>A.classList.toggle("active",A===S)))}),document.querySelectorAll("[data-finish-choice]").forEach(P=>P.addEventListener("click",()=>{d.dataset.finish=P.dataset.finishChoice,document.querySelectorAll("[data-finish-choice]").forEach(S=>S.classList.toggle("active",S===P))})),w(kt.stones[0]?.id),Se("studio-ask")?.addEventListener("click",()=>{let P=kt.stones.find(S=>S.id===d.dataset.stone);P&&window.__askStone(P)})}let u=Se("rv-canvas"),g=Se("rv-upload");if(u&&g){let y=u.getContext("2d"),x=document.createElement("canvas"),w=x.getContext("2d"),P=document.createElement("canvas"),S=P.getContext("2d"),A=document.createElement("canvas"),B=A.getContext("2d"),E=null,b=null,k=kt.stones[0],J="paint",le=!1,N=null,F=[],W={"calacatta-oro":["#eee9df","#c9bda9","#a98d69"],"nero-marquina":["#252525","#77716b","#e7e1d8"],"travertino-navona":["#dfd0b8","#bda783","#8f795b"],"verde-alpi":["#20372e","#506b58","#b7c4b0"],"arabescato-corchia":["#e9e7e1","#b9b8b3","#747a80"],"onice-miele":["#e5d0ad","#b99263","#896746"]},te=Se("rv-stones"),j=()=>{if(!E||!k)return;let[ee,O,K]=W[k.id]||["#d8d0c3","#aaa08f","#776b5b"],X=u.width,ne=u.height;P.width=A.width=X,P.height=A.height=ne;let Ae=B.createLinearGradient(0,0,X,ne);Ae.addColorStop(0,ee),Ae.addColorStop(.52,O),Ae.addColorStop(1,ee),B.clearRect(0,0,X,ne),B.fillStyle=Ae,B.fillRect(0,0,X,ne);let z=k.id.split("").reduce((be,xe)=>be+xe.charCodeAt(0),17),Be=()=>(z=(z*9301+49297)%233280,z/233280);for(let be=0;be<Math.max(8,Math.round(X/90));be++){let xe=-X*.15+Be()*X*1.3,Ee=Be()*ne,Ye=ne*(.06+Be()*.16);B.beginPath(),B.moveTo(xe,Ee),B.bezierCurveTo(xe+X*.12,Ee-Ye,xe+X*.2,Ee+Ye,xe+X*.36,Ee-Ye*.25),B.bezierCurveTo(xe+X*.5,Ee-Ye*1.1,xe+X*.65,Ee+Ye,xe+X*.9,Ee-Ye*.5),B.strokeStyle=K+(be%3===0?"99":"55"),B.lineWidth=Math.max(1,X/650)*(be%3===0?2:1),B.stroke()}for(let be=0;be<Math.max(5,Math.round(X/150));be++){let xe=Be()*X,Ee=Be()*ne;B.beginPath(),B.moveTo(xe,Ee),B.lineTo(xe+X*(.08+Be()*.18),Ee+ne*(Be()-.5)*.12),B.strokeStyle=K+"44",B.lineWidth=Math.max(1,X/900),B.stroke()}},Z=()=>{E&&(y.clearRect(0,0,u.width,u.height),y.drawImage(E,0,0,u.width,u.height),S.globalCompositeOperation="source-over",S.clearRect(0,0,u.width,u.height),S.drawImage(A,0,0),S.globalCompositeOperation="destination-in",S.drawImage(x,0,0),S.globalCompositeOperation="source-over",y.save(),y.globalAlpha=.78,y.drawImage(P,0,0),y.restore(),y.save(),y.globalAlpha=.16,y.globalCompositeOperation="screen",y.drawImage(x,0,0),y.restore())},oe=ee=>{let O=u.getBoundingClientRect();return{x:(ee.clientX-O.left)/O.width*u.width,y:(ee.clientY-O.top)/O.height*u.height}},$=(ee,O)=>{w.save(),w.globalCompositeOperation=J==="erase"?"destination-out":"source-over",w.strokeStyle="rgba(255,255,255,1)",w.fillStyle="rgba(255,255,255,1)",w.lineWidth=Number(Se("rv-size").value)*u.width/Math.max(1,u.getBoundingClientRect().width),w.lineCap="round",w.lineJoin="round",w.beginPath(),w.moveTo(ee.x,ee.y),w.lineTo(O.x,O.y),w.stroke(),w.beginPath(),w.arc(O.x,O.y,w.lineWidth/2,0,Math.PI*2),w.fill(),w.restore(),Z()},_e=()=>{Se("rv-undo").disabled=!F.length},Y=ee=>{k=ee,Se("rv-stone-name").textContent=ee.name,Se("rv-stone-blurb").textContent=ee.blurb+" Illustrative only; confirm actual material and availability with the shop.",te.querySelectorAll("button").forEach(O=>O.classList.toggle("active",O.dataset.rvStone===ee.id)),j(),Z()};kt.stones.forEach(ee=>{let O=document.createElement("button");O.type="button",O.dataset.rvStone=ee.id;let K=W[ee.id]||["#ddd","#aaa","#777"],X=document.createElement("i");X.style.setProperty("--rv-swatch","linear-gradient(135deg,"+K[0]+","+K[1]+")");let ne=document.createElement("span");ne.textContent=ee.name,O.append(X,ne),O.addEventListener("click",()=>Y(ee)),te.append(O)}),Y(k),g.addEventListener("change",()=>{let ee=g.files&&g.files[0];if(!ee)return;if(!["image/jpeg","image/png","image/webp"].includes(ee.type)||ee.size>8*1024*1024){Se("rv-hint").textContent="Please choose a JPG, PNG or WebP photo no larger than 8 MB.",g.value="";return}let O=URL.createObjectURL(ee),K=new Image;K.onload=()=>{b&&URL.revokeObjectURL(b),b=O,E=K;let X=Math.min(1,1600/Math.max(K.naturalWidth,K.naturalHeight));u.width=Math.round(K.naturalWidth*X),u.height=Math.round(K.naturalHeight*X),x.width=P.width=u.width,x.height=P.height=u.height,w.clearRect(0,0,x.width,x.height),F=[],_e(),Se("rv-empty").hidden=!0,u.classList.add("has-image"),Se("rv-tools").hidden=!1,Se("rv-download").disabled=!1,Se("rv-file-label").textContent=ee.name.length>30?ee.name.slice(0,27)+"\u2026":ee.name,Se("rv-hint").textContent="Brush over the countertop, vanity or fireplace surround. Change stone looks at any time.",j(),Z(),URL.revokeObjectURL(O)},K.onerror=()=>{Se("rv-hint").textContent="That image could not be opened. Try another photo.",URL.revokeObjectURL(O)},K.src=O}),u.addEventListener("pointerdown",ee=>{E&&(ee.preventDefault(),F.push(w.getImageData(0,0,x.width,x.height)),F.length>6&&F.shift(),_e(),le=!0,N=oe(ee),u.setPointerCapture(ee.pointerId),$(N,N))}),u.addEventListener("pointermove",ee=>{if(!le)return;let O=oe(ee);$(N,O),N=O});let se=()=>{le=!1,N=null};u.addEventListener("pointerup",se),u.addEventListener("pointercancel",se),u.addEventListener("lostpointercapture",se);let ve=ee=>{J=ee,Se("rv-brush").classList.toggle("active",ee==="paint"),Se("rv-erase").classList.toggle("active",ee==="erase")};Se("rv-brush").addEventListener("click",()=>ve("paint")),Se("rv-erase").addEventListener("click",()=>ve("erase")),Se("rv-undo").addEventListener("click",()=>{let ee=F.pop();ee&&w.putImageData(ee,0,0),_e(),Z()}),Se("rv-clear").addEventListener("click",()=>{E&&(F.push(w.getImageData(0,0,x.width,x.height)),F.length>6&&F.shift(),w.clearRect(0,0,x.width,x.height),_e(),Z())}),Se("rv-size").addEventListener("input",ee=>Se("rv-size-value").textContent=ee.target.value),Se("rv-download").addEventListener("click",()=>{if(!E)return;Z();let ee=document.createElement("a");ee.download="my-stone-room-preview.png",ee.href=u.toDataURL("image/png"),ee.click()}),Se("rv-ask").addEventListener("click",()=>{k&&window.__askStone&&window.__askStone(k)})}let _=Se("chips");kt.projects.forEach(y=>{let x=document.createElement("button");x.type="button",x.className="chip",x.textContent=y.name,x.dataset.id=y.id,_.appendChild(x)});let m=y=>{Se("project").value=y,_.querySelectorAll(".chip").forEach(x=>x.classList.toggle("on",x.dataset.id===y))};_.addEventListener("click",y=>{let x=y.target.closest(".chip");x&&m(Se("project").value===x.dataset.id?"":x.dataset.id)}),a.addEventListener("click",y=>{let x=y.target.closest("[data-project]");x&&(Vo("cta","card-"+x.dataset.project),m(x.dataset.project),Se("quote").scrollIntoView({behavior:"smooth",block:"center"}))}),window.__setProject=m;let p=new IntersectionObserver(y=>y.forEach(x=>{x.isIntersecting&&(x.target.classList.add("in"),p.unobserve(x.target))}),{threshold:.12});document.querySelectorAll(".reveal").forEach(y=>p.observe(y))}var ax=new IntersectionObserver(n=>n.forEach(e=>{e.isIntersecting&&document.body.classList.toggle("soft",e.target.dataset.fx==="soft")}),{rootMargin:"-45% 0px -50% 0px"});document.querySelectorAll("[data-fx]").forEach(n=>ax.observe(n));addEventListener("scroll",()=>Se("nav").classList.toggle("solid",scrollY>40),{passive:!0});document.addEventListener("pointermove",n=>{let e=n.target.closest&&n.target.closest(".glass");if(e){let t=e.getBoundingClientRect();e.style.setProperty("--mx",n.clientX-t.left+"px"),e.style.setProperty("--my",n.clientY-t.top+"px")}});document.querySelectorAll("[data-mag]").forEach(n=>{n.addEventListener("pointermove",e=>{let t=n.getBoundingClientRect();n.style.transform=`translate(${(e.clientX-t.left-t.width/2)*.15}px,${(e.clientY-t.top-t.height/2)*.25}px)`}),n.addEventListener("pointerleave",()=>{n.style.transform=""})});var Tn=null,_d=!1;function cx(){if(_d)return Tn;_d=!0;try{Tn=Zh(Se("bg"),{delayIntro:!0})}catch(n){console.warn("Decorative hero animation unavailable; continuing with the website.",n)}return Tn?Se("sr-wrap")?.classList.contains("open")&&Tn.pause(!0):Se("bg").style.display="none",Tn}async function vd(n){if(!kt)try{let e=await fetch("/api/catalog");if(!e.ok)throw new Error("Catalog unavailable");kt=await e.json()}catch(e){console.error("Showroom catalog could not be loaded:",e);return}Vo("cta",n),Tn&&Tn.pause(!0),md(kt)}document.querySelectorAll("[data-showroom]").forEach(n=>n.addEventListener("click",()=>vd(n.dataset.showroom)));var yd=Se("sr-wrap");new MutationObserver(()=>{yd.classList.contains("open")||Tn&&Tn.pause(!1)}).observe(yd,{attributes:!0,attributeFilter:["class"]});window.__askStone=n=>{n&&(Se("message").value=`I'm interested in a stone like: ${n.name}. `,window.__setProject&&window.__setProject("countertops"),Vo("cta","ask-"+n.id),Se("quote").scrollIntoView({behavior:"smooth",block:"center"}),setTimeout(()=>Se("message").focus(),700))};var dr=Se("qform");Se("project-photos")?.addEventListener("change",n=>{let e=Se("photo-preview");e.innerHTML="",Array.from(n.target.files||[]).slice(0,3).forEach(t=>{if(!t.type.startsWith("image/"))return;let i=document.createElement("img");i.alt="Selected project photo preview",i.src=URL.createObjectURL(t),e.appendChild(i)})});dr.addEventListener("submit",async n=>{n.preventDefault();let e=Se("err"),t=Se("send");e.textContent="";let i=Object.fromEntries(new FormData(dr).entries()),s=Array.from(Se("project-photos")?.files||[]);if(s.length>3){e.textContent="Please choose no more than three photos.";return}if(s.some(r=>!["image/jpeg","image/png","image/webp"].includes(r.type)||r.size>1024*1024)){e.textContent="Each photo must be JPG, PNG or WebP and no larger than 1 MB.";return}try{i.attachments=await Promise.all(s.map(r=>new Promise((a,o)=>{let c=new FileReader;c.onload=()=>a({name:r.name,type:r.type,data:c.result}),c.onerror=o,c.readAsDataURL(r)})))}catch{e.textContent="Could not read one of the selected photos.";return}if((i.name||"").trim().length<2){e.textContent="Please enter your name.";return}if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(i.email||"")){e.textContent="Please enter a valid email.";return}t.disabled=!0,t.querySelector("span").textContent="Sending\u2026";try{let r=await fetch("/api/quotes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(i)}),a=await r.json().catch(()=>({}));if(!r.ok)throw new Error(a.error||"Something went wrong. Please try again.");dr.reset(),Se("photo-preview").innerHTML="",window.__setProject&&window.__setProject(""),dr.classList.add("hide"),Se("thanks").classList.add("show")}catch(r){e.textContent=r.message}t.disabled=!1,t.querySelector("span").textContent="Send my request"});Se("again").onclick=()=>{Se("thanks").classList.remove("show"),dr.classList.remove("hide")};var Rs=Se("appointment-form"),As=Se("a-date"),di=Se("a-time");if(Rs){let n=new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date);As.min=n,As.addEventListener("change",async()=>{if(di.innerHTML='<option value="">Checking availability\u2026</option>',!!As.value)try{let e=await fetch("/api/availability?date="+encodeURIComponent(As.value)),t=await e.json();if(!e.ok)throw new Error(t.error||"Could not load times.");di.innerHTML='<option value="">Choose an available time</option>',t.slots.filter(i=>i.available).forEach(i=>{let s=document.createElement("option");s.value=i.time,s.textContent=new Date("2000-01-01T"+i.time+":00").toLocaleTimeString([],{timeZone:"America/New_York",hour:"numeric",minute:"2-digit"}),di.appendChild(s)}),(!di.options.length||di.options.length===1)&&(di.innerHTML='<option value="">No times available \u2014 choose another date</option>')}catch(e){di.innerHTML='<option value="">Availability unavailable</option>',Se("a-error").textContent=e.message}}),Rs.addEventListener("submit",async e=>{e.preventDefault();let t=Se("a-error"),i=Se("a-submit");t.textContent="";let s=Object.fromEntries(new FormData(Rs).entries());if(!s.name||s.name.trim().length<2){t.textContent="Please enter your name.";return}if(!s.email||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.email)){t.textContent="Please enter a valid email.";return}if(!s.date||!s.time||!s.phone){t.textContent="Please provide your phone, date and available time.";return}i.disabled=!0,i.querySelector("span").textContent="Requesting\u2026";try{let r=await fetch("/api/appointments",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(s)}),a=await r.json();if(!r.ok)throw new Error(a.error||"Could not request appointment.");Rs.reset(),Rs.classList.add("hide"),Se("a-thanks").classList.add("show")}catch(r){t.textContent=r.message,As.value&&As.dispatchEvent(new Event("change"))}finally{i.disabled=!1,i.querySelector("span").textContent="Request appointment"}}),Se("a-again").onclick=()=>{Se("a-thanks").classList.remove("show"),Rs.classList.remove("hide"),di.innerHTML='<option value="">Choose a date first</option>'}}function Ed(n=!1){let e=!1,t=!1,i=Se("intro"),s,r=()=>{e||(e=!0,document.body.classList.add("ready"),document.body.classList.remove("lock"),Tn?Tn.go(!!n):setTimeout(()=>{let o=cx();o&&o.go(!!n)},250))},a=()=>{t||(t=!0,clearTimeout(s),r(),i&&(i.classList.remove("on","out"),i.classList.add("off")),document.body.classList.remove("lock"))};s=setTimeout(a,2800);try{xd({onReveal:r,onDone:a})}catch(o){console.warn("Cinematic intro unavailable; showing the full website.",o),a()}}ox().catch(n=>{console.error("Optional page enhancement failed; keeping the website visible.",n),document.body.classList.add("ready")});Ed(!1);Se("replay").addEventListener("click",n=>{n.preventDefault(),scrollTo({top:0,behavior:"smooth"}),Ed(!0)});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

[executed on device: WilsonjukwusAir.lan (de21a664-df3a-4f59-9cb4-1c22f96cf3b8)]