var Carte3D=(()=>{var dc=Object.defineProperty;var Bf=Object.getOwnPropertyDescriptor;var zf=Object.getOwnPropertyNames;var Hf=Object.prototype.hasOwnProperty;var kf=(i,t)=>{for(var e in t)dc(i,e,{get:t[e],enumerable:!0})},Vf=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of zf(t))!Hf.call(i,s)&&s!==e&&dc(i,s,{get:()=>t[s],enumerable:!(n=Bf(t,s))||n.enumerable});return i};var Gf=i=>Vf(dc({},"__esModule",{value:!0}),i);var _v={};kf(_v,{AMB:()=>Nf,VERSION:()=>mv,monte:()=>gv});var ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},_i={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ju=0,Yc=1,Ku=2;var xo=1,$u=2,Mr=3,oi=0,Mn=1,nn=2,Ns=0,Sr=1,Zc=2,Jc=3,Kc=4,ju=5;var Us=100,Qu=101,td=102,ed=103,nd=104,id=200,sd=201,rd=202,od=203,$c=204,jc=205,ad=206,ld=207,cd=208,hd=209,ud=210,dd=211,fd=212,pd=213,md=214,wa=0,Ta=1,Aa=2,lr=3,Ra=4,Ca=5,cr=6,Pa=7,Qc=0,gd=1,_d=2,Ii=0,th=1,eh=2,nh=3,ih=4,sh=5,rh=6,oh=7;var ah=300,$i=301,ms=302,vo=303,yo=304,ls=1e3,ti=1001,Ia=1002,Je=1003,ol=1004;var lh=1005;var yn=1006,xd=1007;var Kn=1008;var $n=1009,ch=1010,hh=1011,br=1012,al=1013,xi=1014,On=1015,vi=1016,ll=1017,cl=1018,Fs=1020,uh=35902,dh=35899,fh=1021,ph=1022,jn=1023,Ti=1026,Li=1027,ji=1028,hl=1029,gs=1030,ul=1031;var dl=1033,Mo=33776,So=33777,bo=33778,Eo=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,vl=37496,yl=37488,Ml=37489,wo=37490,Sl=37491,bl=37808,El=37809,wl=37810,Tl=37811,Al=37812,Rl=37813,Cl=37814,Pl=37815,Il=37816,Ll=37817,Dl=37818,Nl=37819,Ul=37820,Fl=37821,Ol=36492,Bl=36494,zl=36495,Hl=36283,kl=36284,To=36285,Vl=36286;var Xr=2300,La=2301,Sa=2302,Fc=2303,Oc=2400,Bc=2401,zc=2402;var vd=3200;var mh=0,yd=1,Qi="",Yn="srgb",As="srgb-linear",qr="linear",Fe="srgb";var ba=7680;var Md=519,Sd=512,bd=513,Ed=514,gh=515,wd=516,Td=517,_h=518,xh=519,vh=35044;var yh="300 es",ei=2e3,Yr=2001;function Wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xf.Float16Array=Float16Array);function qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ad(){let i=hr("canvas");return i.style.display="block",i}var ou={},ur=null;function Zr(...i){let t="THREE."+i.shift();ur?ur("log",t,...i):console.log(t,...i)}function Rd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=Rd(i);let t="THREE."+i.shift();if(ur)ur("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=Rd(i);let t="THREE."+i.shift();if(ur)ur("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function wi(...i){let t=i.join(" ");t in ou||(ou[t]=!0,ee(...i))}function Cd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Pd={[wa]:wa,[Aa]:cr,[Ra]:Ra,[lr]:Ca,[Ta]:Ta,[cr]:Aa,[Pa]:Pa,[Ca]:lr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],au=1234567,Gr=Math.PI/180,dr=180/Math.PI;function _s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Mh(i,t){return(i%t+t)%t}function Yf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Zf(i,t,e){return i!==t?(e-i)/(t-i):0}function Wr(i,t,e){return(1-e)*i+e*t}function Jf(i,t,e,n){return Wr(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs(Mh(i,t*2)-t)}function $f(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Qf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function tp(i,t){return i+Math.random()*(t-i)}function ep(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(au=i);let t=au+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ip(i){return i*Gr}function sp(i){return i*dr}function rp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function op(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ao(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ap(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),d=o((t-n)/2),p=r((n-t)/2),f=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*f,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*f,a*c);break;case"ZYZ":i.set(l*f,l*p,a*u,a*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Gl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ro={DEG2RAD:Gr,RAD2DEG:dr,generateUUID:_s,clamp:oe,euclideanModulo:Mh,mapLinear:Yf,inverseLerp:Zf,lerp:Wr,damp:Jf,pingpong:Kf,smoothstep:$f,smootherstep:jf,randInt:Qf,randFloat:tp,randFloatSpread:ep,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:Ao,setQuaternionFromProperEuler:ap,normalize:bh,denormalize:Sh},Rh=class Rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rh.prototype.isVector2=!0;var Ot=Rh,We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],p=r[o+1],f=r[o+2],M=r[o+3];if(h!==M||l!==d||c!==p||u!==f){let g=l*d+c*p+u*f+h*M;g<0&&(d=-d,p=-p,f=-f,M=-M,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),v=Math.sin(x);m=Math.sin(m*x)/v,a=Math.sin(a*x)/v,l=l*m+d*a,c=c*m+p*a,u=u*m+f*a,h=h*m+M*a}else{l=l*m+d*a,c=c*m+p*a,u=u*m+f*a,h=h*m+M*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],f=r[o+3];return t[e]=a*f+u*h+l*p-c*d,t[e+1]=l*f+u*d+c*h-a*p,t[e+2]=c*f+u*p+a*d-l*h,t[e+3]=u*f-a*h-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"YXZ":this._x=d*u*h+c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"ZXY":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h-d*p*f;break;case"ZYX":this._x=d*u*h-c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h+d*p*f;break;case"YZX":this._x=d*u*h+c*p*f,this._y=c*p*h+d*u*f,this._z=c*u*f-d*p*h,this._w=c*u*h-d*p*f;break;case"XZY":this._x=d*u*h-c*p*f,this._y=c*p*h-d*u*f,this._z=c*u*f+d*p*h,this._w=c*u*h+d*p*f;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+a+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ch=class Ch{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fc.copy(this).projectOnVector(t),this.sub(fc)}reflect(t){return this.sub(fc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ch.prototype.isVector3=!0;var P=Ch,fc=new P,lu=new We,Ph=class Ph{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],f=n[8],M=s[0],g=s[3],m=s[6],x=s[1],v=s[4],S=s[7],A=s[2],y=s[5],_=s[8];return r[0]=o*M+a*x+l*A,r[3]=o*g+a*v+l*y,r[6]=o*m+a*S+l*_,r[1]=c*M+u*x+h*A,r[4]=c*g+u*v+h*y,r[7]=c*m+u*S+h*_,r[2]=d*M+p*x+f*A,r[5]=d*g+p*v+f*y,r[8]=d*m+p*S+f*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,f=e*h+n*d+s*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/f;return t[0]=h*M,t[1]=(s*c-u*n)*M,t[2]=(a*n-s*o)*M,t[3]=d*M,t[4]=(u*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return wi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return wi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return wi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var he=Ph,pc=new he,cu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:As,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=ar(s.r),s.g=ar(s.g),s.b=ar(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qi?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[As]:{primaries:t,whitePoint:n,transfer:qr,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:cu,fromXYZ:hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),i}var _e=lp();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,Da=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=hr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},cp=0,fr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=_s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var hp=0,gc=new P,Un=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ti,s=ti,r=yn,o=Kn,a=jn,l=$n,c=i.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=_s(),this.name="",this.source=new fr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Un.DEFAULT_IMAGE=null;Un.DEFAULT_MAPPING=ah;Un.DEFAULT_ANISOTROPY=1;var Ih=class Ih{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],f=l[9],M=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(f+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,S=(p+1)/2,A=(m+1)/2,y=(u+d)/4,_=(h+M)/4,b=(f+g)/4;return v>S&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=y/n,r=_/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=y/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-f)*(g-f)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-f)/x,this.y=(h-M)/x,this.z=(d-u)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ih.prototype.isVector4=!0;var Ce=Ih,Na=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ce(0,0,t,e),this.scissorTest=!1,this.viewport=new Ce(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Un({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Na{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Rs=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Un{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,s,r,o,a,l,c,u,h,d,p,f,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,d,p,f,M,g)}set(t,e,n,s,r,o,a,l,c,u,h,d,p,f,M,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=p,m[7]=f,m[11]=M,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xs.setFromMatrixColumn(t,0).length(),r=1/Xs.setFromMatrixColumn(t,1).length(),o=1/Xs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let d=o*u,p=o*h,f=a*u,M=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+f*c,e[5]=d-M*c,e[9]=-a*l,e[2]=M-d*c,e[6]=f+p*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*u,p=l*h,f=c*u,M=c*h;e[0]=d+M*a,e[4]=f*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-f,e[6]=M+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*u,p=l*h,f=c*u,M=c*h;e[0]=d-M*a,e[4]=-o*h,e[8]=f+p*a,e[1]=p+f*a,e[5]=o*u,e[9]=M-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*u,p=o*h,f=a*u,M=a*h;e[0]=l*u,e[4]=f*c-p,e[8]=d*c+M,e[1]=l*h,e[5]=M*c+d,e[9]=p*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,p=o*c,f=a*l,M=a*c;e[0]=l*u,e[4]=M-d*h,e[8]=f*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+f,e[10]=d-M*h}else if(t.order==="XZY"){let d=o*l,p=o*c,f=a*l,M=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+M,e[5]=o*u,e[9]=p*h-f,e[2]=f*h-p,e[6]=a*u,e[10]=M*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(up,t,dp)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ss.crossVectors(n,Xn),ss.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ss.crossVectors(n,Xn)),ss.normalize(),Go.crossVectors(Xn,ss),s[0]=ss.x,s[4]=Go.x,s[8]=Xn.x,s[1]=ss.y,s[5]=Go.y,s[9]=Xn.y,s[2]=ss.z,s[6]=Go.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],f=n[2],M=n[6],g=n[10],m=n[14],x=n[3],v=n[7],S=n[11],A=n[15],y=s[0],_=s[4],b=s[8],I=s[12],R=s[1],D=s[5],O=s[9],U=s[13],G=s[2],W=s[6],$=s[10],V=s[14],K=s[3],q=s[7],Z=s[11],at=s[15];return r[0]=o*y+a*R+l*G+c*K,r[4]=o*_+a*D+l*W+c*q,r[8]=o*b+a*O+l*$+c*Z,r[12]=o*I+a*U+l*V+c*at,r[1]=u*y+h*R+d*G+p*K,r[5]=u*_+h*D+d*W+p*q,r[9]=u*b+h*O+d*$+p*Z,r[13]=u*I+h*U+d*V+p*at,r[2]=f*y+M*R+g*G+m*K,r[6]=f*_+M*D+g*W+m*q,r[10]=f*b+M*O+g*$+m*Z,r[14]=f*I+M*U+g*V+m*at,r[3]=x*y+v*R+S*G+A*K,r[7]=x*_+v*D+S*W+A*q,r[11]=x*b+v*O+S*$+A*Z,r[15]=x*I+v*U+S*V+A*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],p=t[14],f=t[3],M=t[7],g=t[11],m=t[15],x=l*p-c*d,v=a*p-c*h,S=a*d-l*h,A=o*p-c*u,y=o*d-l*u,_=o*h-a*u;return e*(M*x-g*v+m*S)-n*(f*x-g*A+m*y)+s*(f*v-M*A+m*_)-r*(f*S-M*y+g*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],p=t[11],f=t[12],M=t[13],g=t[14],m=t[15],x=e*a-n*o,v=e*l-s*o,S=e*c-r*o,A=n*l-s*a,y=n*c-r*a,_=s*c-r*l,b=u*M-h*f,I=u*g-d*f,R=u*m-p*f,D=h*g-d*M,O=h*m-p*M,U=d*m-p*g,G=x*U-v*O+S*D+A*R-y*I+_*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(a*U-l*O+c*D)*W,t[1]=(s*O-n*U-r*D)*W,t[2]=(M*_-g*y+m*A)*W,t[3]=(d*y-h*_-p*A)*W,t[4]=(l*R-o*U-c*I)*W,t[5]=(e*U-s*R+r*I)*W,t[6]=(g*S-f*_-m*v)*W,t[7]=(u*_-d*S+p*v)*W,t[8]=(o*O-a*R+c*b)*W,t[9]=(n*R-e*O-r*b)*W,t[10]=(f*y-M*S+m*x)*W,t[11]=(h*S-u*y-p*x)*W,t[12]=(a*I-o*D-l*b)*W,t[13]=(e*D-n*I+s*b)*W,t[14]=(M*v-f*A-g*x)*W,t[15]=(u*A-h*v+d*x)*W,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,f=r*h,M=o*u,g=o*h,m=a*h,x=l*c,v=l*u,S=l*h,A=n.x,y=n.y,_=n.z;return s[0]=(1-(M+m))*A,s[1]=(p+S)*A,s[2]=(f-v)*A,s[3]=0,s[4]=(p-S)*y,s[5]=(1-(d+m))*y,s[6]=(g+x)*y,s[7]=0,s[8]=(f+v)*_,s[9]=(g-x)*_,s[10]=(1-(d+M))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Xs.set(s[0],s[1],s[2]).length(),a=Xs.set(s[4],s[5],s[6]).length(),l=Xs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,u=1/a,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),f,M;if(l)f=r/(o-r),M=o*r/(o-r);else if(a===ei)f=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===Yr)f=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei,l=!1){let c=this.elements,u=2/(e-t),h=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),f,M;if(l)f=1/(o-r),M=o/(o-r);else if(a===ei)f=-2/(o-r),M=-(o+r)/(o-r);else if(a===Yr)f=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var pe=rl,Xs=new P,hi=new pe,up=new P(0,0,0),dp=new P(1,1,1),ss=new P,Go=new P,Xn=new P,uu=new pe,du=new We,ni=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return du.setFromEuler(this),this.setFromQuaternion(du,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fp=0,fu=new P,qs=new We,ki=new pe,Wo=new P,Ur=new P,pp=new P,mp=new We,pu=new P(1,0,0),mu=new P(0,1,0),gu=new P(0,0,1),_u={type:"added"},gp={type:"removed"},Ys={type:"childadded",child:null},_c={type:"childremoved",child:null},xc=!0,vc=!0,ii=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new P,e=new ni,n=new We,s=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new he}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=xc,this.matrixWorldAutoUpdate=vc,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(pu,t)}rotateY(t){return this.rotateOnAxis(mu,t)}rotateZ(t){return this.rotateOnAxis(gu,t)}translateOnAxis(t,e){return fu.copy(t).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pu,t)}translateY(t){return this.translateOnAxis(mu,t)}translateZ(t){return this.translateOnAxis(gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wo.copy(t):Wo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Ur,Wo,this.up):ki.lookAt(Wo,Ur,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(ki),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gp),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ki.multiply(t.parent.matrixWorld)),t.applyMatrix4(ki),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),d=o(t.skeletons),p=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){wi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vc=t}};ii.DEFAULT_UP=new P(0,1,0);var en=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},_p={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let M of t.hand.values()){let g=e.getJointPose(M,n),m=this._getHandJoint(c,M);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_p)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Mh(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let n=Id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=ar(t.r),this.g=ar(t.g),this.b=ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return _e.workingToColorSpace(Cn.copy(this),t),Math.round(oe(Cn.r*255,0,255))*65536+Math.round(oe(Cn.g*255,0,255))*256+Math.round(oe(Cn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Yn){_e.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Ss),ui.s===0&&(ui.h=Ss.h),Ss.s===0&&(Ss.h=ui.h);let n=Wr(ui.h,Ss.h,e),s=Wr(ui.s,Ss.s,e),r=Wr(ui.l,Ss.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new se;se.NAMES=Id;var Jr=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new P,Vi=new P,Mc=new P,Gi=new P,Zs=new P,Js=new P,xu=new P,Sc=new P,bc=new P,Ec=new P,wc=new Ce,Tc=new Ce,Ac=new Ce,Kr=class i{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),Vi.subVectors(n,e),Mc.subVectors(t,e);let o=di.dot(di),a=di.dot(Vi),l=di.dot(Mc),c=Vi.dot(Vi),u=Vi.dot(Mc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,p=(c*l-a*u)*d,f=(o*u-a*l)*d;return r.set(1-p-f,f,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return wc.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),wc.fromBufferAttribute(t,e),Tc.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wc,r.x),o.addScaledVector(Tc,r.y),o.addScaledVector(Ac,r.z),o}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Vi.subVectors(t,e),di.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Zs.subVectors(s,n),Js.subVectors(r,n),Sc.subVectors(t,n);let l=Zs.dot(Sc),c=Js.dot(Sc);if(l<=0&&c<=0)return e.copy(n);bc.subVectors(t,s);let u=Zs.dot(bc),h=Js.dot(bc);if(u>=0&&h<=u)return e.copy(s);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Zs,o);Ec.subVectors(t,r);let p=Zs.dot(Ec),f=Js.dot(Ec);if(f>=0&&p<=f)return e.copy(r);let M=p*c-l*f;if(M<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(n).addScaledVector(Js,a);let g=u*f-p*h;if(g<=0&&h-u>=0&&p-f>=0)return xu.subVectors(r,s),a=(h-u)/(h-u+(p-f)),e.copy(s).addScaledVector(xu,a);let m=1/(g+M+d);return o=M*m,a=d*m,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fn=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xo.copy(n.boundingBox)),Xo.applyMatrix4(t.matrixWorld),this.union(Xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),qo.subVectors(this.max,Fr),Ks.subVectors(t.a,Fr),$s.subVectors(t.b,Fr),js.subVectors(t.c,Fr),!Rc(xp,Ks,$s,js,qo)))return!1;rs.subVectors($s,Ks),os.subVectors(js,$s),bs.subVectors(Ks,js);let e=[0,-rs.z,rs.y,0,-os.z,os.y,0,-bs.z,bs.y,rs.z,0,-rs.x,os.z,0,-os.x,bs.z,0,-bs.x,-rs.y,rs.x,0,-os.y,os.x,0,-bs.y,bs.x,0];return Rc(e,Ks,$s,js,qo)?(Yo.crossVectors(rs,os),e=[Yo.x,Yo.y,Yo.z],Rc(e,Ks,$s,js,qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Wi=[new P,new P,new P,new P,new P,new P,new P,new P],fi=new P,Xo=new Fn,Ks=new P,$s=new P,js=new P,rs=new P,os=new P,bs=new P,Fr=new P,qo=new P,Yo=new P,Es=new P,xp=[1,0,0,0,1,0,0,0,1];function Rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let a=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),l=t.dot(Es),c=e.dot(Es),u=n.dot(Es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var an=new P,Zo=new Ot,vp=0,mn=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vh,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=t!==void 0?Gl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix3(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyMatrix4(t),this.setXYZ(e,an.x,an.y,an.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.applyNormalMatrix(t),this.setXYZ(e,an.x,an.y,an.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)an.fromBufferAttribute(this,e),an.transformDirection(t),this.setXYZ(e,an.x,an.y,an.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bh(t,this.array)}};var $r=class extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var jr=class extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}},yp=new Fn,Or=new P,Cc=new P,Pn=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Cc)),this.expandByPoint(Or.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Mp=0,Qn=new pe,Pc=new ii,Qs=new P,qn=new Fn,Br=new Fn,bi=new P,Jo=new P,Ko=new P,Oe=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?jr:$r)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qn.makeRotationFromQuaternion(t),this.applyMatrix4(Qn),this}rotateX(t){return Qn.makeRotationX(t),this.applyMatrix4(Qn),this}rotateY(t){return Qn.makeRotationY(t),this.applyMatrix4(Qn),this}rotateZ(t){return Qn.makeRotationZ(t),this.applyMatrix4(Qn),this}translate(t,e,n){return Qn.makeTranslation(t,e,n),this.applyMatrix4(Qn),this}scale(t,e,n){return Qn.makeScale(t,e,n),this.applyMatrix4(Qn),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Jo.addVectors(this.boundingBox.min,qn.min),Ko.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Jo),this.boundingBox.expandByPoint(Ko)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(Jo.addVectors(qn.min,Br.min),Ko.addVectors(qn.max,Br.max),qn.expandByPoint(Jo),qn.expandByPoint(Ko)):(qn.expandByPoint(Br.min),qn.expandByPoint(Br.max))}qn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)bi.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),bi.add(Qs)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new P,l[I]=new P;let u=new P,h=new P,d=new P,p=new Ot,f=new Ot,M=new Ot,g=new P,m=new P;function x(I,R,D){c[I]=c[R]=c[D]=1,u.fromBufferAttribute(n,I),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,I),f.fromBufferAttribute(r,R),M.fromBufferAttribute(r,D),h.sub(u),d.sub(u),f.sub(p),M.sub(p);let O=1/(f.x*M.y-M.x*f.y);isFinite(O)&&(g.copy(h).multiplyScalar(M.y).addScaledVector(d,-f.y).multiplyScalar(O),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-M.x).multiplyScalar(O),a[I].add(g),a[R].add(g),a[D].add(g),l[I].add(m),l[R].add(m),l[D].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let I=0,R=v.length;I<R;++I){let D=v[I],O=D.start,U=D.count;for(let G=O,W=Math.min(t.count,O+U);G<W;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let S=new P,A=new P,y=new P,_=new P;function b(I){y.fromBufferAttribute(s,I),_.copy(y);let R=a[I];S.copy(R),S.sub(y.multiplyScalar(y.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),A.crossVectors(_,R);let O=A.dot(l[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let f=t.getX(d+0),M=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),p=0,f=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?p=l[M]*a.data.stride+a.offset:p=l[M]*u;for(let m=0;m<u;m++)d[f++]=c[p++]}return new mn(d,u,h)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vh,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=_s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ln=new P,mi=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Gl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Zr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Zr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bh(t,this.data.array)}},Ic=new P,Sp=new P,bp=new he,Dn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(Sp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ep=0,Yi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=Sr,this.side=oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=jc,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ba,this.stencilZFail=ba,this.stencilZPass=ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Xi=new P,Lc=new P,$o=new P,jo=new P,Zi=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),$o.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot($o),a=jo.dot(this.direction),l=-jo.dot($o),c=jo.lengthSq(),u=Math.abs(1-o*o),h,d,p,f;if(u>0)if(h=o*l-a,d=o*a-l,f=r*u,h>=0)if(d>=-f)if(d<=f){let M=1/u;h*=M,d*=M,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-f?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=f?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Lc).addScaledVector($o,d),p}intersectSphere(t,e){if(t.radius<0)return null;Xi.subVectors(t.center,this.origin);let n=Xi.dot(this.direction),s=Xi.dot(Xi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),u>=0?(r=(t.min.y-d.y)*u,o=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,o=(t.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(a=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,d=t.y-o.y,p=t.z-o.z,f=e.x-o.x,M=e.y-o.y,g=e.z-o.z,m=n.x-o.x,x=n.y-o.y,v=n.z-o.z,S=Math.abs(l),A=Math.abs(c),y=Math.abs(u),_,b,I,R,D,O,U,G,W,$,V,K;if(S>=A&&S>=y?(I=l,O=h,W=f,K=m,l>=0?(_=c,b=u,R=d,D=p,U=M,G=g,$=x,V=v):(_=u,b=c,R=p,D=d,U=g,G=M,$=v,V=x)):A>=y?(I=c,O=d,W=M,K=x,c>=0?(_=u,b=l,R=p,D=h,U=g,G=f,$=v,V=m):(_=l,b=u,R=h,D=p,U=f,G=g,$=m,V=v)):(I=u,O=p,W=g,K=v,u>=0?(_=l,b=c,R=h,D=d,U=f,G=M,$=m,V=x):(_=c,b=l,R=d,D=h,U=M,G=f,$=x,V=m)),I===0)return null;let q=_/I,Z=b/I,at=1/I,vt=R-q*O,Zt=D-Z*O,Q=U-q*W,lt=G-Z*W,ht=$-q*K,At=V-Z*K,ut=ht*lt-At*Q,Xt=vt*At-Zt*ht,ae=Q*Zt-lt*vt;if(s){if(ut<0||Xt<0||ae<0)return null}else if((ut<0||Xt<0||ae<0)&&(ut>0||Xt>0||ae>0))return null;let Vt=ut+Xt+ae;if(Vt===0)return null;let xe=at*(ut*O+Xt*W+ae*K);return(Vt>0?xe<0:xe>0)?null:this.at(xe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yu=new pe,ws=new Zi,Qo=new Pn,Mu=new P,ta=new P,ea=new P,na=new P,Su=new P,bu=new P,Eu=new P,ia=new Ot,sa=new Ot,ra=new Ot,Dc=new Ce,oa=new Ce,wu=new P,aa=new P,Pe=class extends ii{constructor(t=new Oe,e=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){oa.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Dc.fromBufferAttribute(o[c],e),a?oa.addScaledVector(Dc,h):oa.addScaledVector(Dc.sub(n),h))}n.add(oa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qo.copy(n.boundingSphere),Qo.applyMatrix4(r),ws.copy(t.ray).recast(t.near),!(Qo.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Qo,Mu)===null||ws.origin.distanceToSquared(Mu)>(t.far-t.near)**2))&&(yu.copy(r).invert(),ws.copy(t.ray).applyMatrix4(yu),!(n.boundingBox!==null&&ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ws)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,M=d.length;f<M;f++){let g=d[f],m=o[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let S=x,A=v;S<A;S+=3){let y=a.getX(S),_=a.getX(S+1),b=a.getX(S+2);s=la(this,m,t,n,c,u,h,y,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let g=f,m=M;g<m;g+=3){let x=a.getX(g),v=a.getX(g+1),S=a.getX(g+2);s=la(this,o,t,n,c,u,h,x,v,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,M=d.length;f<M;f++){let g=d[f],m=o[g.materialIndex],x=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=x,A=v;S<A;S+=3){let y=S,_=S+1,b=S+2;s=la(this,m,t,n,c,u,h,y,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=f,m=M;g<m;g+=3){let x=g,v=g+1,S=g+2;s=la(this,o,t,n,c,u,h,x,v,S),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wp(i,t,e,n,s,r,o,a){let l;if(t.side===Mn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===oi,a),l===null)return null;aa.copy(a),aa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(aa);return c<e.near||c>e.far?null:{distance:c,point:aa.clone(),object:i}}function la(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ta),i.getVertexAttribute("position",l,ea),i.getVertexAttribute("position",c,na);let u=wp(i,t,e,n,ta,ea,na,wu);if(u){let h=new P;Kr.getBarycoord(wu,ta,ea,na,h),s&&(i.getVertexAttribute("uv",a,ia),i.getVertexAttribute("uv",l,sa),i.getVertexAttribute("uv",c,ra),u.uv=new Ot().addScaledVector(ia,h.x).addScaledVector(sa,h.y).addScaledVector(ra,h.z)),r&&(i.getVertexAttribute("uv1",a,ia),i.getVertexAttribute("uv1",l,sa),i.getVertexAttribute("uv1",c,ra),u.uv1=new Ot().addScaledVector(ia,h.x).addScaledVector(sa,h.y).addScaledVector(ra,h.z)),o&&(i.getVertexAttribute("normal",a,Su),i.getVertexAttribute("normal",l,bu),i.getVertexAttribute("normal",c,Eu),u.normal=new P().addScaledVector(Su,h.x).addScaledVector(bu,h.y).addScaledVector(Eu,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new P,materialIndex:0};Kr.getNormal(ta,ea,na,d.normal),u.face=d,u.barycoord=h}return u}var Cs=class extends Un{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Je,u=Je,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends mn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new pe,Tu=new pe,ca=[],Au=new Fn,Tp=new pe,zr=new Pe,Hr=new Pn,Ri=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Au.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Hr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(Hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hr.copy(this.boundingSphere),Hr.applyMatrix4(n),t.ray.intersectsSphere(Hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Tu.multiplyMatrices(n,tr),zr.matrixWorld=Tu,zr.raycast(t,ca);for(let o=0,a=ca.length;o<a;o++){let l=ca[o];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,ji,On));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ts=new Pn,Ap=new Ot(.5,.5),ha=new P,Ps=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],d=r[6],p=r[7],f=r[8],M=r[9],g=r[10],m=r[11],x=r[12],v=r[13],S=r[14],A=r[15];if(s[0].setComponents(c-o,p-u,m-f,A-x).normalize(),s[1].setComponents(c+o,p+u,m+f,A+x).normalize(),s[2].setComponents(c+a,p+h,m+M,A+v).normalize(),s[3].setComponents(c-a,p-h,m-M,A-v).normalize(),n)s[4].setComponents(l,d,g,S).normalize(),s[5].setComponents(c-l,p-d,m-g,A-S).normalize();else if(s[4].setComponents(c-l,p-d,m-g,A-S).normalize(),e===ei)s[5].setComponents(c+l,p+d,m+g,A+S).normalize();else if(e===Yr)s[5].setComponents(l,d,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=Ap.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new pe,Oa=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var gr=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ba=new P,za=new P,Cu=new pe,kr=new Zi,ua=new Pn,Nc=new P,Pu=new P,Ha=class extends ii{constructor(t=new Oe,e=new gr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ba.fromBufferAttribute(e,s-1),za.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ba.distanceTo(za);t.setAttribute("lineDistance",new ie(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(s),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Cu.copy(s).invert(),kr.copy(t.ray).applyMatrix4(Cu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let M=p,g=f-1;M<g;M+=c){let m=u.getX(M),x=u.getX(M+1),v=da(this,t,kr,l,m,x,M);v&&e.push(v)}if(this.isLineLoop){let M=u.getX(f-1),g=u.getX(p),m=da(this,t,kr,l,M,g,f-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let M=p,g=f-1;M<g;M+=c){let m=da(this,t,kr,l,M,M+1,M);m&&e.push(m)}if(this.isLineLoop){let M=da(this,t,kr,l,f-1,p,f-1);M&&e.push(M)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function da(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Ba.fromBufferAttribute(a,s),za.fromBufferAttribute(a,r),e.distanceSqToSegment(Ba,za,Nc,Pu)>n)return;Nc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Nc);if(!(c<t.near||c>t.far))return{distance:c,point:Pu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Iu=new P,Lu=new P,Qr=class extends Ha{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Iu.fromBufferAttribute(e,s),Lu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Iu.distanceTo(Lu);t.setAttribute("lineDistance",new ie(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ka=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new pe,Hc=new Zi,fa=new Pn,pa=new P,to=class extends ii{constructor(t=new Oe,e=new ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;Du.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(Du);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let f=d,M=p;f<M;f++){let g=c.getX(f);pa.fromBufferAttribute(h,g),Nu(pa,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let f=d,M=p;f<M;f++)pa.fromBufferAttribute(h,f),Nu(pa,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Nu(i,t,e,n,s,r,o){let a=Hc.distanceSqToPoint(i);if(a<e){let l=new P;Hc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var eo=class extends Un{constructor(t=[],e=$i,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Ji=class extends Un{constructor(t,e,n=xi,s,r,o,a=Je,l=Je,c,u=Ti,h=1){if(u!==Ti&&u!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:h};super(d,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},no=class extends Ji{constructor(t,e=xi,n=$i,s,r,o=Je,a=Je,l,c=Ti){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,n,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},io=class extends Un{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class i extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,p=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(c,3)),this.setAttribute("normal",new ie(u,3)),this.setAttribute("uv",new ie(h,2));function f(M,g,m,x,v,S,A,y,_,b,I){let R=S/_,D=A/b,O=S/2,U=A/2,G=y/2,W=_+1,$=b+1,V=0,K=0,q=new P;for(let Z=0;Z<$;Z++){let at=Z*D-U;for(let vt=0;vt<W;vt++){let Zt=vt*R-O;q[M]=Zt*x,q[g]=at*v,q[m]=G,c.push(q.x,q.y,q.z),q[M]=0,q[g]=0,q[m]=y>0?1:-1,u.push(q.x,q.y,q.z),h.push(vt/_),h.push(1-Z/b),V+=1}}for(let Z=0;Z<b;Z++)for(let at=0;at<_;at++){let vt=d+at+W*Z,Zt=d+at+W*(Z+1),Q=d+(at+1)+W*(Z+1),lt=d+(at+1)+W*Z;l.push(vt,Zt,lt),l.push(Zt,Q,lt),K+=6}a.addGroup(p,K,I),p+=K,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},so=class i extends Oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,d=e,p=2*h+d,f=n*2+r,M=s+1,g=new P,m=new P;for(let x=0;x<=f;x++){let v=0,S=0,A=0,y=0;if(x<=n){let I=x/n,R=I*Math.PI/2;S=-u-t*Math.cos(R),A=t*Math.sin(R),y=-t*Math.cos(R),v=I*h}else if(x<=n+r){let I=(x-n)/r;S=-u+I*e,A=t,y=0,v=h+I*d}else{let I=(x-n-r)/n,R=I*Math.PI/2;S=u+t*Math.sin(R),A=t*Math.cos(R),y=t*Math.sin(R),v=h+d+I*h}let _=Math.max(0,Math.min(1,v/p)),b=0;x===0?b=-.5/s:x===f&&(b=.5/s);for(let I=0;I<=s;I++){let R=I/s,D=R*Math.PI*2,O=Math.sin(D),U=Math.cos(D);m.x=-A*U,m.y=S,m.z=A*O,a.push(m.x,m.y,m.z),g.set(-A*U,y,A*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+b,_)}if(x>0){let I=(x-1)*M;for(let R=0;R<s;R++){let D=I+R,O=I+R+1,U=x*M+R,G=x*M+R+1;o.push(D,O,U),o.push(O,G,U)}}}this.setIndex(o),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(l,3)),this.setAttribute("uv",new ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ro=class i extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new P,u=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){let p=n+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/t+1)/2,u.y=(o[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("normal",new ie(a,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gi=class i extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],p=[],f=0,M=[],g=n/2,m=0;x(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(d,3)),this.setAttribute("uv",new ie(p,2));function x(){let S=new P,A=new P,y=0,_=(e-t)/n;for(let b=0;b<=r;b++){let I=[],R=b/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let U=O/s,G=U*l+a,W=Math.sin(G),$=Math.cos(G);A.x=D*W,A.y=-R*n+g,A.z=D*$,h.push(A.x,A.y,A.z),S.set(W,_,$).normalize(),d.push(S.x,S.y,S.z),p.push(U,1-R),I.push(f++)}M.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=M[I][b],D=M[I+1][b],O=M[I+1][b+1],U=M[I][b+1];(t>0||I!==0)&&(u.push(R,D,U),y+=3),(e>0||I!==r-1)&&(u.push(D,O,U),y+=3)}c.addGroup(m,y,0),m+=y}function v(S){let A=f,y=new Ot,_=new P,b=0,I=S===!0?t:e,R=S===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*R,0),d.push(0,R,0),p.push(.5,.5),f++;let D=f;for(let O=0;O<=s;O++){let G=O/s*l+a,W=Math.cos(G),$=Math.sin(G);_.x=I*$,_.y=g*R,_.z=I*W,h.push(_.x,_.y,_.z),d.push(0,R,0),y.x=W*.5+.5,y.y=$*.5*R+.5,p.push(y.x,y.y),f++}for(let O=0;O<s;O++){let U=A+O,G=D+O;S===!0?u.push(G,G+1,U):u.push(G+1,G,U),b+=3}c.addGroup(m,b,S===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Va=class i extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let v=new P,S=new P,A=new P;for(let y=0;y<e.length;y+=3)p(e[y+0],v),p(e[y+1],S),p(e[y+2],A),l(v,S,A,x)}function l(x,v,S,A){let y=A+1,_=[];for(let b=0;b<=y;b++){_[b]=[];let I=x.clone().lerp(S,b/y),R=v.clone().lerp(S,b/y),D=y-b;for(let O=0;O<=D;O++)O===0&&b===y?_[b][O]=I:_[b][O]=I.clone().lerp(R,O/D)}for(let b=0;b<y;b++)for(let I=0;I<2*(y-b)-1;I++){let R=Math.floor(I/2);I%2===0?(d(_[b][R+1]),d(_[b+1][R]),d(_[b][R])):(d(_[b][R+1]),d(_[b+1][R+1]),d(_[b+1][R]))}}function c(x){let v=new P;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(x),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function u(){let x=new P;for(let v=0;v<r.length;v+=3){x.x=r[v+0],x.y=r[v+1],x.z=r[v+2];let S=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(S,1-A)}f(),h()}function h(){for(let x=0;x<o.length;x+=6){let v=o[x+0],S=o[x+2],A=o[x+4],y=Math.max(v,S,A),_=Math.min(v,S,A);y>.9&&_<.1&&(v<.2&&(o[x+0]+=1),S<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,v){let S=x*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function f(){let x=new P,v=new P,S=new P,A=new P,y=new Ot,_=new Ot,b=new Ot;for(let I=0,R=0;I<r.length;I+=9,R+=6){x.set(r[I+0],r[I+1],r[I+2]),v.set(r[I+3],r[I+4],r[I+5]),S.set(r[I+6],r[I+7],r[I+8]),y.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),A.copy(x).add(v).add(S).divideScalar(3);let D=g(A);M(y,R+0,x,D),M(_,R+2,v,D),M(b,R+4,S,D)}}function M(x,v,S,A){A<0&&x.x===1&&(o[v]=x.x-1),S.x===0&&S.z===0&&(o[v]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ga=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new pe;for(let p=0;p<=t;p++){let f=p/t;s[p]=this.getTangentAt(f,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(oe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,f))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(oe(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],p*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Uu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}var oo=class extends Ga{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Uu(a,l.x,c.x,u.x,h.x),Uu(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}};function Rp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ld(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Dp(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let u=a,h=l;for(let d=e;d<s;d+=e){let p=i[d],f=i[d+1];p<a&&(a=p),f<l&&(l=f),p>u&&(u=p),f>h&&(h=f)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ao(r,o,e,a,l,c,0),o}function Ld(i,t,e,n,s){let r;if(s===Wp(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Fu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Fu(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(co(r),r=r.next),r}function Is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Ze(e.prev,e,e.next)===0)){if(co(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ao(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Bp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pp(i,n,s,r):Cp(i)){t.push(l.i,i.i,c.i),co(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ip(Is(i),t),ao(i,t,e,n,s,r,2)):o===2&&Lp(i,t,e,n,s,r):ao(Is(i),t,e,n,s,r,1);break}}}function Cp(i){let t=i.prev,e=i,n=i.next;if(Ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),f=n.next;for(;f!==t;){if(f.x>=u&&f.x<=d&&f.y>=h&&f.y<=p&&Vr(s,a,r,l,o,c,f.x,f.y)&&Ze(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Pp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ze(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,l,c),f=Math.min(u,h,d),M=Math.max(a,l,c),g=Math.max(u,h,d),m=kc(p,f,t,e,n),x=kc(M,g,t,e,n),v=i.prevZ,S=i.nextZ;for(;v&&v.z>=m&&S&&S.z<=x;){if(v.x>=p&&v.x<=M&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&Vr(a,u,l,h,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0||(v=v.prevZ,S.x>=p&&S.x<=M&&S.y>=f&&S.y<=g&&S!==s&&S!==o&&Vr(a,u,l,h,c,d,S.x,S.y)&&Ze(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=M&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&Vr(a,u,l,h,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;S&&S.z<=x;){if(S.x>=p&&S.x<=M&&S.y>=f&&S.y<=g&&S!==s&&S!==o&&Vr(a,u,l,h,c,d,S.x,S.y)&&Ze(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Ip(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&Nd(n,e,e.next,s)&&lo(n,s)&&lo(s,n)&&(t.push(n.i,e.i,s.i),co(e),co(e.next),e=i=s),e=e.next}while(e!==i);return Is(e)}function Lp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&kp(o,a)){let l=Ud(o,a);o=Is(o,o.next),l=Is(l,l.next),ao(o,t,e,n,s,r,0),ao(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Dp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Ld(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hp(c))}s.sort(Np);for(let r=0;r<s.length;r++)e=Up(s[r],e);return e}function Np(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Up(i,t){let e=Fp(i,t);if(!e)return t;let n=Ud(e,i);return Is(n,n.next),Is(e,e.next)}function Fp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let h=Math.abs(s-e.y)/(n-e.x);lo(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Op(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Op(i,t){return Ze(i.prev,i,t.prev)<0&&Ze(t.next,i,i.next)<0}function Bp(i,t,e,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Hp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Vr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Dd(i,t,e,n,s,r,o,a)}function kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Vp(i,t)&&(lo(i,t)&&lo(t,i)&&Gp(i,t)&&(Ze(i.prev,i,t.prev)||Ze(i,t.prev,t))||_r(i,t)&&Ze(i.prev,i,i.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function Nd(i,t,e,n){let s=ga(Ze(i,t,e)),r=ga(Ze(i,t,n)),o=ga(Ze(e,n,i)),a=ga(Ze(e,n,t));return!!(s!==r&&o!==a||s===0&&ma(i,e,t)||r===0&&ma(i,n,t)||o===0&&ma(e,i,n)||a===0&&ma(e,t,n))}function ma(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ga(i){return i>0?1:i<0?-1:0}function Vp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function lo(i,t){return Ze(i.prev,i,i.next)<0?Ze(i,t,i.next)>=0&&Ze(i,i.prev,t)>=0:Ze(i,t,i.prev)<0||Ze(i,i.next,t)<0}function Gp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ud(i,t){let e=Vc(i.i,i.x,i.y),n=Vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fu(i,t,e,n){let s=Vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function co(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Gc=class{static triangulate(t,e,n=2){return Rp(t,e,n)}},Ki=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Ou(t),Bu(n,t);let o=t.length;e.forEach(Ou);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bu(n,e[l]);let a=Gc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ou(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Pi=class i extends Va{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ho=class i extends Oe{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new P,d=new Ot,p=new P,f=new P,M=new P,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,f.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(f)}for(let x=0;x<=e;x++){let v=n+x*u*s,S=Math.sin(v),A=Math.cos(v);for(let y=0;y<=t.length-1;y++){h.x=t[y].x*S,h.y=t[y].y,h.z=t[y].x*A,o.push(h.x,h.y,h.z),d.x=x/e,d.y=y/(t.length-1),a.push(d.x,d.y);let _=l[3*y+0]*S,b=l[3*y+1],I=l[3*y+0]*A;c.push(_,b,I)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){let S=v+x*t.length,A=S,y=S+t.length,_=S+t.length+1,b=S+1;r.push(A,y,b),r.push(_,b,y)}this.setIndex(r),this.setAttribute("position",new ie(o,3)),this.setAttribute("uv",new ie(a,2)),this.setAttribute("normal",new ie(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ls=class i extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,d=e/l,p=[],f=[],M=[],g=[];for(let m=0;m<u;m++){let x=m*d-o;for(let v=0;v<c;v++){let S=v*h-r;f.push(S,-x,0),M.push(0,0,1),g.push(v/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let v=x+c*m,S=x+c*(m+1),A=x+1+c*(m+1),y=x+1+c*m;p.push(v,S,y),p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var cs=class i extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new P,d=new P,p=[],f=[],M=[],g=[];for(let m=0;m<=n;m++){let x=[],v=m/n,S=o+v*a,A=t*Math.cos(S),y=Math.sqrt(t*t-A*A),_=0;m===0&&o===0?_=.5/e:m===n&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let I=b/e,R=s+I*r;h.x=-y*Math.cos(R),h.y=A,h.z=y*Math.sin(R),f.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),g.push(I+_,1-v),x.push(c++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let v=u[m][x+1],S=u[m][x],A=u[m+1][x],y=u[m+1][x+1];(m!==0||o>0)&&p.push(v,S,y),(m!==n-1||l<Math.PI)&&p.push(S,A,y)}this.setIndex(p),this.setAttribute("position",new ie(f,3)),this.setAttribute("normal",new ie(M,3)),this.setAttribute("uv",new ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var uo=class extends Oe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new P,r=new P;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],d=h.start,p=h.count;for(let f=d,M=Math.min(a.count,d+p);f<M;f+=3)for(let g=0;g<3;g++){let m=a.getX(f+g),x=a.getX(f+(g+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,x),zu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),zu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ie(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function zu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Os(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Os(i[e]);for(let s in n)t[s]=n[s]}return t}function Hu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var Co={clone:Os,merge:In},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wa=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Xa=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qa=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Bc:r=t,a=2*e-n;break;case zc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Bc:o=t,l=2*n-e;break;case zc:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-e)/(s-e),M=f*f,g=M*f,m=-d*g+2*d*M-d*f,x=(1+d)*g+(-1.5-2*d)*M+(-.5+d)*f+1,v=(-1-p)*g+(1.5+p)*M+.5*f,S=p*g-p*M;for(let A=0;A!==a;++A)r[A]=m*o[u+A]+x*o[c+A]+v*o[l+A]+S*o[h+A];return r}},Za=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(s-e),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Ja=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(n-e)/(s-e),M=1-f;for(let g=0;g!==a;++g)r[g]=o[c+g]*M+o[l+g]*f;return r}let d=a*2,p=t-1;for(let f=0;f!==a;++f){let M=o[c+f],g=o[l+f],m=p*d+f*2,x=h[m],v=h[m+1],S=t*d+f*2,A=u[S],y=u[S+1],_=Jp(n,e,x,A,s);r[f]=Fd(_,M,v,y,g)}return r}};function Fd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Fd(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Zp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_a(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ya(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case La:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break;case Fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return La;case this.InterpolantFactoryMethodSmooth:return Sa;case this.InterpolantFactoryMethodBezier:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_a(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_a(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&qf(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*n,d=h-n,p=h+n;for(let f=0;f!==n;++f){let M=e[h+f];if(M!==e[d+f]||M!==e[p+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=La;var us=class extends Jn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Xr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var $a=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};$a.prototype.ValueTypeName="color";var ja=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="number";var Qa=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},fo=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}};fo.prototype.ValueTypeName="quaternion";fo.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Jn{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Xr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var tl=class extends Jn{constructor(t,e,n,s){super(t,e,n,s)}};tl.prototype.ValueTypeName="vector";var Ea={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Gu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Gu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var el=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let p=c[h],f=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new el,xr=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xr.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new WeakMap,nl=class extends xr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ea.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=nr.get(o);h===void 0&&(h=[],nr.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=hr("img");function l(){u(),e&&e(this);let h=nr.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onLoad&&p.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Ea.remove(`image:${t}`);let d=nr.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(h)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ea.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var po=class extends xr{constructor(t){super(t)}load(t,e,n,s){let r=new Un,o=new nl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var xa=new P,va=new We,Ei=new P,mo=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xa,va,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xa,va,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xa,va,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},as=new P,Wu=new Ot,Xu=new Ot,Nn=class extends mo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Wu,Xu),e.subVectors(Xu,Wu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Gr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var il=class extends mo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var fs=class extends Oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},ps=class extends Fa{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ir=-90,sr=1,vr=class extends ii{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new Nn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new Nn(ir,sr,t,e);o.layers=this.layers,this.add(o);let a=new Nn(ir,sr,t,e);a.layers=this.layers,this.add(a);let l=new Nn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new Nn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,d,p),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},sl=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",Kp=new RegExp("["+wh+"]","g"),Th="[^"+wh+"]",$p="[^"+wh.replace("\\.","")+"]",jp=/((?:WC+[\/:])*)/.source.replace("WC",Th),Qp=/(WCOD+)?/.source.replace("WCOD",$p),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),nm=new RegExp("^"+jp+Qp+tm+em+"$"),im=["material","materials","bones","map"],ya=["__proto__","constructor","prototype"],Wc=class{constructor(t,e,n){let s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){let e=nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(ya.includes(n)||ya.includes(e.objectIndex)||ya.includes(s)||ya.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ge.Composite=Wc;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yv=new Float32Array(1);var qu=new pe,Ds=class{constructor(t,e,n=0,s=1/0){this.ray=new Zi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new pr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(Yu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Xc(t[s],this,n,e);return n.sort(Yu),n}};function Yu(i,t){return i.distance-t.distance}function Xc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Xc(r[o],t,e,!0)}}var yr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Lh=class Lh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Lh.prototype.isMatrix2=!0;var qc=Lh;var Zu=new P,Ma=new P,rr=new P,or=new P,Uc=new P,sm=new P,rm=new P,go=class{constructor(t=new P,e=new P){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Zu.subVectors(t,this.start),Ma.subVectors(this.end,this.start);let n=Ma.dot(Ma);if(n===0)return 0;let r=Ma.dot(Zu)/n;return e&&(r=oe(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=sm,n=rm){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,u=t.end;rr.subVectors(c,a),or.subVectors(u,l),Uc.subVectors(a,l);let h=rr.dot(rr),d=or.dot(or),p=or.dot(Uc);if(h<=s&&d<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(h<=s)r=0,o=p/d,o=oe(o,0,1);else{let f=rr.dot(Uc);if(d<=s)o=0,r=oe(-f/h,0,1);else{let M=rr.dot(or),g=h*d-M*M;g!==0?r=oe((M*p-f*d)/g,0,1):r=0,o=(M*r+p)/d,o<0?(o=0,r=oe(-f/h,0,1)):o>1&&(o=1,r=oe((M-f)/h,0,1))}}return e.copy(a).addScaledVector(rr,r),n.copy(l).addScaledVector(or,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var _o=class extends pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ah(i,t,e,n){let s=om(n);switch(e){case fh:return i*t;case ji:return i*t/s.components*s.byteLength;case hl:return i*t/s.components*s.byteLength;case gs:return i*t*2/s.components*s.byteLength;case ul:return i*t*2/s.components*s.byteLength;case ph:return i*t*3/s.components*s.byteLength;case jn:return i*t*4/s.components*s.byteLength;case dl:return i*t*4/s.components*s.byteLength;case Mo:case So:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bo:case Eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(t,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(t,8)/2;case _l:case xl:case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:case wo:case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ul:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ol:case Bl:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case To:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case $n:case ch:return{byteLength:1,components:1};case br:case hh:case vi:return{byteLength:2,components:1};case ll:case cl:return{byteLength:2,components:4};case xi:case al:case On:return{byteLength:4,components:1};case uh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function of(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lm(i){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,d=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,h),l.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,u){let h=c.array,d=c.updateRanges;if(i.bindBuffer(u,l),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let p=0;for(let f=1;f<d.length;f++){let M=d[p],g=d[f];g.start<=M.start+M.count+1?M.count=Math.max(M.count,g.start+g.count-M.start):(++p,d[p]=g)}d.length=p+1;for(let f=0,M=d.length;f<M;f++){let g=d[f];i.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lm=`#define PI 3.141592653589793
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
} // validated`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t0=`#ifdef USE_ANISOTROPY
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
#endif`,e0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r0=`PhysicalMaterial material;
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
#endif`,o0=`uniform sampler2D dfgLUT;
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
}`,a0=`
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
#endif`,l0=`#if defined( RE_IndirectDiffuse )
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,v0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S0=`#if defined( USE_MORPHCOLORS )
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
#endif`,b0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,I0=`#ifdef USE_NORMALMAP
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
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,H0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,k0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y0=`float getShadowMask() {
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
}`,Z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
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
#endif`,ig=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cg=`uniform sampler2D t2D;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform float backgroundBlurriness;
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`#include <common>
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
}`,mg=`#if DEPTH_PACKING == 3200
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
}`,gg=`#define DISTANCE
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
}`,_g=`#define DISTANCE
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`uniform float scale;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Eg=`#define LAMBERT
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
}`,wg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define MATCAP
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
}`,Rg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Pg=`#define PHONG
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
}`,Ig=`#define PHONG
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define STANDARD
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
}`,Ng=`#define TOON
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
}`,Ug=`#define TOON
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
}`,Fg=`uniform float size;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#include <common>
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
}`,zg=`uniform vec3 color;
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
}`,Hg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:um,alphamap_pars_fragment:dm,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:_m,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:ym,bsdfs:Mm,iridescence_fragment:Sm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Im,common:Lm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Nm,displacementmap_vertex:Um,emissivemap_fragment:Fm,emissivemap_pars_fragment:Om,colorspace_fragment:Bm,colorspace_pars_fragment:zm,envmap_fragment:Hm,envmap_common_pars_fragment:km,envmap_pars_fragment:Vm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:t0,envmap_vertex:Wm,fog_vertex:Xm,fog_pars_vertex:qm,fog_fragment:Ym,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Km,lights_lambert_fragment:$m,lights_lambert_pars_fragment:jm,lights_pars_begin:Qm,lights_toon_fragment:e0,lights_toon_pars_fragment:n0,lights_phong_fragment:i0,lights_phong_pars_fragment:s0,lights_physical_fragment:r0,lights_physical_pars_fragment:o0,lights_fragment_begin:a0,lights_fragment_maps:l0,lights_fragment_end:c0,lightprobes_pars_fragment:h0,logdepthbuf_fragment:u0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:_0,map_particle_pars_fragment:x0,metalnessmap_fragment:v0,metalnessmap_pars_fragment:y0,morphinstance_vertex:M0,morphcolor_vertex:S0,morphnormal_vertex:b0,morphtarget_pars_vertex:E0,morphtarget_vertex:w0,normal_fragment_begin:T0,normal_fragment_maps:A0,normal_pars_fragment:R0,normal_pars_vertex:C0,normal_vertex:P0,normalmap_pars_fragment:I0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:N0,iridescence_pars_fragment:U0,opaque_fragment:F0,packing:O0,premultiplied_alpha_fragment:B0,project_vertex:z0,dithering_fragment:H0,dithering_pars_fragment:k0,roughnessmap_fragment:V0,roughnessmap_pars_fragment:G0,shadowmap_pars_fragment:W0,shadowmap_pars_vertex:X0,shadowmap_vertex:q0,shadowmask_pars_fragment:Y0,skinbase_vertex:Z0,skinning_pars_vertex:J0,skinning_vertex:K0,skinnormal_vertex:$0,specularmap_fragment:j0,specularmap_pars_fragment:Q0,tonemapping_fragment:tg,tonemapping_pars_fragment:eg,transmission_fragment:ng,transmission_pars_fragment:ig,uv_pars_fragment:sg,uv_pars_vertex:rg,uv_vertex:og,worldpos_vertex:ag,background_vert:lg,background_frag:cg,backgroundCube_vert:hg,backgroundCube_frag:ug,cube_vert:dg,cube_frag:fg,depth_vert:pg,depth_frag:mg,distance_vert:gg,distance_frag:_g,equirect_vert:xg,equirect_frag:vg,linedashed_vert:yg,linedashed_frag:Mg,meshbasic_vert:Sg,meshbasic_frag:bg,meshlambert_vert:Eg,meshlambert_frag:wg,meshmatcap_vert:Tg,meshmatcap_frag:Ag,meshnormal_vert:Rg,meshnormal_frag:Cg,meshphong_vert:Pg,meshphong_frag:Ig,meshphysical_vert:Lg,meshphysical_frag:Dg,meshtoon_vert:Ng,meshtoon_frag:Ug,points_vert:Fg,points_frag:Og,shadow_vert:Bg,shadow_frag:zg,sprite_vert:Hg,sprite_frag:kg},Lo=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Ns});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=yn),new vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ql=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Pe(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===ms?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yl(i,t,e){return new Lo(i,{minFilter:Kn,generateMipmaps:t,type:vi,colorSpace:As,depthBuffer:e})}function wr(i,t,e){return new ze({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Mn,blending:Ns,depthTest:!1,depthWrite:!1})}function Bd(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zd(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vg=256,Hd=256,Gg=512,Uh=class{constructor(t){this._cubeMapGenerator=new ql(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ao(6/r),16),Vg),a=Math.min(2*o,Hd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Yl(o,!1,!1),n.texture.minFilter=yn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wg());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$i||t.mapping===ms?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ao(s),Hd),Gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Wg(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var It={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Bn={basic:{uniforms:In([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:In([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:In([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:In([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:In([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new se(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:In([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:In([It.points,It.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:In([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:In([It.common,It.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:In([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:In([It.sprite,It.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:In([It.common,It.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:In([It.lights,It.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Bn.physical={uniforms:In([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var Wl={r:0,b:0,g:0},Xg=new pe,af=new he;af.set(-1,0,0,0,1,0,0,0,1);function qg(i,t,e,n,s,r){let o=new se(0),a=s===!0?0:1,l,c,u=null,h=0,d=null,p=new WeakMap,f=null;function M(A){let y=A.isScene===!0?A.background:null;if(y&&y.isTexture){let _=y.mapping;(_===$i||_===ms||_===vo||_===yo)&&A.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(A):y=t.get(y)}return y}function g(A){let y=A.background,_=p.get(A);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(A,_));let b=A.backgroundBlurriness;if(_.texture!==y||_.version!==y.pmremVersion||_.blurriness!==b){let I=y.image;if(!(I&&(y.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new Uh(i)),_.renderTarget=f.fromTexture(y,b,_.renderTarget),_.texture!==y&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),y.addEventListener("dispose",_.onTextureDispose),_.texture=y),_.version=y.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function m(A){let y=!1,_=M(A);_===null?v(o,a):_&&_.isColor&&(v(_,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,y){let _=M(y);_&&_.isCubeTexture?(c===void 0&&(c=new Pe(new Ci(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Os(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=_e.getTransfer(_.colorSpace)!==Fe,(u!==_||h!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pe(new Ls(2,2),new ze({name:"BackgroundMaterial",uniforms:Os(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=_e.getTransfer(_.colorSpace)!==Fe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,d=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function v(A,y){A.getRGB(Wl,Eh(i)),e.buffers.color.setClear(Wl.r,Wl.g,Wl.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,v(o,a)},render:m,addToRenderList:x,dispose:S}}function Yg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(D,O,U,G,W){let $=!1,V=h(D,G,U,O);r!==V&&(r=V,c(r.object)),$=p(D,G,U,W),$&&f(D,G,U,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,S(D,O,U,G),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function h(D,O,U,G){let W=G.wireframe===!0,$=n[O.id];$===void 0&&($={},n[O.id]=$);let V=D.isInstancedMesh===!0?D.id:0,K=$[V];K===void 0&&(K={},$[V]=K);let q=K[U.id];q===void 0&&(q={},K[U.id]=q);let Z=q[W];return Z===void 0&&(Z=d(l()),q[W]=Z),Z}function d(D){let O=[],U=[],G=[];for(let W=0;W<e;W++)O[W]=0,U[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:G,object:D,attributes:{},index:null}}function p(D,O,U,G){let W=r.attributes,$=O.attributes,V=0,K=U.getAttributes();for(let q in K)if(K[q].location>=0){let at=W[q],vt=$[q];if(vt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function f(D,O,U,G){let W={},$=O.attributes,V=0,K=U.getAttributes();for(let q in K)if(K[q].location>=0){let at=$[q];at===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),W[q]=vt,V++}r.attributes=W,r.attributesNum=V,r.index=G}function M(){let D=r.newAttributes;for(let O=0,U=D.length;O<U;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let U=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;U[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),W[D]!==O&&(i.vertexAttribDivisor(D,O),W[D]=O)}function x(){let D=r.newAttributes,O=r.enabledAttributes;for(let U=0,G=O.length;U<G;U++)O[U]!==D[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function v(D,O,U,G,W,$,V){V===!0?i.vertexAttribIPointer(D,O,U,W,$):i.vertexAttribPointer(D,O,U,G,W,$)}function S(D,O,U,G){M();let W=G.attributes,$=U.getAttributes(),V=O.defaultAttributeValues;for(let K in $){let q=$[K];if(q.location>=0){let Z=W[K];if(Z===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Z=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Z=D.instanceColor)),Z!==void 0){let at=Z.normalized,vt=Z.itemSize,Zt=t.get(Z);if(Zt===void 0)continue;let Q=Zt.buffer,lt=Zt.type,ht=Zt.bytesPerElement,At=lt===i.INT||lt===i.UNSIGNED_INT||Z.gpuType===al;if(Z.isInterleavedBufferAttribute){let ut=Z.data,Xt=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,ae=Z.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Vt=0;Vt<q.locationSize;Vt++)m(q.location+Vt,ut.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Vt=0;Vt<q.locationSize;Vt++)g(q.location+Vt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Vt=0;Vt<q.locationSize;Vt++)v(q.location+Vt,vt/q.locationSize,lt,at,Xt*ht,(ae+vt/q.locationSize*Vt)*ht,At)}else{if(Z.isInstancedBufferAttribute){for(let ut=0;ut<q.locationSize;ut++)m(q.location+ut,Z.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ut=0;ut<q.locationSize;ut++)g(q.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ut=0;ut<q.locationSize;ut++)v(q.location+ut,vt/q.locationSize,lt,at,vt*ht,vt/q.locationSize*ut*ht,At)}}else if(V!==void 0){let at=V[K];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(q.location,at);break;case 3:i.vertexAttrib3fv(q.location,at);break;case 4:i.vertexAttrib4fv(q.location,at);break;default:i.vertexAttrib1fv(q.location,at)}}}}x()}function A(){I();for(let D in n){let O=n[D];for(let U in O){let G=O[U];for(let W in G){let $=G[W];for(let V in $)u($[V].object),delete $[V];delete G[W]}}delete n[D]}}function y(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let U in O){let G=O[U];for(let W in G){let $=G[W];for(let V in $)u($[V].object),delete $[V];delete G[W]}}delete n[D.id]}function _(D){for(let O in n){let U=n[O];for(let G in U){let W=U[G];if(W[D.id]===void 0)continue;let $=W[D.id];for(let V in $)u($[V].object),delete $[V];delete W[D.id]}}}function b(D){for(let O in n){let U=n[O],G=D.isInstancedMesh===!0?D.id:0,W=U[G];if(W!==void 0){for(let $ in W){let V=W[$];for(let K in V)u(V[K].object),delete V[K];delete W[$]}delete U[G],Object.keys(U).length===0&&delete n[O]}}}function I(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:g,disableUnusedAttributes:x}}function Zg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==jn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$n&&_!==On&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ee("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:f,maxTextureSize:M,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:S,maxSamples:A,samples:y}}function Kg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,p){let f=h.clippingPlanes,M=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||f===null||f.length===0||r&&!g)r?u(null):c();else{let x=r?0:n,v=x*4,S=m.clippingState||null;l.value=S,S=u(f,d,v,p);for(let A=0;A!==v;++A)S[A]=e[A];m.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,p,f){let M=h!==null?h.length:0,g=null;if(M!==0){if(g=l.value,f!==!0||g===null){let m=p+M*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,S=p;v!==M;++v,S+=4)o.copy(h[v]).applyMatrix4(x,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}var kd=256,$g=3,jg=20,lf=256,cf=16,Qg=3,t_=new P,e_=new se,Zl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ql(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=t_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,f=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(e_));let g=new vr(n,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=f,t.background=M,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kd,Ao(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===ms?this._setSize(t.image.length===0?kd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Yl(t,!1,!1),n=Math.log2(t)-$g;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n_(),this._integrationMaterial=i_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Qg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(lf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function n_(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function i_(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function s_(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jg}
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
	`)}function r_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===vo||p===yo)if(t.has(d)){let f=t.get(d).texture;return a(f,d.mapping)}else{let f=d.image;if(f&&f.height>0){let M=new Lo(f.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,f=p===vo||p===yo,M=p===$i||p===ms;if(f||M){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Zl(i)),g=f?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return f&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Zl(i)),g=f?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",u),g.texture):null}}}return d}function a(d,p){return p===vo?d.mapping=$i:p===yo&&(d.mapping=ms),d}function l(d){let p=0,f=6;for(let M=0;M<f;M++)d[M]!==void 0&&p++;return p===f}function c(d){let p=d.target;p.removeEventListener("dispose",c);let f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function u(d){let p=d.target;p.removeEventListener("dispose",u);let f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function o_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&wi("WebGLRenderer: "+n+" extension not supported."),s}}}function a_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let M=r.get(f);M&&(t.remove(M),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),e.memory.geometries++),M}function u(f){let M=f.attributes;for(let g in M)t.update(M[g],i.ARRAY_BUFFER)}function h(f){let M=f.index,g=f.attributes.position,m=0;if(g===void 0)return;let x=M!==null?M.count:g.count-1,v=g.count>=65535?jr:$r,S=new v(Math.ceil(x/3)*6,1),A=S.array;if(M!==null){let _=M.array;m=M.version;for(let b=0,I=0;b<x;b+=3){let R=_[b+0],D=_[b+1],O=_[b+2];A[I++]=R,A[I++]=D,A[I++]=D,A[I++]=O,A[I++]=O,A[I++]=R}}else{m=g.version;for(let _=0,b=0;_<x;_+=3){let I=_+0,R=_+1,D=_+2;A[b++]=I,A[b++]=R,A[b++]=R,A[b++]=D,A[b++]=D,A[b++]=I}}S.version=m;let y=r.get(f);y&&t.remove(y),r.set(f,S)}function d(f){let M=r.get(f);if(M){let g=f.index;g!==null&&M.version<g.version&&h(f)}else h(f);return r.get(f)}function p(){for(let f in s){let M=s[f].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:p}}function l_(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*o),e.update(d,n,1)}function c(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*o,p),e.update(d,n,p))}function u(h,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let M=0;for(let g=0;g<p;g++)M+=d[g];e.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function c_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h_(i,t,e){let n=new WeakMap,s=new Ce;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let I=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;p===!0&&(v=1),f===!0&&(v=2),M===!0&&(v=3);let S=a.attributes.position.count*v,A=1;S>t.maxTextureSize&&(A=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*A*4*h),_=new Rs(y,S,A,h);_.type=On,_.needsUpdate=!0;let b=v*4;for(let R=0;R<h;R++){let D=g[R],O=m[R],U=x[R],G=S*A*4*R;for(let W=0;W<D.count;W++){let $=W*b;p===!0&&(s.fromBufferAttribute(D,W),y[G+$+0]=s.x,y[G+$+1]=s.y,y[G+$+2]=s.z,y[G+$+3]=0),f===!0&&(s.fromBufferAttribute(O,W),y[G+$+4]=s.x,y[G+$+5]=s.y,y[G+$+6]=s.z,y[G+$+7]=0),M===!0&&(s.fromBufferAttribute(U,W),y[G+$+8]=s.x,y[G+$+9]=s.y,y[G+$+10]=s.z,y[G+$+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:_,size:new Ot(S,A)},n.set(a,d),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let f=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function u_(i,t,e,n,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,d=t.get(c,h);if(r.get(d)!==u&&(t.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return d}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var d_={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function f_(i,t,e,n,s,r){let o=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Oe;u.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new ie([0,2,0,0,2,0],2));let h=new Wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(u,h),p=new il(-1,1,1,-1,0,1),f=null,M=null,g=!1,m,x=null,v=[],S=!1,A=performance.now();this.setSize=function(y,_){o.setSize(y,_),a!==null&&a.setSize(y,_),l!==null&&l.setSize(y,_);for(let b=0;b<v.length;b++){let I=v[b];I.setSize&&I.setSize(y,_)}},this.setEffects=function(y){v=y,S=v.length>0&&v[0].isRenderPass===!0;let _=o.width,b=o.height;v.length>0&&a===null&&(a=new Zn(_,b,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(_,b,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&v.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ji(_,b),r===!0&&(c.format=Li,c.type=Fs)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<v.length;R++){let D=v[R];D.setSize&&D.setSize(_,b),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(y,_){if(g||y.toneMapping===Ii&&v.length===0)return!1;if(x=_,_!==null){let b=_.width,I=_.height;(o.width!==b||o.height!==I)&&this.setSize(b,I)}return S===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Ii,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=m,g=!0;let _=performance.now(),b=(_-A)/1e3;A=_;let I=o,R=a;for(let D=0;D<v.length;D++){let O=v[D];O.enabled!==!1&&(O.render(y,R,I,b),O.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(f!==y.outputColorSpace||M!==y.toneMapping){f=y.outputColorSpace,M=y.toneMapping,h.defines={},_e.getTransfer(f)===Fe&&(h.defines.SRGB_TRANSFER="");let D=d_[M];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,y.setRenderTarget(x),y.render(d,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var hf=new Un,uf=new Ji(1,1),df=new no(1),ff=new Rs,pf=new Ua,mf=new eo,Vd=[],Gd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kl(i,t){let e=Gd[t];e===void 0&&(e=new Int32Array(t),Gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function g_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function __(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function x_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),dn(e,n)}}function v_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Xd.set(n),i.uniformMatrix3fv(this.addr,!1,Xd),dn(e,n)}}function y_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,n))return;Wd.set(n),i.uniformMatrix4fv(this.addr,!1,Wd),dn(e,n)}}function M_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function S_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function b_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function E_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function w_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function T_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function A_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function R_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function $l(i){return i.version===0&&(i.compareFunction=xh,i.needsUpdate=!0),i}function C_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$l(uf):r=hf,e.setTexture2D(t||r,s)}function P_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function I_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$l(df):r=mf,e.setTextureCube(t||r,s)}function L_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function D_(i){switch(i){case 5126:return p_;case 35664:return m_;case 35665:return g_;case 35666:return __;case 35674:return x_;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return M_;case 35667:case 35671:return S_;case 35668:case 35672:return b_;case 35669:case 35673:return E_;case 5125:return w_;case 36294:return T_;case 36295:return A_;case 36296:return R_;case 35678:case 36198:case 36298:case 36306:case 35682:return C_;case 35679:case 36299:case 36307:return P_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return L_}}function N_(i,t){i.uniform1fv(this.addr,t)}function U_(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function F_(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function O_(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function B_(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function z_(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function H_(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k_(i,t){i.uniform1iv(this.addr,t)}function V_(i,t){i.uniform2iv(this.addr,t)}function G_(i,t){i.uniform3iv(this.addr,t)}function W_(i,t){i.uniform4iv(this.addr,t)}function X_(i,t){i.uniform1uiv(this.addr,t)}function q_(i,t){i.uniform2uiv(this.addr,t)}function Y_(i,t){i.uniform3uiv(this.addr,t)}function Z_(i,t){i.uniform4uiv(this.addr,t)}function J_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=$l(uf):o=hf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function K_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pf,r[o])}function $_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=$l(df):o=mf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function j_(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);un(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ff,r[o])}function Q_(i){switch(i){case 5126:return N_;case 35664:return U_;case 35665:return F_;case 35666:return O_;case 35674:return B_;case 35675:return z_;case 35676:return H_;case 5124:case 35670:return k_;case 35667:case 35671:return V_;case 35668:case 35672:return G_;case 35669:case 35673:return W_;case 5125:return X_;case 36294:return q_;case 36295:return Y_;case 36296:return Z_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return K_;case 35680:case 36300:case 36308:case 36293:return $_;case 36289:case 36303:case 36311:case 36292:return j_}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D_(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q_(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Yd(i,t){i.seq.push(t),i.map[t.id]=t}function tx(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),o=Dh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yd(e,c===void 0?new Fh(a,i,t):new Oh(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Bh(a),Yd(e,h)),e=h}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);tx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Zd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var ex=37297,nx=0;function ix(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Jd=new he;function sx(i){_e._getMatrix(Jd,_e.workingColorSpace,i);let t=`mat3( ${Jd.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case qr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Kd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ix(i.getShaderSource(t),a)}else return r}function rx(i,t){let e=sx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ox={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[ih]:"ACESFilmic",[rh]:"AgX",[oh]:"Neutral",[sh]:"Custom"};function ax(i,t){let e=ox[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xl=new P;function lx(){_e.getLuminanceCoefficients(Xl);let i=Xl.x.toFixed(4),t=Xl.y.toFixed(4),e=Xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function hx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ux(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Io(i){return i!==""}function $d(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(dx,fx)}function fx(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(px,mx)}function mx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var gx={[xo]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function _x(i){return gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xx={[ms]:"ENVMAP_MODE_REFRACTION"};function vx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yx={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[gd]:"ENVMAP_BLENDING_MIX",[_d]:"ENVMAP_BLENDING_ADD"};function Mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yx[i.combine]||"ENVMAP_BLENDING_NONE"}function Sx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=_x(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=vx(e),h=Mx(e),d=cx(e),p=hx(r),f=s.createProgram(),M,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Io).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Io).join(`
`),g.length>0&&(g+=`
`)):(M=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),g=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?me.tonemapping_pars_fragment:"",e.toneMapping!==Ii?ax("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,rx("linearToOutputTexel",e.outputColorSpace),lx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Io).join(`
`)),o=zh(o),o=$d(o,e),o=jd(o,e),a=zh(a),a=$d(a,e),a=jd(a,e),o=Qd(o),a=Qd(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+M+o,v=m+g+a,S=Zd(s,s.VERTEX_SHADER,x),A=Zd(s,s.FRAGMENT_SHADER,v);s.attachShader(f,S),s.attachShader(f,A),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function y(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(f)||"",O=s.getShaderInfoLog(S)||"",U=s.getShaderInfoLog(A)||"",G=D.trim(),W=O.trim(),$=U.trim(),V=!0,K=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,S,A);else{let q=Kd(s,S,"vertex"),Z=Kd(s,A,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+q+`
`+Z)}else G!==""?ee("WebGLProgram: Program Info Log:",G):(W===""||$==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:G,vertexShader:{log:W,prefix:M},fragmentShader:{log:$,prefix:g}})}s.deleteShader(S),s.deleteShader(A),_=new Er(s,f),b=ux(s,f)}let _;this.getUniforms=function(){return _===void 0&&y(this),_};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,ex)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nx++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=S,this.fragmentShader=A,this}var bx=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new kh(t),e.set(t,n)),n}},kh=class{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}};function Ex(i){return i===gs||i===wo||i===To}function wx(i,t,e,n,s,r){let o=new pr,a=new Hh,l=new Set,c=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,b,I,R,D,O){let U=R.fog,G=D.geometry,W=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,$=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,V=t.get(_.envMap||W,$),K=d[_.type],q=n.precision;_.precision!==null&&(q=n.getMaxPrecision(_.precision),q!==_.precision&&ee("WebGLProgram.getParameters:",_.precision,"not supported, using",q,"instead."));let Z=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=Z!==void 0?Z.length:0,vt=0;G.morphAttributes.position!==void 0&&(vt=1),G.morphAttributes.normal!==void 0&&(vt=2),G.morphAttributes.color!==void 0&&(vt=3);let Zt,Q,lt,ht;if(K){let Pt=Bn[K];Zt=Pt.vertexShader,Q=Pt.fragmentShader}else{Zt=_.vertexShader,Q=_.fragmentShader;let Pt=a.getVertexShaderStage(_),Nt=a.getFragmentShaderStage(_);a.update(_,Pt,Nt),lt=Pt.id,ht=Nt.id}let At=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),Xt=D.isInstancedMesh===!0,ae=D.isBatchedMesh===!0,Vt=!!_.map,xe=!!_.matcap,we=!!V,qt=we&&V.isPMREMTexture===!0,Le=!!_.aoMap,Qt=!!_.lightMap,ve=!!_.bumpMap&&_.wireframe===!1,Yt=!!_.normalMap,Jt=!!_.displacementMap,re=!!_.emissiveMap,fe=!!_.metalnessMap,Re=!!_.roughnessMap,Te=_.anisotropy>0,F=_.clearcoat>0,Be=_.diffuseRoughness>0,ge=_.dispersion>0,ye=_.retroreflectivity>0,gt=_.iridescence>0,He=_.sheen>0,jt=_.transmission>0,te=Te&&!!_.anisotropyMap,C=F&&!!_.clearcoatMap,E=F&&!!_.clearcoatNormalMap,Y=F&&!!_.clearcoatRoughnessMap,ft=Be&&!!_.diffuseRoughnessMap,rt=gt&&!!_.iridescenceMap,Mt=gt&&!!_.iridescenceThicknessMap,bt=He&&!!_.sheenColorMap,it=He&&!!_.sheenRoughnessMap,st=!!_.specularMap,_t=!!_.specularColorMap,Dt=!!_.specularIntensityMap,N=jt&&!!_.transmissionMap,nt=jt&&!!_.thicknessMap,dt=!!_.gradientMap,xt=!!_.alphaMap,Rt=_.alphaTest>0,Ct=!!_.alphaHash,Kt=!!_.extensions,mt=Ii;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(mt=i.toneMapping);let de=qt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Gt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Zt,fragmentShader:Q,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:ht,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:q,batching:ae,batchingColor:ae&&D._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&D.instanceColor!==null,instancingMorph:Xt&&D.morphTexture!==null,outputColorSpace:At===null?i.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Vt,matcap:xe,envMap:we,envMapMode:we&&V.mapping,envMapPMREM:qt,envMapMaxLod:qt?de.length-1:null,envMapSize:qt?de[0].width:null,aoMap:Le,lightMap:Qt,bumpMap:ve,normalMap:Yt,displacementMap:Jt,emissiveMap:re,normalMapObjectSpace:Yt&&_.normalMapType===yd,normalMapTangentSpace:Yt&&_.normalMapType===mh,packedNormalMap:Yt&&_.normalMapType===mh&&Ex(_.normalMap.format),metalnessMap:fe,roughnessMap:Re,anisotropy:Te,anisotropyMap:te,clearcoat:F,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:Be,diffuseRoughnessMap:ft,dispersion:ge,retroreflection:ye,iridescence:gt,iridescenceMap:rt,iridescenceThicknessMap:Mt,sheen:He,sheenColorMap:bt,sheenRoughnessMap:it,specularMap:st,specularColorMap:_t,specularIntensityMap:Dt,transmission:jt,transmissionMap:N,thicknessMap:nt,gradientMap:dt,opaque:_.transparent===!1&&_.blending===Sr&&_.alphaToCoverage===!1,alphaMap:xt,alphaTest:Rt,alphaHash:Ct,combine:_.combine,mapUv:Vt&&p(_.map.channel),aoMapUv:Le&&p(_.aoMap.channel),lightMapUv:Qt&&p(_.lightMap.channel),bumpMapUv:ve&&p(_.bumpMap.channel),normalMapUv:Yt&&p(_.normalMap.channel),displacementMapUv:Jt&&p(_.displacementMap.channel),emissiveMapUv:re&&p(_.emissiveMap.channel),metalnessMapUv:fe&&p(_.metalnessMap.channel),roughnessMapUv:Re&&p(_.roughnessMap.channel),anisotropyMapUv:te&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(_.sheenRoughnessMap.channel),specularMapUv:st&&p(_.specularMap.channel),specularColorMapUv:_t&&p(_.specularColorMap.channel),specularIntensityMapUv:Dt&&p(_.specularIntensityMap.channel),transmissionMapUv:N&&p(_.transmissionMap.channel),thicknessMapUv:nt&&p(_.thicknessMap.channel),alphaMapUv:xt&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Yt||Te),vertexNormals:!!G.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Vt||xt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||G.attributes.normal===void 0&&Yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ut,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:mt,decodeVideoTexture:Vt&&_.map.isVideoTexture===!0&&_e.getTransfer(_.map.colorSpace)===Fe,decodeVideoTextureEmissive:re&&_.emissiveMap.isVideoTexture===!0&&_e.getTransfer(_.emissiveMap.colorSpace)===Fe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||ae)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function M(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(b,_),m(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let b=d[_.type],I;if(b){let R=Bn[b];I=Co.clone(R.uniforms)}else I=_.uniforms;return I}function v(_,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new Sx(i,b,_,s),c.push(I),u.set(b,I)),I}function S(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function A(_){a.remove(_)}function y(){a.dispose()}return{getParameters:f,getProgramCacheKey:M,getUniforms:x,acquireProgram:v,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:y}}function Tx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ax(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function a(d,p,f,M,g,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:p,material:f,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:g,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=p,x.material=f,x.materialVariant=o(d),x.groupOrder=M,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,p,f,M,g,m,x){x.reversedDepth===!0&&(g=-g);let v=a(d,p,f,M,g,m);f.transmission>0?n.push(v):f.transparent===!0?s.push(v):e.push(v)}function c(d,p,f,M,g,m){let x=a(d,p,f,M,g,m);f.transmission>0?n.unshift(x):f.transparent===!0?s.unshift(x):e.unshift(x)}function u(d,p){e.length>1&&e.sort(d||Ax),n.length>1&&n.sort(p||ef),s.length>1&&s.sort(p||ef)}function h(){for(let d=t,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function Rx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new nf,i.set(n,[o])):s>=r.length?(o=new nf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new se};break;case"SpotLight":e={position:new P,direction:new P,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ix=0;function Lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Dx(i){let t=new Cx,e=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new pe,o=new pe;function a(c){let u=0,h=0,d=0,p=0,f=0,M=0,g=0,m=0,x=0,v=0,S=0,A=0,y=0,_=0,b=0,I=0;c.sort(Lx);for(let D=0,O=c.length;D<O;D++){let U=c[D],G=U.color,W=U.intensity,$=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===gs?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=G.r*W,h+=G.g*W,d+=G.b*W;else if(U.isSunLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,Z=e.get(U);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=Z,n.sunShadowMap[f]=V;let at=q.getViewportCount();for(let vt=0;vt<at;vt++)n.sunShadowMatrix[M+vt]=q.getMatrix(vt),n.sunShadowCascade[M+vt]=q._cascadeData[vt];M+=at,f++}n.sun[p]=K,p++}else if(U.isDirectionalLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,Z=e.get(U);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.directionalShadow[g]=Z,n.directionalShadowMap[g]=V,n.directionalShadowMatrix[g]=U.shadow.matrix,A++}n.directional[g]=K,g++}else if(U.isSpotLight){let K=t.get(U);K.position.setFromMatrixPosition(U.matrixWorld),K.color.copy(G).multiplyScalar(W),K.distance=$,K.coneCos=Math.cos(U.angle),K.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),K.decay=U.decay,n.spot[x]=K;let q=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,q.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[x]=q.matrix,U.castShadow){let Z=e.get(U);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,n.spotShadow[x]=Z,n.spotShadowMap[x]=V,_++}x++}else if(U.isRectAreaLight){let K=t.get(U);K.color.copy(G).multiplyScalar(W),K.halfWidth.set(U.width*.5,0,0),K.halfHeight.set(0,U.height*.5,0),n.rectArea[v]=K,v++}else if(U.isPointLight){let K=t.get(U);if(K.color.copy(U.color).multiplyScalar(U.intensity),K.distance=U.distance,K.decay=U.decay,U.castShadow){let q=U.shadow,Z=e.get(U);Z.shadowIntensity=q.intensity,Z.shadowBias=q.bias,Z.shadowNormalBias=q.normalBias,Z.shadowRadius=q.radius,Z.shadowMapSize=q.mapSize,Z.shadowCameraNear=q.camera.near,Z.shadowCameraFar=q.camera.far,n.pointShadow[m]=Z,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=U.shadow.matrix,y++}n.point[m]=K,m++}else if(U.isHemisphereLight){let K=t.get(U);K.skyColor.copy(U.color).multiplyScalar(W),K.groundColor.copy(U.groundColor).multiplyScalar(W),n.hemi[S]=K,S++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==v||R.hemiLength!==S||R.numSunShadows!==f||R.numDirectionalShadows!==A||R.numPointShadows!==y||R.numSpotShadows!==_||R.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=g,n.spot.length=x,n.rectArea.length=v,n.point.length=m,n.hemi.length=S,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=x,R.rectAreaLength=v,R.hemiLength=S,R.numSunShadows=f,R.numDirectionalShadows=A,R.numPointShadows=y,R.numSpotShadows=_,R.numSpotMaps=b,n.version=Ix++)}function l(c,u){let h=0,d=0,p=0,f=0,M=0,g=0,m=u.matrixWorldInverse;for(let x=0,v=c.length;x<v;x++){let S=c[x];if(S.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),h++}else if(S.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),d++}else if(S.isSpotLight){let A=n.spot[f];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let A=n.rectArea[M];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),M++}else if(S.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function sf(i){let t=new Dx(i),e=[],n=[],s=[];function r(h){u.camera=h,e.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){n.push(h)}function l(){t.setup(e),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Nx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new sf(i),t.set(s,[a])):r>=o.length?(a=new sf(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fx=`uniform sampler2D shadow_pass;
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
}`,Ox=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Bx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],rf=new pe,Po=new P,Nh=new P;function zx(i,t,e){let n=new Ps,s=new Ot,r=new Ot,o=new Ce,a=new Xa,l=new qa,c={},u=e.maxTextureSize,h={[oi]:Mn,[Mn]:oi,[nn]:nn},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Ux,fragmentShader:Fx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Oe;f.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Pe(f,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xo;let m=this.type;this.render=function(y,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===$u&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xo);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ns),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=y.length;G<W;G++){let $=y[G],V=$.shadow;if(V===void 0){ee("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let K=V.getFrameExtents();s.multiply(K),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/K.x),s.x=r.x*K.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/K.y),s.y=r.y*K.y,V.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Mr){if($.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Zn(s.x,s.y,{format:gs,type:vi,minFilter:yn,magFilter:yn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new Ji(s.x,s.y,On),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Ti,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Je,V.map.depthTexture.magFilter=Je}else $.isPointLight?(V.map=new Lo(s.x),V.map.depthTexture=new no(s.x,xi)):(V.map=new Zn(s.x,s.y),V.map.depthTexture=new Ji(s.x,s.y,xi)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Ti,this.type===xo?(V.map.depthTexture.compareFunction=q?_h:gh,V.map.depthTexture.minFilter=yn,V.map.depthTexture.magFilter=yn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Je,V.map.depthTexture.magFilter=Je);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let Z=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,b);let at=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:b.layers;for(let vt=0;vt<Z;vt++){let Zt=V.getCamera(vt);if($.isPointLight){let Q=V.camera,lt=V.matrix,ht=$.distance||Q.far;ht!==Q.far&&(Q.far=ht,Q.updateProjectionMatrix()),Po.setFromMatrixPosition($.matrixWorld),Q.position.copy(Po),Nh.copy(Q.position),Nh.add(Ox[vt]),Q.up.copy(Bx[vt]),Q.lookAt(Nh),Q.updateMatrixWorld(),lt.makeTranslation(-Po.x,-Po.y,-Po.z),rf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),V._frustum.setFromProjectionMatrix(rf,Q.coordinateSystem,Q.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)i.setRenderTarget(V.map,vt),i.clear();else{vt===0&&(i.setRenderTarget(V.map),i.clear());let Q=V.getViewport(vt);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),O.viewport(o)}n=V.getFrustum(vt),S(_,b,Zt,$,at,this.type)}V.isPointLightShadow!==!0&&this.type===Mr&&x(V,b),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,D)};function x(y,_){let b=t.update(M);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new Zn(s.x,s.y,{format:gs,type:vi}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(_,null,b,d,M,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(_,null,b,p,M,null)}function v(y,_,b,I){let R=null,D=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,U=_.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let W=G[U];W===void 0&&(W=R.clone(),G[U]=W,_.addEventListener("dispose",A)),R=W}if(R.visible=_.visible,R.wireframe=_.wireframe,I===Mr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=b}return R}function S(y,_,b,I,R,D){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&D===Mr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let G=t.update(y),W=y.material;if(Array.isArray(W)){let $=G.groups;for(let V=0,K=$.length;V<K;V++){let q=$[V],Z=W[q.materialIndex];if(Z&&Z.visible){let at=v(y,Z,I,D);y.onBeforeShadow(i,y,_,b,G,at,q),i.renderBufferDirect(b,null,G,at,y,q),y.onAfterShadow(i,y,_,b,G,at,q)}}}else if(W.visible){let $=v(y,W,I,D);y.onBeforeShadow(i,y,_,b,G,$,null),i.renderBufferDirect(b,null,G,$,y,null),y.onAfterShadow(i,y,_,b,G,$,null)}}let U=y.children;for(let G=0,W=U.length;G<W;G++)S(U[G],_,b,I,R,D)}function A(y){y.target.removeEventListener("dispose",A);for(let b in c){let I=c[b],R=y.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Hx(i,t){function e(){let N=!1,nt=new Ce,dt=null,xt=new Ce(0,0,0,0);return{setMask:function(Rt){dt!==Rt&&!N&&(i.colorMask(Rt,Rt,Rt,Rt),dt=Rt)},setLocked:function(Rt){N=Rt},setClear:function(Rt,Ct,Kt,mt,de){de===!0&&(Rt*=mt,Ct*=mt,Kt*=mt),nt.set(Rt,Ct,Kt,mt),xt.equals(nt)===!1&&(i.clearColor(Rt,Ct,Kt,mt),xt.copy(nt))},reset:function(){N=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,nt=!1,dt=null,xt=null,Rt=null;return{setReversed:function(Ct){if(nt!==Ct){let Kt=t.get("EXT_clip_control");Ct?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),nt=Ct;let mt=Rt;Rt=null,this.setClear(mt)}},getReversed:function(){return nt},setTest:function(Ct){Ct?ut(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Ct){dt!==Ct&&!N&&(i.depthMask(Ct),dt=Ct)},setFunc:function(Ct){if(nt&&(Ct=Pd[Ct]),xt!==Ct){switch(Ct){case wa:i.depthFunc(i.NEVER);break;case Ta:i.depthFunc(i.ALWAYS);break;case Aa:i.depthFunc(i.LESS);break;case lr:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ca:i.depthFunc(i.GEQUAL);break;case cr:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Ct}},setLocked:function(Ct){N=Ct},setClear:function(Ct){Rt!==Ct&&(Rt=Ct,nt&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){N=!1,dt=null,xt=null,Rt=null,nt=!1}}}function s(){let N=!1,nt=null,dt=null,xt=null,Rt=null,Ct=null,Kt=null,mt=null,de=null;return{setTest:function(Gt){N||(Gt?ut(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Gt){nt!==Gt&&!N&&(i.stencilMask(Gt),nt=Gt)},setFunc:function(Gt,Pt,Nt){(dt!==Gt||xt!==Pt||Rt!==Nt)&&(i.stencilFunc(Gt,Pt,Nt),dt=Gt,xt=Pt,Rt=Nt)},setOp:function(Gt,Pt,Nt){(Ct!==Gt||Kt!==Pt||mt!==Nt)&&(i.stencilOp(Gt,Pt,Nt),Ct=Gt,Kt=Pt,mt=Nt)},setLocked:function(Gt){N=Gt},setClear:function(Gt){de!==Gt&&(i.clearStencil(Gt),de=Gt)},reset:function(){N=!1,nt=null,dt=null,xt=null,Rt=null,Ct=null,Kt=null,mt=null,de=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,u={},h={},d={},p=new WeakMap,f=[],M=null,g=!1,m=null,x=null,v=null,S=null,A=null,y=null,_=null,b=new se(0,0,0),I=0,R=!1,D=null,O=null,U=null,G=null,W=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=K>=1):q.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=K>=2);let Z=null,at={},vt=i.getParameter(i.SCISSOR_BOX),Zt=i.getParameter(i.VIEWPORT),Q=new Ce().fromArray(vt),lt=new Ce().fromArray(Zt);function ht(N,nt,dt,xt){let Rt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(N,Ct),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<dt;Kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(nt+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Ct}let At={};At[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),At[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),At[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(i.DEPTH_TEST),o.setFunc(lr),Yt(!1),Jt(Yc),ut(i.CULL_FACE),Qt(Ns);function ut(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Xt(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function ae(N,nt){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===nt&&d[i.READ_FRAMEBUFFER]===nt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,nt),d[i.DRAW_FRAMEBUFFER]=nt,d[i.READ_FRAMEBUFFER]=nt,!0):d[N]===nt?!1:(i.bindFramebuffer(N,nt),d[N]=nt,!0)}function Vt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function xe(N,nt){let dt=f,xt=!1;if(N){dt=p.get(nt),dt===void 0&&(dt=[],p.set(nt,dt));let Rt=N.textures;if(dt.length!==Rt.length||dt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Kt=Rt.length;Ct<Kt;Ct++)dt[Ct]=i.COLOR_ATTACHMENT0+Ct;dt.length=Rt.length,xt=!0}}else dt[0]!==i.BACK&&(dt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(dt)}function we(N){return M!==N?(i.useProgram(N),M=N,!0):!1}let qt={[Us]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[td]:i.FUNC_REVERSE_SUBTRACT};qt[ed]=i.MIN,qt[nd]=i.MAX;let Le={[id]:i.ZERO,[sd]:i.ONE,[rd]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[ud]:i.SRC_ALPHA_SATURATE,[cd]:i.DST_COLOR,[ad]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[jc]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[ld]:i.ONE_MINUS_DST_ALPHA,[dd]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[pd]:i.CONSTANT_ALPHA,[md]:i.ONE_MINUS_CONSTANT_ALPHA};function Qt(N,nt,dt,xt,Rt,Ct,Kt,mt,de,Gt){if(N===Ns){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(ut(i.BLEND),g=!0),N!==ju){if(N!==m||Gt!==R){if((x!==Us||A!==Us)&&(i.blendEquation(i.FUNC_ADD),x=Us,A=Us),Gt)switch(N){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFunc(i.ONE,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",N);break}else switch(N){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jc:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",N);break}v=null,S=null,y=null,_=null,b.set(0,0,0),I=0,m=N,R=Gt}return}Rt=Rt||nt,Ct=Ct||dt,Kt=Kt||xt,(nt!==x||Rt!==A)&&(i.blendEquationSeparate(qt[nt],qt[Rt]),x=nt,A=Rt),(dt!==v||xt!==S||Ct!==y||Kt!==_)&&(i.blendFuncSeparate(Le[dt],Le[xt],Le[Ct],Le[Kt]),v=dt,S=xt,y=Ct,_=Kt),(mt.equals(b)===!1||de!==I)&&(i.blendColor(mt.r,mt.g,mt.b,de),b.copy(mt),I=de),m=N,R=!1}function ve(N,nt){N.side===nn?Xt(i.CULL_FACE):ut(i.CULL_FACE);let dt=N.side===Mn;nt&&(dt=!dt),Yt(dt),N.blending===Sr&&N.transparent===!1?Qt(Ns):Qt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;a.setTest(xt),xt&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),fe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function Jt(N){N!==Ju?(ut(i.CULL_FACE),N!==O&&(N===Yc?i.cullFace(i.BACK):N===Ku?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),O=N}function re(N){N!==U&&(V&&i.lineWidth(N),U=N)}function fe(N,nt,dt){N?(ut(i.POLYGON_OFFSET_FILL),(G!==nt||W!==dt)&&(G=nt,W=dt,o.getReversed()&&(nt=-nt,dt=-dt),i.polygonOffset(nt,dt))):Xt(i.POLYGON_OFFSET_FILL)}function Re(N){N?ut(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function Te(N){N===void 0&&(N=i.TEXTURE0+$-1),Z!==N&&(i.activeTexture(N),Z=N)}function F(N,nt,dt){dt===void 0&&(Z===null?dt=i.TEXTURE0+$-1:dt=Z);let xt=at[dt];xt===void 0&&(xt={type:void 0,texture:void 0},at[dt]=xt),(xt.type!==N||xt.texture!==nt)&&(Z!==dt&&(i.activeTexture(dt),Z=dt),i.bindTexture(N,nt||At[N]),xt.type=N,xt.texture=nt)}function Be(){let N=at[Z];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ge(){try{i.compressedTexImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ye(){try{i.compressedTexImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function gt(){try{i.texSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function He(){try{i.texSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function te(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function E(){try{i.texStorage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function Y(){try{i.texImage2D(...arguments)}catch(N){ne("WebGLState:",N)}}function ft(){try{i.texImage3D(...arguments)}catch(N){ne("WebGLState:",N)}}function rt(N){return h[N]!==void 0?h[N]:i.getParameter(N)}function Mt(N,nt){h[N]!==nt&&(i.pixelStorei(N,nt),h[N]=nt)}function bt(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function it(N){lt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),lt.copy(N))}function st(N,nt){let dt=c.get(nt);dt===void 0&&(dt=new WeakMap,c.set(nt,dt));let xt=dt.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(nt,N.name),i.uniformBlockBinding(nt,xt,xt),dt.set(N,xt))}function _t(N,nt,dt){let Rt=c.get(nt).get(N);l[Rt]!==dt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,dt),l[Rt]=dt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},Z=null,at={},d={},l={},p=new WeakMap,f=[],M=null,g=!1,m=null,x=null,v=null,S=null,A=null,y=null,_=null,b=new se(0,0,0),I=0,R=!1,D=null,O=null,U=null,G=null,W=null,Q.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:Xt,bindFramebuffer:ae,getBoundFramebuffer:Vt,drawBuffers:xe,useProgram:we,setBlending:Qt,setMaterial:ve,setFlipSided:Yt,setCullFace:Jt,setLineWidth:re,setPolygonOffset:fe,setScissorTest:Re,activeTexture:Te,bindTexture:F,unbindTexture:Be,compressedTexImage2D:ge,compressedTexImage3D:ye,texImage2D:Y,texImage3D:ft,pixelStorei:Mt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:E,texSubImage2D:gt,texSubImage3D:He,compressedTexSubImage2D:jt,compressedTexSubImage3D:te,scissor:bt,viewport:it,reset:Dt}}function kx(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,u=new WeakMap,h=new Set,d,p=new WeakMap,f=new Set,M=new FinalizationRegistry(C=>f.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return g?new OffscreenCanvas(C,E):hr("canvas")}function x(C,E,Y){let ft=1,rt=te(C);if((rt.width>Y||rt.height>Y)&&(ft=Y/Math.max(rt.width,rt.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Mt=Math.floor(ft*rt.width),bt=Math.floor(ft*rt.height);d===void 0&&(d=m(Mt,bt));let it=E?m(Mt,bt):d;return it.width=Mt,it.height=bt,it.getContext("2d").drawImage(C,0,0,Mt,bt),ee("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Mt+"x"+bt+")."),it}else return"data"in C&&ee("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function v(C){return C.type===On&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(C,E,Y,ft,rt,Mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let bt;ft&&(bt=t.get("EXT_texture_norm16"),bt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=E;if(E===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8),Y===i.UNSIGNED_SHORT&&bt&&(it=bt.R16_EXT),Y===i.SHORT&&bt&&(it=bt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8),Y===i.UNSIGNED_SHORT&&bt&&(it=bt.RG16_EXT),Y===i.SHORT&&bt&&(it=bt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&bt&&(it=bt.RGB16_EXT),Y===i.SHORT&&bt&&(it=bt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),E===i.RGBA){let st=Mt?qr:_e.getTransfer(rt);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=st===Fe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&bt&&(it=bt.RGBA16_EXT),Y===i.SHORT&&bt&&(it=bt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(C,E){let Y;return C?E===null||E===xi||E===Fs?Y=i.DEPTH24_STENCIL8:E===On?Y=i.DEPTH32F_STENCIL8:E===br&&(Y=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xi||E===Fs?Y=i.DEPTH_COMPONENT24:E===On?Y=i.DEPTH_COMPONENT32F:E===br&&(Y=i.DEPTH_COMPONENT16),Y}function b(C,E){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Je&&C.minFilter!==yn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function I(C){let E=new WeakRef(C);n.get(C).__ref=E,f.add(E),M.register(C,E,E)}function R(C){let E=n.get(C).__ref;E!==void 0&&(f.delete(E),M.unregister(E))}function D(C){U(C.target)}function O(C){G(C.target)}function U(C){C.removeEventListener("dispose",D),R(C),$(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function G(C){C.removeEventListener("dispose",O),R(C),K(C)}function W(){for(let C of f){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?G(E):U(E))}f.clear(),h.clear()}function $(C){let E=n.get(C);if(E.__webglInit===void 0)return;let Y=C.source,ft=p.get(Y);if(ft){let rt=ft[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&V(C),Object.keys(ft).length===0&&p.delete(Y)}n.remove(C)}function V(C){let E=n.get(C);i.deleteTexture(E.__webglTexture);let Y=C.source,ft=p.get(Y);delete ft[E.__cacheKey],o.memory.textures--}function K(C){let E=n.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=C.depthTexture;if(Y&&Y.renderTarget===C&&U(Y),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let Mt=0;Mt<E.__webglFramebuffer[rt].length;Mt++)i.deleteFramebuffer(E.__webglFramebuffer[rt][Mt]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ft=C.textures;for(let rt=0,Mt=ft.length;rt<Mt;rt++){let bt=n.get(ft[rt]);bt.__webglTexture&&(i.deleteTexture(bt.__webglTexture),o.memory.textures--),n.remove(ft[rt])}n.remove(C)}let q=0;function Z(){q=0}function at(){return q}function vt(C){q=C}function Zt(){let C=q;return C>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,C}function Q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function lt(C,E){let Y=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Y.__version!==C.version){let ft=C.image;if(ft===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{Qt(Y,C,E);return}}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function ht(C,E){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Qt(Y,C,E);return}else C.isExternalTexture&&(Y.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function At(C,E){let Y=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){Qt(Y,C,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function ut(C,E){let Y=n.get(C);if(C.version>0&&Y.__version!==C.version){ve(Y,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let Xt={[ls]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ia]:i.MIRRORED_REPEAT},ae={[Je]:i.NEAREST,[ol]:i.NEAREST_MIPMAP_NEAREST,[lh]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Vt={[Sd]:i.NEVER,[xh]:i.ALWAYS,[bd]:i.LESS,[gh]:i.LEQUAL,[Ed]:i.EQUAL,[_h]:i.GEQUAL,[wd]:i.GREATER,[Td]:i.NOTEQUAL};function xe(C,E){let Y=E.magFilter,ft=E.minFilter;if(E.type===On&&E.format!==Ti&&E.format!==Li&&t.has("OES_texture_float_linear")===!1&&((Y!==Je||ft!==Je&&ft!==ol)&&wi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=Je,ft=ft!==Je&&ft!==yn&&E.mipmaps.length>0?ol:Je),i.texParameteri(C,i.TEXTURE_WRAP_S,Xt[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Xt[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Xt[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ae[Y]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ae[ft]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Vt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Je||E.minFilter!==lh&&E.minFilter!==Kn||E.type===On&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function we(C,E){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",D),I(E));let ft=E.source,rt=p.get(ft);rt===void 0&&(rt={},p.set(ft,rt));let Mt=Q(E);if(Mt!==C.__cacheKey){rt[Mt]===void 0&&(rt[Mt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[Mt].usedTimes++;let bt=rt[C.__cacheKey];bt!==void 0&&(rt[C.__cacheKey].usedTimes--,bt.usedTimes===0&&V(E)),C.__cacheKey=Mt,C.__webglTexture=rt[Mt].texture}return Y}function qt(C,E,Y){return Math.floor(Math.floor(C/Y)/E)}function Le(C,E,Y,ft){let Mt=C.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,ft,E.data);else{Mt.sort((Dt,N)=>Dt.start-N.start);let bt=0;for(let Dt=1;Dt<Mt.length;Dt++){let N=Mt[bt],nt=Mt[Dt],dt=N.start+N.count,xt=qt(nt.start,E.width,4),Rt=qt(N.start,E.width,4);nt.start<=dt+1&&xt===Rt&&qt(nt.start+nt.count-1,E.width,4)===xt?N.count=Math.max(N.count,nt.start+nt.count-N.start):(++bt,Mt[bt]=nt)}Mt.length=bt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let Dt=0,N=Mt.length;Dt<N;Dt++){let nt=Mt[Dt],dt=Math.floor(nt.start/4),xt=Math.ceil(nt.count/4),Rt=dt%E.width,Ct=Math.floor(dt/E.width),Kt=xt,mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(i.TEXTURE_2D,0,Rt,Ct,Kt,mt,Y,ft,E.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Qt(C,E,Y){let ft=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ft=i.TEXTURE_3D);let rt=we(C,E),Mt=E.source;e.bindTexture(ft,C.__webglTexture,i.TEXTURE0+Y);let bt=n.get(Mt);if(Mt.version!==bt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let mt=_e.getPrimaries(_e.workingColorSpace),de=E.colorSpace===Qi?null:_e.getPrimaries(E.colorSpace),Gt=E.colorSpace===Qi||mt===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let st=x(E.image,!1,s.maxTextureSize);st=jt(E,st);let _t=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type),N=y(E.internalFormat,_t,Dt,E.normalized,E.colorSpace,E.isVideoTexture);xe(ft,E);let nt,dt=E.mipmaps,xt=E.isVideoTexture!==!0,Rt=bt.__version===void 0||rt===!0,Ct=Mt.dataReady,Kt=b(E,st);if(E.isDepthTexture)N=_(E.format===Li,E.type),Rt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,_t,Dt,null));else if(E.isDataTexture)if(dt.length>0){xt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Kt,N,dt[0].width,dt[0].height);for(let mt=0,de=dt.length;mt<de;mt++)nt=dt[mt],xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,_t,Dt,nt.data):e.texImage2D(i.TEXTURE_2D,mt,N,nt.width,nt.height,0,_t,Dt,nt.data);E.generateMipmaps=!1}else xt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Kt,N,st.width,st.height),Ct&&Le(E,st,_t,Dt)):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,_t,Dt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){xt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,N,dt[0].width,dt[0].height,st.depth);for(let mt=0,de=dt.length;mt<de;mt++)if(nt=dt[mt],E.format!==jn)if(_t!==null)if(xt){if(Ct)if(E.layerUpdates.size>0){let Gt=Ah(nt.width,nt.height,E.format,E.type);for(let Pt of E.layerUpdates){let Nt=nt.data.subarray(Pt*Gt/nt.data.BYTES_PER_ELEMENT,(Pt+1)*Gt/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Pt,nt.width,nt.height,1,_t,Nt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,st.depth,_t,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,N,nt.width,nt.height,st.depth,0,nt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,nt.width,nt.height,st.depth,_t,Dt,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,N,nt.width,nt.height,st.depth,0,_t,Dt,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{xt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Kt,N,dt[0].width,dt[0].height);for(let mt=0,de=dt.length;mt<de;mt++)nt=dt[mt],E.format!==jn?_t!==null?xt?Ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,_t,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,N,nt.width,nt.height,0,nt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,nt.width,nt.height,_t,Dt,nt.data):e.texImage2D(i.TEXTURE_2D,mt,N,nt.width,nt.height,0,_t,Dt,nt.data)}else if(E.isDataArrayTexture)if(xt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,N,st.width,st.height,st.depth),Ct)if(E.layerUpdates.size>0){let mt=Ah(st.width,st.height,E.format,E.type);for(let de of E.layerUpdates){let Gt=st.data.subarray(de*mt/st.data.BYTES_PER_ELEMENT,(de+1)*mt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,st.width,st.height,1,_t,Dt,Gt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Dt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,_t,Dt,st.data);else if(E.isData3DTexture)xt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Kt,N,st.width,st.height,st.depth),Ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Dt,st.data)):e.texImage3D(i.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,_t,Dt,st.data);else if(E.isFramebufferTexture){if(Rt)if(xt)e.texStorage2D(i.TEXTURE_2D,Kt,N,st.width,st.height);else{let mt=st.width,de=st.height;for(let Gt=0;Gt<Kt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,N,mt,de,0,_t,Dt,null),mt>>=1,de>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let mt=i.canvas;if(mt.getAttribute("content")!=="drawable"&&mt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==mt){mt.appendChild(st),h.add(E),mt.onpaint=Nt=>{let Wt=Nt.changedElements;for(let kn of h)Wt.includes(kn.image)&&(kn.needsUpdate=!0)},mt.requestPaint();return}let de;try{de=mt.getElementImageDefaultSize(st)}catch(Nt){if(Nt.name!=="InvalidStateError")throw Nt;mt.requestPaint();return}let Gt=Math.ceil(de.width),Pt=Math.ceil(de.height);if(Gt===0||Pt===0)return;(Rt||C.__width!==Gt||C.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Gt,C.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:Gt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(xt&&Rt){let mt=te(dt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,N,mt.width,mt.height)}for(let mt=0,de=dt.length;mt<de;mt++)nt=dt[mt],xt?Ct&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,_t,Dt,nt):e.texImage2D(i.TEXTURE_2D,mt,N,_t,Dt,nt);E.generateMipmaps=!1}else if(xt){if(Rt){let mt=te(st);e.texStorage2D(i.TEXTURE_2D,Kt,N,mt.width,mt.height)}Ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Dt,st)}else e.texImage2D(i.TEXTURE_2D,0,N,_t,Dt,st);v(E)&&E.mipmapsAutoUpdate===!0&&S(ft),bt.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ve(C,E,Y){if(E.image.length!==6)return;let ft=we(C,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);let Mt=n.get(rt);if(rt.version!==Mt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Y);let bt=_e.getPrimaries(_e.workingColorSpace),it=E.colorSpace===Qi?null:_e.getPrimaries(E.colorSpace),st=E.colorSpace===Qi||bt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let _t=E.isCompressedTexture||E.image[0].isCompressedTexture,Dt=E.image[0]&&E.image[0].isDataTexture,N=[];for(let Pt=0;Pt<6;Pt++)!_t&&!Dt?N[Pt]=x(E.image[Pt],!0,s.maxCubemapSize):N[Pt]=Dt?E.image[Pt].image:E.image[Pt],N[Pt]=jt(E,N[Pt]);let nt=N[0],dt=r.convert(E.format,E.colorSpace),xt=r.convert(E.type),Rt=y(E.internalFormat,dt,xt,E.normalized,E.colorSpace),Ct=E.isVideoTexture!==!0,Kt=Mt.__version===void 0||ft===!0,mt=rt.dataReady,de=b(E,nt);xe(i.TEXTURE_CUBE_MAP,E);let Gt;if(E.isDepthTexture){if(Rt=_(E.format===Li,E.type),Kt)if(Ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Rt,nt.width,nt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Rt,nt.width,nt.height,0,dt,xt,null)}else if(_t){Ct&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Rt,nt.width,nt.height);for(let Pt=0;Pt<6;Pt++){Gt=N[Pt].mipmaps;for(let Nt=0;Nt<Gt.length;Nt++){let Wt=Gt[Nt];E.format!==jn?dt!==null?Ct?mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt,0,0,Wt.width,Wt.height,dt,Wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt,Rt,Wt.width,Wt.height,0,Wt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt,0,0,Wt.width,Wt.height,dt,xt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt,Rt,Wt.width,Wt.height,0,dt,xt,Wt.data)}}}else{if(Gt=E.mipmaps,Ct&&Kt){Gt.length>0&&de++;let Pt=te(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Rt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Dt){Ct?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,N[Pt].width,N[Pt].height,dt,xt,N[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Rt,N[Pt].width,N[Pt].height,0,dt,xt,N[Pt].data);for(let Nt=0;Nt<Gt.length;Nt++){let kn=Gt[Nt].image[Pt].image;Ct?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt+1,0,0,kn.width,kn.height,dt,xt,kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt+1,Rt,kn.width,kn.height,0,dt,xt,kn.data)}}else{Ct?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,dt,xt,N[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Rt,dt,xt,N[Pt]);for(let Nt=0;Nt<Gt.length;Nt++){let Wt=Gt[Nt];Ct?mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt+1,0,0,dt,xt,Wt.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,Nt+1,Rt,dt,xt,Wt.image[Pt])}}}v(E)&&E.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Mt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Yt(C,E,Y,ft,rt,Mt){let bt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),st=y(Y.internalFormat,bt,it,Y.normalized,Y.colorSpace),_t=n.get(E),Dt=n.get(Y);if(Dt.__renderTarget=E,!_t.__hasExternalTextures){let N=Math.max(1,E.width>>Mt),nt=Math.max(1,E.height>>Mt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Mt,st,N,nt,E.depth,0,bt,it,null):e.texImage2D(rt,Mt,st,N,nt,0,bt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,rt,Dt.__webglTexture,0,ye(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,rt,Dt.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(C,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){let ft=E.depthTexture,rt=ft&&ft.isDepthTexture?ft.type:null,Mt=_(E.stencilBuffer,rt),bt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(E),Mt,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(E),Mt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,C)}else{let ft=E.textures;for(let rt=0;rt<ft.length;rt++){let Mt=ft[rt],bt=r.convert(Mt.format,Mt.colorSpace),it=r.convert(Mt.type),st=y(Mt.internalFormat,bt,it,Mt.normalized,Mt.colorSpace);gt(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye(E),st,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye(E),st,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,st,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(C,E,Y){let ft=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(E.depthTexture);rt.__renderTarget=E;let Mt=ft?E.depthTexture.image[0]:E.depthTexture.image;(!rt.__webglTexture||Mt.width!==E.width||Mt.height!==E.height)&&(Mt.width=E.width,Mt.height=E.height,E.depthTexture.needsUpdate=!0),ft?ut(E.depthTexture,0):lt(E.depthTexture,0);let bt=rt.__webglTexture,it=ye(E),st=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,_t=E.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ti)gt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,st,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,_t,st,bt,0);else if(E.depthTexture.format===Li)gt(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,st,bt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,_t,st,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fe(C){let E=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let ft=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ft){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ft.removeEventListener("dispose",rt)};ft.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=ft}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let ft=0;ft<6;ft++)re(E.__webglFramebuffer[ft],C,ft);else C.texture.mipmaps.length>0?re(E.__webglFramebuffer[0],C,0):re(E.__webglFramebuffer,C,0);else if(Y){E.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ft]),E.__webglDepthbuffer[ft]===void 0)E.__webglDepthbuffer[ft]=i.createRenderbuffer(),Jt(E.__webglDepthbuffer[ft],C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Jt(E.__webglDepthbuffer,C,!1);else{let rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(C,E,Y){let ft=n.get(C);E!==void 0&&Yt(ft.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&fe(C)}function Te(C){let E=C.texture,Y=n.get(C),ft=n.get(E);C.addEventListener("dispose",O),I(C);let rt=C.textures,Mt=C.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=E.version,o.memory.textures++),Mt){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(E.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let st=0;st<E.mipmaps.length;st++)Y.__webglFramebuffer[it][st]=i.createFramebuffer()}else Y.__webglFramebuffer[it]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<E.mipmaps.length;it++)Y.__webglFramebuffer[it]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(bt)for(let it=0,st=rt.length;it<st;it++){let _t=n.get(rt[it]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];Y.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let _t=r.convert(st.format,st.colorSpace),Dt=r.convert(st.type),N=y(st.internalFormat,_t,Dt,st.normalized,st.colorSpace,C.isXRRenderTarget===!0),nt=ye(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,nt,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),xe(i.TEXTURE_CUBE_MAP,E);for(let it=0;it<6;it++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Yt(Y.__webglFramebuffer[it][st],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else Yt(Y.__webglFramebuffer[it],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);v(E)?S(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let it=0,st=rt.length;it<st;it++){let _t=rt[it],Dt=n.get(_t),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Dt.__webglTexture),xe(N,_t),Yt(Y.__webglFramebuffer,C,_t,i.COLOR_ATTACHMENT0+it,N,0),v(_t)&&S(N)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(it=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ft.__webglTexture),xe(it,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)Yt(Y.__webglFramebuffer[st],C,E,i.COLOR_ATTACHMENT0,it,st);else Yt(Y.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,it,0);v(E)?S(it):E.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&fe(C)}function F(C){let E=C.textures;for(let Y=0,ft=E.length;Y<ft;Y++){let rt=E[Y];if(v(rt)&&rt.mipmapsAutoUpdate===!0){let Mt=A(C),bt=n.get(rt).__webglTexture;e.bindTexture(Mt,bt),S(Mt),e.unbindTexture()}}}let Be=[];function ge(C){if(C.samples>0){if(gt(C)===!1){let E=C.textures,Y=C.width,ft=C.height,rt=i.COLOR_BUFFER_BIT,Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(C),it=E.length>1;if(it)for(let _t=0;_t<E.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<E.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Dt=n.get(E[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,Y,ft,0,0,Y,ft,rt,i.NEAREST),l===!0&&(Be.length=0,Be.push(i.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Be.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Be))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let _t=0;_t<E.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Dt=n.get(E[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ye(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function He(C){let E=o.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function jt(C,E){let Y=C.colorSpace,ft=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==As&&Y!==Qi&&(_e.getTransfer(Y)===Fe?(ft!==jn||rt!==$n)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Y)),E}function te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Zt,this.resetTextureUnits=Z,this.getTextureUnits=at,this.setTextureUnits=vt,this.setTexture2D=lt,this.setTexture2DArray=ht,this.setTexture3D=At,this.setTextureCube=ut,this.rebindTextures=Re,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=gt,this.dispose=W}function Vx(i,t){function e(n,s=Qi){let r,o=_e.getTransfer(s);if(n===$n)return i.UNSIGNED_BYTE;if(n===ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===hh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===al)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===vi)return i.HALF_FLOAT;if(n===fh)return i.ALPHA;if(n===ph)return i.RGB;if(n===jn)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===ji)return i.RED;if(n===hl)return i.RED_INTEGER;if(n===gs)return i.RG;if(n===ul)return i.RG_INTEGER;if(n===dl)return i.RGBA_INTEGER;if(n===Mo||n===So||n===bo||n===Eo)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Ml||n===wo||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_l||n===xl)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wo)return r.COMPRESSED_RG11_EAC;if(n===Sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Al)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Il)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ul)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ol||n===Bl||n===zl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ol)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===kl||n===To||n===Vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Hl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wx=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:Gx,fragmentShader:Wx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new Ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,f=null,M=typeof XRWebGLBinding<"u",g=new Vh,m={},x=e.getContextAttributes(),v=null,S=null,A=[],y=[],_=new Ot,b=null,I=null,R=new Nn;R.viewport=new Ce;let D=new Nn;D.viewport=new Ce;let O=[R,D],U=new sl,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let lt=A[Q];return lt===void 0&&(lt=new mr,A[Q]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Q){let lt=A[Q];return lt===void 0&&(lt=new mr,A[Q]=lt),lt.getGripSpace()},this.getHand=function(Q){let lt=A[Q];return lt===void 0&&(lt=new mr,A[Q]=lt),lt.getHandSpace()};function $(Q){let lt=y.indexOf(Q.inputSource);if(lt===-1)return;let ht=A[lt];ht!==void 0&&(ht.update(Q.inputSource,Q.frame,c||o),ht.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",K);for(let Q=0;Q<A.length;Q++){let lt=y[Q];lt!==null&&(y[Q]=null,A[Q].disconnect(lt))}G=null,W=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(v),p=null,d=null,h=null,s=null,S=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,At=null,ut=null;x.depth&&(ut=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=x.stencil?Li:Ti,At=x.stencil?Fs:xi);let Xt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),S=new Zn(d.textureWidth,d.textureHeight,{format:jn,type:$n,depthTexture:new Ji(d.textureWidth,d.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Zn(p.framebufferWidth,p.framebufferHeight,{format:jn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(Q){for(let lt=0;lt<Q.removed.length;lt++){let ht=Q.removed[lt],At=y.indexOf(ht);At>=0&&(y[At]=null,A[At].disconnect(ht))}for(let lt=0;lt<Q.added.length;lt++){let ht=Q.added[lt],At=y.indexOf(ht);if(At===-1){for(let Xt=0;Xt<A.length;Xt++)if(Xt>=y.length){y.push(ht),At=Xt;break}else if(y[Xt]===null){y[Xt]=ht,At=Xt;break}if(At===-1)break}let ut=A[At];ut&&ut.connect(ht)}}function q(Q,lt){lt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(lt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let lt=Q.near,ht=Q.far;g.texture!==null&&(g.depthNear>0&&(lt=g.depthNear),g.depthFar>0&&(ht=g.depthFar)),U.near=D.near=R.near=lt,U.far=D.far=R.far=ht,(G!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,W=U.far),U.layers.mask=Q.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let At=Q.parent,ut=U.cameras;q(U,At);for(let Xt=0;Xt<ut.length;Xt++)q(ut[Xt],At);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),Z(Q,U,At)};function Z(Q,lt,ht){ht===null?Q.matrix.copy(lt.matrixWorld):(Q.matrix.copy(ht.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(lt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(lt.projectionMatrix),Q.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=dr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Q){l=Q,d!==null&&(d.fixedFoveation=Q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(Q){return m[Q]};let at=null;function vt(Q,lt){if(u=lt.getViewerPose(c||o),f=lt,u!==null){let ht=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let At=!1;ht.length!==U.cameras.length&&(U.cameras.length=0,At=!0);for(let Vt=0;Vt<ht.length;Vt++){let xe=ht[Vt],we=null;if(p!==null)we=p.getViewport(xe);else{let Le=h.getViewSubImage(d,xe);we=Le.viewport,Vt===0&&(t.setRenderTargetTextures(S,Le.colorTexture,Le.depthStencilTexture),t.setRenderTarget(S))}let qt=O[Vt];qt===void 0&&(qt=new Nn,qt.layers.enable(Vt),qt.viewport=new Ce,O[Vt]=qt),qt.matrix.fromArray(xe.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(xe.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(we.x,we.y,we.width,we.height),Vt===0&&(U.matrix.copy(qt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),At===!0&&U.cameras.push(qt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=n.getBinding();let Vt=h.getDepthInformation(ht[0]);Vt&&Vt.isValid&&Vt.texture&&g.init(Vt,s.renderState)}if(ut&&ut.includes("camera-access")&&M){t.state.unbindTexture(),h=n.getBinding();for(let Vt=0;Vt<ht.length;Vt++){let xe=ht[Vt].camera;if(xe){let we=m[xe];we||(we=new io,m[xe]=we);let qt=h.getCameraImage(xe);we.sourceTexture=qt}}}}for(let ht=0;ht<A.length;ht++){let At=y[ht],ut=A[ht];At!==null&&ut!==void 0&&ut.update(At,lt,c||o)}at&&at(Q,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),f=null}let Zt=new of;Zt.setAnimationLoop(vt),this.setAnimationLoop=function(Q){at=Q},this.dispose=function(){}}},Xx=new pe,gf=new he;gf.set(-1,0,0,0,1,0,0,0,1);function qx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Eh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,v,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),f(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),M(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Mn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Mn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),v=x.envMap,S=x.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(S)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,m){m.matcap&&(g.matcap.value=m.matcap)}function M(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yx(i,t,e,n){let s={},r={};function o(x,v){let S=v.program;n.uniformBlockBinding(x,S,s[x.id])}function a(x,v){let S=s[x.id];S===void 0&&(f(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",g));let A=v.program;n.updateUBOMapping(x,A);let y=t.render.frame;r[x.id]!==y&&(c(x),r[x.id]=y)}function l(x){let v=i.createBuffer(),S=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),v}function c(x){let v=s[x.id],S=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let y=0,_=S.length;y<_;y++){let b=S[y];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],y,I,A);else u(b,y,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,S,A){if(d(x,v,S,A)===!0){let y=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let I=0;I<_.length;I++){let R=_[I],D=M(R,!0);h(R,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function h(x,v,S){typeof x=="number"||typeof x=="boolean"?v[S]=x:x.isMatrix3?(v[S]=x.elements[0],v[S+1]=x.elements[1],v[S+2]=x.elements[2],v[S+3]=0,v[S+4]=x.elements[3],v[S+5]=x.elements[4],v[S+6]=x.elements[5],v[S+7]=0,v[S+8]=x.elements[6],v[S+9]=x.elements[7],v[S+10]=x.elements[8],v[S+11]=0):ArrayBuffer.isView(x)?v.set(x.subarray(0,v.length-S),S):x.toArray(v,S)}function d(x,v,S,A){let y=x.value,_=v+"_"+S;if(Array.isArray(y)){A[_]===void 0&&(A[_]=[]);let b=A[_],I=!1;for(let R=0;R<y.length;R++)p(y[R],b,R)===!0&&(I=!0);return I}return p(y,A,_)}function p(x,v,S){if(v[S]===void 0)return typeof x=="number"||typeof x=="boolean"?v[S]=x:ArrayBuffer.isView(x)?v[S]=x.slice():v[S]=x.clone(),!0;{let A=v[S];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return v[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function f(x){let v=x.uniforms,S=0,A=16;for(let _=0,b=v.length;_<b;_++){let I=Array.isArray(v[_])?v[_]:[v[_]];for(let R=0,D=I.length;R<D;R++){let O=I[R],U=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(v[_])||Array.isArray(O.value),W=S;for(let V=0,K=U.length;V<K;V++){let q=U[V],Z=M(q,G),at=S%A,vt=at%Z.boundary,Zt=at+vt;S+=vt,Zt!==0&&A-Zt<Z.storage&&(S+=A-Zt),V===0&&(W=S),S+=Z.storage}let $=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new $((S-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let y=S%A;return y>0&&(S+=A-y),x.__size=S,x.__cache={},this}function M(x,v){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),v===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(x){let v=x.target;v.removeEventListener("dispose",g),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Jx(){return Di===null&&(Di=new Cs(Zx,16,16,gs,vi),Di.name="DFG_LUT",Di.minFilter=yn,Di.magFilter=yn,Di.wrapS=ti,Di.wrapT=ti,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Jl=class{constructor(t={}){let{canvas:e=Ad(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:p=$n}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let M=p,g=new Set([dl,ul,hl]),m=new Set([$n,xi,br,Fs,ll,cl]),x=new Uint32Array(4),v=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,y=null,_=[],b=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,U=null,G=null,W=null;this._outputColorSpace=Yn;let $=0,V=0,K=null,q=-1,Z=null,at=new Ce,vt=new Ce,Zt=null,Q=new se(0),lt=0,ht=e.width,At=e.height,ut=1,Xt=null,ae=null,Vt=new Ce(0,0,ht,At),xe=new Ce(0,0,ht,At),we=!1,qt=new Ps,Le=new Oa,Qt=!1,ve=!1,Yt=new pe,Jt=new P,re=new Ce,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Te(){return K===null?ut:1}let F=n;function Be(w,z){return e.getContext(w,z)}let ge,ye,gt,He,jt,te,C,E,Y,ft,rt,Mt,bt,it,st,_t,Dt,N,nt,dt,xt,Rt,Ct;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),F===null){let z="webgl2";if(F=Be(z,w),F===null)throw Be(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(w){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ne("WebGLRenderer: "+w.message),w}function Kt(){ge=new o_(F),ge.init(),xt=new Vx(F,ge),ye=new Jg(F,ge,t,xt),gt=new Hx(F,ge),ye.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),U=F.createFramebuffer(),G=F.createFramebuffer(),W=F.createFramebuffer(),He=new c_(F),jt=new Tx,te=new kx(F,ge,gt,jt,ye,xt,He),C=new r_(R),E=new lm(F),Rt=new Yg(F,E),Y=new a_(F,E,He,Rt),ft=new u_(F,Y,E,Rt,He),N=new h_(F,ye,te),st=new Kg(jt),rt=new wx(R,C,ge,ye,Rt,st),Mt=new qx(R,jt),bt=new Rx,it=new Nx(ge),Dt=new qg(R,C,gt,ft,f,l),_t=new zx(R,ft,ye),Ct=new Yx(F,He,ye,gt),nt=new Zg(F,ge,He),dt=new l_(F,ge,He),He.programs=rt.programs,R.capabilities=ye,R.extensions=ge,R.properties=jt,R.renderLists=bt,R.shadowMap=_t,R.state=gt,R.info=He}M!==$n&&(I=new f_(M,e.width,e.height,a,s,r));let mt=new Gh(R,F);this.xr=mt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=ge.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ge.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(w){w===void 0||w===ut||(ut=w,this.setSize(ht,At,!1))},this.getSize=function(w){return w.set(ht,At)},this.setSize=function(w,z,tt=!0){if(mt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=w,At=z,e.width=Math.floor(w*ut),e.height=Math.floor(z*ut),tt===!0&&(e.style.width=w+"px",e.style.height=z+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(ht*ut,At*ut).floor()},this.setDrawingBufferSize=function(w,z,tt){ht=w,At=z,ut=tt,e.width=Math.floor(w*tt),e.height=Math.floor(z*tt),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(M===$n){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(at)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,z,tt,J){w.isVector4?Vt.set(w.x,w.y,w.z,w.w):Vt.set(w,z,tt,J),gt.viewport(at.copy(Vt).multiplyScalar(Te()).round())},this.getScissor=function(w){return w.copy(xe)},this.setScissor=function(w,z,tt,J){w.isVector4?xe.set(w.x,w.y,w.z,w.w):xe.set(w,z,tt,J),gt.scissor(vt.copy(xe).multiplyScalar(Te()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(w){gt.setScissorTest(we=w)},this.setOpaqueSort=function(w){Xt=w},this.setTransparentSort=function(w){ae=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,tt=!0){let J=0;if(w){let j=!1;if(K!==null){let Tt=K.texture.format;j=g.has(Tt)}if(j){let Tt=K.texture.type,Ht=m.has(Tt),St=Dt.getClearColor(),Ut=Dt.getClearAlpha(),$t=St.r,Bt=St.g,le=St.b;Ht?(x[0]=$t,x[1]=Bt,x[2]=le,x[3]=Ut,F.clearBufferuiv(F.COLOR,0,x)):(v[0]=$t,v[1]=Bt,v[2]=le,v[3]=Ut,F.clearBufferiv(F.COLOR,0,v))}else J|=F.COLOR_BUFFER_BIT}z&&(J|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),I!==null&&I.dispose(),Dt.dispose(),bt.dispose(),it.dispose(),te.dispose(),jt.dispose(),C.dispose(),ft.dispose(),Y.dispose(),Rt.dispose(),Ct.dispose(),rt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",rn),mt.removeEventListener("sessionend",Tn),Vn.stop()};function de(w){w.preventDefault(),Zr("WebGLRenderer: Context Lost."),D=!0}function Gt(){Zr("WebGLRenderer: Context Restored."),D=!1;let w=He.autoReset,z=_t.enabled,tt=_t.autoUpdate,J=_t.needsUpdate,j=_t.type;Kt(),He.autoReset=w,_t.enabled=z,_t.autoUpdate=tt,_t.needsUpdate=J,_t.type=j}function Pt(w){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Nt(w){let z=w.target;z.removeEventListener("dispose",Nt),Wt(z)}function Wt(w){kn(w),jt.remove(w)}function kn(w){let z=jt.get(w).programs;z!==void 0&&(z.forEach(function(tt){rt.releaseProgram(tt)}),(w.isShaderMaterial||w.isNodeMaterial)&&rt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,tt,J,j,Tt){z===null&&(z=fe);let Ht=j.isMesh&&j.matrixWorld.determinantAffine()<0,St=cn(w,z,tt,J,j);gt.setMaterial(J,Ht);let Ut=tt.index,$t=1;if(J.wireframe===!0){if(Ut=Y.getWireframeAttribute(tt),Ut===void 0)return;$t=2}let Bt=tt.drawRange,le=tt.attributes.position,zt=Bt.start*$t,ce=(Bt.start+Bt.count)*$t;Tt!==null&&(zt=Math.max(zt,Tt.start*$t),ce=Math.min(ce,(Tt.start+Tt.count)*$t)),Ut!==null?(zt=Math.max(zt,0),ce=Math.min(ce,Ut.count)):le!=null&&(zt=Math.max(zt,0),ce=Math.min(ce,le.count));let De=ce-zt;if(De<0||De===1/0)return;Rt.setup(j,J,St,tt,Ut);let ue,Ae=nt;if(Ut!==null&&(ue=E.get(Ut),Ae=dt,Ae.setIndex(ue)),j.isMesh)J.wireframe===!0?(gt.setLineWidth(J.wireframeLinewidth*Te()),Ae.setMode(F.LINES)):Ae.setMode(F.TRIANGLES);else if(j.isLine){let on=J.linewidth;on===void 0&&(on=1),gt.setLineWidth(on*Te()),j.isLineSegments?Ae.setMode(F.LINES):j.isLineLoop?Ae.setMode(F.LINE_LOOP):Ae.setMode(F.LINE_STRIP)}else j.isPoints?Ae.setMode(F.POINTS):j.isSprite&&Ae.setMode(F.TRIANGLES);if(j.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ae.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let on=j._multiDrawStarts,kt=j._multiDrawCounts,Me=j._multiDrawCount,be=Ut?E.get(Ut).bytesPerElement:1,Mi=jt.get(J).currentProgram.getUniforms();for(let je=0;je<Me;je++)Mi.setValue(F,"_gl_DrawID",je),Ae.render(on[je]/be,kt[je])}else if(j.isInstancedMesh)Ae.renderInstances(zt,De,j.count);else if(tt.isInstancedBufferGeometry){let on=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,kt=Math.min(tt.instanceCount,on);Ae.renderInstances(zt,De,kt)}else Ae.render(zt,De)};function $e(w,z,tt,J){O!==null&&w.isNodeMaterial&&O.setObject(J,w),Qt===!0&&st.setState(w,tt,!1),w.transparent===!0&&w.side===nn&&w.forceSinglePass===!1?(w.side=Mn,w.needsUpdate=!0,es(w,z,J),w.side=oi,w.needsUpdate=!0,es(w,z,J),w.side=nn):es(w,z,J)}this.compile=function(w,z,tt=null){tt===null&&(tt=w),O!==null&&O.renderStart(w,z,tt),y=it.get(tt),y.init(z),b.push(y),tt.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),w!==tt&&w.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights(),O!==null&&O.updateLights(y.state.lightsArray),ve=this.localClippingEnabled,Qt=st.init(this.clippingPlanes,ve),Qt===!0&&st.setGlobalState(this.clippingPlanes,z),O!==null&&_t.render(y.state.shadowsArray,tt,z);let J=new Set;return w.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let Ht=0;Ht<Tt.length;Ht++){let St=Tt[Ht];$e(St,tt,z,j),J.add(St)}else $e(Tt,tt,z,j),J.add(Tt)}),y=b.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(w,z,tt=null){let J=this.compile(w,z,tt);return new Promise(j=>{function Tt(){if(J.forEach(function(Ht){let Ut=jt.get(Ht).currentProgram;(Ut===void 0||Ut.isReady())&&J.delete(Ht)}),J.size===0){j(w);return}setTimeout(Tt,10)}ge.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ke=null;function sn(w){ke&&ke(w)}function rn(){Vn.stop()}function Tn(){Vn.start()}let Vn=new of;Vn.setAnimationLoop(sn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(w){ke=w,mt.setAnimationLoop(w),w===null?Vn.stop():Vn.start()},mt.addEventListener("sessionstart",rn),mt.addEventListener("sessionend",Tn),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,z);let tt=mt.enabled===!0&&mt.isPresenting===!0,J=I!==null&&(K===null||tt)&&I.begin(R,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(z),z=mt.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,z,K),y=it.get(w,b.length),y.init(z),y.state.textureUnits=te.getTextureUnits(),b.push(y),Yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Le.setFromArrayCamera(z):qt.setFromProjectionMatrix(Yt,ei,z.reversedDepth),ve=this.localClippingEnabled,Qt=st.init(this.clippingPlanes,ve),A=bt.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,mt.enabled===!0&&mt.isPresenting===!0){let Ht=R.xr.getDepthSensingMesh();Ht!==null&&yi(Ht,z,-1/0,R.sortObjects)}yi(w,z,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(y.state.lightsArray),R.sortObjects===!0&&A.sort(Xt,ae),Re=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Re&&Dt.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),Qt===!0&&st.beginShadows();let j=y.state.shadowsArray;if(_t.render(j,w,z),Qt===!0&&st.endShadows(),(J&&I.hasRenderPass())===!1){let Ht=A.opaque,St=A.transmissive;if(y.setupLights(),z.isArrayCamera){let Ut=z.cameras;if(St.length>0)for(let $t=0,Bt=Ut.length;$t<Bt;$t++){let le=Ut[$t];Dr(Ht,St,w,le)}Re&&Dt.render(w);for(let $t=0,Bt=Ut.length;$t<Bt;$t++){let le=Ut[$t];Bi(A,w,le,le.viewport)}}else St.length>0&&Dr(Ht,St,w,z),Re&&Dt.render(w),Bi(A,w,z)}K!==null&&V===0&&(te.updateMultisampleRenderTarget(K),te.updateRenderTargetMipmap(K)),J&&I.end(R),w.isScene===!0&&w.onAfterRender(R,w,z),Rt.resetDefaultState(),q=-1,Z=null,b.pop(),b.length>0?(y=b[b.length-1],te.setTextureUnits(y.state.textureUnits),Qt===!0&&st.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,O!==null&&O.renderEnd()};function yi(w,z,tt,J){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)tt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Ht=z.isArrayCamera?Le:qt;if(!w.frustumCulled||w.intersectsFrustum(Ht)){J&&re.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Yt);let St=ft.update(w),Ut=w.material;Ut.visible&&A.push(w,St,Ut,tt,re.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Ht=z.isArrayCamera?Le:qt;if(!w.frustumCulled||w.intersectsFrustum(Ht)){let St=ft.update(w),Ut=w.material;if(J&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),re.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),re.copy(St.boundingSphere.center)),re.applyMatrix4(w.matrixWorld).applyMatrix4(Yt)),Array.isArray(Ut)){let $t=St.groups;for(let Bt=0,le=$t.length;Bt<le;Bt++){let zt=$t[Bt],ce=Ut[zt.materialIndex];ce&&ce.visible&&A.push(w,St,ce,tt,re.z,zt,z)}}else Ut.visible&&A.push(w,St,Ut,tt,re.z,null,z)}}}let Tt=w.children;for(let Ht=0,St=Tt.length;Ht<St;Ht++)yi(Tt[Ht],z,tt,J)}function Bi(w,z,tt,J){let{opaque:j,transmissive:Tt,transparent:Ht}=w;y.setupLightsView(tt),Qt===!0&&st.setGlobalState(R.clippingPlanes,tt),J&&gt.viewport(at.copy(J)),j.length>0&&zs(j,z,tt),Tt.length>0&&zs(Tt,z,tt),Ht.length>0&&zs(Ht,z,tt),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Dr(w,z,tt,J){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let zt=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new Zn(1,1,{generateMipmaps:!0,type:zt?vi:$n,minFilter:Kn,samples:Math.max(4,ye.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Tt=y.state.transmissionRenderTarget[J.id],Ht=J.viewport||at;Tt.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Ut=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(Tt),R.getClearColor(Q),lt=R.getClearAlpha(),lt<1&&R.setClearColor(16777215,.5),R.clear(),Re&&Dt.render(tt);let Bt=R.toneMapping;R.toneMapping=Ii;let le=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),Qt===!0&&st.setGlobalState(R.clippingPlanes,J),zs(w,tt,J),te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ce=0,De=z.length;ce<De;ce++){let ue=z[ce],{object:Ae,geometry:on,material:kt,group:Me}=ue;if(kt.side===nn&&Ae.layers.test(J.layers)){let be=kt.side;kt.side=Mn,kt.needsUpdate=!0,No(Ae,tt,J,on,kt,Me),kt.side=be,kt.needsUpdate=!0,zt=!0}}zt===!0&&(te.updateMultisampleRenderTarget(Tt),te.updateRenderTargetMipmap(Tt))}R.setRenderTarget(St,Ut,$t),R.setClearColor(Q,lt),le!==void 0&&(J.viewport=le),R.toneMapping=Bt}function zs(w,z,tt){let J=z.isScene===!0?z.overrideMaterial:null;for(let j=0,Tt=w.length;j<Tt;j++){let Ht=w[j],{object:St,geometry:Ut,group:$t}=Ht,Bt=Ht.material;Bt.allowOverride===!0&&J!==null&&(Bt=J),St.layers.test(tt.layers)&&No(St,z,tt,Ut,Bt,$t)}}function No(w,z,tt,J,j,Tt){O!==null&&j.isNodeMaterial&&O.setObject(w,j),w.onBeforeRender(R,z,tt,J,j,Tt),w.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(R,z,tt,J,w,Tt),j.transparent===!0&&j.side===nn&&j.forceSinglePass===!1?(j.side=Mn,j.needsUpdate=!0,R.renderBufferDirect(tt,z,J,j,w,Tt),j.side=oi,j.needsUpdate=!0,R.renderBufferDirect(tt,z,J,j,w,Tt),j.side=nn):R.renderBufferDirect(tt,z,J,j,w,Tt),w.onAfterRender(R,z,tt,J,j,Tt)}function Nr(w){let z=0;for(let tt of w)tt.texture!==null&&z++;return z}function es(w,z,tt){z.isScene!==!0&&(z=fe);let J=jt.get(w),j=y.state.lights,Tt=y.state.shadowsArray,Ht=j.state.version,St=rt.getParameters(w,j.state,Tt,z,tt,y.state.lightProbeGridArray),Ut=rt.getProgramCacheKey(St),$t=J.programs;J.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,J.fog=z.fog;let Bt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;J.envMap=C.get(w.envMap||J.environment,Bt),J.envMapRotation=J.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,$t===void 0&&(w.addEventListener("dispose",Nt),$t=new Map,J.programs=$t,J.programVariants=new Map);let le=$t.get(Ut);if(le!==void 0){if(J.currentProgram===le&&J.lightsStateVersion===Ht)return zi(w,St),le}else St.uniforms=rt.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,tt,St),w.onBeforeCompile(St,R),le=rt.acquireProgram(St,Ut),$t.set(Ut,le),J.uniforms=St.uniforms;let zt=J.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(zt.clippingPlanes=st.uniform),zi(w,St),J.needsLights=Wn(w),J.lightsStateVersion=Ht,J.needsLights&&(zt.ambientLightColor.value=j.state.ambient,zt.sunLights.value=j.state.sun,zt.sunLightShadows.value=j.state.sunShadow,zt.directionalLights.value=j.state.directional,zt.directionalLightShadows.value=j.state.directionalShadow,zt.spotLights.value=j.state.spot,zt.spotLightShadows.value=j.state.spotShadow,zt.rectAreaLights.value=j.state.rectArea,zt.ltc_1.value=j.state.rectAreaLTC1,zt.ltc_2.value=j.state.rectAreaLTC2,zt.pointLights.value=j.state.point,zt.pointLightShadows.value=j.state.pointShadow,zt.hemisphereLights.value=j.state.hemi,zt.sunShadowMatrix.value=j.state.sunShadowMatrix,zt.sunShadowCascade.value=j.state.sunShadowCascade,zt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,zt.spotLightMatrix.value=j.state.spotLightMatrix,zt.spotLightMap.value=j.state.spotLightMap,zt.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=Nr(y.state.lightProbeGridArray),J.currentProgram=le,J.uniformsList=null,le}function Uo(w,z,tt,J,j){let Tt=jt.get(w),Ht=Tt.currentProgram.id+","+J+","+j,St=Tt.programVariants.get(Ht);return St===void 0?(St=es(w,z,tt),Tt.programVariants.set(Ht,St)):(Tt.currentProgram=St,Tt.uniformsList=null,Tt.outputColorSpace=J,Tt.toneMapping=j),St}function Fo(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=Er.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function zi(w,z){let tt=jt.get(w);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function cn(w,z,tt,J,j){z.isScene!==!0&&(z=fe),te.resetTextureUnits();let Tt=z.fog,Ht=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?z.environment:null,St=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:_e.workingColorSpace,Ut=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,$t=C.get(J.envMap||Ht,Ut),Bt=J.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,le=!!tt.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!tt.morphAttributes.position,ce=!!tt.morphAttributes.normal,De=!!tt.morphAttributes.color,ue=Ii;J.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ue=R.toneMapping);let Ae=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,on=Ae!==void 0?Ae.length:0,kt=jt.get(J),Me=y.state.lights;if(Qt===!0&&(ve===!0||w!==Z)){let Ne=w===Z&&J.id===q;st.setState(J,w,Ne)}let be=!1,Mi=!1;J.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Me.state.version||j.isBatchedMesh&&kt.batching===!1||!j.isBatchedMesh&&kt.batching===!0||j.isBatchedMesh&&kt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&kt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&kt.instancing===!1||!j.isInstancedMesh&&kt.instancing===!0||j.isSkinnedMesh&&kt.skinning===!1||!j.isSkinnedMesh&&kt.skinning===!0||j.isInstancedMesh&&kt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&kt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&kt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&kt.instancingMorph===!1&&j.morphTexture!==null||kt.envMap!==$t||J.fog===!0&&kt.fog!==Tt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==st.numPlanes||kt.numIntersection!==st.numIntersection)||kt.vertexAlphas!==Bt||kt.vertexTangents!==le||kt.morphTargets!==zt||kt.morphNormals!==ce||kt.morphColors!==De||kt.morphTargetsCount!==on||kt.numLightProbeGrids!==Nr(y.state.lightProbeGridArray)?be=!0:(kt.outputColorSpace!==St||kt.toneMapping!==ue)&&(Mi=!0):(be=!0,kt.__version=J.version);let je=kt.currentProgram;(be===!0||Mi===!0)&&(je=Mi===!0?Uo(J,z,j,St,ue):es(J,z,j),O&&J.isNodeMaterial&&O.onUpdateProgram(J,je,kt));let Hs=!1,Si=!1,Hi=!1,Se=je.getUniforms(),Ke=kt.uniforms;if(gt.useProgram(je.program)&&(Hs=!0,Si=!0,Hi=!0),J.id!==q&&(q=J.id,Si=!0),Hs||Z!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Se.setValue(F,"projectionMatrix",w.projectionMatrix),Se.setValue(F,"viewMatrix",w.matrixWorldInverse);let Qe=Se.map.cameraPosition;Qe!==void 0&&Qe.setValue(F,Jt.setFromMatrixPosition(w.matrixWorld)),ye.logarithmicDepthBuffer&&Se.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),Z!==w&&(Z=w,Si=!0,Hi=!0)}if(kt.needsLights&&(Me.state.sunShadowMap.length>0&&Se.setValue(F,"sunShadowMap",Me.state.sunShadowMap,te),Me.state.directionalShadowMap.length>0&&Se.setValue(F,"directionalShadowMap",Me.state.directionalShadowMap,te),Me.state.spotShadowMap.length>0&&Se.setValue(F,"spotShadowMap",Me.state.spotShadowMap,te),Me.state.pointShadowMap.length>0&&Se.setValue(F,"pointShadowMap",Me.state.pointShadowMap,te)),j.isSkinnedMesh){Se.setOptional(F,j,"bindMatrix"),Se.setOptional(F,j,"bindMatrixInverse");let Ne=j.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Se.setValue(F,"boneTexture",Ne.boneTexture,te))}j.isBatchedMesh&&(Se.setOptional(F,j,"batchingTexture"),Se.setValue(F,"batchingTexture",j._matricesTexture,te),Se.setOptional(F,j,"batchingIdTexture"),Se.setValue(F,"batchingIdTexture",j._indirectTexture,te),Se.setOptional(F,j,"batchingColorTexture"),j._colorsTexture!==null&&Se.setValue(F,"batchingColorTexture",j._colorsTexture,te));let An=tt.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&N.update(j,tt,je),(Si||kt.receiveShadow!==j.receiveShadow)&&(kt.receiveShadow=j.receiveShadow,Se.setValue(F,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&z.environment!==null&&(Ke.envMapIntensity.value=z.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Jx()),Si){if(Se.setValue(F,"toneMappingExposure",R.toneMappingExposure),kt.needsLights&&ns(Ke,Hi),Tt&&J.fog===!0&&Mt.refreshFogUniforms(Ke,Tt),Mt.refreshMaterialUniforms(Ke,J,ut,At,y.state.transmissionRenderTarget[w.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Ne=S,Qe=0;for(let pn of y.state.lightProbeGridArray)pn.texture!==null&&(Ne.textures[Qe]=pn.texture,Ne.min[Qe]=pn.boundingBox.min,Ne.max[Qe]=pn.boundingBox.max,Ne.resolution[Qe]=pn.resolution,Ne.intensity[Qe]=pn.intensity,Qe++);for(let pn in Ne)Ne[pn].length=Qe;Ke.probesSH.value=Ne.textures,Ke.probesMin.value=Ne.min,Ke.probesMax.value=Ne.max,Ke.probesResolution.value=Ne.resolution,Ke.probesIntensity.value=Ne.intensity}Er.upload(F,Fo(kt),Ke,te)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Er.upload(F,Fo(kt),Ke,te),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(F,"center",j.center),Se.setValue(F,"modelViewMatrix",j.modelViewMatrix),Se.setValue(F,"normalMatrix",j.normalMatrix),Se.setValue(F,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let Ne=J.uniformsGroups;for(let Qe=0,pn=Ne.length;Qe<pn;Qe++){let li=Ne[Qe];Ct.update(li,je),Ct.bind(li,je)}}return je}function ns(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Wn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,z,tt){let J=jt.get(w);J.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),jt.get(w.texture).__webglTexture=z,jt.get(w.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:tt,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let tt=jt.get(w);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,tt=0){K=w,$=z,V=tt;let J=null,j=!1,Tt=!1;if(w){let St=jt.get(w);if(St.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,St.__webglFramebuffer),at.copy(w.viewport),vt.copy(w.scissor),Zt=w.scissorTest,gt.viewport(at),gt.scissor(vt),gt.setScissorTest(Zt),q=-1;return}else if(St.__webglFramebuffer===void 0)te.setupRenderTarget(w);else if(St.__hasExternalTextures)te.rebindTextures(w,jt.get(w.texture).__webglTexture,jt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Bt=w.depthTexture;if(St.__boundDepthTexture!==Bt){if(Bt!==null&&jt.has(Bt)&&(w.width!==Bt.image.width||w.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(w)}}let Ut=w.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(Tt=!0);let $t=jt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($t[z])?J=$t[z][tt]:J=$t[z],j=!0):w.samples>0&&te.useMultisampledRTT(w)===!1?J=jt.get(w).__webglMultisampledFramebuffer:Array.isArray($t)?J=$t[tt]:J=$t,at.copy(w.viewport),vt.copy(w.scissor),Zt=w.scissorTest}else at.copy(Vt).multiplyScalar(ut).round(),vt.copy(xe).multiplyScalar(ut).round(),Zt=we;if(tt!==0&&(J=U),gt.bindFramebuffer(F.FRAMEBUFFER,J)&&gt.drawBuffers(w,J),gt.viewport(at),gt.scissor(vt),gt.setScissorTest(Zt),j){let St=jt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,St.__webglTexture,tt)}else if(Tt){let St=z;for(let Ut=0;Ut<w.textures.length;Ut++){let $t=jt.get(w.textures[Ut]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ut,$t.__webglTexture,tt,St)}}else if(w!==null&&tt!==0){let St=jt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,St.__webglTexture,tt)}q=-1};function Oo(w){let z=jt.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=ye.textureFormatReadable(w.format),z.__typeReadable=ye.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,tt,J,j,Tt,Ht,St=0){if(!(w&&w.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut){let $t=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);try{let Bt=w.textures[St],le=Bt.format,zt=Bt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+St);let ce=Oo(Bt);if(ce.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ce.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-J&&tt>=0&&tt<=w.height-j&&F.readPixels(z,tt,J,j,xt.convert(le),xt.convert(zt),Tt)}finally{gt.bindFramebuffer(F.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(w,z,tt,J,j,Tt,Ht,St=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=jt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ht!==void 0&&(Ut=Ut[Ht]),Array.isArray(Ut)&&(Ut=Ut[0]),Ut)if(z>=0&&z<=w.width-J&&tt>=0&&tt<=w.height-j){let $t=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ut);let Bt=w.textures[St],le=Bt.format,zt=Bt.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+St);let ce=Oo(Bt);if(ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let De=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.bufferData(F.PIXEL_PACK_BUFFER,Tt.byteLength,F.STREAM_READ),F.readPixels(z,tt,J,j,xt.convert(le),xt.convert(zt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(F.READ_FRAMEBUFFER,$t);let ue=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cd(F,ue,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,De),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Tt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(De),F.deleteSync(ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,tt=0){let J=Math.pow(2,-tt),j=Math.floor(w.image.width*J),Tt=Math.floor(w.image.height*J),Ht=z!==null?z.x:0,St=z!==null?z.y:0;te.setTexture2D(w,0),gt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,Ht,St,j,Tt),gt.unbindTexture()},this.copyTextureToTexture=function(w,z,tt=null,J=null,j=0,Tt=0){let Ht,St,Ut,$t,Bt,le,zt,ce,De,ue=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(tt!==null)Ht=tt.max.x-tt.min.x,St=tt.max.y-tt.min.y,Ut=tt.isBox3?tt.max.z-tt.min.z:1,$t=tt.min.x,Bt=tt.min.y,le=tt.isBox3?tt.min.z:0;else{let Se=Math.pow(2,-j);Ht=Math.floor(w.width*Se),St=Math.floor(w.height*Se),w.isDataArrayTexture?Ut=ue.depth:w.isData3DTexture?Ut=Math.floor(ue.depth*Se):Ut=1,$t=0,Bt=0,le=0}J!==null?(zt=J.x,ce=J.y,De=J.z):(zt=0,ce=0,De=0);let Ae=xt.convert(z.format),on=xt.convert(z.type),kt;z.isData3DTexture?(te.setTexture3D(z,0),kt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(te.setTexture2DArray(z,0),kt=F.TEXTURE_2D_ARRAY):(te.setTexture2D(z,0),kt=F.TEXTURE_2D),gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Me=gt.getParameter(F.UNPACK_ROW_LENGTH),be=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),Mi=gt.getParameter(F.UNPACK_SKIP_PIXELS),je=gt.getParameter(F.UNPACK_SKIP_ROWS),Hs=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,ue.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ue.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,$t),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,le);let Si=w.isDataArrayTexture||w.isData3DTexture,Hi=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Se=jt.get(w),Ke=jt.get(z),An=jt.get(Se.__renderTarget),Ne=jt.get(Ke.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,An.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Qe=0;Qe<Ut;Qe++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(w).__webglTexture,j,le+Qe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(z).__webglTexture,Tt,De+Qe)),F.blitFramebuffer($t,Bt,$t+Ht,Bt+St,zt,ce,zt+Ht,ce+St,F.DEPTH_BUFFER_BIT,F.NEAREST);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(j!==0||w.isRenderTargetTexture||jt.has(w)){let Se=jt.get(w),Ke=jt.get(z);gt.bindFramebuffer(F.READ_FRAMEBUFFER,G),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let An=0;An<Ut;An++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Se.__webglTexture,j,le+An):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Se.__webglTexture,j),Hi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ke.__webglTexture,Tt,De+An):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ke.__webglTexture,Tt),j!==0?F.blitFramebuffer($t,Bt,$t+Ht,Bt+St,zt,ce,zt+Ht,ce+St,F.COLOR_BUFFER_BIT,F.NEAREST):Hi?F.copyTexSubImage3D(kt,Tt,zt,ce,De+An,$t,Bt,Ht,St):F.copyTexSubImage2D(kt,Tt,zt,ce,$t,Bt,Ht,St);gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Hi?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(kt,Tt,zt,ce,De,Ht,St,Ut,Ae,on,ue.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,Tt,zt,ce,De,ue.width,ue.height,Ut,Ae,ue.data):F.texSubImage3D(kt,Tt,zt,ce,De,Ht,St,Ut,Ae,on,ue):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Tt,zt,ce,Ht,St,Ae,on,ue.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Tt,zt,ce,ue.width,ue.height,Ae,ue.data):F.texSubImage2D(F.TEXTURE_2D,Tt,zt,ce,Ht,St,Ae,on,ue);gt.pixelStorei(F.UNPACK_ROW_LENGTH,Me),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Mi),gt.pixelStorei(F.UNPACK_SKIP_ROWS,je),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,Hs),Tt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(kt),gt.unbindTexture()},this.initRenderTarget=function(w){jt.get(w).__webglFramebuffer===void 0&&te.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?te.setTextureCube(w,0):w.isData3DTexture?te.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?te.setTexture2DArray(w,0):te.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){$=0,V=0,K=null,gt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var _f={type:"change"},Xh={type:"start"},vf={type:"end"},Ql=new Zi,xf=new Dn,Kx=Math.cos(70*Ro.DEG2RAD),fn=new P,Gn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wh=1e-6,tc=class extends _o{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ri.ROTATE,MIDDLE:ri.DOLLY,RIGHT:ri.PAN},this.touches={ONE:_i.ROTATE,TWO:_i.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new We,this._lastTargetPosition=new P,this._quat=new We().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new P,this._rotateStart=new Ot,this._rotateEnd=new Ot,this._rotateDelta=new Ot,this._panStart=new Ot,this._panEnd=new Ot,this._panDelta=new Ot,this._dollyStart=new Ot,this._dollyEnd=new Ot,this._dollyDelta=new Ot,this._dollyDirection=new P,this._mouse=new Ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=jx.bind(this),this._onPointerDown=$x.bind(this),this._onPointerUp=Qx.bind(this),this._onContextMenu=ov.bind(this),this._onMouseWheel=nv.bind(this),this._onKeyDown=iv.bind(this),this._onTouchStart=sv.bind(this),this._onTouchMove=rv.bind(this),this._onMouseDown=tv.bind(this),this._onMouseMove=ev.bind(this),this._interceptControlDown=av.bind(this),this._interceptControlUp=lv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(_f),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;fn.copy(e).sub(this.target),fn.applyQuaternion(this._quat),this._spherical.setFromVector3(fn),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Gn:n>Math.PI&&(n-=Gn),s<-Math.PI?s+=Gn:s>Math.PI&&(s-=Gn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(fn.setFromSpherical(this._spherical),fn.applyQuaternion(this._quatInverse),e.copy(this.target).add(fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=fn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new P(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<Kx?this.object.lookAt(this.target):(xf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(xf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Wh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wh||this._lastTargetPosition.distanceToSquared(this.target)>Wh?(this.dispatchEvent(_f),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Gn/60*this.autoRotateSpeed*t:Gn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){fn.setFromMatrixColumn(e,0),fn.multiplyScalar(-t),this._panOffset.add(fn)}_panUp(t,e){this.screenSpacePanning===!0?fn.setFromMatrixColumn(e,1):(fn.setFromMatrixColumn(e,0),fn.crossVectors(this.object.up,fn)),fn.multiplyScalar(t),this._panOffset.add(fn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;fn.copy(s).sub(this.target);let r=fn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Gn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Gn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Gn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ot,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function $x(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function jx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Qx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vf),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function tv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ri.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ie.DOLLY;break;case ri.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}break;case ri.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Xh)}function ev(i){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function nv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(i.preventDefault(),this.dispatchEvent(Xh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(vf))}function iv(i){this.enabled!==!1&&this._handleKeyDown(i)}function sv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _i.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(i),this.state=Ie.TOUCH_ROTATE;break;case _i.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(i),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case _i.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ie.TOUCH_DOLLY_PAN;break;case _i.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(Xh)}function rv(i){switch(this._trackPointer(i),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ie.NONE}}function ov(i){this.enabled!==!1&&i.preventDefault()}function av(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qh=new Dn,ec=new Ds,Ar=new Ot,Yh=new P,nc=class extends tc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:ri.PAN,MIDDLE:ri.DOLLY,RIGHT:ri.ROTATE},this.touches={ONE:_i.PAN,TWO:_i.DOLLY_ROTATE},this._panWorldStart=new P}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;qh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let n=this.domElement.getBoundingClientRect();Ar.x=(t.clientX-n.left)/n.width*2-1,Ar.y=-((t.clientY-n.top)/n.height)*2+1,ec.setFromCamera(Ar,this.object),ec.ray.intersectPlane(qh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let n=this.domElement.getBoundingClientRect();Ar.x=(t.clientX-n.left)/n.width*2-1,Ar.y=-((t.clientY-n.top)/n.height)*2+1,ec.setFromCamera(Ar,this.object),ec.ray.intersectPlane(qh,Yh)&&(Yh.sub(this._panWorldStart),this._panOffset.copy(Yh).negate(),this.update())}};var yf=new Fn,ic=new P,Rr=class extends fs{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ie(t,3)),this.setAttribute("uv",new ie(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new ps(e,6,1);this.setAttribute("instanceStart",new mi(s,3,0)),this.setAttribute("instanceEnd",new mi(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new ps(e,6,1);this.setAttribute("instanceColorStart",new mi(s,3,0)),this.setAttribute("instanceColorEnd",new mi(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new uo(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),yf.setFromBufferAttribute(e),this.boundingBox.union(yf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ic.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ic)),ic.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ic));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};It.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Ot},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Bn.line={uniforms:Co.merge([It.common,It.fog,It.line]),vertexShader:`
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
		`};var xs=class extends ze{constructor(t){super({type:"LineMaterial",uniforms:Co.clone(Bn.line.uniforms),vertexShader:Bn.line.vertexShader,fragmentShader:Bn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Zh=new Ce,Mf=new P,Sf=new P,Sn=new Ce,bn=new Ce,Ni=new Ce,Jh=new P,Kh=new pe,En=new go,bf=new P,sc=new Fn,rc=new Pn,Ui=new Ce,Fi,Bs;function Ef(i,t,e){return Ui.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Ui.multiplyScalar(1/Ui.w),Ui.x=Bs/e.width,Ui.y=Bs/e.height,Ui.applyMatrix4(i.projectionMatrixInverse),Ui.multiplyScalar(1/Ui.w),Math.abs(Math.max(Ui.x,Ui.y))}function cv(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,o=Math.min(n.instanceCount,s.count);for(let a=0,l=o;a<l;a++){En.start.fromBufferAttribute(s,a),En.end.fromBufferAttribute(r,a),En.applyMatrix4(e);let c=new P,u=new P;Fi.distanceSqToSegment(En.start,En.end,u,c),u.distanceTo(c)<Bs*.5&&t.push({point:u,pointOnLine:c,distance:Fi.origin.distanceTo(u),object:i,face:null,faceIndex:a,uv:null,uv1:null})}}function hv(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,o=i.matrixWorld,a=i.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),h=-t.near;Fi.at(1,Ni),Ni.w=1,Ni.applyMatrix4(t.matrixWorldInverse),Ni.applyMatrix4(n),Ni.multiplyScalar(1/Ni.w),Ni.x*=r.x/2,Ni.y*=r.y/2,Ni.z=0,Jh.copy(Ni),Kh.multiplyMatrices(t.matrixWorldInverse,o);for(let d=0,p=u;d<p;d++){if(Sn.fromBufferAttribute(l,d),bn.fromBufferAttribute(c,d),Sn.w=1,bn.w=1,Sn.applyMatrix4(Kh),bn.applyMatrix4(Kh),Sn.z>h&&bn.z>h)continue;if(Sn.z>h){let v=Sn.z-bn.z,S=(Sn.z-h)/v;Sn.lerp(bn,S)}else if(bn.z>h){let v=bn.z-Sn.z,S=(bn.z-h)/v;bn.lerp(Sn,S)}Sn.applyMatrix4(n),bn.applyMatrix4(n),Sn.multiplyScalar(1/Sn.w),bn.multiplyScalar(1/bn.w),Sn.x*=r.x/2,Sn.y*=r.y/2,bn.x*=r.x/2,bn.y*=r.y/2,En.start.copy(Sn),En.start.z=0,En.end.copy(bn),En.end.z=0;let M=En.closestPointToPointParameter(Jh,!0);En.at(M,bf);let g=Ro.lerp(Sn.z,bn.z,M),m=g>=-1&&g<=1,x=Jh.distanceTo(bf)<Bs*.5;if(m&&x){En.start.fromBufferAttribute(l,d),En.end.fromBufferAttribute(c,d),En.start.applyMatrix4(o),En.end.applyMatrix4(o);let v=new P,S=new P;Fi.distanceSqToSegment(En.start,En.end,S,v),e.push({point:S,pointOnLine:v,distance:Fi.origin.distanceTo(S),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var oc=class extends Pe{constructor(t=new Rr,e=new xs({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Mf.fromBufferAttribute(e,o),Sf.fromBufferAttribute(n,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Mf.distanceTo(Sf);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let o=new ps(s,2,1);t.setAttribute("instanceDistanceStart",new mi(o,1,0)),t.setAttribute("instanceDistanceEnd",new mi(o,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Fi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Bs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),rc.copy(a.boundingSphere).applyMatrix4(o);let c;if(n)c=Bs*.5;else{let h=Math.max(s.near,rc.distanceToPoint(Fi.origin));c=Ef(s,h,l.resolution)}if(rc.radius+=c,Fi.intersectsSphere(rc)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),sc.copy(a.boundingBox).applyMatrix4(o);let u;if(n)u=Bs*.5;else{let h=Math.max(s.near,sc.distanceToPoint(Fi.origin));u=Ef(s,h,l.resolution)}sc.expandByScalar(u),Fi.intersectsBox(sc)!==!1&&(n?cv(this,e):hv(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Zh),this.material.uniforms.resolution.value.set(Zh.z,Zh.w))}};var Cr=class extends Rr{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var ac=class extends oc{constructor(t=new Cr,e=new xs({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var Hn=i=>{let t=i;return()=>(t=t*16807%2147483647)/2147483647},_n=()=>{let i=[],t=[],e=[],n=[],s=[],r=[];return{P:i,N:t,C:e,F:n,O:s,T:r,tri(o,a,l,c,u,h,d,p,f,M,g,m=[0,0],x=[0,0],v=[0,0]){i.push(...o,...a,...l),t.push(...c,...u,...h);for(let S=0;S<3;S++)e.push(...d),n.push(p);s.push(f,M,g),r.push(...m,...x,...v)},geo(){let o=new Oe,a=(l,c,u)=>o.setAttribute(l,new ie(c,u));return a("position",i,3),a("normal",t,3),a("teinte",e,3),a("feu",n,1),a("occ",s,1),a("tex",r,2),o}}},ln=(i,t,e)=>{let n=Math.hypot(i,t,e)||1;return[i/n,t/n,e/n]},uv=[.43,.3,.22],$h=new P;function gn(i,t,e,n=uv){let s=t.map(([r,o,a,l],c)=>{let u=t[Math.min(t.length-1,c+1)],h=t[Math.max(0,c-1)],d=ln(u[0]-h[0],u[1]-h[1],u[2]-h[2]),p=Math.abs(d[1])>.9?ln(1,-d[0]/(d[1]||1),0):ln(-d[2],0,d[0]),f=[d[1]*p[2]-d[2]*p[1],d[2]*p[0]-d[0]*p[2],d[0]*p[1]-d[1]*p[0]];return Array.from({length:e+1},(M,g)=>{let m=g/e*Math.PI*2,x=Math.cos(m),v=Math.sin(m),S=[p[0]*x+f[0]*v,p[1]*x+f[1]*v,p[2]*x+f[2]*v];return[[r+S[0]*l,o+S[1]*l,a+S[2]*l],S]})});for(let r=0;r<s.length-1;r++)for(let o=0;o<e;o++){let[a,l,c,u]=[s[r][o],s[r][o+1],s[r+1][o],s[r+1][o+1]],h=r?1:.75;i.tri(a[0],c[0],l[0],a[1],c[1],l[1],n,0,h,1,h),i.tri(l[0],c[0],u[0],l[1],c[1],u[1],n,0,h,1,1)}}function zn(i,t,e,n,s,r,o,a,l=.72){let c=new Pi(s,r).attributes.position,u=[],h=a()*9;for(let d=0;d<c.count;d++){let p=c.getX(d)/s,f=c.getY(d)/s,M=c.getZ(d)/s,g=1+.1*Math.sin(p*5+h)*Math.cos(M*4.6+h*2)+.07*Math.sin(f*7+h),m=[t+p*s*g,e+f*s*g*.88,n+M*s*g],x=ln(m[0]-o[0],(m[1]-o[1])*1.25,m[2]-o[2]),v=ln(x[0]*l+p*(1-l),x[1]*l+f*(1-l),x[2]*l+M*(1-l));u.push([m,v,Math.max(0,Math.min(1,(Math.hypot(m[0]-o[0],m[1]-o[1],m[2]-o[2])-.42)/.5))*.55+.45*Math.max(0,Math.min(1,(m[1]-o[1]+.5)/.9)),[Math.atan2(M,p)*.9+h,f*1.15+h*.7]])}for(let d=0;d<u.length;d+=3){let[p,f,M]=[u[d],u[d+1],u[d+2]],g=[p[3],f[3].slice(),M[3].slice()];for(let m of g.slice(1))m[0]-g[0][0]>2.8&&(m[0]-=5.65),g[0][0]-m[0]>2.8&&(m[0]+=5.65);i.tri(p[0],f[0],M[0],p[1],f[1],M[1],[1,1,1],1,p[2],f[2],M[2],...g)}}var dv={rond0(){let i=_n(),t=Hn(77),e=[0,1.42,0];gn(i,[[0,-.12,0,.19],[.01,.08,0,.125],[.04,.45,.02,.092],[.02,.85,.05,.078],[0,1.25,.02,.055]],7);for(let[s,r,o,a]of[[.4,.42,.62,.05],[2.5,.4,.74,.048],[4.4,.44,.68,.05]])gn(i,[[.03,o,.03,a],[Math.cos(s)*r*.55,o+.24,Math.sin(s)*r*.55,a*.75],[Math.cos(s)*r,o+.55,Math.sin(s)*r,a*.4]],5);let n=21;for(let s=0;s<n;s++){let r=1-(s+.5)/n*1.72,o=Math.sqrt(Math.max(0,1-r*r)),a=s*2.39996+.4,l=.3+t()*.1;zn(i,Math.cos(a)*o*.62,e[1]+r*.46,Math.sin(a)*o*.62,l,1,e,t)}return zn(i,0,e[1],0,.52,1,e,t),i.geo()},rond1(){let i=_n(),t=Hn(31),e=[0,1.42,0];gn(i,[[0,-.1,0,.15],[.03,.5,.02,.09],[0,1.1,.02,.06]],5);for(let[n,s,r,o]of[[0,1.52,0,.66],[.48,1.28,.2,.42],[-.42,1.3,.3,.42],[-.18,1.26,-.5,.42],[.34,1.62,-.34,.36],[-.3,1.68,-.04,.36]])zn(i,n,s,r,o,1,e,t);return i.geo()},rond2(){let i=_n(),t=Hn(9),e=[0,1.4,0];return gn(i,[[0,-.1,0,.13],[0,1.1,0,.08]],3),zn(i,0,1.46,0,.84,0,e,t,.95),zn(i,.46,1.2,.24,.46,0,e,t,.95),i.geo()},palme0(){let i=_n(),t=[];for(let n=0;n<=6;n++){let s=n/6;t.push([.22*s*s,s*1.78-.06,.05*Math.sin(s*3),.085-.04*s+(n?0:.03)])}gn(i,t,6,[.55,.42,.3]);let e=t.at(-1);for(let n=0;n<10;n++){let s=n*2.399+.3,r=n%3===0?.42:n%3===1?.22:.02,o=Math.cos(s),a=Math.sin(s),l=c=>[e[0]+o*c*.98,e[1]+r*Math.sin(c*2.6)*.62-c*c*(.62-r*.5),e[2]+a*c*.98];for(let c=0;c<26;c++){let u=.08+c*.0355,h=l(u),d=l(u+.03),p=.31*Math.sin(Math.min(1,u*1.15+.12)*2.75)+.05;for(let f of[-1,1]){let M=[h[0]+o*.13-a*p*f,h[1]-p*(.34+c*7%5*.05),h[2]+a*.13+o*p*f],g=ln(-a*f*.45,1,o*f*.45),m=.45+u*.55;i.tri(h,d,M,g,g,g,c%2?[.93,.95,.9]:[1,1,1],1,m*.8,m,m+.1)}}}for(let[n,s]of[[.07,.03],[-.05,.07],[.01,-.08]])zn(i,e[0]+n,e[1]-.07,e[2]+s,.055,0,[e[0],e[1],e[2]],Hn(3),.2);return i.geo()},palme1(){let i=_n();gn(i,[[0,-.05,0,.09],[.1,.9,.02,.06],[.22,1.72,0,.045]],4,[.55,.42,.3]);for(let t=0;t<9;t++){let e=t*.698+t%2*.2,n=Math.cos(e),s=Math.sin(e),r=1.72-t%2*.05,o=[.22,r,0],a=.17,l=[.22+n*.48-s*a,r+.13,s*.48+n*a],c=[.22+n*.48+s*a,r+.13,s*.48-n*a],u=[.22+n,r-.3,s],h=ln(n*.2,1,s*.2),d=t%2?[.9,.92,.88]:[1,1,1];i.tri(o,l,c,h,h,h,d,1,.6,.9,.9),i.tri(l,u,c,h,h,h,d,1,.9,1,.9)}return i.geo()},sapin0(){let i=_n(),t=Hn(19);gn(i,[[0,-.1,0,.1],[0,.9,0,.07],[0,2.5,0,.02]],6);let e=8;for(let n=0;n<e;n++){let s=n/(e-1),r=.42+s*2.15,o=1.02*(1-s*.86)*(.94+t()*.12),a=.62-s*.22,l=15-Math.round(s*5),c=t()*6;for(let u=0;u<l;u++){let h=c+u/l*6.2832,d=c+(u+1)/l*6.2832,p=(h+d)/2,f=o*(.86+t()*.2),M=[0,r+a,0],g=[Math.cos(h)*o*.66,r+.08,Math.sin(h)*o*.66],m=[Math.cos(d)*o*.66,r+.08,Math.sin(d)*o*.66],x=[Math.cos(p)*f,r-.1-t()*.05,Math.sin(p)*f],v=ln(Math.cos(h),.62,Math.sin(h)),S=ln(Math.cos(d),.62,Math.sin(d)),A=ln(Math.cos(p),.5,Math.sin(p));i.tri(M,m,g,ln(v[0],1.4,v[2]),S,v,[1,1,1],1,.62,.82,.82,[p,.1],[p+.4,.7],[p-.4,.7]),i.tri(g,m,x,v,S,A,[1.04,1.04,1.02],1,.82,.82,1,[p-.4,.7],[p+.4,.7],[p,1.1])}}return i.geo()},sapin1(){let i=_n();gn(i,[[0,-.1,0,.11],[0,.8,0,.08]],4);for(let t=0;t<4;t++){let e=t/3,n=.4+e*1.75,s=1*(1-e*.72),r=1-e*.15,o=7;for(let a=0;a<o;a++){let l=t*.4+a/o*6.2832,c=t*.4+(a+1)/o*6.2832,u=[Math.cos(l)*s,n-.05,Math.sin(l)*s],h=[Math.cos(c)*s,n-.05,Math.sin(c)*s],d=ln(Math.cos(l),.6,Math.sin(l)),p=ln(Math.cos(c),.6,Math.sin(c));i.tri([0,n+r,0],h,u,ln(d[0],1.2,d[2]),p,d,[1,1,1],1,.6,1,1)}}return i.geo()},para0(){let i=_n(),t=Hn(23),e=[0,1.75,0],n=[.55,.42,.33];gn(i,[[0,-.12,0,.17],[.05,.3,.02,.1],[.1,.9,.02,.085],[.04,1.4,0,.07]],7,n);let s=[[.62,.3,2.02],[-.55,.42,1.92],[-.1,-.62,2],[.12,.05,2.24]];for(let[o,a,l]of s)gn(i,[[.06,1.1,0,.06],[o*.55,(1.1+l)/2+.1,a*.55,.045],[o,l-.1,a,.025]],5,n);for(let[o,a,l]of s)for(let c=0;c<5;c++){let u=c*1.257+t(),h=c?.3:0;zn(i,o+Math.cos(u)*h,l+t()*.05,a+Math.sin(u)*h,c?.27+t()*.08:.36,1,[o,l-.25,a],t,.6)}let r=i.P;for(let o=0;o<r.length;o+=3)if(i.F[o/3]){let a=9,l=0;s.forEach((c,u)=>{let h=Math.hypot(r[o]-c[0],r[o+2]-c[1]);h<a&&(a=h,l=u)}),r[o+1]=s[l][2]+(r[o+1]-s[l][2])*.62}return i.geo()},para1(){let i=_n(),t=Hn(3),e=[0,1.7,0];gn(i,[[0,-.1,0,.15],[.05,1,0,.09],[0,1.9,0,.04]],4,[.55,.42,.33]);for(let[s,r,o,a]of[[.58,.28,2,.5],[-.52,.4,1.92,.5],[-.1,-.58,2,.5],[.1,.05,2.2,.46]]){let l=i.P.length;zn(i,s,0,r,a,0,[s,-.2,r],t,.7);for(let c=l;c<i.P.length;c+=3)i.P[c+1]=o+i.P[c+1]*.5}return i.geo()},saule0(){let i=_n(),t=Hn(43),e=[0,1.3,0];gn(i,[[0,-.1,0,.24],[.04,.3,0,.15],[.02,.9,.03,.11],[0,1.3,0,.06]],7,[.45,.36,.28]);for(let n=0;n<11;n++){let s=n*2.4,r=Math.sqrt(n/11)*.62;zn(i,Math.cos(s)*r,1.55-r*.42,Math.sin(s)*r,.42-r*.12,1,e,t)}for(let n=0;n<190;n++){let s=n*2.39996,r=.5+n%9*.062,o=Math.cos(s)*r,a=Math.sin(s)*r,l=.55+t()*.62,c=.02+t()*.016,u=1.5-r*.42+t()*.08,h=ln(Math.cos(s),.35,Math.sin(s)),d=-Math.sin(s)*c,p=Math.cos(s)*c,f=.72+t()*.28,M=null;for(let g=0;g<=4;g++){let m=g/4,x=1+.16*Math.sin(m*1.9),v=g===4?.15:1-.25*m,S=u-l*m,A=[o*x-d*v,S,a*x-p*v],y=[o*x+d*v,S,a*x+p*v];M&&(i.tri(M[0],y,M[1],h,h,h,[1,1,1],1,f*(.75+.3*m),f,f,[s,m*l],[s+.1,m*l+.15],[s+.1,m*l]),i.tri(M[0],A,y,h,h,h,[1,1,1],1,f*(.75+.3*m),f,f,[s,m*l],[s,m*l+.15],[s+.1,m*l+.15])),M=[A,y]}}return i.geo()},saule1(){let i=_n(),t=Hn(4),e=[0,1.2,0];gn(i,[[0,-.1,0,.2],[0,1.1,0,.1]],4,[.45,.36,.28]),zn(i,0,1.5,0,.62,1,e,t);for(let n=0;n<6;n++){let s=n*1.047;zn(i,Math.cos(s)*.58,1.08,Math.sin(s)*.58,.42,0,e,t)}return i.geo()},banian0(){let i=_n(),t=Hn(61),e=[0,1.05,0],n=[.5,.43,.37];for(let s=0;s<7;s++){let r=s*.9,o=s?.2+s%3*.09:0;gn(i,[[Math.cos(r)*o*1.35,-.1,Math.sin(r)*o*1.35,s?.055:.17],[Math.cos(r)*o,.45,Math.sin(r)*o,s?.04:.13],[Math.cos(r)*o*1.8,1,Math.sin(r)*o*1.8,.04]],6,n)}for(let s=0;s<19;s++){let r=s*2.39996,o=Math.sqrt(s/19)*.78;zn(i,Math.cos(r)*o,1.32-o*o*.42+t()*.05,Math.sin(r)*o,.3+t()*.08,1,e,t)}return i.geo()},banian1(){let i=_n(),t=Hn(6),e=[0,1,0];gn(i,[[0,-.1,0,.2],[0,1,0,.14]],5,[.5,.43,.37]),zn(i,0,1.3,0,.55,1,e,t);for(let n=0;n<6;n++){let s=n*1.047+.3;zn(i,Math.cos(s)*.58,1.08,Math.sin(s)*.58,.42,0,e,t)}return i.geo()},banane0(){let i=_n(),t=Hn(71);gn(i,[[0,-.1,0,.13],[.03,.6,0,.1],[.05,1.15,0,.06]],7,[.55,.6,.32]);for(let e=0;e<11;e++){let n=e*2.4+.2,s=e<5?.75:.35,r=Math.cos(n),o=Math.sin(n),a=l=>[.05+r*l,1.1+s*Math.sin(l*2.3)*.8-l*l*.55,o*l];for(let l=0;l<6;l++){let c=.06+l*.155,u=a(c),h=a(c+.155),d=.2*Math.sin(Math.min(1,c*1.05+.1)*2.9)+.02,p=.2*Math.sin(Math.min(1,(c+.155)*1.05+.1)*2.9)+.02;for(let f of[-1,1]){let M=[u[0]-o*d*f,u[1]-d*.35,u[2]+r*d*f],g=[h[0]-o*p*f,h[1]-p*.35,h[2]+r*p*f],m=ln(-o*f*.5,1,r*f*.5),x=.55+c*.4;i.tri(u,h,M,m,m,m,[1,1,1],1,x,x,x),i.tri(h,g,M,m,m,m,[.95,.97,.93],1,x,x,x)}}}return i.geo()},banane1(){let i=_n();gn(i,[[0,-.05,0,.12],[.05,1.1,0,.06]],4,[.55,.6,.32]);for(let t=0;t<8;t++){let e=t*.785,n=Math.cos(e),s=Math.sin(e),r=ln(n*.3,1,s*.3),o=[n*.5,1.45-t%2*.2,s*.5];i.tri([.05,1.1,0],[o[0]-s*.2,o[1],o[2]+n*.2],[o[0]+s*.2,o[1],o[2]-n*.2],r,r,r,[1,1,1],1,.6,.9,.9),i.tri([o[0]-s*.2,o[1],o[2]+n*.2],[n,1.05,s],[o[0]+s*.2,o[1],o[2]-n*.2],r,r,r,[1,1,1],1,.9,1,.9)}return i.geo()},buis(){let i=_n(),t=Hn(5),e=[0,.15,0];for(let[n,s,r,o]of[[0,.42,0,.55],[.5,.3,.15,.42],[-.45,.28,.3,.42],[-.1,.26,-.5,.4],[.3,.24,.55,.34]])zn(i,n,s,r,o,1,e,t);return i.geo()}};function wf({U:i,COM:t,sur:e,enM:n,tel:s,logiciel:r,M:o,mers:a}){let l=!s&&!r,c=`uniform vec3 uCible;uniform float uVoir;float voile(float fort){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=vP-cameraPosition;float D=length(a);if(D>300.)return 1.;float t=dot(p,a)/(D*D);vec3 q=p-a*t;return 1.-(1.-smoothstep(.97,1.06,t))*(1.-smoothstep(D*.38,D*.62,length(q)))*(1.-smoothstep(200.,300.,D))*fort;}
float pose(float a){${l?"if(a<.12)discard;return a;":"if(a<.62)discard;return 1.;"}}`,u="normalize(vec3(uSol.x,max(uSol.y,.42),uSol.z))",h=(M,g)=>new ze({uniforms:i,defines:g&&!r?{FIN:1}:{},side:M?nn:oi,alphaToCoverage:l,vertexShader:t+`attribute vec3 teinte;attribute float feu,occ;attribute vec2 tex;varying vec3 vN,vC;varying vec4 vI;varying vec2 vT;varying float vH;uniform vec3 uCible;uniform float uVoir;
// pendant une sc\xE8ne, un arbre entre la cam\xE9ra et l'action s'efface en entier, sans pointill\xE9s
float efface(vec3 o,float r){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=o-cameraPosition;float D=length(a),t=dot(p,a)/(D*D);if(t<-.1||t>.86)return 1.;return max(smoothstep(.74,.86,t),smoothstep(r*.8+D*(.10+.26*t),r*1.3+D*(.14+.32*t),length(p-a*t)));}
void main(){float ef=efface((instanceMatrix*vec4(0.,1.,0.,1.)).xyz,length(instanceMatrix[0].xyz));vec4 p=instanceMatrix*vec4(position*ef,1.);if(ef<.02){gl_Position=vec4(2.,2.,2.,1.);return;}vN=normalize(mat3(instanceMatrix)*normal);vec3 o=instanceMatrix[3].xyz;
#ifdef FIN
p.xz+=vec2(sin(uT*1.15+o.x*.13+position.y*1.7),cos(uT*.93+o.z*.11+position.x*2.))*feu*.012*length(instanceMatrix[0].xyz)*smoothstep(.6,1.6,position.y);
#endif
vC=teinte;vI=vec4(instanceColor,feu);vT=tex;vH=occ;vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+c+`uniform vec3 uTe;uniform sampler2D tF;varying vec3 vN,vC;varying vec4 vI;varying vec2 vT;varying float vH;
void main(){float op=1.;vec3 e=cameraPosition-vP;float d=length(e);vec3 v=e/d,n=normalize(vN);${M?"if(dot(n,v)<0.)n=-n*vec3(1.,-1.,1.);":""}float l=.5;
#ifdef FIN
l=texture2D(tF,vT*.55).r;${M?"":"if(vI.a>.5&&dot(n,v)<.34&&l<.40)discard;"}
#endif
vec3 s=${u};float w=clamp((dot(n,s)+.38)/1.38,0.,1.);w*=w*(3.-2.*w)*.35+.65;float cr=mix(.50,1.,vH);
vec3 c;if(vI.a>.5){vec3 b=vC*vI.rgb;float ne=smoothstep(.60,.76,min(vI.r,min(vI.g,vI.b)));vec3 ba=b*vec3(.70,.82,.80),ha=b*vec3(1.16,1.12,.94);float h=clamp(n.y*.42+.52,0.,1.)*.6+vH*.4;c=mix(ba,ha,h);
c=mix(c,mix(mix(vec3(.62,.71,.83),vI.rgb*vec3(.80,.87,.95),.4),vec3(1.02,1.03,1.05),smoothstep(-.12,.34,n.y+(l-.5)*.55)),ne);
c*=(.56+.20*n.y+.62*w)*cr*(1.+(l-.5)*mix(.62,.20,ne));c+=b*vec3(1.,.95,.5)*pow(max(dot(-v,s),0.),4.)*.28*vH*(1.-ne);}
else c=vC*(.55+.22*n.y+.55*w)*cr*(.88+.24*l);
gl_FragColor=vec4(loin(c*uTe,d),op);}`});function d(M){let g=new en,m=Array.from({length:8},()=>[]);for(let R of M)m[R[4]||0].push(R);let x=[],v=new We,S=new P(0,1,0),A=new P,y=new pe,_=new se;[[["rond0","rond1","rond2"],[230,820]],[["palme0","palme1"],[430]],[["buis"],[]],[["sapin0","sapin1"],[330]],[["para0","para1"],[360]],[["saule0","saule1"],[330]],[["banian0","banian1"],[330]],[["banane0","banane1"],[260]]].forEach(([R,D],O)=>{let U=m[O];if(!U.length)return;let G=R,W=D;r?(G=R.length>2?R.slice(1):[R.at(-1)],W=R.length>2?[130]:[]):s&&(G=R.slice(R.length>2?1:0),W=R.length>2?[260]:D.map(K=>K*.5));let $=U.map(([K,q,Z,at],vt)=>{let[Zt,Q]=n(K,q),lt=e(Zt,Q),ht=vt*7919%97/97,At=vt*104729%89/89;v.setFromAxisAngle(S,vt*2.399),y.compose($h.set(Zt,lt-.35,Q),v,A.set(Z*.97,Z*(O===2?.85:.9+ht*.26),Z*.97)),_.set("#"+at);let ut=.93+At*.15;return Math.min(_.r,_.g,_.b)<.6&&(_.r*=ut*(.97+ht*.07),_.g*=ut,_.b*=ut*.96),{n:vt,x:Zt,y:lt+Z,z:Q,m:y.elements.slice(),c:[Math.min(1,_.r),Math.min(1,_.g),Math.min(1,_.b)]}}),V=G.map((K,q)=>{let Z=new Ri(dv[K](),h(O===1||O===3||O===5||O===7,q<G.length-1||G.length===1),U.length);return Z.instanceColor=new Ai(new Float32Array(U.length*3),3),Z.count=0,Z.frustumCulled=!1,g.add(Z),Z});x.push({I:$,E:V,B:W})});let b=new P(1e9,0,0),I=1;return{g,sobre(){I=.4,b.set(1e9,0,0)},maj(R){if(b.distanceToSquared(R)<300)return;let D=b.x>1e8;b.copy(R);for(let{I:O,E:U,B:G}of x){if(!D&&U.length===1&&!r)continue;let W=U.map(()=>0);for(let $ of O){let V=Math.hypot($.x-R.x,$.y-R.y,$.z-R.z);if(r&&(V>1500?$.n%4:V>450&&$.n&1))continue;let K=0;for(;K<G.length&&V>G[K]*I;)K++;let q=U[K],Z=W[K]++;q.instanceMatrix.array.set($.m,Z*16),q.instanceColor.array.set($.c,Z*3)}U.forEach(($,V)=>{$.count=W[V],$.instanceMatrix.needsUpdate=$.instanceColor.needsUpdate=!0})}}}}function p(M){let g=[],m=[],x=[],v=[],S=[],A=[],y=0,_=new se,b=[[.93,.88,.8],[.8,.58,.47],[.76,.78,.82],[.95,.94,.92],[.67,.52,.39],[.86,.78,.62]],I=(W,$,V,K,q)=>{g.push(W[0],W[1],W[2]),m.push(...$),x.push(...V),v.push(...K),S.push(q),A.push(y)},R=(W,$,V,K,q,Z,at,vt)=>{for(let[Zt,Q]of[[W,at[0]],[$,at[1]],[V,at[2]],[W,at[0]],[V,at[2]],[K,at[3]]])I(Zt,q,Z,Q,vt)},D=[0,0,0];M.forEach(([W,$,V,...K],q)=>{let Z=V%10-1;y=Math.floor(V/10)-1;let at=[];for(let Qt=0;Qt<K.length;Qt+=2)at.push(new Ot(...n(K[Qt],K[Qt+1])));at.length>2&&Ki.area(at)<0&&at.reverse();let vt=1e9,Zt=-1e9;for(let Qt of at){let ve=e(Qt.x,Qt.y);vt=Math.min(vt,ve),Zt=Math.max(Zt,ve)}let Q=Math.min(Zt,vt+6),lt=Q+W,ht=at.length,At=Math.abs(Ki.area(at));_.set("#"+$);let ut=Math.max(_.r,_.g,_.b)-Math.min(_.r,_.g,_.b)<.14,Xt=[[[.72,.42,.34],[.62,.38,.32],[.8,.58,.47]],[[.93,.9,.84],[.62,.76,.82],[.9,.8,.6],[.7,.8,.66],[.86,.62,.52]],[[.62,.22,.18],[.7,.28,.2],[.52,.36,.26]],[[.88,.72,.54],[.82,.64,.48],[.76,.7,.62]],[[.62,.67,.72],[.72,.7,.64],[.5,.58,.64]],[[.9,.91,.92],[.4,.44,.5],[.78,.8,.84]]][y][q*7%(y===1?5:3)],ae=Xt.map((Qt,ve)=>Qt*.82+(ut?Qt:[_.r,_.g,_.b][ve])*.18),Vt=at.map((Qt,ve)=>{let Yt=at[(ve+1)%ht],Jt=Qt.distanceTo(Yt)||1;return[(Yt.y-Qt.y)/Jt,-(Yt.x-Qt.x)/Jt,Jt]}),xe=Qt=>at.map((ve,Yt)=>{let Jt=Vt[(Yt+ht-1)%ht],re=Vt[Yt],fe=Qt/Math.max(.35,1+Jt[0]*re[0]+Jt[1]*re[1]);return[ve.x-(Jt[0]+re[0])*fe,ve.y-(Jt[1]+re[1])*fe]}),we=Z>=0&&ht===4,qt=we?lt-Math.min(1.6,W*.25):lt+.75,Le=we?0:1;if(at.forEach((Qt,ve)=>{let Yt=at[(ve+1)%ht],[Jt,re,fe]=Vt[ve];fe<.3||R([Qt.x,vt-2,Qt.y],[Qt.x,qt,Qt.y],[Yt.x,qt,Yt.y],[Yt.x,vt-2,Yt.y],[Jt,0,re],ae,[[0,vt-2-Q,fe],[0,qt-Q,fe],[fe,qt-Q,fe],[fe,vt-2-Q,fe]],0)}),Le){let Qt=xe(.42),ve=ae.map(Jt=>Math.min(1,Jt*1.08));at.forEach((Jt,re)=>{let fe=at[(re+1)%ht],Re=Qt[re],Te=Qt[(re+1)%ht],[F,Be]=Vt[re];R([Jt.x,qt,Jt.y],[Re[0],qt,Re[1]],[Te[0],qt,Te[1]],[fe.x,qt,fe.y],[0,1,0],ve,[D,D,D,D],2),R([Re[0],qt,Re[1]],[Re[0],lt,Re[1]],[Te[0],lt,Te[1]],[Te[0],qt,Te[1]],[-F,0,-Be],ae,[D,D,D,D],2)});let Yt=Qt.map(Jt=>new Ot(Jt[0],Jt[1]));for(let Jt of Ki.triangulateShape(Yt,[]))for(let re of[Jt[0],Jt[2],Jt[1]])I([Yt[re].x,lt,Yt[re].y],[0,1,0],[_.r,_.g,_.b],D,1)}else{let Qt=Z===1?1:0,ve=[0,1,2,3].map(bt=>at[(bt+Qt)%4]),[Yt,Jt,re,fe]=ve;Yt.distanceTo(Jt)<Jt.distanceTo(re)*.55&&([Yt,Jt,re,fe]=[Jt,re,fe,Yt]);let Re=[Jt.x-Yt.x,Jt.y-Yt.y],Te=Math.hypot(...Re)||1,F=[fe.x-Yt.x,fe.y-Yt.y],Be=Math.hypot(...F)||1,ge=[Re[0]/Te*.55,Re[1]/Te*.55],ye=[F[0]/Be*.55,F[1]/Be*.55],gt=Math.min(5.5,Be*.34),He=qt+gt,jt=qt-.55*gt/(Be/2),te=[Yt.x+F[0]/2-ge[0],He,Yt.y+F[1]/2-ge[1]],C=[Jt.x+F[0]/2+ge[0],He,Jt.y+F[1]/2+ge[1]],E=[[Yt.x-ge[0]-ye[0],jt,Yt.y-ge[1]-ye[1]],[Jt.x+ge[0]-ye[0],jt,Jt.y+ge[1]-ye[1]],[re.x+ge[0]+ye[0],jt,re.y+ge[1]+ye[1]],[fe.x-ge[0]+ye[0],jt,fe.y-ge[1]+ye[1]]],Y=ln(-F[0]/Be*gt,Be/2,-F[1]/Be*gt),ft=ln(F[0]/Be*gt,Be/2,F[1]/Be*gt),rt=[_.r,_.g,_.b],Mt=[D,D,D,D];R(E[0],te,C,E[1],Y,rt,Mt,1),R(E[2],C,te,E[3],ft,rt,Mt,1);for(let[bt,it,st,_t]of[[Yt,fe,[Yt.x+F[0]/2,He,Yt.y+F[1]/2],-1],[re,Jt,[Jt.x+F[0]/2,He,Jt.y+F[1]/2],1]]){let Dt=[Re[0]/Te*_t,0,Re[1]/Te*_t];for(let N of[[bt.x,qt,bt.y],st,[it.x,qt,it.y]])I(N,Dt,ae,D,2)}}});let O=new Oe,U=(W,$,V)=>O.setAttribute(W,new ie($,V));U("position",g,3),U("normal",m,3),U("teinte",x,3),U("mur",v,3),U("sorte",S,1),U("sty",A,1);let G=new Pe(O,new ze({uniforms:i,defines:r?{}:{FIN:1},side:nn,alphaToCoverage:l,vertexShader:t+"attribute vec3 teinte,mur;attribute float sorte,sty;varying vec3 vC,vW,vN;varying float vS,vY;void main(){vP=position;vY=sty;vC=teinte;vW=mur;vN=normal;vS=sorte;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:t+c+`uniform sampler2D tC;uniform vec3 uTe;uniform float uL,uNuit;varying vec3 vC,vW,vN;varying float vS,vY;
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
gl_FragColor=vec4(loin(c,d),op);}`}));return G.frustumCulled=!1,G}function f(M){if(s||r)return null;let g=_n(),m=Hn(12);for(let V=0;V<9;V++){let K=m()*6.28,q=m()*.42,Z=Math.cos(K)*q,at=Math.sin(K)*q,vt=.55+m()*.55,Zt=Math.cos(K)*(.12+m()*.25),Q=Math.sin(K)*(.12+m()*.25),lt=.055,ht=-Math.sin(K)*lt,At=Math.cos(K)*lt,ut=[Z+Zt*.35,vt*.6,at+Q*.35],Xt=[Z+Zt,vt,at+Q],ae=ln(Zt,1.6,Q),Vt=.45;g.tri([Z-ht,-.1,at-At],[Z+ht,-.1,at+At],[ut[0]+ht*.7,ut[1],ut[2]+At*.7],ae,ae,ae,[1,1,1],1,Vt,Vt,.85),g.tri([Z-ht,-.1,at-At],[ut[0]+ht*.7,ut[1],ut[2]+At*.7],[ut[0]-ht*.7,ut[1],ut[2]-At*.7],ae,ae,ae,[1,1,1],1,Vt,.85,.85),g.tri([ut[0]-ht*.7,ut[1],ut[2]-At*.7],[ut[0]+ht*.7,ut[1],ut[2]+At*.7],Xt,ae,ae,ae,[1.1,1.1,1],1,.85,.85,1)}let x=_n(),v=Hn(4);for(let V=0;V<5;V++){let K=V*1.257,q=Math.cos(K),Z=Math.sin(K),at=Math.cos(K+.5),vt=Math.sin(K+.5),Zt=Math.cos(K-.5),Q=Math.sin(K-.5);x.tri([0,.78,0],[at*.1,.83,vt*.1],[q*.19,.82,Z*.19],[0,1,0],[0,1,0],[0,1,0],[1,1,1],1,.9,1,1),x.tri([0,.78,0],[q*.19,.82,Z*.19],[Zt*.1,.83,Q*.1],[0,1,0],[0,1,0],[0,1,0],[1,1,1],1,.9,1,1)}gn(x,[[0,-.1,0,.014],[.02,.4,0,.012],[0,.78,0,.01]],3,[.35,.58,.25]);let S=5200,A=new en,y=(V,K)=>{let q=new Ri(V,h(!0,!0),K);return q.instanceColor=new Ai(new Float32Array(K*3),3),q.count=0,q.frustumCulled=!1,A.add(q),q},_=y(g.geo(),S),b=y(x.geo(),700),I=new P(1e9,0,0),R=new We,D=new P(0,1,0),O=new P,U=new pe,G=2.5,W=[[1,.98,.96],[1,.82,.3],[.98,.55,.68],[.72,.62,.98],[1,.45,.38]],$=(V,K)=>{let q=Math.sin(V*127.1+K*311.7)*43758.5453;return q-Math.floor(q)};return{g:A,maj(V,K){let q=V.y-e(V.x,V.z),Z=q>170?0:1;if(A.visible=!!Z,!Z){I.x=1e9;return}let at=K.x-V.x,vt=K.z-V.z,Zt=Math.hypot(at,vt)||1,Q=Math.min(Zt,70+q*.5),lt=V.x+at/Zt*Q,ht=V.z+vt/Zt*Q;if((I.x-lt)**2+(I.z-ht)**2<90)return;I.set(lt,0,ht);let At=0,ut=0,Xt=92,ae=Math.floor((lt-Xt)/G),Vt=Math.ceil((lt+Xt)/G),xe=Math.floor((ht-Xt)/G),we=Math.ceil((ht+Xt)/G);for(let qt=xe;qt<=we&&At<S;qt++)for(let Le=ae;Le<=Vt&&At<S;Le++){let Qt=$(Le,qt),ve=$(qt+9.3,Le-4.1),Yt=(Le+Qt)*G,Jt=(qt+ve)*G,re=(Yt-lt)**2+(Jt-ht)**2;if(re>Xt*Xt)continue;let fe=M(Yt,Jt);if(!fe)continue;let Re=e(Yt,Jt),Te=(.75+ve*.75)*(1-.55*re/(Xt*Xt));if(R.setFromAxisAngle(D,Qt*6.28),Qt>.955&&ut<700)U.compose($h.set(Yt,Re,Jt),R,O.setScalar(.9+ve*.7)),b.setMatrixAt(ut,U),b.instanceColor.array.set(W[Math.floor(ve*4.99)],ut++*3);else{U.compose($h.set(Yt,Re,Jt),R,O.set(Te*1.15,Te,Te*1.15)),_.setMatrixAt(At,U);let F=.92+ve*.22;_.instanceColor.array.set([Math.min(.95,fe[0]*F),Math.min(.95,fe[1]*F),fe[2]*F],At++*3)}}_.count=At,b.count=ut;for(let qt of[_,b])qt.instanceMatrix.needsUpdate=qt.instanceColor.needsUpdate=!0}}}return{arbres:d,batiments:p,herbes:f}}var Ve=i=>{let t=i;return()=>(t=t*16807%2147483647)/2147483647},vn=(i,t,e)=>{let n=Math.hypot(i,t,e)||1;return[i/n,t/n,e/n]};var wt=0,ct=1,wn=2,Ir=3,fv=4,Do=5,jh=6,Oi=[.13,.13,.15],Xe=[.62,.65,.7],ts=[.56,.4,.26],ai=[.68,.52,.35],Pr=[.93,.92,.9],Qh=class{constructor(){this.P=[],this.N=[],this.C=[],this.S=[],this.O=[],this.T=[],this.m=new pe,this.pile=[]}va(t=0,e=0,n=0,s=0,r=0,o=0){return this.pile.push(this.m.clone()),this.m.multiply(new pe().compose(new P(t,e,n),new We().setFromEuler(new ni(o,s,r,"YXZ")),new P(1,1,1))),this}fin(){return this.m=this.pile.pop(),this}tri(t,e,n,s,r,o,a,l,c=[1,1,1],u=[[0,0],[0,0],[0,0]]){let h=new P;for(let d of[t,e,n])h.set(...d).applyMatrix4(this.m),this.P.push(h.x,h.y,h.z);for(let d of[s,r,o])h.set(...d).transformDirection(this.m),this.N.push(h.x,h.y,h.z);for(let d=0;d<3;d++)this.C.push(...a),this.S.push(l),this.O.push(c[d]),this.T.push(...u[d]);return this}quad(t,e,n,s,r,o,a=wt,l=1,c){let u=Array.isArray(l)?l:[l,l,l,l],h=c||[[0,0],[1,0],[1,1],[0,1]];return this.tri(t,e,n,r,r,r,o,a,[u[0],u[1],u[2]],[h[0],h[1],h[2]]),this.tri(t,n,s,r,r,r,o,a,[u[0],u[2],u[3]],[h[0],h[2],h[3]])}boite(t,e,n,s,r,o,a=[1,1,1],l=wt,c=Math.min(s,r,o)*.12){let u=s/2,h=o/2,d=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]],p=(g,m,x)=>[t+g,e+m,n+x],f=c,M=a.map(g=>Math.min(1,g*1.12));if(this.quad(p(u,f,h-f),p(u,f,-h+f),p(u,r-f,-h+f),p(u,r-f,h-f),d[0],a,l,[.72,.72,1,1]).quad(p(-u,f,-h+f),p(-u,f,h-f),p(-u,r-f,h-f),p(-u,r-f,-h+f),d[1],a,l,[.72,.72,1,1]).quad(p(-u+f,f,h),p(u-f,f,h),p(u-f,r-f,h),p(-u+f,r-f,h),d[2],a,l,[.72,.72,1,1]).quad(p(u-f,f,-h),p(-u+f,f,-h),p(-u+f,r-f,-h),p(u-f,r-f,-h),d[3],a,l,[.72,.72,1,1]).quad(p(-u+f,r,h-f),p(u-f,r,h-f),p(u-f,r,-h+f),p(-u+f,r,-h+f),d[4],a,l),f>.004){let g=Math.SQRT1_2;this.quad(p(u,r-f,h-f),p(u,r-f,-h+f),p(u-f,r,-h+f),p(u-f,r,h-f),[g,g,0],M,l).quad(p(-u,r-f,-h+f),p(-u,r-f,h-f),p(-u+f,r,h-f),p(-u+f,r,-h+f),[-g,g,0],M,l).quad(p(-u+f,r-f,h),p(u-f,r-f,h),p(u-f,r,h-f),p(-u+f,r,h-f),[0,g,g],M,l).quad(p(u-f,r-f,-h),p(-u+f,r-f,-h),p(-u+f,r,-h+f),p(u-f,r,-h+f),[0,g,-g],M,l);for(let[m,x]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let v=p(m*u,f,x*(h-f)),S=p(m*(u-f),f,x*h),A=p(m*(u-f),r-f,x*h),y=p(m*u,r-f,x*(h-f)),_=[m*g,0,x*g];m*x>0?this.quad(S,v,y,A,_,M,l,[.72,.72,1,1]):this.quad(v,S,A,y,_,M,l,[.72,.72,1,1]);let b=vn(m,1,x),I=p(m*(u-f),r,x*(h-f));m*x>0?this.tri(A,y,I,b,b,b,M,l):this.tri(y,A,I,b,b,b,M,l)}}return this}tube(t,e,n,s,r,o=10,a=[1,1,1],l=wt,c=s,u=1){for(let h=0;h<o;h++){let d=h/o*6.28318,p=(h+1)/o*6.28318,f=(m,x,v)=>[t+Math.cos(m)*x,e+v,n+Math.sin(m)*x],M=vn(Math.cos(d),(s-c)/r,Math.sin(d)),g=vn(Math.cos(p),(s-c)/r,Math.sin(p));if(this.tri(f(d,s,0),f(d,c,r),f(p,s,0),M,M,g,a,l,[.72,1,.72]).tri(f(p,s,0),f(d,c,r),f(p,c,r),g,M,g,a,l,[.72,1,1]),u&&c>.01){let m=[0,1,0];this.tri([t,e+r,n],f(p,c,r),f(d,c,r),m,m,m,a.map(x=>Math.min(1,x*1.08)),l)}}return this}profil(t,e,n,s=wt,r=0){let o=t.length,a=e/2,l=u=>a-r*Math.max(0,u-t.y0)||a;t.y0??(t.y0=Math.min(...t.map(u=>u[1])));for(let u=0;u<o;u++){let[h,d]=[t[u],t[(u+1)%o]],p=vn(d[1]-h[1],h[0]-d[0],0),f=l(h[1]),M=l(d[1]);this.quad([h[0],h[1],-f],[h[0],h[1],f],[d[0],d[1],M],[d[0],d[1],-M],p,n,s,p[1]<-.5?.5:1)}let c=t.map(u=>new Ot(u[0],u[1]));for(let u of Ki.triangulateShape(c,[])){let h=u.map(x=>t[x]),d=(h[1][0]-h[0][0])*(h[2][1]-h[0][1])-(h[1][1]-h[0][1])*(h[2][0]-h[0][0]),[p,f,M]=d>0?h:[h[0],h[2],h[1]],g=vn(0,r,1),m=vn(0,r,-1);this.tri([p[0],p[1],l(p[1])],[f[0],f[1],l(f[1])],[M[0],M[1],l(M[1])],g,g,g,n,s).tri([p[0],p[1],-l(p[1])],[M[0],M[1],-l(M[1])],[f[0],f[1],-l(f[1])],m,m,m,n,s)}return this}roue(t,e,n,s,r=Oi){return this.va(t,n,e,0,0,Math.PI/2).tube(0,-s/2,0,n,s,12,r,ct),this.tube(0,s/2,0,n*.55,.03,8,Xe,ct).tube(0,-s/2-.03,0,n*.55,.03,8,Xe,ct,n*.55,0),this.fin()}geo(){let t=new Oe,e=(n,s,r)=>t.setAttribute(n,new ie(s,r));return e("position",this.P,3),e("normal",this.N,3),e("teinte",this.C,3),e("sorte",this.S,1),e("occ",this.O,1),e("tex",this.T,2),t}};function xn(i,t,{n:e=7,w:n=[1,.75,1],fin:s=6,x:r=0,y:o=0,z:a=0,ry:l=0,dur:c=34,haut:u=0}={}){let h=[];for(let x=0;x<e;x++){let v=(x+.5)/e*1.7-.72,S=Math.sqrt(Math.max(0,1-v*v)),A=x*2.39996+t()*.9;h.push([...vn(Math.cos(A)*S,v+t()*.25,Math.sin(A)*S),.66+t()*.34])}h.push([...vn(t()*.3-.15,1,t()*.3-.15),.66+t()*.16]);for(let x=0;x<4;x++){let v=x*1.571+t()*1.1;h.push([...vn(Math.cos(v),.05+t()*.55,Math.sin(v)),.6+t()*.26])}let d=x=>{let v=0;for(let[S,A,y,_]of h){let b=S*x[0]+A*x[1]+y*x[2];b>.06&&(v+=Math.exp(-c*_/b))}return Math.min(1.35,-Math.log(v+1e-60)/c)},p=x=>1+.018*Math.sin(x[0]*13+1.3)*Math.cos(x[1]*11)+.014*Math.sin(x[2]*17+x[1]*9),f=x=>{let v=d(x)*p(x),S=x[0]*v*n[0],A=x[2]*v*n[2],y=Math.cos(l),_=Math.sin(l);return[r+S*y-A*_,o+x[1]*v*n[1]+u,a+S*_+A*y]},M=x=>{let v=9,S=9;for(let[A,y,_,b]of h){let I=A*x[0]+y*x[1]+_*x[2];if(I>.06){let R=b/I;R<v?(S=v,v=R):R<S&&(S=R)}}return Math.max(0,1-(S-v)*9)},g=new Pi(1,s).attributes.position,m=[];for(let x=0;x<g.count;x++){let v=vn(g.getX(x),g.getY(x),g.getZ(x)),S=Math.abs(v[1])>.9?[1,0,0]:[0,1,0],A=vn(v[1]*S[2]-v[2]*S[1],v[2]*S[0]-v[0]*S[2],v[0]*S[1]-v[1]*S[0]),y=[v[1]*A[2]-v[2]*A[1],v[2]*A[0]-v[0]*A[2],v[0]*A[1]-v[1]*A[0]],_=.03,b=[A,y].map(R=>{let D=f(vn(v[0]+R[0]*_,v[1]+R[1]*_,v[2]+R[2]*_)),O=f(vn(v[0]-R[0]*_,v[1]-R[1]*_,v[2]-R[2]*_));return[D[0]-O[0],D[1]-O[1],D[2]-O[2]]}),I=f(v);m.push([I,vn(b[0][1]*b[1][2]-b[0][2]*b[1][1],b[0][2]*b[1][0]-b[0][0]*b[1][2],b[0][0]*b[1][1]-b[0][1]*b[1][0]),Math.max(.42,Math.min(1,.62+(I[1]-o)*.5)),M(v)])}for(let x=0;x<m.length;x+=3){let[v,S,A]=[m[x],m[x+1],m[x+2]];i.tri(v[0],S[0],A[0],v[1],S[1],A[1],[1,1,1],fv,[v[2],S[2],A[2]],[[v[3],0],[S[3],0],[A[3],0]])}return i}var vs=(i,t,e,n,s,r,o,a=.85)=>{let l=new Pi(1,r).attributes.position,c=[],u=o()*9;for(let h=0;h<l.count;h++){let d=l.getX(h),p=l.getY(h),f=l.getZ(h),M=s*(1+.09*Math.sin(d*5+u)*Math.cos(f*5+u)+.06*Math.sin(p*7+u));c.push([[t+d*M,e+p*M*a,n+f*M],vn(d,p+.25,f),.55+.45*Math.max(0,Math.min(1,(p+1)/1.5)),[Math.atan2(f,d)*.8,p]])}for(let h=0;h<c.length;h+=3){let[d,p,f]=[c[h],c[h+1],c[h+2]];i.tri(d[0],p[0],f[0],d[1],p[1],f[1],[1,1,1],Do,[d[2],p[2],f[2]],[d[3],p[3],f[3]])}return i},pt=i=>()=>{let t=new Qh;return i(t,Ve(97)),t.geo()},Tf=(i,{L:t=4.6,w:e=1.9,h:n=1.5,caisse:s=[[-2.25,.42],[2.2,.42],[2.28,.72],[2.1,.92],[.95,1],[-1.55,1.04],[-2.2,1],[-2.3,.7]],vitre:r=[[.98,.98],[.42,1.46],[-1.05,1.5],[-1.62,1.03]],toit:o=[[.4,1.45],[.3,1.53],[-.95,1.56],[-1.05,1.49]],r:a=.36,e:l=1.38}={})=>{i.profil(s,e,[1,1,1],wt,.12),i.profil(r,e*.88,[.16,.22,.3],wn,.22),i.profil(o,e*.74,[1.05,1.05,1.05],wt,.1);for(let c of[l,-l])for(let u of[e/2-.1,-e/2+.1])i.roue(c,u,a,.26);for(let c of[.62,-.62])i.boite(s[2][0]-.02,.66,c,.06,.16,.34,[1,.96,.8],Ir,.01),i.boite(s.at(-1)[0]+.02,.74,c,.06,.14,.3,[.85,.12,.1],ct,.01);i.boite(s[1][0]+.05,.36,0,.14,.2,e*.96,[.25,.26,.28],ct),i.boite(s[0][0]-.04,.36,0,.14,.2,e*.96,[.25,.26,.28],ct)},pv=i=>{i.boite(0,.32,0,4.5,.7,1.85,[1,1,1],wt,.12),i.boite(-.3,1.02,0,2.3,.48,1.6,[.16,.22,.3],wn,.12),i.boite(-.3,1.48,0,1.7,.06,1.4,[1,1,1],wt,.01),i.boite(0,0,0,3.4,.5,1.9,Oi,ct,.02)},Af=(i,t,e,n,s,r)=>{for(let o=0;o<=e;o++)i.tube(-t/2+t*o/e,0,0,s,n,6,r,ct)},Rf={roc0:[pt((i,t)=>xn(i,Ve(11),{w:[1,.72,.86]})),pt((i,t)=>xn(i,Ve(11),{w:[1,.72,.86],fin:1})),190,4200],roc1:[pt(i=>xn(i,Ve(29),{w:[1,.62,.95],n:8})),pt(i=>xn(i,Ve(29),{w:[1,.62,.95],n:8,fin:1})),190,4200],roc2:[pt(i=>xn(i,Ve(53),{w:[.86,.95,.92],n:6})),pt(i=>xn(i,Ve(53),{w:[.86,.95,.92],n:6,fin:1})),190,4200],amas:[pt(i=>{let t=Ve(7);xn(i,t,{w:[.62,.5,.58],fin:4});for(let e=0;e<5;e++){let n=e*1.3+.4,s=.55+t()*.25;xn(i,t,{w:[.26+t()*.16,.2+t()*.14,.26+t()*.12],fin:2,x:Math.cos(n)*s,z:Math.sin(n)*s,ry:n})}}),pt(i=>{let t=Ve(7);xn(i,t,{w:[.62,.5,.58],fin:1});for(let e=0;e<3;e++){let n=e*2.1;xn(i,t,{w:[.3,.24,.28],fin:0,x:Math.cos(n)*.6,z:Math.sin(n)*.6})}}),140,1700],falaise:[pt(i=>{let t=Ve(41);for(let e=0;e<6;e++)xn(i,t,{w:[.34+t()*.12,.85+t()*.5,.36+t()*.1],fin:5,n:6,x:-.85+e*.34,z:(t()-.5)*.22,ry:t()*3});for(let e=0;e<4;e++)xn(i,t,{w:[.22,.16+t()*.1,.22],fin:2,x:-.8+e*.5,z:.42+t()*.1,ry:t()*3})}),pt(i=>{let t=Ve(41);for(let e=0;e<4;e++)xn(i,t,{w:[.46,.9+t()*.4,.4],fin:1,n:6,x:-.75+e*.5,z:(t()-.5)*.2})}),260,4200],voiture:[pt(i=>Tf(i)),pt(pv),130,1500],pickup:[pt(i=>{Tf(i,{caisse:[[-2.55,.5],[2.5,.5],[2.56,.85],[2.4,1.08],[1.1,1.14],[-2.5,1.14],[-2.6,.8]],vitre:[[1.12,1.12],[.68,1.66],[-.42,1.7],[-.5,1.12]],toit:[[.66,1.65],[.56,1.74],[-.36,1.77],[-.42,1.69]],r:.42,e:1.6,w:2}),i.boite(-1.5,1.12,0,1.75,.03,1.5,[.2,.2,.22],ct,.005)}),pt(i=>{i.boite(0,.4,0,5,.75,1.95,[1,1,1],wt,.1),i.boite(.3,1.14,0,1.6,.6,1.7,[.16,.22,.3],wn,.12),i.boite(0,0,0,4,.5,2,Oi,ct,.02)}),130,1500],camion:[pt(i=>{i.boite(.9,.75,0,2.3,2.5,2.4,[1,1,1],wt,.2),i.boite(2.35,.7,0,1.2,1.35,2.1,[1,1,1],wt,.18),i.boite(1.98,2.05,0,.22,.85,2.05,[.16,.22,.3],wn,.04);for(let t of[1.21,-1.21])i.boite(1.3,2.05,t,.95,.75,.05,[.16,.22,.3],wn,.01);i.boite(-1.3,.72,0,3.4,.28,1.2,[.22,.22,.25],ct),i.boite(2.98,.95,0,.06,.8,1.3,Xe,ct,.01);for(let t of[1,-1])i.tube(-.42,.9,t,.1,2.9,8,Xe,ct),i.boite(2.98,.8,t*.82,.06,.22,.34,[1,.96,.8],Ir,.01);for(let t of[2.2,-1.3,-2.3])for(let e of[1,-1])i.roue(t,e,.52,.36)}),pt(i=>{i.boite(.9,.5,0,2.3,2.7,2.4,[1,1,1],wt,.2),i.boite(2.4,.5,0,1.2,1.5,2.1,[1,1,1],wt,.18),i.boite(-1.2,.3,0,3.6,.6,2.2,Oi,ct,.02)}),150,1900],remorque:[pt(i=>{i.boite(0,1.1,0,11.6,2.75,2.5,[1,1,1],wt,.07);for(let t=-5;t<6;t++)for(let e of[1.27,-1.27])i.boite(t*1.05,1.25,e,.09,2.45,.05,[.88,.88,.88],wt,.01);i.boite(0,.82,0,11,.28,1.4,[.22,.22,.25],ct);for(let t of[-4.6,-3.5])for(let e of[1,-1])i.roue(t,e,.52,.36);i.boite(4.3,0,.8,.14,.9,.14,Xe,ct).boite(4.3,0,-.8,.14,.9,.14,Xe,ct)}),pt(i=>i.boite(0,.9,0,11.6,2.95,2.5,[1,1,1],wt,.06).boite(-4,0,0,2.4,1,2.2,Oi,ct,.02)),170,2200],campingcar:[pt(i=>{i.profil([[-3.6,.55],[3.4,.55],[3.6,1.2],[3.25,1.55],[2.75,2.5],[2.6,3],[-3.5,3.05],[-3.65,2.8]],2.4,[1,1,1],wt,.03),i.boite(0,1.25,0,6.6,.3,2.48,[.85,.45,.22],ct,.02);for(let t of[1.2,-1.2])for(let e of[-2.4,-.9,1.2])i.boite(e,1.85,t,1,.68,.06,[.16,.22,.3],wn,.01);i.va(3.02,1.62,0,0,.46).boite(0,0,0,.08,.95,2,[.16,.22,.3],wn,.01).fin(),i.boite(-1,3.02,0,1.1,.26,.9,[.86,.86,.86],ct);for(let t of[2.3,-2.2])for(let e of[1.08,-1.08])i.roue(t,e,.44,.3)}),pt(i=>i.boite(0,.4,0,7.1,2.6,2.4,[1,1,1],wt,.15).boite(0,1.7,0,6,.6,2.44,[.16,.22,.3],wn,.01)),150,1900],bus:[pt(i=>{i.boite(0,.5,0,9,2.5,2.45,[1,1,1],wt,.2);for(let t of[1.23,-1.23])for(let e=0;e<7;e++)i.boite(-3.6+e*1.12,1.7,t,.92,.8,.05,[.16,.22,.3],wn,.01);i.boite(4.5,1.5,0,.06,1.15,2.1,[.16,.22,.3],wn,.01);for(let t of[3,-2.8])for(let e of[1.08,-1.08])i.roue(t,e,.5,.32);i.boite(0,1.3,0,9.03,.12,2.5,Oi,ct,.01)}),pt(i=>i.boite(0,.4,0,9,2.6,2.45,[1,1,1],wt,.15).boite(0,1.75,0,8.3,.7,2.5,[.16,.22,.3],wn,.01)),150,1900],tracteur:[pt(i=>{i.boite(1.1,.85,0,2.1,.95,1.05,[1,1,1],wt,.14),i.boite(-.55,.85,0,1.4,.7,1.3,[1,1,1],wt),i.boite(-.55,1.55,0,1.25,1.15,1.25,[.16,.22,.3],wn,.06),i.boite(-.55,2.7,0,1.5,.12,1.5,[1,1,1],wt,.03),i.tube(1.5,1.8,.3,.07,.85,6,Oi,ct);for(let t of[.95,-.95])i.roue(-.9,t,.92,.5),i.roue(1.55,t*.92,.5,.34)}),pt(i=>i.boite(.3,.6,0,3.4,1.1,1.3,[1,1,1],wt).boite(-.55,1.7,0,1.3,1.1,1.3,[.16,.22,.3],wn).boite(-.9,0,0,1.7,1.7,2.2,Oi,ct)),130,1500],bateau:[pt(i=>{i.va(0,0,0);let t=[[-2.6,.95,1],[-1,1.05,1.15],[.9,1.05,1.2],[2.2,.62,1.35],[3.1,.06,1.55]];for(let e=0;e<4;e++){let[n,s,r]=t[e],[o,a,l]=t[e+1];for(let c of[1,-1]){let u=[n,r,c*s],h=[o,l,c*a],d=[o,0,c*a*.55],p=[n,0,c*s*.62],f=vn((s-a)/(o-n)*1,-.25,c);c>0?i.quad(p,d,h,u,f,[1,1,1],wt,[.65,.65,1,1]):i.quad(d,p,u,h,f,[1,1,1],wt,[.65,.65,1,1])}i.quad([n,r-.28,s*.9],[o,l-.28,a*.9],[o,l-.28,-a*.9],[n,r-.28,-s*.9],[0,1,0],ai,ct,.8)}i.quad([-2.6,0,.6],[-2.6,1,.95],[-2.6,1,-.95],[-2.6,0,-.6],[-1,0,0],[.95,.95,.95],wt),i.boite(.2,.85,0,1,.55,1,Pr,ct),i.va(.68,1.35,0,0,.4).boite(0,0,0,.05,.5,1.05,[.16,.22,.3],wn,.01).fin(),i.boite(-2.75,.55,0,.35,.75,.4,Oi,ct),i.fin()}),pt(i=>i.boite(0,.1,0,5,.95,1.9,[1,1,1],wt,.3).boite(.2,1,0,1,.5,1,Pr,ct)),150,1700],conteneur:[pt(i=>{i.boite(0,0,0,6.06,2.6,2.44,[1,1,1],wt,.05);for(let t=-9;t<=9;t++)for(let e of[1.23,-1.23])i.boite(t*.31,.16,e,.14,2.28,.06,[.82,.82,.82],wt,.02);for(let t of[.6,-.6])i.boite(3.05,.15,t,.06,2.3,1.08,[.9,.9,.9],wt,.02),i.boite(3.1,.2,t*.5,.05,2.2,.05,Xe,ct,.01)}),pt(i=>i.boite(0,0,0,6.06,2.6,2.44,[1,1,1],wt,.05)),160,2200],caisse:[pt(i=>{i.boite(0,0,0,1.3,1.25,1.3,[1,1,1],wt,.03);for(let t of[1,-1]){for(let e of[.02,1.07])i.boite(0,e,t*.66,1.34,.16,.06,[.82,.82,.82],wt,.02),i.boite(t*.66,e,0,.06,.16,1.34,[.82,.82,.82],wt,.02);i.va(0,.62,t*.66,0,.75).boite(0,-.07,0,1.45,.14,.05,[.85,.85,.85],wt,.02).fin()}}),pt(i=>i.boite(0,0,0,1.3,1.25,1.3,[1,1,1],wt,.06)),70,420],tonneau:[pt(i=>{i.tube(0,0,0,.36,.5,10,[1,1,1],wt,.44,0).tube(0,.5,0,.44,.5,10,[1,1,1],wt,.37);for(let t of[.18,.78])i.tube(0,t,0,.435,.07,10,Xe,ct,.435,0)}),pt(i=>i.tube(0,0,0,.42,1,6,[1,1,1])),60,380],lampadaire:[pt(i=>{i.tube(0,0,0,.22,.35,8,[.24,.25,.28],ct,.13).tube(0,.3,0,.09,5.6,7,[.24,.25,.28],ct,.06),i.va(0,5.75,0,0,.18).boite(.75,0,0,1.6,.09,.09,[.24,.25,.28],ct).fin(),i.boite(1.5,5.86,0,.75,.15,.3,[.24,.25,.28],ct),i.boite(1.5,5.8,0,.62,.07,.24,[1,.93,.72],Ir,.01)}),pt(i=>i.boite(0,0,0,.14,5.8,.14,[.24,.25,.28],ct,.01).boite(1.1,5.8,0,1.6,.16,.28,[1,.93,.72],Ir,.01)),170,1100],poteau:[pt(i=>{i.tube(0,0,0,.17,8.6,7,ts,ct,.12);for(let t of[7.4,8.1]){i.boite(0,t,0,.12,.14,2.3,ts,ct);for(let e of[-1,-.5,.5,1])i.tube(0,t+.14,e,.05,.16,5,[.55,.75,.72],ct)}}),pt(i=>i.boite(0,0,0,.2,8.6,.2,ts,ct,.01).boite(0,7.6,0,.12,.2,2.2,ts,ct,.01)),170,1100],grillage:[pt(i=>{Af(i,5.12,2,2.25,.045,Xe),i.boite(0,2.17,0,5.12,.06,.06,Xe,ct,.01),i.quad([-2.56,.05,0],[2.56,.05,0],[2.56,2.2,0],[-2.56,2.2,0],[0,0,1],Xe,jh,1,[[0,0],[5.12,0],[5.12,2.2],[0,2.2]])}),pt(i=>i.quad([-2.56,0,0],[2.56,0,0],[2.56,2.2,0],[-2.56,2.2,0],[0,0,1],Xe,jh,1,[[0,0],[5.12,0],[5.12,2.2],[0,2.2]])),120,460],cloture:[pt(i=>{for(let t=0;t<4;t++)i.boite(-2.5+t*1.66,0,0,.16,1.25,.16,[1,1,1],wt,.03);for(let t of[.42,.88])i.boite(0,t,.1,5.1,.15,.06,[.94,.94,.94],wt,.02)}),pt(i=>{i.boite(0,.82,0,5.1,.2,.08,[1,1,1],wt,.01).boite(0,.4,0,5.1,.16,.08,[1,1,1],wt,.01);for(let t of[-2.4,0,2.4])i.boite(t,0,0,.16,1.2,.16,[1,1,1],wt,.01)}),100,650],rambarde:[pt(i=>{Af(i,4.9,4,1.05,.04,[.75,.75,.78]);for(let t of[.5,1.02])i.boite(0,t,0,5,.07,.07,[1,1,1],wt,.02)}),pt(i=>i.boite(0,.95,0,5,.12,.08,[1,1,1],wt,.01).boite(0,.45,0,5,.07,.06,[1,1,1],wt,.01)),90,420],haie:[pt(i=>{let t=Ve(3);for(let e=0;e<9;e++)vs(i,-2.1+e*.53,.62+t()*.06,(t()-.5)*.16,.56+t()*.06,1,t,1.02)}),pt(i=>i.boite(0,0,0,5,1.2,1,[1,1,1],Do,.25)),110,900],buisson:[pt(i=>{let t=Ve(15);for(let[e,n,s,r]of[[0,.62,0,.78],[.72,.46,.2,.56],[-.66,.44,.34,.58],[-.14,.4,-.7,.56],[.42,.36,.74,.48]])vs(i,e,n,s,r,2,t)}),pt(i=>{let t=Ve(15);vs(i,0,.6,0,.9,1,t),vs(i,.6,.4,.3,.6,0,t)}),90,1300],tente:[pt(i=>{i.profil([[-1.9,0],[1.9,0],[0,2.25]],4.2,[1,1,1],wt),i.quad([0,0,2.115],[.9,0,2.115],[.02,1.75,2.115],[0,1.75,2.115],[0,0,1],[.12,.1,.1],ct).quad([-.9,0,2.115],[0,0,2.115],[0,1.75,2.115],[-.02,1.75,2.115],[0,0,1],[.12,.1,.1],ct),i.boite(0,2.2,0,.09,.09,4.4,[.85,.85,.85],wt,.02)}),pt(i=>i.profil([[-1.9,0],[1.9,0],[0,2.25]],4.2,[1,1,1],wt)),110,1e3],auvent:[pt(i=>{for(let[n,s]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])i.tube(n,0,s,.05,2.3,6,Xe,ct);let t=[0,3.15,0],e=[[-1.8,2.25,-1.8],[1.8,2.25,-1.8],[1.8,2.25,1.8],[-1.8,2.25,1.8]];e.forEach((n,s)=>{let r=e[(s+1)%4],o=vn((n[0]+r[0])/2,2,(n[2]+r[2])/2);i.tri(r,n,t,o,o,o,s%2?[1,1,1]:[.94,.94,.94],wt),i.quad([r[0],1.98,r[2]],[n[0],1.98,n[2]],n,r,vn(o[0],0,o[2]),Pr,ct)})}),pt(i=>i.tube(0,2.1,0,2.3,1,4,[1,1,1],wt,.05)),110,900],table:[pt(i=>{i.boite(0,.72,0,1.9,.07,.8,ai,ct,.02);for(let t of[.72,-.72])i.boite(0,.42,t,1.9,.06,.28,ai,ct,.02);for(let t of[-.65,.65])for(let e of[1,-1])i.va(t,0,e*.32,0,0,-e*.5).boite(0,0,0,.08,.82,.08,ts,ct,.02).fin()}),pt(i=>i.boite(0,.66,0,1.9,.12,.8,ai,ct,.01).boite(0,.38,0,1.9,.08,1.7,ai,ct,.01)),60,330],banc:[pt(i=>{i.boite(0,.42,0,1.7,.07,.42,ai,ct,.02),i.boite(0,.62,-.22,1.7,.34,.06,ai,ct,.02);for(let t of[-.7,.7])i.boite(t,0,-.02,.08,.44,.4,Oi,ct,.02)}),pt(i=>i.boite(0,.3,0,1.7,.2,.42,ai,ct,.01).boite(0,.5,-.2,1.7,.4,.06,ai,ct,.01)),50,280],foin:[pt(i=>{i.va(0,.72,0,0,Math.PI/2).tube(0,-.7,0,.72,1.4,14,[.93,.76,.36],ct);for(let t of[-.4,0,.4])i.tube(0,t-.02,0,.735,.05,14,[.72,.55,.25],ct,.735,0);i.quad([0,-.701,0],[0,-.701,0],[0,-.701,0],[0,-.701,0],[0,-1,0],[.8,.63,.28],ct);for(let t=0;t<14;t++){let e=t/14*6.283,n=(t+1)/14*6.283,s=[0,-1,0];i.tri([0,-.7,0],[Math.cos(e)*.72,-.7,Math.sin(e)*.72],[Math.cos(n)*.72,-.7,Math.sin(n)*.72],s,s,s,[.8,.63,.28],ct)}i.fin()}),pt(i=>i.boite(0,0,0,1.4,1.4,1.4,[.93,.76,.36],ct,.35)),80,800],benne:[pt(i=>{i.profil([[-1,.15],[1,.15],[1.12,1.25],[-1.12,1.25]],1.3,[1,1,1],wt),i.va(-.02,1.24,0,0,.05).boite(0,0,0,2.28,.07,1.36,[.2,.21,.23],ct,.02).fin();for(let t of[-.6,0,.6])for(let e of[.66,-.66])i.boite(t,.25,e,.08,.9,.05,[.85,.85,.85],wt,.01)}),pt(i=>i.boite(0,.1,0,2.1,1.2,1.3,[1,1,1],wt,.05)),70,450],cuve:[pt(i=>{i.tube(0,.5,0,1.6,4.2,18,[1,1,1],wt,1.6,0).tube(0,4.7,0,1.6,.55,18,[1,1,1],wt,.5);for(let t of[1.2,2.6,4])i.tube(0,t,0,1.63,.1,18,Xe,ct,1.63,0);for(let t of[.6,2.2,3.8,5.4])i.boite(Math.cos(t)*1.3,0,Math.sin(t)*1.3,.2,.6,.2,Xe,ct);for(let t=0;t<10;t++)i.boite(1.68,.7+t*.42,0,.05,.05,.5,Xe,ct,.01)}),pt(i=>i.tube(0,0,0,1.6,5,9,[1,1,1],wt,1.5)),150,2e3],foodtruck:[pt(i=>{i.boite(-.5,.55,0,4.6,2.35,2.2,[1,1,1],wt,.14),i.profil([[1.7,.55],[2.95,.55],[3,1.25],[2.6,1.45],[2.1,2.45],[1.7,2.5]],2.1,[1,1,1],wt,.03),i.va(2.4,1.5,0,0,.46).boite(0,0,0,.06,.95,1.8,[.16,.22,.3],wn,.01).fin(),i.boite(-.6,1.45,1.1,2.6,.95,.06,[.2,.16,.14],ct,.01),i.va(-.6,2.42,1.12,0,0,.35).boite(0,0,.5,2.8,.06,1,[.92,.3,.25],ct,.01).fin(),i.boite(-.6,1.35,1.25,2.8,.07,.35,Xe,ct,.01);for(let t of[2,-1.9])for(let e of[.95,-.95])i.roue(t,e,.42,.28)}),pt(i=>i.boite(0,.4,0,5.8,2.4,2.2,[1,1,1],wt,.14).boite(-.6,1.4,0,2.6,1,2.26,[.2,.16,.14],ct,.01)),140,1500],statue:[pt(i=>{i.boite(0,0,0,1.7,.5,1.7,[1,1,1],wt),i.boite(0,.5,0,1.25,.75,1.25,[.95,.95,.95],wt),i.tube(0,1.25,0,.42,1.1,10,[1,1,1],wt,.3).tube(0,2.3,0,.36,.85,10,[1,1,1],wt,.46);let t=Ve(9);i.va(0,3.5,0),vs(i,0,0,0,.32,1,t,1.1),i.fin(),i.S.forEach((e,n)=>{e===Do&&(i.S[n]=wt)})}),pt(i=>i.boite(0,0,0,1.5,1.2,1.5,[1,1,1],wt).boite(0,1.2,0,.8,2.4,.8,[1,1,1],wt,.2)),110,1e3],sucre:[pt(i=>{let t=[];for(let e=0;e<=13;e++){let n=e/13;t.push(n<.62?[0,n/.62*2.5]:[.55-Math.cos((n-.62)/.38*3.3)*.55,2.5+Math.sin((n-.62)/.38*3.3)*.55])}for(let e=0;e<13;e++){let[n,s]=[t[e],t[e+1]],r=Math.hypot(s[0]-n[0],s[1]-n[1]);i.va(n[0],n[1],0,0,-Math.atan2(s[0]-n[0],s[1]-n[1])).tube(0,0,0,.17,r+.04,8,e%2?[.9,.16,.18]:Pr,ct).fin()}}),pt(i=>i.boite(0,0,0,.3,2.9,.3,[.95,.5,.5],ct).boite(.5,2.8,0,1.2,.3,.3,[.95,.5,.5],ct)),90,650],fete:[pt(i=>{let t=Ve(21);i.tube(0,0,0,.28,1,7,ts,ct,.2);for(let e=0;e<5;e++){let n=2.3-e*.43;i.tube(0,.8+e*1.15,0,n,1.75,12,[.16,.42,.24],Do,n*.25,0)}for(let e=0;e<26;e++){let n=e/26,s=2.2-n*1.85,r=e*2.4;i.va(Math.cos(r)*s*.86,1.15+n*5,Math.sin(r)*s*.86).boite(0,0,0,.22,.22,.22,[[1,.82,.3],[.95,.25,.25],[.3,.65,1]][e%3],Ir,.06).fin()}i.boite(0,6.6,0,.5,.5,.12,[1,.85,.3],Ir,.1)}),pt(i=>i.tube(0,.6,0,2.2,6,7,[.16,.42,.24],Do,.1)),150,1700],cactus:[pt(i=>{let t=[.36,.56,.32],e=(n,s,r,o,a)=>{i.tube(n,r,s,a,o,9,t,ct,a*.96,0).tube(n,r+o,s,a*.96,a*.7,9,t.map(l=>l*1.1),ct,a*.3)};e(0,0,0,3,.32);for(let[n,s,r]of[[1,1.1,1.1],[-1,1.6,.85]])i.va(0,s,0,0,-n*1.5708).tube(0,0,0,.2,.75,8,t,ct).fin(),e(n*.75,0,s-.1,r,.2)}),pt(i=>i.boite(0,0,0,.55,3.2,.55,[.36,.56,.32],ct,.12).boite(0,1.2,0,1.9,.4,.4,[.36,.56,.32],ct,.1)),110,900],joshua:[pt(i=>{let t=Ve(33),e=[.5,.4,.3],n=(s,r,o,a,l,c,u,h)=>{let d=Math.cos(a)*Math.sin(l),p=Math.cos(l),f=Math.sin(a)*Math.sin(l);i.pile.push(i.m.clone()),i.m.multiply(new pe().compose(new P(s,r,o),new We().setFromUnitVectors(new P(0,1,0),new P(d,p,f)),new P(1,1,1))),i.tube(0,0,0,u,c,6,e,ct,u*.78),i.fin();let M=[s+d*c,r+p*c,o+f*c];if(h>1)return vs(i,M[0],M[1]+.15,M[2],.52+t()*.14,1,t,.8);for(let g=0;g<2+(h===0?1:0);g++)n(...M,a+g*2.2+t(),.35+t()*.5,c*.72,u*.75,h+1)};n(0,-.1,0,0,.08,2,.26,0)}),pt(i=>{let t=Ve(33);i.boite(0,0,0,.4,2.6,.4,[.5,.4,.3],ct);for(let[e,n,s]of[[.8,3.6,.3],[-.8,3.4,.5],[.1,4.2,-.8],[-.2,3.2,-.2]])vs(i,e,n,s,.8,0,t)}),120,1500],mort:[pt(i=>{let t=[.44,.36,.3],e=Ve(5),n=(s,r,o,a,l,c,u,h)=>{let d=Math.cos(a)*Math.sin(l),p=Math.cos(l),f=Math.sin(a)*Math.sin(l);i.pile.push(i.m.clone()),i.m.multiply(new pe().compose(new P(s,r,o),new We().setFromUnitVectors(new P(0,1,0),new P(d,p,f)),new P(1,1,1))),i.tube(0,0,0,u,c,6,t,ct,u*.6),i.fin();let M=[s+d*c,r+p*c,o+f*c];if(!(h>2))for(let g=0;g<3-(h>1?1:0);g++)n(...M,a+g*2.1+e(),.4+e()*.5,c*.66,u*.58,h+1)};n(0,-.1,0,0,.06,2.3,.24,0)}),pt(i=>i.boite(0,0,0,.3,3.4,.3,[.44,.36,.3],ct).boite(.3,3,0,2,.16,.16,[.44,.36,.3],ct)),100,900],gravats:[pt(i=>{let t=Ve(17);for(let e=0;e<9;e++){let n=e*2.4,s=Math.sqrt(e)*.42;i.va(Math.cos(n)*s,-.05,Math.sin(n)*s,t()*6,t()*.7-.35,t()*.7-.35).boite(0,0,0,.5+t()*.6,.3+t()*.4,.4+t()*.4,[1,1,1],wt,.06).fin()}}),pt(i=>i.boite(0,-.1,0,2,.7,1.8,[1,1,1],wt,.3)),70,480],dino:[pt(i=>{let t=Ve(8),e=[1,1,1];i.va(0,1.9,0);for(let[n,s,r,o,a]of[[0,.1,0,1.25,.86],[-1.2,0,0,1.05,.8],[1.25,.15,0,1,.85],[2.25,.3,0,.72,.9]])vs(i,n,s,r,o,2,t,a);i.fin(),i.S.forEach((n,s)=>{i.S[s]=wt});for(let[n,s]of[[-1.3,.7],[-1.3,-.7],[1.1,.7],[1.1,-.7]])i.tube(n,0,s,.34,1.6,9,e,wt,.42);i.va(-1.9,1.8,0,0,1.9).tube(0,0,0,.5,2.4,9,e,wt,.06).fin(),i.va(1.95,2.35,0,0,.35).tube(0,0,0,.9,.16,12,[.86,.8,.72],wt,1.05).fin();for(let n of[.35,-.35])i.va(2.45,2.65,n,0,-.9).tube(0,0,0,.12,1,7,Pr,ct,.01).fin();i.va(2.95,2.35,0,0,-.7).tube(0,0,0,.1,.42,7,Pr,ct,.01).fin()}),pt(i=>i.boite(0,.6,0,4.4,2,1.8,[1,1,1],wt,.5)),130,1400],clim:[pt(i=>{i.boite(0,0,0,2.1,1.05,1.5,[.78,.8,.83],ct,.06),i.tube(0,1.05,0,.55,.12,12,[.35,.37,.4],ct).tube(0,1.1,0,.42,.09,10,[.16,.17,.19],ct);for(let t of[.76,-.76])for(let e=0;e<4;e++)i.boite(0,.2+e*.19,t,1.7,.07,.03,[.45,.47,.5],ct,.01)}),pt(i=>i.boite(0,0,0,2.1,1.1,1.5,[.78,.8,.83],ct,.05)),90,900],bouche:[pt(i=>{i.tube(0,0,0,.32,1,9,Xe,ct).tube(0,1,0,.5,.28,9,Xe,ct,.2),i.boite(1.1,0,.2,.7,.5,.7,[.6,.62,.66],ct,.04)}),pt(i=>i.boite(0,0,0,.6,1.2,.6,Xe,ct,.05)),80,600],verriere:[pt(i=>{i.boite(0,0,0,2.6,.35,1.8,[.85,.86,.88],ct,.04),i.profil([[-1.2,.35],[1.2,.35],[0,.95]],1.6,[.42,.62,.78],wn)}),pt(i=>i.boite(0,0,0,2.6,.7,1.8,[.42,.62,.78],wn,.2)),90,800],edicule:[pt(i=>{i.boite(0,0,0,3,2.5,2.6,[1,1,1],wt,.04),i.boite(0,2.45,0,3.3,.16,2.9,[.86,.86,.86],wt,.03),i.boite(1.51,0,0,.06,2.05,.98,[.4,.3,.24],ct,.01),i.boite(1.56,.95,.34,.05,.06,.12,Xe,ct,.01)}),pt(i=>i.boite(0,0,0,3,2.6,2.6,[1,1,1],wt,.04)),120,1500],cheminee:[pt(i=>{i.boite(0,0,0,.85,3.6,.85,[1,1,1],wt,.03),i.boite(0,3.5,0,1.05,.18,1.05,[.85,.85,.85],wt,.03),i.tube(0,3.65,0,.2,.35,7,[.45,.3,.24],ct)}),pt(i=>i.boite(0,0,0,.9,3.7,.9,[1,1,1],wt,.03)),120,1200],rail:[pt(i=>{for(let t=0;t<7;t++)i.boite(-2.2+t*.73,0,0,.22,.1,1.7,ts,ct,.02);for(let t of[.55,-.55])i.boite(0,.1,t,5.1,.12,.08,Xe,ct,.02)}),pt(i=>{i.boite(0,0,0,5,.06,1.6,ts,ct,.01);for(let t of[.55,-.55])i.boite(0,.06,t,5.1,.12,.1,Xe,ct,.01)}),60,420],wagon:[pt(i=>{i.profil([[-.75,.45],[.75,.45],[.98,1.3],[-.98,1.3]],1.15,[.42,.44,.48],ct),i.boite(0,1.24,0,1.75,.05,.98,[.16,.14,.13],ct,.01);for(let t of[.5,-.5])for(let e of[.5,-.5])i.roue(t,e,.24,.1);i.boite(0,.3,0,1.5,.16,.9,ts,ct,.02)}),pt(i=>i.boite(0,.2,0,1.8,1.1,1.15,[.42,.44,.48],ct,.05)),60,380],echaf:[pt(i=>{let t=[1,1,1];for(let e of[-2.3,2.3])for(let n of[-.75,.75])i.boite(e,0,n,.1,4.2,.1,t,wt,.01);for(let e of[2,4])i.boite(0,e,0,4.9,.09,1.7,ai,ct,.01);for(let e of[.75,-.75])for(let n of[.1,2.1])i.va(0,n,e,0,.4).boite(0,.9,0,4.7,.07,.06,t,wt,.01).fin()}),pt(i=>{for(let t of[-2.3,2.3])i.boite(t,0,0,.12,4.2,1.6,[1,1,1],jh,.01);i.boite(0,4,0,4.9,.1,1.7,ai,ct,.01).boite(0,2,0,4.9,.1,1.7,ai,ct,.01)}),90,700],tapis:[pt(i=>{i.boite(0,.85,0,5.1,.16,1.5,[.2,.2,.22],ct,.05);for(let t of[.8,-.8])i.boite(0,.78,t,5.1,.32,.1,[1,1,1],wt,.02);for(let t of[-2,0,2])for(let e of[.65,-.65])i.boite(t,0,e,.14,.82,.14,Xe,ct,.01)}),pt(i=>i.boite(0,.7,0,5.1,.35,1.7,[1,1,1],wt,.02)),70,420],bananeG:[pt(i=>{for(let e=0;e<9;e++){let n=-.95+e*1.9/9,s=-.95+(e+1)*1.9/9,r=3.1,o=h=>[Math.sin(h)*r,3.5-Math.cos(h)*r],a=o(n),l=o(s),c=h=>.62*Math.sqrt(Math.max(.05,1-(h/1.02)**2)),u=Math.hypot(l[0]-a[0],l[1]-a[1]);i.va(a[0],a[1],0,0,-Math.atan2(l[0]-a[0],l[1]-a[1])).tube(0,0,0,c(n),u,6,e===0||e===8?[.45,.36,.16]:[1,.84,.26],ct,c(s),0).fin()}}),pt(i=>i.boite(0,.2,0,3.4,1,1,[1,.84,.26],ct,.3).boite(2,.7,0,.8,1.4,.8,[1,.84,.26],ct,.2).boite(-2,.7,0,.8,1.4,.8,[1,.84,.26],ct,.2)),110,900],mur:[pt(i=>i.boite(0,0,0,5,2.4,.35,[1,1,1],wt,.05)),pt(i=>i.boite(0,0,0,5,2.4,.35,[1,1,1],wt,.01)),60,700]},Cf={falaise:pt(i=>{let t=Ve(41);for(let e=0;e<3;e++)xn(i,t,{w:[.55,.9+t()*.4,.42],fin:0,n:6,x:-.65+e*.65})}),roc0:pt(i=>xn(i,Ve(11),{w:[1,.72,.86],fin:0})),roc1:pt(i=>xn(i,Ve(29),{w:[1,.62,.95],n:8,fin:0})),roc2:pt(i=>xn(i,Ve(53),{w:[.86,.95,.92],n:6,fin:0})),amas:pt(i=>xn(i,Ve(7),{w:[.7,.4,.65],fin:0}))};function Pf({U:i,COM:t,sur:e,enM:n,tel:s,logiciel:r},o){var A;let a=new en,l=/^(roc|falaise|amas|conteneur|remorque|cuve|camion|bus|campingcar|foodtruck|voiture|pickup|buisson|haie|cactus|joshua|fete|dino|tente|auvent|bateau|mort|tracteur)/,c=r||s,u=new ze({uniforms:i,defines:r?{}:{FIN:1},side:nn,vertexShader:t+`attribute vec3 teinte;attribute float sorte,occ;attribute vec2 tex;attribute vec4 ic;varying vec3 vN,vC,vI;varying vec2 vT;varying float vS,vO;varying float vB;uniform vec3 uCible;uniform float uVoir;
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
c*=lu*mix(.62,1.,vO);if(vS>2.5&&vS<3.5)gl_FragColor=vec4(loin(mix(c*uTe,c,uNuit),d),1.);else gl_FragColor=vec4(loin(c*uTe,d),1.);}`}),h={};for(let y of o)Rf[y[0]]&&(!c||l.test(y[0]))&&(h[A=y[0]]??(h[A]=[])).push(y);let d=[],p=new We,f=new ni,M=new pe,g=new P,m=new P,x=new se;for(let y in h){let[_,b,I,R]=Rf[y],D=h[y],O=D.map(([,W,$,V,K=0,q,Z=1,at=0,vt=0],Zt)=>{let[Q,lt]=n(W,$),ht=e(Q,lt),At=/^(roc|falaise|amas)/.test(y),ut=V*(At?.55:1),Xt=0,ae=0;if(!At&&!/lampadaire|poteau|cactus|joshua|fete|cuve|statue|mort|clim|bouche|verriere|edicule|cheminee/.test(y)){let qt=(e(Q+1.2,lt)-e(Q-1.2,lt))/2.4,Le=(e(Q,lt+1.2)-e(Q,lt-1.2))/(2*1.2);Xt=Math.atan(Math.max(-.45,Math.min(.45,Le))),ae=-Math.atan(Math.max(-.45,Math.min(.45,qt)))}At&&(ht-=V*.16),p.setFromEuler(f.set(-0,0,0));let Vt=new We().setFromEuler(new ni(-Xt,0,-ae)),xe=new We().setFromAxisAngle(new P(0,1,0),K);return M.compose(g.set(Q,ht+at,lt),Vt.multiply(xe),m.set(V,V*Z,V)),x.set("#"+(q||"ffffff")),{x:Q,y:ht,z:lt,m:M.elements.slice(),c:[x.r,x.g,x.b,vt]}}),U=c?[Cf[y]?Cf[y]():b()]:[_(),b()],G=U.map(W=>{let $=new Ri(W,u,D.length);return W.setAttribute("ic",new Ai(new Float32Array(D.length*4),4)),$.count=0,$.frustumCulled=!1,a.add($),$});d.push({I:O,E:G,d1:I,d2:c?Math.min(y==="falaise"?900:/^roc/.test(y)?650:480,R):R})}let v=new P(1e9,0,0),S=1;return{g:a,sobre(){S=.45,v.set(1e9,0,0)},maj(y){if(!(v.distanceToSquared(y)<220)){v.copy(y);for(let{I:_,E:b,d1:I,d2:R}of d){let D=b.map(()=>0);for(let O of _){let U=Math.hypot(O.x-y.x,O.y-y.y,O.z-y.z);if(U>R*S&&(R<4e3||c))continue;let G=b.length>1&&U>I*S?1:0,W=b[G],$=D[G]++;W.instanceMatrix.array.set(O.m,$*16),W.geometry.attributes.ic.array.set(O.c,$*4)}b.forEach((O,U)=>{O.count=D[U],O.visible=D[U]>0,O.instanceMatrix.needsUpdate=O.geometry.attributes.ic.needsUpdate=!0})}}}}}var If=i=>()=>(i=i*16807%2147483647)/2147483647;function Lf({COM:i,UT:t,H:e,N:n,L:s,tel:r}){let o=new Cs(e,n,n,ji,On);o.needsUpdate=!0;let a=i+`precision highp float;uniform sampler2D tH,tS1,tS2,tB,tI,tL,tA;uniform vec3 uSo,uCi,uPS,uPT,uPR,uPN;uniform vec2 uC;uniform float uNuit,uPas,uNb,uRay,uTrou,uL,uHa;varying vec3 vC;
float hh(vec2 p){p=(p+uL*.5)*(${n.toFixed(1)}/uL)-.5;p=clamp(p,0.,${(n-1.01).toFixed(2)});ivec2 i=ivec2(p);vec2 f=p-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 lum(vec3 a,float so,float ci){vec3 c=pow(max(a,0.),vec3(2.2))*(uSo*so+uCi*ci)*1.25*mix(vec3(1.),vec3(.50,.64,1.0),uNuit);c=c*(1.+c*.2)/(1.+c*.75)*.87;return pow(c,vec3(1./2.2));}
`,l=i+"varying vec3 vC;void main(){float d=distance(cameraPosition,vP);gl_FragColor=vec4(loin(vC,d),1.);}",c=`float n=uNb;vec2 g=vec2(mod(float(gl_InstanceID),n),floor(float(gl_InstanceID)/n))-n*.5;vec2 ce=floor(uC/uPas)+g,r=h2(ce),r2=h2(ce+71.7),w=(ce+r)*uPas;float dc=distance(w,uC),fo=(1.-smoothstep(uRay*.70,uRay,dc))*smoothstep(uTrou*.55,uTrou+.01,dc+.02);vec2 u=vec2(w.x/uL+.5,.5-w.y/uL);
gl_Position=vec4(2.,2.,2.,1.);vC=vec3(0.);vP=vec3(0.);if(fo<.02||abs(w.x)>uL*.49||abs(w.y)>uL*.49)return;vec3 a=textureLod(tS1,u,0.).rgb,b=textureLod(tS2,u,0.).rgb;float sd=(textureLod(tB,vec2(min(u.x*.5,.4995),u.y),0.).r-.5)*24.,ro=textureLod(tB,vec2(max(.5+u.x*.5,.5005),u.y),0.).r;if(sd>-.7||ro>.47)return;`,u=(S,A,y,_,b)=>{let I=[],R=[],D=If(b);for(let U=0;U<S;U++){let G=D()*6.28,W=Math.sqrt(D())*y,$=Math.cos(G)*W,V=Math.sin(G)*W,K=D()*6.28,q=Math.cos(K),Z=Math.sin(K),at=.55+D()*.6,vt=.18+D()*.42,Zt=_*(.75+D()*.5),Q=D(),lt=(ht,At)=>{let ut=vt*ht*ht,Xt=Zt*(1-Math.pow(ht,1.8))*At;I.push($+q*ut-Z*Xt,at*ht*(1-vt*.22*ht),V+Z*ut+q*Xt),R.push(ht,Q)};for(let ht=0;ht<A;ht++){let At=ht/A,ut=(ht+1)/A;lt(At,-1),lt(At,1),lt(ut,1),ht<A-1&&(lt(At,-1),lt(ut,1),lt(ut,-1))}}let O=new fs;return O.setAttribute("position",new ie(I,3)),O.setAttribute("t",new ie(R,2)),O},h=(S,A,y,_)=>{S.instanceCount=y.nb*y.nb;let b={...t,tH:{value:o},uC:{value:new Ot},uPas:{value:y.pas},uNb:{value:y.nb},uRay:{value:y.pas*y.nb*.49},uTrou:{value:y.trou||0},uHa:{value:y.ha||1}},I=new Pe(S,new ze({uniforms:b,defines:{FIN:1},vertexShader:a+A,fragmentShader:l,side:_?nn:oi}));return I.frustumCulled=!1,I.userData.u=b,I},d=`attribute vec2 t;void main(){${c}
float he=max(0.,1.-a.r-a.g-a.b-b.r-b.g-b.b),k=smoothstep(.40,.80,he+(r2.x-.5)*.45);bool sec=false;if(k<.05){if(a.g>.75&&r2.y>.965){k=.85;sec=true;}else if(a.r>.8&&r2.y>.988){k=.8;sec=true;}else return;}
float y=hh(w),mo=.62+.55*fract(sin(dot(floor(w*.11),vec2(12.9,78.2)))*43758.5)*.5+.35*sin(w.x*.09+sin(w.y*.13)*2.)*sin(w.y*.07)+.12,s=(.70+r2.x*.65)*k*fo*clamp(mo,.45,1.35)*uHa,an=r.x*6.283,c=cos(an),q=sin(an);vec3 p=position*vec3(1.,s,1.);p.xz*=mix(.6,1.,k*fo)*mix(1.,uHa,.55);p.xz=mat2(c,q,-q,c)*p.xz;float vent=sin(uT*1.7+w.x*.21+w.y*.17+r.x*2.)*.5+sin(uT*3.1+w.x*.6)*.2;p.xz+=vec2(.9,.55)*vent*t.x*t.x*.13*s;vP=vec3(w.x+p.x,y+p.y-.02,w.y+p.z);
vec3 ti=textureLod(tI,u,0.).rgb;float so=textureLod(tL,u,0.).r,ci=textureLod(tA,u,1.).r*1.2;{float nl=max(uSol.y,.1),vi=clamp(so/nl,0.,1.);so=smoothstep(.24,.70,vi)*nl;}vec3 co=ti*vec3(.88,.94,.95)*mix(vec3(1.10,1.0,.72),vec3(.84,1.03,.86),r2.y*.6+t.y*.4);if(sec)co=vec3(.78,.66,.38)*(.85+.3*t.y);co*=mix(.66,1.34,t.x);co=mix(co,co*vec3(1.16,1.1,.8),t.x*t.x*.5);if(!sec&&r2.x>.972&&t.x>.7&&t.y>.55){float f=fract(r2.y*7.3);co=f<.35?vec3(.98,.97,.93):f<.6?vec3(1.,.83,.25):f<.8?vec3(.95,.52,.70):vec3(.66,.56,.98);}
vC=lum(co,so*(.90+.34*t.x),ci*(.80+.35*t.x));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,p=`void main(){${c}
float k=max(max(a.b*.55,b.r*.75),max(a.g*.16,a.r*.07));if(r2.x>k*.62)return;float s=mix(.035,.30,pow(r2.y,5.))*fo,an=r.y*6.283,c=cos(an),q=sin(an);vec3 p=position*vec3(1.,.62,.8)*s;p.xz=mat2(c,q,-q,c)*p.xz;vec3 nn=normal*vec3(1.,1.4,1.2);nn.xz=mat2(c,q,-q,c)*nn.xz;nn=normalize(nn);vP=vec3(w.x,hh(w),w.y)+p+vec3(0.,s*.12,0.);
float so=textureLod(tL,u,0.).r,ci=textureLod(tA,u,1.).r*1.2;vec3 co=uPR*mix(.75,1.2,r.x);if(a.r>.5)co=mix(co,uPN,smoothstep(.2,.7,nn.y));co=mix(co,co*mix(vec3(1.),uPT/uPR,.35),step(.4,a.b));vC=lum(co,so*(.15+1.1*max(dot(nn,uSol),0.)),ci*(.55+.5*nn.y));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,f=new en,M=h(u(10,2,.33,.016,77),d,{pas:.42,nb:r?84:150,ha:.52},1),g=h(u(8,1,.85,.05,31),d,{pas:1.25,nb:r?92:176,trou:r?14:24,ha:.6},1),m=new Pi(1,0);{let S=m.attributes.position,A=If(5),y={};for(let _=0;_<S.count;_++){let b=[S.getX(_),S.getY(_),S.getZ(_)].map(R=>R.toFixed(2)).join(),I=y[b]||(y[b]=.78+A()*.4);S.setXYZ(_,S.getX(_)*I,S.getY(_)*I,S.getZ(_)*I)}m.computeVertexNormals()}let x=new fs;x.setAttribute("position",m.attributes.position),x.setAttribute("normal",m.attributes.normal);let v=h(x,p,{pas:1.15,nb:r?50:112},0);return f.add(M,g,v),f.visible=!1,{g:f,haut:o,A:M,B:g,Cc:v,maj(S,A,y){let _=y<260;if(f.visible=_,!_)return;let b=A.x-S.x,I=A.z-S.z,R=Math.hypot(b,I)||1;for(let D of[M,g,v]){let O=D.userData.u.uRay.value,U=Math.min(R,O*.62+y*.35);D.userData.u.uC.value.set(S.x+b/R*U,S.z+I/R*U)}M.visible=y<60,v.visible=y<90}}}_e.enabled=!1;var Nf={jour:{s:["#fff1d8",1.75],c:["#a9c4ea",.72],te:[1,1,1],az:2.35,el:.82,brume:"#cfe3f5",haut:"#5b9be0",sol:"#fff6e2",nuit:0,dens:2e-4},soir:{s:["#ffb070",2.35],c:["#9583c0",.8],te:[.98,.74,.7],az:3.75,el:.17,brume:"#f2b59a",haut:"#5a5596",sol:"#ffd0a0",nuit:.1,dens:24e-5},nuit:{s:["#9fb8ff",.95],c:["#4458a0",.85],te:[.24,.31,.58],az:2.6,el:.62,brume:"#1d2c5e",haut:"#070d26",sol:"#b9caff",nuit:1,dens:24e-5}},Lr=`uniform vec3 uBrume,uMer,uSolC,uSol;uniform float uT,uDens;uniform sampler2D tN;varying vec3 vP;
vec3 loin(vec3 c,float d){float x=d*uDens;return mix(c,uBrume,1.-exp(-x*sqrt(x)));}
vec3 vague(vec3 c,float d,vec3 v){
#ifdef FIN
vec2 q=vP.xz;float t=uT;vec2 q2=mat2(.8,-.6,.6,.8)*q;float a=mix(texture2D(tN,q*.0062+vec2(t*.006,t*.004)).r+texture2D(tN,q2*.021-vec2(t*.011,-t*.007)).g,texture2D(tN,q2*.00173+t*.001).r+texture2D(tN,q*.00091).g,smoothstep(500.,2200.,d))-1.;a*=1.-.5*smoothstep(900.,3000.,d);float k=1.-smoothstep(300.,3600.,d)*.75;c*=1.+a*.42*k;vec3 r=reflect(-uSol,normalize(vec3(a*.55,1.,a*.4)));float s=max(dot(r,v),0.);c+=uSolC*(pow(s,40.)*.5+smoothstep(.34,.6,a)*.12*(1.-smoothstep(250.,1100.,d)))*k;
#endif
return c;}`,mv=18,Df=null;function gv(i,t){let e=Math.round(Math.sqrt(t.H.length)),n=t.M,s=2048*n,r=s/e,o=t.H,a=-1.5,l=t.tel,c=(T,L)=>{let B=Math.max(0,Math.min(e-1.001,(T+s/2)/r-.5)),k=Math.max(0,Math.min(e-1.001,(L+s/2)/r-.5)),H=B|0,X=k|0,et=B-H,ot=k-X;return(o[X*e+H]*(1-et)+o[X*e+H+1]*et)*(1-ot)+(o[(X+1)*e+H]*(1-et)+o[(X+1)*e+H+1]*et)*ot},u=(T,L)=>Math.max(c(T,L),a),h=(T,L)=>[(T-1024)*n,(L-1024)*n],d=!1,p=Df||"";if(!p){let T=document.createElement("canvas").getContext("webgl2");if(!T)throw new Error("webgl");let L=T.getExtension("WEBGL_debug_renderer_info");p=Df=String(T.getParameter(L?L.UNMASKED_RENDERER_WEBGL:T.RENDERER)),T.getExtension("WEBGL_lose_context")?.loseContext()}d=t.leger??/swiftshader|llvmpipe|software|basic render/i.test(p);let f=new Jl({antialias:!d&&!l,powerPreference:"high-performance",stencil:!1}),M=d?.62:Math.min(devicePixelRatio||1,l?1.5:1.25),g=M;f.setPixelRatio(g),f.outputColorSpace=As,f.domElement.className="c3d",i.append(f.domElement);let m=!1;f.domElement.addEventListener("webglcontextlost",T=>{T.preventDefault(),m||(pn=!1,t.perdu?.())});let x=new Jr,v=new Nn(46,1,2,12e3),S=new po,A=d?{}:{FIN:1},y={uBrume:{value:new se},uHaut:{value:new se},uMer:{value:new se},uSolC:{value:new se},uSol:{value:new P},uT:{value:0},uDens:{value:2e-4},uNuit:{value:0},uTe:{value:new P(1,1,1)},uVoir:{value:1},uCible:{value:new P},uL:{value:s},tC:{value:null},tN:{value:null},tF:{value:null},tD:{value:null},tL:{value:null},uSo:{value:new P},uCi:{value:new P},uMat:{value:0}};if(!d)for(let[T,L]of[["tN",t.grain],["tF",t.feuilles],["tD",t.detail]])y[T].value=S.load(L,B=>{B.wrapS=B.wrapT=ls,B.generateMipmaps=!0,B.anisotropy=4,Nt()});let _=new en,b=64,I=e/b,R=[];{let T=(H,X)=>o[Math.min(e-1,Math.max(0,X))*e+Math.min(e-1,Math.max(0,H))],L=b+1,B={},k=H=>{if(B[H])return B[H];let X=[],et=(yt,Ft,Et,Lt)=>X.push(yt,Ft,Et,Ft,Lt,Et);for(let yt=0;yt<b;yt+=H)for(let Ft=0;Ft<b;Ft+=H){let Et=yt*L+Ft;et(Et,Et+H*L,Et+H,Et+H*L+H)}let ot=L*L;for(let yt=0;yt<4;yt++)for(let Ft=0;Ft<b;Ft+=H){let Et=Ye=>yt===0?Ye:yt===1?b*L+Ye:yt===2?Ye*L:Ye*L+b,Lt=Et(Ft),qe=Et(Ft+H),Ue=ot+yt*L+Ft,hn=Ue+H;yt===0||yt===3?et(Lt,qe,Ue,hn):et(qe,Lt,hn,Ue)}return B[H]=new mn(new Uint16Array(X),1)};for(let H=0;H<I;H++)for(let X=0;X<I;X++){let et=-1e9,ot=1e9;for(let Ee=0;Ee<=b;Ee+=2)for(let ci=0;ci<=b;ci+=2){let Vo=T(X*b+ci,H*b+Ee);et=Math.max(et,Vo),ot=Math.min(ot,Vo)}let yt=new Float32Array((L*L+4*L)*3),Ft=new Int8Array((L*L+4*L)*3),Et=Ee=>(Ee+.5)*r-s/2,Lt=0,qe=(Ee,ci,Vo)=>{let Ms=X*b+Ee,Gs=H*b+ci,su=(T(Ms-1,Gs)-T(Ms+1,Gs))/(2*r),ru=(T(Ms,Gs-1)-T(Ms,Gs+1))/(2*r),uc=126/Math.hypot(su,1,ru);yt[Lt]=Et(Ms)-(Ms>e-1,0),yt[Lt+1]=T(Ms,Gs)-Vo,yt[Lt+2]=Et(Gs),Ft[Lt]=su*uc,Ft[Lt+1]=uc,Ft[Lt+2]=ru*uc,Lt+=3};for(let Ee=0;Ee<=b;Ee++)for(let ci=0;ci<=b;ci++)qe(ci,Ee,0);let Ue=Math.min(22,4+(et-ot)*.3);for(let Ee=0;Ee<=b;Ee++)qe(Ee,0,Ue);for(let Ee=0;Ee<=b;Ee++)qe(Ee,b,Ue);for(let Ee=0;Ee<=b;Ee++)qe(0,Ee,Ue);for(let Ee=0;Ee<=b;Ee++)qe(b,Ee,Ue);let hn=new Oe;hn.setAttribute("position",new mn(yt,3)),hn.setAttribute("normal",new mn(Ft,3,!0));let Ye=[Et(X*b+32),(et+ot)/2,Et(H*b+32)];hn.boundingSphere=new Pn(new P(...Ye),Math.hypot(r*33,r*33,(et-ot)/2+Ue)),hn.setIndex(k(8));let tn=new Pe(hn,null);tn.matrixAutoUpdate=!1,_.add(tn),R.push({q:tn,c:Ye,p:8,plat:et-ot<.02})}_.userData.range=H=>{let X=(d?.1:l?.45:1)*(n<1?.8:1);for(let et of R){let ot=Math.hypot(H.x-et.c[0],(H.y-et.c[1])*.8,H.z-et.c[2]),yt=et.plat?32:ot<330*X?1:ot<760*X?2:ot<2300*X?4:8;d?yt=Math.max(yt,8):l&&(yt=Math.max(yt,2)),yt!==et.p&&(et.p=yt,et.q.geometry.setIndex(k(yt)))}}}let D=t.mat&&!d?t.mat:null,O={...y},U=new ze({uniforms:O,defines:D?l?{FIN:1,MAT:1,LEGER:1}:{FIN:1,MAT:1}:A,vertexShader:"varying vec3 vP,vN;varying vec2 vU;uniform float uL;void main(){vP=position;vN=normal;vU=vec2(position.x/uL+.5,.5-position.z/uL);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Lr+`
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
vec3 S=uSol;float ndl=max(dot(N,S),0.);vec3 c=vec3(0.),nd=vec3(0.),x,n;float W[7];float ma=0.;vec3 K[7];vec3 P[7];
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
{vec3 hv=normalize(S+v);float sp=pow(max(dot(nf,hv),0.),24.)*so;c+=uSolC*sp*(.05+.10*wn+.07*rr)*(1.-wr*.6)*pr;if(wn>.3&&d<130.){vec2 e3=floor(q*17.);float gl=fract(sin(dot(e3,vec2(12.9,78.2)))*43758.5);gl=smoothstep(.965,1.,fract(gl+dot(v,vec3(3.1,1.7,2.3))*1.5));c+=uSolC*gl*.55*so*wn*(1.-smoothstep(30.,130.,d));}}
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
gl_FragColor=vec4(loin(c,d),1.);}`});if(_.traverse(T=>{T.isMesh&&(T.material=U)}),x.add(_),D){let T=B=>({value:new P(...B)}),L=t.palette;Object.assign(O,{tS1:{value:null},tS2:{value:null},tB:{value:null},tI:{value:null},tA:{value:null},tMa:{value:null},tCo:{value:null},tRe:{value:null},tMc:{value:null},uPN:T(L.neige),uPS:T(L.sable),uPT:T(L.terre),uPR:T(L.roche),uPD:T(L.dalle),uPG:T(L.route)})}let G=new Pe(new Ls(18e3,18e3).rotateX(-Math.PI/2),new ze({uniforms:y,defines:A,vertexShader:"varying vec3 vP;void main(){vP=position+vec3(0.,-1.9,0.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:Lr+"void main(){vec3 e=cameraPosition-vP;float d=length(e);vec3 c=vague(uMer,d,e/d);gl_FragColor=vec4(mix(loin(c,d),uBrume,smoothstep(2200.,7600.,d)),1.);}"}));G.renderOrder=1,G.frustumCulled=!1,x.add(G);let W=new Pe(new cs(9e3,24,14),new ze({uniforms:y,defines:A,side:Mn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:Lr+`uniform vec3 uHaut;uniform float uNuit;
void main(){vec3 d=normalize(vP);float y=max(d.y,0.);vec3 c=mix(uBrume,uHaut,sqrt(y));float s=max(dot(d,uSol),0.);c+=uSolC*(pow(s,700.)*.9+pow(s,16.)*.12);
#ifdef FIN
if(d.y>.03){vec2 q=d.xz/(d.y+.14);float n=smoothstep(.5,.78,texture2D(tN,q*.055+uT*.0004).b*.6+texture2D(tN,q*.16+uT*.0007).r*.4);c=mix(c,mix(uBrume,vec3(1.),.35*(1.-uNuit)),n*.5*smoothstep(.03,.22,d.y)*(1.-uNuit*.7));if(uNuit>.5){vec2 g=q*46.,f=fract(g)-.5;float e=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5);c+=vec3(.85,.92,1.)*step(.985,e)*smoothstep(.3,0.,length(f))*(1.-n);}}
#endif
gl_FragColor=vec4(c,1.);}`}));W.frustumCulled=!1,W.renderOrder=2,x.add(W);let $=null,V=0,K={},q=T=>new Promise((L,B)=>{let k=Nf[T],H=++V,X=ot=>{if(H!==V)return L();$=T,fe(T);for(let[yt,[Ft,Et]]of[["uSo",k.s],["uCi",k.c]]){let Lt=new se(Ft).convertSRGBToLinear();y[yt].value.set(Lt.r*Et,Lt.g*Et,Lt.b*Et)}y.tC.value=ot,y.uBrume.value.set(k.brume),y.uHaut.value.set(k.haut),y.uSolC.value.set(k.sol),y.uMer.value.set(t.mers[T]),y.uNuit.value=k.nuit,y.uDens.value=k.dens,y.uTe.value.set(...k.te),y.uSol.value.set(Math.sin(k.az)*Math.cos(k.el),Math.sin(k.el),Math.cos(k.az)*Math.cos(k.el)),Nt(),L()};if(K[T])return X(K[T]);let et=ot=>{ot.anisotropy=d?1:Math.min(8,f.capabilities.getMaxAnisotropy()),ot.generateMipmaps=!0,ot.minFilter=Kn,K[T]?.dispose(),K[T]=ot,f.initTexture(ot)};!F&&T!=="jour"&&!l&&!d&&S.load(t.img("jour"),ot=>{Be(ot.image),ot.dispose(),Nt()}),S.load(t.img(T),ot=>{T==="jour"&&Be(ot.image),et(ot),X(ot),!d&&!l&&f.capabilities.maxTextureSize>=8192&&S.load(t.img(T+"-hd"),yt=>{et(yt),$===T&&(y.tC.value=yt,Nt())})},void 0,()=>B(new Error("image")))}),Z={},at=d?90:170,vt={coffre:0,c100:1,baril:2,camion:3,cuve:4},Zt=null;S.load(t.icones,T=>{T.generateMipmaps=!0,T.minFilter=Kn,Zt=T;for(let L in Z)Z[L]&&(Z[L].i.material.uniforms.tI.value=T);Nt()});let Q=T=>{let L=new Oe,B=[],k=[];for(let[H,X]of T){let et=H.toNonIndexed(),ot=et.attributes.normal,yt=new se(X);B.push(...et.attributes.position.array);for(let Ft=0;Ft<ot.count;Ft++){let Et=.62+.42*Math.max(0,ot.getX(Ft)*.45+ot.getY(Ft)*.8+ot.getZ(Ft)*.38);k.push(yt.r*Et,yt.g*Et,yt.b*Et)}}return L.setAttribute("position",new ie(B,3)),L.setAttribute("color",new ie(k,3)),L},lt=(T,L,B,k,H,X)=>new Ci(T,L,B).translate(k,H,X),ht=(T,L,B,k=10)=>new gi(T,T,L,k).translate(0,B,0),At=(T,L)=>[[lt(1.5,.62,.95,0,.31,0),T],[new gi(.475,.475,1.5,8,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(0,.62,0),T],[lt(.14,.72,1.03,-.5,.34,0),L],[lt(.14,.72,1.03,.5,.34,0),L],[lt(.3,.34,.1,0,.6,.5),L]],ut={coffre:()=>At("#b5762c","#ffd34d"),c100:()=>At("#e0a22a","#fff3bd"),baril:()=>[[ht(.5,1.3,.65),"#2f7fd0"],[ht(.55,.13,.3),"#8fe6ff"],[ht(.55,.13,1),"#8fe6ff"]],camion:()=>[[new gi(.6,.6,2.6,10).rotateZ(Math.PI/2).translate(-.3,1,0),"#1fa9c4"],[lt(.9,1.1,1.2,1.5,.8,0),"#dff9ff"],[lt(3.6,.3,1,.1,.35,0),"#4b5a66"]],cuve:()=>[[ht(1,2,1,12),"#2fb79a"],[ht(1.08,.2,1.9,12),"#c9ffe9"]]};function Xt(T,L){if(Z[T]&&(x.remove(Z[T].g),Z[T].g.traverse(Ft=>{Ft.geometry?.dispose(),Ft.material?.dispose()}),Z[T]=null),!L.length)return;let B=new en,k=[],H=[],X=new Float32Array(L.length*3);L.forEach(([Ft,Et,Lt],qe)=>{let[Ue,hn]=h(Ft,Et),Ye=u(Ue,hn),tn=Lt==null?null:Lt-Ye-(t.biais||0),Ee=tn==null?Ye:Ye+Math.max(0,tn);k.push([Ue,Ee,hn,tn]),X.set([Ue,Ee+.8,hn],qe*3),tn>3&&H.push(Ue,Ye,hn,Ue,Ee,hn)});let et=new Oe().setAttribute("position",new mn(X,3)).setAttribute("rang",new mn(Float32Array.from(L,(Ft,Et)=>Et),1)),ot=new to(et,new ze({uniforms:{...y,tI:{value:Zt},uR:{value:vt[T]},uE:{value:g},uS:{value:-1},uP:{value:at}},vertexShader:"attribute float rang;uniform float uE,uS,uP;varying float vD;void main(){float d=distance(position,cameraPosition);vD=d;float s=mix(7.,27.,1.-smoothstep(170.,1050.,d))*(1.-smoothstep(1250.,1900.,d))*(1.+.45*step(abs(rang-uS),.4));gl_PointSize=s*uE;if(d<uP)gl_Position=vec4(2.,2.,2.,1.);else{vec3 v=(cameraPosition-position)/d;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);vec4 q=projectionMatrix*viewMatrix*vec4(position+v*min(45.,d*.4),1.);gl_Position.z=q.z/q.w*gl_Position.w;}}",fragmentShader:"uniform sampler2D tI;uniform float uR;varying float vD;void main(){vec4 c=texture2D(tI,vec2((uR+gl_PointCoord.x)/6.,1.-gl_PointCoord.y));if(c.a<.45)discard;gl_FragColor=vec4(c.rgb,1.);}"}));ot.frustumCulled=!1,ot.renderOrder=3,B.add(ot);let yt=new Ri(Q(ut[T]()),new si({vertexColors:!0}),Math.min(L.length,160));yt.count=0,yt.frustumCulled=!1,B.add(yt),H.length&&B.add(new Qr(new Oe().setAttribute("position",new ie(H,3)),new gr({color:"#ffe9a8",transparent:!0,opacity:.5}))),x.add(B),Z[T]={g:B,m:yt,i:ot,P:k},ae.set(1e9,0,0),Nt()}let ae=new P(1e9,0,0),Vt=new pe,xe=new We,we=new P,qt=new P,Le=new P(0,1,0),Qt=()=>{if(!(ae.distanceToSquared(v.position)<36)){ae.copy(v.position);for(let T in Z){let L=Z[T];if(!L)continue;let B=0;for(let k=0;k<L.P.length&&B<L.m.instanceMatrix.count;k++){let H=L.P[k],X=Math.hypot(H[0]-ae.x,H[1]-ae.y,H[2]-ae.z);X>at+8||(Vt.compose(qt.set(H[0],H[1],H[2]),xe.setFromAxisAngle(Le,k*2.4%6.28),we.setScalar(Math.max(1.25,X*.0125))),L.m.setMatrixAt(B++,Vt))}L.m.count=B,L.m.instanceMatrix.needsUpdate=!0}}},ve=(T,L,B,k)=>{L.wrapS=L.wrapT=B?ls:ti,k&&(L.format=ji),L.generateMipmaps=!0,L.minFilter=Kn,L.anisotropy=l?2:Math.min(8,f.capabilities.getMaxAnisotropy()),O[T].value=L,f.initTexture(L)},Yt=(T,L)=>{let B=T.image,k=B.naturalWidth||B.width,H=B.naturalHeight||B.height;if(!l||Math.max(k,H)<=L)return T;let X=document.createElement("canvas"),et=L/Math.max(k,H);X.width=Math.round(k*et),X.height=Math.round(H*et);let ot=X.getContext("2d");return ot.imageSmoothingQuality="high",ot.drawImage(B,0,0,X.width,X.height),T.image=X,T.needsUpdate=!0,T},Jt=(T,L,B,k=4096)=>H=>new Promise((X,et)=>S.load(H,ot=>{ve(T,Yt(ot,k),L,B),X()},void 0,et)),re={},fe=T=>{if(!D)return;let L=B=>{$===T&&(y.tL.value=B,O.pretM&&(y.uMat.value=1),Nt())};if(re[T])return L(re[T]);y.uMat.value=0,S.load(D.soleil(T),B=>{Yt(B,2048),B.format=ji,B.generateMipmaps=!0,B.minFilter=Kn,B.anisotropy=4,f.initTexture(B),re[T]=B,L(B)},void 0,()=>{})},Re=(T,L)=>new Promise((B,k)=>{let H=new Image;H.onload=()=>{try{let X=H.height/2,et=l?X/2:X,ot=new Uint8Array(et*et*4*8),yt=document.createElement("canvas");yt.width=yt.height=et;let Ft=yt.getContext("2d",{willReadFrequently:!0});Ft.imageSmoothingQuality="high";for(let Lt=0;Lt<8;Lt++)Ft.drawImage(H,Lt%4*X,Math.floor(Lt/4)*X,X,X,0,0,et,et),ot.set(Ft.getImageData(0,0,et,et).data,Lt*et*et*4);let Et=new Rs(ot,et,et,8);Et.format=jn,Et.wrapS=Et.wrapT=ls,Et.minFilter=Kn,Et.magFilter=yn,Et.generateMipmaps=!0,Et.anisotropy=l?2:Math.min(8,f.capabilities.getMaxAnisotropy()),Et.needsUpdate=!0,f.initTexture(Et),Et.image.data=null,O[T].value=Et,B()}catch(X){k(X)}},H.onerror=()=>k(new Error(L)),H.src=L});D&&Promise.all([Jt("tS1",0,0,1024)(D.sol1),Jt("tS2",0,0,1024)(D.sol2),Jt("tB",0,1)(D.bord),Jt("tI")(D.teinte),Jt("tA",0,1,1024)(D.creux),Jt("tMa",1)(D.a),Re("tCo",D.b),Re("tRe",D.r),Jt("tMc",1,1)(D.c)]).then(()=>{O.pretM=!0,y.tL.value&&(y.uMat.value=1,Nt())}).catch(T=>console.warn("mati\xE8res",T));let Te=null,F=null,Be=T=>{if(F||l||d)return;let L=document.createElement("canvas");L.width=L.height=1024;let B=L.getContext("2d",{willReadFrequently:!0});B.drawImage(T,0,0,1024,1024),F=B.getImageData(0,0,1024,1024).data},ge=(T,L)=>{if(!F)return null;let B=Math.round((T/s+.5)*1024),k=Math.round((L/s+.5)*1024);if(B<0||k<0||B>1023||k>1023)return null;let H=(k*1024+B)*4,X=F[H]/255,et=F[H+1]/255,ot=F[H+2]/255;return et>.22&&et>ot*1.45&&et>X*.93&&c(T,L)>.4?[X*1.12,et*1.14,ot*1.05]:null},ye=wf({U:y,COM:Lr,sur:u,enM:h,tel:l,logiciel:d,M:n}),gt=null;function He(T){if(gt&&(x.remove(gt.g),gt.g.traverse(X=>{X.geometry?.dispose(),X.material?.dispose()}),gt=null),!T)return Nt();let L=new en,B=ye.arbres(T.arbres);L.add(B.g,ye.batiments(T.bat));let k=T.obj?Pf({U:y,COM:Lr,sur:u,enM:h,tel:l,logiciel:d},T.obj):null;k&&L.add(k.g);let H=D?Te||(Te=Lf({COM:Lr,UT:O,H:o,N:e,L:s,tel:l})):null;H&&L.add(H.g),x.add(L),gt={g:L,sobre(){B.sobre(),k?.sobre(),H&&(L.remove(H.g),H.g.traverse(X=>{X.geometry?.dispose(),X.material?.dispose()}),H=Te=null)},maj:X=>{B.maj(X),k?.maj(X),H&&(H.maj(X,Wt.target,X.y-u(X.x,X.z)),O.pretM||(H.g.visible=!1))}},ko&&gt.sobre(),Nt()}let jt=new Map,te=[],C=(T,L)=>{Nt();for(let k of jt.get(T)||[])x.remove(k),k.geometry.dispose(),te.splice(te.indexOf(k.material),1),k.material.dispose();if(jt.delete(T),!L?.length)return;let B=[];for(let{p:k,c:H,l:X=4,dash:et,o:ot=1,c2:yt}of L){if(k.length<2)continue;let Ft=new Cr,Et=new se(H),Lt=new se(yt||H);Ft.setPositions(k.flat()),Ft.setColors(k.flatMap((hn,Ye)=>{let tn=Et.clone().lerp(Lt,Ye/(k.length-1));return[tn.r,tn.g,tn.b]}));let qe=new xs({linewidth:X,vertexColors:!0,transparent:ot<1,opacity:ot,dashed:!!et,dashSize:14,gapSize:10});qe.resolution.set(i.clientWidth,i.clientHeight);let Ue=new ac(Ft,qe);et&&Ue.computeLineDistances(),Ue.renderOrder=4,x.add(Ue),B.push(Ue),te.push(qe)}jt.set(T,B)},E=(T,L=2.2)=>{let B=[];for(let k=0;k<T.length-1;k++){let[H,X]=h(...T[k]),[et,ot]=h(...T[k+1]),yt=Math.max(1,Math.min(200,Math.ceil(Math.hypot(et-H,ot-X)/9)));for(let Ft=k?1:0;Ft<=yt;Ft++){let Et=H+(et-H)*Ft/yt,Lt=X+(ot-X)*Ft/yt;B.push([Et,u(Et,Lt)+L,Lt])}}return B},Y=new so(.55,1.1,3,8),ft=(()=>{let T=[[0,.05],[.28,.05],[.345,.1],[.36,.19],[.31,.55],[.29,.95],[.315,1.18],[.3,1.29],[.23,1.37],[.11,1.405],[0,1.41]].map(H=>new Ot(...H)),L=new ho(new oo(T).getPoints(26),22).toNonIndexed(),B=new cs(.325,22,16).translate(0,1.86,0).toNonIndexed(),k=new Oe;for(let H of["position","normal"])k.setAttribute(H,new ie([...L.attributes[H].array,...B.attributes[H].array],3));return k})(),rt=(()=>{let T=[],L=(...H)=>{for(let[X,et]of H)T.push(X,.13,et)};for(let H=0;H<40;H++){let X=H/40*6.2832,et=(H+1)/40*6.2832,ot=(yt,Ft)=>[Math.sin(yt)*Ft,Math.cos(yt)*Ft];L(ot(X,.7),ot(X,.88),ot(et,.88)),L(ot(X,.7),ot(et,.88),ot(et,.7))}L([-.34,1],[0,1.42],[.34,1]);let k=new Oe;return k.setAttribute("position",new ie(T,3)),k})(),Mt=new ro(1,24).rotateX(-Math.PI/2).translate(0,.1,0),bt=new ze({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(0.,0.,.03,.42*smoothstep(1.,.25,d));}",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),it=new gi(.045,.045,1,6).translate(0,-.5,0),st=()=>{let T=new en,L={value:new se},B=new ze({uniforms:{uK:L,uSol:y.uSol,uNuit:y.uNuit},vertexShader:"varying vec3 n,p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 uK,uSol;uniform float uNuit;varying vec3 n,p;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-p);float w=max(dot(N,uSol)*.75+.25,0.),r=pow(1.-max(dot(N,v),0.),3.),s=pow(max(dot(normalize(uSol+v),N),0.),46.);vec3 c=uK*mix(.60+.10*N.y+.52*w,.95,uNuit*.6);gl_FragColor=vec4(c+mix(uK,vec3(1.),.6)*r*.55+vec3(.38)*s,1.);}"}),k=new si({transparent:!0,opacity:.34,depthFunc:cr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-90}),H=new si({transparent:!0,opacity:.95,side:nn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),X=new Pe(ft,B),et=new Pe(ft,k),ot=new Pe(rt,H),yt=new Pe(Mt,bt);yt.scale.set(.95,1,.95),yt.renderOrder=3,ot.renderOrder=4,et.renderOrder=6;let Ft=new Pe(it,new si({transparent:!0,opacity:.55,depthWrite:!1}));return Ft.visible=!1,Ft.renderOrder=4,T.add(yt,et,X,ot,Ft),T.userData={h:ot,x:et,f:Ft,col:Et=>{Ft.material.color.set(Et),L.value.set(Et),k.color.set(Et),H.color.set(Et)}},T.visible=!1,x.add(T),T},_t=(()=>{let T=new en,L=new Pe(new cs(3.4,12,6,0,6.29,0,1.15).scale(1.5,.7,.8),new si({color:"#ff7ab8",side:nn}));return L.position.y=2.6,T.add(L,new Pe(Y,new si({color:"#fff"}))),T.userData.v=L,T.visible=!1,x.add(T),T})(),Dt=(()=>{let T=new en,L=(B,k,H,X=0)=>{let et=new Pe(B,new si({color:k}));et.position.set(X,H,0),T.add(et)};return L(new Ci(9,4,4),"#3d63d8",0),L(new Ci(9.2,1,4.2),"#dff1ff",.8),L(new cs(6.5,14,10).scale(1,1.1,1),"#5cb8ff",13),L(new gi(.2,.2,6,5),"#fff",5,2.6),L(new gi(.2,.2,6,5),"#fff",5,-2.6),T.visible=!1,x.add(T),T})(),N=new Pe(new gi(1,1,1,96,1,!0),new ze({transparent:!0,depthWrite:!1,side:nn,vertexShader:"varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float vY;void main(){gl_FragColor=vec4(.66,.4,1.,.5*pow(1.-vY,1.6)+.05);}"}));N.visible=!1,N.renderOrder=5,x.add(N);let nt=document.createElement("div");nt.className="e3d",i.append(nt);let dt=[],xt=1,Rt=0,Ct=(T,L)=>{Nt();let B=[];xt=1,dt=dt.filter(k=>k.g!==T?!0:(k.el.remove(),!1));for(let{t:k,x:H,y:X,z:et,k:ot,clic:yt,h:Ft=0}of L){let Et=document.createElement(yt?"button":"div");Et.className=ot||"",Et.textContent=k,Et.style.opacity=0,Et.style.touchAction="none",Et.addEventListener("wheel",Lt=>{Lt.preventDefault(),f.domElement.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,deltaX:Lt.deltaX,deltaY:Lt.deltaY,deltaMode:Lt.deltaMode,clientX:Lt.clientX,clientY:Lt.clientY,ctrlKey:Lt.ctrlKey}))},{passive:!1}),yt&&(Et.onclick=Lt=>{Lt.stopPropagation(),Lt.detail||yt()},Et.onpointerdown=Lt=>{if(Lt.pointerType==="touch"?!Lt.isPrimary:Lt.button>2)return;Lt.preventDefault();let qe=Lt.clientX,Ue=Lt.clientY;f.domElement.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:Lt.pointerId,pointerType:Lt.pointerType,isPrimary:Lt.isPrimary,button:Lt.button,buttons:Lt.buttons,clientX:qe,clientY:Ue,pageX:Lt.pageX,pageY:Lt.pageY}));let Ye=tn=>{tn.pointerId===Lt.pointerId&&(removeEventListener("pointerup",Ye,!0),removeEventListener("pointercancel",Ye,!0),tn.type==="pointerup"&&!Lt.button&&Math.hypot(tn.clientX-qe,tn.clientY-Ue)<6&&setTimeout(yt,0))};addEventListener("pointerup",Ye,!0),addEventListener("pointercancel",Ye,!0)}),nt.append(Et),dt.push({g:T,el:Et,p:new P(H,(X??u(H,et))+Ft,et),w:0,v:!0,o:0}),B.push(dt.at(-1))}return B},Kt=new P,mt=T=>{let L=v.position;for(let B=2;B<18;B++){let k=B/20,H=L.x+(T.x-L.x)*k,X=L.y+(T.y-L.y)*k,et=L.z+(T.z-L.z)*k;if(c(H,et)>X+3)return!1}return!0},de=T=>{let L=is,B=lc,k=[],H=xt||T-Rt>160;if(H&&(Rt=T),xt)for(let X of dt)X.w||(X.w=X.el.offsetWidth||60);xt=0;for(let X of dt){Kt.copy(X.p).project(v);let et=v.position.distanceTo(X.p),ot=Kt.z<1&&Math.abs(Kt.x)<1.1&&Math.abs(Kt.y)<1.1,yt=Math.round((Kt.x+1)/2*L),Ft=Math.round((1-Kt.y)/2*B);H&&(X.v=et>1700||ot&&mt(X.p));let Et=ot&&X.v&&(X.g!=="villes"||et>(rn!=null||Ke?330:120)&&!k.some(Lt=>Math.abs(Lt[0]-yt)<(Lt[2]+X.w)/2&&Math.abs(Lt[1]-Ft)<20));Et&&X.g==="villes"&&k.push([yt,Ft,X.w]),Et!==X.o&&(X.o=Et,X.el.style.opacity=Et?1:0,X.el.style.pointerEvents=Et?"":"none"),Et&&(X.el.style.transform=`translate(${yt}px,${Ft}px) translate(-50%,-100%) scale(${Math.max(.72,Math.min(1.25,900/et)).toFixed(2)})`)}},Gt=-1e9,Pt=performance.now(),Nt=()=>{Gt=performance.now()},Wt=new nc(v,f.domElement);Wt.enableDamping=!0,Wt.dampingFactor=.12,Wt.maxPolarAngle=1.5,Wt.minDistance=14,Wt.maxDistance=3600,Wt.zoomToCursor=!0,Wt.screenSpacePanning=!1,Wt.zoomSpeed=1.5;let kn=new P;Wt.addEventListener("change",()=>{kn.distanceTo(v.position)>v.position.distanceTo(Wt.target)*9e-4&&(Gt=performance.now()),kn.copy(v.position)});let $e=new Set,ke={t:1},sn="libre",rn=null,Tn=0,Vn=0,yi=()=>{rn!=null&&(rn=null,Wt.zoomToCursor=!0,t.lache?.())},Bi=(T,L,B=1.4)=>{ke.t=0,ke.d=B,ke.p0=v.position.clone(),ke.c0=Wt.target.clone(),ke.p1=T,ke.c1=L,Nt()},Dr=T=>{let L=s/3006,[B,k]=t.centre?h(...t.centre):[0,80],H=new P(B,0,k),X=new P(B-420*L,1420*L,k+1980*L);sn="libre",y.uVoir.value=1,Wt.enabled=!0,yi(),T?Bi(X,H,T):(v.position.copy(X),Wt.target.copy(H))};Dr();let zs=(T,L,B=330)=>{yi();let[k,H]=h(T,L),X=u(k,H),et=Math.atan2(v.position.x-k,v.position.z-H);sn="libre",y.uVoir.value=1,Wt.enabled=!0;let ot=k+Math.sin(et)*B,yt=H+Math.cos(et)*B;Bi(new P(ot,Math.max(X+B*.62,u(ot,yt)+25),yt),new P(k,X,H))},No=(T,L=1.2)=>{let B=T.map(yt=>{let[Ft,Et]=h(yt[0],yt[1]);return new P(Ft,yt[2]??u(Ft,Et),Et)}),k=new P;for(let yt of B)k.add(yt);k.divideScalar(B.length);let H=24;for(let yt of B)H=Math.max(H,yt.distanceTo(k));H=Math.min(H,230);let X=B.length>1?k.clone().sub(B[0]):Wt.target.clone().sub(v.position);X.y=0,X.length()<3&&X.subVectors(Wt.target,v.position).setY(0),X.length()<1&&X.set(0,0,-1),X.normalize();let et=(v.aspect<1?3.4:2.05)*H,ot=null;for(let yt of[.5,-.5,.95,-.95,1.5,-1.5]){let Ft=X.clone().applyAxisAngle(Le,yt),Et=k.clone().addScaledVector(Ft,-et*.86);Et.y=Math.max(k.y+et*.62,u(Et.x,Et.z)+12);let Lt=0;for(let Ue of B){let hn=1;for(let Ye=1;Ye<16;Ye++){let tn=Ye/17,Ee=Et.x+(Ue.x-Et.x)*tn,ci=Et.z+(Ue.z-Et.z)*tn;if(c(Ee,ci)>Et.y+(Ue.y+2-Et.y)*tn+1){hn=0;break}}Lt+=hn}let qe=Lt/B.length-Math.abs(yt)*.06;(!ot||qe>ot[0])&&(ot=[qe,Et])}sn="libre",y.uVoir.value=1,Wt.enabled=!0,yi(),Bi(ot[1],k,L)},Nr=(T,L)=>{let B=u(T,L)+2.4,k=Wt.target.clone().sub(v.position);Tn=Math.atan2(k.x,k.z),Vn=-.04,yi(),sn="sol",y.uVoir.value=0,Wt.enabled=!1,Bi(new P(T,B,L),new P(T+Math.sin(Tn)*40,B,L+Math.cos(Tn)*40),1.1),t.surMode?.(sn)},es=()=>{if(sn!=="sol")return;sn="libre",y.uVoir.value=1;let T=v.position,L=160;Wt.enabled=!0,Bi(new P(T.x-Math.sin(Tn)*L,T.y+95,T.z-Math.cos(Tn)*L),T.clone(),.9),t.surMode?.(sn)},Uo=new Ds,Fo=(T,L)=>{let B=f.domElement.getBoundingClientRect();Uo.setFromCamera(new Ot((T-B.left)/B.width*2-1,1-(L-B.top)/B.height*2),v);let k=Uo.ray,H=new P,X=ot=>H.copy(k.origin).addScaledVector(k.direction,ot),et=0;for(let ot=2;ot<6e3;ot+=Math.max(2,ot*.012)){if(X(ot),H.y<u(H.x,H.z)){let yt=et,Ft=ot;for(let Et=0;Et<14;Et++){let Lt=(yt+Ft)/2;X(Lt),H.y<u(H.x,H.z)?Ft=Lt:yt=Lt}return X(Ft),Math.abs(H.x)<s/2&&Math.abs(H.z)<s/2?H.clone():null}et=ot}return null},zi=null,cn=null,ns={t:0,x:0,y:0},Wn=null,Oo=(T,L)=>{let B=f.domElement.getBoundingClientRect(),k=B.width,H=B.height,X=v.position,et=l?26:17,ot=null;for(let yt in Z){let Ft=Z[yt];if(!(!Ft||!Ft.g.visible))for(let Et=0;Et<Ft.P.length;Et++){let Lt=Ft.P[Et],qe=Math.hypot(Lt[0]-X.x,Lt[1]-X.y,Lt[2]-X.z);if(qe>1300||(Kt.set(Lt[0],Lt[1]+.6,Lt[2]).project(v),Kt.z>1))continue;let Ue=Math.hypot((Kt.x+1)/2*k-(T-B.left),(1-Kt.y)/2*H-(L-B.top));Ue<et&&(et=Ue,ot={k:yt,i:Et,p:Lt,d:qe})}}return ot},w=(T,L)=>{let B=Oo(T,L);(B?.k!==zi?.k||B?.i!==zi?.i)&&(zi&&Z[zi.k]&&(Z[zi.k].i.material.uniforms.uS.value=-1),B&&(Z[B.k].i.material.uniforms.uS.value=B.i),zi=B,f.domElement.style.cursor=B?"pointer":"",Nt()),t.surObjet?.(B,T,L)},z={pointerdown:T=>{Nt(),Wn=null,cn={x:T.clientX,y:T.clientY,m:0,id:T.pointerId,y0:Tn,i0:Vn,b:T.button},ke.t<1&&sn!=="sol"&&(ke.t=1),sn==="sol"&&f.domElement.setPointerCapture(T.pointerId)},pointermove:T=>{if(cn){Nt(),cn.m=Math.max(cn.m,Math.hypot(T.clientX-cn.x,T.clientY-cn.y)),sn==="sol"&&cn.id===T.pointerId&&(Tn=cn.y0+(T.clientX-cn.x)*.0042,Vn=Math.max(-1.2,Math.min(1.2,cn.i0+(T.clientY-cn.y)*.0035))),cn.m>5&&(t.surObjet?.(null),sn==="libre"&&cn.b===0&&!T.shiftKey&&!T.ctrlKey&&yi());return}T.pointerType!=="touch"&&(Wn=[T.clientX,T.clientY],t.dort?.()&&Nt())},pointerup:T=>{let L=cn;if(cn=null,L&&L.m<14&&T.pointerType==="touch"){let B=performance.now();if(B-ns.t<340&&Math.hypot(T.clientX-ns.x,T.clientY-ns.y)<36)return ns.t=0,z.dblclick(T);ns={t:B,x:T.clientX,y:T.clientY}}L&&L.m<6&&w(T.clientX,T.clientY)},pointerleave:()=>{Wn=null,cn||t.surObjet?.(null)},dblclick:T=>{if(T.type==="dblclick"&&ns.t)return;let L=Fo(T.clientX,T.clientY);L&&Nr(L.x,L.z)},wheel:()=>{Nt(),ke.t<1&&(ke.t=1)}};for(let T in z)f.domElement.addEventListener(T,z[T],{passive:!0});let tt={KeyW:"av",KeyZ:"av",ArrowUp:"av",KeyS:"ar",ArrowDown:"ar",KeyA:"ga",KeyQ:"ga",ArrowLeft:"ga",KeyD:"dr",ArrowRight:"dr",KeyE:"ha",Space:"ha",KeyC:"ba",ShiftLeft:"vi"},J=T=>({z:"av",w:"av",s:"ar",q:"ga",a:"ga",d:"dr",e:"ha"})[T.key.toLowerCase()]||tt[T.code],j=T=>{if(!pn||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||T.ctrlKey||T.metaKey||!f.domElement.offsetParent)return;if(T.key==="Escape")return es();let L=J(T);L&&(T.preventDefault(),$e.add(L),Nt())},Tt=T=>$e.delete(J(T)),Ht=()=>$e.clear();addEventListener("keydown",j),addEventListener("keyup",Tt),addEventListener("blur",Ht);let St=null,Ut=T=>{if(St=T,Dt.visible=_t.visible=!1,!T){C("drop"),Ct("drop",[]);return}let L=T.bus.map(([H,X])=>{let[et,ot]=h(H,X);return[et,T.alt,ot]}),B=T.vol.map(([H,X,et])=>{let[ot,yt]=h(H,X);return[ot,et,yt]});St.B=L,St.J=B;let k=B.at(-1);C("drop",[{p:L,c:"#ffffff",l:2.4,dash:1,o:.8},{p:B,c:"#ff7ab8",c2:"#7cc4ff",l:6},{p:[k,[k[0],k[1]+60,k[2]]],c:"#ffffff",l:2,o:.5}]),Ct("drop",[{t:`Saute \xE0 ${T.cpt}`,k:"e3p",x:B[0][0],y:B[0][1],z:B[0][2],h:12},{t:"Ton spot",k:"e3p",x:k[0],y:k[1],z:k[2],h:8},...T.ouvre?[{t:"La glider s'ouvre",k:"e3p",x:T.ouvre[0],y:T.ouvre[1],z:T.ouvre[2],h:6}]:[]])},$t=(T,L,B)=>{let k=(T.length-1)*Math.max(0,Math.min(1,L)),H=Math.min(T.length-2,k|0),X=k-H;return B.set(T[H][0]+(T[H+1][0]-T[H][0])*X,T[H][1]+(T[H+1][1]-T[H][1])*X,T[H][2]+(T[H+1][2]-T[H][2])*X)},Bt=new P,le=new P,zt=!1,ce=null,De=null,ue=null,Ae=-1,on=150,kt=null,Me=[],be=T=>{Nt(),ue=T,Ae=-1;for(let L of Me)L.visible=!1;if(rn=null,!T){C("jeu");return}for(T.T=T.j.map(L=>L.p.map(([B,k,H,X])=>{let[et,ot]=h(k,H);return[B,et,Math.max(X-.95,c(et,ot)-.2),ot]})),C("jeu");Me.length<T.T.length;)Me.push(st());T.T.forEach((L,B)=>{Mi(B,T.j[B].c,!T.j[B].muet)})},Mi=(T,L,B)=>{let k=Me[T];k&&(k.userData.col(L),k.userData.h.visible=k.userData.x.visible=!!B)},je=(T,L,B)=>{if(!T.length||L<T[0][0]||L>T.at(-1)[0]+2)return null;let k=0,H=T.length-1;for(;H-k>1;){let ot=k+H>>1;T[ot][0]<=L?k=ot:H=ot}let X=Math.max(0,Math.min(1,(L-T[k][0])/(T[H][0]-T[k][0]||1))),et=T[H][0]-T[k][0]>14?0:X;return B.set(T[k][1]+(T[H][1]-T[k][1])*et,T[k][2]+(T[H][2]-T[k][2])*et,T[k][3]+(T[H][3]-T[k][3])*et)},Hs=T=>{if(!ue||T===Ae)return;Ae=T,Nt();let L=[];ue.T.forEach((B,k)=>{if(!ue.j[k].muet){let H=je(B,T,Bt);H&&L.push([H.x,H.z])}}),ue.T.forEach((B,k)=>{let H=je(B,T,Bt);if(H&&ue.j[k].muet&&!kt?.has(k)&&!L.some(X=>(X[0]-H.x)**2+(X[1]-H.z)**2<on*on)&&(H=null),Me[k].visible=!!H,H){Me[k].position.copy(H);let X=H.x,et=H.z,ot=je(B,T+1,Bt);ot&&Math.hypot(ot.x-X,ot.z-et)>.8&&(Me[k].rotation.y=Math.atan2(ot.x-X,ot.z-et))}})},Si=(T,L,B)=>{let k=Me[T],[H,X]=h(L,B);k?.visible&&(k.rotation.y=Math.atan2(H-k.position.x,X-k.position.z))},Hi=(T,L)=>{on=T,kt=L?new Set(L):null,Ae=-1},Se=(T,L=70)=>{ue&&C("jeu",ue.T.flatMap((B,k)=>{if(ue.j[k].muet)return[];let H=[];for(let et of B)et[0]>=T-L&&et[0]<=T&&H.push([et[1],et[2]+1.6,et[3]]);let X=je(B,T,Bt);return X&&H.push([X.x,X.y+1.6,X.z]),H.length>1?[{p:H,c:ue.j[k].c,l:3.4,o:.8}]:[]}))},Ke=!1,An=0,Ne=0,Qe=(T,L)=>{T===An&&L===Ne||(An=T,Ne=L,is=0,Nt())},pn=!0,li=0,is=0,lc=0,Uf=performance.now(),tu=0,Ff=()=>{let T=i.clientWidth,L=i.clientHeight;if(!(!T||T===is&&L===lc)){is=T,lc=L,f.setSize(T,L);for(let B in Z)Z[B]&&(Z[B].i.material.uniforms.uE.value=g);v.aspect=T/L,v.fov=T<L?62:46,An||Ne?v.setViewOffset(T,L,T*An,L*Ne,T,L):v.clearViewOffset(),v.updateProjectionMatrix();for(let B of te)B.resolution.set(T,L);xt=1}};function Bo(){let T=performance.now(),L=Math.min(.1,(T-Pt)/1e3);if(Pt=T,Ff(),t.calme?.()||(y.uT.value+=L),ke.t<1){ke.t=Math.min(1,ke.t+L/ke.d);let B=ke.t<.5?4*ke.t**3:1-(-2*ke.t+2)**3/2;v.position.lerpVectors(ke.p0,ke.p1,B),Wt.target.lerpVectors(ke.c0,ke.c1,B);let k=u(v.position.x,v.position.z)+2;sn!=="sol"&&v.position.y<k&&(v.position.y=k),v.lookAt(Wt.target),Nt()}else if(sn==="sol"){let B=($e.has("vi")?26:9)*L,k=($e.has("av")?1:0)-($e.has("ar")?1:0),H=($e.has("dr")?1:0)-($e.has("ga")?1:0);v.position.x+=(Math.sin(Tn)*k-Math.cos(Tn)*H)*B,v.position.z+=(Math.cos(Tn)*k+Math.sin(Tn)*H)*B;let X=u(v.position.x,v.position.z)+2.4;v.position.y+=(X-v.position.y)*Math.min(1,L*9),Wt.target.set(v.position.x+Math.sin(Tn)*Math.cos(Vn)*40,v.position.y+Math.sin(Vn)*40,v.position.z+Math.cos(Tn)*Math.cos(Vn)*40),v.lookAt(Wt.target),$e.size&&Nt()}else{if($e.size){yi(),Nt(),Bt.subVectors(Wt.target,v.position);let B=Bt.length();Bt.y=0,Bt.normalize(),le.set(-Bt.z,0,Bt.x);let k=Math.max(30,B*.9)*($e.has("vi")?2.4:1)*L,H=new P;$e.has("av")&&H.addScaledVector(Bt,k),$e.has("ar")&&H.addScaledVector(Bt,-k),$e.has("dr")&&H.addScaledVector(le,k),$e.has("ga")&&H.addScaledVector(le,-k),$e.has("ha")&&(H.y+=k*.7),$e.has("ba")&&(H.y-=k*.7),v.position.add(H),Wt.target.add(H)}if(ue&&zt&&rn!=null&&Me[rn]?.visible){let B=Me[rn].position,k=De?Math.atan2(De[0]-B.x,De[1]-B.z):Me[rn].rotation.y;ce==null&&(ce=k);let H=(k-ce)%6.2832;H>Math.PI&&(H-=6.2832),H<-Math.PI&&(H+=6.2832),ce+=H*Math.min(1,L*2.6);let X=9.5,et=Math.sin(ce),ot=Math.cos(ce),yt=1.5;le.set(B.x-et*X+ot*-yt,B.y+4.1,B.z-ot*X+et*yt),le.y=Math.max(le.y,u(le.x,le.z)+2.2);let Ft=Math.min(1,L*7);v.position.lerp(le,Ft),Bt.set(B.x+et*9+ot*-yt,B.y+1.7,B.z+ot*9+et*yt),Wt.target.lerp(Bt,Math.min(1,L*9)),v.lookAt(Wt.target),Nt()}else ue&&rn!=null&&Me[rn]?.visible&&(Bt.copy(Me[rn].position).sub(Wt.target).multiplyScalar(Math.min(1,L*5)),Wt.target.add(Bt),v.position.add(Bt));if(!(ue&&zt&&rn!=null)){let B=s*.46;Wt.target.x=Math.max(-B,Math.min(B,Wt.target.x)),Wt.target.z=Math.max(-B,Math.min(B,Wt.target.z)),Wt.update();let k=u(v.position.x,v.position.z)+3;v.position.y<k&&(v.position.y=k)}}if(St){let B=St,k=B.tb,H=(T-Uf)/1e3%(Math.max(k,B.tj+B.tv)+1.6),X=H/k,et=(H-B.tj)/B.tv;Dt.visible=X<=1,Dt.visible&&($t(B.B,X,Dt.position),$t(B.B,Math.min(1,X+.01),Bt),Dt.lookAt(Bt),Dt.rotateY(Math.PI/2)),_t.visible=et>=0&&et<=1.05,_t.visible&&($t(B.J,et,_t.position),$t(B.J,Math.min(1,et+.01),Bt),Bt.y=_t.position.y,Bt.distanceTo(_t.position)>.1&&_t.lookAt(Bt),_t.userData.v.visible=et>B.o,_t.scale.setScalar(Math.max(1,v.position.distanceTo(_t.position)*.0052))),Dt.scale.setScalar(Math.max(1,v.position.distanceTo(Dt.position)*.0022))}if(ue)for(let B=0;B<ue.T.length;B++){let k=Me[B];if(k.visible){let H=Math.max(1,Math.min(ue.j[B].muet?6:9,v.position.distanceTo(k.position)*.0085)),X=k.position.y-u(k.position.x,k.position.z),et=k.userData.f;k.scale.setScalar(H),(et.visible=X>1.6)&&(et.scale.y=X/H)}}y.uCible.value.copy(Wt.target),sn!=="sol"&&(y.uVoir.value=Ke||rn!=null?2:1),Wn&&!cn&&T-Gt>60&&(w(...Wn),Wn=null),Qt(),_.userData.range(v.position),gt?.g.visible&&gt.maj(v.position),f.render(x,v),de(T),tu++}let ks=0,zo=0,Vs=0,eu=0,Of=0,Ho=0,cc=0,nu=0,ys=!1,hc=T=>{if(li=0,!pn)return;if(li=requestAnimationFrame(hc),document.hidden||!i.clientWidth||t.dort?.()&&performance.now()-Gt>2500){ks=T;return}let L=performance.now()-Gt,B=L<700||ue&&t.joue?.(),k=!!St||L<12e3&&!d,H=B?1e3/60:k&&!t.calme?.()||L<1200?1e3/30:1e9;if(ys&&L<700&&(ys=!1,f.setPixelRatio(g),is=0),!ys&&g<1&&L>750&&!(ue&&t.joue?.())&&!St){ys=!0,f.setPixelRatio(Math.min(1,devicePixelRatio||1)),is=0,Bo(),ks=T;return}if(ys||!B&&H>1e8&&!Wn){ks=T,ys&&Wn&&(w(...Wn),Wn=null);return}if(T-ks<Math.max(Ho,Wn&&H>1e8?60:H)-3)return;let X=T-ks;if(ks=T,Bo(),B&&cc>3&&!Ho&&X<5e3){zo+=X,Vs++;let et=zo/Vs;if(Vs===12||Vs>2&&et>70){eu=Math.round(1e3/et);let ot=et>70?.3:.5;et>24&&g>ot?(g=Math.max(ot,g*(et>70?.5:.78)),f.setPixelRatio(g),is=0):!ko&&et>30&&!d?iu():et>70?(Ho=Math.min(400,et*2),t.lent?.()):et>40&&++Of===3?t.lent?.():et<18&&g<M&&nu<3&&(nu++,g=Math.min(M,g*1.3),f.setPixelRatio(g),is=0),Vs=zo=0}}else Vs=zo=0;cc=B?cc+1:0},ko=!1,iu=()=>{ko=!0,gt?.sobre(),l&&U.defines?.MAT&&(delete U.defines.MAT,delete U.defines.LEGER,U.needsUpdate=!0),x.traverse(T=>{let L=T.material;L?.defines?.FIN&&(delete L.defines.FIN,L.needsUpdate=!0)}),Nt()};return{pret:q(t.ambiance||"jour").then(()=>{Bo(),t.fige||(li=requestAnimationFrame(hc))}),decor:He,cadre:No,enScene:T=>{Ke=!!T,Nt()},decale:Qe,peau:Mi,regarde:Si,pres:Hi,trace:Se,ou:T=>Me[T]?.visible?Me[T].position:null,haut:(T,L)=>u(...h(T,L)),voirDecor:T=>{gt&&gt.g.visible!==T&&(gt.g.visible=T,Nt())},get aDecor(){return!!gt},logiciel:d,puce:p,objets:Xt,etiquettes:Ct,trait:C,drape:E,sol:(T,L)=>c(...h(T,L)),enM:h,vueHaut:Dr,vaVers:zs,auSol:(T,L)=>Nr(...h(T,L)),quitteSol:es,dSaut:Ut,dJeu:be,temps:Hs,get suit(){return rn},get dos(){return zt&&rn!=null},derriere:T=>{if(T==null){zt=!1;return}rn=T,zt=!0,ce=null,ke.t=1,sn="libre",y.uVoir.value=2,Wt.enabled=!0,Wt.zoomToCursor=!1;let L=Me[T];if(L?.visible){let B=De?Math.atan2(De[0]-L.position.x,De[1]-L.position.z):L.rotation.y;v.position.set(L.position.x-Math.sin(B)*14,L.position.y+7,L.position.z-Math.cos(B)*14),Wt.target.copy(L.position)}Nt()},vise:(T,L)=>{De=T==null?null:h(T,L)},taille:T=>Me[T]?.scale.x||1,suis:T=>{if(rn=T,zt=!1,Wt.zoomToCursor=T==null,T!=null&&Me[T]?.visible){let L=Me[T].position;sn="libre",y.uVoir.value=1,Wt.enabled=!0,Bi(new P(L.x-60,L.y+75,L.z+95),L.clone(),.9)}},calque:(T,L)=>{Z[T]&&Z[T].g.visible!==L&&(Z[T].g.visible=L,Nt())},ambiance:q,zone:(T,L,B)=>{let k=T!=null;if(k){let[H,X]=h(T,L);N.position.set(H,60,X),N.scale.set(B,140,B)}(k||N.visible)&&Nt(),N.visible=k},marche(){Nt(),pn||(pn=!0,Pt=performance.now(),li||(li=requestAnimationFrame(hc)))},arret(){pn=!1,cancelAnimationFrame(li),li=0,$e.clear()},reveil:Nt,pas:Bo,cam:v,C:Wt,R:f,scene3:x,get mode(){return sn},get ims(){return tu},get fps(){return eu},get ratio(){return g},get net(){return ys},get frein(){return Ho},get sobre(){return ko},allege:iu,detruit(){m=!0,pn=!1,cancelAnimationFrame(li),removeEventListener("keydown",j),removeEventListener("keyup",Tt),removeEventListener("blur",Ht);for(let T in K)K[T].dispose();_.traverse(T=>T.geometry?.dispose()),U.dispose();for(let T in re)re[T].dispose();if(D)for(let T of["tS1","tS2","tB","tI","tA","tMa","tCo","tRe","tMc"])O[T].value?.dispose();f.dispose(),f.forceContextLoss(),f.domElement.remove(),nt.remove()}}}return Gf(_v);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
