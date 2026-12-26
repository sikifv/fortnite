var Carte3D=(()=>{var Zc=Object.defineProperty;var kp=Object.getOwnPropertyDescriptor;var Vp=Object.getOwnPropertyNames;var Gp=Object.prototype.hasOwnProperty;var Wp=(n,t)=>{for(var e in t)Zc(n,e,{get:t[e],enumerable:!0})},qp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vp(t))!Gp.call(n,s)&&s!==e&&Zc(n,s,{get:()=>t[s],enumerable:!(i=kp(t,s))||i.enumerable});return n};var Xp=n=>qp(Zc({},"__esModule",{value:!0}),n);var U_={};Wp(U_,{AMB:()=>Dp,VERSION:()=>L_,monte:()=>N_});var Ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Fi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Dd=0,Ch=1,Ld=2;var zo=1,Nd=2,Gr=3,wi=0,Fn=1,Qe=2,tr=0,Wr=1,qr=2,Ph=3,Ih=4,Fl=5;var er=100,Ud=101,Fd=102,Od=103,Bd=104,zd=200,Hd=201,kd=202,Vd=203,Ho=204,ko=205,Gd=206,Wd=207,qd=208,Xd=209,Yd=210,Zd=211,Jd=212,Kd=213,$d=214,nl=0,il=1,sl=2,Ir=3,rl=4,ol=5,bs=6,al=7,Dh=0,jd=1,Qd=2,qi=0,Lh=1,Nh=2,Uh=3,Fh=4,Oh=5,Bh=6,zh=7;var Hh=300,hs=301,Ps=302,Vo=303,Go=304,Ss=1e3,_i=1001,ll=1002,je=1003,Ol=1004;var kh=1005;var Nn=1006,tf=1007;var pi=1008;var mi=1009,Vh=1010,Gh=1011,Xr=1012,Bl=1013,Qn=1014,On=1015,Oi=1016,zl=1017,Hl=1018,nr=1020,Wh=35902,qh=35899,Xh=1021,Yh=1022,ti=1023,ki=1026,Xi=1027,us=1028,kl=1029,Is=1030,Vl=1031;var Gl=1033,Wo=33776,qo=33777,Xo=33778,Yo=33779,Wl=35840,ql=35841,Xl=35842,Yl=35843,Zl=36196,Jl=37492,Kl=37496,$l=37488,jl=37489,Zo=37490,Ql=37491,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,pc=36492,mc=36494,gc=36495,xc=36283,vc=36284,Jo=36285,_c=36286;var mo=2300,cl=2301,Qa=2302,vh=2303,_h=2400,yh=2401,Mh=2402;var ef=3200;var Zh=0,nf=1,ds="",hi="srgb",Ys="srgb-linear",go="linear",$e="srgb";var tl=7680;var sf=519,rf=512,of=513,af=514,Jh=515,lf=516,cf=517,Kh=518,$h=519,jh=35044,ir=35048;var Qh="300 es",yi=2e3,xo=2001;function Yp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Zp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zp.Float16Array=Float16Array);function Jp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Dr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hf(){let n=Dr("canvas");return n.style.display="block",n}var Gu={},Lr=null;function vo(...n){let t="THREE."+n.shift();Lr?Lr("log",t,...n):console.log(t,...n)}function uf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ge(...n){n=uf(n);let t="THREE."+n.shift();if(Lr)Lr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function _e(...n){n=uf(n);let t="THREE."+n.shift();if(Lr)Lr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Hi(...n){let t=n.join(" ");t in Gu||(Gu[t]=!0,ge(...n))}function df(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var ff={[nl]:nl,[sl]:bs,[rl]:rl,[Ir]:ol,[il]:il,[bs]:sl,[al]:al,[ol]:Ir},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wu=1234567,fo=Math.PI/180,Nr=180/Math.PI;function Ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function Me(n,t,e){return Math.max(t,Math.min(e,n))}function tu(n,t){return(n%t+t)%t}function Kp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function $p(n,t,e){return n!==t?(e-n)/(t-n):0}function po(n,t,e){return(1-e)*n+e*t}function jp(n,t,e,i){return po(n,t,1-Math.exp(-e*i))}function Qp(n,t=1){return t-Math.abs(tu(n,t*2)-t)}function tm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function em(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function nm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function im(n,t){return n+Math.random()*(t-n)}function sm(n){return n*(.5-Math.random())}function rm(n){n!==void 0&&(Wu=n);let t=Wu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function om(n){return n*fo}function am(n){return n*Nr}function lm(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cm(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ko(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hm(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*d,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*d,a*c);break;case"ZYZ":n.set(l*d,l*p,a*u,a*c);break;default:ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function yc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function nu(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=yc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $o={DEG2RAD:fo,RAD2DEG:Nr,generateUUID:Ds,clamp:Me,euclideanModulo:tu,mapLinear:Kp,inverseLerp:$p,lerp:po,damp:jp,pingpong:Qp,smoothstep:tm,smootherstep:em,randInt:nm,randFloat:im,randFloatSpread:sm,seededRandom:rm,degToRad:om,radToDeg:am,isPowerOfTwo:lm,ceilPowerOfTwo:cm,floorPowerOfTwo:Ko,setQuaternionFromProperEuler:hm,normalize:nu,denormalize:eu},au=class au{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};au.prototype.isVector2=!0;var Qt=au,an=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(h!==_||l!==f||c!==p||u!==d){let m=l*f+c*p+u*d+h*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+_*a}else{l=l*g+f*a,c=c*g+p*a,u=u*g+d*a,h=h*g+_*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-a*p,t[e+2]=c*d+u*p+a*f-l*h,t[e+3]=u*d-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Me(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lu=class lu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Jc.copy(this).projectOnVector(t),this.sub(Jc)}reflect(t){return this.sub(Jc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Me(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lu.prototype.isVector3=!0;var F=lu,Jc=new F,qu=new an,cu=class cu{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],d=i[8],_=s[0],m=s[3],g=s[6],y=s[1],M=s[4],v=s[7],S=s[2],b=s[5],x=s[8];return r[0]=o*_+a*y+l*S,r[3]=o*m+a*M+l*b,r[6]=o*g+a*v+l*x,r[1]=c*_+u*y+h*S,r[4]=c*m+u*M+h*b,r[7]=c*g+u*v+h*x,r[2]=f*_+p*y+d*S,r[5]=f*m+p*M+d*b,r[8]=f*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,d=e*h+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=h*_,t[1]=(s*c-u*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Hi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kc.makeScale(t,e)),this}rotate(t){return Hi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kc.makeRotation(-t)),this}translate(t,e){return Hi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cu.prototype.isMatrix3=!0;var Te=cu,Kc=new Te,Xu=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yu=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let n={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===$e&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$e&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ys]:{primaries:t,whitePoint:i,transfer:go,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:hi},outputColorSpaceConfig:{drawingBufferColorSpace:hi}},[hi]:{primaries:t,whitePoint:i,transfer:$e,toXYZ:Xu,fromXYZ:Yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:hi}}}),n}var Ne=um();function rs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fr,hl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fr===void 0&&(fr=Dr("canvas")),fr.width=t.width,fr.height=t.height;let s=fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Dr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=rs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rs(e[i]/255)*255):e[i]=rs(e[i]);return{data:e,width:t.width,height:t.height}}else return ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dm=0,Ur=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($c(s[o].image)):r.push($c(s[o]))}else r=$c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function $c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ge("Texture: Unable to serialize Texture."),{})}var fm=0,jc=new F,$n=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=_i,s=_i,r=Nn,o=pi,a=ti,l=mi,c=n.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ds(),this.name="",this.source=new Ur(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ge(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Hh;$n.DEFAULT_ANISOTROPY=1;var hu=class hu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Me(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(p+1)/2,S=(g+1)/2,b=(u+f)/4,x=(h+_)/4,E=(d+m)/4;return M>v&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Me(this.x,t.x,e.x),this.y=Me(this.y,t.y,e.y),this.z=Me(this.z,t.z,e.z),this.w=Me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Me(this.x,t,e),this.y=Me(this.y,t,e),this.z=Me(this.z,t,e),this.w=Me(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Me(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hu.prototype.isVector4=!0;var Ye=hu,ul=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ye(0,0,t,e),this.scissorTest=!1,this.viewport=new Ye(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ur(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Zs=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=je,this.minFilter=je,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ul=class Ul{constructor(t,e,i,s,r,o,a,l,c,u,h,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,p,d,_,m)}set(t,e,i,s,r,o,a,l,c,u,h,f,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/pr.setFromMatrixColumn(t,0).length(),r=1/pr.setFromMatrixColumn(t,1).length(),o=1/pr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,d=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,_=c*h;e[0]=f+_*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,_=c*h;e[0]=f-_*a,e[4]=-o*h,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,d=a*u,_=a*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*u,e[4]=_-f*h,e[8]=d*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-_*h}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=o*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pm,t,mm)}lookAt(t,e,i){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),vs.crossVectors(i,li),vs.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),vs.crossVectors(i,li)),vs.normalize(),ya.crossVectors(li,vs),s[0]=vs.x,s[4]=ya.x,s[8]=li.x,s[1]=vs.y,s[5]=ya.y,s[9]=li.y,s[2]=vs.z,s[6]=ya.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],d=i[2],_=i[6],m=i[10],g=i[14],y=i[3],M=i[7],v=i[11],S=i[15],b=s[0],x=s[4],E=s[8],C=s[12],T=s[1],D=s[5],O=s[9],I=s[13],z=s[2],G=s[6],$=s[10],k=s[14],Z=s[3],Y=s[7],et=s[11],xt=s[15];return r[0]=o*b+a*T+l*z+c*Z,r[4]=o*x+a*D+l*G+c*Y,r[8]=o*E+a*O+l*$+c*et,r[12]=o*C+a*I+l*k+c*xt,r[1]=u*b+h*T+f*z+p*Z,r[5]=u*x+h*D+f*G+p*Y,r[9]=u*E+h*O+f*$+p*et,r[13]=u*C+h*I+f*k+p*xt,r[2]=d*b+_*T+m*z+g*Z,r[6]=d*x+_*D+m*G+g*Y,r[10]=d*E+_*O+m*$+g*et,r[14]=d*C+_*I+m*k+g*xt,r[3]=y*b+M*T+v*z+S*Z,r[7]=y*x+M*D+v*G+S*Y,r[11]=y*E+M*O+v*$+S*et,r[15]=y*C+M*I+v*k+S*xt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],y=l*p-c*f,M=a*p-c*h,v=a*f-l*h,S=o*p-c*u,b=o*f-l*u,x=o*h-a*u;return e*(_*y-m*M+g*v)-i*(d*y-m*S+g*b)+s*(d*M-_*S+g*x)-r*(d*v-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],y=e*a-i*o,M=e*l-s*o,v=e*c-r*o,S=i*l-s*a,b=i*c-r*a,x=s*c-r*l,E=u*_-h*d,C=u*m-f*d,T=u*g-p*d,D=h*m-f*_,O=h*g-p*_,I=f*g-p*m,z=y*I-M*O+v*D+S*T-b*C+x*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/z;return t[0]=(a*I-l*O+c*D)*G,t[1]=(s*O-i*I-r*D)*G,t[2]=(_*x-m*b+g*S)*G,t[3]=(f*b-h*x-p*S)*G,t[4]=(l*T-o*I-c*C)*G,t[5]=(e*I-s*T+r*C)*G,t[6]=(m*v-d*x-g*M)*G,t[7]=(u*x-f*v+p*M)*G,t[8]=(o*O-a*T+c*E)*G,t[9]=(i*T-e*O-r*E)*G,t[10]=(d*b-_*v+g*y)*G,t[11]=(h*v-u*b-p*y)*G,t[12]=(a*C-o*D-l*E)*G,t[13]=(e*D-i*C+s*E)*G,t[14]=(_*M-d*S-m*y)*G,t[15]=(u*S-h*M+f*y)*G,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,d=r*h,_=o*u,m=o*h,g=a*h,y=l*c,M=l*u,v=l*h,S=i.x,b=i.y,x=i.z;return s[0]=(1-(_+g))*S,s[1]=(p+v)*S,s[2]=(d-M)*S,s[3]=0,s[4]=(p-v)*b,s[5]=(1-(f+g))*b,s[6]=(m+y)*b,s[7]=0,s[8]=(d+M)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=pr.set(s[0],s[1],s[2]).length(),a=pr.set(s[4],s[5],s[6]).length(),l=pr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ci.copy(this);let c=1/o,u=1/a,h=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,e.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===yi)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===xo)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=yi,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===yi)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===xo)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ul.prototype.isMatrix4=!0;var we=Ul,pr=new F,Ci=new we,pm=new F(0,0,0),mm=new F(1,1,1),vs=new F,ya=new F,li=new F,Zu=new we,Ju=new an,Mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Me(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ju.setFromEuler(this),this.setFromQuaternion(Ju,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gm=0,Ku=new F,mr=new an,ts=new we,Ma=new F,so=new F,xm=new F,vm=new an,$u=new F(1,0,0),ju=new F(0,1,0),Qu=new F(0,0,1),td={type:"added"},_m={type:"removed"},gr={type:"childadded",child:null},Qc={type:"childremoved",child:null},th=!0,eh=!0,bi=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new F,e=new Mi,i=new an,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new we},normalMatrix:{value:new Te}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=th,this.matrixWorldAutoUpdate=eh,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis($u,t)}rotateY(t){return this.rotateOnAxis(ju,t)}rotateZ(t){return this.rotateOnAxis(Qu,t)}translateOnAxis(t,e){return Ku.copy(t).applyQuaternion(this.quaternion),this.position.add(Ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($u,t)}translateY(t){return this.translateOnAxis(ju,t)}translateZ(t){return this.translateOnAxis(Qu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ma.copy(t):Ma.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(so,Ma,this.up):ts.lookAt(Ma,so,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),mr.setFromRotationMatrix(ts),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(_e("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(td),gr.child=t,this.dispatchEvent(gr),gr.child=null):_e("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_m),Qc.child=t,this.dispatchEvent(Qc),Qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ts.multiply(t.parent.matrixWorld)),t.applyMatrix4(ts),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(td),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,xm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,vm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),th=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Hi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),eh=t}};bi.DEFAULT_UP=new F(0,1,0);var sn=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function nh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ye=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=hi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=tu(t,1),e=Me(e,0,1),i=Me(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=nh(o,r,t+1/3),this.g=nh(o,r,t),this.b=nh(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=hi){function i(r){r!==void 0&&parseFloat(r)<1&&ge("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ge("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ge("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=hi){let i=pf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ge("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=hi){return Ne.workingToColorSpace(Gn.copy(this),t),Math.round(Me(Gn.r*255,0,255))*65536+Math.round(Me(Gn.g*255,0,255))*256+Math.round(Me(Gn.b*255,0,255))}getHexString(t=hi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Gn.copy(this),e);let i=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=hi){Ne.workingToColorSpace(Gn.copy(this),t);let e=Gn.r,i=Gn.g,s=Gn.b;return t!==hi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Pi),this.setHSL(Pi.h+t,Pi.s+e,Pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pi),t.getHSL(Vs),Pi.s===0&&(Pi.h=Vs.h),Vs.s===0&&(Vs.h=Pi.h);let i=po(Pi.h,Vs.h,e),s=po(Pi.s,Vs.s,e),r=po(Pi.l,Vs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new ye;ye.NAMES=pf;var os=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new F,es=new F,ih=new F,ns=new F,xr=new F,vr=new F,ed=new F,sh=new F,rh=new F,oh=new F,ah=new Ye,lh=new Ye,ch=new Ye,_o=class n{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ii.subVectors(t,e),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ii.subVectors(s,e),es.subVectors(i,e),ih.subVectors(t,e);let o=Ii.dot(Ii),a=Ii.dot(es),l=Ii.dot(ih),c=es.dot(es),u=es.dot(ih),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,d=(o*u-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ns)===null?!1:ns.x>=0&&ns.y>=0&&ns.x+ns.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ns)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ns.x),l.addScaledVector(o,ns.y),l.addScaledVector(a,ns.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ah.setScalar(0),lh.setScalar(0),ch.setScalar(0),ah.fromBufferAttribute(t,e),lh.fromBufferAttribute(t,i),ch.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ah,r.x),o.addScaledVector(lh,r.y),o.addScaledVector(ch,r.z),o}static isFrontFacing(t,e,i,s){return Ii.subVectors(i,e),es.subVectors(t,e),Ii.cross(es).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),es.subVectors(this.a,this.b),Ii.cross(es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;xr.subVectors(s,i),vr.subVectors(r,i),sh.subVectors(t,i);let l=xr.dot(sh),c=vr.dot(sh);if(l<=0&&c<=0)return e.copy(i);rh.subVectors(t,s);let u=xr.dot(rh),h=vr.dot(rh);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(xr,o);oh.subVectors(t,r);let p=xr.dot(oh),d=vr.dot(oh);if(d>=0&&p<=d)return e.copy(r);let _=p*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(vr,a);let m=u*d-p*h;if(m<=0&&h-u>=0&&p-d>=0)return ed.subVectors(r,s),a=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(ed,a);let g=1/(m+_+f);return o=_*g,a=f*g,e.copy(i).addScaledVector(xr,o).addScaledVector(vr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Di):Di.fromBufferAttribute(r,o),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ba.copy(i.boundingBox)),ba.applyMatrix4(t.matrixWorld),this.union(ba)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ro),Sa.subVectors(this.max,ro),_r.subVectors(t.a,ro),yr.subVectors(t.b,ro),Mr.subVectors(t.c,ro),!hh(Mm,_r,yr,Mr,Sa)))return!1;_s.subVectors(yr,_r),ys.subVectors(Mr,yr),Gs.subVectors(_r,Mr);let e=[0,-_s.z,_s.y,0,-ys.z,ys.y,0,-Gs.z,Gs.y,_s.z,0,-_s.x,ys.z,0,-ys.x,Gs.z,0,-Gs.x,-_s.y,_s.x,0,-ys.y,ys.x,0,-Gs.y,Gs.x,0];return hh(e,_r,yr,Mr,Sa)?(Ea.crossVectors(_s,ys),e=[Ea.x,Ea.y,Ea.z],hh(e,_r,yr,Mr,Sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(is),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},is=[new F,new F,new F,new F,new F,new F,new F,new F],Di=new F,ba=new jn,_r=new F,yr=new F,Mr=new F,_s=new F,ys=new F,Gs=new F,ro=new F,Sa=new F,Ea=new F,Ws=new F,Mm=[1,0,0,0,1,0,0,0,1];function hh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ws.fromArray(n,r);let a=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),l=t.dot(Ws),c=e.dot(Ws),u=i.dot(Ws);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yn=new F,wa=new Qt,bm=0,mn=class extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?yc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)wa.fromBufferAttribute(this,e),wa.applyMatrix3(t),this.setXY(e,wa.x,wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix3(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyMatrix4(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.applyNormalMatrix(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yn.fromBufferAttribute(this,e),yn.transformDirection(t),this.setXYZ(e,yn.x,yn.y,yn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nu(t,this.array)}};var yo=class extends mn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mo=class extends mn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends mn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Sm=new jn,oo=new F,uh=new F,Wn=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Sm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(uh)),this.expandByPoint(oo.copy(t.center).sub(uh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Em=0,vi=new we,dh=new bi,br=new F,ci=new jn,ao=new jn,Bi=new F,Ta=new F,Aa=new F,Be=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?Mo:yo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return dh.lookAt(t),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,ci.min),Aa.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(Aa)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){_e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let i=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ta.addVectors(ci.min,ao.min),Aa.addVectors(ci.max,ao.max),ci.expandByPoint(Ta),ci.expandByPoint(Aa)):(ci.expandByPoint(ao.min),ci.expandByPoint(ao.max))}ci.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Bi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bi.fromBufferAttribute(a,c),l&&(br.fromBufferAttribute(t,c),Bi.add(br)),s=Math.max(s,i.distanceToSquared(Bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){_e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new F,l[C]=new F;let u=new F,h=new F,f=new F,p=new Qt,d=new Qt,_=new Qt,m=new F,g=new F;function y(C,T,D){c[C]=c[T]=c[D]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,D),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),_.fromBufferAttribute(r,D),h.sub(u),f.sub(u),d.sub(p),_.sub(p);let O=1/(d.x*_.y-_.x*d.y);isFinite(O)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(O),g.copy(f).multiplyScalar(d.x).addScaledVector(h,-_.x).multiplyScalar(O),a[C].add(m),a[T].add(m),a[D].add(m),l[C].add(g),l[T].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,T=M.length;C<T;++C){let D=M[C],O=D.start,I=D.count;for(let z=O,G=Math.min(t.count,O+I);z<G;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new F,S=new F,b=new F,x=new F;function E(C){b.fromBufferAttribute(s,C),x.copy(b);let T=a[C];v.copy(T),v.sub(b.multiplyScalar(b.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),S.crossVectors(x,T);let O=S.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,O)}for(let C=0,T=i.count;C<T;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Bi.fromBufferAttribute(t,e),Bi.normalize(),t.setXYZ(e,Bi.x,Bi.y,Bi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*u;for(let g=0;g<u;g++)f[d++]=c[p++]}return new mn(f,u,h)}if(this.index===null)return ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=Ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=nd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function nd(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ds()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Zn=new F,Ni=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?yc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):eu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nu(t,this.data.array)}},fh=new F,wm=new F,Tm=new Te,Jn=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=fh.subVectors(i,e).cross(wm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Tm.getNormalMatrix(t),s=this.coplanarPoint(fh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Am=0,as=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Wr,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ho,this.blendDst=ko,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tl,this.stencilZFail=tl,this.stencilZPass=tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ge(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ge(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ye().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ss=new F,ph=new F,Ra=new F,Ca=new F,ls=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ss.copy(this.origin).addScaledVector(this.direction,e),ss.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ph.copy(t).add(e).multiplyScalar(.5),Ra.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(ph);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),u=Math.abs(1-o*o),h,f,p,d;if(u>0)if(h=o*l-a,f=o*a-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let _=1/u;h*=_,f*=_,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ph).addScaledVector(Ra,f),p}intersectSphere(t,e){if(t.radius<0)return null;ss.subVectors(t.center,this.origin);let i=ss.dot(this.direction),s=ss.dot(ss)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ss)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=i.x-o.x,y=i.y-o.y,M=i.z-o.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(u),x,E,C,T,D,O,I,z,G,$,k,Z;if(v>=S&&v>=b?(C=l,O=h,G=d,Z=g,l>=0?(x=c,E=u,T=f,D=p,I=_,z=m,$=y,k=M):(x=u,E=c,T=p,D=f,I=m,z=_,$=M,k=y)):S>=b?(C=c,O=f,G=_,Z=y,c>=0?(x=u,E=l,T=p,D=h,I=m,z=d,$=M,k=g):(x=l,E=u,T=h,D=p,I=d,z=m,$=g,k=M)):(C=u,O=p,G=m,Z=M,u>=0?(x=l,E=c,T=h,D=f,I=d,z=_,$=g,k=y):(x=c,E=l,T=f,D=h,I=_,z=d,$=y,k=g)),C===0)return null;let Y=x/C,et=E/C,xt=1/C,Et=T-Y*O,Zt=D-et*O,rt=I-Y*G,ft=z-et*G,vt=$-Y*Z,Ft=k-et*Z,wt=vt*ft-Ft*rt,qt=Et*Ft-Zt*vt,fe=rt*Zt-ft*Et;if(s){if(wt<0||qt<0||fe<0)return null}else if((wt<0||qt<0||fe<0)&&(wt>0||qt>0||fe>0))return null;let B=wt+qt+fe;if(B===0)return null;let j=xt*(wt*O+qt*G+fe*Z);return(B>0?j<0:j>0)?null:this.at(j/B,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},id=new we,qs=new ls,Pa=new Wn,sd=new F,Ia=new F,Da=new F,La=new F,rd=new F,od=new F,ad=new F,Na=new Qt,Ua=new Qt,Fa=new Qt,mh=new Ye,Oa=new Ye,ld=new F,Ba=new F,Ce=class extends bi{constructor(t=new Be,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Oa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(mh.fromBufferAttribute(o[c],e),a?Oa.addScaledVector(mh,h):Oa.addScaledVector(mh.sub(i),h))}i.add(Oa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(Pa.containsPoint(qs.origin)===!1&&(qs.intersectSphere(Pa,sd)===null||qs.origin.distanceToSquared(sd)>(t.far-t.near)**2))&&(id.copy(r).invert(),qs.copy(t.ray).applyMatrix4(id),!(i.boundingBox!==null&&qs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,S=M;v<S;v+=3){let b=a.getX(v),x=a.getX(v+1),E=a.getX(v+2);s=za(this,g,t,i,c,u,h,b,x,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);s=za(this,o,t,i,c,u,h,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,S=M;v<S;v+=3){let b=v,x=v+1,E=v+2;s=za(this,g,t,i,c,u,h,b,x,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=m,M=m+1,v=m+2;s=za(this,o,t,i,c,u,h,y,M,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rm(n,t,e,i,s,r,o,a){let l;if(t.side===Fn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===wi,a),l===null)return null;Ba.copy(a),Ba.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ba);return c<e.near||c>e.far?null:{distance:c,point:Ba.clone(),object:n}}function za(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ia),n.getVertexAttribute("position",l,Da),n.getVertexAttribute("position",c,La);let u=Rm(n,t,e,i,Ia,Da,La,ld);if(u){let h=new F;_o.getBarycoord(ld,Ia,Da,La,h),s&&(n.getVertexAttribute("uv",a,Na),n.getVertexAttribute("uv",l,Ua),n.getVertexAttribute("uv",c,Fa),u.uv=new Qt().addScaledVector(Na,h.x).addScaledVector(Ua,h.y).addScaledVector(Fa,h.z)),r&&(n.getVertexAttribute("uv1",a,Na),n.getVertexAttribute("uv1",l,Ua),n.getVertexAttribute("uv1",c,Fa),u.uv1=new Qt().addScaledVector(Na,h.x).addScaledVector(Ua,h.y).addScaledVector(Fa,h.z)),o&&(n.getVertexAttribute("normal",a,rd),n.getVertexAttribute("normal",l,od),n.getVertexAttribute("normal",c,ad),u.normal=new F().addScaledVector(rd,h.x).addScaledVector(od,h.y).addScaledVector(ad,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};_o.getNormal(Ia,Da,La,f.normal),u.face=f,u.barycoord=h}return u}var cs=class extends $n{constructor(t=null,e=1,i=1,s,r,o,a,l,c=je,u=je,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class extends mn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new we,cd=new we,Ha=[],hd=new jn,Cm=new we,lo=new Ce,co=new Wn,Vi=class extends Ce{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),hd.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(hd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Sr),co.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),t.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),cd.multiplyMatrices(i,Sr),lo.matrixWorld=cd,lo.raycast(t,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,e.push(l)}Ha.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new cs(new Float32Array(s*this.count),s,this.count,us,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Xs=new Wn,Pm=new Qt(.5,.5),ka=new F,Js=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=yi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,g-d,S-y).normalize(),s[1].setComponents(c+o,p+u,g+d,S+y).normalize(),s[2].setComponents(c+a,p+h,g+_,S+M).normalize(),s[3].setComponents(c-a,p-h,g-_,S-M).normalize(),i)s[4].setComponents(l,f,m,v).normalize(),s[5].setComponents(c-l,p-f,g-m,S-v).normalize();else if(s[4].setComponents(c-l,p-f,g-m,S-v).normalize(),e===yi)s[5].setComponents(c+l,p+f,g+m,S+v).normalize();else if(e===xo)s[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=Pm.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ka.x=s.normal.x>0?t.max.x:t.min.x,ka.y=s.normal.y>0?t.max.y:t.min.y,ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ud=new we,pl=class n{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ud.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Js),i[s].setFromProjectionMatrix(ud,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Js),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Br=class extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ml=new F,gl=new F,dd=new we,ho=new ls,Va=new Wn,gh=new F,fd=new F,xl=class extends bi{constructor(t=new Be,e=new Br){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ml.fromBufferAttribute(e,s-1),gl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ml.distanceTo(gl);t.setAttribute("lineDistance",new ce(i,1))}else ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Va.copy(i.boundingSphere),Va.applyMatrix4(s),Va.radius+=r,t.ray.intersectsSphere(Va)===!1)return;dd.copy(s).invert(),ho.copy(t.ray).applyMatrix4(dd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=u.getX(_),y=u.getX(_+1),M=Ga(this,t,ho,l,g,y,_);M&&e.push(M)}if(this.isLineLoop){let _=u.getX(d-1),m=u.getX(p),g=Ga(this,t,ho,l,_,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=Ga(this,t,ho,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Ga(this,t,ho,l,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ga(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(ml.fromBufferAttribute(a,s),gl.fromBufferAttribute(a,r),e.distanceSqToSegment(ml,gl,gh,fd)>i)return;gh.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gh);if(!(c<t.near||c>t.far))return{distance:c,point:fd.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var pd=new F,md=new F,bo=class extends xl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)pd.fromBufferAttribute(e,s),md.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+pd.distanceTo(md);t.setAttribute("lineDistance",new ce(i,1))}else ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var vl=class extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gd=new we,bh=new ls,Wa=new Wn,qa=new F,Ks=class extends bi{constructor(t=new Be,e=new vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wa.copy(i.boundingSphere),Wa.applyMatrix4(s),Wa.radius+=r,t.ray.intersectsSphere(Wa)===!1)return;gd.copy(s).invert(),bh.copy(t.ray).applyMatrix4(gd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);qa.fromBufferAttribute(h,m),xd(qa,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let d=f,_=p;d<_;d++)qa.fromBufferAttribute(h,d),xd(qa,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xd(n,t,e,i,s,r,o){let a=bh.distanceSqToPoint(n);if(a<e){let l=new F;bh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var So=class extends $n{constructor(t=[],e=hs,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ui=class extends $n{constructor(t,e,i=Qn,s,r,o,a=je,l=je,c,u=ki,h=1){if(u!==ki&&u!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ur(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Eo=class extends ui{constructor(t,e=Qn,i=hs,s,r,o=je,a=je,l,c=ki){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Gi=class n extends Be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(u,3)),this.setAttribute("uv",new ce(h,2));function d(_,m,g,y,M,v,S,b,x,E,C){let T=v/x,D=S/E,O=v/2,I=S/2,z=b/2,G=x+1,$=E+1,k=0,Z=0,Y=new F;for(let et=0;et<$;et++){let xt=et*D-I;for(let Et=0;Et<G;Et++){let Zt=Et*T-O;Y[_]=Zt*y,Y[m]=xt*M,Y[g]=z,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=b>0?1:-1,u.push(Y.x,Y.y,Y.z),h.push(Et/x),h.push(1-et/E),k+=1}}for(let et=0;et<E;et++)for(let xt=0;xt<x;xt++){let Et=f+xt+G*et,Zt=f+xt+G*(et+1),rt=f+(xt+1)+G*(et+1),ft=f+(xt+1)+G*et;l.push(Et,Zt,ft),l.push(Zt,rt,ft),Z+=6}a.addGroup(p,Z,C),p+=Z,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},To=class n extends Be{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,p=2*h+f,d=i*2+r,_=s+1,m=new F,g=new F;for(let y=0;y<=d;y++){let M=0,v=0,S=0,b=0;if(y<=i){let C=y/i,T=C*Math.PI/2;v=-u-t*Math.cos(T),S=t*Math.sin(T),b=-t*Math.cos(T),M=C*h}else if(y<=i+r){let C=(y-i)/r;v=-u+C*e,S=t,b=0,M=h+C*f}else{let C=(y-i-r)/i,T=C*Math.PI/2;v=u+t*Math.sin(T),S=t*Math.cos(T),b=t*Math.sin(T),M=h+f+C*h}let x=Math.max(0,Math.min(1,M/p)),E=0;y===0?E=-.5/s:y===d&&(E=.5/s);for(let C=0;C<=s;C++){let T=C/s,D=T*Math.PI*2,O=Math.sin(D),I=Math.cos(D);g.x=-S*I,g.y=v,g.z=S*O,a.push(g.x,g.y,g.z),m.set(-S*I,b,S*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(T+E,x)}if(y>0){let C=(y-1)*_;for(let T=0;T<s;T++){let D=C+T,O=C+T+1,I=y*_+T,z=y*_+T+1;o.push(D,O,I),o.push(O,z,I)}}}this.setIndex(o),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ao=class n extends Be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,u=new Qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ui=class n extends Be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],d=0,_=[],m=i/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(p,2));function y(){let v=new F,S=new F,b=0,x=(e-t)/i;for(let E=0;E<=r;E++){let C=[],T=E/r,D=T*(e-t)+t;for(let O=0;O<=s;O++){let I=O/s,z=I*l+a,G=Math.sin(z),$=Math.cos(z);S.x=D*G,S.y=-T*i+m,S.z=D*$,h.push(S.x,S.y,S.z),v.set(G,x,$).normalize(),f.push(v.x,v.y,v.z),p.push(I,1-T),C.push(d++)}_.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let T=_[C][E],D=_[C+1][E],O=_[C+1][E+1],I=_[C][E+1];(t>0||C!==0)&&(u.push(T,D,I),b+=3),(e>0||C!==r-1)&&(u.push(D,O,I),b+=3)}c.addGroup(g,b,0),g+=b}function M(v){let S=d,b=new Qt,x=new F,E=0,C=v===!0?t:e,T=v===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*T,0),f.push(0,T,0),p.push(.5,.5),d++;let D=d;for(let O=0;O<=s;O++){let z=O/s*l+a,G=Math.cos(z),$=Math.sin(z);x.x=C*$,x.y=m*T,x.z=C*G,h.push(x.x,x.y,x.z),f.push(0,T,0),b.x=G*.5+.5,b.y=$*.5*T+.5,p.push(b.x,b.y),d++}for(let O=0;O<s;O++){let I=S+O,z=D+O;v===!0?u.push(z,z+1,I):u.push(z+1,z,I),E+=3}c.addGroup(g,E,v===!0?1:2),g+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _l=class n extends Be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new F,v=new F,S=new F;for(let b=0;b<e.length;b+=3)p(e[b+0],M),p(e[b+1],v),p(e[b+2],S),l(M,v,S,y)}function l(y,M,v,S){let b=S+1,x=[];for(let E=0;E<=b;E++){x[E]=[];let C=y.clone().lerp(v,E/b),T=M.clone().lerp(v,E/b),D=b-E;for(let O=0;O<=D;O++)O===0&&E===b?x[E][O]=C:x[E][O]=C.clone().lerp(T,O/D)}for(let E=0;E<b;E++)for(let C=0;C<2*(b-E)-1;C++){let T=Math.floor(C/2);C%2===0?(f(x[E][T+1]),f(x[E+1][T]),f(x[E][T])):(f(x[E][T+1]),f(x[E+1][T+1]),f(x[E+1][T]))}}function c(y){let M=new F;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let y=new F;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=m(y)/2/Math.PI+.5,S=g(y)/Math.PI+.5;o.push(v,1-S)}d(),h()}function h(){for(let y=0;y<o.length;y+=6){let M=o[y+0],v=o[y+2],S=o[y+4],b=Math.max(M,v,S),x=Math.min(M,v,S);b>.9&&x<.1&&(M<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),S<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function d(){let y=new F,M=new F,v=new F,S=new F,b=new Qt,x=new Qt,E=new Qt;for(let C=0,T=0;C<r.length;C+=9,T+=6){y.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),v.set(r[C+6],r[C+7],r[C+8]),b.set(o[T+0],o[T+1]),x.set(o[T+2],o[T+3]),E.set(o[T+4],o[T+5]),S.copy(y).add(M).add(v).divideScalar(3);let D=m(S);_(b,T+0,y,D),_(x,T+2,M,D),_(E,T+4,v,D)}}function _(y,M,v,S){S<0&&y.x===1&&(o[M]=y.x-1),v.x===0&&v.z===0&&(o[M]=S/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var yl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ge("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Qt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new F,s=[],r=[],o=[],a=new F,l=new we;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Me(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Me(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function vd(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}var Ro=class extends yl{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Qt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(vd(a,l.x,c.x,u.x,h.x),vd(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Qt().fromArray(s))}return this}};function Im(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=mf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Fm(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let f=e;f<s;f+=e){let p=n[f],d=n[f+1];p<a&&(a=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Co(r,o,e,a,l,c,0),o}function mf(n,t,e,i,s){let r;if(s===Ym(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=_d(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=_d(o/i|0,n[o],n[o+1],r);return r&&zr(r,r.next)&&(Io(r),r=r.next),r}function $s(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(zr(e,e.next)||pn(e.prev,e,e.next)===0)){if(Io(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Co(n,t,e,i,s,r,o){if(!n)return;!o&&r&&km(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Lm(n,i,s,r):Dm(n)){t.push(l.i,n.i,c.i),Io(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Nm($s(n),t),Co(n,t,e,i,s,r,2)):o===2&&Um(n,t,e,i,s,r):Co($s(n),t,e,i,s,r,1);break}}}function Dm(n){let t=n.prev,e=n,i=n.next;if(pn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=u&&d.x<=f&&d.y>=h&&d.y<=p&&uo(s,a,r,l,o,c,d.x,d.y)&&pn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Lm(n,t,e,i){let s=n.prev,r=n,o=n.next;if(pn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(u,h,f),_=Math.max(a,l,c),m=Math.max(u,h,f),g=Sh(p,d,t,e,i),y=Sh(_,m,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=g&&v&&v.z<=y;){if(M.x>=p&&M.x<=_&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&uo(a,u,l,h,c,f,M.x,M.y)&&pn(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&uo(a,u,l,h,c,f,v.x,v.y)&&pn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=p&&M.x<=_&&M.y>=d&&M.y<=m&&M!==s&&M!==o&&uo(a,u,l,h,c,f,M.x,M.y)&&pn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&uo(a,u,l,h,c,f,v.x,v.y)&&pn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Nm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!zr(i,s)&&xf(i,e,e.next,s)&&Po(i,s)&&Po(s,i)&&(t.push(i.i,e.i,s.i),Io(e),Io(e.next),e=n=s),e=e.next}while(e!==n);return $s(e)}function Um(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wm(o,a)){let l=vf(o,a);o=$s(o,o.next),l=$s(l,l.next),Co(o,t,e,i,s,r,0),Co(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Fm(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=mf(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Gm(c))}s.sort(Om);for(let r=0;r<s.length;r++)e=Bm(s[r],e);return e}function Om(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Bm(n,t){let e=zm(n,t);if(!e)return t;let i=vf(e,n);return $s(i,i.next),$s(e,e.next)}function zm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(zr(n,e))return e;do{if(zr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&gf(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);Po(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Hm(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Hm(n,t){return pn(n.prev,n,t.prev)<0&&pn(t.next,n,n.next)<0}function km(n,t,e,i){let s=n;do s.z===0&&(s.z=Sh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Vm(s)}function Vm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Sh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Gm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function gf(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function uo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&gf(n,t,e,i,s,r,o,a)}function Wm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!qm(n,t)&&(Po(n,t)&&Po(t,n)&&Xm(n,t)&&(pn(n.prev,n,t.prev)||pn(n,t.prev,t))||zr(n,t)&&pn(n.prev,n,n.next)>0&&pn(t.prev,t,t.next)>0)}function pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function zr(n,t){return n.x===t.x&&n.y===t.y}function xf(n,t,e,i){let s=Ya(pn(n,t,e)),r=Ya(pn(n,t,i)),o=Ya(pn(e,i,n)),a=Ya(pn(e,i,t));return!!(s!==r&&o!==a||s===0&&Xa(n,e,t)||r===0&&Xa(n,i,t)||o===0&&Xa(e,n,i)||a===0&&Xa(e,t,i))}function Xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ya(n){return n>0?1:n<0?-1:0}function qm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&xf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Po(n,t){return pn(n.prev,n,n.next)<0?pn(n,t,n.next)>=0&&pn(n,n.prev,t)>=0:pn(n,t,n.prev)<0||pn(n,n.next,t)<0}function Xm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function vf(n,t){let e=Eh(n.i,n.x,n.y),i=Eh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _d(n,t,e,i){let s=Eh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Io(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ym(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var wh=class{static triangulate(t,e,i=2){return Im(t,e,i)}},di=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yd(t),Md(i,t);let o=t.length;e.forEach(yd);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Md(i,e[l]);let a=wh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Md(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Wi=class n extends _l{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Do=class n extends Be{constructor(t=[new Qt(0,-.5),new Qt(.5,0),new Qt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Me(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new F,f=new Qt,p=new F,d=new F,_=new F,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(d)}for(let y=0;y<=e;y++){let M=i+y*u*s,v=Math.sin(M),S=Math.cos(M);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),f.x=y/e,f.y=b/(t.length-1),a.push(f.x,f.y);let x=l[3*b+0]*v,E=l[3*b+1],C=l[3*b+0]*S;c.push(x,E,C)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,S=v,b=v+t.length,x=v+t.length+1,E=v+1;r.push(S,b,E),r.push(x,E,b)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var js=class n extends Be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],d=[],_=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let M=0;M<c;M++){let v=M*h-r;d.push(v,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,v=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;p.push(M,v,b),p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Es=class n extends Be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,f=new F,p=[],d=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],M=g/i,v=o+M*a,S=t*Math.cos(v),b=Math.sqrt(t*t-S*S),x=0;g===0&&o===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){let C=E/e,T=s+C*r;h.x=-b*Math.cos(T),h.y=S,h.z=b*Math.sin(T),d.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-M),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<e;y++){let M=u[g][y+1],v=u[g][y],S=u[g+1][y],b=u[g+1][y+1];(g!==0||o>0)&&p.push(M,v,b),(g!==i-1||l<Math.PI)&&p.push(v,S,b)}this.setIndex(p),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Lo=class extends Be{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new F,r=new F;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start,p=h.count;for(let d=f,_=Math.min(a.count,f+p);d<_;d+=3)for(let m=0;m<3;m++){let g=a.getX(d+m),y=a.getX(d+(m+1)%3);s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,y),bd(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),bd(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ce(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function bd(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Sd(s))s.isRenderTargetTexture?(ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qn(n){let t={};for(let e=0;e<n.length;e++){let i=sr(n[e]);for(let s in i)t[s]=i[s]}return t}function Sd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function iu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var jo={clone:sr,merge:qn},Jm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oe=class extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jm,this.fragmentShader=Km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=Zm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new Qt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new F().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[i].value=new we().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ml=class extends Oe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bl=class extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Sl=class extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Za(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},El=class extends ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:_h,endingEnd:_h}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yh:r=t,a=2*e-i;break;case Mh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yh:o=t,l=2*i-e;break;case Mh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,M=(-1-p)*m+(1.5+p)*_+.5*d,v=p*m-p*_;for(let S=0;S!==a;++S)r[S]=g*o[u+S]+y*o[c+S]+M*o[l+S]+v*o[h+S];return r}},wl=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Tl=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Al=class extends ws{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(i-e)/(s-e),_=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let _=o[c+d],m=o[l+d],g=p*f+d*2,y=h[g],M=h[g+1],v=t*f+d*2,S=u[v],b=u[v+1],x=jm(i,e,y,S,s);r[d]=_f(x,_,M,b,m)}return r}};function _f(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function $m(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=_f(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=$m(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Za(t.settings)&&(i.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Al(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case cl:e=this.InterpolantFactoryMethodLinear;break;case Qa:e=this.InterpolantFactoryMethodSmooth;break;case vh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ge("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return cl;case this.InterpolantFactoryMethodSmooth:return Qa;case this.InterpolantFactoryMethodBezier:return vh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Za(this.settings)&&(Ed(this.settings.inTangents,t),Ed(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Za(this.settings)&&(wd(this.settings.inTangents,t),wd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(_e("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_e("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){_e("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){_e("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Jp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){_e("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let d=0;d!==i;++d){let _=e[h+d];if(_!==e[f+d]||_!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ed(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function wd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=cl;var Ts=class extends fi{constructor(t,e,i){super(t,e,i)}};Ts.prototype.ValueTypeName="bool";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=mo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Rl.prototype.ValueTypeName="color";var Cl=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Cl.prototype.ValueTypeName="number";var Pl=class extends ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)an.slerpFlat(r,0,o,c-a,o,c,l);return r}},No=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};No.prototype.ValueTypeName="quaternion";No.prototype.InterpolantFactoryMethodSmooth=void 0;var As=class extends fi{constructor(t,e,i){super(t,e,i)}};As.prototype.ValueTypeName="string";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=mo;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends fi{constructor(t,e,i,s){super(t,e,i,s)}};Il.prototype.ValueTypeName="vector";var el={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Td(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Td(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Td(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Dl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yf=new Dl,Hr=class{constructor(t){this.manager=t!==void 0?t:yf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hr.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=new WeakMap,Ll=class extends Hr{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=el.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=wr.get(o);h===void 0&&(h=[],wr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=Dr("img");function l(){u(),e&&e(this);let h=wr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}wr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),el.remove(`image:${t}`);let f=wr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(h)}wr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),el.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var Uo=class extends Hr{constructor(t){super(t)}load(t,e,i,s){let r=new $n,o=new Ll(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Ja=new F,Ka=new an,zi=new F,Fo=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Ka,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ja,Ka,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ms=new F,Ad=new Qt,Rd=new Qt,Kn=class extends Fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ms.x,Ms.y).multiplyScalar(-t/Ms.z)}getViewSize(t,e){return this.getViewBounds(t,Ad,Rd),e.subVectors(Rd,Ad)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rs=class extends Fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Si=class extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Cs=class extends fl{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var Tr=-90,Ar=1,kr=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kn(Tr,Ar,t,e);s.layers=this.layers,this.add(s);let r=new Kn(Tr,Ar,t,e);r.layers=this.layers,this.add(r);let o=new Kn(Tr,Ar,t,e);o.layers=this.layers,this.add(o);let a=new Kn(Tr,Ar,t,e);a.layers=this.layers,this.add(a);let l=new Kn(Tr,Ar,t,e);l.layers=this.layers,this.add(l);let c=new Kn(Tr,Ar,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Nl=class extends Kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var su="\\[\\]\\.:\\/",Qm=new RegExp("["+su+"]","g"),ru="[^"+su+"]",t0="[^"+su.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",ru),n0=/(WCOD+)?/.source.replace("WCOD",t0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ru),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ru),r0=new RegExp("^"+e0+n0+i0+s0+"$"),o0=["material","materials","bones","map"],$a=["__proto__","constructor","prototype"],Th=class{constructor(t,e,i){let s=i||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},on=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qm,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);o0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ge("PropertyBinding: No target node found for track: "+this.path+".");return}if($a.includes(i)||$a.includes(e.objectIndex)||$a.includes(s)||$a.includes(r)){_e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){_e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){_e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){_e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){_e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){_e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){_e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;_e("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){_e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){_e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Th;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Cd=new we,Qs=class{constructor(t,e,i=0,s=1/0){this.ray=new ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):_e("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Cd),this}intersectObject(t,e=!0,i=[]){return Ah(t,this,i,e),i.sort(Pd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ah(t[s],this,i,e);return i.sort(Pd),i}};function Pd(n,t){return n.distance-t.distance}function Ah(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Ah(r[o],t,e,!0)}}var Vr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Me(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Me(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uu=class uu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};uu.prototype.isMatrix2=!0;var Rh=uu;var Id=new F,ja=new F,Rr=new F,Cr=new F,xh=new F,a0=new F,l0=new F,Oo=class{constructor(t=new F,e=new F){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Id.subVectors(t,this.start),ja.subVectors(this.end,this.start);let i=ja.dot(ja);if(i===0)return 0;let r=ja.dot(Id)/i;return e&&(r=Me(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=a0,i=l0){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,u=t.end;Rr.subVectors(c,a),Cr.subVectors(u,l),xh.subVectors(a,l);let h=Rr.dot(Rr),f=Cr.dot(Cr),p=Cr.dot(xh);if(h<=s&&f<=s)return e.copy(a),i.copy(l),e.distanceToSquared(i);if(h<=s)r=0,o=p/f,o=Me(o,0,1);else{let d=Rr.dot(xh);if(f<=s)o=0,r=Me(-d/h,0,1);else{let _=Rr.dot(Cr),m=h*f-_*_;m!==0?r=Me((_*p-d*f)/m,0,1):r=0,o=(_*r+p)/f,o<0?(o=0,r=Me(-d/h,0,1)):o>1&&(o=1,r=Me((_-d)/h,0,1))}}return e.copy(a).addScaledVector(Rr,r),i.copy(l).addScaledVector(Cr,o),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Bo=class extends Li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ou(n,t,e,i){let s=c0(i);switch(e){case Xh:return n*t;case us:return n*t/s.components*s.byteLength;case kl:return n*t/s.components*s.byteLength;case Is:return n*t*2/s.components*s.byteLength;case Vl:return n*t*2/s.components*s.byteLength;case Yh:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case Gl:return n*t*4/s.components*s.byteLength;case Wo:case qo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ql:case Yl:return Math.max(n,16)*Math.max(t,8)/4;case Wl:case Xl:return Math.max(n,8)*Math.max(t,8)/2;case Zl:case Jl:case $l:case jl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kl:case Zo:case Ql:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pc:case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xc:case vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Jo:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c0(n){switch(n){case mi:case Vh:return{byteLength:1,components:1};case Xr:case Gh:case Oi:return{byteLength:2,components:1};case zl:case Hl:return{byteLength:2,components:4};case Qn:case Bl:case On:return{byteLength:4,components:1};case Wh:case qh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function u0(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let _=f[p],m=f[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){let m=f[d];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,p0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w0=`#ifdef USE_IRIDESCENCE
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
#endif`,T0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,F0=`vec3 transformedNormal = objectNormal;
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
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,k0="gl_FragColor = linearToOutputTexel( gl_FragColor );",V0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ng=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,ig=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,sg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,og=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,cg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,hg=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ug=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_g=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Hg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Kg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jg=`#ifdef USE_SKINNING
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
#endif`,Qg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t1=`#ifdef USE_SKINNING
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
#endif`,e1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s1=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,r1=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o1=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,l1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,c1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,h1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,u1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d1=`uniform sampler2D t2D;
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
}`,f1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,v1=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,_1=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,y1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S1=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,E1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,w1=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,T1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,A1=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,R1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,C1=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,P1=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,I1=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,D1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,L1=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,N1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,U1=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,F1=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,O1=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,B1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,z1=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,H1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,k1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,V1=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,G1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,W1=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,Ie={alphahash_fragment:d0,alphahash_pars_fragment:f0,alphamap_fragment:p0,alphamap_pars_fragment:m0,alphatest_fragment:g0,alphatest_pars_fragment:x0,aomap_fragment:v0,aomap_pars_fragment:_0,batching_pars_vertex:y0,batching_vertex:M0,begin_vertex:b0,beginnormal_vertex:S0,bsdfs:E0,iridescence_fragment:w0,bumpmap_pars_fragment:T0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:R0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:P0,color_fragment:I0,color_pars_fragment:D0,color_pars_vertex:L0,color_vertex:N0,common:U0,defaultnormal_vertex:F0,displacementmap_pars_vertex:O0,displacementmap_vertex:B0,emissivemap_fragment:z0,emissivemap_pars_fragment:H0,colorspace_fragment:k0,colorspace_pars_fragment:V0,envmap_fragment:G0,envmap_common_pars_fragment:W0,envmap_pars_fragment:q0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:ig,envmap_vertex:Y0,fog_vertex:Z0,fog_pars_vertex:J0,fog_fragment:K0,fog_pars_fragment:$0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:Q0,lights_lambert_fragment:tg,lights_lambert_pars_fragment:eg,lights_pars_begin:ng,lights_toon_fragment:sg,lights_toon_pars_fragment:rg,lights_phong_fragment:og,lights_phong_pars_fragment:ag,lights_physical_fragment:lg,lights_physical_pars_fragment:cg,lights_fragment_begin:hg,lights_fragment_maps:ug,lights_fragment_end:dg,lightprobes_pars_fragment:fg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:vg,map_pars_fragment:_g,map_particle_fragment:yg,map_particle_pars_fragment:Mg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:Eg,morphcolor_vertex:wg,morphnormal_vertex:Tg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Rg,normal_fragment_begin:Cg,normal_fragment_maps:Pg,normal_pars_fragment:Ig,normal_pars_vertex:Dg,normal_vertex:Lg,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Ug,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Og,iridescence_pars_fragment:Bg,opaque_fragment:zg,packing:Hg,premultiplied_alpha_fragment:kg,project_vertex:Vg,dithering_fragment:Gg,dithering_pars_fragment:Wg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Xg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:Kg,skinbase_vertex:$g,skinning_pars_vertex:jg,skinning_vertex:Qg,skinnormal_vertex:t1,specularmap_fragment:e1,specularmap_pars_fragment:n1,tonemapping_fragment:i1,tonemapping_pars_fragment:s1,transmission_fragment:r1,transmission_pars_fragment:o1,uv_pars_fragment:a1,uv_pars_vertex:l1,uv_vertex:c1,worldpos_vertex:h1,background_vert:u1,background_frag:d1,backgroundCube_vert:f1,backgroundCube_frag:p1,cube_vert:m1,cube_frag:g1,depth_vert:x1,depth_frag:v1,distance_vert:_1,distance_frag:y1,equirect_vert:M1,equirect_frag:b1,linedashed_vert:S1,linedashed_frag:E1,meshbasic_vert:w1,meshbasic_frag:T1,meshlambert_vert:A1,meshlambert_frag:R1,meshmatcap_vert:C1,meshmatcap_frag:P1,meshnormal_vert:I1,meshnormal_frag:D1,meshphong_vert:L1,meshphong_frag:N1,meshphysical_vert:U1,meshphysical_frag:F1,meshtoon_vert:O1,meshtoon_frag:B1,points_vert:z1,points_frag:H1,shadow_vert:k1,shadow_frag:V1,sprite_vert:G1,sprite_frag:W1},ea=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gi(5,5,5),r=new Oe({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:tr});r.uniforms.tEquirect.value=e;let o=new Ce(s,r),a=e.minFilter;return e.minFilter===pi&&(e.minFilter=Nn),new kr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Sc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new kr(1,10,null),this._boxMesh=new Ce(new Gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===hs||t.mapping===Ps?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(n,t,e){return new ea(n,{minFilter:pi,generateMipmaps:t,type:Oi,colorSpace:Ys,depthBuffer:e})}function Zr(n,t,e){return new Oe({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Fn,blending:tr,depthTest:!1,depthWrite:!1})}function Mf(n){return Zr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bf(n){return Zr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var q1=256,Sf=256,X1=512,pu=class{constructor(t){this._cubeMapGenerator=new Sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ko(6/r),16),q1),a=Math.min(2*o,Sf),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Ec(o,!1,!1),i.texture.minFilter=Nn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Y1());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===Ps?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ko(s),Sf),X1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Y1(){return Zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Yt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},ei={basic:{uniforms:qn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:qn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:qn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:qn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:qn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:qn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:qn([Yt.points,Yt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:qn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:qn([Yt.common,Yt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:qn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:qn([Yt.sprite,Yt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:qn([Yt.common,Yt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:qn([Yt.lights,Yt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ei.physical={uniforms:qn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Mc={r:0,b:0,g:0},Z1=new we,Gf=new Te;Gf.set(-1,0,0,0,1,0,0,0,1);function J1(n,t,e,i,s,r){let o=new ye(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,d=null;function _(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===hs||x===Ps||x===Vo||x===Go)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(S):b=t.get(b)}return b}function m(S){let b=S.background,x=p.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(S,x));let E=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==E){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new pu(n)),x.renderTarget=d.fromTexture(b,E,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function g(S){let b=!1,x=_(S);x===null?M(o,a):x&&x.isColor&&(M(x,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ce(new Gi(1,1,1),new Oe({name:"BackgroundCubeMaterial",uniforms:sr(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Gf),c.material.toneMapped=Ne.getTransfer(x.colorSpace)!==$e,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ce(new js(2,2),new Oe({name:"BackgroundMaterial",uniforms:sr(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(Mc,iu(n)),e.buffers.color.setClear(Mc.r,Mc.g,Mc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:g,addToRenderList:y,dispose:v}}function K1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,O,I,z,G){let $=!1,k=h(D,z,I,O);r!==k&&(r=k,c(r.object)),$=p(D,z,I,G),$&&d(D,z,I,G),G!==null&&t.update(G,n.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(D,O,I,z),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function h(D,O,I,z){let G=z.wireframe===!0,$=i[O.id];$===void 0&&($={},i[O.id]=$);let k=D.isInstancedMesh===!0?D.id:0,Z=$[k];Z===void 0&&(Z={},$[k]=Z);let Y=Z[I.id];Y===void 0&&(Y={},Z[I.id]=Y);let et=Y[G];return et===void 0&&(et=f(l()),Y[G]=et),et}function f(D){let O=[],I=[],z=[];for(let G=0;G<e;G++)O[G]=0,I[G]=0,z[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:I,attributeDivisors:z,object:D,attributes:{},index:null}}function p(D,O,I,z){let G=r.attributes,$=O.attributes,k=0,Z=I.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let xt=G[Y],Et=$[Y];if(Et===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(Et=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(Et=D.instanceColor)),xt===void 0||xt.attribute!==Et||Et&&xt.data!==Et.data)return!0;k++}return r.attributesNum!==k||r.index!==z}function d(D,O,I,z){let G={},$=O.attributes,k=0,Z=I.getAttributes();for(let Y in Z)if(Z[Y].location>=0){let xt=$[Y];xt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(xt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(xt=D.instanceColor));let Et={};Et.attribute=xt,xt&&xt.data&&(Et.data=xt.data),G[Y]=Et,k++}r.attributes=G,r.attributesNum=k,r.index=z}function _(){let D=r.newAttributes;for(let O=0,I=D.length;O<I;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let I=r.newAttributes,z=r.enabledAttributes,G=r.attributeDivisors;I[D]=1,z[D]===0&&(n.enableVertexAttribArray(D),z[D]=1),G[D]!==O&&(n.vertexAttribDivisor(D,O),G[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let I=0,z=O.length;I<z;I++)O[I]!==D[I]&&(n.disableVertexAttribArray(I),O[I]=0)}function M(D,O,I,z,G,$,k){k===!0?n.vertexAttribIPointer(D,O,I,G,$):n.vertexAttribPointer(D,O,I,z,G,$)}function v(D,O,I,z){_();let G=z.attributes,$=I.getAttributes(),k=O.defaultAttributeValues;for(let Z in $){let Y=$[Z];if(Y.location>=0){let et=G[Z];if(et===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(et=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(et=D.instanceColor)),et!==void 0){let xt=et.normalized,Et=et.itemSize,Zt=t.get(et);if(Zt===void 0)continue;let rt=Zt.buffer,ft=Zt.type,vt=Zt.bytesPerElement,Ft=ft===n.INT||ft===n.UNSIGNED_INT||et.gpuType===Bl;if(et.isInterleavedBufferAttribute){let wt=et.data,qt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,fe=et.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let B=0;B<Y.locationSize;B++)g(Y.location+B,wt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let B=0;B<Y.locationSize;B++)m(Y.location+B);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let B=0;B<Y.locationSize;B++)M(Y.location+B,Et/Y.locationSize,ft,xt,qt*vt,(fe+Et/Y.locationSize*B)*vt,Ft)}else{if(et.isInstancedBufferAttribute){for(let wt=0;wt<Y.locationSize;wt++)g(Y.location+wt,et.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let wt=0;wt<Y.locationSize;wt++)m(Y.location+wt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let wt=0;wt<Y.locationSize;wt++)M(Y.location+wt,Et/Y.locationSize,ft,xt,Et*vt,Et/Y.locationSize*wt*vt,Ft)}}else if(k!==void 0){let xt=k[Z];if(xt!==void 0)switch(xt.length){case 2:n.vertexAttrib2fv(Y.location,xt);break;case 3:n.vertexAttrib3fv(Y.location,xt);break;case 4:n.vertexAttrib4fv(Y.location,xt);break;default:n.vertexAttrib1fv(Y.location,xt)}}}}y()}function S(){C();for(let D in i){let O=i[D];for(let I in O){let z=O[I];for(let G in z){let $=z[G];for(let k in $)u($[k].object),delete $[k];delete z[G]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let I in O){let z=O[I];for(let G in z){let $=z[G];for(let k in $)u($[k].object),delete $[k];delete z[G]}}delete i[D.id]}function x(D){for(let O in i){let I=i[O];for(let z in I){let G=I[z];if(G[D.id]===void 0)continue;let $=G[D.id];for(let k in $)u($[k].object),delete $[k];delete G[D.id]}}}function E(D){for(let O in i){let I=i[O],z=D.isInstancedMesh===!0?D.id:0,G=I[z];if(G!==void 0){for(let $ in G){let k=G[$];for(let Z in k)u(k[Z].object),delete k[Z];delete G[$]}delete I[z],Object.keys(I).length===0&&delete i[O]}}}function C(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function $1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function j1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ti&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let E=x===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==mi&&x!==On&&!E&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ge("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:b}}function Q1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Jn,a=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!s||d===null||d.length===0||r&&!m)r?u(null):c();else{let y=r?0:i,M=y*4,v=g.clippingState||null;l.value=v,v=u(d,f,M,p);for(let S=0;S!==M;++S)v[S]=e[S];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,d){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,d!==!0||m===null){let g=p+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,v=p;M!==_;++M,v+=4)o.copy(h[M]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ef=256,tx=3,ex=20,Wf=256,qf=16,nx=3,ix=new F,sx=new ye,wc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ix}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(sx));let m=new kr(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ef,Ko(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===Ps?this._setSize(t.image.length===0?Ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ec(t,!1,!1),i=Math.log2(t)-tx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ec(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rx(),this._integrationMaterial=ox());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/qf);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-nx)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Wf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ax());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function rx(){return Zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ox(){return Zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ax(){return Zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function lx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Vo||p===Go)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new ea(d.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Vo||p===Go,_=p===hs||p===Ps;if(d||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new wc(n)),m=d?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return d&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new wc(n)),m=d?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,p){return p===Vo?f.mapping=hs:p===Go&&(f.mapping=Ps),f}function l(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function cx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Hi("WebGLRenderer: "+i+" extension not supported."),s}}}function hx(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(d){let _=d.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function h(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,M=m.count>=65535?Mo:yo,v=new M(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;g=_.version;for(let E=0,C=0;E<y;E+=3){let T=x[E+0],D=x[E+1],O=x[E+2];S[C++]=T,S[C++]=D,S[C++]=D,S[C++]=O,S[C++]=O,S[C++]=T}}else{g=m.version;for(let x=0,E=0;x<y;x+=3){let C=x+0,T=x+1,D=x+2;S[E++]=C,S[E++]=T,S[E++]=T,S[E++]=D,S[E++]=D,S[E++]=C}}v.version=g;let b=r.get(d);b&&t.remove(b),r.set(d,v)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function ux(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function dx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:_e("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fx(n,t,e){let i=new WeakMap,s=new Ye;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;p===!0&&(M=1),d===!0&&(M=2),_===!0&&(M=3);let v=a.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*h),x=new Zs(b,v,S,h);x.type=On,x.needsUpdate=!0;let E=M*4;for(let T=0;T<h;T++){let D=m[T],O=g[T],I=y[T],z=v*S*4*T;for(let G=0;G<D.count;G++){let $=G*E;p===!0&&(s.fromBufferAttribute(D,G),b[z+$+0]=s.x,b[z+$+1]=s.y,b[z+$+2]=s.z,b[z+$+3]=0),d===!0&&(s.fromBufferAttribute(O,G),b[z+$+4]=s.x,b[z+$+5]=s.y,b[z+$+6]=s.z,b[z+$+7]=0),_===!0&&(s.fromBufferAttribute(I,G),b[z+$+8]=s.x,b[z+$+9]=s.y,b[z+$+10]=s.z,b[z+$+11]=I.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new Qt(v,S)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function px(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var mx={[Lh]:"LINEAR_TONE_MAPPING",[Nh]:"REINHARD_TONE_MAPPING",[Uh]:"CINEON_TONE_MAPPING",[Fh]:"ACES_FILMIC_TONE_MAPPING",[Bh]:"AGX_TONE_MAPPING",[zh]:"NEUTRAL_TONE_MAPPING",[Oh]:"CUSTOM_TONE_MAPPING"};function gx(n,t,e,i,s,r){let o=new Un(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Be;u.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ce([0,2,0,0,2,0],2));let h=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ce(u,h),p=new Rs(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,y=null,M=[],v=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let E=0;E<M.length;E++){let C=M[E];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=o.width,E=o.height;M.length>0&&a===null&&(a=new Un(x,E,{type:Oi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(x,E,{type:Oi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(T=>T.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new ui(x,E),r===!0&&(c.format=Xi,c.type=nr)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let T=0;T<M.length;T++){let D=M[T];D.setSize&&D.setSize(x,E),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===qi&&M.length===0)return!1;if(y=x,x!==null){let E=x.width,C=x.height;(o.width!==E||o.height!==C)&&this.setSize(E,C)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=qi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),E=(x-S)/1e3;S=x;let C=o,T=a;for(let D=0;D<M.length;D++){let O=M[D];O.enabled!==!1&&(O.render(b,T,C,E),O.needsSwap!==!1&&(C=T,T=T===a?l:a))}if(d!==b.outputColorSpace||_!==b.toneMapping){d=b.outputColorSpace,_=b.toneMapping,h.defines={},Ne.getTransfer(d)===$e&&(h.defines.SRGB_TRANSFER="");let D=mx[_];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(y),b.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Xf=new $n,Yf=new ui(1,1),Zf=new Eo(1),Jf=new Zs,Kf=new dl,$f=new So,wf=[],Tf=[],Af=new Float32Array(16),Rf=new Float32Array(9),Cf=new Float32Array(4);function Jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=wf[s];if(r===void 0&&(r=new Float32Array(s),wf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function En(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ac(n,t){let e=Tf[t];e===void 0&&(e=new Int32Array(t),Tf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function xx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2fv(this.addr,t),wn(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(En(e,t))return;n.uniform3fv(this.addr,t),wn(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4fv(this.addr,t),wn(e,t)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(En(e,i))return;Cf.set(i),n.uniformMatrix2fv(this.addr,!1,Cf),wn(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(En(e,i))return;Rf.set(i),n.uniformMatrix3fv(this.addr,!1,Rf),wn(e,i)}}function Sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(En(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(En(e,i))return;Af.set(i),n.uniformMatrix4fv(this.addr,!1,Af),wn(e,i)}}function Ex(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2iv(this.addr,t),wn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3iv(this.addr,t),wn(e,t)}}function Ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4iv(this.addr,t),wn(e,t)}}function Rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Cx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(En(e,t))return;n.uniform2uiv(this.addr,t),wn(e,t)}}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(En(e,t))return;n.uniform3uiv(this.addr,t),wn(e,t)}}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(En(e,t))return;n.uniform4uiv(this.addr,t),wn(e,t)}}function Rc(n){return n.version===0&&(n.compareFunction=$h,n.needsUpdate=!0),n}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rc(Yf):r=Xf,e.setTexture2D(t||r,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kf,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rc(Zf):r=$f,e.setTextureCube(t||r,s)}function Ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jf,s)}function Fx(n){switch(n){case 5126:return xx;case 35664:return vx;case 35665:return _x;case 35666:return yx;case 35674:return Mx;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return Ex;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Ox(n,t){n.uniform1fv(this.addr,t)}function Bx(n,t){let e=Jr(t,this.size,2);n.uniform2fv(this.addr,e)}function zx(n,t){let e=Jr(t,this.size,3);n.uniform3fv(this.addr,e)}function Hx(n,t){let e=Jr(t,this.size,4);n.uniform4fv(this.addr,e)}function kx(n,t){let e=Jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){let e=Jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gx(n,t){let e=Jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wx(n,t){n.uniform1iv(this.addr,t)}function qx(n,t){n.uniform2iv(this.addr,t)}function Xx(n,t){n.uniform3iv(this.addr,t)}function Yx(n,t){n.uniform4iv(this.addr,t)}function Zx(n,t){n.uniform1uiv(this.addr,t)}function Jx(n,t){n.uniform2uiv(this.addr,t)}function Kx(n,t){n.uniform3uiv(this.addr,t)}function $x(n,t){n.uniform4uiv(this.addr,t)}function jx(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rc(Yf):o=Xf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Qx(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Kf,r[o])}function tv(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rc(Zf):o=$f;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function ev(n,t,e){let i=this.cache,s=t.length,r=Ac(e,s);En(i,r)||(n.uniform1iv(this.addr,r),wn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jf,r[o])}function nv(n){switch(n){case 5126:return Ox;case 35664:return Bx;case 35665:return zx;case 35666:return Hx;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Xx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return Jx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return ev}}var mu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Fx(e.type)}},gu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nv(e.type)}},xu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},du=/(\w+)(\])?(\[|\.)?/g;function Pf(n,t){n.seq.push(t),n.map[t.id]=t}function iv(n,t,e){let i=n.name,s=i.length;for(du.lastIndex=0;;){let r=du.exec(i),o=du.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Pf(e,c===void 0?new mu(a,n,t):new gu(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new xu(a),Pf(e,h)),e=h}}}var Yr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);iv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function If(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var sv=37297,rv=0;function ov(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Df=new Te;function av(n){Ne._getMatrix(Df,Ne.workingColorSpace,n);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case go:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return ge("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Lf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ov(n.getShaderSource(t),a)}else return r}function lv(n,t){let e=av(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cv={[Lh]:"Linear",[Nh]:"Reinhard",[Uh]:"Cineon",[Fh]:"ACESFilmic",[Bh]:"AgX",[zh]:"Neutral",[Oh]:"Custom"};function hv(n,t){let e=cv[t];return e===void 0?(ge("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bc=new F;function uv(){Ne.getLuminanceCoefficients(bc);let n=bc.x.toFixed(4),t=bc.y.toFixed(4),e=bc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function fv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function pv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ta(n){return n!==""}function Nf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Uf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function vu(n){return n.replace(mv,gv)}function gv(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return vu(e)}var xv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ff(n){return n.replace(xv,vv)}function vv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var _v={[zo]:"SHADOWMAP_TYPE_PCF",[Gr]:"SHADOWMAP_TYPE_VSM"};function yv(n){return _v[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mv={[Ps]:"ENVMAP_MODE_REFRACTION"};function bv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sv={[Dh]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};function Ev(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[n.combine]||"ENVMAP_BLENDING_NONE"}function wv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=bv(e),h=Ev(e),f=dv(e),p=fv(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ta).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(_=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?Ie.tonemapping_pars_fragment:"",e.toneMapping!==qi?hv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),uv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),o=vu(o),o=Nf(o,e),o=Uf(o,e),a=vu(a),a=Nf(a,e),a=Uf(a,e),o=Ff(o),a=Ff(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===Qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,M=g+m+a,v=If(s,s.VERTEX_SHADER,y),S=If(s,s.FRAGMENT_SHADER,M);s.attachShader(d,v),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(T){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",O=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(S)||"",z=D.trim(),G=O.trim(),$=I.trim(),k=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,S);else{let Y=Lf(s,v,"vertex"),et=Lf(s,S,"fragment");_e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+z+`
`+Y+`
`+et)}else z!==""?ge("WebGLProgram: Program Info Log:",z):(G===""||$==="")&&(Z=!1);Z&&(T.diagnostics={runnable:k,programLog:z,vertexShader:{log:G,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(v),s.deleteShader(S),x=new Yr(s,d),E=pv(s,d)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,sv)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=S,this}var Tv=0,_u=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yu(t),e.set(t,i)),i}},yu=class{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}};function Av(n){return n===Is||n===Zo||n===Jo}function Rv(n,t,e,i,s,r){let o=new Fr,a=new _u,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function d(x,E,C,T,D,O){let I=T.fog,z=D.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||G,$),Z=f[x.type],Y=i.precision;x.precision!==null&&(Y=i.getMaxPrecision(x.precision),Y!==x.precision&&ge("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let et=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,xt=et!==void 0?et.length:0,Et=0;z.morphAttributes.position!==void 0&&(Et=1),z.morphAttributes.normal!==void 0&&(Et=2),z.morphAttributes.color!==void 0&&(Et=3);let Zt,rt,ft,vt;if(Z){let zt=ei[Z];Zt=zt.vertexShader,rt=zt.fragmentShader}else{Zt=x.vertexShader,rt=x.fragmentShader;let zt=a.getVertexShaderStage(x),pe=a.getFragmentShaderStage(x);a.update(x,zt,pe),ft=zt.id,vt=pe.id}let Ft=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),qt=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,B=!!x.map,j=!!x.matcap,J=!!k,Q=J&&k.isPMREMTexture===!0,ht=!!x.aoMap,Tt=!!x.lightMap,Pt=!!x.bumpMap&&x.wireframe===!1,Mt=!!x.normalMap,Ct=!!x.displacementMap,Gt=!!x.emissiveMap,Jt=!!x.metalnessMap,de=!!x.roughnessMap,Se=x.anisotropy>0,N=x.clearcoat>0,Ot=x.diffuseRoughness>0,te=x.dispersion>0,re=x.retroreflectivity>0,_t=x.iridescence>0,be=x.sheen>0,Vt=x.transmission>0,le=Se&&!!x.anisotropyMap,P=N&&!!x.clearcoatMap,A=N&&!!x.clearcoatNormalMap,nt=N&&!!x.clearcoatRoughnessMap,yt=Ot&&!!x.diffuseRoughnessMap,gt=_t&&!!x.iridescenceMap,It=_t&&!!x.iridescenceThicknessMap,Lt=be&&!!x.sheenColorMap,ut=be&&!!x.sheenRoughnessMap,tt=!!x.specularMap,mt=!!x.specularColorMap,At=!!x.specularIntensityMap,L=Vt&&!!x.transmissionMap,X=Vt&&!!x.thicknessMap,K=!!x.gradientMap,ot=!!x.alphaMap,pt=x.alphaTest>0,dt=!!x.alphaHash,Kt=!!x.extensions,bt=qi;x.toneMapped&&(Ft===null||Ft.isXRRenderTarget===!0)&&(bt=n.toneMapping);let ie=Q?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ee={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:Zt,fragmentShader:rt,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:qt,instancingColor:qt&&D.instanceColor!==null,instancingMorph:qt&&D.morphTexture!==null,outputColorSpace:Ft===null?n.outputColorSpace:Ft.isXRRenderTarget===!0?Ft.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:B,matcap:j,envMap:J,envMapMode:J&&k.mapping,envMapPMREM:Q,envMapMaxLod:Q?ie.length-1:null,envMapSize:Q?ie[0].width:null,aoMap:ht,lightMap:Tt,bumpMap:Pt,normalMap:Mt,displacementMap:Ct,emissiveMap:Gt,normalMapObjectSpace:Mt&&x.normalMapType===nf,normalMapTangentSpace:Mt&&x.normalMapType===Zh,packedNormalMap:Mt&&x.normalMapType===Zh&&Av(x.normalMap.format),metalnessMap:Jt,roughnessMap:de,anisotropy:Se,anisotropyMap:le,clearcoat:N,clearcoatMap:P,clearcoatNormalMap:A,clearcoatRoughnessMap:nt,diffuseRoughness:Ot,diffuseRoughnessMap:yt,dispersion:te,retroreflection:re,iridescence:_t,iridescenceMap:gt,iridescenceThicknessMap:It,sheen:be,sheenColorMap:Lt,sheenRoughnessMap:ut,specularMap:tt,specularColorMap:mt,specularIntensityMap:At,transmission:Vt,transmissionMap:L,thicknessMap:X,gradientMap:K,opaque:x.transparent===!1&&x.blending===Wr&&x.alphaToCoverage===!1,alphaMap:ot,alphaTest:pt,alphaHash:dt,combine:x.combine,mapUv:B&&p(x.map.channel),aoMapUv:ht&&p(x.aoMap.channel),lightMapUv:Tt&&p(x.lightMap.channel),bumpMapUv:Pt&&p(x.bumpMap.channel),normalMapUv:Mt&&p(x.normalMap.channel),displacementMapUv:Ct&&p(x.displacementMap.channel),emissiveMapUv:Gt&&p(x.emissiveMap.channel),metalnessMapUv:Jt&&p(x.metalnessMap.channel),roughnessMapUv:de&&p(x.roughnessMap.channel),anisotropyMapUv:le&&p(x.anisotropyMap.channel),clearcoatMapUv:P&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:gt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:It&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&p(x.sheenRoughnessMap.channel),specularMapUv:tt&&p(x.specularMap.channel),specularColorMapUv:mt&&p(x.specularColorMap.channel),specularIntensityMapUv:At&&p(x.specularIntensityMap.channel),transmissionMapUv:L&&p(x.transmissionMap.channel),thicknessMapUv:X&&p(x.thicknessMap.channel),alphaMapUv:ot&&p(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Mt||Se),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(B||ot),fog:!!I,useFog:x.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&Mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Et,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:bt,decodeVideoTexture:B&&x.map.isVideoTexture===!0&&Ne.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===Fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)E.push(C),E.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(E,x),g(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function g(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let E=f[x.type],C;if(E){let T=ei[E];C=jo.clone(T.uniforms)}else C=x.uniforms;return C}function M(x,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new wv(n,E,x,s),c.push(C),u.set(E,C)),C}function v(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function Cv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Pv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Bf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function zf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,_,m,g){let y=n[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},n[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=d,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function l(f,p,d,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,p,d,_,m,g);d.transmission>0?i.push(M):d.transparent===!0?s.push(M):e.push(M)}function c(f,p,d,_,m,g){let y=a(f,p,d,_,m,g);d.transmission>0?i.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function u(f,p){e.length>1&&e.sort(f||Pv),i.length>1&&i.sort(p||Bf),s.length>1&&s.sort(p||Bf)}function h(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Iv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new zf,n.set(i,[o])):s>=r.length?(o=new zf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new ye};break;case"SpotLight":e={position:new F,direction:new F,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ye,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":e={color:new ye,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function Lv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Nv=0;function Uv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Fv(n){let t=new Dv,e=Lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new we,o=new we;function a(c){let u=0,h=0,f=0,p=0,d=0,_=0,m=0,g=0,y=0,M=0,v=0,S=0,b=0,x=0,E=0,C=0;c.sort(Uv);for(let D=0,O=c.length;D<O;D++){let I=c[D],z=I.color,G=I.intensity,$=I.distance,k=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Is?k=I.shadow.map.texture:k=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)u+=z.r*G,h+=z.g*G,f+=z.b*G;else if(I.isSunLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[d]=et,i.sunShadowMap[d]=k;let xt=Y.getViewportCount();for(let Et=0;Et<xt;Et++)i.sunShadowMatrix[_+Et]=Y.getMatrix(Et),i.sunShadowCascade[_+Et]=Y._cascadeData[Et];_+=xt,d++}i.sun[p]=Z,p++}else if(I.isDirectionalLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.directionalShadow[m]=et,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=I.shadow.matrix,S++}i.directional[m]=Z,m++}else if(I.isSpotLight){let Z=t.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(z).multiplyScalar(G),Z.distance=$,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,i.spot[y]=Z;let Y=I.shadow;if(I.map&&(i.spotLightMap[E]=I.map,E++,Y.updateMatrices(I),I.castShadow&&C++),i.spotLightMatrix[y]=Y.matrix,I.castShadow){let et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=k,x++}y++}else if(I.isRectAreaLight){let Z=t.get(I);Z.color.copy(z).multiplyScalar(G),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),i.rectArea[M]=Z,M++}else if(I.isPointLight){let Z=t.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){let Y=I.shadow,et=e.get(I);et.shadowIntensity=Y.intensity,et.shadowBias=Y.bias,et.shadowNormalBias=Y.normalBias,et.shadowRadius=Y.radius,et.shadowMapSize=Y.mapSize,et.shadowCameraNear=Y.camera.near,et.shadowCameraFar=Y.camera.far,i.pointShadow[g]=et,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=Z,g++}else if(I.isHemisphereLight){let Z=t.get(I);Z.skyColor.copy(I.color).multiplyScalar(G),Z.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[v]=Z,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.sunLength!==p||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==y||T.rectAreaLength!==M||T.hemiLength!==v||T.numSunShadows!==d||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==x||T.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=m,i.spot.length=y,i.rectArea.length=M,i.point.length=g,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,T.sunLength=p,T.directionalLength=m,T.pointLength=g,T.spotLength=y,T.rectAreaLength=M,T.hemiLength=v,T.numSunShadows=d,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=x,T.numSpotMaps=E,i.version=Nv++)}function l(c,u){let h=0,f=0,p=0,d=0,_=0,m=0,g=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),h++}else if(v.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(v.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Hf(n){let t=new Fv(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ov(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Hf(n),t.set(s,[a])):r>=o.length?(a=new Hf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hv=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],kv=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],kf=new we,Qo=new F,fu=new F;function Vv(n,t,e){let i=new Js,s=new Qt,r=new Qt,o=new Ye,a=new bl,l=new Sl,c={},u=e.maxTextureSize,h={[wi]:Fn,[Fn]:wi,[Qe]:Qe},f=new Oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Bv,fragmentShader:zv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Be;d.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ce(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let g=this.type;this.render=function(b,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Nd&&(ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let C=n.getRenderTarget(),T=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(tr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let I=g!==this.type;I&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(G=>G.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,G=b.length;z<G;z++){let $=b[z],k=$.shadow;if(k===void 0){ge("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();s.multiply(Z),r.copy(k.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Y,k.map===null||I===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gr){if($.isPointLight){ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Un(s.x,s.y,{format:Is,type:Oi,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new ui(s.x,s.y,On),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=ki,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else $.isPointLight?(k.map=new ea(s.x),k.map.depthTexture=new Eo(s.x,Qn)):(k.map=new Un(s.x,s.y),k.map.depthTexture=new ui(s.x,s.y,Qn)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=ki,this.type===zo?(k.map.depthTexture.compareFunction=Y?Kh:Jh,k.map.depthTexture.minFilter=Nn,k.map.depthTexture.magFilter=Nn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let et=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,E);let xt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let Et=0;Et<et;Et++){let Zt=k.getCamera(Et);if($.isPointLight){let rt=k.camera,ft=k.matrix,vt=$.distance||rt.far;vt!==rt.far&&(rt.far=vt,rt.updateProjectionMatrix()),Qo.setFromMatrixPosition($.matrixWorld),rt.position.copy(Qo),fu.copy(rt.position),fu.add(Hv[Et]),rt.up.copy(kv[Et]),rt.lookAt(fu),rt.updateMatrixWorld(),ft.makeTranslation(-Qo.x,-Qo.y,-Qo.z),kf.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),k._frustum.setFromProjectionMatrix(kf,rt.coordinateSystem,rt.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(k.map),n.clear());let rt=k.getViewport(Et);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),O.viewport(o)}i=k.getFrustum(Et),v(x,E,Zt,$,xt,this.type)}k.isPointLightShadow!==!0&&this.type===Gr&&y(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(C,T,D)};function y(b,x){let E=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Un(s.x,s.y,{format:Is,type:Oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,E,f,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,E,p,_,null)}function M(b,x,E,C){let T=null,D=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)T=D;else if(T=E.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=T.uuid,I=x.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let G=z[I];G===void 0&&(G=T.clone(),z[I]=G,x.addEventListener("dispose",S)),T=G}if(T.visible=x.visible,T.wireframe=x.wireframe,C===Gr?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:h[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let O=n.properties.get(T);O.light=E}return T}function v(b,x,E,C,T,D){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Gr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let z=t.update(b),G=b.material;if(Array.isArray(G)){let $=z.groups;for(let k=0,Z=$.length;k<Z;k++){let Y=$[k],et=G[Y.materialIndex];if(et&&et.visible){let xt=M(b,et,C,D);b.onBeforeShadow(n,b,x,E,z,xt,Y),n.renderBufferDirect(E,null,z,xt,b,Y),b.onAfterShadow(n,b,x,E,z,xt,Y)}}}else if(G.visible){let $=M(b,G,C,D);b.onBeforeShadow(n,b,x,E,z,$,null),n.renderBufferDirect(E,null,z,$,b,null),b.onAfterShadow(n,b,x,E,z,$,null)}}let I=b.children;for(let z=0,G=I.length;z<G;z++)v(I[z],x,E,C,T,D)}function S(b){b.target.removeEventListener("dispose",S);for(let E in c){let C=c[E],T=b.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}function Gv(n,t){function e(){let L=!1,X=new Ye,K=null,ot=new Ye(0,0,0,0);return{setMask:function(pt){K!==pt&&!L&&(n.colorMask(pt,pt,pt,pt),K=pt)},setLocked:function(pt){L=pt},setClear:function(pt,dt,Kt,bt,ie){ie===!0&&(pt*=bt,dt*=bt,Kt*=bt),X.set(pt,dt,Kt,bt),ot.equals(X)===!1&&(n.clearColor(pt,dt,Kt,bt),ot.copy(X))},reset:function(){L=!1,K=null,ot.set(-1,0,0,0)}}}function i(){let L=!1,X=!1,K=null,ot=null,pt=null;return{setReversed:function(dt){if(X!==dt){let Kt=t.get("EXT_clip_control");dt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),X=dt;let bt=pt;pt=null,this.setClear(bt)}},getReversed:function(){return X},setTest:function(dt){dt?wt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(dt){K!==dt&&!L&&(n.depthMask(dt),K=dt)},setFunc:function(dt){if(X&&(dt=ff[dt]),ot!==dt){switch(dt){case nl:n.depthFunc(n.NEVER);break;case il:n.depthFunc(n.ALWAYS);break;case sl:n.depthFunc(n.LESS);break;case Ir:n.depthFunc(n.LEQUAL);break;case rl:n.depthFunc(n.EQUAL);break;case ol:n.depthFunc(n.GEQUAL);break;case bs:n.depthFunc(n.GREATER);break;case al:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ot=dt}},setLocked:function(dt){L=dt},setClear:function(dt){pt!==dt&&(pt=dt,X&&(dt=1-dt),n.clearDepth(dt))},reset:function(){L=!1,K=null,ot=null,pt=null,X=!1}}}function s(){let L=!1,X=null,K=null,ot=null,pt=null,dt=null,Kt=null,bt=null,ie=null;return{setTest:function(ee){L||(ee?wt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(ee){X!==ee&&!L&&(n.stencilMask(ee),X=ee)},setFunc:function(ee,zt,pe){(K!==ee||ot!==zt||pt!==pe)&&(n.stencilFunc(ee,zt,pe),K=ee,ot=zt,pt=pe)},setOp:function(ee,zt,pe){(dt!==ee||Kt!==zt||bt!==pe)&&(n.stencilOp(ee,zt,pe),dt=ee,Kt=zt,bt=pe)},setLocked:function(ee){L=ee},setClear:function(ee){ie!==ee&&(n.clearStencil(ee),ie=ee)},reset:function(){L=!1,X=null,K=null,ot=null,pt=null,dt=null,Kt=null,bt=null,ie=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,M=null,v=null,S=null,b=null,x=null,E=new ye(0,0,0),C=0,T=!1,D=null,O=null,I=null,z=null,G=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(Y)[1]),k=Z>=1):Y.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),k=Z>=2);let et=null,xt={},Et=n.getParameter(n.SCISSOR_BOX),Zt=n.getParameter(n.VIEWPORT),rt=new Ye().fromArray(Et),ft=new Ye().fromArray(Zt);function vt(L,X,K,ot){let pt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(L,dt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<K;Kt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(X,0,n.RGBA,1,1,ot,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(X+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return dt}let Ft={};Ft[n.TEXTURE_2D]=vt(n.TEXTURE_2D,n.TEXTURE_2D,1),Ft[n.TEXTURE_CUBE_MAP]=vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ft[n.TEXTURE_2D_ARRAY]=vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ft[n.TEXTURE_3D]=vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(n.DEPTH_TEST),o.setFunc(Ir),Mt(!1),Ct(Ch),wt(n.CULL_FACE),Tt(tr);function wt(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function qt(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function fe(L,X){return L===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===X&&f[n.READ_FRAMEBUFFER]===X?!1:(n.bindFramebuffer(n.FRAMEBUFFER,X),f[n.DRAW_FRAMEBUFFER]=X,f[n.READ_FRAMEBUFFER]=X,!0):f[L]===X?!1:(n.bindFramebuffer(L,X),f[L]=X,!0)}function B(L){return L===n.FRAMEBUFFER&&(L=n.DRAW_FRAMEBUFFER),f[L]||null}function j(L,X){let K=d,ot=!1;if(L){K=p.get(X),K===void 0&&(K=[],p.set(X,K));let pt=L.textures;if(K.length!==pt.length||K[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Kt=pt.length;dt<Kt;dt++)K[dt]=n.COLOR_ATTACHMENT0+dt;K.length=pt.length,ot=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,ot=!0);ot&&n.drawBuffers(K)}function J(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let Q={[er]:n.FUNC_ADD,[Ud]:n.FUNC_SUBTRACT,[Fd]:n.FUNC_REVERSE_SUBTRACT};Q[Od]=n.MIN,Q[Bd]=n.MAX;let ht={[zd]:n.ZERO,[Hd]:n.ONE,[kd]:n.SRC_COLOR,[Ho]:n.SRC_ALPHA,[Yd]:n.SRC_ALPHA_SATURATE,[qd]:n.DST_COLOR,[Gd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[ko]:n.ONE_MINUS_SRC_ALPHA,[Xd]:n.ONE_MINUS_DST_COLOR,[Wd]:n.ONE_MINUS_DST_ALPHA,[Zd]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[$d]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(L,X,K,ot,pt,dt,Kt,bt,ie,ee){if(L===tr){m===!0&&(qt(n.BLEND),m=!1);return}if(m===!1&&(wt(n.BLEND),m=!0),L!==Fl){if(L!==g||ee!==T){if((y!==er||S!==er)&&(n.blendEquation(n.FUNC_ADD),y=er,S=er),ee)switch(L){case Wr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFunc(n.ONE,n.ONE);break;case Ph:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_e("WebGLState: Invalid blending: ",L);break}else switch(L){case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ph:_e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:_e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_e("WebGLState: Invalid blending: ",L);break}M=null,v=null,b=null,x=null,E.set(0,0,0),C=0,g=L,T=ee}return}pt=pt||X,dt=dt||K,Kt=Kt||ot,(X!==y||pt!==S)&&(n.blendEquationSeparate(Q[X],Q[pt]),y=X,S=pt),(K!==M||ot!==v||dt!==b||Kt!==x)&&(n.blendFuncSeparate(ht[K],ht[ot],ht[dt],ht[Kt]),M=K,v=ot,b=dt,x=Kt),(bt.equals(E)===!1||ie!==C)&&(n.blendColor(bt.r,bt.g,bt.b,ie),E.copy(bt),C=ie),g=L,T=!1}function Pt(L,X){L.side===Qe?qt(n.CULL_FACE):wt(n.CULL_FACE);let K=L.side===Fn;X&&(K=!K),Mt(K),L.blending===Wr&&L.transparent===!1?Tt(tr):Tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ot=L.stencilWrite;a.setTest(ot),ot&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Jt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(L){D!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),D=L)}function Ct(L){L!==Dd?(wt(n.CULL_FACE),L!==O&&(L===Ch?n.cullFace(n.BACK):L===Ld?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),O=L}function Gt(L){L!==I&&(k&&n.lineWidth(L),I=L)}function Jt(L,X,K){L?(wt(n.POLYGON_OFFSET_FILL),(z!==X||G!==K)&&(z=X,G=K,o.getReversed()&&(X=-X,K=-K),n.polygonOffset(X,K))):qt(n.POLYGON_OFFSET_FILL)}function de(L){L?wt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function Se(L){L===void 0&&(L=n.TEXTURE0+$-1),et!==L&&(n.activeTexture(L),et=L)}function N(L,X,K){K===void 0&&(et===null?K=n.TEXTURE0+$-1:K=et);let ot=xt[K];ot===void 0&&(ot={type:void 0,texture:void 0},xt[K]=ot),(ot.type!==L||ot.texture!==X)&&(et!==K&&(n.activeTexture(K),et=K),n.bindTexture(L,X||Ft[L]),ot.type=L,ot.texture=X)}function Ot(){let L=xt[et];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function te(){try{n.compressedTexImage2D(...arguments)}catch(L){_e("WebGLState:",L)}}function re(){try{n.compressedTexImage3D(...arguments)}catch(L){_e("WebGLState:",L)}}function _t(){try{n.texSubImage2D(...arguments)}catch(L){_e("WebGLState:",L)}}function be(){try{n.texSubImage3D(...arguments)}catch(L){_e("WebGLState:",L)}}function Vt(){try{n.compressedTexSubImage2D(...arguments)}catch(L){_e("WebGLState:",L)}}function le(){try{n.compressedTexSubImage3D(...arguments)}catch(L){_e("WebGLState:",L)}}function P(){try{n.texStorage2D(...arguments)}catch(L){_e("WebGLState:",L)}}function A(){try{n.texStorage3D(...arguments)}catch(L){_e("WebGLState:",L)}}function nt(){try{n.texImage2D(...arguments)}catch(L){_e("WebGLState:",L)}}function yt(){try{n.texImage3D(...arguments)}catch(L){_e("WebGLState:",L)}}function gt(L){return h[L]!==void 0?h[L]:n.getParameter(L)}function It(L,X){h[L]!==X&&(n.pixelStorei(L,X),h[L]=X)}function Lt(L){rt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),rt.copy(L))}function ut(L){ft.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),ft.copy(L))}function tt(L,X){let K=c.get(X);K===void 0&&(K=new WeakMap,c.set(X,K));let ot=K.get(L);ot===void 0&&(ot=n.getUniformBlockIndex(X,L.name),n.uniformBlockBinding(X,ot,ot),K.set(L,ot))}function mt(L,X,K){let pt=c.get(X).get(L);l[pt]!==K&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,K),l[pt]=K)}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},et=null,xt={},f={},l={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,M=null,v=null,S=null,b=null,x=null,E=new ye(0,0,0),C=0,T=!1,D=null,O=null,I=null,z=null,G=null,rt.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:wt,disable:qt,bindFramebuffer:fe,getBoundFramebuffer:B,drawBuffers:j,useProgram:J,setBlending:Tt,setMaterial:Pt,setFlipSided:Mt,setCullFace:Ct,setLineWidth:Gt,setPolygonOffset:Jt,setScissorTest:de,activeTexture:Se,bindTexture:N,unbindTexture:Ot,compressedTexImage2D:te,compressedTexImage3D:re,texImage2D:nt,texImage3D:yt,pixelStorei:It,getParameter:gt,updateUBOMapping:tt,uniformBlockBinding:mt,texStorage2D:P,texStorage3D:A,texSubImage2D:_t,texSubImage3D:be,compressedTexSubImage2D:Vt,compressedTexSubImage3D:le,scissor:Lt,viewport:ut,reset:At}}function Wv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(P=>d.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,A){return m?new OffscreenCanvas(P,A):Dr("canvas")}function y(P,A,nt){let yt=1,gt=le(P);if((gt.width>nt||gt.height>nt)&&(yt=nt/Math.max(gt.width,gt.height)),yt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let It=Math.floor(yt*gt.width),Lt=Math.floor(yt*gt.height);f===void 0&&(f=g(It,Lt));let ut=A?g(It,Lt):f;return ut.width=It,ut.height=Lt,ut.getContext("2d").drawImage(P,0,0,It,Lt),ge("WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+It+"x"+Lt+")."),ut}else return"data"in P&&ge("WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function M(P){return P.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,A,nt,yt,gt,It=!1){if(P!==null){if(n[P]!==void 0)return n[P];ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Lt;yt&&(Lt=t.get("EXT_texture_norm16"),Lt||ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=A;if(A===n.RED&&(nt===n.FLOAT&&(ut=n.R32F),nt===n.HALF_FLOAT&&(ut=n.R16F),nt===n.UNSIGNED_BYTE&&(ut=n.R8),nt===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.R16_EXT),nt===n.SHORT&&Lt&&(ut=Lt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(nt===n.UNSIGNED_BYTE&&(ut=n.R8UI),nt===n.UNSIGNED_SHORT&&(ut=n.R16UI),nt===n.UNSIGNED_INT&&(ut=n.R32UI),nt===n.BYTE&&(ut=n.R8I),nt===n.SHORT&&(ut=n.R16I),nt===n.INT&&(ut=n.R32I)),A===n.RG&&(nt===n.FLOAT&&(ut=n.RG32F),nt===n.HALF_FLOAT&&(ut=n.RG16F),nt===n.UNSIGNED_BYTE&&(ut=n.RG8),nt===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.RG16_EXT),nt===n.SHORT&&Lt&&(ut=Lt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(nt===n.UNSIGNED_BYTE&&(ut=n.RG8UI),nt===n.UNSIGNED_SHORT&&(ut=n.RG16UI),nt===n.UNSIGNED_INT&&(ut=n.RG32UI),nt===n.BYTE&&(ut=n.RG8I),nt===n.SHORT&&(ut=n.RG16I),nt===n.INT&&(ut=n.RG32I)),A===n.RGB_INTEGER&&(nt===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),nt===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),nt===n.UNSIGNED_INT&&(ut=n.RGB32UI),nt===n.BYTE&&(ut=n.RGB8I),nt===n.SHORT&&(ut=n.RGB16I),nt===n.INT&&(ut=n.RGB32I)),A===n.RGBA_INTEGER&&(nt===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),nt===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),nt===n.UNSIGNED_INT&&(ut=n.RGBA32UI),nt===n.BYTE&&(ut=n.RGBA8I),nt===n.SHORT&&(ut=n.RGBA16I),nt===n.INT&&(ut=n.RGBA32I)),A===n.RGB&&(nt===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.RGB16_EXT),nt===n.SHORT&&Lt&&(ut=Lt.RGB16_SNORM_EXT),nt===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),nt===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),A===n.RGBA){let tt=It?go:Ne.getTransfer(gt);nt===n.FLOAT&&(ut=n.RGBA32F),nt===n.HALF_FLOAT&&(ut=n.RGBA16F),nt===n.UNSIGNED_BYTE&&(ut=tt===$e?n.SRGB8_ALPHA8:n.RGBA8),nt===n.UNSIGNED_SHORT&&Lt&&(ut=Lt.RGBA16_EXT),nt===n.SHORT&&Lt&&(ut=Lt.RGBA16_SNORM_EXT),nt===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),nt===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function x(P,A){let nt;return P?A===null||A===Qn||A===nr?nt=n.DEPTH24_STENCIL8:A===On?nt=n.DEPTH32F_STENCIL8:A===Xr&&(nt=n.DEPTH24_STENCIL8,ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qn||A===nr?nt=n.DEPTH_COMPONENT24:A===On?nt=n.DEPTH_COMPONENT32F:A===Xr&&(nt=n.DEPTH_COMPONENT16),nt}function E(P,A){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==je&&P.minFilter!==Nn?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function C(P){let A=new WeakRef(P);i.get(P).__ref=A,d.add(A),_.register(P,A,A)}function T(P){let A=i.get(P).__ref;A!==void 0&&(d.delete(A),_.unregister(A))}function D(P){I(P.target)}function O(P){z(P.target)}function I(P){P.removeEventListener("dispose",D),T(P),$(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function z(P){P.removeEventListener("dispose",O),T(P),Z(P)}function G(){for(let P of d){let A=P.deref();A!==void 0&&(A.isRenderTarget===!0?z(A):I(A))}d.clear(),h.clear()}function $(P){let A=i.get(P);if(A.__webglInit===void 0)return;let nt=P.source,yt=p.get(nt);if(yt){let gt=yt[A.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&k(P),Object.keys(yt).length===0&&p.delete(nt)}i.remove(P)}function k(P){let A=i.get(P);n.deleteTexture(A.__webglTexture);let nt=P.source,yt=p.get(nt);delete yt[A.__cacheKey],o.memory.textures--}function Z(P){let A=i.get(P);A.__depthDisposeCallback&&A.__depthDisposeCallback();let nt=P.depthTexture;if(nt&&nt.renderTarget===P&&I(nt),P.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(A.__webglFramebuffer[gt]))for(let It=0;It<A.__webglFramebuffer[gt].length;It++)n.deleteFramebuffer(A.__webglFramebuffer[gt][It]);else n.deleteFramebuffer(A.__webglFramebuffer[gt]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[gt])}else{if(Array.isArray(A.__webglFramebuffer))for(let gt=0;gt<A.__webglFramebuffer.length;gt++)n.deleteFramebuffer(A.__webglFramebuffer[gt]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let gt=0;gt<A.__webglColorRenderbuffer.length;gt++)A.__webglColorRenderbuffer[gt]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[gt]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let yt=P.textures;for(let gt=0,It=yt.length;gt<It;gt++){let Lt=i.get(yt[gt]);Lt.__webglTexture&&(n.deleteTexture(Lt.__webglTexture),o.memory.textures--),i.remove(yt[gt])}i.remove(P)}let Y=0;function et(){Y=0}function xt(){return Y}function Et(P){Y=P}function Zt(){let P=Y;return P>=s.maxTextures&&ge("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,P}function rt(P){let A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.mipmapsAutoUpdate),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ft(P,A){let nt=i.get(P);if(P.isVideoTexture&&be(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&nt.__version!==P.version){let yt=P.image;if(yt===null)ge("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(nt,P,A);return}}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,nt.__webglTexture,n.TEXTURE0+A)}function vt(P,A){let nt=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){Tt(nt,P,A);return}else P.isExternalTexture&&(nt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,nt.__webglTexture,n.TEXTURE0+A)}function Ft(P,A){let nt=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&nt.__version!==P.version){Tt(nt,P,A);return}e.bindTexture(n.TEXTURE_3D,nt.__webglTexture,n.TEXTURE0+A)}function wt(P,A){let nt=i.get(P);if(P.version>0&&nt.__version!==P.version){Pt(nt,P,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture,n.TEXTURE0+A)}let qt={[Ss]:n.REPEAT,[_i]:n.CLAMP_TO_EDGE,[ll]:n.MIRRORED_REPEAT},fe={[je]:n.NEAREST,[Ol]:n.NEAREST_MIPMAP_NEAREST,[kh]:n.NEAREST_MIPMAP_LINEAR,[Nn]:n.LINEAR,[tf]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},B={[rf]:n.NEVER,[$h]:n.ALWAYS,[of]:n.LESS,[Jh]:n.LEQUAL,[af]:n.EQUAL,[Kh]:n.GEQUAL,[lf]:n.GREATER,[cf]:n.NOTEQUAL};function j(P,A){let nt=A.magFilter,yt=A.minFilter;if(A.type===On&&A.format!==ki&&A.format!==Xi&&t.has("OES_texture_float_linear")===!1&&((nt!==je||yt!==je&&yt!==Ol)&&Hi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),nt=je,yt=yt!==je&&yt!==Nn&&A.mipmaps.length>0?Ol:je),n.texParameteri(P,n.TEXTURE_WRAP_S,qt[A.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,qt[A.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,qt[A.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,fe[nt]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,fe[yt]),A.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===je||A.minFilter!==kh&&A.minFilter!==pi||A.type===On&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let gt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,gt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function J(P,A){let nt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",D),C(A));let yt=A.source,gt=p.get(yt);gt===void 0&&(gt={},p.set(yt,gt));let It=rt(A);if(It!==P.__cacheKey){gt[It]===void 0&&(gt[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),gt[It].usedTimes++;let Lt=gt[P.__cacheKey];Lt!==void 0&&(gt[P.__cacheKey].usedTimes--,Lt.usedTimes===0&&k(A)),P.__cacheKey=It,P.__webglTexture=gt[It].texture}return nt}function Q(P,A,nt){return Math.floor(Math.floor(P/nt)/A)}function ht(P,A,nt,yt){let It=P.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,nt,yt,A.data);else{It.sort((At,L)=>At.start-L.start);let Lt=0;for(let At=1;At<It.length;At++){let L=It[Lt],X=It[At],K=L.start+L.count,ot=Q(X.start,A.width,4),pt=Q(L.start,A.width,4);X.start<=K+1&&ot===pt&&Q(X.start+X.count-1,A.width,4)===ot?L.count=Math.max(L.count,X.start+X.count-L.start):(++Lt,It[Lt]=X)}It.length=Lt+1;let ut=e.getParameter(n.UNPACK_ROW_LENGTH),tt=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let At=0,L=It.length;At<L;At++){let X=It[At],K=Math.floor(X.start/4),ot=Math.ceil(X.count/4),pt=K%A.width,dt=Math.floor(K/A.width),Kt=ot,bt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(n.TEXTURE_2D,0,pt,dt,Kt,bt,nt,yt,A.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ut),e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function Tt(P,A,nt){let yt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(yt=n.TEXTURE_3D);let gt=J(P,A),It=A.source;e.bindTexture(yt,P.__webglTexture,n.TEXTURE0+nt);let Lt=i.get(It);if(It.version!==Lt.__version||gt===!0){if(e.activeTexture(n.TEXTURE0+nt),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let bt=Ne.getPrimaries(Ne.workingColorSpace),ie=A.colorSpace===ds?null:Ne.getPrimaries(A.colorSpace),ee=A.colorSpace===ds||bt===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let tt=y(A.image,!1,s.maxTextureSize);tt=Vt(A,tt);let mt=r.convert(A.format,A.colorSpace),At=r.convert(A.type),L=b(A.internalFormat,mt,At,A.normalized,A.colorSpace,A.isVideoTexture);j(yt,A);let X,K=A.mipmaps,ot=A.isVideoTexture!==!0,pt=Lt.__version===void 0||gt===!0,dt=It.dataReady,Kt=E(A,tt);if(A.isDepthTexture)L=x(A.format===Xi,A.type),pt&&(ot?e.texStorage2D(n.TEXTURE_2D,1,L,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,L,tt.width,tt.height,0,mt,At,null));else if(A.isDataTexture)if(K.length>0){ot&&pt&&e.texStorage2D(n.TEXTURE_2D,Kt,L,K[0].width,K[0].height);for(let bt=0,ie=K.length;bt<ie;bt++)X=K[bt],ot?dt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,X.width,X.height,mt,At,X.data):e.texImage2D(n.TEXTURE_2D,bt,L,X.width,X.height,0,mt,At,X.data);A.generateMipmaps=!1}else ot?(pt&&e.texStorage2D(n.TEXTURE_2D,Kt,L,tt.width,tt.height),dt&&ht(A,tt,mt,At)):e.texImage2D(n.TEXTURE_2D,0,L,tt.width,tt.height,0,mt,At,tt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ot&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,L,K[0].width,K[0].height,tt.depth);for(let bt=0,ie=K.length;bt<ie;bt++)if(X=K[bt],A.format!==ti)if(mt!==null)if(ot){if(dt)if(A.layerUpdates.size>0){let ee=ou(X.width,X.height,A.format,A.type);for(let zt of A.layerUpdates){let pe=X.data.subarray(zt*ee/X.data.BYTES_PER_ELEMENT,(zt+1)*ee/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,zt,X.width,X.height,1,mt,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,X.width,X.height,tt.depth,mt,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,bt,L,X.width,X.height,tt.depth,0,X.data,0,0);else ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?dt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,bt,0,0,0,X.width,X.height,tt.depth,mt,At,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,bt,L,X.width,X.height,tt.depth,0,mt,At,X.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ot&&pt&&e.texStorage2D(n.TEXTURE_2D,Kt,L,K[0].width,K[0].height);for(let bt=0,ie=K.length;bt<ie;bt++)X=K[bt],A.format!==ti?mt!==null?ot?dt&&e.compressedTexSubImage2D(n.TEXTURE_2D,bt,0,0,X.width,X.height,mt,X.data):e.compressedTexImage2D(n.TEXTURE_2D,bt,L,X.width,X.height,0,X.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?dt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,X.width,X.height,mt,At,X.data):e.texImage2D(n.TEXTURE_2D,bt,L,X.width,X.height,0,mt,At,X.data)}else if(A.isDataArrayTexture)if(ot){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,L,tt.width,tt.height,tt.depth),dt)if(A.layerUpdates.size>0){let bt=ou(tt.width,tt.height,A.format,A.type);for(let ie of A.layerUpdates){let ee=tt.data.subarray(ie*bt/tt.data.BYTES_PER_ELEMENT,(ie+1)*bt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ie,tt.width,tt.height,1,mt,At,ee)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,At,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,L,tt.width,tt.height,tt.depth,0,mt,At,tt.data);else if(A.isData3DTexture)ot?(pt&&e.texStorage3D(n.TEXTURE_3D,Kt,L,tt.width,tt.height,tt.depth),dt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,At,tt.data)):e.texImage3D(n.TEXTURE_3D,0,L,tt.width,tt.height,tt.depth,0,mt,At,tt.data);else if(A.isFramebufferTexture){if(pt)if(ot)e.texStorage2D(n.TEXTURE_2D,Kt,L,tt.width,tt.height);else{let bt=tt.width,ie=tt.height;for(let ee=0;ee<Kt;ee++)e.texImage2D(n.TEXTURE_2D,ee,L,bt,ie,0,mt,At,null),bt>>=1,ie>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let bt=n.canvas;if(bt.getAttribute("content")!=="drawable"&&bt.setAttribute("content","drawable"),tt.hasAttribute("drawable")||tt.setAttribute("drawable",""),tt.parentNode!==bt){bt.appendChild(tt),h.add(A),bt.onpaint=pe=>{let Ve=pe.changedElements;for(let he of h)Ve.includes(he.image)&&(he.needsUpdate=!0)},bt.requestPaint();return}let ie;try{ie=bt.getElementImageDefaultSize(tt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;bt.requestPaint();return}let ee=Math.ceil(ie.width),zt=Math.ceil(ie.height);if(ee===0||zt===0)return;(pt||P.__width!==ee||P.__height!==zt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ee,zt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=ee,P.__height=zt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,tt,{width:ee,height:zt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(K.length>0){if(ot&&pt){let bt=le(K[0]);e.texStorage2D(n.TEXTURE_2D,Kt,L,bt.width,bt.height)}for(let bt=0,ie=K.length;bt<ie;bt++)X=K[bt],ot?dt&&e.texSubImage2D(n.TEXTURE_2D,bt,0,0,mt,At,X):e.texImage2D(n.TEXTURE_2D,bt,L,mt,At,X);A.generateMipmaps=!1}else if(ot){if(pt){let bt=le(tt);e.texStorage2D(n.TEXTURE_2D,Kt,L,bt.width,bt.height)}dt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,At,tt)}else e.texImage2D(n.TEXTURE_2D,0,L,mt,At,tt);M(A)&&A.mipmapsAutoUpdate===!0&&v(yt),Lt.__version=It.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Pt(P,A,nt){if(A.image.length!==6)return;let yt=J(P,A),gt=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+nt);let It=i.get(gt);if(gt.version!==It.__version||yt===!0){e.activeTexture(n.TEXTURE0+nt);let Lt=Ne.getPrimaries(Ne.workingColorSpace),ut=A.colorSpace===ds?null:Ne.getPrimaries(A.colorSpace),tt=A.colorSpace===ds||Lt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let mt=A.isCompressedTexture||A.image[0].isCompressedTexture,At=A.image[0]&&A.image[0].isDataTexture,L=[];for(let zt=0;zt<6;zt++)!mt&&!At?L[zt]=y(A.image[zt],!0,s.maxCubemapSize):L[zt]=At?A.image[zt].image:A.image[zt],L[zt]=Vt(A,L[zt]);let X=L[0],K=r.convert(A.format,A.colorSpace),ot=r.convert(A.type),pt=b(A.internalFormat,K,ot,A.normalized,A.colorSpace),dt=A.isVideoTexture!==!0,Kt=It.__version===void 0||yt===!0,bt=gt.dataReady,ie=E(A,X);j(n.TEXTURE_CUBE_MAP,A);let ee;if(A.isDepthTexture){if(pt=x(A.format===Xi,A.type),Kt)if(dt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,X.width,X.height);else for(let zt=0;zt<6;zt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,pt,X.width,X.height,0,K,ot,null)}else if(mt){dt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,pt,X.width,X.height);for(let zt=0;zt<6;zt++){ee=L[zt].mipmaps;for(let pe=0;pe<ee.length;pe++){let Ve=ee[pe];A.format!==ti?K!==null?dt?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,0,0,Ve.width,Ve.height,K,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,pt,Ve.width,Ve.height,0,Ve.data):ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,0,0,Ve.width,Ve.height,K,ot,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe,pt,Ve.width,Ve.height,0,K,ot,Ve.data)}}}else{if(ee=A.mipmaps,dt&&Kt){ee.length>0&&ie++;let zt=le(L[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ie,pt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(At){dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,L[zt].width,L[zt].height,K,ot,L[zt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,pt,L[zt].width,L[zt].height,0,K,ot,L[zt].data);for(let pe=0;pe<ee.length;pe++){let he=ee[pe].image[zt].image;dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,0,0,he.width,he.height,K,ot,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,pt,he.width,he.height,0,K,ot,he.data)}}else{dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,K,ot,L[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,pt,K,ot,L[zt]);for(let pe=0;pe<ee.length;pe++){let Ve=ee[pe];dt?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,0,0,K,ot,Ve.image[zt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+zt,pe+1,pt,K,ot,Ve.image[zt])}}}M(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),It.__version=gt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Mt(P,A,nt,yt,gt,It){let Lt=r.convert(nt.format,nt.colorSpace),ut=r.convert(nt.type),tt=b(nt.internalFormat,Lt,ut,nt.normalized,nt.colorSpace),mt=i.get(A),At=i.get(nt);if(At.__renderTarget=A,!mt.__hasExternalTextures){let L=Math.max(1,A.width>>It),X=Math.max(1,A.height>>It);gt===n.TEXTURE_3D||gt===n.TEXTURE_2D_ARRAY?e.texImage3D(gt,It,tt,L,X,A.depth,0,Lt,ut,null):e.texImage2D(gt,It,tt,L,X,0,Lt,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),_t(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,gt,At.__webglTexture,0,re(A)):(gt===n.TEXTURE_2D||gt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,gt,At.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ct(P,A,nt){if(n.bindRenderbuffer(n.RENDERBUFFER,P),A.depthBuffer){let yt=A.depthTexture,gt=yt&&yt.isDepthTexture?yt.type:null,It=x(A.stencilBuffer,gt),Lt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(A),It,A.width,A.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(A),It,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,It,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Lt,n.RENDERBUFFER,P)}else{let yt=A.textures;for(let gt=0;gt<yt.length;gt++){let It=yt[gt],Lt=r.convert(It.format,It.colorSpace),ut=r.convert(It.type),tt=b(It.internalFormat,Lt,ut,It.normalized,It.colorSpace);_t(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re(A),tt,A.width,A.height):nt?n.renderbufferStorageMultisample(n.RENDERBUFFER,re(A),tt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,tt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(P,A,nt){let yt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let gt=i.get(A.depthTexture);gt.__renderTarget=A;let It=yt?A.depthTexture.image[0]:A.depthTexture.image;(!gt.__webglTexture||It.width!==A.width||It.height!==A.height)&&(It.width=A.width,It.height=A.height,A.depthTexture.needsUpdate=!0),yt?wt(A.depthTexture,0):ft(A.depthTexture,0);let Lt=gt.__webglTexture,ut=re(A),tt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+nt:n.TEXTURE_2D,mt=A.depthTexture.format===Xi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===ki)_t(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,Lt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,Lt,0);else if(A.depthTexture.format===Xi)_t(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,tt,Lt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,mt,tt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(P){let A=i.get(P),nt=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){let yt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),yt){let gt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,yt.removeEventListener("dispose",gt)};yt.addEventListener("dispose",gt),A.__depthDisposeCallback=gt}A.__boundDepthTexture=yt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer)if(nt)for(let yt=0;yt<6;yt++)Gt(A.__webglFramebuffer[yt],P,yt);else P.texture.mipmaps.length>0?Gt(A.__webglFramebuffer[0],P,0):Gt(A.__webglFramebuffer,P,0);else if(nt){A.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[yt]),A.__webglDepthbuffer[yt]===void 0)A.__webglDepthbuffer[yt]=n.createRenderbuffer(),Ct(A.__webglDepthbuffer[yt],P,!1);else{let gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,It)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Ct(A.__webglDepthbuffer,P,!1);else{let gt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function de(P,A,nt){let yt=i.get(P);A!==void 0&&Mt(yt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),nt!==void 0&&Jt(P)}function Se(P){let A=P.texture,nt=i.get(P),yt=i.get(A);P.addEventListener("dispose",O),C(P);let gt=P.textures,It=P.isWebGLCubeRenderTarget===!0,Lt=gt.length>1;if(Lt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=A.version,o.memory.textures++),It){nt.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0){nt.__webglFramebuffer[ut]=[];for(let tt=0;tt<A.mipmaps.length;tt++)nt.__webglFramebuffer[ut][tt]=n.createFramebuffer()}else nt.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(A.mipmaps.length>0){nt.__webglFramebuffer=[];for(let ut=0;ut<A.mipmaps.length;ut++)nt.__webglFramebuffer[ut]=n.createFramebuffer()}else nt.__webglFramebuffer=n.createFramebuffer();if(Lt)for(let ut=0,tt=gt.length;ut<tt;ut++){let mt=i.get(gt[ut]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&_t(P)===!1){nt.__webglMultisampledFramebuffer=n.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let ut=0;ut<gt.length;ut++){let tt=gt[ut];nt.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,nt.__webglColorRenderbuffer[ut]);let mt=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),L=b(tt.internalFormat,mt,At,tt.normalized,tt.colorSpace,P.isXRRenderTarget===!0),X=re(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,L,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,nt.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(nt.__webglDepthRenderbuffer=n.createRenderbuffer(),Ct(nt.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),j(n.TEXTURE_CUBE_MAP,A);for(let ut=0;ut<6;ut++)if(A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)Mt(nt.__webglFramebuffer[ut][tt],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,tt);else Mt(nt.__webglFramebuffer[ut],P,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);M(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let ut=0,tt=gt.length;ut<tt;ut++){let mt=gt[ut],At=i.get(mt),L=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(L,At.__webglTexture),j(L,mt),Mt(nt.__webglFramebuffer,P,mt,n.COLOR_ATTACHMENT0+ut,L,0),M(mt)&&v(L)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ut=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,yt.__webglTexture),j(ut,A),A.mipmaps.length>0)for(let tt=0;tt<A.mipmaps.length;tt++)Mt(nt.__webglFramebuffer[tt],P,A,n.COLOR_ATTACHMENT0,ut,tt);else Mt(nt.__webglFramebuffer,P,A,n.COLOR_ATTACHMENT0,ut,0);M(A)?v(ut):A.mipmaps.length>0&&n.texParameteri(ut,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Jt(P)}function N(P){let A=P.textures;for(let nt=0,yt=A.length;nt<yt;nt++){let gt=A[nt];if(M(gt)&&gt.mipmapsAutoUpdate===!0){let It=S(P),Lt=i.get(gt).__webglTexture;e.bindTexture(It,Lt),v(It),e.unbindTexture()}}}let Ot=[];function te(P){if(P.samples>0){if(_t(P)===!1){let A=P.textures,nt=P.width,yt=P.height,gt=n.COLOR_BUFFER_BIT,It=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=i.get(P),ut=A.length>1;if(ut)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[mt]);let At=i.get(A[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,At,0)}n.blitFramebuffer(0,0,nt,yt,0,0,nt,yt,gt,n.NEAREST),l===!0&&(Ot.length=0,Ot.push(n.COLOR_ATTACHMENT0+mt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Ot.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Lt.__webglColorRenderbuffer[mt]);let At=i.get(A[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Lt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,At,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let A=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function re(P){return Math.min(s.maxSamples,P.samples)}function _t(P){let A=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function be(P){let A=o.render.frame;u.get(P)!==A&&(u.set(P,A),P.update())}function Vt(P,A){let nt=P.colorSpace,yt=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||nt!==Ys&&nt!==ds&&(Ne.getTransfer(nt)===$e?(yt!==ti||gt!==mi)&&ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_e("WebGLTextures: Unsupported texture color space:",nt)),A}function le(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=et,this.getTextureUnits=xt,this.setTextureUnits=Et,this.setTexture2D=ft,this.setTexture2DArray=vt,this.setTexture3D=Ft,this.setTextureCube=wt,this.rebindTextures=de,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=_t,this.dispose=G}function qv(n,t){function e(i,s=ds){let r,o=Ne.getTransfer(s);if(i===mi)return n.UNSIGNED_BYTE;if(i===zl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Hl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Vh)return n.BYTE;if(i===Gh)return n.SHORT;if(i===Xr)return n.UNSIGNED_SHORT;if(i===Bl)return n.INT;if(i===Qn)return n.UNSIGNED_INT;if(i===On)return n.FLOAT;if(i===Oi)return n.HALF_FLOAT;if(i===Xh)return n.ALPHA;if(i===Yh)return n.RGB;if(i===ti)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Xi)return n.DEPTH_STENCIL;if(i===us)return n.RED;if(i===kl)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===Vl)return n.RG_INTEGER;if(i===Gl)return n.RGBA_INTEGER;if(i===Wo||i===qo||i===Xo||i===Yo)if(o===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wl||i===ql||i===Xl||i===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ql)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zl||i===Jl||i===Kl||i===$l||i===jl||i===Zo||i===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zl||i===Jl)return o===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kl)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$l)return r.COMPRESSED_R11_EAC;if(i===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return r.COMPRESSED_RG11_EAC;if(i===Ql)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===tc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ec)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ic)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===oc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ac)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fc)return o===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pc||i===mc||i===gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pc)return o===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xc||i===vc||i===Jo||i===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===nr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Oe({vertexShader:Xv,fragmentShader:Yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new js(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bu=class extends Li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new Mu,g={},y=e.getContextAttributes(),M=null,v=null,S=[],b=[],x=new Qt,E=null,C=null,T=new Kn;T.viewport=new Ye;let D=new Kn;D.viewport=new Ye;let O=[T,D],I=new Nl,z=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let ft=S[rt];return ft===void 0&&(ft=new Or,S[rt]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(rt){let ft=S[rt];return ft===void 0&&(ft=new Or,S[rt]=ft),ft.getGripSpace()},this.getHand=function(rt){let ft=S[rt];return ft===void 0&&(ft=new Or,S[rt]=ft),ft.getHandSpace()};function $(rt){let ft=b.indexOf(rt.inputSource);if(ft===-1)return;let vt=S[ft];vt!==void 0&&(vt.update(rt.inputSource,rt.frame,c||o),vt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let rt=0;rt<S.length;rt++){let ft=b[rt];ft!==null&&(b[rt]=null,S[rt].disconnect(ft))}z=null,G=null,m.reset();for(let rt in g)delete g[rt];if(t.setRenderTarget(M),p=null,f=null,h=null,s=null,v=null,Zt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(x.width,x.height,!1),C!==null){let rt=C.camera;rt.fov=C.fov,rt.zoom=C.zoom,rt.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ft=null,wt=null;y.depth&&(wt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=y.stencil?Xi:ki,Ft=y.stencil?nr:Qn);let qt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(qt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Un(f.textureWidth,f.textureHeight,{format:ti,type:mi,depthTexture:new ui(f.textureWidth,f.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let vt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Un(p.framebufferWidth,p.framebufferHeight,{format:ti,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(rt){for(let ft=0;ft<rt.removed.length;ft++){let vt=rt.removed[ft],Ft=b.indexOf(vt);Ft>=0&&(b[Ft]=null,S[Ft].disconnect(vt))}for(let ft=0;ft<rt.added.length;ft++){let vt=rt.added[ft],Ft=b.indexOf(vt);if(Ft===-1){for(let qt=0;qt<S.length;qt++)if(qt>=b.length){b.push(vt),Ft=qt;break}else if(b[qt]===null){b[qt]=vt,Ft=qt;break}if(Ft===-1)break}let wt=S[Ft];wt&&wt.connect(vt)}}function Y(rt,ft){ft===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(ft.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let ft=rt.near,vt=rt.far;m.texture!==null&&(m.depthNear>0&&(ft=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),I.near=D.near=T.near=ft,I.far=D.far=T.far=vt,(z!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),z=I.near,G=I.far),I.layers.mask=rt.layers.mask|6,T.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let Ft=rt.parent,wt=I.cameras;Y(I,Ft);for(let qt=0;qt<wt.length;qt++)Y(wt[qt],Ft);I.projectionMatrix.copy(T.projectionMatrix),I.projectionMatrixInverse.copy(T.projectionMatrixInverse),C===null&&rt.isPerspectiveCamera&&(C={camera:rt,fov:rt.fov,zoom:rt.zoom}),et(rt,I,Ft)};function et(rt,ft,vt){vt===null?rt.matrix.copy(ft.matrixWorld):(rt.matrix.copy(vt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(ft.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(ft.projectionMatrix),rt.projectionMatrixInverse.copy(ft.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Nr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(rt){return g[rt]};let xt=null;function Et(rt,ft){if(u=ft.getViewerPose(c||o),d=ft,u!==null){let vt=u.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Ft=!1;vt.length!==I.cameras.length&&(I.cameras.length=0,Ft=!0);for(let B=0;B<vt.length;B++){let j=vt[B],J=null;if(p!==null)J=p.getViewport(j);else{let ht=h.getViewSubImage(f,j);J=ht.viewport,B===0&&(t.setRenderTargetTextures(v,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(v))}let Q=O[B];Q===void 0&&(Q=new Kn,Q.layers.enable(B),Q.viewport=new Ye,O[B]=Q),Q.matrix.fromArray(j.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(j.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(J.x,J.y,J.width,J.height),B===0&&(I.matrix.copy(Q.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ft===!0&&I.cameras.push(Q)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let B=h.getDepthInformation(vt[0]);B&&B.isValid&&B.texture&&m.init(B,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let B=0;B<vt.length;B++){let j=vt[B].camera;if(j){let J=g[j];J||(J=new wo,g[j]=J);let Q=h.getCameraImage(j);J.sourceTexture=Q}}}}for(let vt=0;vt<S.length;vt++){let Ft=b[vt],wt=S[vt];Ft!==null&&wt!==void 0&&wt.update(Ft,ft,c||o)}xt&&xt(rt,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),d=null}let Zt=new Vf;Zt.setAnimationLoop(Et),this.setAnimationLoop=function(rt){xt=rt},this.dispose=function(){}}},Zv=new we,jf=new Te;jf.set(-1,0,0,0,1,0,0,0,1);function Jv(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,iu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,v=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Zv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kv(n,t,e,i){let s={},r={};function o(y,M){let v=M.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(d(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",m));let S=M.program;i.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=n.createBuffer(),v=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let E=v[b];if(Array.isArray(E))for(let C=0,T=E.length;C<T;C++)u(E[C],b,C,S);else u(E,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,M,v,S){if(f(y,M,v,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let C=0;C<x.length;C++){let T=x[C],D=_(T,!0);h(T,y.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function h(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function f(y,M,v,S){let b=y.value,x=M+"_"+v;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let E=S[x],C=!1;for(let T=0;T<b.length;T++)p(b[T],E,T)===!0&&(C=!0);return C}return p(b,S,x)}function p(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let S=M[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function d(y){let M=y.uniforms,v=0,S=16;for(let x=0,E=M.length;x<E;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let T=0,D=C.length;T<D;T++){let O=C[T],I=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(M[x])||Array.isArray(O.value),G=v;for(let k=0,Z=I.length;k<Z;k++){let Y=I[k],et=_(Y,z),xt=v%S,Et=xt%et.boundary,Zt=xt+Et;v+=Et,Zt!==0&&S-Zt<et.storage&&(v+=S-Zt),k===0&&(G=v),v+=et.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((v-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ge("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let M=y.target;M.removeEventListener("dispose",m),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function jv(){return Yi===null&&(Yi=new cs($v,16,16,Is,Oi),Yi.name="DFG_LUT",Yi.minFilter=Nn,Yi.magFilter=Nn,Yi.wrapS=_i,Yi.wrapT=_i,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var Tc=class{constructor(t={}){let{canvas:e=hf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=mi}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=p,m=new Set([Gl,Vl,kl]),g=new Set([mi,Qn,Xr,nr,zl,Hl]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,O=null,I=null,z=null,G=null;this._outputColorSpace=hi;let $=0,k=0,Z=null,Y=-1,et=null,xt=new Ye,Et=new Ye,Zt=null,rt=new ye(0),ft=0,vt=e.width,Ft=e.height,wt=1,qt=null,fe=null,B=new Ye(0,0,vt,Ft),j=new Ye(0,0,vt,Ft),J=!1,Q=new Js,ht=new pl,Tt=!1,Pt=!1,Mt=new we,Ct=new F,Gt=new Ye,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function Se(){return Z===null?wt:1}let N=i;function Ot(R,V){return e.getContext(R,V)}let te,re,_t,be,Vt,le,P,A,nt,yt,gt,It,Lt,ut,tt,mt,At,L,X,K,ot,pt,dt;try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",ee,!1),e.addEventListener("webglcontextcreationerror",zt,!1),N===null){let V="webgl2";if(N=Ot(V,R),N===null)throw Ot(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(R){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),_e("WebGLRenderer: "+R.message),R}function Kt(){te=new cx(N),te.init(),ot=new qv(N,te),re=new j1(N,te,t,ot),_t=new Gv(N,te),re.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),I=N.createFramebuffer(),z=N.createFramebuffer(),G=N.createFramebuffer(),be=new dx(N),Vt=new Cv,le=new Wv(N,te,_t,Vt,re,ot,be),P=new lx(T),A=new u0(N),pt=new K1(N,A),nt=new hx(N,A,be,pt),yt=new px(N,nt,A,pt,be),L=new fx(N,re,le),tt=new Q1(Vt),gt=new Rv(T,P,te,re,pt,tt),It=new Jv(T,Vt),Lt=new Iv,ut=new Ov(te),At=new J1(T,P,_t,yt,d,l),mt=new Vv(T,yt,re),dt=new Kv(N,be,re,_t),X=new $1(N,te,be),K=new ux(N,te,be),be.programs=gt.programs,T.capabilities=re,T.extensions=te,T.properties=Vt,T.renderLists=Lt,T.shadowMap=mt,T.state=_t,T.info=be}_!==mi&&(C=new gx(_,e.width,e.height,a,s,r));let bt=new bu(T,N);this.xr=bt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(R){R===void 0||R===wt||(wt=R,this.setSize(vt,Ft,!1))},this.getSize=function(R){return R.set(vt,Ft)},this.setSize=function(R,V,lt=!0){if(bt.isPresenting){ge("WebGLRenderer: Can't change size while VR device is presenting.");return}vt=R,Ft=V,e.width=Math.floor(R*wt),e.height=Math.floor(V*wt),lt===!0&&(e.style.width=R+"px",e.style.height=V+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(vt*wt,Ft*wt).floor()},this.setDrawingBufferSize=function(R,V,lt){vt=R,Ft=V,wt=lt,e.width=Math.floor(R*lt),e.height=Math.floor(V*lt),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(_===mi){_e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(xt)},this.getViewport=function(R){return R.copy(B)},this.setViewport=function(R,V,lt,st){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,V,lt,st),_t.viewport(xt.copy(B).multiplyScalar(Se()).round())},this.getScissor=function(R){return R.copy(j)},this.setScissor=function(R,V,lt,st){R.isVector4?j.set(R.x,R.y,R.z,R.w):j.set(R,V,lt,st),_t.scissor(Et.copy(j).multiplyScalar(Se()).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(R){_t.setScissorTest(J=R)},this.setOpaqueSort=function(R){qt=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,lt=!0){let st=0;if(R){let at=!1;if(Z!==null){let kt=Z.texture.format;at=m.has(kt)}if(at){let kt=Z.texture.type,ne=g.has(kt),Wt=At.getClearColor(),jt=At.getClearAlpha(),ue=Wt.r,xe=Wt.g,De=Wt.b;ne?(y[0]=ue,y[1]=xe,y[2]=De,y[3]=jt,N.clearBufferuiv(N.COLOR,0,y)):(M[0]=ue,M[1]=xe,M[2]=De,M[3]=jt,N.clearBufferiv(N.COLOR,0,M))}else st|=N.COLOR_BUFFER_BIT}V&&(st|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&N.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),O=R},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",ee,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),C!==null&&C.dispose(),At.dispose(),Lt.dispose(),ut.dispose(),le.dispose(),Vt.dispose(),P.dispose(),yt.dispose(),nt.dispose(),pt.dispose(),dt.dispose(),gt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",Ae),bt.removeEventListener("sessionend",Re),Je.stop()};function ie(R){R.preventDefault(),vo("WebGLRenderer: Context Lost."),D=!0}function ee(){vo("WebGLRenderer: Context Restored."),D=!1;let R=be.autoReset,V=mt.enabled,lt=mt.autoUpdate,st=mt.needsUpdate,at=mt.type;Kt(),be.autoReset=R,mt.enabled=V,mt.autoUpdate=lt,mt.needsUpdate=st,mt.type=at}function zt(R){_e("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pe(R){let V=R.target;V.removeEventListener("dispose",pe),Ve(V)}function Ve(R){he(R),Vt.remove(R)}function he(R){let V=Vt.get(R).programs;V!==void 0&&(V.forEach(function(lt){gt.releaseProgram(lt)}),(R.isShaderMaterial||R.isNodeMaterial)&&gt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,lt,st,at,kt){V===null&&(V=Jt);let ne=at.isMesh&&at.matrixWorld.determinantAffine()<0,Wt=aa(R,V,lt,st,at);_t.setMaterial(st,ne);let jt=lt.index,ue=1;if(st.wireframe===!0){if(jt=nt.getWireframeAttribute(lt),jt===void 0)return;ue=2}let xe=lt.drawRange,De=lt.attributes.position,ae=xe.start*ue,Ee=(xe.start+xe.count)*ue;kt!==null&&(ae=Math.max(ae,kt.start*ue),Ee=Math.min(Ee,(kt.start+kt.count)*ue)),jt!==null?(ae=Math.max(ae,0),Ee=Math.min(Ee,jt.count)):De!=null&&(ae=Math.max(ae,0),Ee=Math.min(Ee,De.count));let cn=Ee-ae;if(cn<0||cn===1/0)return;pt.setup(at,st,Wt,lt,jt);let Xe,me=X;if(jt!==null&&(Xe=A.get(jt),me=K,me.setIndex(Xe)),at.isMesh)st.wireframe===!0?(_t.setLineWidth(st.wireframeLinewidth*Se()),me.setMode(N.LINES)):me.setMode(N.TRIANGLES);else if(at.isLine){let nn=st.linewidth;nn===void 0&&(nn=1),_t.setLineWidth(nn*Se()),at.isLineSegments?me.setMode(N.LINES):at.isLineLoop?me.setMode(N.LINE_LOOP):me.setMode(N.LINE_STRIP)}else at.isPoints?me.setMode(N.POINTS):at.isSprite&&me.setMode(N.TRIANGLES);if(at.isBatchedMesh)if(te.get("WEBGL_multi_draw"))me.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let nn=at._multiDrawStarts,se=at._multiDrawCounts,Dn=at._multiDrawCount,He=jt?A.get(jt).bytesPerElement:1,Xn=Vt.get(st).currentProgram.getUniforms();for(let hn=0;hn<Dn;hn++)Xn.setValue(N,"_gl_DrawID",hn),me.render(nn[hn]/He,se[hn])}else if(at.isInstancedMesh)me.renderInstances(ae,cn,at.count);else if(lt.isInstancedBufferGeometry){let nn=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,se=Math.min(lt.instanceCount,nn);me.renderInstances(ae,cn,se)}else me.render(ae,cn)};function oe(R,V,lt,st){O!==null&&R.isNodeMaterial&&O.setObject(st,R),Tt===!0&&tt.setState(R,lt,!1),R.transparent===!0&&R.side===Qe&&R.forceSinglePass===!1?(R.side=Fn,R.needsUpdate=!0,Bs(R,V,st),R.side=wi,R.needsUpdate=!0,Bs(R,V,st),R.side=Qe):Bs(R,V,st)}this.compile=function(R,V,lt=null){lt===null&&(lt=R),O!==null&&O.renderStart(R,V,lt),b=ut.get(lt),b.init(V),E.push(b),lt.traverseVisible(function(at){at.isLight&&at.layers.test(V.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),R!==lt&&R.traverseVisible(function(at){at.isLight&&at.layers.test(V.layers)&&(b.pushLight(at),at.castShadow&&b.pushShadow(at))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Pt=this.localClippingEnabled,Tt=tt.init(this.clippingPlanes,Pt),Tt===!0&&tt.setGlobalState(this.clippingPlanes,V),O!==null&&mt.render(b.state.shadowsArray,lt,V);let st=new Set;return R.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let kt=at.material;if(kt)if(Array.isArray(kt))for(let ne=0;ne<kt.length;ne++){let Wt=kt[ne];oe(Wt,lt,V,at),st.add(Wt)}else oe(kt,lt,V,at),st.add(kt)}),b=E.pop(),O!==null&&O.renderEnd(),st},this.compileAsync=function(R,V,lt=null){let st=this.compile(R,V,lt);return new Promise(at=>{function kt(){if(st.forEach(function(ne){let jt=Vt.get(ne).currentProgram;(jt===void 0||jt.isReady())&&st.delete(ne)}),st.size===0){at(R);return}setTimeout(kt,10)}te.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let ji=null;function Ge(R){ji&&ji(R)}function Ae(){Je.stop()}function Re(){Je.start()}let Je=new Vf;Je.setAnimationLoop(Ge),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(R){ji=R,bt.setAnimationLoop(R),R===null?Je.stop():Je.start()},bt.addEventListener("sessionstart",Ae),bt.addEventListener("sessionend",Re),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){_e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(R,V);let lt=bt.enabled===!0&&bt.isPresenting===!0,st=C!==null&&(Z===null||lt)&&C.begin(T,Z);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(V),V=bt.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,V,Z),b=ut.get(R,E.length),b.init(V),b.state.textureUnits=le.getTextureUnits(),E.push(b),Mt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ht.setFromArrayCamera(V):Q.setFromProjectionMatrix(Mt,yi,V.reversedDepth),Pt=this.localClippingEnabled,Tt=tt.init(this.clippingPlanes,Pt),S=Lt.get(R,x.length),S.init(),x.push(S),this.info.render.frame++,bt.enabled===!0&&bt.isPresenting===!0){let ne=T.xr.getDepthSensingMesh();ne!==null&&Ue(ne,V,-1/0,T.sortObjects)}Ue(R,V,0,T.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(qt,fe),de=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1,de&&At.addToRenderList(S,R),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&tt.beginShadows();let at=b.state.shadowsArray;if(mt.render(at,R,V),Tt===!0&&tt.endShadows(),(st&&C.hasRenderPass())===!1){let ne=S.opaque,Wt=S.transmissive;if(b.setupLights(),V.isArrayCamera){let jt=V.cameras;if(Wt.length>0)for(let ue=0,xe=jt.length;ue<xe;ue++){let De=jt[ue];Ai(ne,Wt,R,De)}de&&At.render(R);for(let ue=0,xe=jt.length;ue<xe;ue++){let De=jt[ue];ln(S,R,De,De.viewport)}}else Wt.length>0&&Ai(ne,Wt,R,V),de&&At.render(R),ln(S,R,V)}Z!==null&&k===0&&(le.updateMultisampleRenderTarget(Z),le.updateRenderTargetMipmap(Z)),st&&C.end(T),R.isScene===!0&&R.onAfterRender(T,R,V),pt.resetDefaultState(),Y=-1,et=null,E.pop(),E.length>0?(b=E[E.length-1],le.setTextureUnits(b.state.textureUnits),Tt===!0&&tt.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,O!==null&&O.renderEnd()};function Ue(R,V,lt,st){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)lt=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let ne=V.isArrayCamera?ht:Q;if(!R.frustumCulled||R.intersectsFrustum(ne)){st&&Gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Mt);let Wt=yt.update(R),jt=R.material;jt.visible&&S.push(R,Wt,jt,lt,Gt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let ne=V.isArrayCamera?ht:Q;if(!R.frustumCulled||R.intersectsFrustum(ne)){let Wt=yt.update(R),jt=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Gt.copy(R.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Gt.copy(Wt.boundingSphere.center)),Gt.applyMatrix4(R.matrixWorld).applyMatrix4(Mt)),Array.isArray(jt)){let ue=Wt.groups;for(let xe=0,De=ue.length;xe<De;xe++){let ae=ue[xe],Ee=jt[ae.materialIndex];Ee&&Ee.visible&&S.push(R,Wt,Ee,lt,Gt.z,ae,V)}}else jt.visible&&S.push(R,Wt,jt,lt,Gt.z,null,V)}}}let kt=R.children;for(let ne=0,Wt=kt.length;ne<Wt;ne++)Ue(kt[ne],V,lt,st)}function ln(R,V,lt,st){let{opaque:at,transmissive:kt,transparent:ne}=R;b.setupLightsView(lt),Tt===!0&&tt.setGlobalState(T.clippingPlanes,lt),st&&_t.viewport(xt.copy(st)),at.length>0&&si(at,V,lt),kt.length>0&&si(kt,V,lt),ne.length>0&&si(ne,V,lt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Ai(R,V,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[st.id]===void 0){let ae=te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[st.id]=new Un(1,1,{generateMipmaps:!0,type:ae?Oi:mi,minFilter:pi,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let kt=b.state.transmissionRenderTarget[st.id],ne=st.viewport||xt;kt.setSize(ne.z*T.transmissionResolutionScale,ne.w*T.transmissionResolutionScale);let Wt=T.getRenderTarget(),jt=T.getActiveCubeFace(),ue=T.getActiveMipmapLevel();T.setRenderTarget(kt),T.getClearColor(rt),ft=T.getClearAlpha(),ft<1&&T.setClearColor(16777215,.5),T.clear(),de&&At.render(lt);let xe=T.toneMapping;T.toneMapping=qi;let De=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),b.setupLightsView(st),Tt===!0&&tt.setGlobalState(T.clippingPlanes,st),si(R,lt,st),le.updateMultisampleRenderTarget(kt),le.updateRenderTargetMipmap(kt),te.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Ee=0,cn=V.length;Ee<cn;Ee++){let Xe=V[Ee],{object:me,geometry:nn,material:se,group:Dn}=Xe;if(se.side===Qe&&me.layers.test(st.layers)){let He=se.side;se.side=Fn,se.needsUpdate=!0,io(me,lt,st,nn,se,Dn),se.side=He,se.needsUpdate=!0,ae=!0}}ae===!0&&(le.updateMultisampleRenderTarget(kt),le.updateRenderTargetMipmap(kt))}T.setRenderTarget(Wt,jt,ue),T.setClearColor(rt,ft),De!==void 0&&(st.viewport=De),T.toneMapping=xe}function si(R,V,lt){let st=V.isScene===!0?V.overrideMaterial:null;for(let at=0,kt=R.length;at<kt;at++){let ne=R[at],{object:Wt,geometry:jt,group:ue}=ne,xe=ne.material;xe.allowOverride===!0&&st!==null&&(xe=st),Wt.layers.test(lt.layers)&&io(Wt,V,lt,jt,xe,ue)}}function io(R,V,lt,st,at,kt){O!==null&&at.isNodeMaterial&&O.setObject(R,at),R.onBeforeRender(T,V,lt,st,at,kt),R.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),at.onBeforeRender(T,V,lt,st,R,kt),at.transparent===!0&&at.side===Qe&&at.forceSinglePass===!1?(at.side=Fn,at.needsUpdate=!0,T.renderBufferDirect(lt,V,st,at,R,kt),at.side=wi,at.needsUpdate=!0,T.renderBufferDirect(lt,V,st,at,R,kt),at.side=Qe):T.renderBufferDirect(lt,V,st,at,R,kt),R.onAfterRender(T,V,lt,st,at,kt)}function ra(R){let V=0;for(let lt of R)lt.texture!==null&&V++;return V}function Bs(R,V,lt){V.isScene!==!0&&(V=Jt);let st=Vt.get(R),at=b.state.lights,kt=b.state.shadowsArray,ne=at.state.version,Wt=gt.getParameters(R,at.state,kt,V,lt,b.state.lightProbeGridArray),jt=gt.getProgramCacheKey(Wt),ue=st.programs;st.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,st.fog=V.fog;let xe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;st.envMap=P.get(R.envMap||st.environment,xe),st.envMapRotation=st.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,ue===void 0&&(R.addEventListener("dispose",pe),ue=new Map,st.programs=ue,st.programVariants=new Map);let De=ue.get(jt);if(De!==void 0){if(st.currentProgram===De&&st.lightsStateVersion===ne)return gs(R,Wt),De}else Wt.uniforms=gt.getUniforms(R),O!==null&&R.isNodeMaterial&&O.build(R,lt,Wt),R.onBeforeCompile(Wt,T),De=gt.acquireProgram(Wt,jt),ue.set(jt,De),st.uniforms=Wt.uniforms;let ae=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ae.clippingPlanes=tt.uniform),gs(R,Wt),st.needsLights=ca(R),st.lightsStateVersion=ne,st.needsLights&&(ae.ambientLightColor.value=at.state.ambient,ae.sunLights.value=at.state.sun,ae.sunLightShadows.value=at.state.sunShadow,ae.directionalLights.value=at.state.directional,ae.directionalLightShadows.value=at.state.directionalShadow,ae.spotLights.value=at.state.spot,ae.spotLightShadows.value=at.state.spotShadow,ae.rectAreaLights.value=at.state.rectArea,ae.ltc_1.value=at.state.rectAreaLTC1,ae.ltc_2.value=at.state.rectAreaLTC2,ae.pointLights.value=at.state.point,ae.pointLightShadows.value=at.state.pointShadow,ae.hemisphereLights.value=at.state.hemi,ae.sunShadowMatrix.value=at.state.sunShadowMatrix,ae.sunShadowCascade.value=at.state.sunShadowCascade,ae.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ae.spotLightMatrix.value=at.state.spotLightMatrix,ae.spotLightMap.value=at.state.spotLightMap,ae.pointShadowMatrix.value=at.state.pointShadowMatrix),st.numLightProbeGrids=ra(b.state.lightProbeGridArray),st.currentProgram=De,st.uniformsList=null,De}function oa(R,V,lt,st,at){let kt=Vt.get(R),ne=kt.currentProgram.id+","+st+","+at,Wt=kt.programVariants.get(ne);return Wt===void 0?(Wt=Bs(R,V,lt),kt.programVariants.set(ne,Wt)):(kt.currentProgram=Wt,kt.uniformsList=null,kt.outputColorSpace=st,kt.toneMapping=at),Wt}function tn(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Yr.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function gs(R,V){let lt=Vt.get(R);lt.outputColorSpace=V.outputColorSpace,lt.batching=V.batching,lt.batchingColor=V.batchingColor,lt.instancing=V.instancing,lt.instancingColor=V.instancingColor,lt.instancingMorph=V.instancingMorph,lt.skinning=V.skinning,lt.morphTargets=V.morphTargets,lt.morphNormals=V.morphNormals,lt.morphColors=V.morphColors,lt.morphTargetsCount=V.morphTargetsCount,lt.numClippingPlanes=V.numClippingPlanes,lt.numIntersection=V.numClipIntersection,lt.vertexAlphas=V.vertexAlphas,lt.vertexTangents=V.vertexTangents,lt.toneMapping=V.toneMapping}function aa(R,V,lt,st,at){V.isScene!==!0&&(V=Jt),le.resetTextureUnits();let kt=V.fog,ne=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?V.environment:null,Wt=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Ne.workingColorSpace,jt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,ue=P.get(st.envMap||ne,jt),xe=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,De=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ae=!!lt.morphAttributes.position,Ee=!!lt.morphAttributes.normal,cn=!!lt.morphAttributes.color,Xe=qi;st.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Xe=T.toneMapping);let me=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,nn=me!==void 0?me.length:0,se=Vt.get(st),Dn=b.state.lights;if(Tt===!0&&(Pt===!0||R!==et)){let en=R===et&&st.id===Y;tt.setState(st,R,en)}let He=!1,Xn=!1;st.version===se.__version?se.needsLights&&se.lightsStateVersion!==Dn.state.version||at.isBatchedMesh&&se.batching===!1||!at.isBatchedMesh&&se.batching===!0||at.isBatchedMesh&&se.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&se.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&se.instancing===!1||!at.isInstancedMesh&&se.instancing===!0||at.isSkinnedMesh&&se.skinning===!1||!at.isSkinnedMesh&&se.skinning===!0||at.isInstancedMesh&&se.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&se.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&se.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&se.instancingMorph===!1&&at.morphTexture!==null||se.envMap!==ue||st.fog===!0&&se.fog!==kt||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==tt.numPlanes||se.numIntersection!==tt.numIntersection)||se.vertexAlphas!==xe||se.vertexTangents!==De||se.morphTargets!==ae||se.morphNormals!==Ee||se.morphColors!==cn||se.morphTargetsCount!==nn||se.numLightProbeGrids!==ra(b.state.lightProbeGridArray)?He=!0:(se.outputColorSpace!==Wt||se.toneMapping!==Xe)&&(Xn=!0):(He=!0,se.__version=st.version);let hn=se.currentProgram;(He===!0||Xn===!0)&&(hn=Xn===!0?oa(st,V,at,Wt,Xe):Bs(st,V,at),O&&st.isNodeMaterial&&O.onUpdateProgram(st,hn,se));let xi=!1,Le=!1,Ln=!1,Fe=hn.getUniforms(),vn=se.uniforms;if(_t.useProgram(hn.program)&&(xi=!0,Le=!0,Ln=!0),st.id!==Y&&(Y=st.id,Le=!0),xi||et!==R){_t.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Fe.setValue(N,"projectionMatrix",R.projectionMatrix),Fe.setValue(N,"viewMatrix",R.matrixWorldInverse);let gn=Fe.map.cameraPosition;gn!==void 0&&gn.setValue(N,Ct.setFromMatrixPosition(R.matrixWorld)),re.logarithmicDepthBuffer&&Fe.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Fe.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),et!==R&&(et=R,Le=!0,Ln=!0)}if(se.needsLights&&(Dn.state.sunShadowMap.length>0&&Fe.setValue(N,"sunShadowMap",Dn.state.sunShadowMap,le),Dn.state.directionalShadowMap.length>0&&Fe.setValue(N,"directionalShadowMap",Dn.state.directionalShadowMap,le),Dn.state.spotShadowMap.length>0&&Fe.setValue(N,"spotShadowMap",Dn.state.spotShadowMap,le),Dn.state.pointShadowMap.length>0&&Fe.setValue(N,"pointShadowMap",Dn.state.pointShadowMap,le)),at.isSkinnedMesh){Fe.setOptional(N,at,"bindMatrix"),Fe.setOptional(N,at,"bindMatrixInverse");let en=at.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Fe.setValue(N,"boneTexture",en.boneTexture,le))}at.isBatchedMesh&&(Fe.setOptional(N,at,"batchingTexture"),Fe.setValue(N,"batchingTexture",at._matricesTexture,le),Fe.setOptional(N,at,"batchingIdTexture"),Fe.setValue(N,"batchingIdTexture",at._indirectTexture,le),Fe.setOptional(N,at,"batchingColorTexture"),at._colorsTexture!==null&&Fe.setValue(N,"batchingColorTexture",at._colorsTexture,le));let ke=lt.morphAttributes;if((ke.position!==void 0||ke.normal!==void 0||ke.color!==void 0)&&L.update(at,lt,hn),(Le||se.receiveShadow!==at.receiveShadow)&&(se.receiveShadow=at.receiveShadow,Fe.setValue(N,"receiveShadow",at.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&V.environment!==null&&(vn.envMapIntensity.value=V.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=jv()),Le){if(Fe.setValue(N,"toneMappingExposure",T.toneMappingExposure),se.needsLights&&la(vn,Ln),kt&&st.fog===!0&&It.refreshFogUniforms(vn,kt),It.refreshMaterialUniforms(vn,st,wt,Ft,b.state.transmissionRenderTarget[R.id]),se.needsLights&&se.numLightProbeGrids>0){let en=v,gn=0;for(let Yn of b.state.lightProbeGridArray)Yn.texture!==null&&(en.textures[gn]=Yn.texture,en.min[gn]=Yn.boundingBox.min,en.max[gn]=Yn.boundingBox.max,en.resolution[gn]=Yn.resolution,en.intensity[gn]=Yn.intensity,gn++);for(let Yn in en)en[Yn].length=gn;vn.probesSH.value=en.textures,vn.probesMin.value=en.min,vn.probesMax.value=en.max,vn.probesResolution.value=en.resolution,vn.probesIntensity.value=en.intensity}Yr.upload(N,tn(se),vn,le)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Yr.upload(N,tn(se),vn,le),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Fe.setValue(N,"center",at.center),Fe.setValue(N,"modelViewMatrix",at.modelViewMatrix),Fe.setValue(N,"normalMatrix",at.normalMatrix),Fe.setValue(N,"modelMatrix",at.matrixWorld),st.uniformsGroups!==void 0){let en=st.uniformsGroups;for(let gn=0,Yn=en.length;gn<Yn;gn++){let ua=en[gn];dt.update(ua,hn),dt.bind(ua,hn)}}return hn}function la(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function ca(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(R,V,lt){let st=Vt.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Vt.get(R.texture).__webglTexture=V,Vt.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let lt=Vt.get(R);lt.__webglFramebuffer=V,lt.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,lt=0){Z=R,$=V,k=lt;let st=null,at=!1,kt=!1;if(R){let Wt=Vt.get(R);if(Wt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(N.FRAMEBUFFER,Wt.__webglFramebuffer),xt.copy(R.viewport),Et.copy(R.scissor),Zt=R.scissorTest,_t.viewport(xt),_t.scissor(Et),_t.setScissorTest(Zt),Y=-1;return}else if(Wt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Wt.__hasExternalTextures)le.rebindTextures(R,Vt.get(R.texture).__webglTexture,Vt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let xe=R.depthTexture;if(Wt.__boundDepthTexture!==xe){if(xe!==null&&Vt.has(xe)&&(R.width!==xe.image.width||R.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}let jt=R.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(kt=!0);let ue=Vt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[V])?st=ue[V][lt]:st=ue[V],at=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?st=Vt.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?st=ue[lt]:st=ue,xt.copy(R.viewport),Et.copy(R.scissor),Zt=R.scissorTest}else xt.copy(B).multiplyScalar(wt).round(),Et.copy(j).multiplyScalar(wt).round(),Zt=J;if(lt!==0&&(st=I),_t.bindFramebuffer(N.FRAMEBUFFER,st)&&_t.drawBuffers(R,st),_t.viewport(xt),_t.scissor(Et),_t.setScissorTest(Zt),at){let Wt=Vt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Wt.__webglTexture,lt)}else if(kt){let Wt=V;for(let jt=0;jt<R.textures.length;jt++){let ue=Vt.get(R.textures[jt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+jt,ue.__webglTexture,lt,Wt)}}else if(R!==null&&lt!==0){let Wt=Vt.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Wt.__webglTexture,lt)}Y=-1};function ha(R){let V=Vt.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=re.textureFormatReadable(R.format),V.__typeReadable=re.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,lt,st,at,kt,ne,Wt=0){if(!(R&&R.isWebGLRenderTarget)){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ne!==void 0&&(jt=jt[ne]),Array.isArray(jt)&&(jt=jt[0]),jt){let ue=_t.getBoundFramebuffer(N.READ_FRAMEBUFFER);_t.bindFramebuffer(N.READ_FRAMEBUFFER,jt);try{let xe=R.textures[Wt],De=xe.format,ae=xe.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Wt);let Ee=ha(xe);if(Ee.__formatReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){_e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-st&&lt>=0&&lt<=R.height-at&&N.readPixels(V,lt,st,at,ot.convert(De),ot.convert(ae),kt)}finally{_t.bindFramebuffer(N.READ_FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(R,V,lt,st,at,kt,ne,Wt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=Vt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ne!==void 0&&(jt=jt[ne]),Array.isArray(jt)&&(jt=jt[0]),jt)if(V>=0&&V<=R.width-st&&lt>=0&&lt<=R.height-at){let ue=_t.getBoundFramebuffer(N.READ_FRAMEBUFFER);_t.bindFramebuffer(N.READ_FRAMEBUFFER,jt);let xe=R.textures[Wt],De=xe.format,ae=xe.type;R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Wt);let Ee=ha(xe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let cn=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,cn),N.bufferData(N.PIXEL_PACK_BUFFER,kt.byteLength,N.STREAM_READ),N.readPixels(V,lt,st,at,ot.convert(De),ot.convert(ae),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(N.READ_FRAMEBUFFER,ue);let Xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await df(N,Xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,cn),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,kt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(cn),N.deleteSync(Xe),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,lt=0){let st=Math.pow(2,-lt),at=Math.floor(R.image.width*st),kt=Math.floor(R.image.height*st),ne=V!==null?V.x:0,Wt=V!==null?V.y:0;le.setTexture2D(R,0),_t.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,lt,0,0,ne,Wt,at,kt),_t.unbindTexture()},this.copyTextureToTexture=function(R,V,lt=null,st=null,at=0,kt=0){let ne,Wt,jt,ue,xe,De,ae,Ee,cn,Xe=R.isCompressedTexture?R.mipmaps[kt]:R.image;if(lt!==null)ne=lt.max.x-lt.min.x,Wt=lt.max.y-lt.min.y,jt=lt.isBox3?lt.max.z-lt.min.z:1,ue=lt.min.x,xe=lt.min.y,De=lt.isBox3?lt.min.z:0;else{let Fe=Math.pow(2,-at);ne=Math.floor(R.width*Fe),Wt=Math.floor(R.height*Fe),R.isDataArrayTexture?jt=Xe.depth:R.isData3DTexture?jt=Math.floor(Xe.depth*Fe):jt=1,ue=0,xe=0,De=0}st!==null?(ae=st.x,Ee=st.y,cn=st.z):(ae=0,Ee=0,cn=0);let me=ot.convert(V.format),nn=ot.convert(V.type),se;V.isData3DTexture?(le.setTexture3D(V,0),se=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(le.setTexture2DArray(V,0),se=N.TEXTURE_2D_ARRAY):(le.setTexture2D(V,0),se=N.TEXTURE_2D),_t.activeTexture(N.TEXTURE0),_t.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),_t.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_t.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let Dn=_t.getParameter(N.UNPACK_ROW_LENGTH),He=_t.getParameter(N.UNPACK_IMAGE_HEIGHT),Xn=_t.getParameter(N.UNPACK_SKIP_PIXELS),hn=_t.getParameter(N.UNPACK_SKIP_ROWS),xi=_t.getParameter(N.UNPACK_SKIP_IMAGES);_t.pixelStorei(N.UNPACK_ROW_LENGTH,Xe.width),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Xe.height),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,ue),_t.pixelStorei(N.UNPACK_SKIP_ROWS,xe),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,De);let Le=R.isDataArrayTexture||R.isData3DTexture,Ln=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Fe=Vt.get(R),vn=Vt.get(V),ke=Vt.get(Fe.__renderTarget),en=Vt.get(vn.__renderTarget);_t.bindFramebuffer(N.READ_FRAMEBUFFER,ke.__webglFramebuffer),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let gn=0;gn<jt;gn++)Le&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.get(R).__webglTexture,at,De+gn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.get(V).__webglTexture,kt,cn+gn)),N.blitFramebuffer(ue,xe,ue+ne,xe+Wt,ae,Ee,ae+ne,Ee+Wt,N.DEPTH_BUFFER_BIT,N.NEAREST);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(at!==0||R.isRenderTargetTexture||Vt.has(R)){let Fe=Vt.get(R),vn=Vt.get(V);_t.bindFramebuffer(N.READ_FRAMEBUFFER,z),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,G);for(let ke=0;ke<jt;ke++)Le?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Fe.__webglTexture,at,De+ke):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,at),Ln?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vn.__webglTexture,kt,cn+ke):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vn.__webglTexture,kt),at!==0?N.blitFramebuffer(ue,xe,ue+ne,xe+Wt,ae,Ee,ae+ne,Ee+Wt,N.COLOR_BUFFER_BIT,N.NEAREST):Ln?N.copyTexSubImage3D(se,kt,ae,Ee,cn+ke,ue,xe,ne,Wt):N.copyTexSubImage2D(se,kt,ae,Ee,ue,xe,ne,Wt);_t.bindFramebuffer(N.READ_FRAMEBUFFER,null),_t.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ln?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(se,kt,ae,Ee,cn,ne,Wt,jt,me,nn,Xe.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(se,kt,ae,Ee,cn,Xe.width,Xe.height,jt,me,Xe.data):N.texSubImage3D(se,kt,ae,Ee,cn,ne,Wt,jt,me,nn,Xe):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,kt,ae,Ee,ne,Wt,me,nn,Xe.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,kt,ae,Ee,Xe.width,Xe.height,me,Xe.data):N.texSubImage2D(N.TEXTURE_2D,kt,ae,Ee,ne,Wt,me,nn,Xe);_t.pixelStorei(N.UNPACK_ROW_LENGTH,Dn),_t.pixelStorei(N.UNPACK_IMAGE_HEIGHT,He),_t.pixelStorei(N.UNPACK_SKIP_PIXELS,Xn),_t.pixelStorei(N.UNPACK_SKIP_ROWS,hn),_t.pixelStorei(N.UNPACK_SKIP_IMAGES,xi),kt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&N.generateMipmap(se),_t.unbindTexture()},this.initRenderTarget=function(R){Vt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),_t.unbindTexture()},this.resetState=function(){$=0,k=0,Z=null,_t.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Qf={type:"change"},Eu={type:"start"},ep={type:"end"},Cc=new ls,tp=new Jn,Qv=Math.cos(70*$o.DEG2RAD),Tn=new F,ai=2*Math.PI,Ze={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Su=1e-6,Pc=class extends Bo{constructor(t,e=null){super(t,e),this.state=Ze.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:Fi.ROTATE,TWO:Fi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new an,this._lastTargetPosition=new F,this._quat=new an().setFromUnitVectors(t.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vr,this._sphericalDelta=new Vr,this._scale=1,this._panOffset=new F,this._rotateStart=new Qt,this._rotateEnd=new Qt,this._rotateDelta=new Qt,this._panStart=new Qt,this._panEnd=new Qt,this._panDelta=new Qt,this._dollyStart=new Qt,this._dollyEnd=new Qt,this._dollyDelta=new Qt,this._dollyDirection=new F,this._mouse=new Qt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=e_.bind(this),this._onPointerDown=t_.bind(this),this._onPointerUp=n_.bind(this),this._onContextMenu=c_.bind(this),this._onMouseWheel=r_.bind(this),this._onKeyDown=o_.bind(this),this._onTouchStart=a_.bind(this),this._onTouchMove=l_.bind(this),this._onMouseDown=i_.bind(this),this._onMouseMove=s_.bind(this),this._interceptControlDown=h_.bind(this),this._interceptControlUp=u_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ze.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Qf),this.update(),this.state=Ze.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Tn.copy(e).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===Ze.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ai:i>Math.PI&&(i-=ai),s<-Math.PI?s+=ai:s>Math.PI&&(s-=ai),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Tn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new F(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Cc.origin.copy(this.object.position),Cc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Cc.direction))<Qv?this.object.lookAt(this.target):(tp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Cc.intersectPlane(tp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Su||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Su||this._lastTargetPosition.distanceToSquared(this.target)>Su?(this.dispatchEvent(Qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ai/60*this.autoRotateSpeed*t:ai/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Tn.setFromMatrixColumn(e,0),Tn.multiplyScalar(-t),this._panOffset.add(Tn)}_panUp(t,e){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(e,1):(Tn.setFromMatrixColumn(e,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(t),this._panOffset.add(Tn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Tn.copy(s).sub(this.target);let r=Tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ai*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ai*this._rotateDelta.x/e.clientHeight),this._rotateUp(ai*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Qt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function t_(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function e_(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function n_(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(ep),this.state=Ze.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function i_(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ze.DOLLY;break;case Ei.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ze.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ze.ROTATE}break;case Ei.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ze.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ze.PAN}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(Eu)}function s_(n){switch(this.state){case Ze.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ze.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ze.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function r_(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ze.NONE||(n.preventDefault(),this.dispatchEvent(Eu),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(ep))}function o_(n){this.enabled!==!1&&this._handleKeyDown(n)}function a_(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Fi.ROTATE:if(this.enableRotate===!1){this.state=Ze.NONE;break}this._handleTouchStartRotate(n),this.state=Ze.TOUCH_ROTATE;break;case Fi.PAN:if(this.enablePan===!1){this.state=Ze.NONE;break}this._handleTouchStartPan(n),this.state=Ze.TOUCH_PAN;break;default:this.state=Ze.NONE}break;case 2:switch(this.touches.TWO){case Fi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ze.TOUCH_DOLLY_PAN;break;case Fi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ze.TOUCH_DOLLY_ROTATE;break;default:this.state=Ze.NONE}break;default:this.state=Ze.NONE}this.state!==Ze.NONE&&this.dispatchEvent(Eu)}function l_(n){switch(this._trackPointer(n),this.state){case Ze.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ze.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ze.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ze.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ze.NONE}}function c_(n){this.enabled!==!1&&n.preventDefault()}function h_(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function u_(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var wu=new Jn,Ic=new Qs,Kr=new Qt,Tu=new F,Dc=class extends Pc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:Ei.PAN,MIDDLE:Ei.DOLLY,RIGHT:Ei.ROTATE},this.touches={ONE:Fi.PAN,TWO:Fi.DOLLY_ROTATE},this._panWorldStart=new F}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;wu.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();Kr.x=(t.clientX-i.left)/i.width*2-1,Kr.y=-((t.clientY-i.top)/i.height)*2+1,Ic.setFromCamera(Kr,this.object),Ic.ray.intersectPlane(wu,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();Kr.x=(t.clientX-i.left)/i.width*2-1,Kr.y=-((t.clientY-i.top)/i.height)*2+1,Ic.setFromCamera(Kr,this.object),Ic.ray.intersectPlane(wu,Tu)&&(Tu.sub(this._panWorldStart),this._panOffset.copy(Tu).negate(),this.update())}};var np=new jn,Lc=new F,$r=class extends Si{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ce(t,3)),this.setAttribute("uv",new ce(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new Cs(e,6,1);this.setAttribute("instanceStart",new Ni(s,3,0)),this.setAttribute("instanceEnd",new Ni(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new Cs(e,6,1);this.setAttribute("instanceColorStart",new Ni(s,3,0)),this.setAttribute("instanceColorEnd",new Ni(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Lo(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),np.setFromBufferAttribute(e),this.boundingBox.union(np))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Lc.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Lc)),Lc.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Lc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Yt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Qt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};ei.line={uniforms:jo.merge([Yt.common,Yt.fog,Yt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var Ls=class extends Oe{constructor(t){super({type:"LineMaterial",uniforms:jo.clone(ei.line.uniforms),vertexShader:ei.line.vertexShader,fragmentShader:ei.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Au=new Ye,ip=new F,sp=new F,Bn=new Ye,zn=new Ye,Zi=new Ye,Ru=new F,Cu=new we,Hn=new Oo,rp=new F,Nc=new jn,Uc=new Wn,Ji=new Ye,Ki,or;function op(n,t,e){return Ji.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Ji.multiplyScalar(1/Ji.w),Ji.x=or/e.width,Ji.y=or/e.height,Ji.applyMatrix4(n.projectionMatrixInverse),Ji.multiplyScalar(1/Ji.w),Math.abs(Math.max(Ji.x,Ji.y))}function d_(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){Hn.start.fromBufferAttribute(s,a),Hn.end.fromBufferAttribute(r,a),Hn.applyMatrix4(e);let c=new F,u=new F;Ki.distanceSqToSegment(Hn.start,Hn.end,u,c),u.distanceTo(c)<or*.5&&t.push({point:u,pointOnLine:c,distance:Ki.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function f_(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),h=-t.near;Ki.at(1,Zi),Zi.w=1,Zi.applyMatrix4(t.matrixWorldInverse),Zi.applyMatrix4(i),Zi.multiplyScalar(1/Zi.w),Zi.x*=r.x/2,Zi.y*=r.y/2,Zi.z=0,Ru.copy(Zi),Cu.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,p=u;f<p;f++){if(Bn.fromBufferAttribute(l,f),zn.fromBufferAttribute(c,f),Bn.w=1,zn.w=1,Bn.applyMatrix4(Cu),zn.applyMatrix4(Cu),Bn.z>h&&zn.z>h)continue;if(Bn.z>h){let M=Bn.z-zn.z,v=(Bn.z-h)/M;Bn.lerp(zn,v)}else if(zn.z>h){let M=zn.z-Bn.z,v=(zn.z-h)/M;zn.lerp(Bn,v)}Bn.applyMatrix4(i),zn.applyMatrix4(i),Bn.multiplyScalar(1/Bn.w),zn.multiplyScalar(1/zn.w),Bn.x*=r.x/2,Bn.y*=r.y/2,zn.x*=r.x/2,zn.y*=r.y/2,Hn.start.copy(Bn),Hn.start.z=0,Hn.end.copy(zn),Hn.end.z=0;let _=Hn.closestPointToPointParameter(Ru,!0);Hn.at(_,rp);let m=$o.lerp(Bn.z,zn.z,_),g=m>=-1&&m<=1,y=Ru.distanceTo(rp)<or*.5;if(g&&y){Hn.start.fromBufferAttribute(l,f),Hn.end.fromBufferAttribute(c,f),Hn.start.applyMatrix4(o),Hn.end.applyMatrix4(o);let M=new F,v=new F;Ki.distanceSqToSegment(Hn.start,Hn.end,v,M),e.push({point:v,pointOnLine:M,distance:Ki.origin.distanceTo(v),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var Fc=class extends Ce{constructor(t=new $r,e=new Ls({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)ip.fromBufferAttribute(e,o),sp.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+ip.distanceTo(sp);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let o=new Cs(s,2,1);t.setAttribute("instanceDistanceStart",new Ni(o,1,0)),t.setAttribute("instanceDistanceEnd",new Ni(o,1,1))}return this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Ki=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;or=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),Uc.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=or*.5;else{let h=Math.max(s.near,Uc.distanceToPoint(Ki.origin));c=op(s,h,l.resolution)}if(Uc.radius+=c,Ki.intersectsSphere(Uc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),Nc.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=or*.5;else{let h=Math.max(s.near,Nc.distanceToPoint(Ki.origin));u=op(s,h,l.resolution)}Nc.expandByScalar(u),Ki.intersectsBox(Nc)!==!1&&(i?d_(this,e):f_(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Au),this.material.uniforms.resolution.value.set(Au.z,Au.w))}};var jr=class extends $r{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setPositions(i),this}setColors(t){let e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setColors(i),this}setFromPoints(t){let e=t.length-1,i=new Float32Array(6*e);for(let s=0;s<e;s++)i[6*s]=t[s].x,i[6*s+1]=t[s].y,i[6*s+2]=t[s].z||0,i[6*s+3]=t[s+1].x,i[6*s+4]=t[s+1].y,i[6*s+5]=t[s+1].z||0;return super.setPositions(i),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var Oc=class extends Fc{constructor(t=new jr,e=new Ls({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var ii=n=>{let t=n;return()=>(t=t*16807%2147483647)/2147483647},Rn=()=>{let n=[],t=[],e=[],i=[],s=[],r=[];return{P:n,N:t,C:e,F:i,O:s,T:r,tri(o,a,l,c,u,h,f,p,d,_,m,g=[0,0],y=[0,0],M=[0,0]){n.push(...o,...a,...l),t.push(...c,...u,...h);for(let v=0;v<3;v++)e.push(...f),i.push(p);s.push(d,_,m),r.push(...g,...y,...M)},geo(){let o=new Be,a=(l,c,u)=>o.setAttribute(l,new ce(c,u));return a("position",n,3),a("normal",t,3),a("teinte",e,3),a("feu",i,1),a("occ",s,1),a("tex",r,2),o}}},Mn=(n,t,e)=>{let i=Math.hypot(n,t,e)||1;return[n/i,t/i,e/i]},p_=[.43,.3,.22],Pu=new F;function An(n,t,e,i=p_){let s=t.map(([r,o,a,l],c)=>{let u=t[Math.min(t.length-1,c+1)],h=t[Math.max(0,c-1)],f=Mn(u[0]-h[0],u[1]-h[1],u[2]-h[2]),p=Math.abs(f[1])>.9?Mn(1,-f[0]/(f[1]||1),0):Mn(-f[2],0,f[0]),d=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]];return Array.from({length:e+1},(_,m)=>{let g=m/e*Math.PI*2,y=Math.cos(g),M=Math.sin(g),v=[p[0]*y+d[0]*M,p[1]*y+d[1]*M,p[2]*y+d[2]*M];return[[r+v[0]*l,o+v[1]*l,a+v[2]*l],v]})});for(let r=0;r<s.length-1;r++)for(let o=0;o<e;o++){let[a,l,c,u]=[s[r][o],s[r][o+1],s[r+1][o],s[r+1][o+1]],h=r?1:.75;n.tri(a[0],c[0],l[0],a[1],c[1],l[1],i,0,h,1,h),n.tri(l[0],c[0],u[0],l[1],c[1],u[1],i,0,h,1,1)}}function ni(n,t,e,i,s,r,o,a,l=.72){let c=new Wi(s,r).attributes.position,u=[],h=a()*9;for(let f=0;f<c.count;f++){let p=c.getX(f)/s,d=c.getY(f)/s,_=c.getZ(f)/s,m=1+.1*Math.sin(p*5+h)*Math.cos(_*4.6+h*2)+.07*Math.sin(d*7+h),g=[t+p*s*m,e+d*s*m*.88,i+_*s*m],y=Mn(g[0]-o[0],(g[1]-o[1])*1.25,g[2]-o[2]),M=Mn(y[0]*l+p*(1-l),y[1]*l+d*(1-l),y[2]*l+_*(1-l));u.push([g,M,Math.max(0,Math.min(1,(Math.hypot(g[0]-o[0],g[1]-o[1],g[2]-o[2])-.42)/.5))*.55+.45*Math.max(0,Math.min(1,(g[1]-o[1]+.5)/.9)),[Math.atan2(_,p)*.9+h,d*1.15+h*.7]])}for(let f=0;f<u.length;f+=3){let[p,d,_]=[u[f],u[f+1],u[f+2]],m=[p[3],d[3].slice(),_[3].slice()];for(let g of m.slice(1))g[0]-m[0][0]>2.8&&(g[0]-=5.65),m[0][0]-g[0]>2.8&&(g[0]+=5.65);n.tri(p[0],d[0],_[0],p[1],d[1],_[1],[1,1,1],1,p[2],d[2],_[2],...m)}}var m_={rond0(){let n=Rn(),t=ii(77),e=[0,1.42,0];An(n,[[0,-.12,0,.19],[.01,.08,0,.125],[.04,.45,.02,.092],[.02,.85,.05,.078],[0,1.25,.02,.055]],7);for(let[s,r,o,a]of[[.4,.42,.62,.05],[2.5,.4,.74,.048],[4.4,.44,.68,.05]])An(n,[[.03,o,.03,a],[Math.cos(s)*r*.55,o+.24,Math.sin(s)*r*.55,a*.75],[Math.cos(s)*r,o+.55,Math.sin(s)*r,a*.4]],5);let i=21;for(let s=0;s<i;s++){let r=1-(s+.5)/i*1.72,o=Math.sqrt(Math.max(0,1-r*r)),a=s*2.39996+.4,l=.3+t()*.1;ni(n,Math.cos(a)*o*.62,e[1]+r*.46,Math.sin(a)*o*.62,l,1,e,t)}return ni(n,0,e[1],0,.52,1,e,t),n.geo()},rond1(){let n=Rn(),t=ii(31),e=[0,1.42,0];An(n,[[0,-.1,0,.15],[.03,.5,.02,.09],[0,1.1,.02,.06]],5);for(let[i,s,r,o]of[[0,1.52,0,.66],[.48,1.28,.2,.42],[-.42,1.3,.3,.42],[-.18,1.26,-.5,.42],[.34,1.62,-.34,.36],[-.3,1.68,-.04,.36]])ni(n,i,s,r,o,1,e,t);return n.geo()},rond2(){let n=Rn(),t=ii(9),e=[0,1.4,0];return An(n,[[0,-.1,0,.13],[0,1.1,0,.08]],3),ni(n,0,1.46,0,.84,0,e,t,.95),ni(n,.46,1.2,.24,.46,0,e,t,.95),n.geo()},palme0(){let n=Rn(),t=[];for(let i=0;i<=6;i++){let s=i/6;t.push([.22*s*s,s*1.78-.06,.05*Math.sin(s*3),.085-.04*s+(i?0:.03)])}An(n,t,6,[.55,.42,.3]);let e=t.at(-1);for(let i=0;i<10;i++){let s=i*2.399+.3,r=i%3===0?.42:i%3===1?.22:.02,o=Math.cos(s),a=Math.sin(s),l=c=>[e[0]+o*c*.98,e[1]+r*Math.sin(c*2.6)*.62-c*c*(.62-r*.5),e[2]+a*c*.98];for(let c=0;c<26;c++){let u=.08+c*.0355,h=l(u),f=l(u+.03),p=.31*Math.sin(Math.min(1,u*1.15+.12)*2.75)+.05;for(let d of[-1,1]){let _=[h[0]+o*.13-a*p*d,h[1]-p*(.34+c*7%5*.05),h[2]+a*.13+o*p*d],m=Mn(-a*d*.45,1,o*d*.45),g=.45+u*.55;n.tri(h,f,_,m,m,m,c%2?[.93,.95,.9]:[1,1,1],1,g*.8,g,g+.1)}}}for(let[i,s]of[[.07,.03],[-.05,.07],[.01,-.08]])ni(n,e[0]+i,e[1]-.07,e[2]+s,.055,0,[e[0],e[1],e[2]],ii(3),.2);return n.geo()},palme1(){let n=Rn();An(n,[[0,-.05,0,.09],[.1,.9,.02,.06],[.22,1.72,0,.045]],4,[.55,.42,.3]);for(let t=0;t<9;t++){let e=t*.698+t%2*.2,i=Math.cos(e),s=Math.sin(e),r=1.72-t%2*.05,o=[.22,r,0],a=.17,l=[.22+i*.48-s*a,r+.13,s*.48+i*a],c=[.22+i*.48+s*a,r+.13,s*.48-i*a],u=[.22+i,r-.3,s],h=Mn(i*.2,1,s*.2),f=t%2?[.9,.92,.88]:[1,1,1];n.tri(o,l,c,h,h,h,f,1,.6,.9,.9),n.tri(l,u,c,h,h,h,f,1,.9,1,.9)}return n.geo()},sapin0(){let n=Rn(),t=ii(19);An(n,[[0,-.1,0,.1],[0,.9,0,.07],[0,2.5,0,.02]],6);let e=8;for(let i=0;i<e;i++){let s=i/(e-1),r=.42+s*2.15,o=1.02*(1-s*.86)*(.94+t()*.12),a=.62-s*.22,l=15-Math.round(s*5),c=t()*6;for(let u=0;u<l;u++){let h=c+u/l*6.2832,f=c+(u+1)/l*6.2832,p=(h+f)/2,d=o*(.86+t()*.2),_=[0,r+a,0],m=[Math.cos(h)*o*.66,r+.08,Math.sin(h)*o*.66],g=[Math.cos(f)*o*.66,r+.08,Math.sin(f)*o*.66],y=[Math.cos(p)*d,r-.1-t()*.05,Math.sin(p)*d],M=Mn(Math.cos(h),.62,Math.sin(h)),v=Mn(Math.cos(f),.62,Math.sin(f)),S=Mn(Math.cos(p),.5,Math.sin(p));n.tri(_,g,m,Mn(M[0],1.4,M[2]),v,M,[1,1,1],1,.62,.82,.82,[p,.1],[p+.4,.7],[p-.4,.7]),n.tri(m,g,y,M,v,S,[1.04,1.04,1.02],1,.82,.82,1,[p-.4,.7],[p+.4,.7],[p,1.1])}}return n.geo()},sapin1(){let n=Rn();An(n,[[0,-.1,0,.11],[0,.8,0,.08]],4);for(let t=0;t<4;t++){let e=t/3,i=.4+e*1.75,s=1*(1-e*.72),r=1-e*.15,o=7;for(let a=0;a<o;a++){let l=t*.4+a/o*6.2832,c=t*.4+(a+1)/o*6.2832,u=[Math.cos(l)*s,i-.05,Math.sin(l)*s],h=[Math.cos(c)*s,i-.05,Math.sin(c)*s],f=Mn(Math.cos(l),.6,Math.sin(l)),p=Mn(Math.cos(c),.6,Math.sin(c));n.tri([0,i+r,0],h,u,Mn(f[0],1.2,f[2]),p,f,[1,1,1],1,.6,1,1)}}return n.geo()},para0(){let n=Rn(),t=ii(23),e=[0,1.75,0],i=[.55,.42,.33];An(n,[[0,-.12,0,.17],[.05,.3,.02,.1],[.1,.9,.02,.085],[.04,1.4,0,.07]],7,i);let s=[[.62,.3,2.02],[-.55,.42,1.92],[-.1,-.62,2],[.12,.05,2.24]];for(let[o,a,l]of s)An(n,[[.06,1.1,0,.06],[o*.55,(1.1+l)/2+.1,a*.55,.045],[o,l-.1,a,.025]],5,i);for(let[o,a,l]of s)for(let c=0;c<5;c++){let u=c*1.257+t(),h=c?.3:0;ni(n,o+Math.cos(u)*h,l+t()*.05,a+Math.sin(u)*h,c?.27+t()*.08:.36,1,[o,l-.25,a],t,.6)}let r=n.P;for(let o=0;o<r.length;o+=3)if(n.F[o/3]){let a=9,l=0;s.forEach((c,u)=>{let h=Math.hypot(r[o]-c[0],r[o+2]-c[1]);h<a&&(a=h,l=u)}),r[o+1]=s[l][2]+(r[o+1]-s[l][2])*.62}return n.geo()},para1(){let n=Rn(),t=ii(3),e=[0,1.7,0];An(n,[[0,-.1,0,.15],[.05,1,0,.09],[0,1.9,0,.04]],4,[.55,.42,.33]);for(let[s,r,o,a]of[[.58,.28,2,.5],[-.52,.4,1.92,.5],[-.1,-.58,2,.5],[.1,.05,2.2,.46]]){let l=n.P.length;ni(n,s,0,r,a,0,[s,-.2,r],t,.7);for(let c=l;c<n.P.length;c+=3)n.P[c+1]=o+n.P[c+1]*.5}return n.geo()},saule0(){let n=Rn(),t=ii(43),e=[0,1.3,0];An(n,[[0,-.1,0,.24],[.04,.3,0,.15],[.02,.9,.03,.11],[0,1.3,0,.06]],7,[.45,.36,.28]);for(let i=0;i<11;i++){let s=i*2.4,r=Math.sqrt(i/11)*.62;ni(n,Math.cos(s)*r,1.55-r*.42,Math.sin(s)*r,.42-r*.12,1,e,t)}for(let i=0;i<190;i++){let s=i*2.39996,r=.5+i%9*.062,o=Math.cos(s)*r,a=Math.sin(s)*r,l=.55+t()*.62,c=.02+t()*.016,u=1.5-r*.42+t()*.08,h=Mn(Math.cos(s),.35,Math.sin(s)),f=-Math.sin(s)*c,p=Math.cos(s)*c,d=.72+t()*.28,_=null;for(let m=0;m<=4;m++){let g=m/4,y=1+.16*Math.sin(g*1.9),M=m===4?.15:1-.25*g,v=u-l*g,S=[o*y-f*M,v,a*y-p*M],b=[o*y+f*M,v,a*y+p*M];_&&(n.tri(_[0],b,_[1],h,h,h,[1,1,1],1,d*(.75+.3*g),d,d,[s,g*l],[s+.1,g*l+.15],[s+.1,g*l]),n.tri(_[0],S,b,h,h,h,[1,1,1],1,d*(.75+.3*g),d,d,[s,g*l],[s,g*l+.15],[s+.1,g*l+.15])),_=[S,b]}}return n.geo()},saule1(){let n=Rn(),t=ii(4),e=[0,1.2,0];An(n,[[0,-.1,0,.2],[0,1.1,0,.1]],4,[.45,.36,.28]),ni(n,0,1.5,0,.62,1,e,t);for(let i=0;i<6;i++){let s=i*1.047;ni(n,Math.cos(s)*.58,1.08,Math.sin(s)*.58,.42,0,e,t)}return n.geo()},banian0(){let n=Rn(),t=ii(61),e=[0,1.05,0],i=[.5,.43,.37];for(let s=0;s<7;s++){let r=s*.9,o=s?.2+s%3*.09:0;An(n,[[Math.cos(r)*o*1.35,-.1,Math.sin(r)*o*1.35,s?.055:.17],[Math.cos(r)*o,.45,Math.sin(r)*o,s?.04:.13],[Math.cos(r)*o*1.8,1,Math.sin(r)*o*1.8,.04]],6,i)}for(let s=0;s<19;s++){let r=s*2.39996,o=Math.sqrt(s/19)*.78;ni(n,Math.cos(r)*o,1.32-o*o*.42+t()*.05,Math.sin(r)*o,.3+t()*.08,1,e,t)}return n.geo()},banian1(){let n=Rn(),t=ii(6),e=[0,1,0];An(n,[[0,-.1,0,.2],[0,1,0,.14]],5,[.5,.43,.37]),ni(n,0,1.3,0,.55,1,e,t);for(let i=0;i<6;i++){let s=i*1.047+.3;ni(n,Math.cos(s)*.58,1.08,Math.sin(s)*.58,.42,0,e,t)}return n.geo()},banane0(){let n=Rn(),t=ii(71);An(n,[[0,-.1,0,.13],[.03,.6,0,.1],[.05,1.15,0,.06]],7,[.55,.6,.32]);for(let e=0;e<11;e++){let i=e*2.4+.2,s=e<5?.75:.35,r=Math.cos(i),o=Math.sin(i),a=l=>[.05+r*l,1.1+s*Math.sin(l*2.3)*.8-l*l*.55,o*l];for(let l=0;l<6;l++){let c=.06+l*.155,u=a(c),h=a(c+.155),f=.2*Math.sin(Math.min(1,c*1.05+.1)*2.9)+.02,p=.2*Math.sin(Math.min(1,(c+.155)*1.05+.1)*2.9)+.02;for(let d of[-1,1]){let _=[u[0]-o*f*d,u[1]-f*.35,u[2]+r*f*d],m=[h[0]-o*p*d,h[1]-p*.35,h[2]+r*p*d],g=Mn(-o*d*.5,1,r*d*.5),y=.55+c*.4;n.tri(u,h,_,g,g,g,[1,1,1],1,y,y,y),n.tri(h,m,_,g,g,g,[.95,.97,.93],1,y,y,y)}}}return n.geo()},banane1(){let n=Rn();An(n,[[0,-.05,0,.12],[.05,1.1,0,.06]],4,[.55,.6,.32]);for(let t=0;t<8;t++){let e=t*.785,i=Math.cos(e),s=Math.sin(e),r=Mn(i*.3,1,s*.3),o=[i*.5,1.45-t%2*.2,s*.5];n.tri([.05,1.1,0],[o[0]-s*.2,o[1],o[2]+i*.2],[o[0]+s*.2,o[1],o[2]-i*.2],r,r,r,[1,1,1],1,.6,.9,.9),n.tri([o[0]-s*.2,o[1],o[2]+i*.2],[i,1.05,s],[o[0]+s*.2,o[1],o[2]-i*.2],r,r,r,[1,1,1],1,.9,1,.9)}return n.geo()},buis(){let n=Rn(),t=ii(5),e=[0,.15,0];for(let[i,s,r,o]of[[0,.42,0,.55],[.5,.3,.15,.42],[-.45,.28,.3,.42],[-.1,.26,-.5,.4],[.3,.24,.55,.34]])ni(n,i,s,r,o,1,e,t);return n.geo()}};function ap({U:n,COM:t,sur:e,enM:i,tel:s,logiciel:r,M:o,mers:a}){let l=!s&&!r,c=`uniform vec3 uCible;uniform float uVoir;float voile(float fort){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=vP-cameraPosition;float D=length(a);if(D>300.)return 1.;float t=dot(p,a)/(D*D);vec3 q=p-a*t;return 1.-(1.-smoothstep(.97,1.06,t))*(1.-smoothstep(D*.38,D*.62,length(q)))*(1.-smoothstep(200.,300.,D))*fort;}
float pose(float a){${l?"if(a<.12)discard;return a;":"if(a<.62)discard;return 1.;"}}`,u="normalize(vec3(uSol.x,max(uSol.y,.42),uSol.z))",h=(_,m)=>new Oe({uniforms:n,defines:m&&!r?{FIN:1}:{},side:_?Qe:wi,alphaToCoverage:l,vertexShader:t+`attribute vec3 teinte;attribute float feu,occ;attribute vec2 tex;varying vec3 vN,vC;varying vec4 vI;varying vec2 vT;varying float vH;uniform vec3 uCible;uniform float uVoir;
// pendant une sc\xE8ne, un arbre entre la cam\xE9ra et l'action s'efface en entier, sans pointill\xE9s
float efface(vec3 o,float r){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=o-cameraPosition;float D=length(a),t=dot(p,a)/(D*D);if(t<-.1||t>.86)return 1.;return max(smoothstep(.74,.86,t),smoothstep(r*.8+D*(.10+.26*t),r*1.3+D*(.14+.32*t),length(p-a*t)));}
void main(){float ef=efface((instanceMatrix*vec4(0.,1.,0.,1.)).xyz,length(instanceMatrix[0].xyz));vec4 p=instanceMatrix*vec4(position*ef,1.);if(ef<.02){gl_Position=vec4(2.,2.,2.,1.);return;}vN=normalize(mat3(instanceMatrix)*normal);vec3 o=instanceMatrix[3].xyz;
#ifdef FIN
p.xz+=vec2(sin(uT*1.15+o.x*.13+position.y*1.7),cos(uT*.93+o.z*.11+position.x*2.))*feu*.012*length(instanceMatrix[0].xyz)*smoothstep(.6,1.6,position.y);
#endif
vC=teinte;vI=vec4(instanceColor,feu);vT=tex;vH=occ;vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+c+`uniform vec3 uTe;uniform sampler2D tF;varying vec3 vN,vC;varying vec4 vI;varying vec2 vT;varying float vH;
void main(){float op=1.;vec3 e=cameraPosition-vP;float d=length(e);vec3 v=e/d,n=normalize(vN);${_?"if(dot(n,v)<0.)n=-n*vec3(1.,-1.,1.);":""}float l=.5;
#ifdef FIN
l=texture2D(tF,vT*.55).r;${_?"":"if(vI.a>.5&&dot(n,v)<.34&&l<.40)discard;"}
#endif
vec3 s=${u};float w=clamp((dot(n,s)+.38)/1.38,0.,1.);w*=w*(3.-2.*w)*.35+.65;float cr=mix(.50,1.,vH);
vec3 c;if(vI.a>.5){vec3 b=vC*vI.rgb;float ne=smoothstep(.60,.76,min(vI.r,min(vI.g,vI.b)));vec3 ba=b*vec3(.70,.82,.80),ha=b*vec3(1.16,1.12,.94);float h=clamp(n.y*.42+.52,0.,1.)*.6+vH*.4;c=mix(ba,ha,h);
c=mix(c,mix(mix(vec3(.62,.71,.83),vI.rgb*vec3(.80,.87,.95),.4),vec3(1.02,1.03,1.05),smoothstep(-.12,.34,n.y+(l-.5)*.55)),ne);
c*=(.56+.20*n.y+.62*w)*cr*(1.+(l-.5)*mix(.62,.20,ne));c+=b*vec3(1.,.95,.5)*pow(max(dot(-v,s),0.),4.)*.28*vH*(1.-ne);}
else c=vC*(.55+.22*n.y+.55*w)*cr*(.88+.24*l);
gl_FragColor=vec4(loin(c*uTe,d),op);}`});function f(_){let m=new sn,g=Array.from({length:8},()=>[]);for(let T of _)g[T[4]||0].push(T);let y=[],M=new an,v=new F(0,1,0),S=new F,b=new we,x=new ye;[[["rond0","rond1","rond2"],[230,820]],[["palme0","palme1"],[430]],[["buis"],[]],[["sapin0","sapin1"],[330]],[["para0","para1"],[360]],[["saule0","saule1"],[330]],[["banian0","banian1"],[330]],[["banane0","banane1"],[260]]].forEach(([T,D],O)=>{let I=g[O];if(!I.length)return;let z=T,G=D;r?(z=T.length>2?T.slice(1):[T.at(-1)],G=T.length>2?[130]:[]):s&&(z=T.slice(T.length>2?1:0),G=T.length>2?[260]:D.map(Z=>Z*.5));let $=I.map(([Z,Y,et,xt],Et)=>{let[Zt,rt]=i(Z,Y),ft=e(Zt,rt),vt=Et*7919%97/97,Ft=Et*104729%89/89;M.setFromAxisAngle(v,Et*2.399),b.compose(Pu.set(Zt,ft-.35,rt),M,S.set(et*.97,et*(O===2?.85:.9+vt*.26),et*.97)),x.set("#"+xt);let wt=.93+Ft*.15;return Math.min(x.r,x.g,x.b)<.6&&(x.r*=wt*(.97+vt*.07),x.g*=wt,x.b*=wt*.96),{n:Et,x:Zt,y:ft+et,z:rt,m:b.elements.slice(),c:[Math.min(1,x.r),Math.min(1,x.g),Math.min(1,x.b)]}}),k=z.map((Z,Y)=>{let et=new Vi(m_[Z](),h(O===1||O===3||O===5||O===7,Y<z.length-1||z.length===1),I.length);return et.instanceColor=new oi(new Float32Array(I.length*3),3),et.count=0,et.frustumCulled=!1,m.add(et),et});y.push({I:$,E:k,B:G})});let E=new F(1e9,0,0),C=1;return{g:m,sobre(){C=.4,E.set(1e9,0,0)},maj(T){if(E.distanceToSquared(T)<300)return;let D=E.x>1e8;E.copy(T);for(let{I:O,E:I,B:z}of y){if(!D&&I.length===1&&!r)continue;let G=I.map(()=>0);for(let $ of O){let k=Math.hypot($.x-T.x,$.y-T.y,$.z-T.z);if(r&&(k>1500?$.n%4:k>450&&$.n&1))continue;let Z=0;for(;Z<z.length&&k>z[Z]*C;)Z++;let Y=I[Z],et=G[Z]++;Y.instanceMatrix.array.set($.m,et*16),Y.instanceColor.array.set($.c,et*3)}I.forEach(($,k)=>{$.count=G[k],$.instanceMatrix.needsUpdate=$.instanceColor.needsUpdate=!0})}}}}function p(_){let m=[],g=[],y=[],M=[],v=[],S=[],b=0,x=new ye,E=[[.93,.88,.8],[.8,.58,.47],[.76,.78,.82],[.95,.94,.92],[.67,.52,.39],[.86,.78,.62]],C=(G,$,k,Z,Y)=>{m.push(G[0],G[1],G[2]),g.push(...$),y.push(...k),M.push(...Z),v.push(Y),S.push(b)},T=(G,$,k,Z,Y,et,xt,Et)=>{for(let[Zt,rt]of[[G,xt[0]],[$,xt[1]],[k,xt[2]],[G,xt[0]],[k,xt[2]],[Z,xt[3]]])C(Zt,Y,et,rt,Et)},D=[0,0,0];_.forEach(([G,$,k,...Z],Y)=>{let et=k%10-1;b=Math.floor(k/10)-1;let xt=[];for(let Tt=0;Tt<Z.length;Tt+=2)xt.push(new Qt(...i(Z[Tt],Z[Tt+1])));xt.length>2&&di.area(xt)<0&&xt.reverse();let Et=1e9,Zt=-1e9;for(let Tt of xt){let Pt=e(Tt.x,Tt.y);Et=Math.min(Et,Pt),Zt=Math.max(Zt,Pt)}let rt=Math.min(Zt,Et+6),ft=rt+G,vt=xt.length,Ft=Math.abs(di.area(xt));x.set("#"+$);let wt=Math.max(x.r,x.g,x.b)-Math.min(x.r,x.g,x.b)<.14,qt=[[[.72,.42,.34],[.62,.38,.32],[.8,.58,.47]],[[.93,.9,.84],[.62,.76,.82],[.9,.8,.6],[.7,.8,.66],[.86,.62,.52]],[[.62,.22,.18],[.7,.28,.2],[.52,.36,.26]],[[.88,.72,.54],[.82,.64,.48],[.76,.7,.62]],[[.62,.67,.72],[.72,.7,.64],[.5,.58,.64]],[[.9,.91,.92],[.4,.44,.5],[.78,.8,.84]]][b][Y*7%(b===1?5:3)],fe=qt.map((Tt,Pt)=>Tt*.82+(wt?Tt:[x.r,x.g,x.b][Pt])*.18),B=xt.map((Tt,Pt)=>{let Mt=xt[(Pt+1)%vt],Ct=Tt.distanceTo(Mt)||1;return[(Mt.y-Tt.y)/Ct,-(Mt.x-Tt.x)/Ct,Ct]}),j=Tt=>xt.map((Pt,Mt)=>{let Ct=B[(Mt+vt-1)%vt],Gt=B[Mt],Jt=Tt/Math.max(.35,1+Ct[0]*Gt[0]+Ct[1]*Gt[1]);return[Pt.x-(Ct[0]+Gt[0])*Jt,Pt.y-(Ct[1]+Gt[1])*Jt]}),J=et>=0&&vt===4,Q=J?ft-Math.min(1.6,G*.25):ft+.75,ht=J?0:1;if(xt.forEach((Tt,Pt)=>{let Mt=xt[(Pt+1)%vt],[Ct,Gt,Jt]=B[Pt];Jt<.3||T([Tt.x,Et-2,Tt.y],[Tt.x,Q,Tt.y],[Mt.x,Q,Mt.y],[Mt.x,Et-2,Mt.y],[Ct,0,Gt],fe,[[0,Et-2-rt,Jt],[0,Q-rt,Jt],[Jt,Q-rt,Jt],[Jt,Et-2-rt,Jt]],0)}),ht){let Tt=j(.42),Pt=fe.map(Ct=>Math.min(1,Ct*1.08));xt.forEach((Ct,Gt)=>{let Jt=xt[(Gt+1)%vt],de=Tt[Gt],Se=Tt[(Gt+1)%vt],[N,Ot]=B[Gt];T([Ct.x,Q,Ct.y],[de[0],Q,de[1]],[Se[0],Q,Se[1]],[Jt.x,Q,Jt.y],[0,1,0],Pt,[D,D,D,D],2),T([de[0],Q,de[1]],[de[0],ft,de[1]],[Se[0],ft,Se[1]],[Se[0],Q,Se[1]],[-N,0,-Ot],fe,[D,D,D,D],2)});let Mt=Tt.map(Ct=>new Qt(Ct[0],Ct[1]));for(let Ct of di.triangulateShape(Mt,[]))for(let Gt of[Ct[0],Ct[2],Ct[1]])C([Mt[Gt].x,ft,Mt[Gt].y],[0,1,0],[x.r,x.g,x.b],D,1)}else{let Tt=et===1?1:0,Pt=[0,1,2,3].map(Lt=>xt[(Lt+Tt)%4]),[Mt,Ct,Gt,Jt]=Pt;Mt.distanceTo(Ct)<Ct.distanceTo(Gt)*.55&&([Mt,Ct,Gt,Jt]=[Ct,Gt,Jt,Mt]);let de=[Ct.x-Mt.x,Ct.y-Mt.y],Se=Math.hypot(...de)||1,N=[Jt.x-Mt.x,Jt.y-Mt.y],Ot=Math.hypot(...N)||1,te=[de[0]/Se*.55,de[1]/Se*.55],re=[N[0]/Ot*.55,N[1]/Ot*.55],_t=Math.min(5.5,Ot*.34),be=Q+_t,Vt=Q-.55*_t/(Ot/2),le=[Mt.x+N[0]/2-te[0],be,Mt.y+N[1]/2-te[1]],P=[Ct.x+N[0]/2+te[0],be,Ct.y+N[1]/2+te[1]],A=[[Mt.x-te[0]-re[0],Vt,Mt.y-te[1]-re[1]],[Ct.x+te[0]-re[0],Vt,Ct.y+te[1]-re[1]],[Gt.x+te[0]+re[0],Vt,Gt.y+te[1]+re[1]],[Jt.x-te[0]+re[0],Vt,Jt.y-te[1]+re[1]]],nt=Mn(-N[0]/Ot*_t,Ot/2,-N[1]/Ot*_t),yt=Mn(N[0]/Ot*_t,Ot/2,N[1]/Ot*_t),gt=[x.r,x.g,x.b],It=[D,D,D,D];T(A[0],le,P,A[1],nt,gt,It,1),T(A[2],P,le,A[3],yt,gt,It,1);for(let[Lt,ut,tt,mt]of[[Mt,Jt,[Mt.x+N[0]/2,be,Mt.y+N[1]/2],-1],[Gt,Ct,[Ct.x+N[0]/2,be,Ct.y+N[1]/2],1]]){let At=[de[0]/Se*mt,0,de[1]/Se*mt];for(let L of[[Lt.x,Q,Lt.y],tt,[ut.x,Q,ut.y]])C(L,At,fe,D,2)}}});let O=new Be,I=(G,$,k)=>O.setAttribute(G,new ce($,k));I("position",m,3),I("normal",g,3),I("teinte",y,3),I("mur",M,3),I("sorte",v,1),I("sty",S,1);let z=new Ce(O,new Oe({uniforms:n,defines:r?{}:{FIN:1},side:Qe,alphaToCoverage:l,vertexShader:t+"attribute vec3 teinte,mur;attribute float sorte,sty;varying vec3 vC,vW,vN;varying float vS,vY;void main(){vP=position;vY=sty;vC=teinte;vW=mur;vN=normal;vS=sorte;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:t+c+`uniform sampler2D tC;uniform vec3 uTe;uniform float uL,uNuit;varying vec3 vC,vW,vN;varying float vS,vY;
float bo(float a,float b,float x){return step(a,x)*step(x,b);}
void main(){vec3 e=cameraPosition-vP;float d=length(e);float op=pose(voile(.74));vec3 n=normalize(vN);float w=max(dot(n,${u}),0.),j=.60+.12*n.y+.46*w;vec3 c;
if(vS>.5&&vS<1.5){c=texture2D(tC,vec2(vP.x/uL+.5,.5-vP.z/uL)).rgb*(n.y>.99?1.04:.80+.42*w);}
else{c=vC*j;if(vS<.5){float lg=vW.z,y=vW.y,ps=vY<.5?4.6:vY<1.5?5.4:vY<2.5?7.6:vY<3.5?6.2:vY<4.5?5.6:3.1,tr=max(1.,floor(lg/ps+.35)),u=vW.x/lg*tr,fu=fract(u),fy=fract(y/3.84),et=floor(y/3.84),tl=lg/tr;float pres=1.-smoothstep(500.,1300.,d);
float X=(fu-.5)*tl,Yv=(fy-.54)*3.84,larg=min(vY<.5?1.05:vY<1.5?.82:vY<2.5?.7:vY<3.5?.62:vY<4.5?tl*.40:tl*.44,tl*.45),hl=vY<1.5?.84:vY<2.5?.6:vY<3.5?.66:vY<4.5?.42:1.18;bool porte=et<.5&&abs(floor(u)-floor(tr*.5))<.5&&lg>5.,vitrine=vY>4.5&&et<.5&&!porte;if(vY>3.5&&vY<4.5)Yv-=.75;
float cad=bo(-larg-.14,larg+.14,X)*bo(-hl-.14,hl+.14,Yv),vit=bo(-larg,larg,X)*bo(-hl,hl,Yv);if(vitrine){cad=bo(-tl*.47,tl*.47,X)*step(y,3.1)*step(.15,y);vit=bo(-tl*.44,tl*.44,X)*step(y,2.95)*step(.35,y);}if(porte){float lp=vY>1.5&&vY<2.5?1.9:vY>3.5&&vY<4.5?2.1:.78,hp=lp>1.?3.1:2.58;cad=bo(-lp-.17,lp+.17,X)*step(y,hp+.17)*step(0.,y);vit=bo(-lp,lp,X)*step(y,hp)*step(0.,y);}
if(lg<2.6||y<0.){cad=0.;vit=0.;}
vec3 cadre=vec3(.96,.95,.93)*j,verre=mix(vec3(.20,.30,.42),vec3(.56,.72,.86),clamp((Yv+.84)/1.7,0.,1.))*(.75+.35*w);
#ifdef FIN
verre+=vec3(.16)*smoothstep(.5,.0,abs(fract((X+Yv)*.42+vP.x*.02)-.5)*2.);
float cr=min(abs(X),abs(Yv-.05));if(!porte)verre=mix(verre,cadre,step(cr,.045));
float pi=1.-smoothstep(70.,190.,d),pl=1.-smoothstep(160.,480.,d);
if(vY<.5)c*=1.-pi*.13*step(fract(y/.42),.10)-pi*.08*step(fract(vW.x/.9+floor(y/.42)*.5),.05);
else if(vY<1.5)c*=1.-pl*.16*smoothstep(.80,1.,fract(y/.34))+pl*.05*smoothstep(.2,.0,fract(y/.34));
else if(vY<2.5)c*=1.-pl*.20*step(fract(vW.x/.52),.09)-.05*fract(sin(floor(vW.x/.52)*12.9)*437.);
else if(vY<3.5)c*=1.+(texture2D(tN,vec2(vW.x,y)*.021).g-.5)*.30;
else if(vY<4.5)c*=1.-pl*.15*(.5+.5*sin(vW.x*15.7))-.10*step(fract(y/3.84),.025);
else c*=1.-pl*.13*step(fract(vW.x/lg*tr+.5),.03)-pl*.13*step(fract(y/1.28),.035);c*=1.+(texture2D(tN,vec2(vW.x,y)*.05).r-.5)*.14;
#endif
if(porte)verre=mix((vY>1.5&&vY<2.5?vec3(.90,.88,.84)*(1.-.35*step(abs(abs(X)-y*.62),.12)):vY>3.5&&vY<4.5?vec3(.46,.50,.55)*(1.-.18*step(fract(y/.38),.14)):vec3(.42,.28,.20))*j,verre,vY>1.5&&vY<4.5?0.:step(1.7,y));if(vY>1.5&&vY<2.5)cadre=vec3(.94,.92,.88)*j;if(vY>2.5&&vY<3.5)cadre=vec3(.50,.36,.25)*j;if(vY>3.5)cadre=vec3(.30,.33,.37)*j;if(vitrine)verre=mix(verre,vec3(.95,.86,.66)*(.6+.4*w),.22);
float al=step(.42,fract(sin(dot(vec2(floor(u)+floor(vP.x*.03)*7.,et+floor(vP.z*.03)*3.),vec2(12.9,78.2)))*437.5));verre=mix(verre,vec3(1.25,.95,.50)/max(uTe,vec3(.3)),uNuit*al*(porte?0.:1.));
c=mix(c,cadre,cad*pres);c=mix(c,verre,vit*pres);c*=1.-.30*pres*bo(-larg-.14,larg+.14,X)*bo(-1.16,-.98,Yv)*(porte?0.:1.);
c*=1.-.16*step(fy,.035)*step(.5,y);c*=mix(.66,1.,smoothstep(-.3,1.5,y));c*=1.-.14*(step(vW.x,.28)+step(lg-.28,vW.x));}
c*=uTe;}
gl_FragColor=vec4(loin(c,d),op);}`}));return z.frustumCulled=!1,z}function d(_){if(s||r)return null;let m=Rn(),g=ii(12);for(let k=0;k<9;k++){let Z=g()*6.28,Y=g()*.42,et=Math.cos(Z)*Y,xt=Math.sin(Z)*Y,Et=.55+g()*.55,Zt=Math.cos(Z)*(.12+g()*.25),rt=Math.sin(Z)*(.12+g()*.25),ft=.055,vt=-Math.sin(Z)*ft,Ft=Math.cos(Z)*ft,wt=[et+Zt*.35,Et*.6,xt+rt*.35],qt=[et+Zt,Et,xt+rt],fe=Mn(Zt,1.6,rt),B=.45;m.tri([et-vt,-.1,xt-Ft],[et+vt,-.1,xt+Ft],[wt[0]+vt*.7,wt[1],wt[2]+Ft*.7],fe,fe,fe,[1,1,1],1,B,B,.85),m.tri([et-vt,-.1,xt-Ft],[wt[0]+vt*.7,wt[1],wt[2]+Ft*.7],[wt[0]-vt*.7,wt[1],wt[2]-Ft*.7],fe,fe,fe,[1,1,1],1,B,.85,.85),m.tri([wt[0]-vt*.7,wt[1],wt[2]-Ft*.7],[wt[0]+vt*.7,wt[1],wt[2]+Ft*.7],qt,fe,fe,fe,[1.1,1.1,1],1,.85,.85,1)}let y=Rn(),M=ii(4);for(let k=0;k<5;k++){let Z=k*1.257,Y=Math.cos(Z),et=Math.sin(Z),xt=Math.cos(Z+.5),Et=Math.sin(Z+.5),Zt=Math.cos(Z-.5),rt=Math.sin(Z-.5);y.tri([0,.78,0],[xt*.1,.83,Et*.1],[Y*.19,.82,et*.19],[0,1,0],[0,1,0],[0,1,0],[1,1,1],1,.9,1,1),y.tri([0,.78,0],[Y*.19,.82,et*.19],[Zt*.1,.83,rt*.1],[0,1,0],[0,1,0],[0,1,0],[1,1,1],1,.9,1,1)}An(y,[[0,-.1,0,.014],[.02,.4,0,.012],[0,.78,0,.01]],3,[.35,.58,.25]);let v=5200,S=new sn,b=(k,Z)=>{let Y=new Vi(k,h(!0,!0),Z);return Y.instanceColor=new oi(new Float32Array(Z*3),3),Y.count=0,Y.frustumCulled=!1,S.add(Y),Y},x=b(m.geo(),v),E=b(y.geo(),700),C=new F(1e9,0,0),T=new an,D=new F(0,1,0),O=new F,I=new we,z=2.5,G=[[1,.98,.96],[1,.82,.3],[.98,.55,.68],[.72,.62,.98],[1,.45,.38]],$=(k,Z)=>{let Y=Math.sin(k*127.1+Z*311.7)*43758.5453;return Y-Math.floor(Y)};return{g:S,maj(k,Z){let Y=k.y-e(k.x,k.z),et=Y>170?0:1;if(S.visible=!!et,!et){C.x=1e9;return}let xt=Z.x-k.x,Et=Z.z-k.z,Zt=Math.hypot(xt,Et)||1,rt=Math.min(Zt,70+Y*.5),ft=k.x+xt/Zt*rt,vt=k.z+Et/Zt*rt;if((C.x-ft)**2+(C.z-vt)**2<90)return;C.set(ft,0,vt);let Ft=0,wt=0,qt=92,fe=Math.floor((ft-qt)/z),B=Math.ceil((ft+qt)/z),j=Math.floor((vt-qt)/z),J=Math.ceil((vt+qt)/z);for(let Q=j;Q<=J&&Ft<v;Q++)for(let ht=fe;ht<=B&&Ft<v;ht++){let Tt=$(ht,Q),Pt=$(Q+9.3,ht-4.1),Mt=(ht+Tt)*z,Ct=(Q+Pt)*z,Gt=(Mt-ft)**2+(Ct-vt)**2;if(Gt>qt*qt)continue;let Jt=_(Mt,Ct);if(!Jt)continue;let de=e(Mt,Ct),Se=(.75+Pt*.75)*(1-.55*Gt/(qt*qt));if(T.setFromAxisAngle(D,Tt*6.28),Tt>.955&&wt<700)I.compose(Pu.set(Mt,de,Ct),T,O.setScalar(.9+Pt*.7)),E.setMatrixAt(wt,I),E.instanceColor.array.set(G[Math.floor(Pt*4.99)],wt++*3);else{I.compose(Pu.set(Mt,de,Ct),T,O.set(Se*1.15,Se,Se*1.15)),x.setMatrixAt(Ft,I);let N=.92+Pt*.22;x.instanceColor.array.set([Math.min(.95,Jt[0]*N),Math.min(.95,Jt[1]*N),Jt[2]*N],Ft++*3)}}x.count=Ft,E.count=wt;for(let Q of[x,E])Q.instanceMatrix.needsUpdate=Q.instanceColor.needsUpdate=!0}}}return{arbres:f,batiments:p,herbes:d,gene:c,doux:l}}var rn=n=>{let t=n;return()=>(t=t*16807%2147483647)/2147483647},Pn=(n,t,e)=>{let i=Math.hypot(n,t,e)||1;return[n/i,t/i,e/i]};var Ht=0,Dt=1,kn=2,to=3,g_=4,na=5,Iu=6,$i=[.13,.13,.15],un=[.62,.65,.7],fs=[.56,.4,.26],Ti=[.68,.52,.35],Qr=[.93,.92,.9],Du=class{constructor(){this.P=[],this.N=[],this.C=[],this.S=[],this.O=[],this.T=[],this.m=new we,this.pile=[]}va(t=0,e=0,i=0,s=0,r=0,o=0){return this.pile.push(this.m.clone()),this.m.multiply(new we().compose(new F(t,e,i),new an().setFromEuler(new Mi(o,s,r,"YXZ")),new F(1,1,1))),this}fin(){return this.m=this.pile.pop(),this}tri(t,e,i,s,r,o,a,l,c=[1,1,1],u=[[0,0],[0,0],[0,0]]){let h=new F;for(let f of[t,e,i])h.set(...f).applyMatrix4(this.m),this.P.push(h.x,h.y,h.z);for(let f of[s,r,o])h.set(...f).transformDirection(this.m),this.N.push(h.x,h.y,h.z);for(let f=0;f<3;f++)this.C.push(...a),this.S.push(l),this.O.push(c[f]),this.T.push(...u[f]);return this}quad(t,e,i,s,r,o,a=Ht,l=1,c){let u=Array.isArray(l)?l:[l,l,l,l],h=c||[[0,0],[1,0],[1,1],[0,1]];return this.tri(t,e,i,r,r,r,o,a,[u[0],u[1],u[2]],[h[0],h[1],h[2]]),this.tri(t,i,s,r,r,r,o,a,[u[0],u[2],u[3]],[h[0],h[2],h[3]])}boite(t,e,i,s,r,o,a=[1,1,1],l=Ht,c=Math.min(s,r,o)*.12){let u=s/2,h=o/2,f=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]],p=(m,g,y)=>[t+m,e+g,i+y],d=c,_=a.map(m=>Math.min(1,m*1.12));if(this.quad(p(u,d,h-d),p(u,d,-h+d),p(u,r-d,-h+d),p(u,r-d,h-d),f[0],a,l,[.72,.72,1,1]).quad(p(-u,d,-h+d),p(-u,d,h-d),p(-u,r-d,h-d),p(-u,r-d,-h+d),f[1],a,l,[.72,.72,1,1]).quad(p(-u+d,d,h),p(u-d,d,h),p(u-d,r-d,h),p(-u+d,r-d,h),f[2],a,l,[.72,.72,1,1]).quad(p(u-d,d,-h),p(-u+d,d,-h),p(-u+d,r-d,-h),p(u-d,r-d,-h),f[3],a,l,[.72,.72,1,1]).quad(p(-u+d,r,h-d),p(u-d,r,h-d),p(u-d,r,-h+d),p(-u+d,r,-h+d),f[4],a,l),d>.004){let m=Math.SQRT1_2;this.quad(p(u,r-d,h-d),p(u,r-d,-h+d),p(u-d,r,-h+d),p(u-d,r,h-d),[m,m,0],_,l).quad(p(-u,r-d,-h+d),p(-u,r-d,h-d),p(-u+d,r,h-d),p(-u+d,r,-h+d),[-m,m,0],_,l).quad(p(-u+d,r-d,h),p(u-d,r-d,h),p(u-d,r,h-d),p(-u+d,r,h-d),[0,m,m],_,l).quad(p(u-d,r-d,-h),p(-u+d,r-d,-h),p(-u+d,r,-h+d),p(u-d,r,-h+d),[0,m,-m],_,l);for(let[g,y]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let M=p(g*u,d,y*(h-d)),v=p(g*(u-d),d,y*h),S=p(g*(u-d),r-d,y*h),b=p(g*u,r-d,y*(h-d)),x=[g*m,0,y*m];g*y>0?this.quad(v,M,b,S,x,_,l,[.72,.72,1,1]):this.quad(M,v,S,b,x,_,l,[.72,.72,1,1]);let E=Pn(g,1,y),C=p(g*(u-d),r,y*(h-d));g*y>0?this.tri(S,b,C,E,E,E,_,l):this.tri(b,S,C,E,E,E,_,l)}}return this}tube(t,e,i,s,r,o=10,a=[1,1,1],l=Ht,c=s,u=1){for(let h=0;h<o;h++){let f=h/o*6.28318,p=(h+1)/o*6.28318,d=(g,y,M)=>[t+Math.cos(g)*y,e+M,i+Math.sin(g)*y],_=Pn(Math.cos(f),(s-c)/r,Math.sin(f)),m=Pn(Math.cos(p),(s-c)/r,Math.sin(p));if(this.tri(d(f,s,0),d(f,c,r),d(p,s,0),_,_,m,a,l,[.72,1,.72]).tri(d(p,s,0),d(f,c,r),d(p,c,r),m,_,m,a,l,[.72,1,1]),u&&c>.01){let g=[0,1,0];this.tri([t,e+r,i],d(p,c,r),d(f,c,r),g,g,g,a.map(y=>Math.min(1,y*1.08)),l)}}return this}profil(t,e,i,s=Ht,r=0){let o=t.length,a=e/2,l=u=>a-r*Math.max(0,u-t.y0)||a;t.y0??(t.y0=Math.min(...t.map(u=>u[1])));for(let u=0;u<o;u++){let[h,f]=[t[u],t[(u+1)%o]],p=Pn(f[1]-h[1],h[0]-f[0],0),d=l(h[1]),_=l(f[1]);this.quad([h[0],h[1],-d],[h[0],h[1],d],[f[0],f[1],_],[f[0],f[1],-_],p,i,s,p[1]<-.5?.5:1)}let c=t.map(u=>new Qt(u[0],u[1]));for(let u of di.triangulateShape(c,[])){let h=u.map(y=>t[y]),f=(h[1][0]-h[0][0])*(h[2][1]-h[0][1])-(h[1][1]-h[0][1])*(h[2][0]-h[0][0]),[p,d,_]=f>0?h:[h[0],h[2],h[1]],m=Pn(0,r,1),g=Pn(0,r,-1);this.tri([p[0],p[1],l(p[1])],[d[0],d[1],l(d[1])],[_[0],_[1],l(_[1])],m,m,m,i,s).tri([p[0],p[1],-l(p[1])],[_[0],_[1],-l(_[1])],[d[0],d[1],-l(d[1])],g,g,g,i,s)}return this}roue(t,e,i,s,r=$i){return this.va(t,i,e,0,0,Math.PI/2).tube(0,-s/2,0,i,s,12,r,Dt),this.tube(0,s/2,0,i*.55,.03,8,un,Dt).tube(0,-s/2-.03,0,i*.55,.03,8,un,Dt,i*.55,0),this.fin()}geo(){let t=new Be,e=(i,s,r)=>t.setAttribute(i,new ce(s,r));return e("position",this.P,3),e("normal",this.N,3),e("teinte",this.C,3),e("sorte",this.S,1),e("occ",this.O,1),e("tex",this.T,2),t}};function Cn(n,t,{n:e=7,w:i=[1,.75,1],fin:s=6,x:r=0,y:o=0,z:a=0,ry:l=0,dur:c=34,haut:u=0}={}){let h=[];for(let y=0;y<e;y++){let M=(y+.5)/e*1.7-.72,v=Math.sqrt(Math.max(0,1-M*M)),S=y*2.39996+t()*.9;h.push([...Pn(Math.cos(S)*v,M+t()*.25,Math.sin(S)*v),.66+t()*.34])}h.push([...Pn(t()*.3-.15,1,t()*.3-.15),.66+t()*.16]);for(let y=0;y<4;y++){let M=y*1.571+t()*1.1;h.push([...Pn(Math.cos(M),.05+t()*.55,Math.sin(M)),.6+t()*.26])}let f=y=>{let M=0;for(let[v,S,b,x]of h){let E=v*y[0]+S*y[1]+b*y[2];E>.06&&(M+=Math.exp(-c*x/E))}return Math.min(1.35,-Math.log(M+1e-60)/c)},p=y=>1+.018*Math.sin(y[0]*13+1.3)*Math.cos(y[1]*11)+.014*Math.sin(y[2]*17+y[1]*9),d=y=>{let M=f(y)*p(y),v=y[0]*M*i[0],S=y[2]*M*i[2],b=Math.cos(l),x=Math.sin(l);return[r+v*b-S*x,o+y[1]*M*i[1]+u,a+v*x+S*b]},_=y=>{let M=9,v=9;for(let[S,b,x,E]of h){let C=S*y[0]+b*y[1]+x*y[2];if(C>.06){let T=E/C;T<M?(v=M,M=T):T<v&&(v=T)}}return Math.max(0,1-(v-M)*9)},m=new Wi(1,s).attributes.position,g=[];for(let y=0;y<m.count;y++){let M=Pn(m.getX(y),m.getY(y),m.getZ(y)),v=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],S=Pn(M[1]*v[2]-M[2]*v[1],M[2]*v[0]-M[0]*v[2],M[0]*v[1]-M[1]*v[0]),b=[M[1]*S[2]-M[2]*S[1],M[2]*S[0]-M[0]*S[2],M[0]*S[1]-M[1]*S[0]],x=.03,E=[S,b].map(T=>{let D=d(Pn(M[0]+T[0]*x,M[1]+T[1]*x,M[2]+T[2]*x)),O=d(Pn(M[0]-T[0]*x,M[1]-T[1]*x,M[2]-T[2]*x));return[D[0]-O[0],D[1]-O[1],D[2]-O[2]]}),C=d(M);g.push([C,Pn(E[0][1]*E[1][2]-E[0][2]*E[1][1],E[0][2]*E[1][0]-E[0][0]*E[1][2],E[0][0]*E[1][1]-E[0][1]*E[1][0]),Math.max(.42,Math.min(1,.62+(C[1]-o)*.5)),_(M)])}for(let y=0;y<g.length;y+=3){let[M,v,S]=[g[y],g[y+1],g[y+2]];n.tri(M[0],v[0],S[0],M[1],v[1],S[1],[1,1,1],g_,[M[2],v[2],S[2]],[[M[3],0],[v[3],0],[S[3],0]])}return n}var Ns=(n,t,e,i,s,r,o,a=.85)=>{let l=new Wi(1,r).attributes.position,c=[],u=o()*9;for(let h=0;h<l.count;h++){let f=l.getX(h),p=l.getY(h),d=l.getZ(h),_=s*(1+.09*Math.sin(f*5+u)*Math.cos(d*5+u)+.06*Math.sin(p*7+u));c.push([[t+f*_,e+p*_*a,i+d*_],Pn(f,p+.25,d),.55+.45*Math.max(0,Math.min(1,(p+1)/1.5)),[Math.atan2(d,f)*.8,p]])}for(let h=0;h<c.length;h+=3){let[f,p,d]=[c[h],c[h+1],c[h+2]];n.tri(f[0],p[0],d[0],f[1],p[1],d[1],[1,1,1],na,[f[2],p[2],d[2]],[f[3],p[3],d[3]])}return n},Nt=n=>()=>{let t=new Du;return n(t,rn(97)),t.geo()},lp=(n,{L:t=4.6,w:e=1.9,h:i=1.5,caisse:s=[[-2.25,.42],[2.2,.42],[2.28,.72],[2.1,.92],[.95,1],[-1.55,1.04],[-2.2,1],[-2.3,.7]],vitre:r=[[.98,.98],[.42,1.46],[-1.05,1.5],[-1.62,1.03]],toit:o=[[.4,1.45],[.3,1.53],[-.95,1.56],[-1.05,1.49]],r:a=.36,e:l=1.38}={})=>{n.profil(s,e,[1,1,1],Ht,.12),n.profil(r,e*.88,[.16,.22,.3],kn,.22),n.profil(o,e*.74,[1.05,1.05,1.05],Ht,.1);for(let c of[l,-l])for(let u of[e/2-.1,-e/2+.1])n.roue(c,u,a,.26);for(let c of[.62,-.62])n.boite(s[2][0]-.02,.66,c,.06,.16,.34,[1,.96,.8],to,.01),n.boite(s.at(-1)[0]+.02,.74,c,.06,.14,.3,[.85,.12,.1],Dt,.01);n.boite(s[1][0]+.05,.36,0,.14,.2,e*.96,[.25,.26,.28],Dt),n.boite(s[0][0]-.04,.36,0,.14,.2,e*.96,[.25,.26,.28],Dt)},x_=n=>{n.boite(0,.32,0,4.5,.7,1.85,[1,1,1],Ht,.12),n.boite(-.3,1.02,0,2.3,.48,1.6,[.16,.22,.3],kn,.12),n.boite(-.3,1.48,0,1.7,.06,1.4,[1,1,1],Ht,.01),n.boite(0,0,0,3.4,.5,1.9,$i,Dt,.02)},cp=(n,t,e,i,s,r)=>{for(let o=0;o<=e;o++)n.tube(-t/2+t*o/e,0,0,s,i,6,r,Dt)},hp={roc0:[Nt((n,t)=>Cn(n,rn(11),{w:[1,.72,.86]})),Nt((n,t)=>Cn(n,rn(11),{w:[1,.72,.86],fin:1})),190,4200],roc1:[Nt(n=>Cn(n,rn(29),{w:[1,.62,.95],n:8})),Nt(n=>Cn(n,rn(29),{w:[1,.62,.95],n:8,fin:1})),190,4200],roc2:[Nt(n=>Cn(n,rn(53),{w:[.86,.95,.92],n:6})),Nt(n=>Cn(n,rn(53),{w:[.86,.95,.92],n:6,fin:1})),190,4200],amas:[Nt(n=>{let t=rn(7);Cn(n,t,{w:[.62,.5,.58],fin:4});for(let e=0;e<5;e++){let i=e*1.3+.4,s=.55+t()*.25;Cn(n,t,{w:[.26+t()*.16,.2+t()*.14,.26+t()*.12],fin:2,x:Math.cos(i)*s,z:Math.sin(i)*s,ry:i})}}),Nt(n=>{let t=rn(7);Cn(n,t,{w:[.62,.5,.58],fin:1});for(let e=0;e<3;e++){let i=e*2.1;Cn(n,t,{w:[.3,.24,.28],fin:0,x:Math.cos(i)*.6,z:Math.sin(i)*.6})}}),140,1700],falaise:[Nt(n=>{let t=rn(41);for(let e=0;e<6;e++)Cn(n,t,{w:[.34+t()*.12,.85+t()*.5,.36+t()*.1],fin:5,n:6,x:-.85+e*.34,z:(t()-.5)*.22,ry:t()*3});for(let e=0;e<4;e++)Cn(n,t,{w:[.22,.16+t()*.1,.22],fin:2,x:-.8+e*.5,z:.42+t()*.1,ry:t()*3})}),Nt(n=>{let t=rn(41);for(let e=0;e<4;e++)Cn(n,t,{w:[.46,.9+t()*.4,.4],fin:1,n:6,x:-.75+e*.5,z:(t()-.5)*.2})}),260,4200],voiture:[Nt(n=>lp(n)),Nt(x_),130,1500],pickup:[Nt(n=>{lp(n,{caisse:[[-2.55,.5],[2.5,.5],[2.56,.85],[2.4,1.08],[1.1,1.14],[-2.5,1.14],[-2.6,.8]],vitre:[[1.12,1.12],[.68,1.66],[-.42,1.7],[-.5,1.12]],toit:[[.66,1.65],[.56,1.74],[-.36,1.77],[-.42,1.69]],r:.42,e:1.6,w:2}),n.boite(-1.5,1.12,0,1.75,.03,1.5,[.2,.2,.22],Dt,.005)}),Nt(n=>{n.boite(0,.4,0,5,.75,1.95,[1,1,1],Ht,.1),n.boite(.3,1.14,0,1.6,.6,1.7,[.16,.22,.3],kn,.12),n.boite(0,0,0,4,.5,2,$i,Dt,.02)}),130,1500],camion:[Nt(n=>{n.boite(.9,.75,0,2.3,2.5,2.4,[1,1,1],Ht,.2),n.boite(2.35,.7,0,1.2,1.35,2.1,[1,1,1],Ht,.18),n.boite(1.98,2.05,0,.22,.85,2.05,[.16,.22,.3],kn,.04);for(let t of[1.21,-1.21])n.boite(1.3,2.05,t,.95,.75,.05,[.16,.22,.3],kn,.01);n.boite(-1.3,.72,0,3.4,.28,1.2,[.22,.22,.25],Dt),n.boite(2.98,.95,0,.06,.8,1.3,un,Dt,.01);for(let t of[1,-1])n.tube(-.42,.9,t,.1,2.9,8,un,Dt),n.boite(2.98,.8,t*.82,.06,.22,.34,[1,.96,.8],to,.01);for(let t of[2.2,-1.3,-2.3])for(let e of[1,-1])n.roue(t,e,.52,.36)}),Nt(n=>{n.boite(.9,.5,0,2.3,2.7,2.4,[1,1,1],Ht,.2),n.boite(2.4,.5,0,1.2,1.5,2.1,[1,1,1],Ht,.18),n.boite(-1.2,.3,0,3.6,.6,2.2,$i,Dt,.02)}),150,1900],remorque:[Nt(n=>{n.boite(0,1.1,0,11.6,2.75,2.5,[1,1,1],Ht,.07);for(let t=-5;t<6;t++)for(let e of[1.27,-1.27])n.boite(t*1.05,1.25,e,.09,2.45,.05,[.88,.88,.88],Ht,.01);n.boite(0,.82,0,11,.28,1.4,[.22,.22,.25],Dt);for(let t of[-4.6,-3.5])for(let e of[1,-1])n.roue(t,e,.52,.36);n.boite(4.3,0,.8,.14,.9,.14,un,Dt).boite(4.3,0,-.8,.14,.9,.14,un,Dt)}),Nt(n=>n.boite(0,.9,0,11.6,2.95,2.5,[1,1,1],Ht,.06).boite(-4,0,0,2.4,1,2.2,$i,Dt,.02)),170,2200],campingcar:[Nt(n=>{n.profil([[-3.6,.55],[3.4,.55],[3.6,1.2],[3.25,1.55],[2.75,2.5],[2.6,3],[-3.5,3.05],[-3.65,2.8]],2.4,[1,1,1],Ht,.03),n.boite(0,1.25,0,6.6,.3,2.48,[.85,.45,.22],Dt,.02);for(let t of[1.2,-1.2])for(let e of[-2.4,-.9,1.2])n.boite(e,1.85,t,1,.68,.06,[.16,.22,.3],kn,.01);n.va(3.02,1.62,0,0,.46).boite(0,0,0,.08,.95,2,[.16,.22,.3],kn,.01).fin(),n.boite(-1,3.02,0,1.1,.26,.9,[.86,.86,.86],Dt);for(let t of[2.3,-2.2])for(let e of[1.08,-1.08])n.roue(t,e,.44,.3)}),Nt(n=>n.boite(0,.4,0,7.1,2.6,2.4,[1,1,1],Ht,.15).boite(0,1.7,0,6,.6,2.44,[.16,.22,.3],kn,.01)),150,1900],bus:[Nt(n=>{n.boite(0,.5,0,9,2.5,2.45,[1,1,1],Ht,.2);for(let t of[1.23,-1.23])for(let e=0;e<7;e++)n.boite(-3.6+e*1.12,1.7,t,.92,.8,.05,[.16,.22,.3],kn,.01);n.boite(4.5,1.5,0,.06,1.15,2.1,[.16,.22,.3],kn,.01);for(let t of[3,-2.8])for(let e of[1.08,-1.08])n.roue(t,e,.5,.32);n.boite(0,1.3,0,9.03,.12,2.5,$i,Dt,.01)}),Nt(n=>n.boite(0,.4,0,9,2.6,2.45,[1,1,1],Ht,.15).boite(0,1.75,0,8.3,.7,2.5,[.16,.22,.3],kn,.01)),150,1900],tracteur:[Nt(n=>{n.boite(1.1,.85,0,2.1,.95,1.05,[1,1,1],Ht,.14),n.boite(-.55,.85,0,1.4,.7,1.3,[1,1,1],Ht),n.boite(-.55,1.55,0,1.25,1.15,1.25,[.16,.22,.3],kn,.06),n.boite(-.55,2.7,0,1.5,.12,1.5,[1,1,1],Ht,.03),n.tube(1.5,1.8,.3,.07,.85,6,$i,Dt);for(let t of[.95,-.95])n.roue(-.9,t,.92,.5),n.roue(1.55,t*.92,.5,.34)}),Nt(n=>n.boite(.3,.6,0,3.4,1.1,1.3,[1,1,1],Ht).boite(-.55,1.7,0,1.3,1.1,1.3,[.16,.22,.3],kn).boite(-.9,0,0,1.7,1.7,2.2,$i,Dt)),130,1500],bateau:[Nt(n=>{n.va(0,0,0);let t=[[-2.6,.95,1],[-1,1.05,1.15],[.9,1.05,1.2],[2.2,.62,1.35],[3.1,.06,1.55]];for(let e=0;e<4;e++){let[i,s,r]=t[e],[o,a,l]=t[e+1];for(let c of[1,-1]){let u=[i,r,c*s],h=[o,l,c*a],f=[o,0,c*a*.55],p=[i,0,c*s*.62],d=Pn((s-a)/(o-i)*1,-.25,c);c>0?n.quad(p,f,h,u,d,[1,1,1],Ht,[.65,.65,1,1]):n.quad(f,p,u,h,d,[1,1,1],Ht,[.65,.65,1,1])}n.quad([i,r-.28,s*.9],[o,l-.28,a*.9],[o,l-.28,-a*.9],[i,r-.28,-s*.9],[0,1,0],Ti,Dt,.8)}n.quad([-2.6,0,.6],[-2.6,1,.95],[-2.6,1,-.95],[-2.6,0,-.6],[-1,0,0],[.95,.95,.95],Ht),n.boite(.2,.85,0,1,.55,1,Qr,Dt),n.va(.68,1.35,0,0,.4).boite(0,0,0,.05,.5,1.05,[.16,.22,.3],kn,.01).fin(),n.boite(-2.75,.55,0,.35,.75,.4,$i,Dt),n.fin()}),Nt(n=>n.boite(0,.1,0,5,.95,1.9,[1,1,1],Ht,.3).boite(.2,1,0,1,.5,1,Qr,Dt)),150,1700],conteneur:[Nt(n=>{n.boite(0,0,0,6.06,2.6,2.44,[1,1,1],Ht,.05);for(let t=-9;t<=9;t++)for(let e of[1.23,-1.23])n.boite(t*.31,.16,e,.14,2.28,.06,[.82,.82,.82],Ht,.02);for(let t of[.6,-.6])n.boite(3.05,.15,t,.06,2.3,1.08,[.9,.9,.9],Ht,.02),n.boite(3.1,.2,t*.5,.05,2.2,.05,un,Dt,.01)}),Nt(n=>n.boite(0,0,0,6.06,2.6,2.44,[1,1,1],Ht,.05)),160,2200],caisse:[Nt(n=>{n.boite(0,0,0,1.3,1.25,1.3,[1,1,1],Ht,.03);for(let t of[1,-1]){for(let e of[.02,1.07])n.boite(0,e,t*.66,1.34,.16,.06,[.82,.82,.82],Ht,.02),n.boite(t*.66,e,0,.06,.16,1.34,[.82,.82,.82],Ht,.02);n.va(0,.62,t*.66,0,.75).boite(0,-.07,0,1.45,.14,.05,[.85,.85,.85],Ht,.02).fin()}}),Nt(n=>n.boite(0,0,0,1.3,1.25,1.3,[1,1,1],Ht,.06)),70,420],tonneau:[Nt(n=>{n.tube(0,0,0,.36,.5,10,[1,1,1],Ht,.44,0).tube(0,.5,0,.44,.5,10,[1,1,1],Ht,.37);for(let t of[.18,.78])n.tube(0,t,0,.435,.07,10,un,Dt,.435,0)}),Nt(n=>n.tube(0,0,0,.42,1,6,[1,1,1])),60,380],lampadaire:[Nt(n=>{n.tube(0,0,0,.22,.35,8,[.24,.25,.28],Dt,.13).tube(0,.3,0,.09,5.6,7,[.24,.25,.28],Dt,.06),n.va(0,5.75,0,0,.18).boite(.75,0,0,1.6,.09,.09,[.24,.25,.28],Dt).fin(),n.boite(1.5,5.86,0,.75,.15,.3,[.24,.25,.28],Dt),n.boite(1.5,5.8,0,.62,.07,.24,[1,.93,.72],to,.01)}),Nt(n=>n.boite(0,0,0,.14,5.8,.14,[.24,.25,.28],Dt,.01).boite(1.1,5.8,0,1.6,.16,.28,[1,.93,.72],to,.01)),170,1100],poteau:[Nt(n=>{n.tube(0,0,0,.17,8.6,7,fs,Dt,.12);for(let t of[7.4,8.1]){n.boite(0,t,0,.12,.14,2.3,fs,Dt);for(let e of[-1,-.5,.5,1])n.tube(0,t+.14,e,.05,.16,5,[.55,.75,.72],Dt)}}),Nt(n=>n.boite(0,0,0,.2,8.6,.2,fs,Dt,.01).boite(0,7.6,0,.12,.2,2.2,fs,Dt,.01)),170,1100],grillage:[Nt(n=>{cp(n,5.12,2,2.25,.045,un),n.boite(0,2.17,0,5.12,.06,.06,un,Dt,.01),n.quad([-2.56,.05,0],[2.56,.05,0],[2.56,2.2,0],[-2.56,2.2,0],[0,0,1],un,Iu,1,[[0,0],[5.12,0],[5.12,2.2],[0,2.2]])}),Nt(n=>n.quad([-2.56,0,0],[2.56,0,0],[2.56,2.2,0],[-2.56,2.2,0],[0,0,1],un,Iu,1,[[0,0],[5.12,0],[5.12,2.2],[0,2.2]])),120,460],cloture:[Nt(n=>{for(let t=0;t<4;t++)n.boite(-2.5+t*1.66,0,0,.16,1.25,.16,[1,1,1],Ht,.03);for(let t of[.42,.88])n.boite(0,t,.1,5.1,.15,.06,[.94,.94,.94],Ht,.02)}),Nt(n=>{n.boite(0,.82,0,5.1,.2,.08,[1,1,1],Ht,.01).boite(0,.4,0,5.1,.16,.08,[1,1,1],Ht,.01);for(let t of[-2.4,0,2.4])n.boite(t,0,0,.16,1.2,.16,[1,1,1],Ht,.01)}),100,650],rambarde:[Nt(n=>{cp(n,4.9,4,1.05,.04,[.75,.75,.78]);for(let t of[.5,1.02])n.boite(0,t,0,5,.07,.07,[1,1,1],Ht,.02)}),Nt(n=>n.boite(0,.95,0,5,.12,.08,[1,1,1],Ht,.01).boite(0,.45,0,5,.07,.06,[1,1,1],Ht,.01)),90,420],haie:[Nt(n=>{let t=rn(3);for(let e=0;e<9;e++)Ns(n,-2.1+e*.53,.62+t()*.06,(t()-.5)*.16,.56+t()*.06,1,t,1.02)}),Nt(n=>n.boite(0,0,0,5,1.2,1,[1,1,1],na,.25)),110,900],buisson:[Nt(n=>{let t=rn(15);for(let[e,i,s,r]of[[0,.62,0,.78],[.72,.46,.2,.56],[-.66,.44,.34,.58],[-.14,.4,-.7,.56],[.42,.36,.74,.48]])Ns(n,e,i,s,r,2,t)}),Nt(n=>{let t=rn(15);Ns(n,0,.6,0,.9,1,t),Ns(n,.6,.4,.3,.6,0,t)}),90,1300],tente:[Nt(n=>{n.profil([[-1.9,0],[1.9,0],[0,2.25]],4.2,[1,1,1],Ht),n.quad([0,0,2.115],[.9,0,2.115],[.02,1.75,2.115],[0,1.75,2.115],[0,0,1],[.12,.1,.1],Dt).quad([-.9,0,2.115],[0,0,2.115],[0,1.75,2.115],[-.02,1.75,2.115],[0,0,1],[.12,.1,.1],Dt),n.boite(0,2.2,0,.09,.09,4.4,[.85,.85,.85],Ht,.02)}),Nt(n=>n.profil([[-1.9,0],[1.9,0],[0,2.25]],4.2,[1,1,1],Ht)),110,1e3],auvent:[Nt(n=>{for(let[i,s]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])n.tube(i,0,s,.05,2.3,6,un,Dt);let t=[0,3.15,0],e=[[-1.8,2.25,-1.8],[1.8,2.25,-1.8],[1.8,2.25,1.8],[-1.8,2.25,1.8]];e.forEach((i,s)=>{let r=e[(s+1)%4],o=Pn((i[0]+r[0])/2,2,(i[2]+r[2])/2);n.tri(r,i,t,o,o,o,s%2?[1,1,1]:[.94,.94,.94],Ht),n.quad([r[0],1.98,r[2]],[i[0],1.98,i[2]],i,r,Pn(o[0],0,o[2]),Qr,Dt)})}),Nt(n=>n.tube(0,2.1,0,2.3,1,4,[1,1,1],Ht,.05)),110,900],table:[Nt(n=>{n.boite(0,.72,0,1.9,.07,.8,Ti,Dt,.02);for(let t of[.72,-.72])n.boite(0,.42,t,1.9,.06,.28,Ti,Dt,.02);for(let t of[-.65,.65])for(let e of[1,-1])n.va(t,0,e*.32,0,0,-e*.5).boite(0,0,0,.08,.82,.08,fs,Dt,.02).fin()}),Nt(n=>n.boite(0,.66,0,1.9,.12,.8,Ti,Dt,.01).boite(0,.38,0,1.9,.08,1.7,Ti,Dt,.01)),60,330],banc:[Nt(n=>{n.boite(0,.42,0,1.7,.07,.42,Ti,Dt,.02),n.boite(0,.62,-.22,1.7,.34,.06,Ti,Dt,.02);for(let t of[-.7,.7])n.boite(t,0,-.02,.08,.44,.4,$i,Dt,.02)}),Nt(n=>n.boite(0,.3,0,1.7,.2,.42,Ti,Dt,.01).boite(0,.5,-.2,1.7,.4,.06,Ti,Dt,.01)),50,280],foin:[Nt(n=>{n.va(0,.72,0,0,Math.PI/2).tube(0,-.7,0,.72,1.4,14,[.93,.76,.36],Dt);for(let t of[-.4,0,.4])n.tube(0,t-.02,0,.735,.05,14,[.72,.55,.25],Dt,.735,0);n.quad([0,-.701,0],[0,-.701,0],[0,-.701,0],[0,-.701,0],[0,-1,0],[.8,.63,.28],Dt);for(let t=0;t<14;t++){let e=t/14*6.283,i=(t+1)/14*6.283,s=[0,-1,0];n.tri([0,-.7,0],[Math.cos(e)*.72,-.7,Math.sin(e)*.72],[Math.cos(i)*.72,-.7,Math.sin(i)*.72],s,s,s,[.8,.63,.28],Dt)}n.fin()}),Nt(n=>n.boite(0,0,0,1.4,1.4,1.4,[.93,.76,.36],Dt,.35)),80,800],benne:[Nt(n=>{n.profil([[-1,.15],[1,.15],[1.12,1.25],[-1.12,1.25]],1.3,[1,1,1],Ht),n.va(-.02,1.24,0,0,.05).boite(0,0,0,2.28,.07,1.36,[.2,.21,.23],Dt,.02).fin();for(let t of[-.6,0,.6])for(let e of[.66,-.66])n.boite(t,.25,e,.08,.9,.05,[.85,.85,.85],Ht,.01)}),Nt(n=>n.boite(0,.1,0,2.1,1.2,1.3,[1,1,1],Ht,.05)),70,450],cuve:[Nt(n=>{n.tube(0,.5,0,1.6,4.2,18,[1,1,1],Ht,1.6,0).tube(0,4.7,0,1.6,.55,18,[1,1,1],Ht,.5);for(let t of[1.2,2.6,4])n.tube(0,t,0,1.63,.1,18,un,Dt,1.63,0);for(let t of[.6,2.2,3.8,5.4])n.boite(Math.cos(t)*1.3,0,Math.sin(t)*1.3,.2,.6,.2,un,Dt);for(let t=0;t<10;t++)n.boite(1.68,.7+t*.42,0,.05,.05,.5,un,Dt,.01)}),Nt(n=>n.tube(0,0,0,1.6,5,9,[1,1,1],Ht,1.5)),150,2e3],foodtruck:[Nt(n=>{n.boite(-.5,.55,0,4.6,2.35,2.2,[1,1,1],Ht,.14),n.profil([[1.7,.55],[2.95,.55],[3,1.25],[2.6,1.45],[2.1,2.45],[1.7,2.5]],2.1,[1,1,1],Ht,.03),n.va(2.4,1.5,0,0,.46).boite(0,0,0,.06,.95,1.8,[.16,.22,.3],kn,.01).fin(),n.boite(-.6,1.45,1.1,2.6,.95,.06,[.2,.16,.14],Dt,.01),n.va(-.6,2.42,1.12,0,0,.35).boite(0,0,.5,2.8,.06,1,[.92,.3,.25],Dt,.01).fin(),n.boite(-.6,1.35,1.25,2.8,.07,.35,un,Dt,.01);for(let t of[2,-1.9])for(let e of[.95,-.95])n.roue(t,e,.42,.28)}),Nt(n=>n.boite(0,.4,0,5.8,2.4,2.2,[1,1,1],Ht,.14).boite(-.6,1.4,0,2.6,1,2.26,[.2,.16,.14],Dt,.01)),140,1500],statue:[Nt(n=>{n.boite(0,0,0,1.7,.5,1.7,[1,1,1],Ht),n.boite(0,.5,0,1.25,.75,1.25,[.95,.95,.95],Ht),n.tube(0,1.25,0,.42,1.1,10,[1,1,1],Ht,.3).tube(0,2.3,0,.36,.85,10,[1,1,1],Ht,.46);let t=rn(9);n.va(0,3.5,0),Ns(n,0,0,0,.32,1,t,1.1),n.fin(),n.S.forEach((e,i)=>{e===na&&(n.S[i]=Ht)})}),Nt(n=>n.boite(0,0,0,1.5,1.2,1.5,[1,1,1],Ht).boite(0,1.2,0,.8,2.4,.8,[1,1,1],Ht,.2)),110,1e3],sucre:[Nt(n=>{let t=[];for(let e=0;e<=13;e++){let i=e/13;t.push(i<.62?[0,i/.62*2.5]:[.55-Math.cos((i-.62)/.38*3.3)*.55,2.5+Math.sin((i-.62)/.38*3.3)*.55])}for(let e=0;e<13;e++){let[i,s]=[t[e],t[e+1]],r=Math.hypot(s[0]-i[0],s[1]-i[1]);n.va(i[0],i[1],0,0,-Math.atan2(s[0]-i[0],s[1]-i[1])).tube(0,0,0,.17,r+.04,8,e%2?[.9,.16,.18]:Qr,Dt).fin()}}),Nt(n=>n.boite(0,0,0,.3,2.9,.3,[.95,.5,.5],Dt).boite(.5,2.8,0,1.2,.3,.3,[.95,.5,.5],Dt)),90,650],fete:[Nt(n=>{let t=rn(21);n.tube(0,0,0,.28,1,7,fs,Dt,.2);for(let e=0;e<5;e++){let i=2.3-e*.43;n.tube(0,.8+e*1.15,0,i,1.75,12,[.16,.42,.24],na,i*.25,0)}for(let e=0;e<26;e++){let i=e/26,s=2.2-i*1.85,r=e*2.4;n.va(Math.cos(r)*s*.86,1.15+i*5,Math.sin(r)*s*.86).boite(0,0,0,.22,.22,.22,[[1,.82,.3],[.95,.25,.25],[.3,.65,1]][e%3],to,.06).fin()}n.boite(0,6.6,0,.5,.5,.12,[1,.85,.3],to,.1)}),Nt(n=>n.tube(0,.6,0,2.2,6,7,[.16,.42,.24],na,.1)),150,1700],cactus:[Nt(n=>{let t=[.36,.56,.32],e=(i,s,r,o,a)=>{n.tube(i,r,s,a,o,9,t,Dt,a*.96,0).tube(i,r+o,s,a*.96,a*.7,9,t.map(l=>l*1.1),Dt,a*.3)};e(0,0,0,3,.32);for(let[i,s,r]of[[1,1.1,1.1],[-1,1.6,.85]])n.va(0,s,0,0,-i*1.5708).tube(0,0,0,.2,.75,8,t,Dt).fin(),e(i*.75,0,s-.1,r,.2)}),Nt(n=>n.boite(0,0,0,.55,3.2,.55,[.36,.56,.32],Dt,.12).boite(0,1.2,0,1.9,.4,.4,[.36,.56,.32],Dt,.1)),110,900],joshua:[Nt(n=>{let t=rn(33),e=[.5,.4,.3],i=(s,r,o,a,l,c,u,h)=>{let f=Math.cos(a)*Math.sin(l),p=Math.cos(l),d=Math.sin(a)*Math.sin(l);n.pile.push(n.m.clone()),n.m.multiply(new we().compose(new F(s,r,o),new an().setFromUnitVectors(new F(0,1,0),new F(f,p,d)),new F(1,1,1))),n.tube(0,0,0,u,c,6,e,Dt,u*.78),n.fin();let _=[s+f*c,r+p*c,o+d*c];if(h>1)return Ns(n,_[0],_[1]+.15,_[2],.52+t()*.14,1,t,.8);for(let m=0;m<2+(h===0?1:0);m++)i(..._,a+m*2.2+t(),.35+t()*.5,c*.72,u*.75,h+1)};i(0,-.1,0,0,.08,2,.26,0)}),Nt(n=>{let t=rn(33);n.boite(0,0,0,.4,2.6,.4,[.5,.4,.3],Dt);for(let[e,i,s]of[[.8,3.6,.3],[-.8,3.4,.5],[.1,4.2,-.8],[-.2,3.2,-.2]])Ns(n,e,i,s,.8,0,t)}),120,1500],mort:[Nt(n=>{let t=[.44,.36,.3],e=rn(5),i=(s,r,o,a,l,c,u,h)=>{let f=Math.cos(a)*Math.sin(l),p=Math.cos(l),d=Math.sin(a)*Math.sin(l);n.pile.push(n.m.clone()),n.m.multiply(new we().compose(new F(s,r,o),new an().setFromUnitVectors(new F(0,1,0),new F(f,p,d)),new F(1,1,1))),n.tube(0,0,0,u,c,6,t,Dt,u*.6),n.fin();let _=[s+f*c,r+p*c,o+d*c];if(!(h>2))for(let m=0;m<3-(h>1?1:0);m++)i(..._,a+m*2.1+e(),.4+e()*.5,c*.66,u*.58,h+1)};i(0,-.1,0,0,.06,2.3,.24,0)}),Nt(n=>n.boite(0,0,0,.3,3.4,.3,[.44,.36,.3],Dt).boite(.3,3,0,2,.16,.16,[.44,.36,.3],Dt)),100,900],gravats:[Nt(n=>{let t=rn(17);for(let e=0;e<9;e++){let i=e*2.4,s=Math.sqrt(e)*.42;n.va(Math.cos(i)*s,-.05,Math.sin(i)*s,t()*6,t()*.7-.35,t()*.7-.35).boite(0,0,0,.5+t()*.6,.3+t()*.4,.4+t()*.4,[1,1,1],Ht,.06).fin()}}),Nt(n=>n.boite(0,-.1,0,2,.7,1.8,[1,1,1],Ht,.3)),70,480],dino:[Nt(n=>{let t=rn(8),e=[1,1,1];n.va(0,1.9,0);for(let[i,s,r,o,a]of[[0,.1,0,1.25,.86],[-1.2,0,0,1.05,.8],[1.25,.15,0,1,.85],[2.25,.3,0,.72,.9]])Ns(n,i,s,r,o,2,t,a);n.fin(),n.S.forEach((i,s)=>{n.S[s]=Ht});for(let[i,s]of[[-1.3,.7],[-1.3,-.7],[1.1,.7],[1.1,-.7]])n.tube(i,0,s,.34,1.6,9,e,Ht,.42);n.va(-1.9,1.8,0,0,1.9).tube(0,0,0,.5,2.4,9,e,Ht,.06).fin(),n.va(1.95,2.35,0,0,.35).tube(0,0,0,.9,.16,12,[.86,.8,.72],Ht,1.05).fin();for(let i of[.35,-.35])n.va(2.45,2.65,i,0,-.9).tube(0,0,0,.12,1,7,Qr,Dt,.01).fin();n.va(2.95,2.35,0,0,-.7).tube(0,0,0,.1,.42,7,Qr,Dt,.01).fin()}),Nt(n=>n.boite(0,.6,0,4.4,2,1.8,[1,1,1],Ht,.5)),130,1400],clim:[Nt(n=>{n.boite(0,0,0,2.1,1.05,1.5,[.78,.8,.83],Dt,.06),n.tube(0,1.05,0,.55,.12,12,[.35,.37,.4],Dt).tube(0,1.1,0,.42,.09,10,[.16,.17,.19],Dt);for(let t of[.76,-.76])for(let e=0;e<4;e++)n.boite(0,.2+e*.19,t,1.7,.07,.03,[.45,.47,.5],Dt,.01)}),Nt(n=>n.boite(0,0,0,2.1,1.1,1.5,[.78,.8,.83],Dt,.05)),90,900],bouche:[Nt(n=>{n.tube(0,0,0,.32,1,9,un,Dt).tube(0,1,0,.5,.28,9,un,Dt,.2),n.boite(1.1,0,.2,.7,.5,.7,[.6,.62,.66],Dt,.04)}),Nt(n=>n.boite(0,0,0,.6,1.2,.6,un,Dt,.05)),80,600],verriere:[Nt(n=>{n.boite(0,0,0,2.6,.35,1.8,[.85,.86,.88],Dt,.04),n.profil([[-1.2,.35],[1.2,.35],[0,.95]],1.6,[.42,.62,.78],kn)}),Nt(n=>n.boite(0,0,0,2.6,.7,1.8,[.42,.62,.78],kn,.2)),90,800],edicule:[Nt(n=>{n.boite(0,0,0,3,2.5,2.6,[1,1,1],Ht,.04),n.boite(0,2.45,0,3.3,.16,2.9,[.86,.86,.86],Ht,.03),n.boite(1.51,0,0,.06,2.05,.98,[.4,.3,.24],Dt,.01),n.boite(1.56,.95,.34,.05,.06,.12,un,Dt,.01)}),Nt(n=>n.boite(0,0,0,3,2.6,2.6,[1,1,1],Ht,.04)),120,1500],cheminee:[Nt(n=>{n.boite(0,0,0,.85,3.6,.85,[1,1,1],Ht,.03),n.boite(0,3.5,0,1.05,.18,1.05,[.85,.85,.85],Ht,.03),n.tube(0,3.65,0,.2,.35,7,[.45,.3,.24],Dt)}),Nt(n=>n.boite(0,0,0,.9,3.7,.9,[1,1,1],Ht,.03)),120,1200],rail:[Nt(n=>{for(let t=0;t<7;t++)n.boite(-2.2+t*.73,0,0,.22,.1,1.7,fs,Dt,.02);for(let t of[.55,-.55])n.boite(0,.1,t,5.1,.12,.08,un,Dt,.02)}),Nt(n=>{n.boite(0,0,0,5,.06,1.6,fs,Dt,.01);for(let t of[.55,-.55])n.boite(0,.06,t,5.1,.12,.1,un,Dt,.01)}),60,420],wagon:[Nt(n=>{n.profil([[-.75,.45],[.75,.45],[.98,1.3],[-.98,1.3]],1.15,[.42,.44,.48],Dt),n.boite(0,1.24,0,1.75,.05,.98,[.16,.14,.13],Dt,.01);for(let t of[.5,-.5])for(let e of[.5,-.5])n.roue(t,e,.24,.1);n.boite(0,.3,0,1.5,.16,.9,fs,Dt,.02)}),Nt(n=>n.boite(0,.2,0,1.8,1.1,1.15,[.42,.44,.48],Dt,.05)),60,380],echaf:[Nt(n=>{let t=[1,1,1];for(let e of[-2.3,2.3])for(let i of[-.75,.75])n.boite(e,0,i,.1,4.2,.1,t,Ht,.01);for(let e of[2,4])n.boite(0,e,0,4.9,.09,1.7,Ti,Dt,.01);for(let e of[.75,-.75])for(let i of[.1,2.1])n.va(0,i,e,0,.4).boite(0,.9,0,4.7,.07,.06,t,Ht,.01).fin()}),Nt(n=>{for(let t of[-2.3,2.3])n.boite(t,0,0,.12,4.2,1.6,[1,1,1],Iu,.01);n.boite(0,4,0,4.9,.1,1.7,Ti,Dt,.01).boite(0,2,0,4.9,.1,1.7,Ti,Dt,.01)}),90,700],tapis:[Nt(n=>{n.boite(0,.85,0,5.1,.16,1.5,[.2,.2,.22],Dt,.05);for(let t of[.8,-.8])n.boite(0,.78,t,5.1,.32,.1,[1,1,1],Ht,.02);for(let t of[-2,0,2])for(let e of[.65,-.65])n.boite(t,0,e,.14,.82,.14,un,Dt,.01)}),Nt(n=>n.boite(0,.7,0,5.1,.35,1.7,[1,1,1],Ht,.02)),70,420],bananeG:[Nt(n=>{for(let e=0;e<9;e++){let i=-.95+e*1.9/9,s=-.95+(e+1)*1.9/9,r=3.1,o=h=>[Math.sin(h)*r,3.5-Math.cos(h)*r],a=o(i),l=o(s),c=h=>.62*Math.sqrt(Math.max(.05,1-(h/1.02)**2)),u=Math.hypot(l[0]-a[0],l[1]-a[1]);n.va(a[0],a[1],0,0,-Math.atan2(l[0]-a[0],l[1]-a[1])).tube(0,0,0,c(i),u,6,e===0||e===8?[.45,.36,.16]:[1,.84,.26],Dt,c(s),0).fin()}}),Nt(n=>n.boite(0,.2,0,3.4,1,1,[1,.84,.26],Dt,.3).boite(2,.7,0,.8,1.4,.8,[1,.84,.26],Dt,.2).boite(-2,.7,0,.8,1.4,.8,[1,.84,.26],Dt,.2)),110,900],mur:[Nt(n=>n.boite(0,0,0,5,2.4,.35,[1,1,1],Ht,.05)),Nt(n=>n.boite(0,0,0,5,2.4,.35,[1,1,1],Ht,.01)),60,700]},up={falaise:Nt(n=>{let t=rn(41);for(let e=0;e<3;e++)Cn(n,t,{w:[.55,.9+t()*.4,.42],fin:0,n:6,x:-.65+e*.65})}),roc0:Nt(n=>Cn(n,rn(11),{w:[1,.72,.86],fin:0})),roc1:Nt(n=>Cn(n,rn(29),{w:[1,.62,.95],n:8,fin:0})),roc2:Nt(n=>Cn(n,rn(53),{w:[.86,.95,.92],n:6,fin:0})),amas:Nt(n=>Cn(n,rn(7),{w:[.7,.4,.65],fin:0}))};function dp({U:n,COM:t,sur:e,enM:i,tel:s,logiciel:r},o){var S;let a=new sn,l=/^(roc|falaise|amas|conteneur|remorque|cuve|camion|bus|campingcar|foodtruck|voiture|pickup|buisson|haie|cactus|joshua|fete|dino|tente|auvent|bateau|mort|tracteur)/,c=r||s,u=new Oe({uniforms:n,defines:r?{}:{FIN:1},side:Qe,vertexShader:t+`attribute vec3 teinte;attribute float sorte,occ;attribute vec2 tex;attribute vec4 ic;varying vec3 vN,vC,vI;varying vec2 vT;varying float vS,vO;varying float vB;uniform vec3 uCible;uniform float uVoir;
float cache(vec3 o,float r){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=o-cameraPosition;float D=length(a),t=dot(p,a)/(D*D);if(D>300.||t<-.1||t>.80)return 1.;return max(smoothstep(.68,.80,t),smoothstep(r+D*(.06+.16*t),r*1.4+D*(.09+.20*t),length(p-a*t)));}
void main(){vec3 o=instanceMatrix[3].xyz;float ef=cache(o,length(instanceMatrix[0].xyz));if(ef<.02){gl_Position=vec4(2.,2.,2.,1.);return;}vec4 p=instanceMatrix*vec4(position*ef,1.);mat3 r=mat3(instanceMatrix);vec3 e2=vec3(dot(r[0],r[0]),dot(r[1],r[1]),dot(r[2],r[2]));vN=normalize(r*(normal/e2));vC=teinte;vI=ic.rgb;vB=ic.a;vS=sorte;vO=occ;vT=tex;vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+`uniform vec3 uTe;uniform float uNuit;uniform sampler2D tD,tF;varying vec3 vN,vC,vI;varying vec2 vT;varying float vS,vO,vB;
void main(){vec3 e=cameraPosition-vP;float d=length(e);vec3 v=e/d,n=normalize(vN);if(dot(n,v)<0.&&vS>5.5)n=-n;vec3 s=normalize(vec3(uSol.x,max(uSol.y,.42),uSol.z));float w=clamp((dot(n,s)+.18)/1.18,0.,1.),lu=.50+.17*n.y+.60*w;vec3 c;
if(vS<.5)c=vC*vI;else if(vS<1.5)c=vC;
else if(vS<2.5){vec3 r=reflect(-v,n);c=mix(vC,vec3(.72,.86,.98),.25+.45*smoothstep(-.1,.7,r.y));lu=.62+.4*w;}
else if(vS<3.5){c=vC;lu=mix(1.02,1.6,uNuit);}
else if(vS<4.5){float ar=vT.x;c=vI;
#ifdef FIN
vec3 q=vP*.11;vec3 b=abs(n);b/=b.x+b.y+b.z;float t1=texture2D(tD,q.zy).b*b.x+texture2D(tD,q.xz).b*b.y+texture2D(tD,q.xy).b*b.z,t2=texture2D(tD,q.zy*.27).b*b.x+texture2D(tD,q.xz*.27).b*b.y+texture2D(tD,q.xy*.27).b*b.z;float pr=1.-smoothstep(120.,420.,d);c*=1.+(t1-.5)*.62*pr+(t2-.5)*.75;c*=1.-.10*smoothstep(.4,.5,abs(fract(vP.y*.34+t2*1.1)-.5))*b.y*0.-.13*pr*smoothstep(.40,.5,abs(fract(vP.y*.30+t2*1.6)-.5))*(1.-b.y);
#endif
c*=mix(vec3(.86,.88,.98),vec3(1.10,1.06,1.0),clamp(n.y*.6+.5,0.,1.));c+=ar*ar*.13*vec3(1.,.97,.92)*(.4+.6*w);
float dessus=smoothstep(.42,.72,n.y);if(vB>.75)c=mix(c,vec3(.97,.98,1.02),smoothstep(.30,.56,n.y));else if(vB>.25)c=mix(c,vec3(.40,.52,.20),dessus*.62);else if(vB>.05)c=mix(c,vec3(.86,.66,.40),dessus*.45);}
else if(vS<5.5){float l=.5;
#ifdef FIN
l=texture2D(tF,vT*.6).r;
#endif
c=vI;float sn=step(.75,vB);c=mix(c*vec3(.72,.82,.78),c*vec3(1.16,1.12,.95),clamp(n.y*.45+.5,0.,1.)*.6+vO*.4);c=mix(c,vec3(.97,.99,1.03),sn*smoothstep(.0,.42,n.y+(l-.5)*.5));c*=1.+(l-.5)*.5*(1.-sn*.6);}
else{vec2 q=vT*vec2(5.5);float a=abs(fract(q.x+q.y)-.5),b=abs(fract(q.x-q.y)-.5);if(max(a,b)<.5-min(.32,.07+d*.0016))discard;c=vC;}
if(vS<1.5&&vB>.75)c=mix(c,vec3(.96,.98,1.02),smoothstep(.80,.96,n.y)*.92);
c*=lu*mix(.62,1.,vO);if(vS>2.5&&vS<3.5)gl_FragColor=vec4(loin(mix(c*uTe,c,uNuit),d),1.);else gl_FragColor=vec4(loin(c*uTe,d),1.);}`}),h={};for(let b of o)hp[b[0]]&&(!c||l.test(b[0]))&&(h[S=b[0]]??(h[S]=[])).push(b);let f=[],p=new an,d=new Mi,_=new we,m=new F,g=new F,y=new ye;for(let b in h){let[x,E,C,T]=hp[b],D=h[b],O=D.map(([,G,$,k,Z=0,Y,et=1,xt=0,Et=0],Zt)=>{let[rt,ft]=i(G,$),vt=e(rt,ft),Ft=/^(roc|falaise|amas)/.test(b),wt=k*(Ft?.55:1),qt=0,fe=0;if(!Ft&&!/lampadaire|poteau|cactus|joshua|fete|cuve|statue|mort|clim|bouche|verriere|edicule|cheminee/.test(b)){let Q=(e(rt+1.2,ft)-e(rt-1.2,ft))/2.4,ht=(e(rt,ft+1.2)-e(rt,ft-1.2))/(2*1.2);qt=Math.atan(Math.max(-.45,Math.min(.45,ht))),fe=-Math.atan(Math.max(-.45,Math.min(.45,Q)))}Ft&&(vt-=k*.16),p.setFromEuler(d.set(-0,0,0));let B=new an().setFromEuler(new Mi(-qt,0,-fe)),j=new an().setFromAxisAngle(new F(0,1,0),Z);return _.compose(m.set(rt,vt+xt,ft),B.multiply(j),g.set(k,k*et,k)),y.set("#"+(Y||"ffffff")),{x:rt,y:vt,z:ft,m:_.elements.slice(),c:[y.r,y.g,y.b,Et]}}),I=c?[up[b]?up[b]():E()]:[x(),E()],z=I.map(G=>{let $=new Vi(G,u,D.length);return G.setAttribute("ic",new oi(new Float32Array(D.length*4),4)),$.count=0,$.frustumCulled=!1,a.add($),$});f.push({I:O,E:z,d1:C,d2:c?Math.min(b==="falaise"?900:/^roc/.test(b)?650:480,T):T})}let M=new F(1e9,0,0),v=1;return{g:a,sobre(){v=.45,M.set(1e9,0,0)},maj(b){if(!(M.distanceToSquared(b)<220)){M.copy(b);for(let{I:x,E,d1:C,d2:T}of f){let D=E.map(()=>0);for(let O of x){let I=Math.hypot(O.x-b.x,O.y-b.y,O.z-b.z);if(I>T*v&&(T<4e3||c))continue;let z=E.length>1&&I>C*v?1:0,G=E[z],$=D[z]++;G.instanceMatrix.array.set(O.m,$*16),G.geometry.attributes.ic.array.set(O.c,$*4)}E.forEach((O,I)=>{O.count=D[I],O.visible=D[I]>0,O.instanceMatrix.needsUpdate=O.geometry.attributes.ic.needsUpdate=!0})}}}}}var fp=n=>()=>(n=n*16807%2147483647)/2147483647;function pp({COM:n,UT:t,H:e,N:i,L:s,tel:r}){let o=new cs(e,i,i,us,On);o.needsUpdate=!0;let a=n+`precision highp float;uniform sampler2D tH,tS1,tS2,tB,tI,tL,tA;uniform vec3 uSo,uCi,uPS,uPT,uPR,uPN;uniform vec2 uC;uniform float uNuit,uPas,uNb,uRay,uTrou,uL,uHa;varying vec3 vC;
float hh(vec2 p){p=(p+uL*.5)*(${i.toFixed(1)}/uL)-.5;p=clamp(p,0.,${(i-1.01).toFixed(2)});ivec2 i=ivec2(p);vec2 f=p-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 lum(vec3 a,float so,float ci){vec3 c=pow(max(a,0.),vec3(2.2))*(uSo*so+uCi*ci)*1.25*mix(vec3(1.),vec3(.50,.64,1.0),uNuit);c=c*(1.+c*.2)/(1.+c*.75)*.87;return pow(c,vec3(1./2.2));}
`,l=n+"varying vec3 vC;void main(){float d=distance(cameraPosition,vP);gl_FragColor=vec4(loin(vC,d),1.);}",c=`float n=uNb;vec2 g=vec2(mod(float(gl_InstanceID),n),floor(float(gl_InstanceID)/n))-n*.5;vec2 ce=floor(uC/uPas)+g,r=h2(ce),r2=h2(ce+71.7),w=(ce+r)*uPas;float dc=distance(w,uC),fo=(1.-smoothstep(uRay*.70,uRay,dc))*smoothstep(uTrou*.55,uTrou+.01,dc+.02);vec2 u=vec2(w.x/uL+.5,.5-w.y/uL);
gl_Position=vec4(2.,2.,2.,1.);vC=vec3(0.);vP=vec3(0.);if(fo<.02||abs(w.x)>uL*.49||abs(w.y)>uL*.49)return;vec3 a=textureLod(tS1,u,0.).rgb,b=textureLod(tS2,u,0.).rgb;float sd=(textureLod(tB,vec2(min(u.x*.5,.4995),u.y),0.).r-.5)*24.,ro=textureLod(tB,vec2(max(.5+u.x*.5,.5005),u.y),0.).r;if(sd>-.7||ro>.47)return;`,u=(v,S,b,x,E)=>{let C=[],T=[],D=fp(E);for(let I=0;I<v;I++){let z=D()*6.28,G=Math.sqrt(D())*b,$=Math.cos(z)*G,k=Math.sin(z)*G,Z=D()*6.28,Y=Math.cos(Z),et=Math.sin(Z),xt=.55+D()*.6,Et=.18+D()*.42,Zt=x*(.75+D()*.5),rt=D(),ft=(vt,Ft)=>{let wt=Et*vt*vt,qt=Zt*(1-Math.pow(vt,1.8))*Ft;C.push($+Y*wt-et*qt,xt*vt*(1-Et*.22*vt),k+et*wt+Y*qt),T.push(vt,rt)};for(let vt=0;vt<S;vt++){let Ft=vt/S,wt=(vt+1)/S;ft(Ft,-1),ft(Ft,1),ft(wt,1),vt<S-1&&(ft(Ft,-1),ft(wt,1),ft(wt,-1))}}let O=new Si;return O.setAttribute("position",new ce(C,3)),O.setAttribute("t",new ce(T,2)),O},h=(v,S,b,x)=>{v.instanceCount=b.nb*b.nb;let E={...t,tH:{value:o},uC:{value:new Qt},uPas:{value:b.pas},uNb:{value:b.nb},uRay:{value:b.pas*b.nb*.49},uTrou:{value:b.trou||0},uHa:{value:b.ha||1}},C=new Ce(v,new Oe({uniforms:E,defines:{FIN:1},vertexShader:a+S,fragmentShader:l,side:x?Qe:wi}));return C.frustumCulled=!1,C.userData.u=E,C},f=`attribute vec2 t;void main(){${c}
float he=max(0.,1.-a.r-a.g-a.b-b.r-b.g-b.b),k=smoothstep(.40,.80,he+(r2.x-.5)*.45);bool sec=false;if(k<.05){if(a.g>.75&&r2.y>.965){k=.85;sec=true;}else if(a.r>.8&&r2.y>.988){k=.8;sec=true;}else return;}
float y=hh(w),mo=.62+.55*fract(sin(dot(floor(w*.11),vec2(12.9,78.2)))*43758.5)*.5+.35*sin(w.x*.09+sin(w.y*.13)*2.)*sin(w.y*.07)+.12,s=(.70+r2.x*.65)*k*fo*clamp(mo,.45,1.35)*uHa,an=r.x*6.283,c=cos(an),q=sin(an);vec3 p=position*vec3(1.,s,1.);p.xz*=mix(.6,1.,k*fo)*mix(1.,uHa,.55);p.xz=mat2(c,q,-q,c)*p.xz;float vent=sin(uT*1.7+w.x*.21+w.y*.17+r.x*2.)*.5+sin(uT*3.1+w.x*.6)*.2;p.xz+=vec2(.9,.55)*vent*t.x*t.x*.13*s;vP=vec3(w.x+p.x,y+p.y-.02,w.y+p.z);
vec3 ti=textureLod(tI,u,0.).rgb;float so=textureLod(tL,u,0.).r,ci=textureLod(tA,u,1.).r*1.2;{float nl=max(uSol.y,.1),vi=clamp(so/nl,0.,1.);so=smoothstep(.24,.70,vi)*nl;}vec3 co=ti*vec3(.88,.94,.95)*mix(vec3(1.10,1.0,.72),vec3(.84,1.03,.86),r2.y*.6+t.y*.4);if(sec)co=vec3(.78,.66,.38)*(.85+.3*t.y);co*=mix(.66,1.34,t.x);co=mix(co,co*vec3(1.16,1.1,.8),t.x*t.x*.5);if(!sec&&r2.x>.972&&t.x>.7&&t.y>.55){float f=fract(r2.y*7.3);co=f<.35?vec3(.98,.97,.93):f<.6?vec3(1.,.83,.25):f<.8?vec3(.95,.52,.70):vec3(.66,.56,.98);}
vC=lum(co,so*(.90+.34*t.x),ci*(.80+.35*t.x));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,p=`void main(){${c}
float k=max(max(a.b*.55,b.r*.75),max(a.g*.16,a.r*.07));if(r2.x>k*.62)return;float s=mix(.035,.30,pow(r2.y,5.))*fo,an=r.y*6.283,c=cos(an),q=sin(an);vec3 p=position*vec3(1.,.62,.8)*s;p.xz=mat2(c,q,-q,c)*p.xz;vec3 nn=normal*vec3(1.,1.4,1.2);nn.xz=mat2(c,q,-q,c)*nn.xz;nn=normalize(nn);vP=vec3(w.x,hh(w),w.y)+p+vec3(0.,s*.12,0.);
float so=textureLod(tL,u,0.).r,ci=textureLod(tA,u,1.).r*1.2;vec3 co=uPR*mix(.75,1.2,r.x);if(a.r>.5)co=mix(co,uPN,smoothstep(.2,.7,nn.y));co=mix(co,co*mix(vec3(1.),uPT/uPR,.35),step(.4,a.b));vC=lum(co,so*(.15+1.1*max(dot(nn,uSol),0.)),ci*(.55+.5*nn.y));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,d=new sn,_=h(u(10,2,.33,.016,77),f,{pas:.42,nb:r?84:150,ha:.52},1),m=h(u(8,1,.85,.05,31),f,{pas:1.25,nb:r?92:176,trou:r?14:24,ha:.6},1),g=new Wi(1,0);{let v=g.attributes.position,S=fp(5),b={};for(let x=0;x<v.count;x++){let E=[v.getX(x),v.getY(x),v.getZ(x)].map(T=>T.toFixed(2)).join(),C=b[E]||(b[E]=.78+S()*.4);v.setXYZ(x,v.getX(x)*C,v.getY(x)*C,v.getZ(x)*C)}g.computeVertexNormals()}let y=new Si;y.setAttribute("position",g.attributes.position),y.setAttribute("normal",g.attributes.normal);let M=h(y,p,{pas:1.15,nb:r?50:112},0);return d.add(_,m,M),d.visible=!1,{g:d,haut:o,A:_,B:m,Cc:M,maj(v,S,b){let x=b<260;if(d.visible=x,!x)return;let E=S.x-v.x,C=S.z-v.z,T=Math.hypot(E,C)||1;for(let D of[_,m,M]){let O=D.userData.u.uRay.value,I=Math.min(T,O*.62+b*.35);D.userData.u.uC.value.set(v.x+E/T*I,v.z+C/T*I)}_.visible=b<60,M.visible=b<90}}}var Fs=Math.PI*2,Hc=(n,t,e)=>n<t?t:n>e?e:n,Pe=(n,t,e)=>n+(t-n)*e,vp=n=>(n%=Fs,n>Math.PI?n-Fs:n<-Math.PI?n+Fs:n),v_=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Bc=n=>{let t=atob(n),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return new DataView(e.buffer)},eo=(n,t)=>(n.getUint8(t)|n.getUint8(t+1)<<8|n.getUint8(t+2)<<16)-(1<<23),qe={accroupi:1,air:2,sprint:4,vise:8,terre:16,chute:32,parap:64,pose:128,edit:256,glisse:512,nage:1024,attache:2048,range:4096},__=[[/ickaxe|Melee|Sword|Blade|Hammer(?!Down)/,"pioche"],[/BuildingTool/,"plan"],[/EditingTool/,"plan"],[/Bandage|MedBox|Medkit|MedKit|Shield|Flopper|Slurp|Apple|Pepper|Soda|Bronco|PurpleStuff|Consum|Splash|Chug|Heal/,"soin"],[/Shotgun|Pump/,"pompe"],[/SMG/,"smg"],[/Sniper|DMR|Rail|Bolt|Marksman/,"sniper"],[/Pistol|Revolver/,"poing"],[/Assault|FastAR|_AR|Rifle|LMG|Minigun/,"ar"],[/Grenade|Launch|Rocket|RPG|Bow/,"sniper"]],Uu=["rien","pioche","plan","soin","pompe","smg","sniper","poing","ar"],y_=n=>{for(let[t,e]of __)if(t.test(n))return Uu.indexOf(e);return n?8:0},M_=[[/_(X|Mythic)$/,"#f5d65a"],[/_SR$/,"#e8a13a"],[/_VR$/,"#b06be8"],[/_R$/,"#4aa8ff"],[/_UC$/,"#62c842"],[/./,"#a9b0b8"]];function _p(n,t,e={q:0,x:0,y:0}){let i=(d,_)=>e.q?[_+e.x,e.y-d]:[d+e.x,_+e.y],s=new Map,r=new Map((n.qui||[]).map(d=>[d[0],d])),o=n.noms.map(d=>({n:d,c:y_(d),r:v_(M_.find(([_])=>_.test(d))[1])}));for(let d of n.j){let _=Bc(d.p),m=_.byteLength/14,g=Bc(d.e),y=g.byteLength/6,M=s.get(d.i);M||s.set(d.i,M={i:d.i,n:r.get(d.i)?.[1]||"",e:r.get(d.i)?.[2]??-1,S:[]});let v={n:m,t:new Float64Array(m),x:new Float32Array(m),y:new Float32Array(m),z:new Float32Array(m),a:new Float32Array(m),h:new Float32Array(m),f:new Float32Array(m),et:new Float64Array(y),ef:new Uint16Array(y),w:[]};for(let S=0,b=0;S<m;S++,b+=14)v.t[S]=_.getInt32(b,!0)/1e3+t,[v.x[S],v.z[S]]=i(eo(_,b+4)/100,eo(_,b+7)/100),v.y[S]=_.getInt16(b+10,!0)/25,v.a[S]=Math.PI/2-_.getUint8(b+12)/256*Fs+e.q*Math.PI/2,v.h[S]=_.getInt8(b+13)/1.4*Math.PI/180;for(let S=1;S<m;S++){let b=Math.hypot(v.x[S]-v.x[S-1],v.z[S]-v.z[S-1]),x=Math.max(.01,v.t[S]-v.t[S-1]),E=Math.min(14,b/x);v.f[S]=v.f[S-1]+(x<2?E*x/(.95+E*.34):0)}for(let S=0;S<y;S++)v.et[S]=g.getInt32(S*6,!0)/1e3+t,v.ef[S]=g.getUint16(S*6+4,!0);for(let S=0;S<d.w.length;S+=2)v.w.push([d.w[S]/1e3+t,o[d.w[S+1]]]);M.S.push(v)}for(let d of s.values())d.S.sort((_,m)=>_.t[0]-m.t[0]);let a=Bc(n.b),l=a.byteLength/18,c=[],u=new Map;for(let d=0,_=0;d<l;d++,_+=18){let m=a.getUint8(_+15),g=n.sortes[a.getUint8(_+14)],y={t0:a.getInt32(_,!0)/1e3+t,t1:a.getInt32(_+4,!0)?a.getInt32(_+4,!0)/1e3+t:1e9,x:a.getInt16(_+8,!0)*2.56,z:a.getInt16(_+10,!0)*2.56,y:a.getInt16(_+12,!0)*.96,s:g,r:(m&3)+4-e.q&3,m:m>>2&3,neuf:m>>4&1,casse:m>>5&1,e:a.getUint8(_+16)};[y.x,y.z]=i(y.x,y.z);let M=!/Floor|Balcony|Roof[CSOID]$|Stair/.test(g),v=`${y.x.toFixed(1)},${y.y},${y.z.toFixed(1)},${M?"m"+(y.r&1):/Floor|Balcony/.test(g)?"s":/Stair/.test(g)?"e":"t"}`,S=u.get(M?v:`${y.x-Math.sin(y.r*Math.PI/2)*2.56|0},${y.y},${y.z+Math.cos(y.r*Math.PI/2)*2.56|0},${v.slice(-1)}`);S&&S.t1>y.t0&&(S.t1=y.t0,S.edit=1,y.edit=1),u.set(M?v:`${y.x-Math.sin(y.r*Math.PI/2)*2.56|0},${y.y},${y.z+Math.cos(y.r*Math.PI/2)*2.56|0},${v.slice(-1)}`,y),c.push(y)}let h=Bc(n.t),f=h.byteLength/18,p=[];for(let d=0,_=0;d<f;d++,_+=18)p.push({t:h.getInt32(_,!0)/1e3+t,de:h.getInt16(_+4,!0),su:h.getInt16(_+6,!0),x:i(eo(h,_+8)/100,eo(h,_+11)/100)[0],z:i(eo(h,_+8)/100,eo(h,_+11)/100)[1],y:h.getInt16(_+14,!0)/25,m:h.getUint8(_+16),c:h.getUint8(_+17)});return{J:s,B:c,T:p,noms:o}}var mp=(n,t,e)=>{let i=0,s=t-1;for(;i<s;){let r=i+s+1>>1;n[r]<=e?i=r:s=r-1}return i};function Vc(n,t,e){let i=null;for(let p of n.S)t>=p.t[0]-.05&&t<=p.t[p.n-1]+.4&&(i=p);if(!i)return null;let s=mp(i.t,i.n,t),r=Math.min(i.n-1,s+1),o=i.t[r]-i.t[s];if(o>4&&Math.hypot(i.x[r]-i.x[s],i.z[r]-i.z[s])>6&&t>i.t[s]+.8&&t<i.t[r]-.1)return null;let a=o>0?Hc((t-i.t[s])/o,0,1):0;e.x=Pe(i.x[s],i.x[r],a),e.y=Pe(i.y[s],i.y[r],a),e.z=Pe(i.z[s],i.z[r],a),e.a=i.a[s]+vp(i.a[r]-i.a[s])*a,e.h=Pe(i.h[s],i.h[r],a),e.f=Pe(i.f[s],i.f[r],a);let l=o>.02?1/o:0,c=(i.x[r]-i.x[s])*l,u=(i.z[r]-i.z[s])*l,h=(i.y[r]-i.y[s])*l;if(s>0&&a<.5){let p=i.t[s]-i.t[s-1];if(p>.02&&p<1){let d=.5-a;c=Pe(c,(i.x[s]-i.x[s-1])/p,d),u=Pe(u,(i.z[s]-i.z[s-1])/p,d),h=Pe(h,(i.y[s]-i.y[s-1])/p,d)}}e.vx=c,e.vy=h,e.vz=u,e.e=i.et.length&&t>=i.et[0]?i.ef[mp(i.et,i.et.length,t)]:i.ef[0]||0;let f=null;for(let p=0,d=i.w.length-1;p<=d;){let _=p+d>>1;i.w[_][0]<=t?(f=i.w[_],p=_+1):d=_-1}return e.w=f,e}var yp=(n,t)=>{let e=null;for(let i of n.S)for(let s of i.w){if(s[0]>t+.05)break;s[1].c>3&&(e=s)}return e},Gc=18,ps={bas:0,tor:1,tet:2,bD:3,aD:4,mD:5,bG:6,aG:7,mG:8,cD:9,jD:10,pD:11,cG:12,jG:13,pG:14,arme:15,aile:16,sac:17},b_=[[0,.96,0],[0,1.1,0],[0,1.5,.01],[-.195,1.42,0],[-.205,1.14,0],[-.21,.89,0],[.195,1.42,0],[.205,1.14,0],[.21,.89,0],[-.1,.94,0],[-.105,.51,0],[-.105,.09,0],[.1,.94,0],[.105,.51,0],[.105,.09,0],[0,0,0],[0,0,0],[0,1.1,0]];function Mp(n){let t=[],e=[],i=[],s=[],r=[],o=[],a=n?8:12,l=(v,S,b,x,E,C,T,D)=>(t.push(v,S,b),e.push(x),i.push(E,C),s.push(T),r.push(D),t.length/3-1),c=(v,S=0,b="y",x=a,E=0)=>{let C=v.map(([O,I,z,G,$,k,Z,Y=Z,et=0])=>Array.from({length:x},(xt,Et)=>{let Zt=Et/x*Fs,rt=Math.cos(Zt),ft=Math.sin(Zt),vt=E?Math.pow(Math.max(Math.abs(rt),Math.abs(ft)),-E):1;return b==="y"?l(O+ft*G*vt,I,z+rt*$*vt,k,Z,Y,et,S):b==="z"?l(O+rt*G*vt,I+ft*$*vt,z,k,Z,Y,et,S):l(O,I+ft*G*vt,z+rt*$*vt,k,Z,Y,et,S)})),T=b==="y"?v.at(-1)[1]>v[0][1]:b==="z"?v.at(-1)[2]>v[0][2]:v.at(-1)[0]>v[0][0],D=(O,I,z)=>T?o.push(O,I,z):o.push(O,z,I);for(let O=0;O<C.length-1;O++)for(let I=0;I<x;I++){let z=(I+1)%x;D(C[O][I],C[O][z],C[O+1][z]),D(C[O][I],C[O+1][z],C[O+1][I])}for(let[O,I]of[[0,1],[C.length-1,0]]){let[z,G,$,,,k,Z,Y=Z,et=0]=v[O],xt=l(z,G,$,k,Z,Y,et,S);for(let Et=0;Et<x;Et++){let Zt=(Et+1)%x;I?D(xt,C[O][Zt],C[O][Et]):D(xt,C[O][Et],C[O][Zt])}}},u=(v,S,b,x,E,C,T,D,O=0,I=a,z=6,G=-1,$=1)=>{let k=[];for(let Z=0;Z<=z;Z++){let Y=Pe(G,$,Z/z),et=Math.sqrt(Math.max(4e-4,1-Y*Y));k.push([v,S+Y*E,b,x*et,C*et,T,D])}c(k,O,"y",I)},{bas:h,tor:f,tet:p,sac:d}=ps;c([[0,.86,0,.135,.1,1,h],[0,.9,0,.158,.118,1,h],[0,.965,0,.16,.12,1,h],[0,.968,0,.168,.128,5,h],[0,1,0,.166,.126,5,h]]),c([[0,.985,0,.172,.13,0,h],[0,1.05,0,.16,.12,0,h,f,.45],[0,1.12,0,.158,.118,0,f],[0,1.22,.006,.178,.13,0,f],[0,1.32,.008,.198,.138,0,f],[0,1.4,.002,.196,.124,0,f],[0,1.455,-.004,.14,.094,0,f],[0,1.49,0,.082,.074,5,f],[0,1.515,0,.066,.066,5,f]]),c([[0,1.48,.004,.05,.052,2,f],[0,1.54,.008,.05,.054,2,p]]),u(0,1.665,.016,.092,.125,.108,2,p,0,a,7),c([[0,1.632,.112,.01,.012,2,p],[0,1.65,.128,.013,.013,2,p],[0,1.682,.116,.007,.008,2,p]],0,"y",6);for(let v of[-1,1])u(v*.036,1.688,.108,.013,.017,.011,6,p,0,6,4),u(v*.036,1.712,.106,.019,.005,.012,3,p,0,6,3),u(v*.093,1.662,.01,.011,.024,.016,2,p,0,6,4);u(0,1.692,-.01,.102,.118,.112,3,p,20,a,5,-.1,1),u(0,1.66,-.04,.098,.12,.085,3,p,20,a,5),u(0,1.7,-.008,.106,.116,.118,3,p,21,a,5,-.05,1),u(0,1.62,-.055,.1,.17,.08,3,p,21,a,6),u(0,1.5,-.095,.045,.14,.035,3,p,21,8,5),u(0,1.7,0,.108,.112,.12,5,p,22,a,5,-.05,1),c([[0,1.705,.06,.088,.006,5,p],[0,1.7,.16,.08,.006,5,p],[0,1.696,.195,.045,.004,5,p]],22,"z",10),u(0,1.65,-.045,.096,.1,.075,3,p,22,a,4);for(let[v,S,b,x]of[[-1,"bD","aD","mD"],[1,"bG","aG","mG"]]){let E=ps[S],C=ps[b],T=ps[x];u(v*.188,1.405,0,.072,.074,.076,0,E),c([[v*.195,1.42,0,.06,.062,0,E],[v*.2,1.3,0,.058,.06,0,E],[v*.203,1.19,0,.052,.054,0,E,C,.15],[v*.205,1.14,0,.05,.052,0,E,C,.5],[v*.206,1.09,0,.05,.052,0,C],[v*.208,1,0,.047,.049,0,C],[v*.21,.925,0,.04,.042,0,C],[v*.21,.918,0,.044,.046,5,C],[v*.21,.895,0,.043,.045,5,C]]),u(v*.211,.845,.004,.03,.056,.046,6,T,0,8,5),c([[v*.2,.868,.034,.014,.014,6,T],[v*.192,.826,.054,.011,.011,6,T]],0,"y",6)}for(let[v,S,b,x]of[[-1,"cD","jD","pD"],[1,"cG","jG","pG"]]){let E=ps[S],C=ps[b],T=ps[x];c([[v*.088,.955,0,.078,.092,1,h,E,.5],[v*.098,.87,0,.088,.094,1,E],[v*.101,.74,0,.08,.086,1,E],[v*.104,.6,.002,.066,.072,1,E,C,.1],[v*.105,.52,.004,.062,.066,1,E,C,.5],[v*.105,.44,-.002,.06,.066,1,C],[v*.105,.34,-.006,.059,.066,1,C],[v*.105,.2,0,.05,.056,1,C],[v*.105,.135,0,.054,.06,1,C]]),c([[v*.105,.2,0,.06,.066,4,C],[v*.105,.1,-.004,.056,.064,4,C,T,.5],[v*.105,.06,-.006,.052,.066,4,T]]),c([[v*.105,.048,-.085,.036,.04,4,T],[v*.105,.055,-.05,.05,.053,4,T],[v*.106,.058,.03,.053,.056,4,T],[v*.108,.046,.11,.055,.044,4,T],[v*.109,.036,.165,.044,.032,4,T],[v*.109,.03,.188,.022,.02,4,T]],0,"z",a,.25)}c([[0,1.13,-.165,.105,.062,5,d],[0,1.16,-.175,.118,.072,5,d],[0,1.32,-.175,.115,.07,5,d],[0,1.385,-.16,.092,.055,6,d]],0,"y",a,.45),c([[0,1.17,-.238,.07,.026,6,d],[0,1.27,-.24,.07,.026,6,d]],0,"y",8,.45);let _=ps.arme,m=(v,S,b,x,E,C,T,D)=>{let O=[[S,x,C],[b,x,C],[b,E,C],[S,E,C],[S,x,T],[b,x,T],[b,E,T],[S,E,T]];for(let[I,z,G,$]of[[0,3,2,1],[4,5,6,7],[0,1,5,4],[3,7,6,2],[1,2,6,5],[0,4,7,3]]){let k=[I,z,G,$].map(Z=>l(...O[Z],D,_,_,0,v));o.push(k[0],k[1],k[2],k[0],k[2],k[3])}},g=(v,S,b,x,E,C,T=8)=>c([[0,x,S,E,E,C,_],[0,x,b,E,E,C,_]],v,"z",T),y=v=>Uu.indexOf(v)+1;{let v=y("ar");m(v,-.024,.024,0,.085,-.1,.24,6),m(v,-.018,.018,-.1,.01,-.035,.015,6),m(v,-.016,.016,-.15,.01,.09,.15,7),m(v,-.022,.022,-.02,.075,-.34,-.1,6),m(v,-.025,.025,-.06,.085,-.37,-.33,7),m(v,-.028,.028,.005,.08,.24,.47,7),g(v,.47,.66,.045,.013,6),g(v,.6,.67,.045,.02,6),m(v,-.012,.012,.085,.1,-.05,.2,6),g(v,-.02,.1,.125,.022,6)}{let v=y("pompe");m(v,-.025,.025,0,.085,-.1,.18,6),m(v,-.018,.018,-.09,.01,-.05,0,6),m(v,-.022,.022,-.05,.06,-.36,-.1,7),g(v,.18,.66,.062,.019,6),g(v,.18,.58,.022,.017,6),m(v,-.032,.032,-.012,.05,.26,.44,7)}{let v=y("smg");m(v,-.026,.026,0,.09,-.12,.24,6),m(v,-.018,.018,-.1,.01,-.03,.02,6),m(v,-.014,.014,-.2,.01,.1,.145,7),m(v,-.012,.012,.02,.06,-.27,-.12,6),m(v,-.018,.018,-.03,.075,-.29,-.27,6),g(v,.24,.34,.05,.014,6),m(v,-.028,.028,.09,.105,-.08,.16,7)}{let v=y("sniper");m(v,-.022,.022,0,.08,-.12,.26,6),m(v,-.018,.018,-.1,.01,-.05,0,6),m(v,-.022,.022,-.05,.07,-.44,-.12,7),g(v,.26,.92,.045,.014,6),g(v,.86,.96,.045,.024,6),g(v,-.1,.2,.135,.026,6),g(v,.17,.21,.135,.034,8),m(v,-.02,.02,0,.06,.26,.5,7),m(v,-.014,.014,-.07,.01,.07,.13,6)}{let v=y("poing");m(v,-.018,.018,.015,.075,-.05,.2,7),m(v,-.017,.017,-.1,.02,-.045,.015,6),g(v,.2,.23,.05,.011,6)}{let v=y("pioche");c([[0,-.28,0,.017,.017,9,_],[0,.58,0,.017,.017,9,_]],v,"y",7),m(v,-.026,.026,.5,.62,-.05,.05,6),c([[0,.52,-.32,.01,.01,6,_],[0,.58,-.16,.024,.03,6,_],[0,.59,0,.026,.036,6,_],[0,.58,.16,.024,.03,6,_],[0,.52,.34,.008,.008,6,_]],v,"z",6)}{let v=y("plan");m(v,.1,.42,.02,.032,.02,.3,8),m(v,.095,.425,.014,.02,.015,.305,9),c([[0,-.06,0,.01,.01,5,_],[0,.11,.05,.01,.01,5,_],[0,.14,.06,.002,.002,6,_]],v,"y",6)}{let v=y("soin");c([[.06,-.09,.02,.045,.045,8,_],[.06,.03,.02,.05,.05,8,_],[.06,.07,.02,.022,.022,8,_],[.06,.11,.02,.022,.022,6,_],[.06,.125,.02,.026,.026,6,_]],v,"y",10)}{let S=ps.aile,b=9;for(let x=0;x<b;x++){let E=D=>{let O=D/b*2-1,I=O*1.05;return[Math.sin(I)*1.55,2.05+Math.cos(I)*.75,0]},C=E(x),T=E(x+1);for(let[D,O]of[[x%2?0:10,0]]){let I=(et,xt,Et)=>l(et[0],et[1]+Et,xt,D,S,S,0,30),z=I(C,.62,-.05),G=I(T,.62,-.05),$=I(T,0,.1),k=I(C,0,.1),Z=I(T,-.62,-.08),Y=I(C,-.62,-.08);o.push(z,G,$,z,$,k,k,$,Z,k,Z,Y),o.push(z,$,G,z,k,$,k,Z,$,k,Y,Z)}}for(let x of[-1,1])for(let E of[-.45,.45]){let T=[l(x*.3-.008,1.02,0,6,S,S,0,30),l(x*.3+.008,1.02,0,6,S,S,0,30),l(x*1.3+.008,2.34,E,6,S,S,0,30),l(x*1.3-.008,2.34,E,6,S,S,0,30)];o.push(T[0],T[1],T[2],T[0],T[2],T[3],T[0],T[2],T[1],T[0],T[3],T[2])}m(30,-.36,.36,.985,1.03,-.018,.018,6);for(let x=i.length/2-24;x<i.length/2;x++)i[x*2]=i[x*2+1]=S}let M=new Si;return M.setAttribute("position",new ce(t,3)),M.setAttribute("zo",new ce(e,1)),M.setAttribute("os",new ce(i,2)),M.setAttribute("pw",new ce(s,1)),M.setAttribute("kk",new ce(r,1)),M.setIndex(o),M.computeVertexNormals(),M}var Us=new Float32Array(Gc*12),cr=()=>new Float64Array(9),S_=cr(),Nu=cr(),zc=cr(),ar=cr(),ia=cr(),gp=cr(),In=cr(),sa=(n,t,e,i)=>{let s=Math.cos(t),r=Math.sin(t),o=Math.cos(e),a=Math.sin(e),l=Math.cos(i),c=Math.sin(i);return n[0]=s*l+r*a*c,n[1]=-s*c+r*a*l,n[2]=r*o,n[3]=o*c,n[4]=o*l,n[5]=-a,n[6]=-r*l+s*a*c,n[7]=r*c+s*a*l,n[8]=s*o,n};var lr=(n,t,e,i)=>[n[0]*t+n[1]*e+n[2]*i,n[3]*t+n[4]*e+n[5]*i,n[6]*t+n[7]*e+n[8]*i],ms=(n,t,e)=>{let i=b_[n],s=n*12;for(let r=0;r<3;r++)Us[s+r*4]=t[r*3],Us[s+r*4+1]=t[r*3+1],Us[s+r*4+2]=t[r*3+2],Us[s+r*4+3]=e[r]-(t[r*3]*i[0]+t[r*3+1]*i[1]+t[r*3+2]*i[2])},kc=(n,t,e,i)=>{let s=t[0]-e[0],r=t[1]-e[1],o=t[2]-e[2],a=Math.hypot(s,r,o)||1;s/=a,r/=a,o/=a;let l=i[0]*s+i[1]*r+i[2]*o,c=i[0]-s*l,u=i[1]-r*l,h=i[2]-o*l;return a=Math.hypot(c,u,h),a<.001&&(c=0,u=-o,h=r,a=Math.hypot(u,h)||1),c/=a,u/=a,h/=a,n[0]=r*h-o*u,n[3]=o*c-s*h,n[6]=s*u-r*c,n[1]=s,n[4]=r,n[7]=o,n[2]=c,n[5]=u,n[8]=h,n},E_=(n,t,e,i,s)=>{let r=t[0]-n[0],o=t[1]-n[1],a=t[2]-n[2],l=Math.hypot(r,o,a)||1e-4,c=Hc(l,Math.abs(e-i)+.01,e+i-.002);r/=l,o/=l,a/=l,t=[n[0]+r*c,n[1]+o*c,n[2]+a*c];let u=(e*e-i*i+c*c)/(2*c),h=Math.sqrt(Math.max(0,e*e-u*u)),f=s[0]*r+s[1]*o+s[2]*a,p=s[0]-r*f,d=s[1]-o*f,_=s[2]-a*f,m=Math.hypot(p,d,_)||1;return[[n[0]+r*u+p/m*h,n[1]+o*u+d/m*h,n[2]+a*u+_/m*h],t]},Lu=(n,t,e,i,s,r,o,a)=>{let[l,c]=E_(t,e,i,s,r),u=o>0?r:[-r[0],-r[1],-r[2]];return ms(n,kc(S_,t,l,u),t),ms(n+1,kc(Nu,l,c,u),l),ms(n+2,a||Nu,c),c},xp=[.28,.25],w_=[.43,.42];function bp(n,t,e,i,s,r){let o=n.e,a=N=>o&N?1:0,l=Math.hypot(n.vx,n.vz),c=t.neuf?1:1-Math.exp(-e*13),u=(N,Ot,te=1)=>t[N]=t.neuf?Ot:t[N]+(Ot-t[N])*Math.min(1,c*te),h=Uu[n.w?.[1].c??0],f=["pompe","smg","sniper","poing","ar"].includes(h),p=u("v",l,.8),d=u("acc",a(qe.accroupi)&&!a(qe.terre)?1:0),_=u("air",a(qe.air)&&!a(qe.parap)&&!a(qe.chute)?1:0),m=u("ter",a(qe.terre),.6),g=u("chu",a(qe.chute)&&!a(qe.parap)?1:0,.5),y=u("par",a(qe.parap),.5),M=u("gli",a(qe.glisse)),v=u("nag",a(qe.nage),.5),S=u("vis",a(qe.vise)||s<1.1?1:0),b=u("spr",a(qe.sprint)||l>7.4&&!S?1:0),x=a(qe.pose)||a(qe.edit),E=Math.cos(-n.a),C=Math.sin(-n.a),T=l>.3?(n.vx*E+n.vz*C)/l:0,D=l>.3?(-n.vx*C+n.vz*E)/l:1;t.mx=t.neuf?T:Pe(t.mx,T,c*.8),t.mz=t.neuf?D:Pe(t.mz,D,c*.8);{let N=Math.hypot(t.mx,t.mz)||1;T=t.mx/N,D=t.mz/N}let O=Math.atan2(T,D);Math.abs(O)>1.92&&(O=vp(O+Math.PI));let I=Math.min(1,p/1.2)*(1-_)*(1-g)*(1-y)*(1-M),z=u("hy",Hc(O,-1,1)*.72*I,.8),G=n.f*Fs,$=.95+p*.34,k=Math.min(.66,$*.235)*I*(1-d*.25),Z=n.h*(1-m)*(1-g)*(1-y),Y=.955-d*.3-Math.min(.05,p*.008)+Math.abs(Math.sin(G))*.045*I-m*.47-M*.42+Math.sin(i*1.7+t.g)*.004,et=0,xt=Math.min(.24,p*.026)*I*(D>0?1:-.45)+b*.12+d*.22+m*1.05-M*.55+g*1.35+y*-.05+_*.1+v*1;v>.01&&(Y-=v*.25),sa(ia,z,xt*.45,Math.sin(G)*.05*I);let Et=[0,Y,et];ms(0,ia,[Et[0]+ia[1]*0,Et[1],Et[2]]);let Zt=Math.sin(G)*.16*I*(1-S)*(f&&!b?.35:1);sa(ar,(S||f&&!b?-.32*(1-x):0)*(1-m)*(1-y)*(1-g)+Zt+z*.15,xt*.62-Z*.45+(x?.05:0),0);let rt=lr(ia,0,.145,0),ft=[Et[0]+rt[0],Et[1]+rt[1],Et[2]+rt[2]];ms(1,ar,ft),ms(17,ar,ft);let vt=lr(ar,0,.4,.01),Ft=[ft[0]+vt[0],ft[1]+vt[1],ft[2]+vt[2]];sa(gp,0,-Z*.85+g*.75+m*.15+v*.3+xt*.12,0),ms(2,gp,Ft);let wt=Math.cos(z),qt=Math.sin(z);for(let[N,Ot,te]of[[9,-1,0],[12,1,.5]]){let re=lr(ia,Ot*.1,-.02,0),_t=[Et[0]+re[0],Et[1]+re[1],Et[2]+re[2]],be=((n.f+te)%1+1)%1,Vt,le,P=0;if(be<.46)Vt=k*(1-2*be/.46),le=0,P=-.12+.3*be;else{let It=(be-.46)/.54,Lt=It*It*(3-2*It);Vt=k*(-1+2*Lt),le=Math.sin(It*Math.PI)*(.06+p*.042)*I,P=Math.sin(It*2.6)*.9*Math.min(1,p/5)-.35*It*It}let A=Ot*(.105+d*.05+(1-I)*.035),nt=(1-I)*(1-_)*(Ot<0?-.1:.12)*(1+d*.9),yt=[A*wt+T*Vt,.095+le,-A*qt+D*Vt+nt],gt=[qt+A*.8,.15,wt];if(_>.01){let It=Math.sin(i*6+te*3)*.04,Lt=[A,Y-.62+(Ot<0?.16:.02)+It,Ot<0?.2:-.22];yt=yt.map((ut,tt)=>Pe(ut,Lt[tt],_))}if(M>.01&&(yt=yt.map((It,Lt)=>Pe(It,[Ot*.13,Ot<0?.12:.16,Ot<0?.72:.42][Lt],M))),m>.01){let It=Math.sin(i*5*Math.min(1,p)+te*Fs)*.1;yt=yt.map((Lt,ut)=>Pe(Lt,[Ot*.16,.09,-.42+It][ut],m)),gt[1]=Pe(gt[1],-.6,m)}g>.01&&(yt=yt.map((It,Lt)=>Pe(It,[Ot*.3,Y+.12,-.72][Lt],g))),y>.01&&(yt=yt.map((It,Lt)=>Pe(It,[Ot*.12,Y-.78,-.1+Math.sin(i*1.6+te*4)*.06][Lt],y))),v>.01&&(yt=yt.map((It,Lt)=>Pe(It,[Ot*.14,Y-.3+Math.sin(i*8+te*Fs)*.14,-.72][Lt],v))),sa(zc,z,Hc(P*I+_*.5+g*1.4+y*.5+m*1.2+v*1.2-M*.3,-1,1.5),0),Lu(N,_t,yt,...w_,gt,1,zc)}let fe=N=>{let Ot=lr(ar,N*.195,.32,0);return[ft[0]+Ot[0],ft[1]+Ot[1],ft[2]+Ot[2]]},B=fe(-1),j=fe(1),J,Q,ht=null,Tt=[0,1,0],Pt=Math.sin(G)*I,Mt=Z,Ct=(N,Ot,te)=>{let re=lr(ar,N,Ot,te);return[ft[0]+re[0],ft[1]+re[1],ft[2]+re[2]]},Gt=N=>{let Ot=N*Pt,te=[N*(.25-Math.abs(Ot)*.05),.02+Math.max(0,-Ot*N*0)+Math.abs(Ot)*.06*Math.min(1,p/5)+(p>3?.1:-.06),-Ot*(.22+p*.02)+(p>3?.12:.03)];return Ct(...te)};if(f&&!x&&m<.5&&g<.5&&y<.5){let N=s<.12?(1-s/.12)*.05:0,Ot=Math.cos(Mt),te=Math.sin(Mt),re=h==="poing",_t=Ft[1]+Pe(-.27,-.045,S),be=re?.44:.27,Vt=[0,te,Ot],le=[Pe(-.13,-.055,S),_t+Vt[1]*be-.03,ft[2]+Vt[2]*be+.04-N],P=[Pe(-.1,-.12,.5),ft[1]+.1,ft[2]+.26];J=le.map((yt,gt)=>Pe(yt,P[gt],b)),ht=[Pe(0,.72,b),Pe(Vt[1],-.35,b),Pe(Vt[2],.6,b)];let A=Math.hypot(...ht);ht=ht.map(yt=>yt/A);let nt={ar:.33,pompe:.34,smg:.2,sniper:.36,poing:.02}[h];Q=re?[J[0]+.05,J[1]-.03,J[2]+.01]:[J[0]+ht[0]*nt+.012,J[1]+ht[1]*nt-.02,J[2]+ht[2]*nt],J[1]+=Math.abs(Pt)*.012,Q[1]+=Math.abs(Pt)*.012}else if(x)J=Ct(-.14,.1,.36),J[1]+=Mt*.12,Q=Ct(.2,.1,.34),ht=[0,.25,.97];else if(h==="soin"&&m<.5&&g<.5&&y<.5){let N=Math.sin(i*3)*.02;J=Ct(-.05,.16+N,.3),Q=Ct(.07,.13+N,.29),ht=[0,0,1],Tt=lr(ar,0,1,.2)}else if(J=Gt(-1),Q=Gt(1),h==="pioche"&&m<.5)if(r<.5){let N=r/.5,Ot=N<.3?N/.3:1-(N-.3)/.7;J=Ct(Pe(-.22,.02,Ot),Pe(.42,.06,Ot),Pe(.12,.46,Ot)),Q=J.map((te,re)=>te+[.06,-.1,-.02][re]),ht=null,Tt=[Pe(-.15,.2,Ot),Pe(.9,.1,Ot),Pe(-.35,.95,Ot)]}else Tt=[-.12,.62,.74];if(_>.02&&!f&&!x&&(J=J.map((N,Ot)=>Pe(N,Ct(-.42,.22,.1)[Ot],_*.8)),Q=Q.map((N,Ot)=>Pe(N,Ct(.42,.22,.1)[Ot],_*.8))),m>.02){let N=Math.sin(i*5*Math.min(1,p))*.1;J=J.map((Ot,te)=>Pe(Ot,[-.2,.06,.42+N][te],m)),Q=Q.map((Ot,te)=>Pe(Ot,[.2,.06,.42-N][te],m))}if(g>.02&&(J=J.map((N,Ot)=>Pe(N,[-.62,Y+.25,.42][Ot],g)),Q=Q.map((N,Ot)=>Pe(N,[.62,Y+.25,.42][Ot],g))),y>.02&&(J=J.map((N,Ot)=>Pe(N,[-.3,1.98,.02][Ot],y)),Q=Q.map((N,Ot)=>Pe(N,[.3,1.98,.02][Ot],y))),v>.02){let N=i*5;J=J.map((Ot,te)=>Pe(Ot,[-.24,Y+.16+Math.sin(N)*.25,.55+Math.cos(N)*.3][te],v)),Q=Q.map((Ot,te)=>Pe(Ot,[.24,Y+.16-Math.sin(N)*.25,.55-Math.cos(N)*.3][te],v))}let Jt=Lu(3,B,J,...xp,[-.55,-.75,-.45],-1),de=Lu(6,j,Q,...xp,[.55,-.8,-.35],-1);if(ht){kc(In,Tt,[0,0,0],ht);let N=ht[0],Ot=ht[1],te=ht[2],re=Tt[1]*te-Tt[2]*Ot,_t=Tt[2]*N-Tt[0]*te,be=Tt[0]*Ot-Tt[1]*N,Vt=Math.hypot(re,_t,be)||1;re/=Vt,_t/=Vt,be/=Vt,In[0]=re,In[3]=_t,In[6]=be,In[2]=N,In[5]=Ot,In[8]=te,In[1]=Ot*be-te*_t,In[4]=te*re-N*be,In[7]=N*_t-Ot*re}else kc(In,Tt,[0,0,0],[0,.3,-1].map((N,Ot)=>Tt[1]>.8?[0,0,1][Ot]:N));let Se=lr(Nu,0,0,0);return ms(15,In,[Jt[0]+Se[0],Jt[1]-(ht?0:.04),Jt[2]]),sa(zc,0,.12,0),ms(16,zc,[0,.98,0]),t.neuf=0,t.bout=[Jt[0]+In[2]*.7+In[1]*.05,Jt[1]+In[5]*.7+In[4]*.05,Jt[2]+In[8]*.7+In[7]*.05],h}var ze=5.12,xn=3.84,Rt=2.56;var T_=(n,t,e)=>n<t?t:n>e?e:n,bn=(n,t,e,i)=>[[n,e],[t,e],[t,i],[n,i]],gi=bn(-Rt,Rt,0,xn),Sp=(n,t,e,i=.5)=>[[n,0],[t,0],[t,e-i],[t-i,e],[n+i,e],[n,e-i]],Ep={Solid:[gi],ArchwayLarge:[gi,Sp(-2.32,.85,2.62,.6)],ArchwayLargeSupport:[gi,[[-2.32,0],[1.45,0],[1.25,1.3],[.35,2.6],[-1.25,2.6],[-2.15,1.3]]],Archway:[gi,Sp(-1.7,1.7,2.62,.6)],Brace:[gi,[[-2.32,0],[.85,0],[-1.75,2.6],[-2.32,2.6]]],RoofWall:[[[-Rt,0],[Rt,0],[-Rt,xn]]],WindowC:[gi,bn(-.8,.8,1.32,2.56)],WindowSide:[gi,bn(-2.25,-.9,1.32,2.56)],WindowsC:[gi,bn(-2.25,-.9,1.32,2.56),bn(.9,2.25,1.32,2.56)],WindowsSide:[gi,bn(-2.25,-.9,1.32,2.56),bn(-.66,.66,1.32,2.56)],Windows:[gi,bn(-2.25,-.98,1.32,2.56),bn(-.63,.63,1.32,2.56),bn(.98,2.25,1.32,2.56)],DoorC:[gi,bn(-.8,.8,0,2.55)],DoorSide:[gi,bn(-2.25,-.75,0,2.55)],DoorS:[gi,bn(-2.25,-.75,0,2.55)],HalfWall:[bn(-Rt,Rt,0,1.96)],HalfWallS:[bn(-Rt,Rt,0,1.96)],HalfWallHalf:[bn(-Rt,0,0,1.96)],HalfWallDoorSide:[bn(-Rt,Rt,0,1.96),bn(-2.25,-.75,0,1.96)],QuarterWall:[bn(-Rt,Rt,0,1)],QuarterWallS:[[[-Rt,0],[Rt,0],[Rt,1.9],[.9,1.9],[-1.2,.95],[-Rt,.8]]],QuarterWallHalf:[bn(-Rt,0,0,1)]},wp={Floor:[[-Rt,0],[Rt,0],[Rt,ze],[-Rt,ze]],BalconyI:[[-Rt,0],[0,0],[0,Rt],[Rt,Rt],[Rt,ze],[-Rt,ze]],BalconyS:[[-Rt,Rt],[Rt,Rt],[Rt,ze],[-Rt,ze]],BalconyO:[[-Rt,Rt],[0,Rt],[0,ze],[-Rt,ze]],BalconyD:[[-Rt,Rt],[0,Rt],[0,0],[Rt,0],[Rt,Rt],[0,Rt],[0,ze],[-Rt,ze]]},Tp={StairW:[[[-Rt,0,xn],[Rt,0,xn],[Rt,ze,0],[-Rt,ze,0]]],RoofS:[[[-Rt,0,xn],[Rt,0,xn],[Rt,ze,0],[-Rt,ze,0]]],StairF:[[[-Rt,0,xn],[0,0,xn],[0,ze,0],[-Rt,ze,0]]],StairR:[[[-Rt,0,1.92],[0,0,1.92],[0,Rt,1.92],[-Rt,Rt,1.92]],[[-Rt,Rt,1.92],[0,Rt,1.92],[0,ze,0],[-Rt,ze,0]],[[0,0,1.92],[Rt,0,xn],[Rt,Rt,xn],[0,Rt,1.92]]],StairT:[[[0,Rt,1.92],[Rt,Rt,1.92],[Rt,ze,0],[0,ze,0]],[[-Rt,0,1.92],[Rt,0,1.92],[Rt,Rt,1.92],[-Rt,Rt,1.92]],[[-Rt,Rt,1.92],[0,Rt,1.92],[0,ze,xn],[-Rt,ze,xn]]],RoofC:[[[-Rt,0,0],[Rt,0,0],[0,Rt,1.92]],[[Rt,0,0],[Rt,ze,0],[0,Rt,1.92]],[[Rt,ze,0],[-Rt,ze,0],[0,Rt,1.92]],[[-Rt,ze,0],[-Rt,0,0],[0,Rt,1.92]]],RoofO:[[[-Rt,0,0],[Rt,0,xn],[-Rt,ze,0]],[[Rt,0,xn],[Rt,ze,0],[-Rt,ze,0]]],RoofI:[[[-Rt,0,xn],[Rt,0,xn],[-Rt,ze,0]],[[Rt,0,xn],[Rt,ze,xn],[-Rt,ze,0]]],RoofD:[[[-Rt,0,xn],[Rt,0,0],[Rt,ze,xn]],[[-Rt,0,xn],[Rt,ze,xn],[-Rt,ze,0]]]};function A_(n){let t=[],e=[],i=[],s=(a,l,c,u)=>{let h=l.map((_,m)=>_-a[m]),f=c.map((_,m)=>_-a[m]),p=[h[1]*f[2]-h[2]*f[1],h[2]*f[0]-h[0]*f[2],h[0]*f[1]-h[1]*f[0]],d=Math.hypot(...p)||1;p=p.map(_=>_/d),[a,l,c].forEach((_,m)=>{t.push(..._),e.push(...p),i.push(...u[m])})},r=(a,l,c)=>{let[u,...h]=a.map(d=>d.map(([_,m])=>new Qt(_,m)));di.area(u)<0&&u.reverse();for(let d of h)di.area(d)>0&&d.reverse();let f=[...u,...h.flat()],p=di.triangulateShape(u,h);for(let[d,_,m]of p)s(l(f[d],0),l(f[_],0),l(f[m],0),[c(f[d]),c(f[_]),c(f[m])]),s(l(f[d],1),l(f[m],1),l(f[_],1),[c(f[d]),c(f[m]),c(f[_])]);for(let d of[u,...h])d.forEach((_,m)=>{let g=d[(m+1)%d.length],y=[[...c(_).slice(0,2),1],[...c(g).slice(0,2),1]];s(l(_,0),l(g,1),l(g,0),[y[0],y[1],y[1]]),s(l(_,0),l(_,1),l(g,1),[y[0],y[0],y[1]])})};if(Ep[n])r(Ep[n],(a,l)=>[a.x,a.y,l?-.11:.11],a=>[a.x+Rt,a.y,0]);else if(wp[n])r([wp[n]],(a,l)=>[a.x,l?-.14:.04,a.y],a=>[a.x+Rt,a.y,0]);else for(let a of Tp[n]||Tp.StairW){let c=a.map(([p,d,_])=>[p,_+.03,d]),u=c.map(([p,d,_])=>[p,d-.17,_]),h=a.map(([p,d])=>[p+Rt,d,0]),f=a.length;for(let p=1;p<f-1;p++){let d=(c[p][0]-c[0][0])*(c[p+1][2]-c[0][2])-(c[p][2]-c[0][2])*(c[p+1][0]-c[0][0])<0,_=[0,p,p+1],m=[0,p+1,p],g=d?_:m,y=d?m:_;s(c[g[0]],c[g[1]],c[g[2]],g.map(M=>h[M])),s(u[y[0]],u[y[1]],u[y[2]],y.map(M=>h[M]))}for(let p=0;p<f;p++){let d=(p+1)%f,_=[[...h[p].slice(0,2),1],[...h[d].slice(0,2),1]];s(c[p],c[d],u[d],[_[0],_[1],_[1]]),s(c[p],u[d],u[p],[_[0],_[1],_[0]])}}let o=new Si;return o.setAttribute("position",new ce(t,3)),o.setAttribute("normal",new ce(e,3)),o.setAttribute("fa",new ce(i,3)),o}var no=`uniform sampler2D tDy;uniform mat4 mDy;uniform float uDy;
float hz(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ombreD(vec3 p){if(uDy<.5)return 1.;vec4 q=mDy*vec4(p,1.);if(max(abs(q.x),abs(q.y))>.98)return 1.;vec3 s=q.xyz*.5+.5;float o=0.,a0=hz(gl_FragCoord.xy)*6.283;
#ifdef LEGER
const int ND=4;
#else
const int ND=9;
#endif
for(int i=0;i<ND;i++){float a=a0+float(i)*2.4,r=sqrt((float(i)+.5)/float(ND))*.0011;o+=step(s.z-.0012,texture2D(tDy,s.xy+vec2(cos(a),sin(a))*r).r);}o/=float(ND);float b=smoothstep(.98,.80,max(abs(q.x),abs(q.y)));return mix(1.,o,b);}`,Ap="vec3 lum(vec3 a,float so,float ci){vec3 c=pow(max(a,0.),vec3(2.2))*(uSo*so+uCi*ci)*1.25*mix(vec3(1.),vec3(.50,.64,1.0),uNuit);c=c*(1.+c*.2)/(1.+c*.75)*.87;return pow(c,vec3(1./2.2));}";function Rp({U:n,COM:t,S:e,cam:i,R:s,tel:r,logiciel:o,sur:a,gene:l,boite:c}){let u=new sn;u.visible=!1,e.add(u);let h=null,f=0,p=0,d=100,_={...o?{}:{FIN:1},...r||o?{LEGER:1}:{}},m="attribute vec3 fa;attribute vec4 iP,iQ;varying vec3 vN,vF;varying vec4 vI;varying float vA;uniform float uNow;void main(){float c=cos(iP.w*1.5707963),s=sin(iP.w*1.5707963),age=uNow-iQ.z,fin=iQ.w-uNow;vec3 p=position;float k=iQ.y>9.5?smoothstep(0.,.20,age):1.;p.y*=mix(.25,1.,k);p.y+=(1.-k)*-.4;float d=1.-smoothstep(0.,.16,-fin);p=mix(vec3(0.,1.6,p.z>1.?2.56:0.),p,mix(.55,1.,d));vP=vec3(iP.x+p.x*c-p.z*s,iP.y+p.y,iP.z+p.x*s+p.z*c);vN=vec3(normal.x*c-normal.z*s,normal.y,normal.x*s+normal.z*c);vF=fa;vI=vec4(iQ.x,mod(iQ.y,10.),0.,0.);vA=age;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",g=t+l+no+`uniform vec3 uSo,uCi;uniform float uNuit;varying vec3 vN,vF;varying vec4 vI;varying float vA;${Ap}
float tr(float j,float l){float w=fwidth(j)*1.2,e=max(l,w);return (1.-smoothstep(e*.4,e,j))*min(1.,l/e);}
void main(){vec3 v=normalize(cameraPosition-vP),n=normalize(vN);if(dot(n,v)<0.)n=-n;float d=distance(cameraPosition,vP);vec2 q=vF.xy;float m=vI.x,op=pose(voile(.62));vec2 b2=min(q,vec2(5.12)-q);float H1=abs(n.y)>.3?5.12:3.84;float bo=min(min(q.x,5.12-q.x),min(q.y,H1-q.y)),pr=1.-smoothstep(50.,220.,d);vec3 c;float no=0.,no2=0.;
#ifdef FIN
no=texture2D(tN,q*vec2(.05,.35)+vP.xz*.01).r-.5;no2=texture2D(tN,q*.21+vP.y*.03).g-.5;
#endif
if(m<.5){float l=q.y/.427,i=floor(l),f=fract(l);c=mix(vec3(.72,.50,.30),vec3(.60,.39,.22),hz(vec2(i,3.)));c*=1.+no*.42*(.4+.6*pr)+no2*.12;c*=1.-.55*tr(min(f,1.-f),.045);float dg=abs((q.x/5.12)-(q.y/H1))*3.1;float cr=min(dg,abs((q.x/5.12)-(1.-q.y/H1))*3.1);float po=1.-smoothstep(.15,.17,dg);c=mix(c,vec3(.55,.36,.21)*(1.+no*.3),po);c*=1.-.45*tr(abs(dg-.16),.012);float ca=1.-smoothstep(.23,.25,bo);c=mix(c,vec3(.80,.58,.36)*(1.+no*.35),ca);c*=1.-.5*tr(abs(bo-.24),.012);}
else if(m<1.5){float r=floor(q.y/.32);vec2 k=vec2(fract(q.x/.72+mod(r,2.)*.5),fract(q.y/.32));float id=hz(vec2(floor(q.x/.72+mod(r,2.)*.5),r));c=mix(vec3(.60,.52,.47),vec3(.73,.62,.55),id);c=mix(c,vec3(.68,.44,.36),step(.80,id)*.6);c*=1.+no2*.30+no*.14;float j=min(min(k.x,1.-k.x)*2.2,min(k.y,1.-k.y));c=mix(c,vec3(.42,.38,.36),tr(j,.075)*.85);float ca=1.-smoothstep(.27,.29,bo);c=mix(c,vec3(.71,.68,.65)*(1.+no2*.25),ca);c*=1.-.45*tr(abs(bo-.28),.014);}
else{float f=q.x/.256,w=sin(f*6.283);c=vec3(.52,.58,.64)*(1.+no*.10+no2*.10);if(bo>.24&&bo<1e3){n=normalize(n+w*.28*pr*(abs(n.y)>.3?vec3(1.,0.,0.):cross(vec3(0.,1.,0.),n)));c*=1.+.14*w;}float ca=1.-smoothstep(.23,.25,bo);c=mix(c,vec3(.66,.70,.75),ca);c*=1.-.5*tr(abs(bo-.24),.013);float ri=length(vec2(min(q.x,5.12-q.x),fract(q.y/.64)*.64-.32)-vec2(.12,0.));c*=1.+.3*(1.-smoothstep(.03,.045,ri))*pr;}
if(vF.z>.5)c*=.78;
float so=max(dot(n,uSol),0.);if(so>0.)so*=ombreD(vP+n*.10);float ci=(.70+.30*n.y)*(.80+.20*smoothstep(0.,.5,bo));vec3 r=lum(c,so+.05,ci);
if(m>1.5){vec3 h=normalize(uSol+v);r+=uSolC*pow(max(dot(n,h),0.),40.)*so*.35;}
vec3 eq=vI.y<.5?vec3(.17,.58,1.):vec3(1.,.22,.28);r=mix(r,eq,vI.y<1.5?(.045+.42*tr(bo,.045)):0.);
float ne=exp(-vA*5.);r=mix(r,vec3(.55,.85,1.),ne*.75*step(0.,vA));
gl_FragColor=vec4(loin(r,d),op);}`,y={...n,uNow:{value:0}},M=new Oe({uniforms:y,defines:_,vertexShader:"varying vec3 vP;"+m,fragmentShader:g,side:Qe,alphaToCoverage:!r&&!o}),v=new Oe({uniforms:y,vertexShader:"varying vec3 vP;"+m,fragmentShader:"void main(){gl_FragColor=vec4(1.);}",side:Qe}),S=new Map,b=new sn,x=tt=>{let mt=S.get(tt);if(!mt){let At=A_(tt),L=256,X=pt=>{for(let dt of["iP","iQ"]){let Kt=new oi(new Float32Array(pt*4),4);Kt.setUsage(ir),At.setAttribute(dt,Kt)}};X(L),At.instanceCount=0;let K=new Ce(At,M),ot=new Ce(At,v);K.frustumCulled=ot.frustumCulled=!1,u.add(K),b.add(ot),S.set(tt,mt={g:At,L:[],cap:L,mk:X,sale:1,meshes:[K,ot]})}return mt},E=0,C=new Set,T=[],D=-1e9,O=tt=>{let mt=x(tt.s);mt.L.push(tt),mt.sale=1},I=tt=>{let mt=x(tt.s),At=mt.L.indexOf(tt);At>=0&&(mt.L[At]=mt.L.at(-1),mt.L.pop(),mt.sale=1)};function z(tt){if(!h)return;let mt=h.B;if(tt<D||tt>D+25){for(let X of S.values())X.L.length=0,X.sale=1;for(C.clear(),E=0;E<mt.length&&mt[E].t0<=tt;){let X=mt[E++];X.t1>tt&&(C.add(X),O(X))}}else for(;E<mt.length&&mt[E].t0<=tt;){let X=mt[E++];X.t1+.16>tt&&(C.add(X),O(X))}D=tt;for(let X of C)X.t1+(X.edit?0:.16)<=tt&&(C.delete(X),I(X));let At=i.position,L=(r?170:o?130:420)**2;if(!z.c||z.c.distanceToSquared(At)>400){(z.c||(z.c=new F)).copy(At);for(let X of S.values())X.sale=1}for(let X of S.values()){if(!X.sale)continue;if(X.sale=0,X.L.length>X.cap){for(;X.cap<X.L.length;)X.cap*=2;X.mk(X.cap)}let K=X.g.attributes.iP,ot=X.g.attributes.iQ,pt=0;for(let dt of X.L){let Kt=dt.x-At.x,bt=dt.z-At.z;Kt*Kt+bt*bt>L||(K.array.set([dt.x,dt.y,dt.z,dt.r],pt*4),ot.array.set([dt.m,(dt.e===h.eq?0:dt.e===255?2:1)+(dt.neuf&&!dt.edit?10:0),dt.t0,dt.t1],pt*4),pt++)}X.g.instanceCount=pt,K.clearUpdateRanges?.(),ot.clearUpdateRanges?.(),K.addUpdateRange?.(0,pt*4),ot.addUpdateRange?.(0,pt*4),K.needsUpdate=ot.needsUpdate=!0}}let G=Mp(r),$=Gc*3,k=new Float32Array(d*$*4),Z=new cs(k,$,d,ti,On);Z.minFilter=Z.magFilter=je;let Y=new oi(new Float32Array(d*4),4),et=new oi(new Float32Array(d*4),4);G.setAttribute("iA",Y),G.setAttribute("iC",et),G.instanceCount=0;let xt=`uniform sampler2D tOs;attribute vec2 os;attribute float zo,pw,kk;attribute vec4 iA,iC;varying vec3 vN,vO;varying float vZ;varying vec4 vC;
void main(){float g=iA.y;bool oui=kk<.5||(kk>19.5&&kk<29.5?abs(kk-20.-g)<.5:kk>29.5?iA.z>.5:abs(kk-1.-iA.x)<.5);if(!oui){gl_Position=vec4(2.,2.,2.,1.);return;}int l=gl_InstanceID,a=int(os.x)*3,b=int(os.y)*3;mat4 A=mat4(texelFetch(tOs,ivec2(a,l),0),texelFetch(tOs,ivec2(a+1,l),0),texelFetch(tOs,ivec2(a+2,l),0),vec4(0.,0.,0.,1.)),B=mat4(texelFetch(tOs,ivec2(b,l),0),texelFetch(tOs,ivec2(b+1,l),0),texelFetch(tOs,ivec2(b+2,l),0),vec4(0.,0.,0.,1.));vec4 p=vec4(position,1.),n=vec4(normal,0.);vP=mix((p*A).xyz,(p*B).xyz,pw);vN=mix((n*A).xyz,(n*B).xyz,pw);vZ=zo;vO=position;vC=vec4(iC.xyz,iA.w);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,Et={...n,tOs:{value:Z}},Zt=new Oe({uniforms:Et,defines:_,vertexShader:"varying vec3 vP;"+xt,fragmentShader:t+no+Ap.replace("vec3 lum","uniform vec3 uSo,uCi;uniform float uNuit;vec3 lum")+`varying vec3 vN,vO;varying float vZ;varying vec4 vC;
vec3 ton(float s,vec3 a,vec3 b,vec3 c,vec3 d){return s<.25?a:s<.5?b:s<.75?c:d;}
void main(){vec3 n=normalize(vN),v=normalize(cameraPosition-vP);float d=distance(cameraPosition,vP),z=floor(vZ+.5),s=vC.y;bool nous=vC.x<.5;vec3 e=nous?vec3(.10,.42,.95):vec3(.88,.13,.17),e2=nous?vec3(.05,.16,.42):vec3(.36,.05,.08),c;float br=.0;
if(z<.5){c=mix(e,e*vec3(.78,.80,.84),fract(s*7.));float b=smoothstep(.012,.008,abs(vO.x))*step(.02,vO.z);c=mix(c,e2,b*.9);c=mix(c,e2,smoothstep(1.335,1.340,vO.y)*step(abs(vO.x),.16)*step(.5,fract(s*3.)));c=mix(c,vec3(.93,.94,.96),smoothstep(.012,.009,abs(vO.y-1.325))*step(.15,abs(vO.x)+.15*step(.5,fract(s*3.))));c*=1.-.18*smoothstep(1.08,1.0,vO.y)*step(abs(vO.x),.18);}
else if(z<1.5){c=ton(fract(s*5.3),vec3(.16,.17,.21),vec3(.34,.31,.27),vec3(.13,.19,.31),vec3(.29,.33,.27));c*=1.-.25*smoothstep(.010,.006,abs(abs(vO.x)-.175));c=mix(c,c*1.35,smoothstep(.035,.03,abs(vO.y-.50)));}
else if(z<2.5){c=ton(vC.z,vec3(.96,.78,.66),vec3(.83,.61,.46),vec3(.60,.41,.29),vec3(.40,.27,.20));}
else if(z<3.5){c=ton(fract(s*9.1),vec3(.17,.12,.09),vec3(.42,.27,.15),vec3(.85,.68,.38),vec3(.08,.08,.10));br=.2;}
else if(z<4.5){c=mix(vec3(.12,.12,.14),vec3(.90,.91,.93),step(.6,fract(s*4.7)));c=mix(c,vec3(.95),step(vO.y,.018));}
else if(z<5.5){c=e2*1.15;br=.1;}
else if(z<6.5){c=vec3(.13,.14,.17);br=.35;}
else if(z<7.5){float r=vC.w;c=r<.5?vec3(.66,.69,.72):r<1.5?vec3(.38,.72,.28):r<2.5?vec3(.25,.60,.98):r<3.5?vec3(.66,.38,.88):r<4.5?vec3(.90,.60,.20):vec3(.95,.82,.32);br=.3;}
else if(z<8.5){c=vec3(.38,.72,.98);br=.6;}
else if(z<9.5)c=vec3(.60,.42,.26);else c=e2;
float so=max(dot(n,uSol),0.);if(so>0.)so*=ombreD(vP+n*.05);float ci=.66+.34*n.y;vec3 r=lum(c,so+.07,ci);float ri=pow(1.-max(dot(n,v),0.),3.);r+=mix(e,vec3(1.),.35)*ri*.34;r+=uSolC*pow(max(dot(n,normalize(uSol+v)),0.),30.)*so*br;gl_FragColor=vec4(loin(r,d*.6),1.);}`}),rt=new Ce(G,Zt),ft=new Ce(G,new Oe({uniforms:Et,vertexShader:"varying vec3 vP;"+xt,fragmentShader:"void main(){gl_FragColor=vec4(1.);}"}));rt.frustumCulled=ft.frustumCulled=!1,u.add(rt),b.add(ft);let vt=new Ce(G,new Oe({uniforms:Et,blending:Fl,blendSrc:Ho,blendDst:ko,depthWrite:!1,depthFunc:bs,vertexShader:"varying vec3 vP;"+xt,fragmentShader:"varying vec4 vC;varying vec3 vN,vP;void main(){float r=pow(1.-abs(dot(normalize(vN),normalize(cameraPosition-vP))),1.5);gl_FragColor=vec4(vC.x<.5?vec3(.25,.66,1.):vec3(1.,.30,.36),.10+.42*r);}"}));vt.frustumCulled=!1,vt.renderOrder=1,rt.renderOrder=1.5,u.add(vt);let Ft=new Map,wt={},qt=[];function fe(tt,mt){if(qt=[],!h)return;let At=i.position,L=0,X=[];for(let K of h.J.values()){let ot=K.o||(K.o={});if(K.la=!!Vc(K,tt,ot),!K.la){let dt=Ft.get(K.i);dt&&(dt.neuf=1);continue}let pt=Math.hypot(ot.x-At.x,ot.y-At.y,ot.z-At.z);K.d=pt,pt<(r?260:700)&&X.push(K)}X.sort((K,ot)=>(K.e===h.eq?0:1)-(ot.e===h.eq?0:1)||K.d-ot.d),X.length>d&&(X.length=d);for(let K of X){let ot=K.o,pt=Ft.get(K.i);pt||Ft.set(K.i,pt={neuf:1,g:K.i*1.618%7}),Math.abs(tt-(pt.t??tt))>.6&&(pt.neuf=1),pt.t=tt;let dt=Math.max(0,tt-(K.dt??-99)),Kt=Math.max(0,tt-(K.df??-99)),bt=(Kt<.35&&(ot.e&=~(qe.pose|qe.edit)),dt<.45&&(ot.e&=~(qe.pose|qe.edit),(ot.w?.[1].c||0)<4&&(ot.w=yp(K,K.dt)||ot.w)),bp(ot,pt,mt,tt,dt>0?dt:99,Kt)),ie=ot.y-(ot.e&qe.accroupi&&!(ot.e&qe.terre)||ot.e&qe.terre?.7:.94);if(pt.y=pt.neuf0===void 0||Math.abs(ie-pt.y)>1.2?ie:pt.y+(ie-pt.y)*Math.min(1,mt*22+(mt>.2?1:0)),pt.neuf0=1,!(ot.e&(qe.nage|qe.chute|qe.parap))){let Ae=a(ot.x,ot.z)-pt.y;Ae>0&&Ae<2.2&&(pt.y+=Ae)}let ee=pt.y,zt=Math.cos(ot.a),pe=Math.sin(ot.a),Ve=L*$*4,he=K.ech=K.d>130?Math.min(3.2,1+(K.d-130)*.0055):1;for(let Ae=0;Ae<Gc;Ae++){let Re=Ae*12,Je=Ve+Ae*12;for(let Ue=0;Ue<4;Ue++){let ln=Us[Re+Ue],Ai=Us[Re+4+Ue],si=Us[Re+8+Ue];k[Je+Ue]=(ln*zt+si*pe)*he+(Ue===3?ot.x:0),k[Je+4+Ue]=Ai*he+(Ue===3?ee:0),k[Je+8+Ue]=(-ln*pe+si*zt)*he+(Ue===3?ot.z:0)}}K.y0=ee;let oe=pt.bout;K.bout=[ot.x+(oe[0]*zt+oe[2]*pe)*he,ee+oe[1]*he,ot.z+(-oe[0]*pe+oe[2]*zt)*he];let ji=Math.abs(Math.sin(K.i*127.1)*43758.5)%1,Ge=Math.abs(Math.sin(K.i*311.7)*2543.5)%1;Y.array.set([ot.e&(qe.terre|qe.chute|qe.parap)?0:ot.e&(qe.pose|qe.edit)?2:ot.w?.[1].c||0,Math.floor(ji*2.999),ot.e&qe.parap?1:0,0],L*4),Y.array[L*4+3]=K.rar??0;{let Ae=ot.w?.[1].n||"";Y.array[L*4+3]=/_(X|Mythic)$/.test(Ae)?5:/_SR$/.test(Ae)?4:/_VR$/.test(Ae)?3:/_R$/.test(Ae)?2:/_UC$/.test(Ae)?1:0}et.array.set([K.e===h.eq?0:1,ji,Ge,0],L*4),qt.push(K),L++}G.instanceCount=L,Z.needsUpdate=Y.needsUpdate=et.needsUpdate=!0}let B=90,j=new Float32Array(B*18),J=new Float32Array(B*24),Q=new Be;Q.setAttribute("position",new mn(j,3).setUsage(ir)),Q.setAttribute("co",new mn(J,4).setUsage(ir));let ht=new Ce(Q,new Oe({transparent:!0,depthWrite:!1,side:Qe,blending:qr,vertexShader:"attribute vec4 co;varying vec4 c;void main(){c=co;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying vec4 c;void main(){gl_FragColor=c;}"}));ht.frustumCulled=!1,ht.renderOrder=8,u.add(ht);let Tt=160,Pt=new Float32Array(Tt*3),Mt=new Float32Array(Tt*4),Ct=new Be;Ct.setAttribute("position",new mn(Pt,3).setUsage(ir)),Ct.setAttribute("co",new mn(Mt,4).setUsage(ir));let Gt=new Ks(Ct,new Oe({transparent:!0,depthWrite:!1,blending:qr,uniforms:{uH:{value:800}},vertexShader:"attribute vec4 co;varying vec4 c;uniform float uH;void main(){c=vec4(co.rgb,1.);vec4 p=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(co.a*uH/-p.z,1.5,120.);}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.;float a=smoothstep(1.,.0,d);gl_FragColor=vec4(c.rgb*(a*a+smoothstep(.35,.0,d)*.8),1.);}"}));Gt.frustumCulled=!1,Gt.renderOrder=9,u.add(Gt);let Jt=(tt,mt)=>{let At=0,L=tt.length;for(;At<L;){let X=At+L>>1;tt[X].t<mt?At=X+1:L=X}return At},de=new F,Se=new F,N=new F;function Ot(tt){let mt=0,At=0,L=h.T;for(let X=Jt(L,tt-1.2);X<L.length&&L[X].t<=tt;X++){let K=L[X],ot=h.J.get(K.de);if(!ot)continue;let pt=ot.o?.w?.[1].c,dt=tt-K.t;if(pt===1||pt===2?ot.df=K.t:ot.dt=K.t,dt>.16)continue;let Kt=K.su>0&&h.J.has(K.su),bt=Kt?[1,.35,.3]:[1,.86,.45],ie=1-dt/.16;if(At<Tt-1&&(Pt.set([K.x,K.y,K.z],At*3),Mt.set([...bt.map(Ve=>Ve*ie),Kt?.75:.45],At++*4)),pt===1||pt===2||!ot.la||!ot.bout||mt>=B||(dt<.06&&At<Tt-1&&(Pt.set(ot.bout,At*3),Mt.set([1,.8,.45,.7],At++*4)),de.set(...ot.bout),Se.set(K.x,K.y,K.z),N.subVectors(Se,de),N.length()>400))continue;let ee=.012+i.position.distanceTo(de)*.0011,zt=N.clone().cross(N.copy(de).sub(i.position)).normalize().multiplyScalar(ee),pe=[de.clone().add(zt),de.clone().sub(zt),Se.clone().sub(zt),Se.clone().add(zt)];[0,1,2,0,2,3].forEach((Ve,he)=>{j.set([pe[Ve].x,pe[Ve].y,pe[Ve].z],(mt*6+he)*3),J.set([...bt,(Ve<2?.15:.9)*ie],(mt*6+he)*4)}),mt++}Q.setDrawRange(0,mt*6),Ct.setDrawRange(0,At);for(let X of[Q,Ct])for(let K in X.attributes)X.attributes[K].needsUpdate=!0}let te=r?1024:2048,re=o?null:new Un(te,te,{depthTexture:new ui(te,te,Qn),generateMipmaps:!1,minFilter:je,magFilter:je}),_t=new Rs(-1,1,1,-1,1,700),be=new os;be.add(b);function Vt(tt){if(!re)return;let mt=T_(i.position.distanceTo(tt)*1.15,28,120);_t.right!==mt&&(_t.left=_t.bottom=-mt,_t.right=_t.top=mt,_t.updateProjectionMatrix());let At=mt*2/te*8,L=Math.round(tt.x/At)*At,X=Math.round(tt.y/At)*At,K=Math.round(tt.z/At)*At;_t.position.set(L,X,K).addScaledVector(n.uSol.value,320),_t.lookAt(L,X,K),_t.updateMatrixWorld(),n.mDy.value.multiplyMatrices(_t.projectionMatrix,_t.matrixWorldInverse);let ot=n.tDy.value;n.tDy.value=null,s.setRenderTarget(re),s.clear(),s.render(be,_t),s.setRenderTarget(null),n.tDy.value=re.depthTexture,n.uDy.value=1}let le=document.createElement("div");le.className="j3",c.parentNode.append(le);let P=[],A=[],nt=new F,yt=(tt,mt,At,L,X)=>(nt.set(tt,mt,At).project(i),nt.z>1||Math.abs(nt.x)>1.05||Math.abs(nt.y)>1.1?null:[(nt.x+1)/2*L,(1-nt.y)/2*X]),gt=null,It=0;function Lt(tt,mt,At){let L=0;if(h&&ut.montreNoms!==0)for(let K of qt.slice().sort((ot,pt)=>ot.d-pt.d)){let ot=K.e===h.eq;if(L>=(r?10:26)||!ot&&K.d>190)continue;let pt=yt(K.o.x,K.y0+(K.o.e&17?1.55:2.12)*(K.ech||1),K.o.z,tt,mt);if(!pt)continue;let dt=P[L];dt||(P[L]=dt={el:document.createElement("div")},dt.el.innerHTML="<b></b><i><u></u><u></u></i><small></small>",le.append(dt.el),[dt.b,dt.i,dt.x]=dt.el.children,[dt.v,dt.s]=dt.i.children),L++,dt.q!==K&&(dt.q=K,dt.b.textContent=K.n.replace(/^sɐ /,"").replace(/ǃ$/,""),dt.el.className=ot?"nj":"aj",dt.b.style.background=ot?"#1566d6eb":"#c52a3be6",dt.w=0);let Kt=gt?.(K.i,At),bt=Kt?`${Math.round(Kt[1])},${Math.round(Kt[2])}`:"";dt.c!==bt&&(dt.c=bt,dt.i.style.display=Kt?"":"none",Kt&&(dt.v.style.width=`${Math.min(100,Kt[1])/2}%`,dt.s.style.width=`${Math.min(100,Kt[2])/2}%`));let ie=ut.notes?.get(K.i)||"";dt.nt!==ie&&(dt.nt=ie,dt.x.textContent=ie);let ee=ot||ie?1:Math.max(.35,1-K.d/230),zt=Math.max(.72,Math.min(1,1.12-K.d/190));dt.el.style.cssText=`transform:translate(${pt[0].toFixed(1)}px,${pt[1].toFixed(1)}px) translate(-50%,-100%) scale(${zt.toFixed(2)});opacity:${ee.toFixed(2)};z-index:${ot?3:2}`}for(let K=L;K<P.length;K++)P[K].q!==null&&(P[K].q=null,P[K].el.style.cssText="display:none");let X=0;if(h){let K=h.T;for(let ot=Jt(K,At-.9);ot<K.length&&K[ot].t<=At&&X<14;ot++){let pt=K[ot];if(!(pt.su>0)||pt.m<1||!h.J.has(pt.su))continue;let dt=(At-pt.t)/.9,Kt=yt(pt.x,pt.y+.3+dt*1.3,pt.z,tt,mt);if(!Kt)continue;let bt=A[X];bt||(A[X]=bt=document.createElement("div"),le.append(bt)),X++,bt.textContent=pt.m,bt.className=`dg${pt.c&1?" cr":""}${pt.c&2?" bo":""}`,bt.style.cssText=`transform:translate(${(Kt[0]+(ot%5-2)*9).toFixed(1)}px,${Kt[1].toFixed(1)}px) translate(-50%,-50%) scale(${(1.25-dt*.35).toFixed(2)});opacity:${(1-dt*dt).toFixed(2)}`}}for(let K=X;K<It;K++)A[K].style.cssText="display:none";It=X}let ut={montreNoms:1,notes:null,noms:Lt,G:u,get film(){return h},get vus(){return qt},charge(tt,mt,At,L,X){if(gt=L,h=tt?tt.J?tt:_p(tt,mt,X):null,h||Lt(1,1,0),h&&(h.eq=At),D=-1e9,Ft.clear(),u.visible=!!h,!h){n.uDy.value=0;for(let K of S.values())K.L.length=0,K.g.instanceCount=0;C.clear(),G.instanceCount=0,qt=[]}return h},maj(tt,mt,At){if(h){f=tt,y.uNow.value=tt,Gt.material.uniforms.uH.value=s.domElement.height;for(let L of h.J.values())L.dt=L.df=void 0;Ot(tt),fe(tt,mt),Ot(tt),z(tt),Vt(At)}},nb:()=>({joueurs:G.instanceCount,builds:[...S.values()].reduce((tt,mt)=>tt+mt.g.instanceCount,0)}),jette(){ut.charge(null),le.remove(),e.remove(u);for(let tt of S.values())tt.g.dispose();G.dispose(),Z.dispose(),re?.dispose(),re?.depthTexture?.dispose(),M.dispose(),Zt.dispose()}};return ut}var ve=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Cp=n=>()=>(n=n*16807%2147483647)/2147483647;function R_(){let n=[],t=[],e=[],i=[],s=[],r={tri(o,a,l,c,u=0,h,f){if(!h){let d=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],_=[l[0]-o[0],l[1]-o[1],l[2]-o[2]];h=[d[1]*_[2]-d[2]*_[1],d[2]*_[0]-d[0]*_[2],d[0]*_[1]-d[1]*_[0]];let m=Math.hypot(...h)||1;h=h.map(g=>g/m)}let p=Array.isArray(h[0])?h:[h,h,h];[o,a,l].forEach((d,_)=>{n.push(...d),t.push(...p[_]),e.push(...c),i.push(u),s.push(...f?f[_]:[0,0])})},quad(o,a,l,c,u,h=0,f=[[0,0],[1,0],[1,1],[0,1]]){r.tri(o,a,l,u,h,null,[f[0],f[1],f[2]]),r.tri(o,l,c,u,h,null,[f[0],f[2],f[3]])},boite(o,a,l,c,u,h,f,p=0,d={}){let _=d.haut||f,m=d.kh??p,g=d.sans||"";g.includes("s")||r.quad([o,l,h],[a,l,h],[a,c,h],[o,c,h],f,p),g.includes("n")||r.quad([a,l,u],[o,l,u],[o,c,u],[a,c,u],f,p),g.includes("e")||r.quad([a,l,h],[a,l,u],[a,c,u],[a,c,h],f,p),g.includes("o")||r.quad([o,l,u],[o,l,h],[o,c,h],[o,c,u],f,p),g.includes("h")||r.quad([o,c,h],[a,c,h],[a,c,u],[o,c,u],_,m),d.dessous&&r.quad([o,l,u],[a,l,u],[a,l,h],[o,l,h],f,0)},mur(o,a,l,c,u,h=[],f=3){let p=Math.hypot(a[0]-o[0],a[1]-o[1]),d=(a[0]-o[0])/p,_=(a[1]-o[1])/p,m=-_,g=d,y=(S,b,x=0)=>[o[0]+d*S-m*x,b,o[1]+_*S-g*x],M=[...new Set([0,p,...h.flatMap(S=>[S.u0,S.u1])])].sort((S,b)=>S-b),v=[...new Set([l,c,...h.flatMap(S=>[S.y0,S.y1])])].sort((S,b)=>S-b);for(let S=0;S<M.length-1;S++)for(let b=0;b<v.length-1;b++){let x=(M[S]+M[S+1])/2,E=(v[b]+v[b+1])/2;h.some(C=>x>C.u0&&x<C.u1&&E>C.y0&&E<C.y1)||r.quad(y(M[S],v[b]),y(M[S+1],v[b]),y(M[S+1],v[b+1]),y(M[S],v[b+1]),u,f)}for(let S of h){let b=S.d??.28,x=S.bord||u.map(T=>T*.8),E=S.u1-S.u0,C=S.y1-S.y0;if(r.quad(y(S.u0,S.y0),y(S.u0,S.y0,b),y(S.u0,S.y1,b),y(S.u0,S.y1),x),r.quad(y(S.u1,S.y0,b),y(S.u1,S.y0),y(S.u1,S.y1),y(S.u1,S.y1,b),x),r.quad(y(S.u0,S.y0),y(S.u1,S.y0),y(S.u1,S.y0,b),y(S.u0,S.y0,b),x),r.quad(y(S.u0,S.y1,b),y(S.u1,S.y1,b),y(S.u1,S.y1),y(S.u0,S.y1),x),r.quad(y(S.u0,S.y0,b),y(S.u1,S.y0,b),y(S.u1,S.y1,b),y(S.u0,S.y1,b),S.col||[.3,.36,.44],S.k??4,[[0,0],[E,0],[E,C],[0,C]]),S.croix!==0){let T=S.croix||Math.max(1,Math.round(E/1.7)),D=S.trav??(C>2.4?Math.round(C/1.9):1),O=.055,I=S.cadre||[.93,.92,.9],z=(G,$,k,Z)=>r.quad(y(G,k,b-.06),y($,k,b-.06),y($,Z,b-.06),y(G,Z,b-.06),I);for(let G=0;G<=T;G++){let $=Math.min(S.u1-O,Math.max(S.u0+O,S.u0+E*G/T));z($-O,$+O,S.y0,S.y1)}for(let G=0;G<=D;G++){let $=Math.min(S.y1-O,Math.max(S.y0+O,S.y0+C*G/D));z(S.u0,S.u1,$-O,$+O)}}if(S.garde){let D=[.85,.87,.9],O=Math.round(E/1.2);r.quad(y(S.u0,S.y0+.95-.07,.05),y(S.u1,S.y0+.95-.07,.05),y(S.u1,S.y0+.95,.05),y(S.u0,S.y0+.95,.05),D);for(let I=0;I<=O;I++){let z=S.u0+.04+(E-.08)*I/O;r.quad(y(z-.03,S.y0,.05),y(z+.03,S.y0,.05),y(z+.03,S.y0+.95,.05),y(z-.03,S.y0+.95,.05),D)}}}},cyl(o,a,l,c,u,h,f,p=12,d=0,_=1){for(let m=0;m<p;m++){let g=m/p*6.2832,y=(m+1)/p*6.2832,M=(C,T,D)=>[o+Math.sin(C)*T,D,a+Math.cos(C)*T],v=C=>[Math.sin(C),(u-h)/(c-l)*.8,Math.cos(C)],S=M(g,u,l),b=M(y,u,l),x=M(y,h,c),E=M(g,h,c);r.tri(S,b,x,f,d,[v(g),v(y),v(y)]),r.tri(S,x,E,f,d,[v(g),v(y),v(g)]),_&&h>.01&&r.tri([o,c,a],E,x,f,d,[0,1,0])}},boule(o,a,l,c,u,h,f,p=12,d=0,_=0,m=3){let g=Math.max(5,p*.6|0),y=Cp(m),M=Array.from({length:(p+1)*(g+1)},()=>1+(y()-.5)*_),v=(S,b)=>{let x=S%p/p*6.2832,E=b/g*Math.PI,C=b===0||b===g?M[b]:M[b*p+S%p],T=Math.sin(E);return[[o+Math.sin(x)*T*c*C,a-Math.cos(E)*u*(b===0||b===g?1:C),l+Math.cos(x)*T*h*C],[Math.sin(x)*T/c,-Math.cos(E)/u,Math.cos(x)*T/h].map((D,O,I)=>D/Math.hypot(...I))]};for(let S=0;S<g;S++)for(let b=0;b<p;b++){let x=v(b,S),E=v(b+1,S),C=v(b+1,S+1),T=v(b,S+1);S&&r.tri(x[0],E[0],C[0],f,d,[x[1],E[1],C[1]]),S<g-1&&r.tri(x[0],C[0],T[0],f,d,[x[1],C[1],T[1]])}},marches(o,a,l,c,u,h,f,p){for(let d=0;d<f;d++){let _=l+(c-l)*d/f,m=l+(c-l)*(d+1)/f,g=h-(h-u)*d/f,y=(h-u)/f;r.quad([o,g,m],[a,g,m],[a,g,_],[o,g,_],p),r.quad([o,g-y,m],[a,g-y,m],[a,g,m],[o,g,m],p.map(M=>M*.62))}},lampe(o,a,l,c=1,u=0){let h=[.62,.64,.68];r.cyl(o,a,l,l+6.2,.11,.075,h,7),r.boite(o+Math.min(0,c*1.5)-.06,o+Math.max(0,c*1.5)+.06,l+6.12,l+6.24,a+Math.min(0,u*1.5)-.06,a+Math.max(0,u*1.5)+.06,h);let f=o+c*1.35,p=a+u*1.35;r.boite(f-.55,f+.55,l+6,l+6.13,p-.22,p+.22,[1,.97,.9],5)},cypres(o,a,l,c=8.4,u=1){r.cyl(o,a,l,l+1,.2,.16,[.34,.25,.19],6),r.boule(o,l+c*.54,a,1.32,c*.47,1.32,[.21,.31,.2],13,12,.24,u),r.boule(o,l+c*.36,a,1.5,c*.28,1.5,[.18,.28,.18],12,12,.3,u+7)},haie(o,a,l,c,u,h=1.05,f=1){r.boule(o,l+h*.5,a,c/2*1.12,h*.62,u/2*1.15,[.36,.5,.22],16,12,.1,f),r.boite(o-c/2*.93,o+c/2*.93,l,l+h*.92,a-u/2*.86,a+u/2*.86,[.34,.48,.21],12)},geo(){let o=new Be,a=(l,c,u)=>o.setAttribute(l,new ce(c,u));return a("position",n,3),a("normal",t,3),a("teinte",e,3),a("sorte",i,1),a("uv2",s,2),o}};return r}var C_=[[[845,790],[760,790],[700,810],[660,845],[620,900],[610,950],[640,1020],[670,1080],[665,1150],[690,1215],[760,1250],[830,1265],[890,1300],[940,1350],[985,1400]],[[660,845],[600,835],[520,828],[460,850],[415,900],[395,960],[385,1030],[430,1110],[465,1190],[465,1265],[520,1320],[590,1370],[650,1430],[700,1500],[740,1570],[800,1620],[860,1620],[920,1590],[960,1540],[985,1480],[985,1400]],[[1120,1150],[1120,1200],[1095,1270],[1050,1310],[1e3,1360],[985,1400]],[[1095,1270],[1130,1340],[1180,1410],[1220,1470],[1260,1530]]].map(n=>n.map(([t,e])=>[(t/8-144)*1.4678,(e/8-116)*1.4678]));function P_(n){let t=ve("#a39a97"),e=ve("#cbb0a3"),i=Cp(11),s=(a,l,c,u,h,f)=>{let p=(m,g,y)=>{let M=a+Math.sin(c)*g+Math.cos(c)*m,v=l+Math.cos(c)*g-Math.sin(c)*m;return[M,n.sol(M,v)+y,v]},d=[[-u,h],[u,h],[u,-h],[-u,-h]],_=f.map(m=>m*(.93+i()*.13));n.quad(...d.map(([m,g])=>p(m,g,.13)),_,0),d.forEach((m,g)=>{let y=d[(g+1)%4];n.quad(p(...m,-.1),p(...y,-.1),p(...y,.13),p(...m,.13),_.map(M=>M*.6))})};for(let a of C_){let l=2;for(let c=0;c<a.length-1;c++){let[u,h]=[a[c],a[c+1]],f=Math.hypot(h[0]-u[0],h[1]-u[1]),p=Math.atan2(h[0]-u[0],h[1]-u[1]);for(;l<f;){let d=u[0]+(h[0]-u[0])*l/f,_=u[1]+(h[1]-u[1])*l/f;Math.hypot(d+30.6,_-86.6)>4.4&&Math.hypot(d+10.4,_-62.8)>4&&Math.hypot(d+90.3,_+15.2)>3.6&&s(d,_,p,1.55,1.42,t),l+=3.9}l-=f}}for(let[a,l]of[[-30.6,86.6],[-10.4,62.8]])for(let[c,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])s(a+c*1.75,l+u*1.75,.6*0,1.68,1.68,e);let r=(a,l,c)=>{let u=n.sol(a,l);return n.cyl(a,l,u-.8,u+.35,c,c,ve("#8d8786"),26),u+.35},o=ve("#8f8680");{let c=r(-14.7,48.8,4.2);n.boule(-14.7+.5,c+1.5,48.8,1.7,1.7,1.5,o,14),n.boule(-14.7+.5,c+3.7,48.8+.1,1.35,1.2,1.2,o,14);for(let u of[-1,1])n.boule(-14.7+.5+u*.95,c+4.7,48.8,.45,.45,.3,o,9),n.boule(-14.7+.5+u*1.05,c+.5,48.8+1.3,.6,.55,.8,o,9);n.boule(-14.7+.5,c+3.5,48.8+1.2,.55,.42,.4,o.map(u=>u*1.1),9),n.boule(-14.7-2.4,c+.8,48.8+.6,.8,.8,.7,o,11),n.boule(-14.7-2.4,c+1.9,48.8+.6,.65,.6,.6,o,11)}{let c=r(4.5,51.3,4.4),u=ve("#77806f");for(let h of[-1,1])n.boule(4.5+h*1.1,c+.5,51.3+.4,.9,.5,.7,u,9);n.cyl(4.5,51.3,c,c+2.6,.85,.6,u,10),n.boule(4.5,c+3.2,51.3,.9,.8,.8,u,10),n.boite(4.5+.2,4.5+2.2,c+2.2,c+2.5,51.3-.2,51.3+.2,ve("#55504c"));for(let h=0;h<9;h++){let f=2.2+h*.28;n.boule(4.5+Math.sin(f)*4.1,c+.5,51.3+Math.cos(f)*4.1,.55,.55,.55,u.map(p=>p*.8),7)}}{let c=n.sol(-76.5,36),u=ve("#ea8aa6"),h=ve("#d56e90");n.boule(-76.5,c+3.6,36,3.4,3.3,4.6,u,18),n.boule(-76.5,c+4.3,36-4.4,2.1,2,1.8,u,14),n.cyl(-76.5,36-6.1,c+3.6,c+4.6,.8,.8,h,10);for(let f of[-1,1]){n.boule(-76.5+f*1.4,c+6.4,36-4.1,.75,.8,.35,h,8);for(let p of[-2.4,2.4])n.cyl(-76.5+f*1.7,36+p,c-.3,c+1.6,.75,.85,h,9)}n.boite(-76.5-.8,-76.5+.8,c+6.85,c+6.98,36-.3,36+.3,ve("#5a3040"))}{let c=n.sol(-58,78),u=ve("#8a7768"),h=9;for(let f=0;f<h;f++){let p=f/h*6.283,d=(_,m=0)=>{let g=4.4*(1-_*.84)**1*(1+.25*Math.sin(_*3.1));return[-58+Math.sin(p+m)*g,c+_*9.4,78+Math.cos(p+m)*g]};for(let _=0;_<6;_++){let m=d(_/6),g=d((_+1)/6),y=d(_/6,6.283/h),M=.1;n.quad([m[0]-M,m[1],m[2]],[m[0]+M,m[1],m[2]],[g[0]+M,g[1],g[2]],[g[0]-M,g[1],g[2]],u),n.quad([m[0],m[1],m[2]-M],[m[0],m[1],m[2]+M],[g[0],g[1],g[2]+M],[g[0],g[1],g[2]-M],u),_&&n.quad([m[0],m[1]-M,m[2]],[y[0],y[1]-M,y[2]],[y[0],y[1]+M,y[2]],[m[0],m[1]+M,m[2]],u)}}n.boite(-58-1.3,-58+1.3,c+9.2,c+11.8,78-1.3,78+1.3,ve("#4b474f")),n.boule(-58+3.6,c+6,78-1.5,1.7,.5,1.6,Fu,9,0,.15,3),n.boule(-58-2.9,c+3.6,78+2.4,.5,2,1.4,Fu,9,0,.15,4),n.boule(-58-2.4,c+1,78+3.6,1.3,.9,.7,Fu,9,0,.15,5)}{let c=r(-38.6,102.9,5),u=[.36,.5,.24];n.haie(-38.6+1.7,102.9-1.4,c,3.4,1.1,1,3),n.haie(-38.6+1.7,102.9+1.5,c,3.4,1.1,1,4),n.haie(-38.6-2.3,102.9-.6,c,3,1.2,1,5),n.boule(-38.6,c+.5,102.9,.7,.6,.7,u,9,12,.1)}}var Fu=[.93,.72,.13];function I_(n){P_(n);let t=3.84,e=ve("#4a5584"),i=ve("#6d7580"),s=ve("#6c5aa2"),r=ve("#514482"),o=ve("#34345a"),a=ve("#cdb0a2"),l=ve("#b9a692"),c=ve("#ece5da"),u=ve("#e2b32c"),h=ve("#8d7722"),f=ve("#b1272e"),p=ve("#5a58b4"),d=[1,.82,.52],_=(B,j,J,Q,ht=t)=>n.quad([B,ht,Q],[j,ht,Q],[j,ht,J],[B,ht,J],a,1);_(-56,41,-30,27.5),_(41,52,-30,20);let m=(B,j,J=-1.5,Q=t)=>{let ht=Math.hypot(j[0]-B[0],j[1]-B[1]),Tt=(j[0]-B[0])/ht,Pt=(j[1]-B[1])/ht,Mt=-Pt,Ct=Tt,Gt=.36,Jt=(de,Se,N)=>[B[0]+Tt*de-Mt*N,Se,B[1]+Pt*de-Ct*N];n.quad(Jt(0,J,0),Jt(ht,J,0),Jt(ht,Q+.5,0),Jt(0,Q+.5,0),o,3),n.quad(Jt(0,Q+.5,0),Jt(ht,Q+.5,0),Jt(ht,Q+.5,Gt),Jt(0,Q+.5,Gt),ve("#8d86a4")),n.quad(Jt(ht,Q,Gt),Jt(0,Q,Gt),Jt(0,Q+.5,Gt),Jt(ht,Q+.5,Gt),ve("#5d5880"))};m([-56,27.5],[-15.2,27.5]),m([5.7,27.5],[41,27.5]),m([41,27.5],[41,20]),m([51.7,20],[52,20]),m([52,20],[52,-30]),m([-56,-30],[-56,27.5]),m([52,-30],[12,-30]),m([-24,-30],[-56,-30]);let g=ve("#cbbfb4"),y=[.8,.82,.86];n.marches(-15,5.5,27.5,32.7,0,t,13,g),n.marches(41.2,51.6,20,26,0,t,13,g);for(let B=0;B<11;B++){let j=t-B*t/11,J=-30-B*.5;n.quad([-24,j-t/11,J],[-24,j,J],[12,j,J],[12,j-t/11,J],g.map(Q=>Q*.65)),n.quad([12,j,J],[12,j,J+.5],[-24,j,J+.5],[-24,j,J],g)}let M=(B,j,J,Q=.34)=>{let ht=[[j,-1],[J,-1],[J,.35],[j,t+.5]];for(let Tt of[0,1]){let Pt=B+Tt*Q,Mt=ht.map(([Ct,Gt])=>[Pt,Gt,Ct]);Tt?n.quad(Mt[1],Mt[0],Mt[3],Mt[2],o,3):n.quad(Mt[0],Mt[1],Mt[2],Mt[3],o,3)}n.quad([B,.35,J],[B+Q,.35,J],[B+Q,t+.5,j],[B,t+.5,j],ve("#8d86a4")),n.quad([B,-1,J],[B+Q,-1,J],[B+Q,.35,J],[B,.35,J],o,3)};M(-15.35,27.5,32.9),M(5.5,27.5,32.9),M(41,20,26.2,.2),M(51.6,20,26.2);for(let B of[0,1,2,3,4])n.cyl(-4.7,27.8+B*1.2,t-B*.89-.1,t-B*.89+1,.045,.045,y,6);n.quad([-4.76,t+.93,27.7],[-4.64,t+.93,27.7],[-4.64,t-2.72,32.7],[-4.76,t-2.72,32.7],y),_(-19,10,32.7,38.6,.1),_(-50,28,-87.5,-35.4,.09),_(52,59,-35.4,28,.1),_(28,59,-46,-35.4,.09),n.quad([5,.13,-53],[24,.13,-53],[24,.13,-83],[5,.13,-83],ve("#8f837c"),11),n.quad([-2.2,.13,-72],[5,.13,-72],[5,.13,-104],[-2.2,.13,-104],ve("#8f837c"),11);let v=(B,j,J,Q,ht={})=>({u0:B,u1:j,y0:J,y1:Q,...ht}),S=(B,j)=>j.map(J=>({...J,u0:J.u0-B,u1:J.u1-B})),b=23.04,x=19.2;n.mur([-36.8,17.6],[-10.5,17.6],t,b,e,S(-36.8,[v(-35.9,-31.4,11.9,15,{d:2.2,k:3,col:ve("#5c6470"),croix:0,garde:1}),v(-25.9,-16.4,12.2,15.3,{d:2.2,k:3,col:ve("#5c6470"),croix:0,garde:1}),v(-36.3,-31.6,7.4,9.6,{k:5,col:d}),v(-31.2,-26.4,7.4,9.6,{k:5,col:d}),v(-30.8,-26.8,t+.02,6.9,{d:.5,k:4,croix:2,trav:1}),v(-21.3,-16.2,7.7,10.4,{k:5,col:d,croix:2})])),n.mur([-36.8,-17],[-36.8,17.6],t,b,e,[v(22,33.8,7.4,9.6,{k:5,col:d}),...[2,4.4,6.8].flatMap(B=>[8.5,12.4,16.2,19.6].map(j=>v(B,B+.9,j,j+1.3,{k:4,croix:1}))),...[27,30].flatMap(B=>[12,15,18].map(j=>v(B,B+.8,j,j+1.2,{k:4,croix:1}))),v(12,15.5,t+.02,7,{d:.5,croix:2})]),n.mur([-10.5,-17],[-36.8,-17],t,b,e,[v(1.2,24.8,t+.5,8.9,{k:5,col:d,d:.5}),...[2,7.5,13,18.5].flatMap(B=>[11.8,16.6].map(j=>v(B,B+3.4,j,j+2.3,{})))]),n.mur([-10.5,17.6],[-10.5,2],t,b,e,[v(3,7,16.4,18.8,{k:5,col:d})]),n.mur([-10.5,-12],[-10.5,-17],t,b,e),n.boite(-37.9,-25.7,10.25,10.72,17.6,19.6,f,0,{dessous:1}),n.boite(-38.8,-36.8,10.25,10.72,5,19.6,f,0,{dessous:1}),n.boite(-37.4,-9.8,9.4,9.85,-20.2,-17,f,0,{dessous:1}),n.mur([4.4,15.4],[36,15.4],t,x,i,S(4.4,[v(10.6,11.6,14.9,17.3,{k:5,col:d,croix:1}),v(12.8,13.8,14.9,17.3,{k:5,col:d,croix:1}),v(14.9,16,7,10.5,{croix:1}),v(17.4,18.5,7,10.5,{croix:1}),v(28.7,29.7,14.9,17.3,{k:5,col:d,croix:1}),v(31.8,35.4,t+.02,7.5,{d:.5,croix:2})])),n.mur([36,15.4],[36,-17],t,x,i,[v(1.2,6.4,t+.02,7.5,{d:.5,croix:3}),v(11.2,12.1,10.5,14.6,{croix:1}),v(13.6,14.5,10.5,14.6,{croix:1}),v(18,29,6.2,9.4,{k:5,col:d})]),n.mur([36,-17],[4.4,-17],t,x,i,[v(2,6.5,t+.02,7.4,{d:.5,croix:3}),...[14.5,18.5,22.5,26.5].flatMap(B=>[7.2,12.4].map(j=>v(B,B+2.4,j,j+2.9,{croix:2})))]),n.mur([4.4,2],[4.4,15.4],t,x,i,[v(5.5,9.5,12.6,15.6,{})]),n.mur([4.4,-17],[4.4,-12],t,x,i);let E={col:d,k:5,d:.4};n.mur([-10.5,2],[4.4,2],t,19.2,i.map(B=>B*.9),[v(.8,14.1,9.4,13.9,{...E}),v(.8,8.6,t+.02,8.2,{d:.5,k:4})]),n.mur([4.4,-12],[-10.5,-12],t,19.2,i.map(B=>B*.9),[v(1,13.9,t+.4,13.6,{...E})]),n.boite(-10.5,5.2,14.65,15.4,2,15.9,r,2,{haut:s,dessous:1}),n.boite(-10.5,2.6,14.7,15.2,-15.6,-12,c,0,{dessous:1}),n.boite(-10.5,4.4,19.2,19.7,-12,2,r,2,{haut:l,kh:0}),n.boite(-3.5,4.4,8.5,9,2,6.2,l,0,{dessous:1}),n.marches(1.2,4.2,6.2,14.2,t,9,15,g),n.quad([1.15,9.9,6.2],[1.25,9.9,6.2],[1.25,t+1,14.2],[1.15,t+1,14.2],y);for(let B=0;B<6;B++)n.cyl(1.2,6.4+B*1.5,8.6-B*.97,9.8-B*.97,.04,.04,y,5);let C=(B,j,J,Q,ht,Tt,Pt,Mt)=>{n.quad([B,ht,Q],[j,ht,Q],[j,ht,J],[B,ht,J],l,0);let Ct=.55;for(let[Gt,Jt,de,Se]of[[B,j,Q-Ct,Q],[B,j,J,J+Ct],[B,B+Ct,J,Q],[j-Ct,j,J,Q]])n.boite(Gt-Mt*(Gt===B),Jt+Mt*(Jt===j),Pt-.75,Pt+.25,de-Mt*(de===J),Se+Mt*(Se===Q),Tt,0,{dessous:1})};C(-36.8,-10.5,-17,17.6,22.2,r,b,.35),C(4.4,36,-17,15.4,18.6,c,x,.12);let T=(B,j,J,Q,ht,Tt,Pt)=>{n.boite(B-.3,j+.3,ht,ht+.55,J-.3,Q+.3,c),n.quad([B,ht+.58,Q],[j,ht+.58,Q],[j,ht+.58,J],[B,ht+.58,J],[.42,.56,.66],4,[[0,0],[j-B,0],[j-B,Q-J],[0,Q-J]]);for(let Mt=0;Mt<=Tt;Mt++){let Ct=B+(j-B)*Mt/Tt;n.boite(Ct-.11,Ct+.11,ht+.5,ht+.72,J,Q,c)}for(let Mt=0;Mt<=Pt;Mt++){let Ct=J+(Q-J)*Mt/Pt;n.boite(B,j,ht+.5,ht+.71,Ct-.11,Ct+.11,c)}};T(-21.8,-11.6,-11.2,-5.6,22.2,3,1),T(8.2,18.8,-11.2,.4,18.6,3,3);let D=B=>25.2-.0814*B,O=[-38.6,-23.9,-9.5,7,21.6,38.2],I=[-17.8,-12.8,13.2,18],z=1.05,G=(B,j)=>j===1&&(B===1||B===3),$=(B,j)=>B>=0&&j>=0&&B<5&&j<3&&!G(B,j);for(let B=0;B<5;B++)for(let j=0;j<3;j++){if(G(B,j))continue;let[J,Q,ht,Tt]=[O[B],O[B+1],I[j],I[j+1]],Pt=D(J),Mt=D(Q);n.quad([J,Pt,Tt],[Q,Mt,Tt],[Q,Mt,ht],[J,Pt,ht],s,2),n.quad([J,Pt-z,ht],[Q,Mt-z,ht],[Q,Mt-z,Tt],[J,Pt-z,Tt],r.map(Gt=>Gt*.85));let Ct=r.map(Gt=>Gt*.72);$(B,j+1)||n.quad([J,Pt-z,Tt],[Q,Mt-z,Tt],[Q,Mt,Tt],[J,Pt,Tt],Ct),$(B,j-1)||n.quad([Q,Mt-z,ht],[J,Pt-z,ht],[J,Pt,ht],[Q,Mt,ht],Ct),$(B+1,j)||n.quad([Q,Mt-z,Tt],[Q,Mt-z,ht],[Q,Mt,ht],[Q,Mt,Tt],Ct),$(B-1,j)||n.quad([J,Pt-z,ht],[J,Pt-z,Tt],[J,Pt,Tt],[J,Pt,ht],Ct)}for(let[B,j,J]of[[-34.5,15,22.2],[-14,15.2,22.2],[-34.5,-14.6,22.2],[-14,-14.6,22.2],[6.6,13,18.6],[22.8,13.2,18.6],[33.6,13,18.6],[6.6,-14.6,18.6],[22.8,-14.6,18.6],[33.6,-14.6,18.6]])n.cyl(B,j,J,D(B)-z+.05,.32,.32,[.66,.68,.72],10);let k=(B,j,J,Q,ht)=>{n.boite(B,j,-.2,ht,J,Q,h,6),n.boite(B-.3,j+.3,ht,ht+.8,J-.3,Q+.3,u,6,{dessous:1})};k(20.5,27,15.4,18.6,19.7),k(21.4,27,-21.6,-17,19.7),n.boite(33.4,40.4,10.9,11.55,7.6,19.4,u,0,{haut:c,dessous:1});for(let[B,j]of[[39.8,18.8],[39.8,8.4],[34.4,18.8]])n.cyl(B,j,t,10.95,.16,.16,c,8);let Z=[1,.28,.78],Y=[.25,.85,1],et=(B,j,J,Q,ht)=>n.boite(B,j,J,Q,17.72,17.95,ht,8);n.boite(-23.6,-12.6,15.7,21.5,17.6,17.74,ve("#2b2d4d")),et(-23.3,-12.9,21.1,21.3,Z),et(-23.3,-12.9,15.9,16.1,Z),et(-23.3,-23.1,15.9,21.3,Z),et(-13.1,-12.9,15.9,21.3,Z);for(let[B,j]of[[0,3.4],[1,2.6],[2,3.8],[3,2.2],[4,3.1]])et(-21.9+B*1.75,-21.1+B*1.75,16.8,16.8+j,B%2?Z:Y);et(-22.3,-13.8,16.5,16.65,Y);let xt=(B,j,J,Q,ht,Tt,Pt)=>{n.boite(B-.16,j+.16,J-.16,Q+.16,ht,ht+.14,ve("#23242c")),n.quad([B,J,ht+.16],[j,J,ht+.16],[j,Q,ht+.16],[B,Q,ht+.16],Tt,Pt)};xt(6.4,10,5.9,12.4,15.4,[.92,.62,.35],9),xt(31.6,34.6,11.9,16.8,15.4,[.3,.8,.78],9),n.boite(36,36.2,12.9,18.6,-16.6,-4.6,ve("#23242c")),n.quad([36.22,13.1,-4.8],[36.22,13.1,-16.4],[36.22,18.4,-16.4],[36.22,18.4,-4.8],[.62,.32,.95],13),n.boite(-44,-36.8,t,7.5,-3,6.7,e,3),n.boite(-44.5,-36.8,7.5,7.95,-3.5,7.2,u,0,{haut:l,dessous:1});let Et=(B,j,J,Q)=>{n.quad([B,t+.1,Q],[j,t+.1,Q],[j,t+.1,J],[B,t+.1,J],ve("#6f9a2a"),7);for(let[ht,Tt,Pt,Mt]of[[B-.25,j+.25,Q,Q+.25],[B-.25,j+.25,J-.25,J],[B-.25,B,J,Q],[j,j+.25,J,Q]])n.boite(ht,Tt,t,t+.28,Pt,Mt,ve("#a98f82"))};Et(37.6,47.6,-21,4),Et(-53,-45.2,-13,5),n.haie(42,3,t+.1,8.6,1.5,1.3,3),n.haie(46.6,-6,t+.1,1.5,12,1.3,4),n.haie(42,-20,t+.1,8,1.4,1.3,5);for(let[B,j]of[[40.5,-3],[43,-7],[40.8,-11],[43.6,-14.5]])n.boite(B-.55,B+.55,t+.1,t+.42,j-.9,j+.9,[.93,.55,.18]),n.boite(B-.55,B+.55,t+.42,t+.95,j-.9,j-.72,[.93,.55,.18]);n.cyl(-48.5,-5,t,t+3,.34,.22,ve("#7a5b45"),8);for(let[B,j,J,Q,ht]of[[0,5.4,0,2.7,1],[1.7,4.6,.8,1.9,2],[-1.6,4.7,.5,2,3],[.2,4.5,-1.7,1.9,4],[.3,6.8,.2,1.7,5]])n.boule(-48.5+B,t+j,-5+J,Q,Q*.82,Q,ve("#c3a3a2"),13,12,.2,ht);[[-54.5,-7.5],[-54.3,15.5],[-41,25.8],[-23.2,25.9],[13,25.6],[27.4,25.1],[50,-12],[50,6],[-48,-27],[30,-27.5]].forEach(([B,j],J)=>n.cypres(B,j,t,8.1+J*37%10*.1,J+2)),n.cypres(56,49.2,0,8.4,21),n.cypres(55.6,9,0,8.2,22);for(let[B,j,J,Q]of[[-55,25.6,1,0],[-18,25.6,0,-1],[8.6,25.6,0,-1],[36.4,25.2,0,-1],[50.8,9.4,-1,0],[50.8,-20,-1,0],[-55,-20,1,0]])n.lampe(B,j,t,J,Q);n.lampe(55.5,36,0,-1,0),n.lampe(21.8,40,0,1,0);for(let[B,j,J]of[[-37,25.9,6],[-29,25.9,5],[18.8,25.9,5],[22.4,25.9,3],[-52.5,8.5,1.4]])n.haie(B,j,t,J,1.3,1,B|0||1);let Zt=(B,j,J)=>{n.cyl(B,j,J,J+.8,.1,.1,c,6),n.cyl(B,j,J+.8,J+.9,.85,.85,c,16);for(let Q=0;Q<4;Q++)n.cyl(B+Math.sin(Q*1.571)*1.35,j+Math.cos(Q*1.571)*1.35,J,J+.48,.3,.3,c,9)};Zt(38.6,23.4,t),Zt(-9,22.6,t),Zt(30,22,t),Zt(-33,23,t);for(let[B,j]of[[-24,20.4],[-14,21],[12,18.6],[16,18.6]]){n.boite(B-1,B+1,t+.38,t+.5,j-.3,j+.3,ve("#a97c4f"));for(let J of[-.8,.8])n.boite(B+J-.07,B+J+.07,t,t+.4,j-.25,j+.25,[.3,.3,.34])}let rt=(B,j,J=40)=>Array.from({length:J+1},(Q,ht)=>{let Tt=ht/J*6.2832,Pt=Math.cos(Tt),Mt=Math.sin(Tt),Ct=.62;return[-6.4+Math.sign(Pt)*Math.abs(Pt)**Ct*B,-45+Math.sign(Mt)*Math.abs(Mt)**Ct*j]}),ft=rt(9.2,5.2),vt=rt(8.4,4.4);for(let B=0;B<40;B++){let[j,J,Q,ht]=[ft[B],ft[B+1],vt[B+1],vt[B]];n.quad([J[0],-.3,J[1]],[j[0],-.3,j[1]],[j[0],.75,j[1]],[J[0],.75,J[1]],ve("#a99a93"),3),n.quad([j[0],.75,j[1]],[ht[0],.75,ht[1]],[Q[0],.75,Q[1]],[J[0],.75,J[1]],c),n.tri([-6.4,.5,-45],[Q[0],.5,Q[1]],[ht[0],.5,ht[1]],ve("#3f9fae"),14,[0,1,0])}n.cyl(-6.4,-45,.2,1.5,1.7,1.2,ve("#8b8178"),10),n.boule(-6.4,2.6,-45,1.1,1.5,.8,ve("#c9bca8"),10,0,.3,6),n.boule(-5.5,3.9,-44.8,.8,.6,.55,ve("#c9bca8"),9,0,.25,9);let Ft=(B,j,J,Q,ht,Tt=p,Pt=1.1)=>{n.quad([B,ht-.35,Q],[j,ht-.35,Q],[j,ht-.35,J],[B,ht-.35,J],Tt,2);for(let[Ct,Gt,Jt,de]of[[B-Pt,j+Pt,Q-1+Pt,Q+Pt],[B-Pt,j+Pt,J-Pt,J+1-Pt],[B-Pt,B+1-Pt,J-Pt+1,Q+Pt-1],[j-1+Pt,j+Pt,J-Pt+1,Q+Pt-1]])n.boite(Ct,Gt,ht-.75,ht,Jt,de,r,0,{dessous:1});n.quad([B-Pt,ht-.7,J-Pt],[j+Pt,ht-.7,J-Pt],[j+Pt,ht-.7,Q+Pt],[B-Pt,ht-.7,Q+Pt],r.map(Ct=>Ct*.7))},wt=(B,j,J,Q,ht,Tt={})=>{n.mur([B,Q],[j,Q],-1,ht-.5,e,Tt.s),n.mur([j,Q],[j,J],-1,ht-.5,e,Tt.e),n.mur([j,J],[B,J],-1,ht-.5,e,Tt.n),n.mur([B,J],[B,Q],-1,ht-.5,e,Tt.o)},qt=(B,j,J,Q=1.1,ht=1.6)=>Array.from({length:B},(Tt,Pt)=>v(j*(Pt+.5)/B-Q/2,j*(Pt+.5)/B+Q/2,J,J+ht,{croix:1}));wt(-47,-26.8,-69.4,-34.8,11.4,{e:[v(3,6.4,.02,3.2,{d:.5,croix:2}),v(8.6,13.6,1,3.4,{k:5,col:d}),...qt(7,34.6,6.6)],s:[v(4,9,1,3.4,{k:5,col:d}),...qt(4,20.2,6.6)],o:qt(7,34.6,6.6),n:[]}),Ft(-47,-26.8,-69.4,-34.8,11.6),T(-40.8,-33.4,-62,-47.4,11.2,1,3),wt(-43,-26.8,-83,-69.4,7.5,{e:[v(3.4,5.4,.02,3,{d:.4,croix:1}),...[1,7,9.4].map(B=>v(B,B+.9,2,5,{k:5,col:d,croix:1}))],n:qt(3,16.2,2.2,2.4,2.4)}),Ft(-43,-26.8,-83,-70.5,7.7),n.boite(-26.8,-24.6,3.5,3.8,-75.6,-72.2,ve("#ef9db4"),0,{dessous:1}),k(-51.6,-46.9,-59.4,-54.4,14),k(-26.9,-22.6,-59.4,-54.4,14),n.cyl(-31,-76.8,7.4,9.6,.7,1.7,ve("#e8c48e"),14),[[0,1.7,1,.5,.68],[.1,1.45,.8,.94,.74],[0,1,.6,.98,.97]].reduce((B,[j,J,...Q])=>(n.boule(-31+j,B+J*.5,-76.8,J,J*.72,J,Q,14),B+J*.95),9.5),wt(4.6,18.2,-102,-88.2,5.2,{s:[v(2,6,.8,3.4,{k:5,col:d}),v(8,10,.02,3.2,{d:.4,croix:1})],o:qt(2,13.8,1.4,2,1.8),e:qt(2,13.8,1.4,2,1.8)}),Ft(4.6,18.2,-102,-88.2,5.5);let fe=(B,j,J)=>{n.boite(B-.8,B+.8,J,J+1.2,j-.7,j+.7,ve("#a79f9b")),n.boite(B+.8,B+4.4,J+.5,J+1,j-.25,j+.25,[.93,.93,.95]),n.boite(B+3.9,B+4.4,J+.5,J+1,j-.25,j+2.4,[.93,.93,.95]),n.boite(B+1.6,B+2.1,J+.45,J+.95,j,j+2,[.93,.93,.95])};fe(8.6,-92,5.2),n.quad([22,.09,52],[53,.09,52],[53,.09,29.4],[22,.09,29.4],ve("#8f837c"),11);for(let B=0;B<9;B++){let j=30.6+B*2.1;n.quad([24.5,.13,j+1.9],[32.6,.13,j+.25],[32.6,.13,j],[24.5,.13,j+1.65],[.94,.92,.88])}for(let B of[24.3,32.6])n.quad([B,.13,49.3],[B+.2,.13,49.3],[B+.2,.13,30.4],[B,.13,30.4],[.94,.92,.88]);_(52,58,28,75,.12),n.boite(20.7,21.1,-.5,1.5,28,51,o,3,{haut:c,kh:0}),n.boite(57.7,58,-.3,.55,56,75,o,3,{haut:ve("#8d86a4"),kh:0}),n.boite(57.7,58,-.3,.55,28,40,o,3,{haut:ve("#8d86a4"),kh:0});{let Tt=(Pt,Mt=1)=>{let Ct=-Math.PI*.02-Math.PI*(Pt/22)*1;return[33.5+Math.sin(Ct)*8.2*Mt,60.2+Math.cos(Ct)*8.6*Mt]};for(let Pt=0;Pt<22;Pt++){let[Mt,Ct,Gt,Jt]=[Tt(Pt),Tt(Pt+1),Tt(Pt+1,.955),Tt(Pt,.955)],de=2.2;n.quad([Ct[0],-.4,Ct[1]],[Mt[0],-.4,Mt[1]],[Mt[0],de,Mt[1]],[Ct[0],de,Ct[1]],e,3),n.quad([Mt[0],de,Mt[1]],[Jt[0],de,Jt[1]],[Gt[0],de,Gt[1]],[Ct[0],de,Ct[1]],c),n.quad([Jt[0],.1,Jt[1]],[Gt[0],.1,Gt[1]],[Gt[0],de,Gt[1]],[Jt[0],de,Jt[1]],c.map(Se=>Se*.85)),n.tri([33.5,.14,60.2],[Gt[0],.14,Gt[1]],[Jt[0],.14,Jt[1]],l,10,[0,1,0])}n.quad([33.5,.14,60.2+8.6*.955],[40.2,.14,60.2+8.6*.955],[40.2,.14,60.2-8.6*.955],[33.5,.14,60.2-8.6*.955],l,10)}n.cyl(32.6,57,.1,.9,1.5,1.7,ve("#7b6a5c"),11),n.boule(32.6,1.7,57,1.35,.9,1.35,[.97,.56,.12],14,0,.06,3),n.cyl(32.6,57,2.4,2.9,.5,.1,[.98,.78,.25],9),wt(40.6,52.6,56,71.8,5.6,{e:[v(5.6,10.2,.02,3.3,{d:.45,croix:3}),v(1.6,2.6,1.8,3,{k:5,col:d,croix:1}),v(13,14,1.8,3,{k:5,col:d,croix:1})],s:[v(1.6,2.8,2,3.2,{k:5,col:d,croix:1}),v(9,10.2,2,3.2,{k:5,col:d,croix:1})],o:qt(3,15.8,1.8)}),Ft(40.6,52.6,56,71.8,6),fe(44,60.5,5.7)}var D_={br:[{f:I_,px:1154,py:956,base:23,c:[-12,-2],r:124,h:30}]};function Pp({U:n,COM:t,sur:e,enM:i,tel:s,logiciel:r,R:o,gene:a,doux:l,k:c}){let u=new sn,h=[],f=r||s?1024:2048,p=new ri({side:Qe});p.colorWrite=!1;for(let _ of D_[c]||[]){let m=R_(),[g,y]=i(_.px,_.py);m.sol=(G,$)=>e(g+G,y+$)-_.base,_.f(m);let M=m.geo();M.translate(g,_.base,y),M.computeBoundingSphere();let v=G=>new Un(G,G,{depthTexture:new ui(G,G,Qn),generateMipmaps:!1,minFilter:je,magFilter:je}),S=v(f),b=v(f/2),x=()=>new Rs(-_.r,_.r,_.r,-_.r,1,600),E=x(),C=x(),T=new F(g+_.c[0],_.base+6,y+_.c[1]),D={...n,tO:{value:S.depthTexture},tT:{value:b.depthTexture},mO:{value:new we},mT:{value:new we},uB:{value:_.base},uPx:{value:1/f}},O=new Ce(M,new Oe({uniforms:D,defines:r?{}:s?{FIN:1,PETIT:1}:{FIN:1},side:Qe,alphaToCoverage:l,vertexShader:"attribute vec3 teinte;attribute float sorte;attribute vec2 uv2;varying vec3 vC,vN,vP;varying float vS;varying vec2 vQ;void main(){vP=position;vC=teinte;vN=normal;vS=sorte;vQ=uv2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:t+a+no+`
uniform sampler2D tO,tT;uniform mat4 mO,mT;uniform vec3 uSo,uCi,uHaut;uniform float uNuit,uB,uPx;varying vec3 vC,vN;varying float vS;varying vec2 vQ;
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 lum(vec3 a,float so,float ci){vec3 c=lin(a)*(uSo*so+uCi*ci)*1.25*mix(vec3(1.),vec3(.50,.64,1.0),uNuit);c=c*(1.+c*.2)/(1.+c*.75)*.87;return pow(c,vec3(1./2.2));}
float trait(float j,float l){float w=fwidth(j)*1.3,e=max(l,w);return (1.-smoothstep(e*.45,e,j))*min(1.,l/e);}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float ombre(vec3 p,vec3 n,float d){vec4 q=mO*vec4(p+n*.14+uSol*.05,1.);vec3 s=q.xyz*.5+.5;if(max(abs(q.x),abs(q.y))>.995)return 1.;
#ifdef PETIT
const int N=5;
#else
const int N=12;
#endif
float o=0.,a0=h1(gl_FragCoord.xy)*6.283;for(int i=0;i<N;i++){float a=a0+float(i)*2.4,r=sqrt((float(i)+.5)/float(N))*uPx*1.7;o+=step(s.z-.00045,texture2D(tO,s.xy+vec2(cos(a),sin(a))*r).r);}return o/float(N);}
// ce que le ciel \xE9claire : regard\xE9 dans la carte des hauteurs vue du dessus
float ciel(vec3 p,vec3 n){vec4 q=mT*vec4(p+n*.35,1.);vec2 s=q.xy*.5+.5;float z=q.z*.5+.5,o=0.,a0=h1(gl_FragCoord.yx)*6.283;
#ifdef PETIT
const int N=5;
#else
const int N=10;
#endif
for(int i=0;i<N;i++){float a=a0+float(i)*2.4,r=(.6+float(i)*float(i)*.13*(10./float(N)))/${(2*_.r).toFixed(1)};float h=(z-texture2D(tT,s+vec2(cos(a),sin(a))*r).r)*599.;o+=clamp(h/(r*${(2*_.r).toFixed(1)}+.8),0.,1.);}return 1.-.78*o/float(N);}
void main(){vec3 e=cameraPosition-vP,v=normalize(e),n=normalize(vN);float d=length(e);float op=pose(voile(.74));if(dot(n,v)<-.12)n=-n;vec3 c=vC;float s=floor(vS+.5),br=0.,em=0.,y=vP.y-uB;float pr=1.-smoothstep(60.,260.,d),mi=1.-smoothstep(200.,900.,d);vec2 w=abs(n.y)>.6?vP.xz:abs(n.x)>.6?vec2(vP.z,vP.y):vec2(vP.x,vP.y);
#ifdef FIN
float g1=texture2D(tN,w*.021).r-.5,g2=texture2D(tN,w*.13).g-.5,g3=texture2D(tN,w*.55).r-.5;
#else
float g1=0.,g2=0.,g3=0.;
#endif
if(s==1.){vec2 q=vP.xz/2.56,f=fract(q);float t=h1(floor(q)),j=min(min(f.x,1.-f.x),min(f.y,1.-f.y));c*=.90+.20*t;c=mix(c,c*vec3(1.04,.97,.93),h1(floor(q)+7.));c*=1.+g1*.16+g2*.16*mi+g3*.14*pr;c*=1.-.46*trait(j,.017);br=.10;}
else if(s==2.){float f=fract(vP.z/3.84),k=min(f,1.-f);c*=.96+.08*h1(vec2(floor(vP.z/3.84),2.));c*=1.+g1*.18+g2*.10*mi;c*=1.-.24*trait(k,.016);float f2=fract(vP.x/7.68),k2=min(f2,1.-f2);c*=1.-.14*trait(k2,.008);br=.22;}
else if(s==3.){c*=1.+g1*.14+g2*.09*mi+g3*.10*pr;float f=fract((y-3.84)/3.84),k=min(f,1.-f);c*=1.-.16*trait(k,.016);c*=.90+.12*smoothstep(0.,2.4,y);float co=texture2D(tN,vec2(w.x*.35,w.y*.015)).r;c*=1.-.10*mi*smoothstep(.55,.8,co);}
else if(s==6.){float f=fract((abs(n.x)>.6?vP.z:vP.x)/.62);c*=.72+.34*smoothstep(.0,.16,f)*smoothstep(1.,.84,f);br=.12;}
else if(s==7.){float t=texture2D(tN,vP.xz*.35).r;c*=.80+.42*t+g1*.35;c=mix(c,c*vec3(1.25,1.05,.6),smoothstep(.55,.8,texture2D(tN,vP.xz*.05).b)*.5);}
else if(s==10.){vec2 q=floor(vP.xz/2.2);c*=mod(q.x+q.y,2.)<.5?1.12:.80;c*=1.+g2*.2*mi;}
else if(s==11.){c*=.92+g1*.34+g2*.22*mi+g3*.22*pr;float t=abs(texture2D(tN,vP.xz*.031).r-.5);c*=1.-.35*mi*smoothstep(.018,.004,t);c=mix(c,vec3(.72,.48,.30),.55*smoothstep(.58,.75,texture2D(tN,vP.xz*.012+.3).r));}
else if(s==12.){float t=texture2D(tN,vec2(vP.x+vP.z,vP.y)*.42).r+texture2D(tN,vec2(vP.x-vP.z,vP.y*1.3)*.93).g;c*=.52+.55*t;n=normalize(n+vec3(texture2D(tN,w*.8).rgb-.5)*1.3*pr);}
else if(s==9.){vec2 q=vQ;float a=length((q-vec2(.5,.56))*vec2(1.,1.5)),b=smoothstep(.30,.28,a),k=smoothstep(.02,.0,abs(q.y-.16))*step(.2,q.x)*step(q.x,.8);c=mix(vec3(.10,.10,.14),vC*(.35+.75*q.y),b*.85+.15);c+=vC*.5*smoothstep(.18,.0,abs(a-.22))*step(.3,q.y);c=mix(c,vec3(.95,.93,.88),k);c*=.9;}
float so=max(dot(n,uSol),0.),om=so>0.?ombre(vP,dot(vN,n)<0.?-normalize(vN):normalize(vN),d):0.,ci=ciel(vP,n)*(.66+.34*n.y);so*=om;so*=ombreD(vP+n*.1);
so+=.30*(1.-abs(n.y))*(.35+.65*ci)+.10*max(-n.y,0.);vec3 r=lum(c,so,ci);
if(s==4.||s==14.){vec3 rf=reflect(-v,n);float fr=.10+.80*pow(1.-max(dot(n,v),0.),3.);vec3 sk=mix(uBrume,uHaut,sqrt(clamp(rf.y,0.,1.)));sk*=.75+.35*smoothstep(-.2,.5,rf.y);
if(s==14.){float o=texture2D(tN,vP.xz*.10+uT*.02).r-.5;r*=1.+o*.5;r=mix(r,sk,fr*.6);r+=uSolC*smoothstep(.30,.42,o+texture2D(tN,vP.xz*.17-uT*.015).g-.5)*.5*om;}
else{vec3 de=lum(c*.55,so*.6+.05,ci*.8);r=mix(de,sk,clamp(fr+.22,0.,.92)*(.4+.6*ci));r+=.10*smoothstep(.04,.0,abs(fract((vQ.x+vQ.y)*.23)-.5)-.10);r+=uSolC*pow(max(dot(rf,uSol),0.),180.)*om*1.2;float al=n.y>.6?.12:.95;r=mix(r,vec3(1.,.78,.42),uNuit*al*.75);}}
else if(s==5.){vec3 a=vC*mix(1.,1.12,uNuit)*(.80+.26*smoothstep(0.,2.6,vQ.y)+g2*.12);r=mix(r,a,mix(.72,.95,uNuit));r+=.10*pow(1.-max(dot(n,v),0.),3.);}
else if(s==8.){r=vC*(.92+.35*uNuit)+.18;}
else if(s==13.){vec2 q=vQ;float a=atan(q.y-.5,q.x-.4),l=length((q-vec2(.4,.5))*vec2(2.,1.));vec3 k=mix(vec3(.16,.05,.34),vC,smoothstep(.9,.1,l));k+=vec3(.9,.45,1.)*pow(.5+.5*sin(a*5.+l*9.),6.)*smoothstep(.8,.1,l)*.6;r=mix(r,k*(.85+.4*uNuit),.85);}
else if(br>0.){vec3 h=normalize(uSol+v);r+=uSolC*pow(max(dot(n,h),0.),26.)*so*br;}
r=min(r,vec3(1.));gl_FragColor=vec4(loin(r,d),op);}`}));O.frustumCulled=!0,u.add(O);let I=new os,z=new Ce(M,p);z.matrixAutoUpdate=!1,z.frustumCulled=!1,I.add(z),C.up.set(0,0,-1),C.position.set(T.x,T.y+200,T.z),C.lookAt(T),C.updateMatrixWorld(),D.mT.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),h.push({rs:S,rh:b,cs:E,ch:C,ce:T,sc:I,u:D,dit:new F})}let d=(_,m,g)=>{o.setRenderTarget(_),o.clear(),o.render(m,g),o.setRenderTarget(null)};return{g:u,nb:h.length,maj(){for(let _ of h){if(_.dit.distanceToSquared(n.uSol.value)<1e-6)continue;let m=_.dit.lengthSq()===0;_.dit.copy(n.uSol.value),_.cs.position.copy(_.ce).addScaledVector(_.dit,300),_.cs.lookAt(_.ce),_.cs.updateMatrixWorld(),_.u.mO.value.multiplyMatrices(_.cs.projectionMatrix,_.cs.matrixWorldInverse),m&&d(_.rh,_.sc,_.ch),d(_.rs,_.sc,_.cs)}},jette(){for(let _ of h)_.rs.dispose(),_.rh.dispose(),_.rs.depthTexture.dispose(),_.rh.depthTexture.dispose();p.dispose()}}}Ne.enabled=!1;var Dp={jour:{s:["#fff1d8",1.75],c:["#a9c4ea",.72],te:[1,1,1],az:2.35,el:.82,brume:"#cfe3f5",haut:"#5b9be0",sol:"#fff6e2",nuit:0,dens:2e-4},soir:{s:["#ffb070",2.35],c:["#9583c0",.8],te:[.98,.74,.7],az:3.75,el:.17,brume:"#f2b59a",haut:"#5a5596",sol:"#ffd0a0",nuit:.1,dens:24e-5},nuit:{s:["#9fb8ff",.95],c:["#4458a0",.85],te:[.24,.31,.58],az:2.6,el:.62,brume:"#1d2c5e",haut:"#070d26",sol:"#b9caff",nuit:1,dens:24e-5}},Os=`uniform vec3 uBrume,uMer,uSolC,uSol;uniform float uT,uDens;uniform sampler2D tN;varying vec3 vP;
vec3 loin(vec3 c,float d){float x=d*uDens;return mix(c,uBrume,1.-exp(-x*sqrt(x)));}
vec3 vague(vec3 c,float d,vec3 v){
#ifdef FIN
vec2 q=vP.xz;float t=uT;vec2 q2=mat2(.8,-.6,.6,.8)*q;float a=mix(texture2D(tN,q*.0062+vec2(t*.006,t*.004)).r+texture2D(tN,q2*.021-vec2(t*.011,-t*.007)).g,texture2D(tN,q2*.00173+t*.001).r+texture2D(tN,q*.00091).g,smoothstep(500.,2200.,d))-1.;a*=1.-.5*smoothstep(900.,3000.,d);float k=1.-smoothstep(300.,3600.,d)*.75;c*=1.+a*.42*k;vec3 r=reflect(-uSol,normalize(vec3(a*.55,1.,a*.4)));float s=max(dot(r,v),0.);c+=uSolC*(pow(s,40.)*.5+smoothstep(.34,.6,a)*.12*(1.-smoothstep(250.,1100.,d)))*k;
#endif
return c;}`,L_=19,Ip=null;function N_(n,t){let e=Math.round(Math.sqrt(t.H.length)),i=t.M,s=2048*i,r=s/e,o=t.H,a=-1.5,l=t.tel,c=(w,U)=>{let H=Math.max(0,Math.min(e-1.001,(w+s/2)/r-.5)),q=Math.max(0,Math.min(e-1.001,(U+s/2)/r-.5)),W=H|0,it=q|0,ct=H-W,St=q-it;return(o[it*e+W]*(1-ct)+o[it*e+W+1]*ct)*(1-St)+(o[(it+1)*e+W]*(1-ct)+o[(it+1)*e+W+1]*ct)*St},u=(w,U)=>Math.max(c(w,U),a),h=(w,U)=>[(w-1024)*i,(U-1024)*i],f=!1,p=Ip||"";if(!p){let w=document.createElement("canvas").getContext("webgl2");if(!w)throw new Error("webgl");let U=w.getExtension("WEBGL_debug_renderer_info");p=Ip=String(w.getParameter(U?U.UNMASKED_RENDERER_WEBGL:w.RENDERER)),w.getExtension("WEBGL_lose_context")?.loseContext()}f=t.leger??/swiftshader|llvmpipe|software|basic render/i.test(p);let d=new Tc({antialias:!f&&!l,powerPreference:"high-performance",stencil:!1}),_=f?.62:Math.min(devicePixelRatio||1,l?1.5:1.25),m=_;d.setPixelRatio(m),d.outputColorSpace=Ys,d.domElement.className="c3d",n.append(d.domElement);let g=!1;d.domElement.addEventListener("webglcontextlost",w=>{w.preventDefault(),g||(zs=!1,t.perdu?.())});let y=new os,M=new Kn(46,1,2,12e3),v=new Uo,S=f?{}:{FIN:1},b={uBrume:{value:new ye},uHaut:{value:new ye},uMer:{value:new ye},uSolC:{value:new ye},uSol:{value:new F},uT:{value:0},uDens:{value:2e-4},uNuit:{value:0},uTe:{value:new F(1,1,1)},uVoir:{value:1},uCible:{value:new F},uL:{value:s},tC:{value:null},tN:{value:null},tF:{value:null},tD:{value:null},tL:{value:null},uSo:{value:new F},uCi:{value:new F},uMat:{value:0},tDy:{value:null},mDy:{value:new we},uDy:{value:0}};if(!f)for(let[w,U]of[["tN",t.grain],["tF",t.feuilles],["tD",t.detail]])b[w].value=v.load(U,H=>{H.wrapS=H.wrapT=Ss,H.generateMipmaps=!0,H.anisotropy=4,he()});let x=new sn,E=64,C=e/E,T=[];{let w=(W,it)=>o[Math.min(e-1,Math.max(0,it))*e+Math.min(e-1,Math.max(0,W))],U=E+1,H={},q=W=>{if(H[W])return H[W];let it=[],ct=(Ut,Xt,Bt,$t)=>it.push(Ut,Xt,Bt,Xt,$t,Bt);for(let Ut=0;Ut<E;Ut+=W)for(let Xt=0;Xt<E;Xt+=W){let Bt=Ut*U+Xt;ct(Bt,Bt+W*U,Bt+W,Bt+W*U+W)}let St=U*U;for(let Ut=0;Ut<4;Ut++)for(let Xt=0;Xt<E;Xt+=W){let Bt=fn=>Ut===0?fn:Ut===1?E*U+fn:Ut===2?fn*U:fn*U+E,$t=Bt(Xt),dn=Bt(Xt+W),Ke=St+Ut*U+Xt,Sn=Ke+W;Ut===0||Ut===3?ct($t,dn,Ke,Sn):ct(dn,$t,Sn,Ke)}return H[W]=new mn(new Uint16Array(it),1)};for(let W=0;W<C;W++)for(let it=0;it<C;it++){let ct=-1e9,St=1e9;for(let We=0;We<=E;We+=2)for(let Ri=0;Ri<=E;Ri+=2){let _a=w(it*E+Ri,W*E+We);ct=Math.max(ct,_a),St=Math.min(St,_a)}let Ut=new Float32Array((U*U+4*U)*3),Xt=new Int8Array((U*U+4*U)*3),Bt=We=>(We+.5)*r-s/2,$t=0,dn=(We,Ri,_a)=>{let ks=it*E+We,dr=W*E+Ri,ku=(w(ks-1,dr)-w(ks+1,dr))/(2*r),Vu=(w(ks,dr-1)-w(ks,dr+1))/(2*r),Yc=126/Math.hypot(ku,1,Vu);Ut[$t]=Bt(ks)-(ks>e-1,0),Ut[$t+1]=w(ks,dr)-_a,Ut[$t+2]=Bt(dr),Xt[$t]=ku*Yc,Xt[$t+1]=Yc,Xt[$t+2]=Vu*Yc,$t+=3};for(let We=0;We<=E;We++)for(let Ri=0;Ri<=E;Ri++)dn(Ri,We,0);let Ke=Math.min(22,4+(ct-St)*.3);for(let We=0;We<=E;We++)dn(We,0,Ke);for(let We=0;We<=E;We++)dn(We,E,Ke);for(let We=0;We<=E;We++)dn(0,We,Ke);for(let We=0;We<=E;We++)dn(E,We,Ke);let Sn=new Be;Sn.setAttribute("position",new mn(Ut,3)),Sn.setAttribute("normal",new mn(Xt,3,!0));let fn=[Bt(it*E+32),(ct+St)/2,Bt(W*E+32)];Sn.boundingSphere=new Wn(new F(...fn),Math.hypot(r*33,r*33,(ct-St)/2+Ke)),Sn.setIndex(q(8));let _n=new Ce(Sn,null);_n.matrixAutoUpdate=!1,x.add(_n),T.push({q:_n,c:fn,p:8,plat:ct-St<.02})}x.userData.range=W=>{let it=(f?.1:l?.45:1)*(i<1?.8:1);for(let ct of T){let St=Math.hypot(W.x-ct.c[0],(W.y-ct.c[1])*.8,W.z-ct.c[2]),Ut=ct.plat?32:St<330*it?1:St<760*it?2:St<2300*it?4:8;f?Ut=Math.max(Ut,8):l&&(Ut=Math.max(Ut,2)),Ut!==ct.p&&(ct.p=Ut,ct.q.geometry.setIndex(q(Ut)))}}}let D=t.mat&&!f?t.mat:null,O={...b},I=new Oe({uniforms:O,defines:D?l?{FIN:1,MAT:1,LEGER:1}:{FIN:1,MAT:1}:S,vertexShader:"varying vec3 vP,vN;varying vec2 vU;uniform float uL;void main(){vP=position;vN=normal;vU=vec2(position.x/uL+.5,.5-position.z/uL);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Os+no+`
uniform sampler2D tC,tD;uniform vec3 uTe;uniform float uL;varying vec2 vU;varying vec3 vN;
#ifdef MAT
uniform sampler2D tS1,tS2,tB,tI,tL,tA,tMa,tMc;uniform vec3 uSo,uCi,uHaut,uPN,uPS,uPT,uPR,uPD,uPG;uniform float uMat,uNuit,uLa;
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec3 lumiere(vec3 a,float so,float ci,float r){vec3 c=lin(a)*(uSo*so*r+uCi*ci)*1.25*mix(vec3(1.),vec3(.50,.64,1.0),uNuit);c=c*(1.+c*.2)/(1.+c*.75)*.87;return pow(c,vec3(1./2.2));}
uniform mediump sampler2DArray tCo,tRe;
const mat2 TO=mat2(.809,-.588,.588,.809);
// une mati\xE8re, lue de pr\xE8s et de loin (la seconde lecture, tourn\xE9e et plus large, casse la r\xE9p\xE9tition). sortie : couleur relative, pente, hauteur
#ifdef LEGER
void lire(float l,vec2 p,vec2 gx,vec2 gy,float lo,out vec3 c,out vec3 n){vec3 c1=textureGrad(tCo,vec3(p,l),gx,gy).rgb*2.,n1=textureGrad(tRe,vec3(p,l),gx,gy).rgb;vec2 p2=TO*p*.217+.37;vec3 c2=textureGrad(tCo,vec3(p2,l),TO*gx*.217,TO*gy*.217).rgb*2.;c=mix(c1*mix(vec3(1.),c2,.45),c2,lo);n=vec3((n1.xy*2.-1.)*(1.-lo*.6),mix(n1.z,.5,lo*.5));}
#else
void lire(float l,vec2 p,vec2 gx,vec2 gy,float lo,out vec3 c,out vec3 n){vec2 p2=TO*p*.217+.37;vec3 c1=textureGrad(tCo,vec3(p,l),gx,gy).rgb*2.,n1=textureGrad(tRe,vec3(p,l),gx,gy).rgb,c2=textureGrad(tCo,vec3(p2,l),TO*gx*.217,TO*gy*.217).rgb*2.,n2=textureGrad(tRe,vec3(p2,l),TO*gx*.217,TO*gy*.217).rgb;vec2 m2=(n2.xy*2.-1.)*TO;c=mix(c1*mix(vec3(1.),c2,.45),c2,lo);n=vec3(mix((n1.xy*2.-1.)+m2*.35,m2,lo),mix(n1.z,n2.z,lo*.7+.15));}
#endif
vec3 pays(float d,vec3 v){
vec3 N=normalize(vN);vec2 q=vP.xz,qx=dFdx(q),qy=dFdy(q);float pr=1.-smoothstep(120.,520.,d),mi=1.-smoothstep(700.,2600.,d),lo=smoothstep(70.,480.,d);
vec3 g1=texture2D(tMa,q*.0145).rgb,g3=texture2D(tMa,q*.0031+.17).rgb,g4=texture2D(tMa,q.yx*.0067+.6).rgb;float te1=texture2D(tMc,q*.052).r,te2=texture2D(tMc,q.yx*.011+.4).r;
float no=(te1+g1.g-1.)*.30*pr+(te2+g4.g-1.)*.22*mi;
vec3 a=texture2D(tS1,vU).rgb,b=texture2D(tS2,vU).rgb;float he=max(0.,1.-a.r-a.g-a.b-b.r-b.g-b.b);
float so=texture2D(tL,vU).r,ci=texture2D(tA,vU).r*1.2;vec3 ti=texture2D(tI,vU).rgb;
float sd=(texture2D(tB,vec2(min(vU.x*.5,.4995),vU.y)).r-.5)*24.,ro=texture2D(tB,vec2(max(.5+vU.x*.5,.5005),vU.y)).r;
// ombres : le bord flou de l'image devient net, avec la dentelle des feuilles
{float f=(texture2D(tMa,q*.115).r-.5)*.8+(te1-.5)*.35,ne=1.-smoothstep(150.,700.,d);float nl=max(dot(N,uSol),.07),vi=clamp(so/nl,0.,1.);so=mix(so,smoothstep(.24,.70,vi+f*.42*(1.-abs(vi*2.-1.)))*nl,ne*.92);}
vec3 S=uSol;float ndl=max(dot(N,S),0.);so*=ombreD(vP+N*.12);vec3 c=vec3(0.),nd=vec3(0.),x,n;float W[7];float ma=0.;vec3 K[7];vec3 P[7];
W[0]=he-no*.6;W[1]=a.r+no;W[2]=a.g-no*.4;W[3]=a.b+no*.7;W[4]=b.r-no*.9;W[5]=b.g;W[6]=b.b;
vec3 th=ti*mix(vec3(1.13,1.02,.74),vec3(.80,.93,.86),clamp(.5+(g3.r-.5)*1.3+(g4.r-.5)*.9,0.,1.))*(.88+.24*g1.r);
if(W[0]>.02){lire(0.,q*.2,qx*.2,qy*.2,lo,x,n);x=mix(vec3(dot(x,vec3(.33))),x,.75);x=(x-1.)*1.12+1.;K[0]=th*x*vec3(.86,.93,.95);P[0]=vec3(n.xy*.85,n.z);}
if(W[1]>.02){lire(1.,q*.125,qx*.125,qy*.125,lo*.8,x,n);K[1]=uPN*x;P[1]=vec3(n.xy*1.15,n.z*.8+.1);}
if(W[2]>.02){lire(2.,q*.1667,qx*.1667,qy*.1667,lo*.85,x,n);K[2]=uPS*x*(.93+.14*g3.r);P[2]=vec3(n.xy*1.0,n.z*.6);}
if(W[3]>.02){lire(3.,q*.2,qx*.2,qy*.2,lo,x,n);K[3]=uPT*x*(.84+.32*te2);P[3]=vec3(n.xy*1.0,n.z);}
if(W[4]>.02){vec3 gn=normalize(cross(dFdy(vP),dFdx(vP)));if(dot(gn,N)<0.)gn=-gn;vec3 bl=pow(abs(mix(N,gn,.35)),vec3(6.));bl/=bl.x+bl.y+bl.z;
#ifdef LEGER
bl=step(max(bl.x,max(bl.y,bl.z)),bl);bl/=bl.x+bl.y+bl.z;
#endif
vec3 e1=vec3(1.,.70,1.),p=vP*e1+vec3(te2,0.,g4.g)*1.6,px=dFdx(vP)*e1,py=dFdy(vP)*e1,x2,n2;K[4]=vec3(0.);vec3 pe=vec3(0.);float h=0.;float k=.066,l2=smoothstep(70.,520.,d);
if(bl.x>.02){lire(4.,p.zy*k,px.zy*k,py.zy*k,l2,x2,n2);K[4]+=x2*bl.x;pe+=vec3(0.,n2.y,n2.x)*bl.x;h+=n2.z*bl.x;}
if(bl.y>.02){lire(4.,p.xz*k,px.xz*k,py.xz*k,l2,x2,n2);K[4]+=x2*bl.y;pe+=vec3(n2.x,0.,n2.y)*bl.y;h+=n2.z*bl.y;}
if(bl.z>.02){lire(4.,p.xy*k,px.xy*k,py.xy*k,l2,x2,n2);K[4]+=x2*bl.z;pe+=vec3(n2.x,n2.y,0.)*bl.z;h+=n2.z*bl.z;}
float st=.5+.5*sin(vP.y*.42+g4.g*5.+te2*2.);K[4]*=uPR*mix(vec3(.90,.93,1.02),vec3(1.10,1.02,.93),g3.b*.6+st*.4)*(.90+.2*g1.b);nd=pe*1.35;P[4]=vec3(0.,0.,h);
float to=smoothstep(.60,.84,N.y+pe.y*.0)*smoothstep(.35,.75,h+.2);}
if(W[5]>.02){lire(5.,q*.1,qx*.1,qy*.1,lo*.35,x,n);K[5]=uPD*x*(.9+.2*te2);P[5]=vec3(n.xy*.7,n.z);}
if(W[6]>.02){lire(6.,q*.2,qx*.2,qy*.2,lo*.6,x,n);K[6]=ti*mix(vec3(1.),x,.85);P[6]=vec3(n.xy*.9,n.z);}
// aux fronti\xE8res, c'est la hauteur qui gagne : les cailloux sortent de l'herbe, la neige reste dans les creux
float pro=mix(.13,.45,smoothstep(60.,700.,d));for(int i=0;i<7;i++){if(W[i]>.02){W[i]=W[i]+(P[i].z-.5)*.42*step(W[i],.985);ma=max(ma,W[i]);}else W[i]=-9.;}
float s=0.;vec3 pn=vec3(0.);float wr=0.,wn=0.;for(int i=0;i<7;i++){float w=max(W[i]-ma+pro,0.);if(w>0.){s+=w;c+=K[i]*w;if(i==4){pn+=nd*w;wr=w;}else pn+=vec3(P[i].x,0.,P[i].y)*w;if(i==1)wn=w;}}
c/=s;pn/=s;wr/=s;wn/=s;
float ae=fwidth(ro)*.75+.004,rb=ro+no*(.05+.13*a.r);{float ac=smoothstep(.40,.475,rb)*(1.-smoothstep(.5,.51,rb));if(ac>0.){lire(3.,q*.31+.2,qx*.31,qy*.31,lo,x,n);float w=ac*smoothstep(.15,.75,n.z+ac*.6-.2);c=mix(c,mix(uPD,uPT,.45)*x*.92,w*(1.-wn*.6));pn=mix(pn,vec3(n.x,0.,n.y),w);}}
float rr=smoothstep(.5-ae,.5+ae,rb);
if(rr>0.){lire(7.,q*.1667,qx*.1667,qy*.1667,lo*.7,x,n);float al=fwidth(ro)*.8+.003,l=smoothstep(.556-al,.556+al,ro)*(1.-smoothstep(.590-al,.590+al,ro))*(1.-a.r)*smoothstep(.18,.40,n.z*.6+te1*.6);vec3 rt=uPG*x*(.88+.26*te2);float tr=exp(-pow((abs(ro-.80)-.075)/.045,2.));rt*=1.-.10*tr;rt=mix(rt,vec3(.86,.68,.20)*mix(vec3(1.),x,.5),l*.82*(1.-smoothstep(500.,1500.,d)));float nr=a.r*smoothstep(.62,.40,n.z+tr*.35)*smoothstep(.72,.5,ro);rt=mix(rt,uPN*.95,nr);c=mix(c,rt,rr);pn=mix(pn,vec3(n.x,0.,n.y)*.8,rr);}
// la lumi\xE8re sur le relief fin
float fi=1.-smoothstep(500.,2200.,d)*.65;vec3 nf=normalize(N+pn*fi);float rd=clamp((max(dot(nf,S),0.)+.05)/(ndl+.05),.08,2.3);rd=mix(rd,1.,smoothstep(.0,.25,.12-ndl)*.5);ci*=.62+.42*clamp(nf.y+pn.y*.3,0.,1.);
float vg=(texture2D(tN,q*.045+uT*.006).r-.5),ab=fwidth(sd)*.8+.06,w=smoothstep(-ab,ab,sd+vg*.55*pr);
{float mou=(1.-w)*smoothstep(-2.8,-.1,sd+(te1-.5)*1.2);c*=1.-.38*mou*(1.-wn*.6);}
c=lumiere(c,so,ci,rd);
{vec3 hv=normalize(S+v);float sp=pow(max(dot(nf,hv),0.),24.)*so;c+=uSolC*sp*(.05+.10*wn+.07*rr)*(1.-wr*.6)*pr;if(wn>.3&&d<130.){vec2 e4=q*46.,e3=floor(e4);float gl=fract(sin(dot(e3,vec2(12.9,78.2)))*43758.5);gl=smoothstep(.965,1.,fract(gl+dot(v,vec3(3.1,1.7,2.3))*1.5));c+=uSolC*gl*smoothstep(.5,.12,length(fract(e4)-.5))*(.25+.75*smoothstep(3.,14.,d))*.75*so*wn*(1.-smoothstep(30.,130.,d));}}
if(w>0.){float b0=smoothstep(uL*.31,uL*.488,max(max(abs(vP.x),abs(vP.z)),length(vP.xz)*.86)),fo=clamp(sd,0.,12.),t=uT;
vec2 q2=mat2(.8,-.6,.6,.8)*q;vec2 o1=mix(texture2D(tN,q*.013+vec2(t*.0045,t*.003)).rg,texture2D(tN,q2*.0021+t*.001).rg,smoothstep(350.,1500.,d))-.5,o2=texture2D(tN,q2*.047-vec2(t*.009,-t*.006)).gr-.5;vec2 on=(o1*.9+o2*.6*pr)*(1.-smoothstep(400.,4200.,d)*.8);vec3 n=normalize(vec3(on.x*.42,1.,on.y*.42));
vec3 fd=mix(mix(ti,uPS,.55),ti,smoothstep(-.6,3.2,fo+vg*2.));fd=mix(fd*vec3(1.10,1.13,1.08)+vec3(.02,.05,.05),fd*vec3(.90,.95,1.),smoothstep(1.,11.,fo));
float cau=texture2D(tN,q*.085+on*.3+t*.012).b;fd*=1.+(smoothstep(.55,.85,cau)*.30-.05)*pr*(1.-smoothstep(1.,9.,fo));fd*=1.+(o1.x+o2.y*.6)*.36*mi;
vec3 e2=lumiere(fd,mix(so,.62,.35),mix(ci,1.,.6),1.);
float fr=.03+.62*pow(1.-max(dot(n,v),0.),4.2);vec3 R=reflect(-v,n);vec3 ref=mix(uBrume,uHaut,sqrt(clamp(R.y,0.,1.)));e2=mix(e2,ref,fr*.75);
float sp=max(dot(reflect(-S,n),v),0.);e2+=uSolC*(pow(sp,220.)*1.1+pow(sp,28.)*.16)*mix(so,1.,.4);
float ec=smoothstep(.62,.40,abs(sd-.45-vg*1.5-sin(t*.7+q.x*.03+q.y*.02)*.28)/(.34+ab)),ec2=smoothstep(.5,.15,abs(sd-2.7-vg*4.-sin(t*.5+q.y*.024)*.8)/.75)*smoothstep(.42,.60,texture2D(tN,q*.09).g);
e2=mix(e2,lumiere(vec3(.93,.98,1.),so*.8+.1,1.,1.),(ec*.80+ec2*.42*mi)*(1.-smoothstep(900.,2600.,d)*.6)*(1.-uNuit*.35));e2=mix(e2,vague(uMer,d,v),b0);e2=mix(e2,uBrume,smoothstep(2200.,7600.,d));c=mix(c,e2,w);}
return c;}
#endif
void main(){vec3 e=cameraPosition-vP;float d=length(e);vec3 c;
#ifdef MAT
if(uMat>.5){gl_FragColor=vec4(loin(pays(d,e/d),d),1.);return;}
#endif
c=texture2D(tC,vU).rgb;float m=smoothstep(.06,-.02,vP.y+1.5)*step(.99,vN.y);if(m>0.){float b=smoothstep(uL*.31,uL*.488,max(max(abs(vP.x),abs(vP.z)),length(vP.xz)*.86));vec3 w=mix(c,uMer,.12+.88*b);w=vague(w,d,e/d);w=mix(w,uBrume,smoothstep(2200.,7600.,d));c=mix(c,w,m);}
c*=mix(.55,1.,ombreD(vP+vec3(0.,.12,0.)));gl_FragColor=vec4(loin(c,d),1.);}`});if(x.traverse(w=>{w.isMesh&&(w.material=I)}),y.add(x),D){let w=H=>({value:new F(...H)}),U=t.palette;Object.assign(O,{tS1:{value:null},tS2:{value:null},tB:{value:null},tI:{value:null},tA:{value:null},tMa:{value:null},tCo:{value:null},tRe:{value:null},tMc:{value:null},uPN:w(U.neige),uPS:w(U.sable),uPT:w(U.terre),uPR:w(U.roche),uPD:w(U.dalle),uPG:w(U.route)})}let z=new Ce(new js(18e3,18e3).rotateX(-Math.PI/2),new Oe({uniforms:b,defines:S,vertexShader:"varying vec3 vP;void main(){vP=position+vec3(0.,-1.9,0.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:Os+"void main(){vec3 e=cameraPosition-vP;float d=length(e);vec3 c=vague(uMer,d,e/d);gl_FragColor=vec4(mix(loin(c,d),uBrume,smoothstep(2200.,7600.,d)),1.);}"}));z.renderOrder=1,z.frustumCulled=!1,y.add(z);let G=new Ce(new Es(9e3,24,14),new Oe({uniforms:b,defines:S,side:Fn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:Os+`uniform vec3 uHaut;uniform float uNuit;
void main(){vec3 d=normalize(vP);float y=max(d.y,0.);vec3 c=mix(uBrume,uHaut,sqrt(y));float s=max(dot(d,uSol),0.);c+=uSolC*(pow(s,700.)*.9+pow(s,16.)*.12);
#ifdef FIN
if(d.y>.03){vec2 q=d.xz/(d.y+.14);float n=smoothstep(.5,.78,texture2D(tN,q*.055+uT*.0004).b*.6+texture2D(tN,q*.16+uT*.0007).r*.4);c=mix(c,mix(uBrume,vec3(1.),.35*(1.-uNuit)),n*.5*smoothstep(.03,.22,d.y)*(1.-uNuit*.7));if(uNuit>.5){vec2 g=q*46.,f=fract(g)-.5;float e=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5);c+=vec3(.85,.92,1.)*step(.985,e)*smoothstep(.3,0.,length(f))*(1.-n);}}
#endif
gl_FragColor=vec4(c,1.);}`}));G.frustumCulled=!1,G.renderOrder=2,y.add(G);let $=null,k=0,Z={},Y=w=>new Promise((U,H)=>{let q=Dp[w],W=++k,it=St=>{if(W!==k)return U();$=w,Jt(w);for(let[Ut,[Xt,Bt]]of[["uSo",q.s],["uCi",q.c]]){let $t=new ye(Xt).convertSRGBToLinear();b[Ut].value.set($t.r*Bt,$t.g*Bt,$t.b*Bt)}b.tC.value=St,b.uBrume.value.set(q.brume),b.uHaut.value.set(q.haut),b.uSolC.value.set(q.sol),b.uMer.value.set(t.mers[w]),b.uNuit.value=q.nuit,b.uDens.value=q.dens,b.uTe.value.set(...q.te),b.uSol.value.set(Math.sin(q.az)*Math.cos(q.el),Math.sin(q.el),Math.cos(q.az)*Math.cos(q.el)),he(),U()};if(Z[w])return it(Z[w]);let ct=St=>{St.anisotropy=f?1:Math.min(8,d.capabilities.getMaxAnisotropy()),St.generateMipmaps=!0,St.minFilter=pi,Z[w]?.dispose(),Z[w]=St,d.initTexture(St)};!N&&w!=="jour"&&!l&&!f&&v.load(t.img("jour"),St=>{Ot(St.image),St.dispose(),he()}),v.load(t.img(w),St=>{w==="jour"&&Ot(St.image),ct(St),it(St),!f&&!l&&d.capabilities.maxTextureSize>=8192&&v.load(t.img(w+"-hd"),Ut=>{ct(Ut),$===w&&(b.tC.value=Ut,he())})},void 0,()=>H(new Error("image")))}),et={},xt=f?90:170,Et={coffre:0,c100:1,baril:2,camion:3,cuve:4},Zt=null;v.load(t.icones,w=>{w.generateMipmaps=!0,w.minFilter=pi,Zt=w;for(let U in et)et[U]&&(et[U].i.material.uniforms.tI.value=w);he()});let rt=w=>{let U=new Be,H=[],q=[];for(let[W,it]of w){let ct=W.toNonIndexed(),St=ct.attributes.normal,Ut=new ye(it);H.push(...ct.attributes.position.array);for(let Xt=0;Xt<St.count;Xt++){let Bt=.62+.42*Math.max(0,St.getX(Xt)*.45+St.getY(Xt)*.8+St.getZ(Xt)*.38);q.push(Ut.r*Bt,Ut.g*Bt,Ut.b*Bt)}}return U.setAttribute("position",new ce(H,3)),U.setAttribute("color",new ce(q,3)),U},ft=(w,U,H,q,W,it)=>new Gi(w,U,H).translate(q,W,it),vt=(w,U,H,q=10)=>new Ui(w,w,U,q).translate(0,H,0),Ft=(w,U)=>[[ft(1.5,.62,.95,0,.31,0),w],[new Ui(.475,.475,1.5,8,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(0,.62,0),w],[ft(.14,.72,1.03,-.5,.34,0),U],[ft(.14,.72,1.03,.5,.34,0),U],[ft(.3,.34,.1,0,.6,.5),U]],wt={coffre:()=>Ft("#b5762c","#ffd34d"),c100:()=>Ft("#e0a22a","#fff3bd"),baril:()=>[[vt(.5,1.3,.65),"#2f7fd0"],[vt(.55,.13,.3),"#8fe6ff"],[vt(.55,.13,1),"#8fe6ff"]],camion:()=>[[new Ui(.6,.6,2.6,10).rotateZ(Math.PI/2).translate(-.3,1,0),"#1fa9c4"],[ft(.9,1.1,1.2,1.5,.8,0),"#dff9ff"],[ft(3.6,.3,1,.1,.35,0),"#4b5a66"]],cuve:()=>[[vt(1,2,1,12),"#2fb79a"],[vt(1.08,.2,1.9,12),"#c9ffe9"]]};function qt(w,U){if(et[w]&&(y.remove(et[w].g),et[w].g.traverse(Xt=>{Xt.geometry?.dispose(),Xt.material?.dispose()}),et[w]=null),!U.length)return;let H=new sn,q=[],W=[],it=new Float32Array(U.length*3);U.forEach(([Xt,Bt,$t],dn)=>{let[Ke,Sn]=h(Xt,Bt),fn=u(Ke,Sn),_n=$t==null?null:$t-fn-(t.biais||0),We=_n==null?fn:fn+Math.max(0,_n);q.push([Ke,We,Sn,_n]),it.set([Ke,We+.8,Sn],dn*3),_n>3&&W.push(Ke,fn,Sn,Ke,We,Sn)});let ct=new Be().setAttribute("position",new mn(it,3)).setAttribute("rang",new mn(Float32Array.from(U,(Xt,Bt)=>Bt),1)),St=new Ks(ct,new Oe({uniforms:{...b,tI:{value:Zt},uR:{value:Et[w]},uE:{value:m},uS:{value:-1},uP:{value:xt}},vertexShader:"attribute float rang;uniform float uE,uS,uP;varying float vD;void main(){float d=distance(position,cameraPosition);vD=d;float s=mix(7.,27.,1.-smoothstep(170.,1050.,d))*(1.-smoothstep(1250.,1900.,d))*(1.+.45*step(abs(rang-uS),.4));gl_PointSize=s*uE;if(d<uP)gl_Position=vec4(2.,2.,2.,1.);else{vec3 v=(cameraPosition-position)/d;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);vec4 q=projectionMatrix*viewMatrix*vec4(position+v*min(45.,d*.4),1.);gl_Position.z=q.z/q.w*gl_Position.w;}}",fragmentShader:"uniform sampler2D tI;uniform float uR;varying float vD;void main(){vec4 c=texture2D(tI,vec2((uR+gl_PointCoord.x)/6.,1.-gl_PointCoord.y));if(c.a<.45)discard;gl_FragColor=vec4(c.rgb,1.);}"}));St.frustumCulled=!1,St.renderOrder=3,H.add(St);let Ut=new Vi(rt(wt[w]()),new ri({vertexColors:!0}),Math.min(U.length,160));Ut.count=0,Ut.frustumCulled=!1,H.add(Ut),W.length&&H.add(new bo(new Be().setAttribute("position",new ce(W,3)),new Br({color:"#ffe9a8",transparent:!0,opacity:.5}))),y.add(H),et[w]={g:H,m:Ut,i:St,P:q},fe.set(1e9,0,0),he()}let fe=new F(1e9,0,0),B=new we,j=new an,J=new F,Q=new F,ht=new F(0,1,0),Tt=()=>{if(!(fe.distanceToSquared(M.position)<36)){fe.copy(M.position);for(let w in et){let U=et[w];if(!U)continue;let H=0;for(let q=0;q<U.P.length&&H<U.m.instanceMatrix.count;q++){let W=U.P[q],it=Math.hypot(W[0]-fe.x,W[1]-fe.y,W[2]-fe.z);it>xt+8||(B.compose(Q.set(W[0],W[1],W[2]),j.setFromAxisAngle(ht,q*2.4%6.28),J.setScalar(Math.max(1.25,it*.0125))),U.m.setMatrixAt(H++,B))}U.m.count=H,U.m.instanceMatrix.needsUpdate=!0}}},Pt=(w,U,H,q)=>{U.wrapS=U.wrapT=H?Ss:_i,q&&(U.format=us),U.generateMipmaps=!0,U.minFilter=pi,U.anisotropy=l?2:Math.min(8,d.capabilities.getMaxAnisotropy()),O[w].value=U,d.initTexture(U)},Mt=(w,U)=>{let H=w.image,q=H.naturalWidth||H.width,W=H.naturalHeight||H.height;if(!l||Math.max(q,W)<=U)return w;let it=document.createElement("canvas"),ct=U/Math.max(q,W);it.width=Math.round(q*ct),it.height=Math.round(W*ct);let St=it.getContext("2d");return St.imageSmoothingQuality="high",St.drawImage(H,0,0,it.width,it.height),w.image=it,w.needsUpdate=!0,w},Ct=(w,U,H,q=4096)=>W=>new Promise((it,ct)=>v.load(W,St=>{Pt(w,Mt(St,q),U,H),it()},void 0,ct)),Gt={},Jt=w=>{if(!D)return;let U=H=>{$===w&&(b.tL.value=H,O.pretM&&(b.uMat.value=1),he())};if(Gt[w])return U(Gt[w]);b.uMat.value=0,v.load(D.soleil(w),H=>{Mt(H,2048),H.format=us,H.generateMipmaps=!0,H.minFilter=pi,H.anisotropy=4,d.initTexture(H),Gt[w]=H,U(H)},void 0,()=>{})},de=(w,U)=>new Promise((H,q)=>{let W=new Image;W.onload=()=>{try{let it=W.height/2,ct=l?it/2:it,St=new Uint8Array(ct*ct*4*8),Ut=document.createElement("canvas");Ut.width=Ut.height=ct;let Xt=Ut.getContext("2d",{willReadFrequently:!0});Xt.imageSmoothingQuality="high";for(let $t=0;$t<8;$t++)Xt.drawImage(W,$t%4*it,Math.floor($t/4)*it,it,it,0,0,ct,ct),St.set(Xt.getImageData(0,0,ct,ct).data,$t*ct*ct*4);let Bt=new Zs(St,ct,ct,8);Bt.format=ti,Bt.wrapS=Bt.wrapT=Ss,Bt.minFilter=pi,Bt.magFilter=Nn,Bt.generateMipmaps=!0,Bt.anisotropy=l?2:Math.min(8,d.capabilities.getMaxAnisotropy()),Bt.needsUpdate=!0,d.initTexture(Bt),Bt.image.data=null,O[w].value=Bt,H()}catch(it){q(it)}},W.onerror=()=>q(new Error(U)),W.src=U});D&&Promise.all([Ct("tS1",0,0,1024)(D.sol1),Ct("tS2",0,0,1024)(D.sol2),Ct("tB",0,1)(D.bord),Ct("tI")(D.teinte),Ct("tA",0,1,1024)(D.creux),Ct("tMa",1)(D.a),de("tCo",D.b),de("tRe",D.r),Ct("tMc",1,1)(D.c)]).then(()=>{O.pretM=!0,b.tL.value&&(b.uMat.value=1,he())}).catch(w=>console.warn("mati\xE8res",w));let Se=null,N=null,Ot=w=>{if(N||l||f)return;let U=document.createElement("canvas");U.width=U.height=1024;let H=U.getContext("2d",{willReadFrequently:!0});H.drawImage(w,0,0,1024,1024),N=H.getImageData(0,0,1024,1024).data},te=(w,U)=>{if(!N)return null;let H=Math.round((w/s+.5)*1024),q=Math.round((U/s+.5)*1024);if(H<0||q<0||H>1023||q>1023)return null;let W=(q*1024+H)*4,it=N[W]/255,ct=N[W+1]/255,St=N[W+2]/255;return ct>.22&&ct>St*1.45&&ct>it*.93&&c(w,U)>.4?[it*1.12,ct*1.14,St*1.05]:null},re=null,_t=null,be=ap({U:b,COM:Os,sur:u,enM:h,tel:l,logiciel:f,M:i}),Vt=null;function le(w){if(Vt&&(y.remove(Vt.g),Vt.g.traverse(it=>{it.geometry?.dispose(),it.material?.dispose()}),Vt=null),!w)return he();let U=new sn,H=be.arbres(w.arbres);U.add(H.g,be.batiments(w.bat)),re?.jette(),re=Pp({U:b,COM:Os,sur:u,enM:h,tel:l,logiciel:f,R:d,gene:be.gene,doux:be.doux,k:t.k}),U.add(re.g);let q=w.obj?dp({U:b,COM:Os,sur:u,enM:h,tel:l,logiciel:f},w.obj):null;q&&U.add(q.g);let W=D?Se||(Se=pp({COM:Os,UT:O,H:o,N:e,L:s,tel:l})):null;W&&U.add(W.g),y.add(U),Vt={g:U,sobre(){H.sobre(),q?.sobre(),W&&(U.remove(W.g),W.g.traverse(it=>{it.geometry?.dispose(),it.material?.dispose()}),W=Se=null)},maj:it=>{H.maj(it),re?.maj(),q?.maj(it),W&&(W.maj(it,oe.target,it.y-u(it.x,it.z)),O.pretM||(W.g.visible=!1))}},va&&Vt.sobre(),he()}let P=new Map,A=[],nt=(w,U)=>{he();for(let q of P.get(w)||[])y.remove(q),q.geometry.dispose(),A.splice(A.indexOf(q.material),1),q.material.dispose();if(P.delete(w),!U?.length)return;let H=[];for(let{p:q,c:W,l:it=4,dash:ct,o:St=1,c2:Ut}of U){if(q.length<2)continue;let Xt=new jr,Bt=new ye(W),$t=new ye(Ut||W);Xt.setPositions(q.flat()),Xt.setColors(q.flatMap((Sn,fn)=>{let _n=Bt.clone().lerp($t,fn/(q.length-1));return[_n.r,_n.g,_n.b]}));let dn=new Ls({linewidth:it,vertexColors:!0,transparent:St<1,opacity:St,dashed:!!ct,dashSize:14,gapSize:10});dn.resolution.set(n.clientWidth,n.clientHeight);let Ke=new Oc(Xt,dn);ct&&Ke.computeLineDistances(),Ke.renderOrder=4,y.add(Ke),H.push(Ke),A.push(dn)}P.set(w,H)},yt=(w,U=2.2)=>{let H=[];for(let q=0;q<w.length-1;q++){let[W,it]=h(...w[q]),[ct,St]=h(...w[q+1]),Ut=Math.max(1,Math.min(200,Math.ceil(Math.hypot(ct-W,St-it)/9)));for(let Xt=q?1:0;Xt<=Ut;Xt++){let Bt=W+(ct-W)*Xt/Ut,$t=it+(St-it)*Xt/Ut;H.push([Bt,u(Bt,$t)+U,$t])}}return H},gt=new To(.55,1.1,3,8),It=(()=>{let w=[[0,.05],[.28,.05],[.345,.1],[.36,.19],[.31,.55],[.29,.95],[.315,1.18],[.3,1.29],[.23,1.37],[.11,1.405],[0,1.41]].map(W=>new Qt(...W)),U=new Do(new Ro(w).getPoints(26),22).toNonIndexed(),H=new Es(.325,22,16).translate(0,1.86,0).toNonIndexed(),q=new Be;for(let W of["position","normal"])q.setAttribute(W,new ce([...U.attributes[W].array,...H.attributes[W].array],3));return q})(),Lt=(()=>{let w=[],U=(...W)=>{for(let[it,ct]of W)w.push(it,.13,ct)};for(let W=0;W<40;W++){let it=W/40*6.2832,ct=(W+1)/40*6.2832,St=(Ut,Xt)=>[Math.sin(Ut)*Xt,Math.cos(Ut)*Xt];U(St(it,.7),St(it,.88),St(ct,.88)),U(St(it,.7),St(ct,.88),St(ct,.7))}U([-.34,1],[0,1.42],[.34,1]);let q=new Be;return q.setAttribute("position",new ce(w,3)),q})(),ut=new Ao(1,24).rotateX(-Math.PI/2).translate(0,.1,0),tt=new Oe({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(0.,0.,.03,.42*smoothstep(1.,.25,d));}",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),mt=new Ui(.045,.045,1,6).translate(0,-.5,0),At=()=>{let w=new sn,U={value:new ye},H=new Oe({uniforms:{uK:U,uSol:b.uSol,uNuit:b.uNuit},vertexShader:"varying vec3 n,p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 uK,uSol;uniform float uNuit;varying vec3 n,p;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-p);float w=max(dot(N,uSol)*.75+.25,0.),r=pow(1.-max(dot(N,v),0.),3.),s=pow(max(dot(normalize(uSol+v),N),0.),46.);vec3 c=uK*mix(.60+.10*N.y+.52*w,.95,uNuit*.6);gl_FragColor=vec4(c+mix(uK,vec3(1.),.6)*r*.55+vec3(.38)*s,1.);}"}),q=new ri({transparent:!0,opacity:.34,depthFunc:bs,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-90}),W=new ri({transparent:!0,opacity:.95,side:Qe,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),it=new Ce(It,H),ct=new Ce(It,q),St=new Ce(Lt,W),Ut=new Ce(ut,tt);Ut.scale.set(.95,1,.95),Ut.renderOrder=3,St.renderOrder=4,ct.renderOrder=6;let Xt=new Ce(mt,new ri({transparent:!0,opacity:.55,depthWrite:!1}));return Xt.visible=!1,Xt.renderOrder=4,w.add(Ut,ct,it,St,Xt),w.userData={h:St,x:ct,f:Xt,c:it,o:Ut,col:Bt=>{Xt.material.color.set(Bt),U.value.set(Bt),q.color.set(Bt),W.color.set(Bt)}},w.visible=!1,y.add(w),w},L=(()=>{let w=new sn,U=new Ce(new Es(3.4,12,6,0,6.29,0,1.15).scale(1.5,.7,.8),new ri({color:"#ff7ab8",side:Qe}));return U.position.y=2.6,w.add(U,new Ce(gt,new ri({color:"#fff"}))),w.userData.v=U,w.visible=!1,y.add(w),w})(),X=(()=>{let w=new sn,U=(H,q,W,it=0)=>{let ct=new Ce(H,new ri({color:q}));ct.position.set(it,W,0),w.add(ct)};return U(new Gi(9,4,4),"#3d63d8",0),U(new Gi(9.2,1,4.2),"#dff1ff",.8),U(new Es(6.5,14,10).scale(1,1.1,1),"#5cb8ff",13),U(new Ui(.2,.2,6,5),"#fff",5,2.6),U(new Ui(.2,.2,6,5),"#fff",5,-2.6),w.visible=!1,y.add(w),w})(),K=new Ce(new Ui(1,1,1,96,1,!0),new Oe({transparent:!0,depthWrite:!1,side:Qe,vertexShader:"varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float vY;void main(){gl_FragColor=vec4(.66,.4,1.,.5*pow(1.-vY,1.6)+.05);}"}));K.visible=!1,K.renderOrder=5,y.add(K);let ot=document.createElement("div");ot.className="e3d",n.append(ot);let pt=[],dt=1,Kt=0,bt=(w,U)=>{he();let H=[];dt=1,pt=pt.filter(q=>q.g!==w?!0:(q.el.remove(),!1));for(let{t:q,x:W,y:it,z:ct,k:St,clic:Ut,h:Xt=0}of U){let Bt=document.createElement(Ut?"button":"div");Bt.className=St||"",Bt.textContent=q,Bt.style.opacity=0,Bt.style.touchAction="none",Bt.addEventListener("wheel",$t=>{$t.preventDefault(),d.domElement.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,deltaX:$t.deltaX,deltaY:$t.deltaY,deltaMode:$t.deltaMode,clientX:$t.clientX,clientY:$t.clientY,ctrlKey:$t.ctrlKey}))},{passive:!1}),Ut&&(Bt.onclick=$t=>{$t.stopPropagation(),$t.detail||Ut()},Bt.onpointerdown=$t=>{if($t.pointerType==="touch"?!$t.isPrimary:$t.button>2)return;$t.preventDefault();let dn=$t.clientX,Ke=$t.clientY;d.domElement.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:$t.pointerId,pointerType:$t.pointerType,isPrimary:$t.isPrimary,button:$t.button,buttons:$t.buttons,clientX:dn,clientY:Ke,pageX:$t.pageX,pageY:$t.pageY}));let fn=_n=>{_n.pointerId===$t.pointerId&&(removeEventListener("pointerup",fn,!0),removeEventListener("pointercancel",fn,!0),_n.type==="pointerup"&&!$t.button&&Math.hypot(_n.clientX-dn,_n.clientY-Ke)<6&&setTimeout(Ut,0))};addEventListener("pointerup",fn,!0),addEventListener("pointercancel",fn,!0)}),ot.append(Bt),pt.push({g:w,el:Bt,p:new F(W,(it??u(W,ct))+Xt,ct),w:0,v:!0,o:0}),H.push(pt.at(-1))}return H},ie=new F,ee=w=>{let U=M.position;for(let H=2;H<18;H++){let q=H/20,W=U.x+(w.x-U.x)*q,it=U.y+(w.y-U.y)*q,ct=U.z+(w.z-U.z)*q;if(c(W,ct)>it+3)return!1}return!0},zt=w=>{let U=Qi,H=pa,q=[],W=dt||w-Kt>160;if(W&&(Kt=w),dt)for(let it of pt)it.w||(it.w=it.el.offsetWidth||60);dt=0;for(let it of pt){ie.copy(it.p).project(M);let ct=M.position.distanceTo(it.p),St=ie.z<1&&Math.abs(ie.x)<1.1&&Math.abs(ie.y)<1.1,Ut=Math.round((ie.x+1)/2*U),Xt=Math.round((1-ie.y)/2*H);W&&(it.v=ct>1700||St&&ee(it.p));let Bt=St&&it.v&&(it.g!=="villes"||ct>(Je!=null||Wc?330:120)&&!q.some($t=>Math.abs($t[0]-Ut)<($t[2]+it.w)/2&&Math.abs($t[1]-Xt)<20));Bt&&it.g==="villes"&&q.push([Ut,Xt,it.w]),Bt!==it.o&&(it.o=Bt,it.el.style.opacity=Bt?1:0,it.el.style.pointerEvents=Bt?"":"none"),Bt&&(it.el.style.transform=`translate(${Ut}px,${Xt}px) translate(-50%,-100%) scale(${Math.max(.72,Math.min(1.25,900/ct)).toFixed(2)})`)}},pe=-1e9,Ve=performance.now(),he=()=>{pe=performance.now()},oe=new Dc(M,d.domElement);oe.enableDamping=!0,oe.dampingFactor=.12,oe.maxPolarAngle=1.5,oe.minDistance=14,oe.maxDistance=3600,oe.zoomToCursor=!0,oe.screenSpacePanning=!1,oe.zoomSpeed=1.5;let ji=new F;oe.addEventListener("change",()=>{ji.distanceTo(M.position)>M.position.distanceTo(oe.target)*9e-4&&(pe=performance.now()),ji.copy(M.position)});let Ge=new Set,Ae={t:1},Re="libre",Je=null,Ue=0,ln=0,Ai=()=>{Je!=null&&(Je=null,oe.zoomToCursor=!0,t.lache?.())},si=(w,U,H=1.4)=>{Ae.t=0,Ae.d=H,Ae.p0=M.position.clone(),Ae.c0=oe.target.clone(),Ae.p1=w,Ae.c1=U,he()},io=w=>{let U=s/3006,[H,q]=t.centre?h(...t.centre):[0,80],W=new F(H,0,q),it=new F(H-420*U,1420*U,q+1980*U);Re="libre",b.uVoir.value=1,oe.enabled=!0,Ai(),w?si(it,W,w):(M.position.copy(it),oe.target.copy(W))};io();let ra=(w,U,H=330)=>{Ai();let[q,W]=h(w,U),it=u(q,W),ct=Math.atan2(M.position.x-q,M.position.z-W);Re="libre",b.uVoir.value=1,oe.enabled=!0;let St=q+Math.sin(ct)*H,Ut=W+Math.cos(ct)*H;si(new F(St,Math.max(it+H*.62,u(St,Ut)+25),Ut),new F(q,it,W))},Bs=(w,U=1.2)=>{let H=w.map(Ut=>{let[Xt,Bt]=h(Ut[0],Ut[1]);return new F(Xt,Ut[2]??u(Xt,Bt),Bt)}),q=new F;for(let Ut of H)q.add(Ut);q.divideScalar(H.length);let W=24;for(let Ut of H)W=Math.max(W,Ut.distanceTo(q));W=Math.min(W,230);let it=H.length>1?q.clone().sub(H[0]):oe.target.clone().sub(M.position);it.y=0,it.length()<3&&it.subVectors(oe.target,M.position).setY(0),it.length()<1&&it.set(0,0,-1),it.normalize();let ct=(M.aspect<1?3.4:2.05)*W,St=null;for(let Ut of[.5,-.5,.95,-.95,1.5,-1.5]){let Xt=it.clone().applyAxisAngle(ht,Ut),Bt=q.clone().addScaledVector(Xt,-ct*.86);Bt.y=Math.max(q.y+ct*.62,u(Bt.x,Bt.z)+12);let $t=0;for(let Ke of H){let Sn=1;for(let fn=1;fn<16;fn++){let _n=fn/17,We=Bt.x+(Ke.x-Bt.x)*_n,Ri=Bt.z+(Ke.z-Bt.z)*_n;if(c(We,Ri)>Bt.y+(Ke.y+2-Bt.y)*_n+1){Sn=0;break}}$t+=Sn}let dn=$t/H.length-Math.abs(Ut)*.06;(!St||dn>St[0])&&(St=[dn,Bt])}Re="libre",b.uVoir.value=1,oe.enabled=!0,Ai(),si(St[1],q,U)},oa=(w,U)=>{let H=u(w,U)+2.4,q=oe.target.clone().sub(M.position);Ue=Math.atan2(q.x,q.z),ln=-.04,Ai(),Re="sol",b.uVoir.value=0,oe.enabled=!1,si(new F(w,H,U),new F(w+Math.sin(Ue)*40,H,U+Math.cos(Ue)*40),1.1),t.surMode?.(Re)},tn={v:new F,k:1,jx:0,jy:0,D:new Map},gs=d.domElement,aa=w=>{if(!w){Re==="drone"&&(document.pointerLockElement===gs&&document.exitPointerLock(),Re="libre",oe.enabled=!0,tn.D.clear(),tn.jx=tn.jy=0,oe.target.copy(M.position).addScaledVector(me.set(Math.sin(Ue)*Math.cos(ln),Math.sin(ln),Math.cos(Ue)*Math.cos(ln)),45),t.surMode?.(Re),he());return}let U=oe.target.clone().sub(M.position);if(Re!=="sol"&&(Ue=Math.atan2(U.x,U.z),ln=Math.atan2(U.y,Math.hypot(U.x,U.z))),Ae.t<1){M.position.copy(Ae.p1),oe.target.copy(Ae.c1);let H=oe.target.clone().sub(M.position);Ue=Math.atan2(H.x,H.z),ln=Math.atan2(H.y,Math.hypot(H.x,H.z))}Je=null,Xn=!1,Ae.t=1,Re="drone",b.uVoir.value=0,oe.enabled=!1,tn.v.set(0,0,0),Ge.clear(),t.surMode?.(Re),he()},la=()=>{if(Re==="drone")return aa(!1);if(Re!=="sol")return;Re="libre",b.uVoir.value=1;let w=M.position,U=160;oe.enabled=!0,si(new F(w.x-Math.sin(Ue)*U,w.y+95,w.z-Math.cos(Ue)*U),w.clone(),.9),t.surMode?.(Re)},ca=new Qs,ha=(w,U)=>{let H=d.domElement.getBoundingClientRect();ca.setFromCamera(new Qt((w-H.left)/H.width*2-1,1-(U-H.top)/H.height*2),M);let q=ca.ray,W=new F,it=St=>W.copy(q.origin).addScaledVector(q.direction,St),ct=0;for(let St=2;St<6e3;St+=Math.max(2,St*.012)){if(it(St),W.y<u(W.x,W.z)){let Ut=ct,Xt=St;for(let Bt=0;Bt<14;Bt++){let $t=(Ut+Xt)/2;it($t),W.y<u(W.x,W.z)?Xt=$t:Ut=$t}return it(Xt),Math.abs(W.x)<s/2&&Math.abs(W.z)<s/2?W.clone():null}ct=St}return null},R=null,V=null,lt={t:0,x:0,y:0},st=null,at=(w,U)=>{let H=d.domElement.getBoundingClientRect(),q=H.width,W=H.height,it=M.position,ct=l?26:17,St=null;for(let Ut in et){let Xt=et[Ut];if(!(!Xt||!Xt.g.visible))for(let Bt=0;Bt<Xt.P.length;Bt++){let $t=Xt.P[Bt],dn=Math.hypot($t[0]-it.x,$t[1]-it.y,$t[2]-it.z);if(dn>1300||(ie.set($t[0],$t[1]+.6,$t[2]).project(M),ie.z>1))continue;let Ke=Math.hypot((ie.x+1)/2*q-(w-H.left),(1-ie.y)/2*W-(U-H.top));Ke<ct&&(ct=Ke,St={k:Ut,i:Bt,p:$t,d:dn})}}return St},kt=(w,U)=>{let H=at(w,U);(H?.k!==R?.k||H?.i!==R?.i)&&(R&&et[R.k]&&(et[R.k].i.material.uniforms.uS.value=-1),H&&(et[H.k].i.material.uniforms.uS.value=H.i),R=H,d.domElement.style.cursor=H?"pointer":"",he()),t.surObjet?.(H,w,U)},ne={pointerdown:w=>{if(he(),st=null,V={x:w.clientX,y:w.clientY,m:0,id:w.pointerId,y0:Ue,i0:ln,b:w.button},Ae.t<1&&Re!=="sol"&&(Ae.t=1),(Re==="sol"||Re==="drone")&&d.domElement.setPointerCapture(w.pointerId),Re==="drone"){if(w.pointerType==="touch"){let U=gs.getBoundingClientRect();tn.D.set(w.pointerId,{x:w.clientX,y:w.clientY,x0:w.clientX,y0:w.clientY,g:w.clientX-U.left<U.width*.42})}else if(w.button===0&&document.pointerLockElement!==gs)try{gs.requestPointerLock()?.catch?.(()=>{})}catch{}}},pointermove:w=>{if(Re==="drone"){he();let U=tn.D.get(w.pointerId);U?(U.g?(tn.jx=Math.max(-1,Math.min(1,(w.clientX-U.x0)/56)),tn.jy=Math.max(-1,Math.min(1,(w.clientY-U.y0)/56))):(Ue-=(w.clientX-U.x)*.0052,ln=Math.max(-1.45,Math.min(1.45,ln-(w.clientY-U.y)*.0046))),U.x=w.clientX,U.y=w.clientY):(document.pointerLockElement===gs||V&&w.buttons&1)&&(Ue-=(w.movementX||0)*.0021,ln=Math.max(-1.45,Math.min(1.45,ln-(w.movementY||0)*.0021)));return}if(V){he(),V.m=Math.max(V.m,Math.hypot(w.clientX-V.x,w.clientY-V.y)),Re==="sol"&&V.id===w.pointerId&&(Ue=V.y0+(w.clientX-V.x)*.0042,ln=Math.max(-1.2,Math.min(1.2,V.i0+(w.clientY-V.y)*.0035))),V.m>5&&(t.surObjet?.(null),Re==="libre"&&V.b===0&&!w.shiftKey&&!w.ctrlKey&&Ai());return}w.pointerType!=="touch"&&(st=[w.clientX,w.clientY],t.dort?.()&&he())},pointercancel:w=>{tn.D.delete(w.pointerId),tn.jx=tn.jy=0,V=null},pointerup:w=>{let U=V;if(V=null,Re==="drone"){tn.D.get(w.pointerId)?.g&&(tn.jx=tn.jy=0),tn.D.delete(w.pointerId);return}if(U&&U.m<14&&w.pointerType==="touch"){let H=performance.now();if(H-lt.t<340&&Math.hypot(w.clientX-lt.x,w.clientY-lt.y)<36)return lt.t=0,ne.dblclick(w);lt={t:H,x:w.clientX,y:w.clientY}}U&&U.m<6&&kt(w.clientX,w.clientY)},pointerleave:()=>{st=null,V||t.surObjet?.(null)},dblclick:w=>{if(Re==="drone"||Le?.film||w.type==="dblclick"&&lt.t)return;let U=ha(w.clientX,w.clientY);U&&oa(U.x,U.z)},wheel:w=>{he(),Ae.t<1&&(Ae.t=1),Re==="drone"&&(tn.k=Math.max(.12,Math.min(6,tn.k*Math.exp(-w.deltaY*.0012))))}};for(let w in ne)d.domElement.addEventListener(w,ne[w],{passive:!0});let Wt={KeyW:"av",KeyZ:"av",ArrowUp:"av",KeyS:"ar",ArrowDown:"ar",KeyA:"ga",KeyQ:"ga",ArrowLeft:"ga",KeyD:"dr",ArrowRight:"dr",KeyE:"ha",Space:"ha",KeyC:"ba",ShiftLeft:"vi"},jt={KeyW:"av",KeyS:"ar",KeyA:"ga",KeyD:"dr",KeyQ:"ba",KeyE:"ha",KeyC:"ba",ShiftLeft:"vi"},ue=w=>Re==="drone"?jt[w.code]:{z:"av",w:"av",s:"ar",q:"ga",a:"ga",d:"dr",e:"ha"}[w.key.toLowerCase()]||Wt[w.code],xe=w=>{if(!zs||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||w.ctrlKey||w.metaKey||!d.domElement.offsetParent)return;if(Le&&t.touche?.(w))return w.preventDefault();if(w.key==="Escape")return la();let U=ue(w);U&&(w.preventDefault(),Ge.add(U),he())},De=w=>Ge.delete(ue(w)),ae=()=>Ge.clear();addEventListener("keydown",xe),addEventListener("keyup",De),addEventListener("blur",ae);let Ee=null,cn=w=>{if(Ee=w,X.visible=L.visible=!1,!w){nt("drop"),bt("drop",[]);return}let U=w.bus.map(([W,it])=>{let[ct,St]=h(W,it);return[ct,w.alt,St]}),H=w.vol.map(([W,it,ct])=>{let[St,Ut]=h(W,it);return[St,ct,Ut]});Ee.B=U,Ee.J=H;let q=H.at(-1);nt("drop",[{p:U,c:"#ffffff",l:2.4,dash:1,o:.8},{p:H,c:"#ff7ab8",c2:"#7cc4ff",l:6},{p:[q,[q[0],q[1]+60,q[2]]],c:"#ffffff",l:2,o:.5}]),bt("drop",[{t:`Saute \xE0 ${w.cpt}`,k:"e3p",x:H[0][0],y:H[0][1],z:H[0][2],h:12},{t:"Ton spot",k:"e3p",x:q[0],y:q[1],z:q[2],h:8},...w.ouvre?[{t:"La glider s'ouvre",k:"e3p",x:w.ouvre[0],y:w.ouvre[1],z:w.ouvre[2],h:6}]:[]])},Xe=(w,U,H)=>{let q=(w.length-1)*Math.max(0,Math.min(1,U)),W=Math.min(w.length-2,q|0),it=q-W;return H.set(w[W][0]+(w[W+1][0]-w[W][0])*it,w[W][1]+(w[W+1][1]-w[W][1])*it,w[W][2]+(w[W+1][2]-w[W][2])*it)},me=new F,nn=new F,se=(w,U,H)=>w<U?U:w>H?H:w,Dn=new F,He=-1,Xn=!1,hn=null,xi=null,Le=null,Ln=-1,Fe=150,vn=null,ke=[],en=w=>{he(),Le=w,Ln=-1,_t?.charge(null),w?.film&&(_t||(_t=Rp({U:b,COM:Os,S:y,cam:M,R:d,tel:l,logiciel:f,sur:u,gene:be.gene,boite:ot})),_t.charge(w.film,w.C0,w.eq,w.vie,w.cal));for(let U of ke)U.visible=!1;if(Je=null,!w){nt("jeu");return}for(w.T=w.j.map(U=>U.p.map(([H,q,W,it])=>{let[ct,St]=h(q,W);return[H,ct,Math.max(it-.95,c(ct,St)-.2),St]})),nt("jeu");ke.length<w.T.length;)ke.push(At());w.T.forEach((U,H)=>{let q=ke[H].userData;for(let W of[q.c,q.o])W.visible=!w.film;gn(H,w.j[H].c,!w.j[H].muet)})},gn=(w,U,H)=>{let q=ke[w];q&&(q.userData.col(U),q.userData.h.visible=!!H,q.userData.x.visible=!!H&&!Le?.film)},Yn=(w,U,H)=>{if(!w.length||U<w[0][0]||U>w.at(-1)[0]+2)return null;let q=0,W=w.length-1;for(;W-q>1;){let St=q+W>>1;w[St][0]<=U?q=St:W=St}let it=Math.max(0,Math.min(1,(U-w[q][0])/(w[W][0]-w[q][0]||1))),ct=w[W][0]-w[q][0]>14?0:it;return H.set(w[q][1]+(w[W][1]-w[q][1])*ct,w[q][2]+(w[W][2]-w[q][2])*ct,w[q][3]+(w[W][3]-w[q][3])*ct)},ua={},Lp=w=>{if(!Le||w===Ln)return;if(Ln=w,he(),Le.film){for(let H=0;H<Le.j.length;H++){let q=_t.film.J.get(Le.j[H].id),W=q&&Vc(q,w,ua),it=ke[H];it.visible=!!W,W&&(it.position.set(W.x,W.y-(W.e&17?.7:.94),W.z),it.rotation.y=W.a)}return}let U=[];Le.T.forEach((H,q)=>{if(!Le.j[q].muet){let W=Yn(H,w,me);W&&U.push([W.x,W.z])}}),Le.T.forEach((H,q)=>{let W=Yn(H,w,me);if(W&&Le.j[q].muet&&!vn?.has(q)&&!U.some(it=>(it[0]-W.x)**2+(it[1]-W.z)**2<Fe*Fe)&&(W=null),ke[q].visible=!!W,W){ke[q].position.copy(W);let it=W.x,ct=W.z,St=Yn(H,w+1,me);St&&Math.hypot(St.x-it,St.z-ct)>.8&&(ke[q].rotation.y=Math.atan2(St.x-it,St.z-ct))}})},Np=(w,U,H)=>{if(Le?.film)return;let q=ke[w],[W,it]=h(U,H);q?.visible&&(q.rotation.y=Math.atan2(W-q.position.x,it-q.position.z))},Up=(w,U)=>{Fe=w,vn=U?new Set(U):null,Ln=-1},Fp=(w,U=70)=>{Le&&nt("jeu",Le.T.flatMap((H,q)=>{if(Le.j[q].muet)return[];let W=[];for(let ct of H)ct[0]>=w-U&&ct[0]<=w&&W.push([ct[1],ct[2]+1.6,ct[3]]);let it=Yn(H,w,me);return it&&W.push([it.x,it.y+1.6,it.z]),W.length>1?[{p:W,c:Le.j[q].c,l:3.4,o:.8}]:[]}))},Wc=!1,da=0,fa=0,Op=(w,U)=>{w===da&&U===fa||(da=w,fa=U,Qi=0,he())},zs=!0,xs=0,Qi=0,pa=0,Bp=performance.now(),Ou=0,zp=()=>{let w=n.clientWidth,U=n.clientHeight;if(!(!w||w===Qi&&U===pa)){Qi=w,pa=U,d.setSize(w,U);for(let H in et)et[H]&&(et[H].i.material.uniforms.uE.value=m);M.aspect=w/U,M.fov=w<U?62:46,da||fa?M.setViewOffset(w,U,w*da,U*fa,w,U):M.clearViewOffset(),M.updateProjectionMatrix();for(let H of A)H.resolution.set(w,U);dt=1}};function ma(){let w=performance.now(),U=Math.min(.1,(w-Ve)/1e3);if(Ve=w,zp(),t.calme?.()||(b.uT.value+=U),Ae.t<1){Ae.t=Math.min(1,Ae.t+U/Ae.d);let H=Ae.t<.5?4*Ae.t**3:1-(-2*Ae.t+2)**3/2;M.position.lerpVectors(Ae.p0,Ae.p1,H),oe.target.lerpVectors(Ae.c0,Ae.c1,H);let q=u(M.position.x,M.position.z)+2;Re!=="sol"&&M.position.y<q&&(M.position.y=q),M.lookAt(oe.target),he()}else if(Re==="drone"){let H=(Ge.has("av")?1:0)-(Ge.has("ar")?1:0)-tn.jy,q=(Ge.has("dr")?1:0)-(Ge.has("ga")?1:0)+tn.jx,W=(Ge.has("ha")?1:0)-(Ge.has("ba")?1:0),it=15*tn.k*(Ge.has("vi")?3:1),ct=Math.cos(ln),St=Math.sin(Ue),Ut=Math.cos(Ue);me.set((St*ct*H-Ut*q)*it,(Math.sin(ln)*H+W)*it,(Ut*ct*H+St*q)*it),tn.v.lerp(me,1-Math.exp(-U*9)),M.position.addScaledVector(tn.v,U);let Xt=s*.5,Bt=u(M.position.x,M.position.z)+.7;M.position.x=Math.max(-Xt,Math.min(Xt,M.position.x)),M.position.z=Math.max(-Xt,Math.min(Xt,M.position.z)),M.position.y<Bt&&(M.position.y=Bt),oe.target.set(M.position.x+St*ct*30,M.position.y+Math.sin(ln)*30,M.position.z+Ut*ct*30),M.lookAt(oe.target),(tn.v.lengthSq()>.002||Ge.size||tn.D.size)&&he()}else if(Re==="sol"){let H=(Ge.has("vi")?26:9)*U,q=(Ge.has("av")?1:0)-(Ge.has("ar")?1:0),W=(Ge.has("dr")?1:0)-(Ge.has("ga")?1:0);M.position.x+=(Math.sin(Ue)*q-Math.cos(Ue)*W)*H,M.position.z+=(Math.cos(Ue)*q+Math.sin(Ue)*W)*H;let it=u(M.position.x,M.position.z)+2.4;M.position.y+=(it-M.position.y)*Math.min(1,U*9),oe.target.set(M.position.x+Math.sin(Ue)*Math.cos(ln)*40,M.position.y+Math.sin(ln)*40,M.position.z+Math.cos(Ue)*Math.cos(ln)*40),M.lookAt(oe.target),Ge.size&&he()}else{if(Ge.size){Ai(),he(),me.subVectors(oe.target,M.position);let H=me.length();me.y=0,me.normalize(),nn.set(-me.z,0,me.x);let q=Math.max(30,H*.9)*(Ge.has("vi")?2.4:1)*U,W=new F;Ge.has("av")&&W.addScaledVector(me,q),Ge.has("ar")&&W.addScaledVector(me,-q),Ge.has("dr")&&W.addScaledVector(nn,q),Ge.has("ga")&&W.addScaledVector(nn,-q),Ge.has("ha")&&(W.y+=q*.7),Ge.has("ba")&&(W.y-=q*.7),M.position.add(W),oe.target.add(W)}if(Le&&Xn&&Je!=null&&ke[Je]?.visible){let H=ke[Je].position,q=xi?Math.atan2(xi[0]-H.x,xi[1]-H.z):ke[Je].rotation.y;hn==null&&(hn=q);let W=(q-hn)%6.2832;W>Math.PI&&(W-=6.2832),W<-Math.PI&&(W+=6.2832),hn+=W*Math.min(1,U*2.6);let it=9.5,ct=Math.sin(hn),St=Math.cos(hn),Ut=1.5;nn.set(H.x-ct*it+St*-Ut,H.y+4.1,H.z-St*it+ct*Ut),nn.y=Math.max(nn.y,u(nn.x,nn.z)+2.2);let Xt=Math.min(1,U*7);M.position.lerp(nn,Xt),me.set(H.x+ct*9+St*-Ut,H.y+1.7,H.z+St*9+ct*Ut),oe.target.lerp(me,Math.min(1,U*9)),M.lookAt(oe.target),he()}else Le&&Je!=null&&ke[Je]?.visible&&(me.copy(ke[Je].position).sub(oe.target).multiplyScalar(Math.min(1,U*5)),oe.target.add(me),M.position.add(me));if(!(Le&&Xn&&Je!=null)){let H=s*.46;oe.target.x=Math.max(-H,Math.min(H,oe.target.x)),oe.target.z=Math.max(-H,Math.min(H,oe.target.z)),oe.update();let q=u(M.position.x,M.position.z)+3;M.position.y<q&&(M.position.y=q)}}if(Ee){let H=Ee,q=H.tb,W=(w-Bp)/1e3%(Math.max(q,H.tj+H.tv)+1.6),it=W/q,ct=(W-H.tj)/H.tv;X.visible=it<=1,X.visible&&(Xe(H.B,it,X.position),Xe(H.B,Math.min(1,it+.01),me),X.lookAt(me),X.rotateY(Math.PI/2)),L.visible=ct>=0&&ct<=1.05,L.visible&&(Xe(H.J,ct,L.position),Xe(H.J,Math.min(1,ct+.01),me),me.y=L.position.y,me.distanceTo(L.position)>.1&&L.lookAt(me),L.userData.v.visible=ct>H.o,L.scale.setScalar(Math.max(1,M.position.distanceTo(L.position)*.0052))),X.scale.setScalar(Math.max(1,M.position.distanceTo(X.position)*.0022))}if(Le)for(let H=0;H<Le.T.length;H++){let q=ke[H];if(q.visible){let W=Math.max(1,Math.min(Le.j[H].muet?6:9,M.position.distanceTo(q.position)*.0085)),it=q.position.y-u(q.position.x,q.position.z),ct=q.userData.f;Le.film?(q.scale.setScalar(se(M.position.distanceTo(q.position)*.012,.72,5)),ct.visible=!1):(q.scale.setScalar(W),(ct.visible=it>1.6)&&(ct.scale.y=it/W))}}b.uCible.value.copy(oe.target),Re!=="sol"&&Re!=="drone"&&(b.uVoir.value=Wc&&!Le?.film||Je!=null?2:1),st&&!V&&w-pe>60&&(kt(...st),st=null),Tt(),x.userData.range(M.position),Vt?.g.visible&&Vt.maj(M.position),Le?.film&&Ln>=0&&(_t.maj(Ln,Math.min(.5,Math.abs(Ln-He))||0,Re==="drone"?Dn.copy(M.position).addScaledVector(me.subVectors(oe.target,M.position).normalize(),26):oe.target),He=Ln),d.render(y,M),zt(w),Le?.film&&_t.noms(Qi,pa,Ln),Ou++}let hr=0,ga=0,ur=0,Bu=0,Hp=0,xa=0,qc=0,zu=0,Hs=!1,Xc=w=>{if(xs=0,!zs)return;if(xs=requestAnimationFrame(Xc),document.hidden||!n.clientWidth||t.dort?.()&&performance.now()-pe>2500){hr=w;return}let U=performance.now()-pe,H=U<700||Le&&t.joue?.(),q=!!Ee||U<12e3&&!f,W=H?1e3/60:q&&!t.calme?.()||U<1200?1e3/30:1e9;if(Hs&&U<700&&(Hs=!1,d.setPixelRatio(m),Qi=0),!Hs&&m<1&&U>750&&!(Le&&t.joue?.())&&!Ee){Hs=!0,d.setPixelRatio(Math.min(1,devicePixelRatio||1)),Qi=0,ma(),hr=w;return}if(Hs||!H&&W>1e8&&!st){hr=w,Hs&&st&&(kt(...st),st=null);return}if(w-hr<Math.max(xa,st&&W>1e8?60:W)-3)return;let it=w-hr;if(hr=w,ma(),H&&qc>3&&!xa&&it<5e3){ga+=it,ur++;let ct=ga/ur;if(ur===12||ur>2&&ct>70){Bu=Math.round(1e3/ct);let St=ct>70?.3:.5;ct>24&&m>St?(m=Math.max(St,m*(ct>70?.5:.78)),d.setPixelRatio(m),Qi=0):!va&&ct>30&&!f?Hu():ct>70?(xa=Math.min(400,ct*2),t.lent?.()):ct>40&&++Hp===3?t.lent?.():ct<18&&m<_&&zu<3&&(zu++,m=Math.min(_,m*1.3),d.setPixelRatio(m),Qi=0),ur=ga=0}}else ur=ga=0;qc=H?qc+1:0},va=!1,Hu=()=>{va=!0,Vt?.sobre(),l&&I.defines?.MAT&&(delete I.defines.MAT,delete I.defines.LEGER,I.needsUpdate=!0),y.traverse(w=>{let U=w.material;U?.defines?.FIN&&(delete U.defines.FIN,U.needsUpdate=!0)}),he()};return{pret:Y(t.ambiance||"jour").then(()=>{ma(),t.fige||(xs=requestAnimationFrame(Xc))}),decor:le,cadre:Bs,enScene:w=>{Wc=!!w,he()},decale:Op,peau:gn,regarde:Np,pres:Up,trace:Fp,ou:w=>ke[w]?.visible?ke[w].position:null,haut:(w,U)=>u(...h(w,U)),voirDecor:w=>{Vt&&Vt.g.visible!==w&&(Vt.g.visible=w,he())},get aDecor(){return!!Vt},logiciel:f,puce:p,objets:qt,etiquettes:bt,trait:nt,drape:yt,sol:(w,U)=>c(...h(w,U)),enM:h,vueHaut:io,vaVers:ra,auSol:(w,U)=>oa(...h(w,U)),quitteSol:la,drone:aa,touche:(w,U)=>{U?Ge.add(w):Ge.delete(w),he()},dSaut:cn,dJeu:en,temps:Lp,get suit(){return Je},get dos(){return Xn&&Je!=null},derriere:w=>{if(w==null){Xn=!1;return}Je=w,Xn=!0,hn=null,Ae.t=1,Re="libre",b.uVoir.value=2,oe.enabled=!0,oe.zoomToCursor=!1;let U=ke[w];if(U?.visible){let H=xi?Math.atan2(xi[0]-U.position.x,xi[1]-U.position.z):U.rotation.y;M.position.set(U.position.x-Math.sin(H)*14,U.position.y+7,U.position.z-Math.cos(H)*14),oe.target.copy(U.position)}he()},vise:(w,U)=>{xi=w==null?null:h(w,U)},taille:w=>Le?.film?.74:ke[w]?.scale.x||1,get vus(){return _t?.vus||[]},get film(){return _t?.film},nbFilm:()=>_t?.nb(),notes:w=>{_t&&(_t.notes=w)},noms3:w=>{_t&&(_t.montreNoms=w)},suis:w=>{if(Je=w,Xn=!1,oe.zoomToCursor=w==null,w!=null&&ke[w]?.visible){let U=ke[w].position;Re="libre",b.uVoir.value=1,oe.enabled=!0,si(new F(U.x-60,U.y+75,U.z+95),U.clone(),.9)}},calque:(w,U)=>{et[w]&&et[w].g.visible!==U&&(et[w].g.visible=U,he())},ambiance:Y,zone:(w,U,H)=>{let q=w!=null;if(q){let[W,it]=h(w,U);K.position.set(W,60,it),K.scale.set(H,140,H)}(q||K.visible)&&he(),K.visible=q},marche(){he(),zs||(zs=!0,Ve=performance.now(),xs||(xs=requestAnimationFrame(Xc)))},arret(){zs=!1,cancelAnimationFrame(xs),xs=0,Ge.clear()},reveil:he,pas:ma,cam:M,C:oe,R:d,scene3:y,get mode(){return Re},get ims(){return Ou},get fps(){return Bu},get ratio(){return m},get net(){return Hs},get frein(){return xa},get sobre(){return va},allege:Hu,detruit(){g=!0,re?.jette(),_t?.jette(),zs=!1,cancelAnimationFrame(xs),removeEventListener("keydown",xe),removeEventListener("keyup",De),removeEventListener("blur",ae);for(let w in Z)Z[w].dispose();x.traverse(w=>w.geometry?.dispose()),I.dispose();for(let w in Gt)Gt[w].dispose();if(D)for(let w of["tS1","tS2","tB","tI","tA","tMa","tCo","tRe","tMc"])O[w].value?.dispose();d.dispose(),d.forceContextLoss(),d.domElement.remove(),ot.remove()}}}return Xp(U_);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
