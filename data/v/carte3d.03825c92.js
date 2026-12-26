var Carte3D=(()=>{var pc=Object.defineProperty;var Gf=Object.getOwnPropertyDescriptor;var Wf=Object.getOwnPropertyNames;var qf=Object.prototype.hasOwnProperty;var Xf=(n,t)=>{for(var e in t)pc(n,e,{get:t[e],enumerable:!0})},Yf=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Wf(t))!qf.call(n,s)&&s!==e&&pc(n,s,{get:()=>t[s],enumerable:!(i=Gf(t,s))||i.enumerable});return n};var Zf=n=>Yf(pc({},"__esModule",{value:!0}),n);var Ax={};Xf(Ax,{AMB:()=>zf,VERSION:()=>Tx,monte:()=>wx});var oi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ju=0,Jc=1,Qu=2;var Mo=1,td=2,wr=3,ai=0,Sn=1,Ze=2,zs=0,Ar=1,Kc=2,$c=3,jc=4,ed=5;var Hs=100,nd=101,id=102,sd=103,rd=104,od=200,ad=201,ld=202,cd=203,Qc=204,th=205,hd=206,ud=207,dd=208,fd=209,pd=210,md=211,gd=212,_d=213,xd=214,Ca=0,Pa=1,Ia=2,dr=3,Da=4,La=5,fr=6,Na=7,eh=0,vd=1,yd=2,Ii=0,nh=1,ih=2,sh=3,rh=4,oh=5,ah=6,lh=7;var ch=300,ji=301,xs=302,bo=303,So=304,us=1e3,ni=1001,Ua=1002,Ve=1003,cl=1004;var hh=1005;var bn=1006,Md=1007;var Kn=1008;var $n=1009,uh=1010,dh=1011,Rr=1012,hl=1013,jn=1014,zn=1015,vi=1016,ul=1017,dl=1018,ks=1020,fh=35902,ph=35899,mh=1021,gh=1022,Qn=1023,wi=1026,Di=1027,Qi=1028,fl=1029,vs=1030,pl=1031;var ml=1033,Eo=33776,To=33777,wo=33778,Ao=33779,gl=35840,_l=35841,xl=35842,vl=35843,yl=36196,Ml=37492,bl=37496,Sl=37488,El=37489,Ro=37490,Tl=37491,wl=37808,Al=37809,Rl=37810,Cl=37811,Pl=37812,Il=37813,Dl=37814,Ll=37815,Nl=37816,Ul=37817,Fl=37818,Ol=37819,Bl=37820,zl=37821,Hl=36492,kl=36494,Vl=36495,Gl=36283,Wl=36284,Co=36285,ql=36286;var Jr=2300,Fa=2301,wa=2302,Bc=2303,zc=2400,Hc=2401,kc=2402;var bd=3200;var _h=0,Sd=1,ts="",Zn="srgb",Is="srgb-linear",Kr="linear",ze="srgb";var Aa=7680;var Ed=519,Td=512,wd=513,Ad=514,xh=515,Rd=516,Cd=517,vh=518,yh=519,Mh=35044;var bh="300 es",ii=2e3,$r=2001;function Jf(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Kf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kf.Float16Array=Float16Array);function $f(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function pr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pd(){let n=pr("canvas");return n.style.display="block",n}var cu={},mr=null;function jr(...n){let t="THREE."+n.shift();mr?mr("log",t,...n):console.log(t,...n)}function Id(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=Id(n);let t="THREE."+n.shift();if(mr)mr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Id(n);let t="THREE."+n.shift();if(mr)mr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ti(...n){let t=n.join(" ");t in cu||(cu[t]=!0,ce(...n))}function Dd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ld={[Ca]:Ca,[Ia]:fr,[Da]:Da,[dr]:La,[Pa]:Pa,[fr]:Ia,[Na]:Na,[La]:dr},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hu=1234567,Yr=Math.PI/180,gr=180/Math.PI;function ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function Sh(n,t){return(n%t+t)%t}function jf(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qf(n,t,e){return n!==t?(e-n)/(t-n):0}function Zr(n,t,e){return(1-e)*n+e*t}function tp(n,t,e,i){return Zr(n,t,1-Math.exp(-e*i))}function ep(n,t=1){return t-Math.abs(Sh(n,t*2)-t)}function np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function ip(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rp(n,t){return n+Math.random()*(t-n)}function op(n){return n*(.5-Math.random())}function ap(n){n!==void 0&&(hu=n);let t=hu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lp(n){return n*Yr}function cp(n){return n*gr}function hp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function up(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Po(n){return Math.pow(2,Math.floor(Math.log2(n)))}function dp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),u=o((t+i)/2),h=r((t-i)/2),f=o((t-i)/2),p=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*d,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*d,a*c);break;case"ZYZ":n.set(l*d,l*p,a*u,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xl(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Eh(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Th(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Xl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Io={DEG2RAD:Yr,RAD2DEG:gr,generateUUID:ys,clamp:ge,euclideanModulo:Sh,mapLinear:jf,inverseLerp:Qf,lerp:Zr,damp:tp,pingpong:ep,smoothstep:np,smootherstep:ip,randInt:sp,randFloat:rp,randFloatSpread:op,seededRandom:ap,degToRad:lp,radToDeg:cp,isPowerOfTwo:hp,ceilPowerOfTwo:up,floorPowerOfTwo:Po,setQuaternionFromProperEuler:dp,normalize:Th,denormalize:Eh},Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var Xt=Ph,qe=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(h!==v||l!==f||c!==p||u!==d){let g=l*f+c*p+u*d+h*v;g<0&&(f=-f,p=-p,d=-d,v=-v,g=-g);let m=1-a;if(g<.9995){let x=Math.acos(g),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,l=l*m+f*a,c=c*m+p*a,u=u*m+d*a,h=h*m+v*a}else{l=l*m+f*a,c=c*m+p*a,u=u*m+d*a,h=h*m+v*a;let x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=a*d+u*h+l*p-c*f,t[e+1]=l*d+u*f+c*h-a*p,t[e+2]=c*d+u*p+a*f-l*h,t[e+3]=u*d-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"YXZ":this._x=f*u*h+c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"ZXY":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h-f*p*d;break;case"ZYX":this._x=f*u*h-c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h+f*p*d;break;case"YZX":this._x=f*u*h+c*p*d,this._y=c*p*h+f*u*d,this._z=c*u*d-f*p*h,this._w=c*u*h-f*p*d;break;case"XZY":this._x=f*u*h-c*p*d,this._y=c*p*h-f*u*d,this._z=c*u*d+f*p*h,this._w=c*u*h+f*p*d;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var I=Ih,mc=new I,uu=new qe,Dh=class Dh{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],d=i[8],v=s[0],g=s[3],m=s[6],x=s[1],M=s[4],y=s[7],S=s[2],b=s[5],_=s[8];return r[0]=o*v+a*x+l*S,r[3]=o*g+a*M+l*b,r[6]=o*m+a*y+l*_,r[1]=c*v+u*x+h*S,r[4]=c*g+u*M+h*b,r[7]=c*m+u*y+h*_,r[2]=f*v+p*x+d*S,r[5]=f*g+p*M+d*b,r[8]=f*m+p*y+d*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,d=e*h+i*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=h*v,t[1]=(s*c-u*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=p*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Dh.prototype.isMatrix3=!0;var xe=Dh,gc=new xe,du=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fp(){let n={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=ur(s.r),s.g=ur(s.g),s.b=ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ts?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Is]:{primaries:t,whitePoint:i,transfer:Kr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:t,whitePoint:i,transfer:ze,toXYZ:du,fromXYZ:fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),n}var Re=fp();function Zi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Zs,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Zs===void 0&&(Zs=pr("canvas")),Zs.width=t.width,Zs.height=t.height;let s=Zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Zs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=pr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zi(e[i]/255)*255):e[i]=Zi(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pp=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_c(s[o].image)):r.push(_c(s[o]))}else r=_c(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var mp=0,xc=new I,Fn=class n extends pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ni,s=ni,r=bn,o=Kn,a=Qn,l=$n,c=n.DEFAULT_ANISOTROPY,u=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=ys(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=ch;Fn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(p+1)/2,S=(m+1)/2,b=(u+f)/4,_=(h+v)/4,E=(d+g)/4;return M>y&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=_/i):y>S?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=E/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=_/r,s=E/r),this.set(i,s,r,e),this}let x=Math.sqrt((g-d)*(g-d)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-d)/x,this.y=(h-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var Ne=Lh,Ba=class extends pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends Ba{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ds=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ll=class ll{constructor(t,e,i,s,r,o,a,l,c,u,h,f,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,p,d,v,g)}set(t,e,i,s,r,o,a,l,c,u,h,f,p,d,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ll().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+d*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=d+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f+v*a,e[4]=d*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-d,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,d=c*u,v=c*h;e[0]=f-v*a,e[4]=-o*h,e[8]=d+p*a,e[1]=p+d*a,e[5]=o*u,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*u,p=o*h,d=a*u,v=a*h;e[0]=l*u,e[4]=d*c-p,e[8]=f*c+v,e[1]=l*h,e[5]=v*c+f,e[9]=p*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=v-f*h,e[8]=d*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+d,e[10]=f-v*h}else if(t.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+v,e[5]=o*u,e[9]=p*h-d,e[2]=d*h-p,e[6]=a*u,e[10]=v*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gp,t,_p)}lookAt(t,e,i){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),as.crossVectors(i,Xn),as.lengthSq()===0&&(Math.abs(i.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),as.crossVectors(i,Xn)),as.normalize(),Yo.crossVectors(Xn,as),s[0]=as.x,s[4]=Yo.x,s[8]=Xn.x,s[1]=as.y,s[5]=Yo.y,s[9]=Xn.y,s[2]=as.z,s[6]=Yo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],d=i[2],v=i[6],g=i[10],m=i[14],x=i[3],M=i[7],y=i[11],S=i[15],b=s[0],_=s[4],E=s[8],C=s[12],R=s[1],D=s[5],O=s[9],U=s[13],z=s[2],q=s[6],Y=s[10],G=s[14],Z=s[3],J=s[7],K=s[11],ut=s[15];return r[0]=o*b+a*R+l*z+c*Z,r[4]=o*_+a*D+l*q+c*J,r[8]=o*E+a*O+l*Y+c*K,r[12]=o*C+a*U+l*G+c*ut,r[1]=u*b+h*R+f*z+p*Z,r[5]=u*_+h*D+f*q+p*J,r[9]=u*E+h*O+f*Y+p*K,r[13]=u*C+h*U+f*G+p*ut,r[2]=d*b+v*R+g*z+m*Z,r[6]=d*_+v*D+g*q+m*J,r[10]=d*E+v*O+g*Y+m*K,r[14]=d*C+v*U+g*G+m*ut,r[3]=x*b+M*R+y*z+S*Z,r[7]=x*_+M*D+y*q+S*J,r[11]=x*E+M*O+y*Y+S*K,r[15]=x*C+M*U+y*G+S*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],d=t[3],v=t[7],g=t[11],m=t[15],x=l*p-c*f,M=a*p-c*h,y=a*f-l*h,S=o*p-c*u,b=o*f-l*u,_=o*h-a*u;return e*(v*x-g*M+m*y)-i*(d*x-g*S+m*b)+s*(d*M-v*S+m*_)-r*(d*y-v*b+g*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-i*(r*u-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],d=t[12],v=t[13],g=t[14],m=t[15],x=e*a-i*o,M=e*l-s*o,y=e*c-r*o,S=i*l-s*a,b=i*c-r*a,_=s*c-r*l,E=u*v-h*d,C=u*g-f*d,R=u*m-p*d,D=h*g-f*v,O=h*m-p*v,U=f*m-p*g,z=x*U-M*O+y*D+S*R-b*C+_*E;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/z;return t[0]=(a*U-l*O+c*D)*q,t[1]=(s*O-i*U-r*D)*q,t[2]=(v*_-g*b+m*S)*q,t[3]=(f*b-h*_-p*S)*q,t[4]=(l*R-o*U-c*C)*q,t[5]=(e*U-s*R+r*C)*q,t[6]=(g*y-d*_-m*M)*q,t[7]=(u*_-f*y+p*M)*q,t[8]=(o*O-a*R+c*E)*q,t[9]=(i*R-e*O-r*E)*q,t[10]=(d*b-v*y+m*x)*q,t[11]=(h*y-u*b-p*x)*q,t[12]=(a*C-o*D-l*E)*q,t[13]=(e*D-i*C+s*E)*q,t[14]=(v*M-d*S-g*x)*q,t[15]=(u*S-h*M+f*x)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,d=r*h,v=o*u,g=o*h,m=a*h,x=l*c,M=l*u,y=l*h,S=i.x,b=i.y,_=i.z;return s[0]=(1-(v+m))*S,s[1]=(p+y)*S,s[2]=(d-M)*S,s[3]=0,s[4]=(p-y)*b,s[5]=(1-(f+m))*b,s[6]=(g+x)*b,s[7]=0,s[8]=(d+M)*_,s[9]=(g-x)*_,s[10]=(1-(f+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Js.set(s[0],s[1],s[2]).length(),a=Js.set(s[4],s[5],s[6]).length(),l=Js.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hi.copy(this);let c=1/o,u=1/a,h=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=u,hi.elements[5]*=u,hi.elements[6]*=u,hi.elements[8]*=h,hi.elements[9]*=h,hi.elements[10]*=h,e.setFromRotationMatrix(hi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ii,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===ii)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===$r)d=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ii,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===ii)d=-2/(o-r),v=-(o+r)/(o-r);else if(a===$r)d=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ll.prototype.isMatrix4=!0;var ye=ll,Js=new I,hi=new ye,gp=new I(0,0,0),_p=new I(1,1,1),as=new I,Yo=new I,Xn=new I,pu=new ye,mu=new qe,si=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mu.setFromEuler(this),this.setFromQuaternion(mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};si.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,gu=new I,Ks=new qe,Gi=new ye,Zo=new I,zr=new I,vp=new I,yp=new qe,_u=new I(1,0,0),xu=new I(0,1,0),vu=new I(0,0,1),yu={type:"added"},Mp={type:"removed"},$s={type:"childadded",child:null},vc={type:"childremoved",child:null},yc=!0,Mc=!0,ri=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,e=new si,i=new qe,s=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new xe}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.multiply(Ks),this}rotateOnWorldAxis(t,e){return Ks.setFromAxisAngle(t,e),this.quaternion.premultiply(Ks),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return gu.copy(t).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Zo.copy(t):Zo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(zr,Zo,this.up):Gi.lookAt(Zo,zr,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Ks.setFromRotationMatrix(Gi),this.quaternion.premultiply(Ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),$s.child=t,this.dispatchEvent($s),$s.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mp),vc.child=t,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),$s.child=t,this.dispatchEvent($s),$s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};ri.DEFAULT_UP=new I(0,1,0);var Qe=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},bp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Qe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},ws={h:0,s:0,l:0};function bc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var pe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Re.workingColorSpace){return this.r=t,this.g=e,this.b=i,Re.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Re.workingColorSpace){if(t=Sh(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=bc(o,r,t+1/3),this.g=bc(o,r,t),this.b=bc(o,r,t-1/3)}return Re.colorSpaceToWorking(this,s),this}setStyle(t,e=Zn){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Zn){let i=Nd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=ur(t.r),this.g=ur(t.g),this.b=ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Zn){return Re.workingToColorSpace(Cn.copy(this),t),Math.round(ge(Cn.r*255,0,255))*65536+Math.round(ge(Cn.g*255,0,255))*256+Math.round(ge(Cn.b*255,0,255))}getHexString(t=Zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Re.workingColorSpace){Re.workingToColorSpace(Cn.copy(this),e);let i=Cn.r,s=Cn.g,r=Cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Re.workingColorSpace){return Re.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=Zn){Re.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,i=Cn.g,s=Cn.b;return t!==Zn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(ws),ui.s===0&&(ui.h=ws.h),ws.s===0&&(ws.h=ui.h);let i=Zr(ui.h,ws.h,e),s=Zr(ui.s,ws.s,e),r=Zr(ui.l,ws.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new pe;pe.NAMES=Nd;var Ls=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new si,this.environmentIntensity=1,this.environmentRotation=new si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new I,Wi=new I,Sc=new I,qi=new I,js=new I,Qs=new I,Mu=new I,Ec=new I,Tc=new I,wc=new I,Ac=new Ne,Rc=new Ne,Cc=new Ne,Qr=class n{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){di.subVectors(s,e),Wi.subVectors(i,e),Sc.subVectors(t,e);let o=di.dot(di),a=di.dot(Wi),l=di.dot(Sc),c=Wi.dot(Wi),u=Wi.dot(Sc),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,d=(o*u-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ac.setScalar(0),Rc.setScalar(0),Cc.setScalar(0),Ac.fromBufferAttribute(t,e),Rc.fromBufferAttribute(t,i),Cc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ac,r.x),o.addScaledVector(Rc,r.y),o.addScaledVector(Cc,r.z),o}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Wi.subVectors(t,e),di.cross(Wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),di.cross(Wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;js.subVectors(s,i),Qs.subVectors(r,i),Ec.subVectors(t,i);let l=js.dot(Ec),c=Qs.dot(Ec);if(l<=0&&c<=0)return e.copy(i);Tc.subVectors(t,s);let u=js.dot(Tc),h=Qs.dot(Tc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(i).addScaledVector(js,o);wc.subVectors(t,r);let p=js.dot(wc),d=Qs.dot(wc);if(d>=0&&p<=d)return e.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Qs,a);let g=u*d-p*h;if(g<=0&&h-u>=0&&p-d>=0)return Mu.subVectors(r,s),a=(h-u)/(h-u+(p-d)),e.copy(s).addScaledVector(Mu,a);let m=1/(g+v+f);return o=v*m,a=f*m,e.copy(i).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,fi):fi.fromBufferAttribute(r,o),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Hr),Ko.subVectors(this.max,Hr),tr.subVectors(t.a,Hr),er.subVectors(t.b,Hr),nr.subVectors(t.c,Hr),!Pc(Sp,tr,er,nr,Ko)))return!1;ls.subVectors(er,tr),cs.subVectors(nr,er),As.subVectors(tr,nr);let e=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-As.z,As.y,ls.z,0,-ls.x,cs.z,0,-cs.x,As.z,0,-As.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-As.y,As.x,0];return Pc(e,tr,er,nr,Ko)?($o.crossVectors(ls,cs),e=[$o.x,$o.y,$o.z],Pc(e,tr,er,nr,Ko)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Xi=[new I,new I,new I,new I,new I,new I,new I,new I],fi=new I,Jo=new Bn,tr=new I,er=new I,nr=new I,ls=new I,cs=new I,As=new I,Hr=new I,Ko=new I,$o=new I,Rs=new I,Sp=[1,0,0,0,1,0,0,0,1];function Pc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Rs.fromArray(n,r);let a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=t.dot(Rs),c=e.dot(Rs),u=i.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ln=new I,jo=new Xt,Ep=0,_n=class extends pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ep++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Xl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)jo.fromBufferAttribute(this,e),jo.applyMatrix3(t),this.setXY(e,jo.x,jo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix3(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.array)}};var to=class extends _n{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var eo=class extends _n{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var he=class extends _n{constructor(t,e,i){super(new Float32Array(t),e,i)}},Tp=new Bn,kr=new I,Ic=new I,Pn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Tp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Ic)),this.expandByPoint(kr.copy(t.center).sub(Ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},wp=0,ei=new ye,Dc=new ri,ir=new I,Yn=new Bn,Vr=new Bn,Si=new I,Qo=new I,ta=new I,Le=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jf(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,i){return ei.makeTranslation(t,e,i),this.applyMatrix4(ei),this}scale(t,e,i){return ei.makeScale(t,e,i),this.applyMatrix4(ei),this}lookAt(t){return Dc.lookAt(t),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qo.addVectors(this.boundingBox.min,Yn.min),ta.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Qo),this.boundingBox.expandByPoint(ta)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qo.addVectors(Yn.min,Vr.min),ta.addVectors(Yn.max,Vr.max),Yn.expandByPoint(Qo),Yn.expandByPoint(ta)):(Yn.expandByPoint(Vr.min),Yn.expandByPoint(Vr.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Si.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Si));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Si.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),Si.add(ir)),s=Math.max(s,i.distanceToSquared(Si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new I,l[C]=new I;let u=new I,h=new I,f=new I,p=new Xt,d=new Xt,v=new Xt,g=new I,m=new I;function x(C,R,D){c[C]=c[R]=c[D]=1,u.fromBufferAttribute(i,C),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,D),p.fromBufferAttribute(r,C),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,D),h.sub(u),f.sub(u),d.sub(p),v.sub(p);let O=1/(d.x*v.y-v.x*d.y);isFinite(O)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(O),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-v.x).multiplyScalar(O),a[C].add(g),a[R].add(g),a[D].add(g),l[C].add(m),l[R].add(m),l[D].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,R=M.length;C<R;++C){let D=M[C],O=D.start,U=D.count;for(let z=O,q=Math.min(t.count,O+U);z<q;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new I,S=new I,b=new I,_=new I;function E(C){b.fromBufferAttribute(s,C),_.copy(b);let R=a[C];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),S.crossVectors(_,R);let O=S.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,O)}for(let C=0,R=i.count;C<R;++C)c[C]&&E(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new _n(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),a.add(u),l.add(u),c.add(u),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Si.fromBufferAttribute(t,e),Si.normalize(),t.setXYZ(e,Si.x,Si.y,Si.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,d=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*u;for(let m=0;m<u;m++)f[d++]=c[p++]}return new _n(f,u,h)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ha=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ln=new I,mi=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Xl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _n(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Eh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Th(t,this.data.array)}},Lc=new I,Ap=new I,Rp=new xe,Nn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Lc.subVectors(i,e).cross(Ap.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Rp.getNormalMatrix(t),s=this.coplanarPoint(Lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Cp=0,Ji=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=ys(),this.name="",this.type="Material",this.blending=Ar,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=th,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new pe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Nn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Xt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yi=new I,Nc=new I,ea=new I,na=new I,Ki=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yi.copy(this.origin).addScaledVector(this.direction,e),Yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Nc.copy(t).add(e).multiplyScalar(.5),ea.copy(e).sub(t).normalize(),na.copy(this.origin).sub(Nc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ea),a=na.dot(this.direction),l=-na.dot(ea),c=na.lengthSq(),u=Math.abs(1-o*o),h,f,p,d;if(u>0)if(h=o*l-a,f=o*a-l,d=r*u,h>=0)if(f>=-d)if(f<=d){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-d?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=d?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Nc).addScaledVector(ea,f),p}intersectSphere(t,e){if(t.radius<0)return null;Yi.subVectors(t.center,this.origin);let i=Yi.dot(this.direction),s=Yi.dot(Yi)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yi)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,v=e.y-o.y,g=e.z-o.z,m=i.x-o.x,x=i.y-o.y,M=i.z-o.z,y=Math.abs(l),S=Math.abs(c),b=Math.abs(u),_,E,C,R,D,O,U,z,q,Y,G,Z;if(y>=S&&y>=b?(C=l,O=h,q=d,Z=m,l>=0?(_=c,E=u,R=f,D=p,U=v,z=g,Y=x,G=M):(_=u,E=c,R=p,D=f,U=g,z=v,Y=M,G=x)):S>=b?(C=c,O=f,q=v,Z=x,c>=0?(_=u,E=l,R=p,D=h,U=g,z=d,Y=M,G=m):(_=l,E=u,R=h,D=p,U=d,z=g,Y=m,G=M)):(C=u,O=p,q=g,Z=M,u>=0?(_=l,E=c,R=h,D=f,U=d,z=v,Y=m,G=x):(_=c,E=l,R=f,D=h,U=v,z=d,Y=x,G=m)),C===0)return null;let J=_/C,K=E/C,ut=1/C,Tt=R-J*O,Kt=D-K*O,it=U-J*q,ft=z-K*q,gt=Y-J*Z,Lt=G-K*Z,mt=gt*ft-Lt*it,Yt=Tt*Lt-Kt*gt,de=it*Kt-ft*Tt;if(s){if(mt<0||Yt<0||de<0)return null}else if((mt<0||Yt<0||de<0)&&(mt>0||Yt>0||de>0))return null;let N=mt+Yt+de;if(N===0)return null;let X=ut*(mt*O+Yt*q+de*Z);return(N>0?X<0:X>0)?null:this.at(X/N,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wn=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new si,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new ye,Cs=new Ki,ia=new Pn,Eu=new I,sa=new I,ra=new I,oa=new I,Tu=new I,wu=new I,Au=new I,aa=new Xt,la=new Xt,ca=new Xt,Uc=new Ne,ha=new Ne,Ru=new I,ua=new I,Ie=class extends ri{constructor(t=new Le,e=new Wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){ha.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(Uc.fromBufferAttribute(o[c],e),a?ha.addScaledVector(Uc,h):ha.addScaledVector(Uc.sub(i),h))}i.add(ha)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),Cs.copy(t.ray).recast(t.near),!(ia.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ia,Eu)===null||Cs.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),Cs.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&Cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=o[g.materialIndex],x=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,S=M;y<S;y+=3){let b=a.getX(y),_=a.getX(y+1),E=a.getX(y+2);s=da(this,m,t,i,c,u,h,b,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let g=d,m=v;g<m;g+=3){let x=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=da(this,o,t,i,c,u,h,x,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=o[g.materialIndex],x=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=x,S=M;y<S;y+=3){let b=y,_=y+1,E=y+2;s=da(this,m,t,i,c,u,h,b,_,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=d,m=v;g<m;g+=3){let x=g,M=g+1,y=g+2;s=da(this,o,t,i,c,u,h,x,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Pp(n,t,e,i,s,r,o,a){let l;if(t.side===Sn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===ai,a),l===null)return null;ua.copy(a),ua.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ua);return c<e.near||c>e.far?null:{distance:c,point:ua.clone(),object:n}}function da(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,sa),n.getVertexAttribute("position",l,ra),n.getVertexAttribute("position",c,oa);let u=Pp(n,t,e,i,sa,ra,oa,Ru);if(u){let h=new I;Qr.getBarycoord(Ru,sa,ra,oa,h),s&&(n.getVertexAttribute("uv",a,aa),n.getVertexAttribute("uv",l,la),n.getVertexAttribute("uv",c,ca),u.uv=new Xt().addScaledVector(aa,h.x).addScaledVector(la,h.y).addScaledVector(ca,h.z)),r&&(n.getVertexAttribute("uv1",a,aa),n.getVertexAttribute("uv1",l,la),n.getVertexAttribute("uv1",c,ca),u.uv1=new Xt().addScaledVector(aa,h.x).addScaledVector(la,h.y).addScaledVector(ca,h.z)),o&&(n.getVertexAttribute("normal",a,Tu),n.getVertexAttribute("normal",l,wu),n.getVertexAttribute("normal",c,Au),u.normal=new I().addScaledVector(Tu,h.x).addScaledVector(wu,h.y).addScaledVector(Au,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Qr.getNormal(sa,ra,oa,f.normal),u.face=f,u.barycoord=h}return u}var Ns=class extends Fn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Ve,u=Ve,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends _n{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sr=new ye,Cu=new ye,fa=[],Pu=new Bn,Ip=new ye,Gr=new Ie,Wr=new Pn,Ri=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ai(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ip)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),Pu.copy(t.boundingBox).applyMatrix4(sr),this.boundingBox.union(Pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sr),Wr.copy(t.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Gr.geometry=this.geometry,Gr.material=this.material,Gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),t.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),Cu.multiplyMatrices(i,sr),Gr.matrixWorld=Cu,Gr.raycast(t,fa);for(let o=0,a=fa.length;o<a;o++){let l=fa[o];l.instanceId=r,l.object=this,e.push(l)}fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ns(new Float32Array(s*this.count),s,this.count,Qi,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Pn,Dp=new Xt(.5,.5),pa=new I,Us=class{constructor(t=new Nn,e=new Nn,i=new Nn,s=new Nn,r=new Nn,o=new Nn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ii,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],d=r[8],v=r[9],g=r[10],m=r[11],x=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,p-u,m-d,S-x).normalize(),s[1].setComponents(c+o,p+u,m+d,S+x).normalize(),s[2].setComponents(c+a,p+h,m+v,S+M).normalize(),s[3].setComponents(c-a,p-h,m-v,S-M).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,p-f,m-g,S-y).normalize();else if(s[4].setComponents(c-l,p-f,m-g,S-y).normalize(),e===ii)s[5].setComponents(c+l,p+f,m+g,S+y).normalize();else if(e===$r)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=Dp.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(pa.x=s.normal.x>0?t.max.x:t.min.x,pa.y=s.normal.y>0?t.max.y:t.min.y,pa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new ye,ka=class n{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Us),i[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Us),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var yr=class extends Ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Va=new I,Ga=new I,Du=new ye,qr=new Ki,ma=new Pn,Fc=new I,Lu=new I,Wa=class extends ri{constructor(t=new Le,e=new yr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Va.fromBufferAttribute(e,s-1),Ga.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Va.distanceTo(Ga);t.setAttribute("lineDistance",new he(i,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;Du.copy(s).invert(),qr.copy(t.ray).applyMatrix4(Du);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=p,g=d-1;v<g;v+=c){let m=u.getX(v),x=u.getX(v+1),M=ga(this,t,qr,l,m,x,v);M&&e.push(M)}if(this.isLineLoop){let v=u.getX(d-1),g=u.getX(p),m=ga(this,t,qr,l,v,g,d-1);m&&e.push(m)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let v=p,g=d-1;v<g;v+=c){let m=ga(this,t,qr,l,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=ga(this,t,qr,l,d-1,p,d-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ga(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Va.fromBufferAttribute(a,s),Ga.fromBufferAttribute(a,r),e.distanceSqToSegment(Va,Ga,Fc,Lu)>i)return;Fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Fc);if(!(c<t.near||c>t.far))return{distance:c,point:Lu.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Nu=new I,Uu=new I,no=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Nu.fromBufferAttribute(e,s),Uu.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Nu.distanceTo(Uu);t.setAttribute("lineDistance",new he(i,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qa=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fu=new ye,Vc=new Ki,_a=new Pn,xa=new I,io=class extends ri{constructor(t=new Le,e=new qa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;Fu.copy(s).invert(),Vc.copy(t.ray).applyMatrix4(Fu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,v=p;d<v;d++){let g=c.getX(d);xa.fromBufferAttribute(h,g),Ou(xa,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let d=f,v=p;d<v;d++)xa.fromBufferAttribute(h,d),Ou(xa,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ou(n,t,e,i,s,r,o){let a=Vc.distanceSqToPoint(n);if(a<e){let l=new I;Vc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var so=class extends Fn{constructor(t=[],e=ji,i,s,r,o,a,l,c,u){super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gi=class extends Fn{constructor(t,e,i=jn,s,r,o,a=Ve,l=Ve,c,u=wi,h=1){if(u!==wi&&u!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ro=class extends gi{constructor(t,e=jn,i=ji,s,r,o=Ve,a=Ve,l,c=wi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},oo=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class n extends Le{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(h,2));function d(v,g,m,x,M,y,S,b,_,E,C){let R=y/_,D=S/E,O=y/2,U=S/2,z=b/2,q=_+1,Y=E+1,G=0,Z=0,J=new I;for(let K=0;K<Y;K++){let ut=K*D-U;for(let Tt=0;Tt<q;Tt++){let Kt=Tt*R-O;J[v]=Kt*x,J[g]=ut*M,J[m]=z,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=b>0?1:-1,u.push(J.x,J.y,J.z),h.push(Tt/_),h.push(1-K/E),G+=1}}for(let K=0;K<E;K++)for(let ut=0;ut<_;ut++){let Tt=f+ut+q*K,Kt=f+ut+q*(K+1),it=f+(ut+1)+q*(K+1),ft=f+(ut+1)+q*K;l.push(Tt,Kt,ft),l.push(Kt,it,ft),Z+=6}a.addGroup(p,Z,C),p+=Z,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ao=class n extends Le{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],u=e/2,h=Math.PI/2*t,f=e,p=2*h+f,d=i*2+r,v=s+1,g=new I,m=new I;for(let x=0;x<=d;x++){let M=0,y=0,S=0,b=0;if(x<=i){let C=x/i,R=C*Math.PI/2;y=-u-t*Math.cos(R),S=t*Math.sin(R),b=-t*Math.cos(R),M=C*h}else if(x<=i+r){let C=(x-i)/r;y=-u+C*e,S=t,b=0,M=h+C*f}else{let C=(x-i-r)/i,R=C*Math.PI/2;y=u+t*Math.sin(R),S=t*Math.cos(R),b=t*Math.sin(R),M=h+f+C*h}let _=Math.max(0,Math.min(1,M/p)),E=0;x===0?E=-.5/s:x===d&&(E=.5/s);for(let C=0;C<=s;C++){let R=C/s,D=R*Math.PI*2,O=Math.sin(D),U=Math.cos(D);m.x=-S*U,m.y=y,m.z=S*O,a.push(m.x,m.y,m.z),g.set(-S*U,b,S*O),g.normalize(),l.push(g.x,g.y,g.z),c.push(R+E,_)}if(x>0){let C=(x-1)*v;for(let R=0;R<s;R++){let D=C+R,O=C+R+1,U=x*v+R,z=x*v+R+1;o.push(D,O,U),o.push(O,z,U)}}}this.setIndex(o),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lo=class n extends Le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new I,u=new Xt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_i=class n extends Le{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],d=0,v=[],g=i/2,m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new he(h,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function x(){let y=new I,S=new I,b=0,_=(e-t)/i;for(let E=0;E<=r;E++){let C=[],R=E/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let U=O/s,z=U*l+a,q=Math.sin(z),Y=Math.cos(z);S.x=D*q,S.y=-R*i+g,S.z=D*Y,h.push(S.x,S.y,S.z),y.set(q,_,Y).normalize(),f.push(y.x,y.y,y.z),p.push(U,1-R),C.push(d++)}v.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let R=v[C][E],D=v[C+1][E],O=v[C+1][E+1],U=v[C][E+1];(t>0||C!==0)&&(u.push(R,D,U),b+=3),(e>0||C!==r-1)&&(u.push(D,O,U),b+=3)}c.addGroup(m,b,0),m+=b}function M(y){let S=d,b=new Xt,_=new I,E=0,C=y===!0?t:e,R=y===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,g*R,0),f.push(0,R,0),p.push(.5,.5),d++;let D=d;for(let O=0;O<=s;O++){let z=O/s*l+a,q=Math.cos(z),Y=Math.sin(z);_.x=C*Y,_.y=g*R,_.z=C*q,h.push(_.x,_.y,_.z),f.push(0,R,0),b.x=q*.5+.5,b.y=Y*.5*R+.5,p.push(b.x,b.y),d++}for(let O=0;O<s;O++){let U=S+O,z=D+O;y===!0?u.push(z,z+1,U):u.push(z+1,z,U),E+=3}c.addGroup(m,E,y===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xa=class n extends Le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),u(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new I,y=new I,S=new I;for(let b=0;b<e.length;b+=3)p(e[b+0],M),p(e[b+1],y),p(e[b+2],S),l(M,y,S,x)}function l(x,M,y,S){let b=S+1,_=[];for(let E=0;E<=b;E++){_[E]=[];let C=x.clone().lerp(y,E/b),R=M.clone().lerp(y,E/b),D=b-E;for(let O=0;O<=D;O++)O===0&&E===b?_[E][O]=C:_[E][O]=C.clone().lerp(R,O/D)}for(let E=0;E<b;E++)for(let C=0;C<2*(b-E)-1;C++){let R=Math.floor(C/2);C%2===0?(f(_[E][R+1]),f(_[E+1][R]),f(_[E][R])):(f(_[E][R+1]),f(_[E+1][R+1]),f(_[E+1][R]))}}function c(x){let M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function u(){let x=new I;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=g(x)/2/Math.PI+.5,S=m(x)/Math.PI+.5;o.push(y,1-S)}d(),h()}function h(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],S=o[x+4],b=Math.max(M,y,S),_=Math.min(M,y,S);b>.9&&_<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),S<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function d(){let x=new I,M=new I,y=new I,S=new I,b=new Xt,_=new Xt,E=new Xt;for(let C=0,R=0;C<r.length;C+=9,R+=6){x.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),_.set(o[R+2],o[R+3]),E.set(o[R+4],o[R+5]),S.copy(x).add(M).add(y).divideScalar(3);let D=g(S);v(b,R+0,x,D),v(_,R+2,M,D),v(E,R+4,y,D)}}function v(x,M,y,S){S<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ya=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(o-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Xt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,s=[],r=[],o=[],a=new I,l=new ye;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Bu(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}var co=class extends Ya{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Xt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return i.set(Bu(a,l.x,c.x,u.x,h.x),Bu(a,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Xt().fromArray(s))}return this}};function Lp(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ud(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Bp(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let u=a,h=l;for(let f=e;f<s;f+=e){let p=n[f],d=n[f+1];p<a&&(a=p),d<l&&(l=d),p>u&&(u=p),d>h&&(h=d)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ho(r,o,e,a,l,c,0),o}function Ud(n,t,e,i,s){let r;if(s===Jp(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=zu(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=zu(o/i|0,n[o],n[o+1],r);return r&&Mr(r,r.next)&&(fo(r),r=r.next),r}function Fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mr(e,e.next)||je(e.prev,e,e.next)===0)){if(fo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ho(n,t,e,i,s,r,o){if(!n)return;!o&&r&&Gp(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Up(n,i,s,r):Np(n)){t.push(l.i,n.i,c.i),fo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Fp(Fs(n),t),ho(n,t,e,i,s,r,2)):o===2&&Op(n,t,e,i,s,r):ho(Fs(n),t,e,i,s,r,1);break}}}function Np(n){let t=n.prev,e=n,i=n.next;if(je(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=u&&d.x<=f&&d.y>=h&&d.y<=p&&Xr(s,a,r,l,o,c,d.x,d.y)&&je(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Up(n,t,e,i){let s=n.prev,r=n,o=n.next;if(je(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(u,h,f),v=Math.max(a,l,c),g=Math.max(u,h,f),m=Gc(p,d,t,e,i),x=Gc(v,g,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=x;){if(M.x>=p&&M.x<=v&&M.y>=d&&M.y<=g&&M!==s&&M!==o&&Xr(a,u,l,h,c,f,M.x,M.y)&&je(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=p&&y.x<=v&&y.y>=d&&y.y<=g&&y!==s&&y!==o&&Xr(a,u,l,h,c,f,y.x,y.y)&&je(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=p&&M.x<=v&&M.y>=d&&M.y<=g&&M!==s&&M!==o&&Xr(a,u,l,h,c,f,M.x,M.y)&&je(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=g&&y!==s&&y!==o&&Xr(a,u,l,h,c,f,y.x,y.y)&&je(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fp(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Mr(i,s)&&Od(i,e,e.next,s)&&uo(i,s)&&uo(s,i)&&(t.push(i.i,e.i,s.i),fo(e),fo(e.next),e=n=s),e=e.next}while(e!==n);return Fs(e)}function Op(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xp(o,a)){let l=Bd(o,a);o=Fs(o,o.next),l=Fs(l,l.next),ho(o,t,e,i,s,r,0),ho(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Bp(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ud(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(qp(c))}s.sort(zp);for(let r=0;r<s.length;r++)e=Hp(s[r],e);return e}function zp(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Hp(n,t){let e=kp(n,t);if(!e)return t;let i=Bd(e,n);return Fs(i,i.next),Fs(e,e.next)}function kp(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Mr(n,e))return e;do{if(Mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Fd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);uo(e,n)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Vp(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Vp(n,t){return je(n.prev,n,t.prev)<0&&je(t.next,n,n.next)<0}function Gp(n,t,e,i){let s=n;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Wp(s)}function Wp(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Gc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qp(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Fd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Fd(n,t,e,i,s,r,o,a)}function Xp(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Yp(n,t)&&(uo(n,t)&&uo(t,n)&&Zp(n,t)&&(je(n.prev,n,t.prev)||je(n,t.prev,t))||Mr(n,t)&&je(n.prev,n,n.next)>0&&je(t.prev,t,t.next)>0)}function je(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mr(n,t){return n.x===t.x&&n.y===t.y}function Od(n,t,e,i){let s=ya(je(n,t,e)),r=ya(je(n,t,i)),o=ya(je(e,i,n)),a=ya(je(e,i,t));return!!(s!==r&&o!==a||s===0&&va(n,e,t)||r===0&&va(n,i,t)||o===0&&va(e,n,i)||a===0&&va(e,t,i))}function va(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ya(n){return n>0?1:n<0?-1:0}function Yp(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function uo(n,t){return je(n.prev,n,n.next)<0?je(n,t,n.next)>=0&&je(n,n.prev,t)>=0:je(n,t,n.prev)<0||je(n,n.next,t)<0}function Zp(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Bd(n,t){let e=Wc(n.i,n.x,n.y),i=Wc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function zu(n,t,e,i){let s=Wc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function fo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Wc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jp(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var qc=class{static triangulate(t,e,i=2){return Lp(t,e,i)}},$i=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Hu(t),ku(i,t);let o=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ku(i,e[l]);let a=qc.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hu(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function ku(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pi=class n extends Xa{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},po=class n extends Le{constructor(t=[new Xt(0,-.5),new Xt(.5,0),new Xt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ge(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/e,h=new I,f=new Xt,p=new I,d=new I,v=new I,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-g,p.z=m*0,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let x=0;x<=e;x++){let M=i+x*u*s,y=Math.sin(M),S=Math.cos(M);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*y,h.y=t[b].y,h.z=t[b].x*S,o.push(h.x,h.y,h.z),f.x=x/e,f.y=b/(t.length-1),a.push(f.x,f.y);let _=l[3*b+0]*y,E=l[3*b+1],C=l[3*b+0]*S;c.push(_,E,C)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let y=M+x*t.length,S=y,b=y+t.length,_=y+t.length+1,E=y+1;r.push(S,b,E),r.push(_,E,b)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(a,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Os=class n extends Le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],d=[],v=[],g=[];for(let m=0;m<u;m++){let x=m*f-o;for(let M=0;M<c;M++){let y=M*h-r;d.push(y,-x,0),v.push(0,0,1),g.push(M/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let M=x+c*m,y=x+c*(m+1),S=x+1+c*(m+1),b=x+1+c*m;p.push(M,y,b),p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var ds=class n extends Le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new I,f=new I,p=[],d=[],v=[],g=[];for(let m=0;m<=i;m++){let x=[],M=m/i,y=o+M*a,S=t*Math.cos(y),b=Math.sqrt(t*t-S*S),_=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let C=E/e,R=s+C*r;h.x=-b*Math.cos(R),h.y=S,h.z=b*Math.sin(R),d.push(h.x,h.y,h.z),f.copy(h).normalize(),v.push(f.x,f.y,f.z),g.push(C+_,1-M),x.push(c++)}u.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let M=u[m][x+1],y=u[m][x],S=u[m+1][x],b=u[m+1][x+1];(m!==0||o>0)&&p.push(M,y,b),(m!==i-1||l<Math.PI)&&p.push(y,S,b)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(v,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var mo=class extends Le{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],i=new Set,s=new I,r=new I;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){let h=l[c],f=h.start,p=h.count;for(let d=f,v=Math.min(a.count,f+p);d<v;d+=3)for(let g=0;g<3;g++){let m=a.getX(d+g),x=a.getX(d+(g+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,x),Vu(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let u=3*a+c,h=3*a+(c+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,h),Vu(s,r,i)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new he(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function Vu(n,t,e){let i=`${n.x},${n.y},${n.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${n.x},${n.y},${n.z}`;return e.has(i)===!0||e.has(s)===!0?!1:(e.add(i),e.add(s),!0)}function Vs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Gu(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Gu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=Vs(n[e]);for(let s in i)t[s]=i[s]}return t}function Gu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function wh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}var Do={clone:Vs,merge:In},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new pe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Xt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new I().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ne().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Za=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ja=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ma(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var fs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends fs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:r=t,a=2*e-i;break;case kc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*i-e;break;case kc:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(i-e)/(s-e),v=d*d,g=v*d,m=-f*g+2*f*v-f*d,x=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*d+1,M=(-1-p)*g+(1.5+p)*v+.5*d,y=p*g-p*v;for(let S=0;S!==a;++S)r[S]=m*o[u+S]+x*o[c+S]+M*o[l+S]+y*o[h+S];return r}},ja=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},Qa=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends fs{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let d=(i-e)/(s-e),v=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*d;return r}let f=a*2,p=t-1;for(let d=0;d!==a;++d){let v=o[c+d],g=o[l+d],m=p*f+d*2,x=h[m],M=h[m+1],y=t*f+d*2,S=u[y],b=u[y+1],_=tm(i,e,x,S,s);r[d]=zd(_,v,M,b,g)}return r}};function zd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Qp(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function tm(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=zd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Qp(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ma(t.settings)&&(i.settings={inTangents:rr(t.settings.inTangents,Array),outTangents:rr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return wa;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ma(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ma(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&$f(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let d=0;d!==i;++d){let v=e[h+d];if(v!==e[f+d]||v!==e[p+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)e[f+p]=e[h+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Wu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function qu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Fa;var ps=class extends Jn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=Jr;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};el.prototype.ValueTypeName="color";var nl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};nl.prototype.ValueTypeName="number";var il=class extends fs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)qe.slerpFlat(r,0,o,c-a,o,c,l);return r}},go=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}};go.prototype.ValueTypeName="quaternion";go.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Jn{constructor(t,e,i){super(t,e,i)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=Jr;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};sl.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Xu(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Xu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Xu(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var rl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],d=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hd=new rl,br=class{constructor(t){this.manager=t!==void 0?t:Hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};br.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=new WeakMap,ol=class extends br{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Ra.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let h=or.get(o);h===void 0&&(h=[],or.set(o,h)),h.push({onLoad:e,onError:s})}return o}let a=pr("img");function l(){u(),e&&e(this);let h=or.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}or.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),Ra.remove(`image:${t}`);let f=or.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(h)}or.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ra.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var _o=class extends br{constructor(t){super(t)}load(t,e,i,s){let r=new Fn,o=new ol(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var ba=new I,Sa=new qe,Ei=new I,xo=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ba,Sa,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Sa,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(ba,Sa,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ba,Sa,Ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},hs=new I,Yu=new Xt,Zu=new Xt,Un=class extends xo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hs.x,hs.y).multiplyScalar(-t/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hs.x,hs.y).multiplyScalar(-t/hs.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,Zu),e.subVectors(Zu,Yu)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sr=class extends xo{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gs=class extends Le{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},_s=class extends Ha{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var ar=-90,lr=1,Er=class extends ri{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(ar,lr,t,e);s.layers=this.layers,this.add(s);let r=new Un(ar,lr,t,e);r.layers=this.layers,this.add(r);let o=new Un(ar,lr,t,e);o.layers=this.layers,this.add(o);let a=new Un(ar,lr,t,e);a.layers=this.layers,this.add(a);let l=new Un(ar,lr,t,e);l.layers=this.layers,this.add(l);let c=new Un(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},al=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",em=new RegExp("["+Ah+"]","g"),Rh="[^"+Ah+"]",nm="[^"+Ah.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Rh),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rh),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rh),am=new RegExp("^"+im+sm+rm+om+"$"),lm=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],Xc=class{constructor(t,e,i){let s=i||We.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},We=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(em,"")}static parseTrackName(t){let e=am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(i)||Ea.includes(e.objectIndex)||Ea.includes(s)||Ea.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};We.Composite=Xc;We.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};We.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};We.prototype.GetterByBindingType=[We.prototype._getValue_direct,We.prototype._getValue_array,We.prototype._getValue_arrayElement,We.prototype._getValue_toArray];We.prototype.SetterByBindingTypeAndVersioning=[[We.prototype._setValue_direct,We.prototype._setValue_direct_setNeedsUpdate,We.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[We.prototype._setValue_array,We.prototype._setValue_array_setNeedsUpdate,We.prototype._setValue_array_setMatrixWorldNeedsUpdate],[We.prototype._setValue_arrayElement,We.prototype._setValue_arrayElement_setNeedsUpdate,We.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[We.prototype._setValue_fromArray,We.prototype._setValue_fromArray_setNeedsUpdate,We.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Ju=new ye,Bs=class{constructor(t,e,i=0,s=1/0){this.ray=new Ki(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):fe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ju),this}intersectObject(t,e=!0,i=[]){return Yc(t,this,i,e),i.sort(Ku),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Yc(t[s],this,i,e);return i.sort(Ku),i}};function Ku(n,t){return n.distance-t.distance}function Yc(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Yc(r[o],t,e,!0)}}var Tr=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Nh=class Nh{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var Zc=Nh;var $u=new I,Ta=new I,cr=new I,hr=new I,Oc=new I,cm=new I,hm=new I,vo=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$u.subVectors(t,this.start),Ta.subVectors(this.end,this.start);let i=Ta.dot(Ta);if(i===0)return 0;let r=Ta.dot($u)/i;return e&&(r=ge(r,0,1)),r}closestPointToPoint(t,e,i){let s=this.closestPointToPointParameter(t,e);return this.delta(i).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=cm,i=hm){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,u=t.end;cr.subVectors(c,a),hr.subVectors(u,l),Oc.subVectors(a,l);let h=cr.dot(cr),f=hr.dot(hr),p=hr.dot(Oc);if(h<=s&&f<=s)return e.copy(a),i.copy(l),e.distanceToSquared(i);if(h<=s)r=0,o=p/f,o=ge(o,0,1);else{let d=cr.dot(Oc);if(f<=s)o=0,r=ge(-d/h,0,1);else{let v=cr.dot(hr),g=h*f-v*v;g!==0?r=ge((v*p-d*f)/g,0,1):r=0,o=(v*r+p)/f,o<0?(o=0,r=ge(-d/h,0,1)):o>1&&(o=1,r=ge((v-d)/h,0,1))}}return e.copy(a).addScaledVector(cr,r),i.copy(l).addScaledVector(hr,o),e.distanceToSquared(i)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var yo=class extends pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ch(n,t,e,i){let s=um(i);switch(e){case mh:return n*t;case Qi:return n*t/s.components*s.byteLength;case fl:return n*t/s.components*s.byteLength;case vs:return n*t*2/s.components*s.byteLength;case pl:return n*t*2/s.components*s.byteLength;case gh:return n*t*3/s.components*s.byteLength;case Qn:return n*t*4/s.components*s.byteLength;case ml:return n*t*4/s.components*s.byteLength;case Eo:case To:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wo:case Ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case _l:case vl:return Math.max(n,16)*Math.max(t,8)/4;case gl:case xl:return Math.max(n,8)*Math.max(t,8)/2;case yl:case Ml:case Sl:case El:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bl:case Ro:case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Cl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Il:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Bl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case zl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hl:case kl:case Vl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gl:case Wl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Co:case ql:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(n){switch(n){case $n:case uh:return{byteLength:1,components:1};case Rr:case dh:case vi:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case jn:case hl:case zn:return{byteLength:4,components:1};case fh:case ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cf(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function fm(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let v=f[p],g=f[d];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++p,f[p]=g)}f.length=p+1;for(let d=0,v=f.length;d<v;d++){let g=f[d];n.bufferSubData(u,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:o,update:a}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t0=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,o0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,d0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,R0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Se={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Dm,color_fragment:Lm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:km,emissivemap_pars_fragment:Vm,colorspace_fragment:Gm,colorspace_pars_fragment:Wm,envmap_fragment:qm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:r0,envmap_vertex:Jm,fog_vertex:Km,fog_pars_vertex:$m,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:t0,lightmap_pars_fragment:e0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:o0,lights_toon_pars_fragment:a0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:h0,lights_physical_pars_fragment:u0,lights_fragment_begin:d0,lights_fragment_maps:f0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:b0,map_particle_pars_fragment:S0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:T0,morphinstance_vertex:w0,morphcolor_vertex:A0,morphnormal_vertex:R0,morphtarget_pars_vertex:C0,morphtarget_vertex:P0,normal_fragment_begin:I0,normal_fragment_maps:D0,normal_pars_fragment:L0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:H0,opaque_fragment:k0,packing:V0,premultiplied_alpha_fragment:G0,project_vertex:W0,dithering_fragment:q0,dithering_pars_fragment:X0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:K0,shadowmap_vertex:$0,shadowmask_pars_fragment:j0,skinbase_vertex:Q0,skinning_pars_vertex:tg,skinning_vertex:eg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:og,transmission_fragment:ag,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:hg,uv_vertex:ug,worldpos_vertex:dg,background_vert:fg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:_g,cube_frag:xg,depth_vert:vg,depth_frag:yg,distance_vert:Mg,distance_frag:bg,equirect_vert:Sg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:wg,meshbasic_vert:Ag,meshbasic_frag:Rg,meshlambert_vert:Cg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Dg,meshnormal_vert:Lg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:Hg,points_vert:kg,points_frag:Vg,shadow_vert:Gg,shadow_frag:Wg,sprite_vert:qg,sprite_frag:Xg},Uo=class extends On{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new so(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Sn,blending:zs});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===Kn&&(e.minFilter=bn),new Er(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Jl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Er(1,10,null),this._boxMesh=new Ie(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ji||t.mapping===xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Kl(n,t,e){return new Uo(n,{minFilter:Kn,generateMipmaps:t,type:vi,colorSpace:Is,depthBuffer:e})}function Pr(n,t,e){return new He({name:n,uniforms:t,vertexShader:Se.cube_vert,fragmentShader:e,side:Sn,blending:zs,depthTest:!1,depthWrite:!1})}function kd(n){return Pr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(n){return Pr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yg=256,Gd=256,Zg=512,Oh=class{constructor(t){this._cubeMapGenerator=new Jl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Po(6/r),16),Yg),a=Math.min(2*o,Gd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Kl(o,!1,!1),i.texture.minFilter=bn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jg());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ji||t.mapping===xs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Po(s),Gd),Zg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jg(){return Pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Hn={basic:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Se.meshbasic_vert,fragmentShader:Se.meshbasic_frag},lambert:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:Se.meshlambert_vert,fragmentShader:Se.meshlambert_frag},phong:{uniforms:In([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Se.meshphong_vert,fragmentShader:Se.meshphong_frag},standard:{uniforms:In([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag},toon:{uniforms:In([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new pe(0)}}]),vertexShader:Se.meshtoon_vert,fragmentShader:Se.meshtoon_frag},matcap:{uniforms:In([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Se.meshmatcap_vert,fragmentShader:Se.meshmatcap_frag},points:{uniforms:In([Ht.points,Ht.fog]),vertexShader:Se.points_vert,fragmentShader:Se.points_frag},dashed:{uniforms:In([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Se.linedashed_vert,fragmentShader:Se.linedashed_frag},depth:{uniforms:In([Ht.common,Ht.displacementmap]),vertexShader:Se.depth_vert,fragmentShader:Se.depth_frag},normal:{uniforms:In([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Se.meshnormal_vert,fragmentShader:Se.meshnormal_frag},sprite:{uniforms:In([Ht.sprite,Ht.fog]),vertexShader:Se.sprite_vert,fragmentShader:Se.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Se.background_vert,fragmentShader:Se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Se.backgroundCube_vert,fragmentShader:Se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Se.cube_vert,fragmentShader:Se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Se.equirect_vert,fragmentShader:Se.equirect_frag},distance:{uniforms:In([Ht.common,Ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Se.distance_vert,fragmentShader:Se.distance_frag},shadow:{uniforms:In([Ht.lights,Ht.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Se.shadow_vert,fragmentShader:Se.shadow_frag}};Hn.physical={uniforms:In([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Se.meshphysical_vert,fragmentShader:Se.meshphysical_frag};var Yl={r:0,b:0,g:0},Kg=new ye,hf=new xe;hf.set(-1,0,0,0,1,0,0,0,1);function $g(n,t,e,i,s,r){let o=new pe(0),a=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,d=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let _=b.mapping;(_===ji||_===xs||_===bo||_===So)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(S):b=t.get(b)}return b}function g(S){let b=S.background,_=p.get(S);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(S,_));let E=S.backgroundBlurriness;if(_.texture!==b||_.version!==b.pmremVersion||_.blurriness!==E){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;d===null&&(d=new Oh(n)),_.renderTarget=d.fromTexture(b,E,_.renderTarget),_.texture!==b&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),b.addEventListener("dispose",_.onTextureDispose),_.texture=b),_.version=b.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function m(S){let b=!1,_=v(S);_===null?M(o,a):_&&_.isColor&&(M(_,1),b=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(S,b){let _=v(b);_&&_.isCubeTexture?(c===void 0&&(c=new Ie(new Ci(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Vs(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hf),c.material.toneMapped=Re.getTransfer(_.colorSpace)!==ze,(u!==_||h!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ie(new Os(2,2),new He({name:"BackgroundMaterial",uniforms:Vs(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Re.getTransfer(_.colorSpace)!==ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(Yl,wh(n)),e.buffers.color.setClear(Yl.r,Yl.g,Yl.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,M(o,a)},render:m,addToRenderList:x,dispose:y}}function jg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(D,O,U,z,q){let Y=!1,G=h(D,z,U,O);r!==G&&(r=G,c(r.object)),Y=p(D,z,U,q),Y&&d(D,z,U,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(D,O,U,z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function h(D,O,U,z){let q=z.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let G=D.isInstancedMesh===!0?D.id:0,Z=Y[G];Z===void 0&&(Z={},Y[G]=Z);let J=Z[U.id];J===void 0&&(J={},Z[U.id]=J);let K=J[q];return K===void 0&&(K=f(l()),J[q]=K),K}function f(D){let O=[],U=[],z=[];for(let q=0;q<e;q++)O[q]=0,U[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:z,object:D,attributes:{},index:null}}function p(D,O,U,z){let q=r.attributes,Y=O.attributes,G=0,Z=U.getAttributes();for(let J in Z)if(Z[J].location>=0){let ut=q[J],Tt=Y[J];if(Tt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Tt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Tt=D.instanceColor)),ut===void 0||ut.attribute!==Tt||Tt&&ut.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==z}function d(D,O,U,z){let q={},Y=O.attributes,G=0,Z=U.getAttributes();for(let J in Z)if(Z[J].location>=0){let ut=Y[J];ut===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor));let Tt={};Tt.attribute=ut,ut&&ut.data&&(Tt.data=ut.data),q[J]=Tt,G++}r.attributes=q,r.attributesNum=G,r.index=z}function v(){let D=r.newAttributes;for(let O=0,U=D.length;O<U;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let U=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;U[D]=1,z[D]===0&&(n.enableVertexAttribArray(D),z[D]=1),q[D]!==O&&(n.vertexAttribDivisor(D,O),q[D]=O)}function x(){let D=r.newAttributes,O=r.enabledAttributes;for(let U=0,z=O.length;U<z;U++)O[U]!==D[U]&&(n.disableVertexAttribArray(U),O[U]=0)}function M(D,O,U,z,q,Y,G){G===!0?n.vertexAttribIPointer(D,O,U,q,Y):n.vertexAttribPointer(D,O,U,z,q,Y)}function y(D,O,U,z){v();let q=z.attributes,Y=U.getAttributes(),G=O.defaultAttributeValues;for(let Z in Y){let J=Y[Z];if(J.location>=0){let K=q[Z];if(K===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let ut=K.normalized,Tt=K.itemSize,Kt=t.get(K);if(Kt===void 0)continue;let it=Kt.buffer,ft=Kt.type,gt=Kt.bytesPerElement,Lt=ft===n.INT||ft===n.UNSIGNED_INT||K.gpuType===hl;if(K.isInterleavedBufferAttribute){let mt=K.data,Yt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,de=K.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let N=0;N<J.locationSize;N++)m(J.location+N,mt.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let N=0;N<J.locationSize;N++)g(J.location+N);n.bindBuffer(n.ARRAY_BUFFER,it);for(let N=0;N<J.locationSize;N++)M(J.location+N,Tt/J.locationSize,ft,ut,Yt*gt,(de+Tt/J.locationSize*N)*gt,Lt)}else{if(K.isInstancedBufferAttribute){for(let mt=0;mt<J.locationSize;mt++)m(J.location+mt,K.meshPerAttribute);D.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let mt=0;mt<J.locationSize;mt++)g(J.location+mt);n.bindBuffer(n.ARRAY_BUFFER,it);for(let mt=0;mt<J.locationSize;mt++)M(J.location+mt,Tt/J.locationSize,ft,ut,Tt*gt,Tt/J.locationSize*mt*gt,Lt)}}else if(G!==void 0){let ut=G[Z];if(ut!==void 0)switch(ut.length){case 2:n.vertexAttrib2fv(J.location,ut);break;case 3:n.vertexAttrib3fv(J.location,ut);break;case 4:n.vertexAttrib4fv(J.location,ut);break;default:n.vertexAttrib1fv(J.location,ut)}}}}x()}function S(){C();for(let D in i){let O=i[D];for(let U in O){let z=O[U];for(let q in z){let Y=z[q];for(let G in Y)u(Y[G].object),delete Y[G];delete z[q]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let U in O){let z=O[U];for(let q in z){let Y=z[q];for(let G in Y)u(Y[G].object),delete Y[G];delete z[q]}}delete i[D.id]}function _(D){for(let O in i){let U=i[O];for(let z in U){let q=U[z];if(q[D.id]===void 0)continue;let Y=q[D.id];for(let G in Y)u(Y[G].object),delete Y[G];delete q[D.id]}}}function E(D){for(let O in i){let U=i[O],z=D.isInstancedMesh===!0?D.id:0,q=U[z];if(q!==void 0){for(let Y in q){let G=q[Y];for(let Z in G)u(G[Z].object),delete G[Z];delete q[Y]}delete U[z],Object.keys(U).length===0&&delete i[O]}}}function C(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function Qg(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let E=_===vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==$n&&_!==zn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ce("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:b}}function e1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Nn,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let d=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,m=n.get(h);if(!s||d===null||d.length===0||r&&!g)r?u(null):c();else{let x=r?0:i,M=x*4,y=m.clippingState||null;l.value=y,y=u(d,f,M,p);for(let S=0;S!==M;++S)y[S]=e[S];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,d){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,d!==!0||g===null){let m=p+v*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,y=p;M!==v;++M,y+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var Wd=256,n1=3,i1=20,uf=256,df=16,s1=3,r1=new I,o1=new pe,$l=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=r1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(o1));let g=new Er(i,s,u);return g.position.copy(a),g.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,t.background=v,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wd,Po(t))}_fromTexture(t,e){t.mapping===ji||t.mapping===xs?this._setSize(t.image.length===0?Wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Kl(t,!1,!1),i=Math.log2(t)-n1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=a1(),this._integrationMaterial=l1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/df);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-s1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(uf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=c1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function a1(){return Pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${uf}u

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
	`)}function l1(){return Pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:df}},`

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
	`)}function c1(){return Pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i1}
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
	`)}function h1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===bo||p===So)if(t.has(f)){let d=t.get(f).texture;return a(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let v=new Uo(d.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===bo||p===So,v=p===ji||p===xs;if(d||v){let g=e.get(f),m=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new $l(n)),g=d?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let x=f.image;return d&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new $l(n)),g=d?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function a(f,p){return p===bo?f.mapping=ji:p===So&&(f.mapping=xs),f}function l(f){let p=0,d=6;for(let v=0;v<d;v++)f[v]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function u1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ti("WebGLRenderer: "+i+" extension not supported."),s}}}function d1(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let v=r.get(d);v&&(t.remove(v),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function u(d){let v=d.attributes;for(let g in v)t.update(v[g],n.ARRAY_BUFFER)}function h(d){let v=d.index,g=d.attributes.position,m=0;if(g===void 0)return;let x=v!==null?v.count:g.count-1,M=g.count>=65535?eo:to,y=new M(Math.ceil(x/3)*6,1),S=y.array;if(v!==null){let _=v.array;m=v.version;for(let E=0,C=0;E<x;E+=3){let R=_[E+0],D=_[E+1],O=_[E+2];S[C++]=R,S[C++]=D,S[C++]=D,S[C++]=O,S[C++]=O,S[C++]=R}}else{m=g.version;for(let _=0,E=0;_<x;_+=3){let C=_+0,R=_+1,D=_+2;S[E++]=C,S[E++]=R,S[E++]=R,S[E++]=D,S[E++]=D,S[E++]=C}}y.version=m;let b=r.get(d);b&&t.remove(b),r.set(d,y)}function f(d){let v=r.get(d);if(v){let g=d.index;g!==null&&v.version<g.version&&h(d)}else h(d);return r.get(d)}function p(){for(let d in s){let v=s[d].deref();v!==void 0&&l(v)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function f1(n,t,e){let i;function s(h){i=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*o),e.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*o,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let v=0;for(let g=0;g<p;g++)v+=f[g];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function p1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function m1(n,t,e){let i=new WeakMap,s=new Ne;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let C=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;p===!0&&(M=1),d===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>t.maxTextureSize&&(S=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*S*4*h),_=new Ds(b,y,S,h);_.type=zn,_.needsUpdate=!0;let E=M*4;for(let R=0;R<h;R++){let D=g[R],O=m[R],U=x[R],z=y*S*4*R;for(let q=0;q<D.count;q++){let Y=q*E;p===!0&&(s.fromBufferAttribute(D,q),b[z+Y+0]=s.x,b[z+Y+1]=s.y,b[z+Y+2]=s.z,b[z+Y+3]=0),d===!0&&(s.fromBufferAttribute(O,q),b[z+Y+4]=s.x,b[z+Y+5]=s.y,b[z+Y+6]=s.z,b[z+Y+7]=0),v===!0&&(s.fromBufferAttribute(U,q),b[z+Y+8]=s.x,b[z+Y+9]=s.y,b[z+Y+10]=s.z,b[z+Y+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:_,size:new Xt(y,S)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let d=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function g1(n,t,e,i,s){let r=new WeakMap;function o(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var _1={[nh]:"LINEAR_TONE_MAPPING",[ih]:"REINHARD_TONE_MAPPING",[sh]:"CINEON_TONE_MAPPING",[rh]:"ACES_FILMIC_TONE_MAPPING",[ah]:"AGX_TONE_MAPPING",[lh]:"NEUTRAL_TONE_MAPPING",[oh]:"CUSTOM_TONE_MAPPING"};function x1(n,t,e,i,s,r){let o=new On(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Le;u.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new he([0,2,0,0,2,0],2));let h=new Za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ie(u,h),p=new Sr(-1,1,1,-1,0,1),d=null,v=null,g=!1,m,x=null,M=[],y=!1,S=performance.now();this.setSize=function(b,_){o.setSize(b,_),a!==null&&a.setSize(b,_),l!==null&&l.setSize(b,_);for(let E=0;E<M.length;E++){let C=M[E];C.setSize&&C.setSize(b,_)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let _=o.width,E=o.height;M.length>0&&a===null&&(a=new On(_,E,{type:vi,depthBuffer:!1,stencilBuffer:!1}),l=new On(_,E,{type:vi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new gi(_,E),r===!0&&(c.format=Di,c.type=ks)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<M.length;R++){let D=M[R];D.setSize&&D.setSize(_,E),C&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,_){if(g||b.toneMapping===Ii&&M.length===0)return!1;if(x=_,_!==null){let E=_.width,C=_.height;(o.width!==E||o.height!==C)&&this.setSize(E,C)}return y===!1&&b.setRenderTarget(o),m=b.toneMapping,b.toneMapping=Ii,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=m,g=!0;let _=performance.now(),E=(_-S)/1e3;S=_;let C=o,R=a;for(let D=0;D<M.length;D++){let O=M[D];O.enabled!==!1&&(O.render(b,R,C,E),O.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(d!==b.outputColorSpace||v!==b.toneMapping){d=b.outputColorSpace,v=b.toneMapping,h.defines={},Re.getTransfer(d)===ze&&(h.defines.SRGB_TRANSFER="");let D=_1[v];D&&(h.defines[D]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(x),b.render(f,p),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var ff=new Fn,pf=new gi(1,1),mf=new ro(1),gf=new Ds,_f=new za,xf=new so,qd=[],Xd=[],Yd=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function Ir(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qd[s];if(r===void 0&&(r=new Float32Array(s),qd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function fn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function pn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ql(n,t){let e=Xd[t];e===void 0&&(e=new Int32Array(t),Xd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function v1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function y1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2fv(this.addr,t),pn(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;n.uniform3fv(this.addr,t),pn(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4fv(this.addr,t),pn(e,t)}}function S1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),pn(e,i)}}function E1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),pn(e,i)}}function T1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(fn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,i))return;Yd.set(i),n.uniformMatrix4fv(this.addr,!1,Yd),pn(e,i)}}function w1(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function A1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2iv(this.addr,t),pn(e,t)}}function R1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3iv(this.addr,t),pn(e,t)}}function C1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4iv(this.addr,t),pn(e,t)}}function P1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function I1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;n.uniform2uiv(this.addr,t),pn(e,t)}}function D1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;n.uniform3uiv(this.addr,t),pn(e,t)}}function L1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;n.uniform4uiv(this.addr,t),pn(e,t)}}function tc(n){return n.version===0&&(n.compareFunction=yh,n.needsUpdate=!0),n}function N1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=tc(pf):r=ff,e.setTexture2D(t||r,s)}function U1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_f,s)}function F1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=tc(mf):r=xf,e.setTextureCube(t||r,s)}function O1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gf,s)}function B1(n){switch(n){case 5126:return v1;case 35664:return y1;case 35665:return M1;case 35666:return b1;case 35674:return S1;case 35675:return E1;case 35676:return T1;case 5124:case 35670:return w1;case 35667:case 35671:return A1;case 35668:case 35672:return R1;case 35669:case 35673:return C1;case 5125:return P1;case 36294:return I1;case 36295:return D1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return N1;case 35679:case 36299:case 36307:return U1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return O1}}function z1(n,t){n.uniform1fv(this.addr,t)}function H1(n,t){let e=Ir(t,this.size,2);n.uniform2fv(this.addr,e)}function k1(n,t){let e=Ir(t,this.size,3);n.uniform3fv(this.addr,e)}function V1(n,t){let e=Ir(t,this.size,4);n.uniform4fv(this.addr,e)}function G1(n,t){let e=Ir(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function W1(n,t){let e=Ir(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function q1(n,t){let e=Ir(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function X1(n,t){n.uniform1iv(this.addr,t)}function Y1(n,t){n.uniform2iv(this.addr,t)}function Z1(n,t){n.uniform3iv(this.addr,t)}function J1(n,t){n.uniform4iv(this.addr,t)}function K1(n,t){n.uniform1uiv(this.addr,t)}function $1(n,t){n.uniform2uiv(this.addr,t)}function j1(n,t){n.uniform3uiv(this.addr,t)}function Q1(n,t){n.uniform4uiv(this.addr,t)}function t_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=tc(pf):o=ff;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function e_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||_f,r[o])}function n_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=tc(mf):o=xf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function i_(n,t,e){let i=this.cache,s=t.length,r=Ql(e,s);fn(i,r)||(n.uniform1iv(this.addr,r),pn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gf,r[o])}function s_(n){switch(n){case 5126:return z1;case 35664:return H1;case 35665:return k1;case 35666:return V1;case 35674:return G1;case 35675:return W1;case 35676:return q1;case 5124:case 35670:return X1;case 35667:case 35671:return Y1;case 35668:case 35672:return Z1;case 35669:case 35673:return J1;case 5125:return K1;case 36294:return $1;case 36295:return j1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return e_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return i_}}var Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=B1(e.type)}},zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=s_(e.type)}},Hh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function Kd(n,t){n.seq.push(t),n.map[t.id]=t}function r_(n,t,e){let i=n.name,s=i.length;for(Uh.lastIndex=0;;){let r=Uh.exec(i),o=Uh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Kd(e,c===void 0?new Bh(a,n,t):new zh(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new Hh(a),Kd(e,h)),e=h}}}var Cr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);r_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function $d(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var o_=37297,a_=0;function l_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var jd=new xe;function c_(n){Re._getMatrix(jd,Re.workingColorSpace,n);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(Re.getTransfer(n)){case Kr:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+l_(n.getShaderSource(t),a)}else return r}function h_(n,t){let e=c_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var u_={[nh]:"Linear",[ih]:"Reinhard",[sh]:"Cineon",[rh]:"ACESFilmic",[ah]:"AgX",[lh]:"Neutral",[oh]:"Custom"};function d_(n,t){let e=u_[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new I;function f_(){Re.getLuminanceCoefficients(Zl);let n=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(No).join(`
`)}function m_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function g_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function No(n){return n!==""}function tf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(n){return n.replace(__,x_)}function x_(n,t){let e=Se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kh(e)}var v_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(n){return n.replace(v_,y_)}function y_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var M_={[Mo]:"SHADOWMAP_TYPE_PCF",[wr]:"SHADOWMAP_TYPE_VSM"};function b_(n){return M_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var S_={[xs]:"ENVMAP_MODE_REFRACTION"};function E_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":S_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[eh]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function w_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":T_[n.combine]||"ENVMAP_BLENDING_NONE"}function A_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=b_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=E_(e),h=w_(e),f=p_(e),p=m_(r),d=s.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(No).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(No).join(`
`),g.length>0&&(g+=`
`)):(v=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(No).join(`
`),g=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Se.tonemapping_pars_fragment:"",e.toneMapping!==Ii?d_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Se.colorspace_pars_fragment,h_("linearToOutputTexel",e.outputColorSpace),f_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(No).join(`
`)),o=kh(o),o=tf(o,e),o=ef(o,e),a=kh(a),a=tf(a,e),a=ef(a,e),o=nf(o),a=nf(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+v+o,M=m+g+a,y=$d(s,s.VERTEX_SHADER,x),S=$d(s,s.FRAGMENT_SHADER,M);s.attachShader(d,y),s.attachShader(d,S),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function b(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",O=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(S)||"",z=D.trim(),q=O.trim(),Y=U.trim(),G=!0,Z=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,y,S);else{let J=Qd(s,y,"vertex"),K=Qd(s,S,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+J+`
`+K)}else z!==""?ce("WebGLProgram: Program Info Log:",z):(q===""||Y==="")&&(Z=!1);Z&&(R.diagnostics={runnable:G,programLog:z,vertexShader:{log:q,prefix:v},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(y),s.deleteShader(S),_=new Cr(s,d),E=g_(s,d)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(d,o_)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a_++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=y,this.fragmentShader=S,this}var R_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Gh(t),e.set(t,i)),i}},Gh=class{constructor(t){this.id=R_++,this.code=t,this.usedTimes=0}};function C_(n){return n===vs||n===Ro||n===Co}function P_(n,t,e,i,s,r){let o=new xr,a=new Vh,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function d(_,E,C,R,D,O){let U=R.fog,z=D.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||q,Y),Z=f[_.type],J=i.precision;_.precision!==null&&(J=i.getMaxPrecision(_.precision),J!==_.precision&&ce("WebGLProgram.getParameters:",_.precision,"not supported, using",J,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ut=K!==void 0?K.length:0,Tt=0;z.morphAttributes.position!==void 0&&(Tt=1),z.morphAttributes.normal!==void 0&&(Tt=2),z.morphAttributes.color!==void 0&&(Tt=3);let Kt,it,ft,gt;if(Z){let Bt=Hn[Z];Kt=Bt.vertexShader,it=Bt.fragmentShader}else{Kt=_.vertexShader,it=_.fragmentShader;let Bt=a.getVertexShaderStage(_),Me=a.getFragmentShaderStage(_);a.update(_,Bt,Me),ft=Bt.id,gt=Me.id}let Lt=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),Yt=D.isInstancedMesh===!0,de=D.isBatchedMesh===!0,N=!!_.map,X=!!_.matcap,$=!!G,j=$&&G.isPMREMTexture===!0,ht=!!_.aoMap,St=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,Et=!!_.displacementMap,Wt=!!_.emissiveMap,Jt=!!_.metalnessMap,me=!!_.roughnessMap,Ee=_.anisotropy>0,B=_.clearcoat>0,ke=_.diffuseRoughness>0,we=_.dispersion>0,Te=_.retroreflectivity>0,Rt=_.iridescence>0,Ae=_.sheen>0,ee=_.transmission>0,ae=Ee&&!!_.anisotropyMap,P=B&&!!_.clearcoatMap,T=B&&!!_.clearcoatNormalMap,tt=B&&!!_.clearcoatRoughnessMap,yt=ke&&!!_.diffuseRoughnessMap,ct=Rt&&!!_.iridescenceMap,Ct=Rt&&!!_.iridescenceThicknessMap,Pt=Ae&&!!_.sheenColorMap,at=Ae&&!!_.sheenRoughnessMap,lt=!!_.specularMap,It=!!_.specularColorMap,Vt=!!_.specularIntensityMap,F=ee&&!!_.transmissionMap,rt=ee&&!!_.thicknessMap,vt=!!_.gradientMap,wt=!!_.alphaMap,Ut=_.alphaTest>0,kt=!!_.alphaHash,re=!!_.extensions,_t=Ii;_.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(_t=n.toneMapping);let be=j?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Qt={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Kt,fragmentShader:it,defines:_.defines,customVertexShaderID:ft,customFragmentShaderID:gt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:J,batching:de,batchingColor:de&&D._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&D.instanceColor!==null,instancingMorph:Yt&&D.morphTexture!==null,outputColorSpace:Lt===null?n.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:Re.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:N,matcap:X,envMap:$,envMapMode:$&&G.mapping,envMapPMREM:j,envMapMaxLod:j?be.length-1:null,envMapSize:j?be[0].width:null,aoMap:ht,lightMap:St,bumpMap:Mt,normalMap:pt,displacementMap:Et,emissiveMap:Wt,normalMapObjectSpace:pt&&_.normalMapType===Sd,normalMapTangentSpace:pt&&_.normalMapType===_h,packedNormalMap:pt&&_.normalMapType===_h&&C_(_.normalMap.format),metalnessMap:Jt,roughnessMap:me,anisotropy:Ee,anisotropyMap:ae,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:ke,diffuseRoughnessMap:yt,dispersion:we,retroreflection:Te,iridescence:Rt,iridescenceMap:ct,iridescenceThicknessMap:Ct,sheen:Ae,sheenColorMap:Pt,sheenRoughnessMap:at,specularMap:lt,specularColorMap:It,specularIntensityMap:Vt,transmission:ee,transmissionMap:F,thicknessMap:rt,gradientMap:vt,opaque:_.transparent===!1&&_.blending===Ar&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:Ut,alphaHash:kt,combine:_.combine,mapUv:N&&p(_.map.channel),aoMapUv:ht&&p(_.aoMap.channel),lightMapUv:St&&p(_.lightMap.channel),bumpMapUv:Mt&&p(_.bumpMap.channel),normalMapUv:pt&&p(_.normalMap.channel),displacementMapUv:Et&&p(_.displacementMap.channel),emissiveMapUv:Wt&&p(_.emissiveMap.channel),metalnessMapUv:Jt&&p(_.metalnessMap.channel),roughnessMapUv:me&&p(_.roughnessMap.channel),anisotropyMapUv:ae&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(_.sheenRoughnessMap.channel),specularMapUv:lt&&p(_.specularMap.channel),specularColorMapUv:It&&p(_.specularColorMap.channel),specularIntensityMapUv:Vt&&p(_.specularIntensityMap.channel),transmissionMapUv:F&&p(_.transmissionMap.channel),thicknessMapUv:rt&&p(_.thicknessMap.channel),alphaMapUv:wt&&p(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||Ee),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(N||wt),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:mt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:Tt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,decodeVideoTexture:N&&_.map.isVideoTexture===!0&&Re.getTransfer(_.map.colorSpace)===ze,decodeVideoTextureEmissive:Wt&&_.emissiveMap.isVideoTexture===!0&&Re.getTransfer(_.emissiveMap.colorSpace)===ze,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ze,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)E.push(C),E.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(g(E,_),m(E,_)),E.push(_.customProgramCacheKey),E.join()}function g(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let E=f[_.type],C;if(E){let R=Hn[E];C=Do.clone(R.uniforms)}else C=_.uniforms;return C}function M(_,E){let C=u.get(E);return C!==void 0?++C.usedTimes:(C=new A_(n,E,_,s),c.push(C),u.set(E,C)),C}function y(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function S(_){a.remove(_)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:b}}function I_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function D_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function of(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,d,v,g,m){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},n[t]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=d,x.materialVariant=o(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=m),t++,x}function l(f,p,d,v,g,m,x){x.reversedDepth===!0&&(g=-g);let M=a(f,p,d,v,g,m);d.transmission>0?i.push(M):d.transparent===!0?s.push(M):e.push(M)}function c(f,p,d,v,g,m){let x=a(f,p,d,v,g,m);d.transmission>0?i.unshift(x):d.transparent===!0?s.unshift(x):e.unshift(x)}function u(f,p){e.length>1&&e.sort(f||D_),i.length>1&&i.sort(p||rf),s.length>1&&s.sort(p||rf)}function h(){for(let f=t,p=n.length;f<p;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function L_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new of,n.set(i,[o])):s>=r.length?(o=new of,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function N_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new pe};break;case"SpotLight":e={position:new I,direction:new I,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new pe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":e={color:new pe,position:new I,halfWidth:new I,halfHeight:new I};break}return n[t.id]=e,e}}}function U_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var F_=0;function O_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function B_(n){let t=new N_,e=U_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ye,o=new ye;function a(c){let u=0,h=0,f=0,p=0,d=0,v=0,g=0,m=0,x=0,M=0,y=0,S=0,b=0,_=0,E=0,C=0;c.sort(O_);for(let D=0,O=c.length;D<O;D++){let U=c[D],z=U.color,q=U.intensity,Y=U.distance,G=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===vs?G=U.shadow.map.texture:G=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=z.r*q,h+=z.g*q,f+=z.b*q;else if(U.isSunLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,K=e.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),i.sunShadow[d]=K,i.sunShadowMap[d]=G;let ut=J.getViewportCount();for(let Tt=0;Tt<ut;Tt++)i.sunShadowMatrix[v+Tt]=J.getMatrix(Tt),i.sunShadowCascade[v+Tt]=J._cascadeData[Tt];v+=ut,d++}i.sun[p]=Z,p++}else if(U.isDirectionalLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let J=U.shadow,K=e.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=G,i.directionalShadowMatrix[g]=U.shadow.matrix,S++}i.directional[g]=Z,g++}else if(U.isSpotLight){let Z=t.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(z).multiplyScalar(q),Z.distance=Y,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[x]=Z;let J=U.shadow;if(U.map&&(i.spotLightMap[E]=U.map,E++,J.updateMatrices(U),U.castShadow&&C++),i.spotLightMatrix[x]=J.matrix,U.castShadow){let K=e.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,i.spotShadow[x]=K,i.spotShadowMap[x]=G,_++}x++}else if(U.isRectAreaLight){let Z=t.get(U);Z.color.copy(z).multiplyScalar(q),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),i.rectArea[M]=Z,M++}else if(U.isPointLight){let Z=t.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let J=U.shadow,K=e.get(U);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=G,i.pointShadowMatrix[m]=U.shadow.matrix,b++}i.point[m]=Z,m++}else if(U.isHemisphereLight){let Z=t.get(U);Z.skyColor.copy(U.color).multiplyScalar(q),Z.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[y]=Z,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==x||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==d||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==_||R.numSpotMaps!==E)&&(i.sun.length=p,i.directional.length=g,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-C,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=g,R.pointLength=m,R.spotLength=x,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=d,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=_,R.numSpotMaps=E,i.version=F_++)}function l(c,u){let h=0,f=0,p=0,d=0,v=0,g=0,m=u.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let S=i.sun[h];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),h++}else if(y.isDirectionalLight){let S=i.directional[f];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(y.isSpotLight){let S=i.spot[d];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let S=i.rectArea[v];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:i}}function af(n){let t=new B_(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):e.push(h)}function a(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function z_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new af(n),t.set(s,[a])):r>=o.length?(a=new af(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k_=`uniform sampler2D shadow_pass;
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
}`,V_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],G_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],lf=new ye,Lo=new I,Fh=new I;function W_(n,t,e){let i=new Us,s=new Xt,r=new Xt,o=new Ne,a=new Ja,l=new Ka,c={},u=e.maxTextureSize,h={[ai]:Sn,[Sn]:ai,[Ze]:Ze},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:H_,fragmentShader:k_}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Le;d.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mo;let m=this.type;this.render=function(b,_,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===td&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mo);let C=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(zs),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=b.length;z<q;z++){let Y=b[z],G=Y.shadow;if(G===void 0){ce("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();s.multiply(Z),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=J,G.map===null||U===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===wr){if(Y.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new On(s.x,s.y,{format:vs,type:vi,minFilter:bn,magFilter:bn,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new gi(s.x,s.y,zn),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=wi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ve,G.map.depthTexture.magFilter=Ve}else Y.isPointLight?(G.map=new Uo(s.x),G.map.depthTexture=new ro(s.x,jn)):(G.map=new On(s.x,s.y),G.map.depthTexture=new gi(s.x,s.y,jn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=wi,this.type===Mo?(G.map.depthTexture.compareFunction=J?vh:xh,G.map.depthTexture.minFilter=bn,G.map.depthTexture.magFilter=bn):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ve,G.map.depthTexture.magFilter=Ve);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let K=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,E);let ut=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:E.layers;for(let Tt=0;Tt<K;Tt++){let Kt=G.getCamera(Tt);if(Y.isPointLight){let it=G.camera,ft=G.matrix,gt=Y.distance||it.far;gt!==it.far&&(it.far=gt,it.updateProjectionMatrix()),Lo.setFromMatrixPosition(Y.matrixWorld),it.position.copy(Lo),Fh.copy(it.position),Fh.add(V_[Tt]),it.up.copy(G_[Tt]),it.lookAt(Fh),it.updateMatrixWorld(),ft.makeTranslation(-Lo.x,-Lo.y,-Lo.z),lf.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),G._frustum.setFromProjectionMatrix(lf,it.coordinateSystem,it.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,Tt),n.clear();else{Tt===0&&(n.setRenderTarget(G.map),n.clear());let it=G.getViewport(Tt);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),O.viewport(o)}i=G.getFrustum(Tt),y(_,E,Kt,Y,ut,this.type)}G.isPointLightShadow!==!0&&this.type===wr&&x(G,E),G.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(C,R,D)};function x(b,_){let E=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new On(s.x,s.y,{format:vs,type:vi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(_,null,E,f,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(_,null,E,p,v,null)}function M(b,_,E,C){let R=null,D=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=E.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let O=R.uuid,U=_.uuid,z=c[O];z===void 0&&(z={},c[O]=z);let q=z[U];q===void 0&&(q=R.clone(),z[U]=q,_.addEventListener("dispose",S)),R=q}if(R.visible=_.visible,R.wireframe=_.wireframe,C===wr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:h[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=n.properties.get(R);O.light=E}return R}function y(b,_,E,C,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===wr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let z=t.update(b),q=b.material;if(Array.isArray(q)){let Y=z.groups;for(let G=0,Z=Y.length;G<Z;G++){let J=Y[G],K=q[J.materialIndex];if(K&&K.visible){let ut=M(b,K,C,D);b.onBeforeShadow(n,b,_,E,z,ut,J),n.renderBufferDirect(E,null,z,ut,b,J),b.onAfterShadow(n,b,_,E,z,ut,J)}}}else if(q.visible){let Y=M(b,q,C,D);b.onBeforeShadow(n,b,_,E,z,Y,null),n.renderBufferDirect(E,null,z,Y,b,null),b.onAfterShadow(n,b,_,E,z,Y,null)}}let U=b.children;for(let z=0,q=U.length;z<q;z++)y(U[z],_,E,C,R,D)}function S(b){b.target.removeEventListener("dispose",S);for(let E in c){let C=c[E],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function q_(n,t){function e(){let F=!1,rt=new Ne,vt=null,wt=new Ne(0,0,0,0);return{setMask:function(Ut){vt!==Ut&&!F&&(n.colorMask(Ut,Ut,Ut,Ut),vt=Ut)},setLocked:function(Ut){F=Ut},setClear:function(Ut,kt,re,_t,be){be===!0&&(Ut*=_t,kt*=_t,re*=_t),rt.set(Ut,kt,re,_t),wt.equals(rt)===!1&&(n.clearColor(Ut,kt,re,_t),wt.copy(rt))},reset:function(){F=!1,vt=null,wt.set(-1,0,0,0)}}}function i(){let F=!1,rt=!1,vt=null,wt=null,Ut=null;return{setReversed:function(kt){if(rt!==kt){let re=t.get("EXT_clip_control");kt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),rt=kt;let _t=Ut;Ut=null,this.setClear(_t)}},getReversed:function(){return rt},setTest:function(kt){kt?mt(n.DEPTH_TEST):Yt(n.DEPTH_TEST)},setMask:function(kt){vt!==kt&&!F&&(n.depthMask(kt),vt=kt)},setFunc:function(kt){if(rt&&(kt=Ld[kt]),wt!==kt){switch(kt){case Ca:n.depthFunc(n.NEVER);break;case Pa:n.depthFunc(n.ALWAYS);break;case Ia:n.depthFunc(n.LESS);break;case dr:n.depthFunc(n.LEQUAL);break;case Da:n.depthFunc(n.EQUAL);break;case La:n.depthFunc(n.GEQUAL);break;case fr:n.depthFunc(n.GREATER);break;case Na:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=kt}},setLocked:function(kt){F=kt},setClear:function(kt){Ut!==kt&&(Ut=kt,rt&&(kt=1-kt),n.clearDepth(kt))},reset:function(){F=!1,vt=null,wt=null,Ut=null,rt=!1}}}function s(){let F=!1,rt=null,vt=null,wt=null,Ut=null,kt=null,re=null,_t=null,be=null;return{setTest:function(Qt){F||(Qt?mt(n.STENCIL_TEST):Yt(n.STENCIL_TEST))},setMask:function(Qt){rt!==Qt&&!F&&(n.stencilMask(Qt),rt=Qt)},setFunc:function(Qt,Bt,Me){(vt!==Qt||wt!==Bt||Ut!==Me)&&(n.stencilFunc(Qt,Bt,Me),vt=Qt,wt=Bt,Ut=Me)},setOp:function(Qt,Bt,Me){(kt!==Qt||re!==Bt||_t!==Me)&&(n.stencilOp(Qt,Bt,Me),kt=Qt,re=Bt,_t=Me)},setLocked:function(Qt){F=Qt},setClear:function(Qt){be!==Qt&&(n.clearStencil(Qt),be=Qt)},reset:function(){F=!1,rt=null,vt=null,wt=null,Ut=null,kt=null,re=null,_t=null,be=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,d=[],v=null,g=!1,m=null,x=null,M=null,y=null,S=null,b=null,_=null,E=new pe(0,0,0),C=0,R=!1,D=null,O=null,U=null,z=null,q=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(J)[1]),G=Z>=1):J.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),G=Z>=2);let K=null,ut={},Tt=n.getParameter(n.SCISSOR_BOX),Kt=n.getParameter(n.VIEWPORT),it=new Ne().fromArray(Tt),ft=new Ne().fromArray(Kt);function gt(F,rt,vt,wt){let Ut=new Uint8Array(4),kt=n.createTexture();n.bindTexture(F,kt),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let re=0;re<vt;re++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Ut):n.texImage2D(rt+re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ut);return kt}let Lt={};Lt[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),Lt[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Lt[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(dr),pt(!1),Et(Jc),mt(n.CULL_FACE),St(zs);function mt(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Yt(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function de(F,rt){return F===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===rt&&f[n.READ_FRAMEBUFFER]===rt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,rt),f[n.DRAW_FRAMEBUFFER]=rt,f[n.READ_FRAMEBUFFER]=rt,!0):f[F]===rt?!1:(n.bindFramebuffer(F,rt),f[F]=rt,!0)}function N(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),f[F]||null}function X(F,rt){let vt=d,wt=!1;if(F){vt=p.get(rt),vt===void 0&&(vt=[],p.set(rt,vt));let Ut=F.textures;if(vt.length!==Ut.length||vt[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,re=Ut.length;kt<re;kt++)vt[kt]=n.COLOR_ATTACHMENT0+kt;vt.length=Ut.length,wt=!0}}else vt[0]!==n.BACK&&(vt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(vt)}function $(F){return v!==F?(n.useProgram(F),v=F,!0):!1}let j={[Hs]:n.FUNC_ADD,[nd]:n.FUNC_SUBTRACT,[id]:n.FUNC_REVERSE_SUBTRACT};j[sd]=n.MIN,j[rd]=n.MAX;let ht={[od]:n.ZERO,[ad]:n.ONE,[ld]:n.SRC_COLOR,[Qc]:n.SRC_ALPHA,[pd]:n.SRC_ALPHA_SATURATE,[dd]:n.DST_COLOR,[hd]:n.DST_ALPHA,[cd]:n.ONE_MINUS_SRC_COLOR,[th]:n.ONE_MINUS_SRC_ALPHA,[fd]:n.ONE_MINUS_DST_COLOR,[ud]:n.ONE_MINUS_DST_ALPHA,[md]:n.CONSTANT_COLOR,[gd]:n.ONE_MINUS_CONSTANT_COLOR,[_d]:n.CONSTANT_ALPHA,[xd]:n.ONE_MINUS_CONSTANT_ALPHA};function St(F,rt,vt,wt,Ut,kt,re,_t,be,Qt){if(F===zs){g===!0&&(Yt(n.BLEND),g=!1);return}if(g===!1&&(mt(n.BLEND),g=!0),F!==ed){if(F!==m||Qt!==R){if((x!==Hs||S!==Hs)&&(n.blendEquation(n.FUNC_ADD),x=Hs,S=Hs),Qt)switch(F){case Ar:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFunc(n.ONE,n.ONE);break;case $c:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",F);break}else switch(F){case Ar:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case $c:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jc:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",F);break}M=null,y=null,b=null,_=null,E.set(0,0,0),C=0,m=F,R=Qt}return}Ut=Ut||rt,kt=kt||vt,re=re||wt,(rt!==x||Ut!==S)&&(n.blendEquationSeparate(j[rt],j[Ut]),x=rt,S=Ut),(vt!==M||wt!==y||kt!==b||re!==_)&&(n.blendFuncSeparate(ht[vt],ht[wt],ht[kt],ht[re]),M=vt,y=wt,b=kt,_=re),(_t.equals(E)===!1||be!==C)&&(n.blendColor(_t.r,_t.g,_t.b,be),E.copy(_t),C=be),m=F,R=!1}function Mt(F,rt){F.side===Ze?Yt(n.CULL_FACE):mt(n.CULL_FACE);let vt=F.side===Sn;rt&&(vt=!vt),pt(vt),F.blending===Ar&&F.transparent===!1?St(zs):St(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;a.setTest(wt),wt&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Jt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):Yt(n.SAMPLE_ALPHA_TO_COVERAGE)}function pt(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function Et(F){F!==ju?(mt(n.CULL_FACE),F!==O&&(F===Jc?n.cullFace(n.BACK):F===Qu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Yt(n.CULL_FACE),O=F}function Wt(F){F!==U&&(G&&n.lineWidth(F),U=F)}function Jt(F,rt,vt){F?(mt(n.POLYGON_OFFSET_FILL),(z!==rt||q!==vt)&&(z=rt,q=vt,o.getReversed()&&(rt=-rt,vt=-vt),n.polygonOffset(rt,vt))):Yt(n.POLYGON_OFFSET_FILL)}function me(F){F?mt(n.SCISSOR_TEST):Yt(n.SCISSOR_TEST)}function Ee(F){F===void 0&&(F=n.TEXTURE0+Y-1),K!==F&&(n.activeTexture(F),K=F)}function B(F,rt,vt){vt===void 0&&(K===null?vt=n.TEXTURE0+Y-1:vt=K);let wt=ut[vt];wt===void 0&&(wt={type:void 0,texture:void 0},ut[vt]=wt),(wt.type!==F||wt.texture!==rt)&&(K!==vt&&(n.activeTexture(vt),K=vt),n.bindTexture(F,rt||Lt[F]),wt.type=F,wt.texture=rt)}function ke(){let F=ut[K];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function we(){try{n.compressedTexImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function Ae(){try{n.texSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function ee(){try{n.compressedTexSubImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function P(){try{n.texStorage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function T(){try{n.texStorage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function tt(){try{n.texImage2D(...arguments)}catch(F){fe("WebGLState:",F)}}function yt(){try{n.texImage3D(...arguments)}catch(F){fe("WebGLState:",F)}}function ct(F){return h[F]!==void 0?h[F]:n.getParameter(F)}function Ct(F,rt){h[F]!==rt&&(n.pixelStorei(F,rt),h[F]=rt)}function Pt(F){it.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),it.copy(F))}function at(F){ft.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ft.copy(F))}function lt(F,rt){let vt=c.get(rt);vt===void 0&&(vt=new WeakMap,c.set(rt,vt));let wt=vt.get(F);wt===void 0&&(wt=n.getUniformBlockIndex(rt,F.name),n.uniformBlockBinding(rt,wt,wt),vt.set(F,wt))}function It(F,rt,vt){let Ut=c.get(rt).get(F);l[Ut]!==vt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ut,vt),l[Ut]=vt)}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,ut={},f={},l={},p=new WeakMap,d=[],v=null,g=!1,m=null,x=null,M=null,y=null,S=null,b=null,_=null,E=new pe(0,0,0),C=0,R=!1,D=null,O=null,U=null,z=null,q=null,it.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:Yt,bindFramebuffer:de,getBoundFramebuffer:N,drawBuffers:X,useProgram:$,setBlending:St,setMaterial:Mt,setFlipSided:pt,setCullFace:Et,setLineWidth:Wt,setPolygonOffset:Jt,setScissorTest:me,activeTexture:Ee,bindTexture:B,unbindTexture:ke,compressedTexImage2D:we,compressedTexImage3D:Te,texImage2D:tt,texImage3D:yt,pixelStorei:Ct,getParameter:ct,updateUBOMapping:lt,uniformBlockBinding:It,texStorage2D:P,texStorage3D:T,texSubImage2D:Rt,texSubImage3D:Ae,compressedTexSubImage2D:ee,compressedTexSubImage3D:ae,scissor:Pt,viewport:at,reset:Vt}}function X_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,u=new WeakMap,h=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(P=>d.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):pr("canvas")}function x(P,T,tt){let yt=1,ct=ae(P);if((ct.width>tt||ct.height>tt)&&(yt=tt/Math.max(ct.width,ct.height)),yt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ct=Math.floor(yt*ct.width),Pt=Math.floor(yt*ct.height);f===void 0&&(f=m(Ct,Pt));let at=T?m(Ct,Pt):f;return at.width=Ct,at.height=Pt,at.getContext("2d").drawImage(P,0,0,Ct,Pt),ce("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+Ct+"x"+Pt+")."),at}else return"data"in P&&ce("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),P;return P}function M(P){return P.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function y(P){n.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,T,tt,yt,ct,Ct=!1){if(P!==null){if(n[P]!==void 0)return n[P];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pt;yt&&(Pt=t.get("EXT_texture_norm16"),Pt||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===n.RED&&(tt===n.FLOAT&&(at=n.R32F),tt===n.HALF_FLOAT&&(at=n.R16F),tt===n.UNSIGNED_BYTE&&(at=n.R8),tt===n.UNSIGNED_SHORT&&Pt&&(at=Pt.R16_EXT),tt===n.SHORT&&Pt&&(at=Pt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(at=n.R8UI),tt===n.UNSIGNED_SHORT&&(at=n.R16UI),tt===n.UNSIGNED_INT&&(at=n.R32UI),tt===n.BYTE&&(at=n.R8I),tt===n.SHORT&&(at=n.R16I),tt===n.INT&&(at=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(at=n.RG32F),tt===n.HALF_FLOAT&&(at=n.RG16F),tt===n.UNSIGNED_BYTE&&(at=n.RG8),tt===n.UNSIGNED_SHORT&&Pt&&(at=Pt.RG16_EXT),tt===n.SHORT&&Pt&&(at=Pt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(at=n.RG8UI),tt===n.UNSIGNED_SHORT&&(at=n.RG16UI),tt===n.UNSIGNED_INT&&(at=n.RG32UI),tt===n.BYTE&&(at=n.RG8I),tt===n.SHORT&&(at=n.RG16I),tt===n.INT&&(at=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(at=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(at=n.RGB16UI),tt===n.UNSIGNED_INT&&(at=n.RGB32UI),tt===n.BYTE&&(at=n.RGB8I),tt===n.SHORT&&(at=n.RGB16I),tt===n.INT&&(at=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),tt===n.UNSIGNED_INT&&(at=n.RGBA32UI),tt===n.BYTE&&(at=n.RGBA8I),tt===n.SHORT&&(at=n.RGBA16I),tt===n.INT&&(at=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_SHORT&&Pt&&(at=Pt.RGB16_EXT),tt===n.SHORT&&Pt&&(at=Pt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),T===n.RGBA){let lt=Ct?Kr:Re.getTransfer(ct);tt===n.FLOAT&&(at=n.RGBA32F),tt===n.HALF_FLOAT&&(at=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(at=lt===ze?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Pt&&(at=Pt.RGBA16_EXT),tt===n.SHORT&&Pt&&(at=Pt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function _(P,T){let tt;return P?T===null||T===jn||T===ks?tt=n.DEPTH24_STENCIL8:T===zn?tt=n.DEPTH32F_STENCIL8:T===Rr&&(tt=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===ks?tt=n.DEPTH_COMPONENT24:T===zn?tt=n.DEPTH_COMPONENT32F:T===Rr&&(tt=n.DEPTH_COMPONENT16),tt}function E(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ve&&P.minFilter!==bn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,d.add(T),v.register(P,T,T)}function R(P){let T=i.get(P).__ref;T!==void 0&&(d.delete(T),v.unregister(T))}function D(P){U(P.target)}function O(P){z(P.target)}function U(P){P.removeEventListener("dispose",D),R(P),Y(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&h.delete(P)}function z(P){P.removeEventListener("dispose",O),R(P),Z(P)}function q(){for(let P of d){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):U(T))}d.clear(),h.clear()}function Y(P){let T=i.get(P);if(T.__webglInit===void 0)return;let tt=P.source,yt=p.get(tt);if(yt){let ct=yt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&G(P),Object.keys(yt).length===0&&p.delete(tt)}i.remove(P)}function G(P){let T=i.get(P);n.deleteTexture(T.__webglTexture);let tt=P.source,yt=p.get(tt);delete yt[T.__cacheKey],o.memory.textures--}function Z(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=P.depthTexture;if(tt&&tt.renderTarget===P&&U(tt),P.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let Ct=0;Ct<T.__webglFramebuffer[ct].length;Ct++)n.deleteFramebuffer(T.__webglFramebuffer[ct][Ct]);else n.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)n.deleteFramebuffer(T.__webglFramebuffer[ct]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let yt=P.textures;for(let ct=0,Ct=yt.length;ct<Ct;ct++){let Pt=i.get(yt[ct]);Pt.__webglTexture&&(n.deleteTexture(Pt.__webglTexture),o.memory.textures--),i.remove(yt[ct])}i.remove(P)}let J=0;function K(){J=0}function ut(){return J}function Tt(P){J=P}function Kt(){let P=J;return P>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,P}function it(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function ft(P,T){let tt=i.get(P);if(P.isVideoTexture&&Ae(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&tt.__version!==P.version){let yt=P.image;if(yt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{St(tt,P,T);return}}else P.isExternalTexture&&(tt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function gt(P,T){let tt=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&tt.__version!==P.version){St(tt,P,T);return}else P.isExternalTexture&&(tt.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function Lt(P,T){let tt=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&tt.__version!==P.version){St(tt,P,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function mt(P,T){let tt=i.get(P);if(P.version>0&&tt.__version!==P.version){Mt(tt,P,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}let Yt={[us]:n.REPEAT,[ni]:n.CLAMP_TO_EDGE,[Ua]:n.MIRRORED_REPEAT},de={[Ve]:n.NEAREST,[cl]:n.NEAREST_MIPMAP_NEAREST,[hh]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Md]:n.LINEAR_MIPMAP_NEAREST,[Kn]:n.LINEAR_MIPMAP_LINEAR},N={[Td]:n.NEVER,[yh]:n.ALWAYS,[wd]:n.LESS,[xh]:n.LEQUAL,[Ad]:n.EQUAL,[vh]:n.GEQUAL,[Rd]:n.GREATER,[Cd]:n.NOTEQUAL};function X(P,T){let tt=T.magFilter,yt=T.minFilter;if(T.type===zn&&T.format!==wi&&T.format!==Di&&t.has("OES_texture_float_linear")===!1&&((tt!==Ve||yt!==Ve&&yt!==cl)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=Ve,yt=yt!==Ve&&yt!==bn&&T.mipmaps.length>0?cl:Ve),n.texParameteri(P,n.TEXTURE_WRAP_S,Yt[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Yt[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Yt[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,de[tt]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,de[yt]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,N[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ve||T.minFilter!==hh&&T.minFilter!==Kn||T.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function $(P,T){let tt=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),C(T));let yt=T.source,ct=p.get(yt);ct===void 0&&(ct={},p.set(yt,ct));let Ct=it(T);if(Ct!==P.__cacheKey){ct[Ct]===void 0&&(ct[Ct]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ct[Ct].usedTimes++;let Pt=ct[P.__cacheKey];Pt!==void 0&&(ct[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&G(T)),P.__cacheKey=Ct,P.__webglTexture=ct[Ct].texture}return tt}function j(P,T,tt){return Math.floor(Math.floor(P/tt)/T)}function ht(P,T,tt,yt){let Ct=P.updateRanges;if(Ct.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,yt,T.data);else{Ct.sort((Vt,F)=>Vt.start-F.start);let Pt=0;for(let Vt=1;Vt<Ct.length;Vt++){let F=Ct[Pt],rt=Ct[Vt],vt=F.start+F.count,wt=j(rt.start,T.width,4),Ut=j(F.start,T.width,4);rt.start<=vt+1&&wt===Ut&&j(rt.start+rt.count-1,T.width,4)===wt?F.count=Math.max(F.count,rt.start+rt.count-F.start):(++Pt,Ct[Pt]=rt)}Ct.length=Pt+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),lt=e.getParameter(n.UNPACK_SKIP_PIXELS),It=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Vt=0,F=Ct.length;Vt<F;Vt++){let rt=Ct[Vt],vt=Math.floor(rt.start/4),wt=Math.ceil(rt.count/4),Ut=vt%T.width,kt=Math.floor(vt/T.width),re=wt,_t=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(n.TEXTURE_2D,0,Ut,kt,re,_t,tt,yt,T.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(n.UNPACK_SKIP_ROWS,It)}}function St(P,T,tt){let yt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(yt=n.TEXTURE_3D);let ct=$(P,T),Ct=T.source;e.bindTexture(yt,P.__webglTexture,n.TEXTURE0+tt);let Pt=i.get(Ct);if(Ct.version!==Pt.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _t=Re.getPrimaries(Re.workingColorSpace),be=T.colorSpace===ts?null:Re.getPrimaries(T.colorSpace),Qt=T.colorSpace===ts||_t===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=x(T.image,!1,s.maxTextureSize);lt=ee(T,lt);let It=r.convert(T.format,T.colorSpace),Vt=r.convert(T.type),F=b(T.internalFormat,It,Vt,T.normalized,T.colorSpace,T.isVideoTexture);X(yt,T);let rt,vt=T.mipmaps,wt=T.isVideoTexture!==!0,Ut=Pt.__version===void 0||ct===!0,kt=Ct.dataReady,re=E(T,lt);if(T.isDepthTexture)F=_(T.format===Di,T.type),Ut&&(wt?e.texStorage2D(n.TEXTURE_2D,1,F,lt.width,lt.height):e.texImage2D(n.TEXTURE_2D,0,F,lt.width,lt.height,0,It,Vt,null));else if(T.isDataTexture)if(vt.length>0){wt&&Ut&&e.texStorage2D(n.TEXTURE_2D,re,F,vt[0].width,vt[0].height);for(let _t=0,be=vt.length;_t<be;_t++)rt=vt[_t],wt?kt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,rt.width,rt.height,It,Vt,rt.data):e.texImage2D(n.TEXTURE_2D,_t,F,rt.width,rt.height,0,It,Vt,rt.data);T.generateMipmaps=!1}else wt?(Ut&&e.texStorage2D(n.TEXTURE_2D,re,F,lt.width,lt.height),kt&&ht(T,lt,It,Vt)):e.texImage2D(n.TEXTURE_2D,0,F,lt.width,lt.height,0,It,Vt,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,F,vt[0].width,vt[0].height,lt.depth);for(let _t=0,be=vt.length;_t<be;_t++)if(rt=vt[_t],T.format!==Qn)if(It!==null)if(wt){if(kt)if(T.layerUpdates.size>0){let Qt=Ch(rt.width,rt.height,T.format,T.type);for(let Bt of T.layerUpdates){let Me=rt.data.subarray(Bt*Qt/rt.data.BYTES_PER_ELEMENT,(Bt+1)*Qt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,Bt,rt.width,rt.height,1,It,Me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,lt.depth,It,rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,F,rt.width,rt.height,lt.depth,0,rt.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,rt.width,rt.height,lt.depth,It,Vt,rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,F,rt.width,rt.height,lt.depth,0,It,Vt,rt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&Ut&&e.texStorage2D(n.TEXTURE_2D,re,F,vt[0].width,vt[0].height);for(let _t=0,be=vt.length;_t<be;_t++)rt=vt[_t],T.format!==Qn?It!==null?wt?kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,rt.width,rt.height,It,rt.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,F,rt.width,rt.height,0,rt.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?kt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,rt.width,rt.height,It,Vt,rt.data):e.texImage2D(n.TEXTURE_2D,_t,F,rt.width,rt.height,0,It,Vt,rt.data)}else if(T.isDataArrayTexture)if(wt){if(Ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,F,lt.width,lt.height,lt.depth),kt)if(T.layerUpdates.size>0){let _t=Ch(lt.width,lt.height,T.format,T.type);for(let be of T.layerUpdates){let Qt=lt.data.subarray(be*_t/lt.data.BYTES_PER_ELEMENT,(be+1)*_t/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,lt.width,lt.height,1,It,Vt,Qt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,It,Vt,lt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,F,lt.width,lt.height,lt.depth,0,It,Vt,lt.data);else if(T.isData3DTexture)wt?(Ut&&e.texStorage3D(n.TEXTURE_3D,re,F,lt.width,lt.height,lt.depth),kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,It,Vt,lt.data)):e.texImage3D(n.TEXTURE_3D,0,F,lt.width,lt.height,lt.depth,0,It,Vt,lt.data);else if(T.isFramebufferTexture){if(Ut)if(wt)e.texStorage2D(n.TEXTURE_2D,re,F,lt.width,lt.height);else{let _t=lt.width,be=lt.height;for(let Qt=0;Qt<re;Qt++)e.texImage2D(n.TEXTURE_2D,Qt,F,_t,be,0,It,Vt,null),_t>>=1,be>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let _t=n.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),lt.hasAttribute("drawable")||lt.setAttribute("drawable",""),lt.parentNode!==_t){_t.appendChild(lt),h.add(T),_t.onpaint=Me=>{let se=Me.changedElements;for(let ne of h)se.includes(ne.image)&&(ne.needsUpdate=!0)},_t.requestPaint();return}let be;try{be=_t.getElementImageDefaultSize(lt)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;_t.requestPaint();return}let Qt=Math.ceil(be.width),Bt=Math.ceil(be.height);if(Qt===0||Bt===0)return;(Ut||P.__width!==Qt||P.__height!==Bt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Qt,Bt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=Qt,P.__height=Bt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,lt,{width:Qt,height:Bt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(vt.length>0){if(wt&&Ut){let _t=ae(vt[0]);e.texStorage2D(n.TEXTURE_2D,re,F,_t.width,_t.height)}for(let _t=0,be=vt.length;_t<be;_t++)rt=vt[_t],wt?kt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,It,Vt,rt):e.texImage2D(n.TEXTURE_2D,_t,F,It,Vt,rt);T.generateMipmaps=!1}else if(wt){if(Ut){let _t=ae(lt);e.texStorage2D(n.TEXTURE_2D,re,F,_t.width,_t.height)}kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It,Vt,lt)}else e.texImage2D(n.TEXTURE_2D,0,F,It,Vt,lt);M(T)&&T.mipmapsAutoUpdate===!0&&y(yt),Pt.__version=Ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Mt(P,T,tt){if(T.image.length!==6)return;let yt=$(P,T),ct=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+tt);let Ct=i.get(ct);if(ct.version!==Ct.__version||yt===!0){e.activeTexture(n.TEXTURE0+tt);let Pt=Re.getPrimaries(Re.workingColorSpace),at=T.colorSpace===ts?null:Re.getPrimaries(T.colorSpace),lt=T.colorSpace===ts||Pt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let It=T.isCompressedTexture||T.image[0].isCompressedTexture,Vt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Bt=0;Bt<6;Bt++)!It&&!Vt?F[Bt]=x(T.image[Bt],!0,s.maxCubemapSize):F[Bt]=Vt?T.image[Bt].image:T.image[Bt],F[Bt]=ee(T,F[Bt]);let rt=F[0],vt=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),Ut=b(T.internalFormat,vt,wt,T.normalized,T.colorSpace),kt=T.isVideoTexture!==!0,re=Ct.__version===void 0||yt===!0,_t=ct.dataReady,be=E(T,rt);X(n.TEXTURE_CUBE_MAP,T);let Qt;if(T.isDepthTexture){if(Ut=_(T.format===Di,T.type),re)if(kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ut,rt.width,rt.height);else for(let Bt=0;Bt<6;Bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,rt.width,rt.height,0,vt,wt,null)}else if(It){kt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ut,rt.width,rt.height);for(let Bt=0;Bt<6;Bt++){Qt=F[Bt].mipmaps;for(let Me=0;Me<Qt.length;Me++){let se=Qt[Me];T.format!==Qn?vt!==null?kt?_t&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me,0,0,se.width,se.height,vt,se.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me,Ut,se.width,se.height,0,se.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me,0,0,se.width,se.height,vt,wt,se.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me,Ut,se.width,se.height,0,vt,wt,se.data)}}}else{if(Qt=T.mipmaps,kt&&re){Qt.length>0&&be++;let Bt=ae(F[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,be,Ut,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(Vt){kt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,F[Bt].width,F[Bt].height,vt,wt,F[Bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,F[Bt].width,F[Bt].height,0,vt,wt,F[Bt].data);for(let Me=0;Me<Qt.length;Me++){let ne=Qt[Me].image[Bt].image;kt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me+1,0,0,ne.width,ne.height,vt,wt,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me+1,Ut,ne.width,ne.height,0,vt,wt,ne.data)}}else{kt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,vt,wt,F[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,vt,wt,F[Bt]);for(let Me=0;Me<Qt.length;Me++){let se=Qt[Me];kt?_t&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me+1,0,0,vt,wt,se.image[Bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Me+1,Ut,vt,wt,se.image[Bt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Ct.__version=ct.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pt(P,T,tt,yt,ct,Ct){let Pt=r.convert(tt.format,tt.colorSpace),at=r.convert(tt.type),lt=b(tt.internalFormat,Pt,at,tt.normalized,tt.colorSpace),It=i.get(T),Vt=i.get(tt);if(Vt.__renderTarget=T,!It.__hasExternalTextures){let F=Math.max(1,T.width>>Ct),rt=Math.max(1,T.height>>Ct);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,Ct,lt,F,rt,T.depth,0,Pt,at,null):e.texImage2D(ct,Ct,lt,F,rt,0,Pt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Rt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,ct,Vt.__webglTexture,0,Te(T)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,ct,Vt.__webglTexture,Ct),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(P,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){let yt=T.depthTexture,ct=yt&&yt.isDepthTexture?yt.type:null,Ct=_(T.stencilBuffer,ct),Pt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(T),Ct,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(T),Ct,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ct,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,P)}else{let yt=T.textures;for(let ct=0;ct<yt.length;ct++){let Ct=yt[ct],Pt=r.convert(Ct.format,Ct.colorSpace),at=r.convert(Ct.type),lt=b(Ct.internalFormat,Pt,at,Ct.normalized,Ct.colorSpace);Rt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(T),lt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(T),lt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,lt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(P,T,tt){let yt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(T.depthTexture);ct.__renderTarget=T;let Ct=yt?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||Ct.width!==T.width||Ct.height!==T.height)&&(Ct.width=T.width,Ct.height=T.height,T.depthTexture.needsUpdate=!0),yt?mt(T.depthTexture,0):ft(T.depthTexture,0);let Pt=ct.__webglTexture,at=Te(T),lt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,It=T.depthTexture.format===Di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===wi)Rt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,lt,Pt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,It,lt,Pt,0);else if(T.depthTexture.format===Di)Rt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,lt,Pt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,It,lt,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Jt(P){let T=i.get(P),tt=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let yt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),yt){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,yt.removeEventListener("dispose",ct)};yt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=yt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let yt=0;yt<6;yt++)Wt(T.__webglFramebuffer[yt],P,yt);else P.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],P,0):Wt(T.__webglFramebuffer,P,0);else if(tt){T.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[yt]),T.__webglDepthbuffer[yt]===void 0)T.__webglDepthbuffer[yt]=n.createRenderbuffer(),Et(T.__webglDepthbuffer[yt],P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,Ct)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Et(T.__webglDepthbuffer,P,!1);else{let ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ct),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,Ct)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(P,T,tt){let yt=i.get(P);T!==void 0&&pt(yt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Jt(P)}function Ee(P){let T=P.texture,tt=i.get(P),yt=i.get(T);P.addEventListener("dispose",O),C(P);let ct=P.textures,Ct=P.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(Pt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=T.version,o.memory.textures++),Ct){tt.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){tt.__webglFramebuffer[at]=[];for(let lt=0;lt<T.mipmaps.length;lt++)tt.__webglFramebuffer[at][lt]=n.createFramebuffer()}else tt.__webglFramebuffer[at]=n.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)tt.__webglFramebuffer[at]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let at=0,lt=ct.length;at<lt;at++){let It=i.get(ct[at]);It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&Rt(P)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let lt=ct[at];tt.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[at]);let It=r.convert(lt.format,lt.colorSpace),Vt=r.convert(lt.type),F=b(lt.internalFormat,It,Vt,lt.normalized,lt.colorSpace,P.isXRRenderTarget===!0),rt=Te(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,F,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,tt.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(tt.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),X(n.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)pt(tt.__webglFramebuffer[at][lt],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,lt);else pt(tt.__webglFramebuffer[at],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);M(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let at=0,lt=ct.length;at<lt;at++){let It=ct[at],Vt=i.get(It),F=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(F=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(F,Vt.__webglTexture),X(F,It),pt(tt.__webglFramebuffer,P,It,n.COLOR_ATTACHMENT0+at,F,0),M(It)&&y(F)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(at=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,yt.__webglTexture),X(at,T),T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)pt(tt.__webglFramebuffer[lt],P,T,n.COLOR_ATTACHMENT0,at,lt);else pt(tt.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,at,0);M(T)?y(at):T.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Jt(P)}function B(P){let T=P.textures;for(let tt=0,yt=T.length;tt<yt;tt++){let ct=T[tt];if(M(ct)&&ct.mipmapsAutoUpdate===!0){let Ct=S(P),Pt=i.get(ct).__webglTexture;e.bindTexture(Ct,Pt),y(Ct),e.unbindTexture()}}}let ke=[];function we(P){if(P.samples>0){if(Rt(P)===!1){let T=P.textures,tt=P.width,yt=P.height,ct=n.COLOR_BUFFER_BIT,Ct=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(P),at=T.length>1;if(at)for(let It=0;It<T.length;It++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let It=0;It<T.length;It++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[It]);let Vt=i.get(T[It]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Vt,0)}n.blitFramebuffer(0,0,tt,yt,0,0,tt,yt,ct,n.NEAREST),l===!0&&(ke.length=0,ke.push(n.COLOR_ATTACHMENT0+It),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ke.push(Ct),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ke))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let It=0;It<T.length;It++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[It]);let Vt=i.get(T[It]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+It,n.TEXTURE_2D,Vt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Te(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){let T=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(P){let T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function ee(P,T){let tt=P.colorSpace,yt=P.format,ct=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||tt!==Is&&tt!==ts&&(Re.getTransfer(tt)===ze?(yt!==Qn||ct!==$n)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",tt)),T}function ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Kt,this.resetTextureUnits=K,this.getTextureUnits=ut,this.setTextureUnits=Tt,this.setTexture2D=ft,this.setTexture2DArray=gt,this.setTexture3D=Lt,this.setTextureCube=mt,this.rebindTextures=me,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Rt,this.dispose=q}function Y_(n,t){function e(i,s=ts){let r,o=Re.getTransfer(s);if(i===$n)return n.UNSIGNED_BYTE;if(i===ul)return n.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===fh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ph)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===uh)return n.BYTE;if(i===dh)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===hl)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===vi)return n.HALF_FLOAT;if(i===mh)return n.ALPHA;if(i===gh)return n.RGB;if(i===Qn)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Di)return n.DEPTH_STENCIL;if(i===Qi)return n.RED;if(i===fl)return n.RED_INTEGER;if(i===vs)return n.RG;if(i===pl)return n.RG_INTEGER;if(i===ml)return n.RGBA_INTEGER;if(i===Eo||i===To||i===wo||i===Ao)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===To)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gl||i===_l||i===xl||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===bl||i===Sl||i===El||i===Ro||i===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===Ml)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sl)return r.COMPRESSED_R11_EAC;if(i===El)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ro)return r.COMPRESSED_RG11_EAC;if(i===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wl||i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Dl||i===Ll||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Al)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Rl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Pl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Il)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ll)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ol)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hl||i===kl||i===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hl)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gl||i===Wl||i===Co||i===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new oo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new He({vertexShader:Z_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Os(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends pi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new Wh,m={},x=e.getContextAttributes(),M=null,y=null,S=[],b=[],_=new Xt,E=null,C=null,R=new Un;R.viewport=new Ne;let D=new Un;D.viewport=new Ne;let O=[R,D],U=new al,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let ft=S[it];return ft===void 0&&(ft=new vr,S[it]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(it){let ft=S[it];return ft===void 0&&(ft=new vr,S[it]=ft),ft.getGripSpace()},this.getHand=function(it){let ft=S[it];return ft===void 0&&(ft=new vr,S[it]=ft),ft.getHandSpace()};function Y(it){let ft=b.indexOf(it.inputSource);if(ft===-1)return;let gt=S[ft];gt!==void 0&&(gt.update(it.inputSource,it.frame,c||o),gt.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Z);for(let it=0;it<S.length;it++){let ft=b[it];ft!==null&&(b[it]=null,S[it].disconnect(ft))}z=null,q=null,g.reset();for(let it in m)delete m[it];if(t.setRenderTarget(M),p=null,f=null,h=null,s=null,y=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(_.width,_.height,!1),C!==null){let it=C.camera;it.fov=C.fov,it.zoom=C.zoom,it.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,Lt=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=x.stencil?Di:wi,Lt=x.stencil?ks:jn);let Yt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new On(f.textureWidth,f.textureHeight,{format:Qn,type:$n,depthTexture:new gi(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let gt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new On(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:$n,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(it){for(let ft=0;ft<it.removed.length;ft++){let gt=it.removed[ft],Lt=b.indexOf(gt);Lt>=0&&(b[Lt]=null,S[Lt].disconnect(gt))}for(let ft=0;ft<it.added.length;ft++){let gt=it.added[ft],Lt=b.indexOf(gt);if(Lt===-1){for(let Yt=0;Yt<S.length;Yt++)if(Yt>=b.length){b.push(gt),Lt=Yt;break}else if(b[Yt]===null){b[Yt]=gt,Lt=Yt;break}if(Lt===-1)break}let mt=S[Lt];mt&&mt.connect(gt)}}function J(it,ft){ft===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(ft.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let ft=it.near,gt=it.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(gt=g.depthFar)),U.near=D.near=R.near=ft,U.far=D.far=R.far=gt,(z!==U.near||q!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,q=U.far),U.layers.mask=it.layers.mask|6,R.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Lt=it.parent,mt=U.cameras;J(U,Lt);for(let Yt=0;Yt<mt.length;Yt++)J(mt[Yt],Lt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&it.isPerspectiveCamera&&(C={camera:it,fov:it.fov,zoom:it.zoom}),K(it,U,Lt)};function K(it,ft,gt){gt===null?it.matrix.copy(ft.matrixWorld):(it.matrix.copy(gt.matrixWorld),it.matrix.invert(),it.matrix.multiply(ft.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(ft.projectionMatrix),it.projectionMatrixInverse.copy(ft.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=gr*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(it){return m[it]};let ut=null;function Tt(it,ft){if(u=ft.getViewerPose(c||o),d=ft,u!==null){let gt=u.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Lt=!1;gt.length!==U.cameras.length&&(U.cameras.length=0,Lt=!0);for(let N=0;N<gt.length;N++){let X=gt[N],$=null;if(p!==null)$=p.getViewport(X);else{let ht=h.getViewSubImage(f,X);$=ht.viewport,N===0&&(t.setRenderTargetTextures(y,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(y))}let j=O[N];j===void 0&&(j=new Un,j.layers.enable(N),j.viewport=new Ne,O[N]=j),j.matrix.fromArray(X.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(X.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),N===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Lt===!0&&U.cameras.push(j)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let N=h.getDepthInformation(gt[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(mt&&mt.includes("camera-access")&&v){t.state.unbindTexture(),h=i.getBinding();for(let N=0;N<gt.length;N++){let X=gt[N].camera;if(X){let $=m[X];$||($=new oo,m[X]=$);let j=h.getCameraImage(X);$.sourceTexture=j}}}}for(let gt=0;gt<S.length;gt++){let Lt=b[gt],mt=S[gt];Lt!==null&&mt!==void 0&&mt.update(Lt,ft,c||o)}ut&&ut(it,ft),ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ft}),d=null}let Kt=new cf;Kt.setAnimationLoop(Tt),this.setAnimationLoop=function(it){ut=it},this.dispose=function(){}}},K_=new ye,vf=new xe;vf.set(-1,0,0,0,1,0,0,0,1);function $_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,wh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&p(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),d(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,x,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Sn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Sn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,y=x.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(K_.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(vf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j_(n,t,e,i){let s={},r={};function o(x,M){let y=M.program;i.uniformBlockBinding(x,y,s[x.id])}function a(x,M){let y=s[x.id];y===void 0&&(d(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",g));let S=M.program;i.updateUBOMapping(x,S);let b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let M=n.createBuffer(),y=x.__size,S=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,S=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let E=y[b];if(Array.isArray(E))for(let C=0,R=E.length;C<R;C++)u(E[C],b,C,S);else u(E,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,M,y,S){if(f(x,M,y,S)===!0){let b=x.__offset,_=x.value;if(Array.isArray(_)){let E=0;for(let C=0;C<_.length;C++){let R=_[C],D=v(R,!0);h(R,x.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,x.__data)}}function h(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function f(x,M,y,S){let b=x.value,_=M+"_"+y;if(Array.isArray(b)){S[_]===void 0&&(S[_]=[]);let E=S[_],C=!1;for(let R=0;R<b.length;R++)p(b[R],E,R)===!0&&(C=!0);return C}return p(b,S,_)}function p(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let S=M[y];if(typeof x=="number"||typeof x=="boolean"){if(S!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(S.equals(x)===!1)return S.copy(x),!0}}return!1}function d(x){let M=x.uniforms,y=0,S=16;for(let _=0,E=M.length;_<E;_++){let C=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,D=C.length;R<D;R++){let O=C[R],U=Array.isArray(O.value)?O.value:[O.value],z=Array.isArray(M[_])||Array.isArray(O.value),q=y;for(let G=0,Z=U.length;G<Z;G++){let J=U[G],K=v(J,z),ut=y%S,Tt=ut%K.boundary,Kt=ut+Tt;y+=Tt,Kt!==0&&S-Kt<K.storage&&(y+=S-Kt),G===0&&(q=y),y+=K.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((y-q)/Float32Array.BYTES_PER_ELEMENT),O.__offset=q}}let b=y%S;return b>0&&(y+=S-b),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(x){let M=x.target;M.removeEventListener("dispose",g),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function tx(){return Li===null&&(Li=new Ns(Q_,16,16,vs,vi),Li.name="DFG_LUT",Li.minFilter=bn,Li.magFilter=bn,Li.wrapS=ni,Li.wrapT=ni,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var jl=class{constructor(t={}){let{canvas:e=Pd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=$n}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let v=p,g=new Set([ml,pl,fl]),m=new Set([$n,jn,Rr,ks,ul,dl]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,_=[],E=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,U=null,z=null,q=null;this._outputColorSpace=Zn;let Y=0,G=0,Z=null,J=-1,K=null,ut=new Ne,Tt=new Ne,Kt=null,it=new pe(0),ft=0,gt=e.width,Lt=e.height,mt=1,Yt=null,de=null,N=new Ne(0,0,gt,Lt),X=new Ne(0,0,gt,Lt),$=!1,j=new Us,ht=new ka,St=!1,Mt=!1,pt=new ye,Et=new I,Wt=new Ne,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function Ee(){return Z===null?mt:1}let B=i;function ke(w,k){return e.getContext(w,k)}let we,Te,Rt,Ae,ee,ae,P,T,tt,yt,ct,Ct,Pt,at,lt,It,Vt,F,rt,vt,wt,Ut,kt;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",be,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),B===null){let k="webgl2";if(B=ke(k,w),B===null)throw ke(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(w){throw e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),fe("WebGLRenderer: "+w.message),w}function re(){we=new u1(B),we.init(),wt=new Y_(B,we),Te=new t1(B,we,t,wt),Rt=new q_(B,we),Te.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),U=B.createFramebuffer(),z=B.createFramebuffer(),q=B.createFramebuffer(),Ae=new p1(B),ee=new I_,ae=new X_(B,we,Rt,ee,Te,wt,Ae),P=new h1(R),T=new fm(B),Ut=new jg(B,T),tt=new d1(B,T,Ae,Ut),yt=new g1(B,tt,T,Ut,Ae),F=new m1(B,Te,ae),lt=new e1(ee),ct=new P_(R,P,we,Te,Ut,lt),Ct=new $_(R,ee),Pt=new L_,at=new z_(we),Vt=new $g(R,P,Rt,yt,d,l),It=new W_(R,yt,Te),kt=new j_(B,Ae,Te,Rt),rt=new Qg(B,we,Ae),vt=new f1(B,we,Ae),Ae.programs=ct.programs,R.capabilities=Te,R.extensions=we,R.properties=ee,R.renderLists=Pt,R.shadowMap=It,R.state=Rt,R.info=Ae}v!==$n&&(C=new x1(v,e.width,e.height,a,s,r));let _t=new qh(R,B);this.xr=_t,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=we.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=we.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(w){w===void 0||w===mt||(mt=w,this.setSize(gt,Lt,!1))},this.getSize=function(w){return w.set(gt,Lt)},this.setSize=function(w,k,st=!0){if(_t.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=w,Lt=k,e.width=Math.floor(w*mt),e.height=Math.floor(k*mt),st===!0&&(e.style.width=w+"px",e.style.height=k+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(gt*mt,Lt*mt).floor()},this.setDrawingBufferSize=function(w,k,st){gt=w,Lt=k,mt=st,e.width=Math.floor(w*st),e.height=Math.floor(k*st),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(v===$n){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ut)},this.getViewport=function(w){return w.copy(N)},this.setViewport=function(w,k,st,et){w.isVector4?N.set(w.x,w.y,w.z,w.w):N.set(w,k,st,et),Rt.viewport(ut.copy(N).multiplyScalar(Ee()).round())},this.getScissor=function(w){return w.copy(X)},this.setScissor=function(w,k,st,et){w.isVector4?X.set(w.x,w.y,w.z,w.w):X.set(w,k,st,et),Rt.scissor(Tt.copy(X).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(w){Rt.setScissorTest($=w)},this.setOpaqueSort=function(w){Yt=w},this.setTransparentSort=function(w){de=w},this.getClearColor=function(w){return w.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor(...arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,st=!0){let et=0;if(w){let nt=!1;if(Z!==null){let Ft=Z.texture.format;nt=g.has(Ft)}if(nt){let Ft=Z.texture.type,jt=m.has(Ft),Ot=Vt.getClearColor(),zt=Vt.getClearAlpha(),ie=Ot.r,oe=Ot.g,te=Ot.b;jt?(x[0]=ie,x[1]=oe,x[2]=te,x[3]=zt,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=ie,M[1]=oe,M[2]=te,M[3]=zt,B.clearBufferiv(B.COLOR,0,M))}else et|=B.COLOR_BUFFER_BIT}k&&(et|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(et|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&B.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){e.removeEventListener("webglcontextlost",be,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),C!==null&&C.dispose(),Vt.dispose(),Pt.dispose(),at.dispose(),ae.dispose(),ee.dispose(),P.dispose(),yt.dispose(),tt.dispose(),Ut.dispose(),kt.dispose(),ct.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",en),_t.removeEventListener("sessionend",on),nn.stop()};function be(w){w.preventDefault(),jr("WebGLRenderer: Context Lost."),D=!0}function Qt(){jr("WebGLRenderer: Context Restored."),D=!1;let w=Ae.autoReset,k=It.enabled,st=It.autoUpdate,et=It.needsUpdate,nt=It.type;re(),Ae.autoReset=w,It.enabled=k,It.autoUpdate=st,It.needsUpdate=et,It.type=nt}function Bt(w){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Me(w){let k=w.target;k.removeEventListener("dispose",Me),se(k)}function se(w){ne(w),ee.remove(w)}function ne(w){let k=ee.get(w).programs;k!==void 0&&(k.forEach(function(st){ct.releaseProgram(st)}),(w.isShaderMaterial||w.isNodeMaterial)&&ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,st,et,nt,Ft){k===null&&(k=Jt);let jt=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Ot=is(w,k,st,et,nt);Rt.setMaterial(et,jt);let zt=st.index,ie=1;if(et.wireframe===!0){if(zt=tt.getWireframeAttribute(st),zt===void 0)return;ie=2}let oe=st.drawRange,te=st.attributes.position,Zt=oe.start*ie,ve=(oe.start+oe.count)*ie;Ft!==null&&(Zt=Math.max(Zt,Ft.start*ie),ve=Math.min(ve,(Ft.start+Ft.count)*ie)),zt!==null?(Zt=Math.max(Zt,0),ve=Math.min(ve,zt.count)):te!=null&&(Zt=Math.max(Zt,0),ve=Math.min(ve,te.count));let Fe=ve-Zt;if(Fe<0||Fe===1/0)return;Ut.setup(nt,et,Ot,st,zt);let Pe,_e=rt;if(zt!==null&&(Pe=T.get(zt),_e=vt,_e.setIndex(Pe)),nt.isMesh)et.wireframe===!0?(Rt.setLineWidth(et.wireframeLinewidth*Ee()),_e.setMode(B.LINES)):_e.setMode(B.TRIANGLES);else if(nt.isLine){let sn=et.linewidth;sn===void 0&&(sn=1),Rt.setLineWidth(sn*Ee()),nt.isLineSegments?_e.setMode(B.LINES):nt.isLineLoop?_e.setMode(B.LINE_LOOP):_e.setMode(B.LINE_STRIP)}else nt.isPoints?_e.setMode(B.POINTS):nt.isSprite&&_e.setMode(B.TRIANGLES);if(nt.isBatchedMesh)if(we.get("WEBGL_multi_draw"))_e.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let sn=nt._multiDrawStarts,$t=nt._multiDrawCounts,gn=nt._multiDrawCount,le=zt?T.get(zt).bytesPerElement:1,Hi=ee.get(et).currentProgram.getUniforms();for(let un=0;un<gn;un++)Hi.setValue(B,"_gl_DrawID",un),_e.render(sn[un]/le,$t[un])}else if(nt.isInstancedMesh)_e.renderInstances(Zt,Fe,nt.count);else if(st.isInstancedBufferGeometry){let sn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,$t=Math.min(st.instanceCount,sn);_e.renderInstances(Zt,Fe,$t)}else _e.render(Zt,Fe)};function Or(w,k,st,et){O!==null&&w.isNodeMaterial&&O.setObject(et,w),St===!0&&lt.setState(w,st,!1),w.transparent===!0&&w.side===Ze&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,ns(w,k,et),w.side=ai,w.needsUpdate=!0,ns(w,k,et),w.side=Ze):ns(w,k,et)}this.compile=function(w,k,st=null){st===null&&(st=w),O!==null&&O.renderStart(w,k,st),b=at.get(st),b.init(k),E.push(b),st.traverseVisible(function(nt){nt.isLight&&nt.layers.test(k.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),w!==st&&w.traverseVisible(function(nt){nt.isLight&&nt.layers.test(k.layers)&&(b.pushLight(nt),nt.castShadow&&b.pushShadow(nt))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),Mt=this.localClippingEnabled,St=lt.init(this.clippingPlanes,Mt),St===!0&&lt.setGlobalState(this.clippingPlanes,k),O!==null&&It.render(b.state.shadowsArray,st,k);let et=new Set;return w.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ft=nt.material;if(Ft)if(Array.isArray(Ft))for(let jt=0;jt<Ft.length;jt++){let Ot=Ft[jt];Or(Ot,st,k,nt),et.add(Ot)}else Or(Ft,st,k,nt),et.add(Ft)}),b=E.pop(),O!==null&&O.renderEnd(),et},this.compileAsync=function(w,k,st=null){let et=this.compile(w,k,st);return new Promise(nt=>{function Ft(){if(et.forEach(function(jt){let zt=ee.get(jt).currentProgram;(zt===void 0||zt.isReady())&&et.delete(jt)}),et.size===0){nt(w);return}setTimeout(Ft,10)}we.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let tn=null;function Xe(w){tn&&tn(w)}function en(){nn.stop()}function on(){nn.start()}let nn=new cf;nn.setAnimationLoop(Xe),typeof self<"u"&&nn.setContext(self),this.setAnimationLoop=function(w){tn=w,_t.setAnimationLoop(w),w===null?nn.stop():nn.start()},_t.addEventListener("sessionstart",en),_t.addEventListener("sessionend",on),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(w,k);let st=_t.enabled===!0&&_t.isPresenting===!0,et=C!==null&&(Z===null||st)&&C.begin(R,Z);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera(k),k=_t.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,k,Z),b=at.get(w,E.length),b.init(k),b.state.textureUnits=ae.getTextureUnits(),E.push(b),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ht.setFromArrayCamera(k):j.setFromProjectionMatrix(pt,ii,k.reversedDepth),Mt=this.localClippingEnabled,St=lt.init(this.clippingPlanes,Mt),S=Pt.get(w,_.length),S.init(),_.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let jt=R.xr.getDepthSensingMesh();jt!==null&&yi(jt,k,-1/0,R.sortObjects)}yi(w,k,0,R.sortObjects),S.finish(),O!==null&&O.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Yt,de),me=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,me&&Vt.addToRenderList(S,w),this.info.autoReset===!0&&this.info.reset(),St===!0&&lt.beginShadows();let nt=b.state.shadowsArray;if(It.render(nt,w,k),St===!0&&lt.endShadows(),(et&&C.hasRenderPass())===!1){let jt=S.opaque,Ot=S.transmissive;if(b.setupLights(),k.isArrayCamera){let zt=k.cameras;if(Ot.length>0)for(let ie=0,oe=zt.length;ie<oe;ie++){let te=zt[ie];zi(jt,Ot,w,te)}me&&Vt.render(w);for(let ie=0,oe=zt.length;ie<oe;ie++){let te=zt[ie];Bi(S,w,te,te.viewport)}}else Ot.length>0&&zi(jt,Ot,w,k),me&&Vt.render(w),Bi(S,w,k)}Z!==null&&G===0&&(ae.updateMultisampleRenderTarget(Z),ae.updateRenderTargetMipmap(Z)),et&&C.end(R),w.isScene===!0&&w.onAfterRender(R,w,k),Ut.resetDefaultState(),J=-1,K=null,E.pop(),E.length>0?(b=E[E.length-1],ae.setTextureUnits(b.state.textureUnits),St===!0&&lt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?S=_[_.length-1]:S=null,O!==null&&O.renderEnd()};function yi(w,k,st,et){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)st=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let jt=k.isArrayCamera?ht:j;if(!w.frustumCulled||w.intersectsFrustum(jt)){et&&Wt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);let Ot=yt.update(w),zt=w.material;zt.visible&&S.push(w,Ot,zt,st,Wt.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let jt=k.isArrayCamera?ht:j;if(!w.frustumCulled||w.intersectsFrustum(jt)){let Ot=yt.update(w),zt=w.material;if(et&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Wt.copy(w.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Wt.copy(Ot.boundingSphere.center)),Wt.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(zt)){let ie=Ot.groups;for(let oe=0,te=ie.length;oe<te;oe++){let Zt=ie[oe],ve=zt[Zt.materialIndex];ve&&ve.visible&&S.push(w,Ot,ve,st,Wt.z,Zt,k)}}else zt.visible&&S.push(w,Ot,zt,st,Wt.z,null,k)}}}let Ft=w.children;for(let jt=0,Ot=Ft.length;jt<Ot;jt++)yi(Ft[jt],k,st,et)}function Bi(w,k,st,et){let{opaque:nt,transmissive:Ft,transparent:jt}=w;b.setupLightsView(st),St===!0&&lt.setGlobalState(R.clippingPlanes,st),et&&Rt.viewport(ut.copy(et)),nt.length>0&&Ss(nt,k,st),Ft.length>0&&Ss(Ft,k,st),jt.length>0&&Ss(jt,k,st),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function zi(w,k,st,et){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[et.id]===void 0){let Zt=we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[et.id]=new On(1,1,{generateMipmaps:!0,type:Zt?vi:$n,minFilter:Kn,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Re.workingColorSpace})}let Ft=b.state.transmissionRenderTarget[et.id],jt=et.viewport||ut;Ft.setSize(jt.z*R.transmissionResolutionScale,jt.w*R.transmissionResolutionScale);let Ot=R.getRenderTarget(),zt=R.getActiveCubeFace(),ie=R.getActiveMipmapLevel();R.setRenderTarget(Ft),R.getClearColor(it),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),me&&Vt.render(st);let oe=R.toneMapping;R.toneMapping=Ii;let te=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),b.setupLightsView(et),St===!0&&lt.setGlobalState(R.clippingPlanes,et),Ss(w,st,et),ae.updateMultisampleRenderTarget(Ft),ae.updateRenderTargetMipmap(Ft),we.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let ve=0,Fe=k.length;ve<Fe;ve++){let Pe=k[ve],{object:_e,geometry:sn,material:$t,group:gn}=Pe;if($t.side===Ze&&_e.layers.test(et.layers)){let le=$t.side;$t.side=Sn,$t.needsUpdate=!0,Bo(_e,st,et,sn,$t,gn),$t.side=le,$t.needsUpdate=!0,Zt=!0}}Zt===!0&&(ae.updateMultisampleRenderTarget(Ft),ae.updateRenderTargetMipmap(Ft))}R.setRenderTarget(Ot,zt,ie),R.setClearColor(it,ft),te!==void 0&&(et.viewport=te),R.toneMapping=oe}function Ss(w,k,st){let et=k.isScene===!0?k.overrideMaterial:null;for(let nt=0,Ft=w.length;nt<Ft;nt++){let jt=w[nt],{object:Ot,geometry:zt,group:ie}=jt,oe=jt.material;oe.allowOverride===!0&&et!==null&&(oe=et),Ot.layers.test(st.layers)&&Bo(Ot,k,st,zt,oe,ie)}}function Bo(w,k,st,et,nt,Ft){O!==null&&nt.isNodeMaterial&&O.setObject(w,nt),w.onBeforeRender(R,k,st,et,nt,Ft),w.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),nt.onBeforeRender(R,k,st,et,w,Ft),nt.transparent===!0&&nt.side===Ze&&nt.forceSinglePass===!1?(nt.side=Sn,nt.needsUpdate=!0,R.renderBufferDirect(st,k,et,nt,w,Ft),nt.side=ai,nt.needsUpdate=!0,R.renderBufferDirect(st,k,et,nt,w,Ft),nt.side=Ze):R.renderBufferDirect(st,k,et,nt,w,Ft),w.onAfterRender(R,k,st,et,nt,Ft)}function zo(w){let k=0;for(let st of w)st.texture!==null&&k++;return k}function ns(w,k,st){k.isScene!==!0&&(k=Jt);let et=ee.get(w),nt=b.state.lights,Ft=b.state.shadowsArray,jt=nt.state.version,Ot=ct.getParameters(w,nt.state,Ft,k,st,b.state.lightProbeGridArray),zt=ct.getProgramCacheKey(Ot),ie=et.programs;et.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,et.fog=k.fog;let oe=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;et.envMap=P.get(w.envMap||et.environment,oe),et.envMapRotation=et.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,ie===void 0&&(w.addEventListener("dispose",Me),ie=new Map,et.programs=ie,et.programVariants=new Map);let te=ie.get(zt);if(te!==void 0){if(et.currentProgram===te&&et.lightsStateVersion===jt)return ko(w,Ot),te}else Ot.uniforms=ct.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,st,Ot),w.onBeforeCompile(Ot,R),te=ct.acquireProgram(Ot,zt),ie.set(zt,te),et.uniforms=Ot.uniforms;let Zt=et.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Zt.clippingPlanes=lt.uniform),ko(w,Ot),et.needsLights=ss(w),et.lightsStateVersion=jt,et.needsLights&&(Zt.ambientLightColor.value=nt.state.ambient,Zt.sunLights.value=nt.state.sun,Zt.sunLightShadows.value=nt.state.sunShadow,Zt.directionalLights.value=nt.state.directional,Zt.directionalLightShadows.value=nt.state.directionalShadow,Zt.spotLights.value=nt.state.spot,Zt.spotLightShadows.value=nt.state.spotShadow,Zt.rectAreaLights.value=nt.state.rectArea,Zt.ltc_1.value=nt.state.rectAreaLTC1,Zt.ltc_2.value=nt.state.rectAreaLTC2,Zt.pointLights.value=nt.state.point,Zt.pointLightShadows.value=nt.state.pointShadow,Zt.hemisphereLights.value=nt.state.hemi,Zt.sunShadowMatrix.value=nt.state.sunShadowMatrix,Zt.sunShadowCascade.value=nt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=nt.state.spotLightMatrix,Zt.spotLightMap.value=nt.state.spotLightMap,Zt.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=zo(b.state.lightProbeGridArray),et.currentProgram=te,et.uniformsList=null,te}function Ho(w,k,st,et,nt){let Ft=ee.get(w),jt=Ft.currentProgram.id+","+et+","+nt,Ot=Ft.programVariants.get(jt);return Ot===void 0?(Ot=ns(w,k,st),Ft.programVariants.set(jt,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=et,Ft.toneMapping=nt),Ot}function Br(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Cr.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ko(w,k){let st=ee.get(w);st.outputColorSpace=k.outputColorSpace,st.batching=k.batching,st.batchingColor=k.batchingColor,st.instancing=k.instancing,st.instancingColor=k.instancingColor,st.instancingMorph=k.instancingMorph,st.skinning=k.skinning,st.morphTargets=k.morphTargets,st.morphNormals=k.morphNormals,st.morphColors=k.morphColors,st.morphTargetsCount=k.morphTargetsCount,st.numClippingPlanes=k.numClippingPlanes,st.numIntersection=k.numClipIntersection,st.vertexAlphas=k.vertexAlphas,st.vertexTangents=k.vertexTangents,st.toneMapping=k.toneMapping}function is(w,k,st,et,nt){k.isScene!==!0&&(k=Jt),ae.resetTextureUnits();let Ft=k.fog,jt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?k.environment:null,Ot=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Re.workingColorSpace,zt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,ie=P.get(et.envMap||jt,zt),oe=et.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,te=!!st.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Zt=!!st.morphAttributes.position,ve=!!st.morphAttributes.normal,Fe=!!st.morphAttributes.color,Pe=Ii;et.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Pe=R.toneMapping);let _e=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,sn=_e!==void 0?_e.length:0,$t=ee.get(et),gn=b.state.lights;if(St===!0&&(Mt===!0||w!==K)){let Oe=w===K&&et.id===J;lt.setState(et,w,Oe)}let le=!1,Hi=!1;et.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==gn.state.version||nt.isBatchedMesh&&$t.batching===!1||!nt.isBatchedMesh&&$t.batching===!0||nt.isBatchedMesh&&$t.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&$t.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&$t.instancing===!1||!nt.isInstancedMesh&&$t.instancing===!0||nt.isSkinnedMesh&&$t.skinning===!1||!nt.isSkinnedMesh&&$t.skinning===!0||nt.isInstancedMesh&&$t.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&$t.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&$t.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&$t.instancingMorph===!1&&nt.morphTexture!==null||$t.envMap!==ie||et.fog===!0&&$t.fog!==Ft||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==lt.numPlanes||$t.numIntersection!==lt.numIntersection)||$t.vertexAlphas!==oe||$t.vertexTangents!==te||$t.morphTargets!==Zt||$t.morphNormals!==ve||$t.morphColors!==Fe||$t.morphTargetsCount!==sn||$t.numLightProbeGrids!==zo(b.state.lightProbeGridArray)?le=!0:($t.outputColorSpace!==Ot||$t.toneMapping!==Pe)&&(Hi=!0):(le=!0,$t.__version=et.version);let un=$t.currentProgram;(le===!0||Hi===!0)&&(un=Hi===!0?Ho(et,k,nt,Ot,Pe):ns(et,k,nt),O&&et.isNodeMaterial&&O.onUpdateProgram(et,un,$t));let ki=!1,Mi=!1,Vi=!1,Ce=un.getUniforms(),an=$t.uniforms;if(Rt.useProgram(un.program)&&(ki=!0,Mi=!0,Vi=!0),et.id!==J&&(J=et.id,Mi=!0),ki||K!==w){Rt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ce.setValue(B,"projectionMatrix",w.projectionMatrix),Ce.setValue(B,"viewMatrix",w.matrixWorldInverse);let Ye=Ce.map.cameraPosition;Ye!==void 0&&Ye.setValue(B,Et.setFromMatrixPosition(w.matrixWorld)),Te.logarithmicDepthBuffer&&Ce.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ce.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Mi=!0,Vi=!0)}if($t.needsLights&&(gn.state.sunShadowMap.length>0&&Ce.setValue(B,"sunShadowMap",gn.state.sunShadowMap,ae),gn.state.directionalShadowMap.length>0&&Ce.setValue(B,"directionalShadowMap",gn.state.directionalShadowMap,ae),gn.state.spotShadowMap.length>0&&Ce.setValue(B,"spotShadowMap",gn.state.spotShadowMap,ae),gn.state.pointShadowMap.length>0&&Ce.setValue(B,"pointShadowMap",gn.state.pointShadowMap,ae)),nt.isSkinnedMesh){Ce.setOptional(B,nt,"bindMatrix"),Ce.setOptional(B,nt,"bindMatrixInverse");let Oe=nt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Ce.setValue(B,"boneTexture",Oe.boneTexture,ae))}nt.isBatchedMesh&&(Ce.setOptional(B,nt,"batchingTexture"),Ce.setValue(B,"batchingTexture",nt._matricesTexture,ae),Ce.setOptional(B,nt,"batchingIdTexture"),Ce.setValue(B,"batchingIdTexture",nt._indirectTexture,ae),Ce.setOptional(B,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ce.setValue(B,"batchingColorTexture",nt._colorsTexture,ae));let Dn=st.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&F.update(nt,st,un),(Mi||$t.receiveShadow!==nt.receiveShadow)&&($t.receiveShadow=nt.receiveShadow,Ce.setValue(B,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&k.environment!==null&&(an.envMapIntensity.value=k.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=tx()),Mi){if(Ce.setValue(B,"toneMappingExposure",R.toneMappingExposure),$t.needsLights&&hn(an,Vi),Ft&&et.fog===!0&&Ct.refreshFogUniforms(an,Ft),Ct.refreshMaterialUniforms(an,et,mt,Lt,b.state.transmissionRenderTarget[w.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Oe=y,Ye=0;for(let ti of b.state.lightProbeGridArray)ti.texture!==null&&(Oe.textures[Ye]=ti.texture,Oe.min[Ye]=ti.boundingBox.min,Oe.max[Ye]=ti.boundingBox.max,Oe.resolution[Ye]=ti.resolution,Oe.intensity[Ye]=ti.intensity,Ye++);for(let ti in Oe)Oe[ti].length=Ye;an.probesSH.value=Oe.textures,an.probesMin.value=Oe.min,an.probesMax.value=Oe.max,an.probesResolution.value=Oe.resolution,an.probesIntensity.value=Oe.intensity}Cr.upload(B,Br($t),an,ae)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Cr.upload(B,Br($t),an,ae),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ce.setValue(B,"center",nt.center),Ce.setValue(B,"modelViewMatrix",nt.modelViewMatrix),Ce.setValue(B,"normalMatrix",nt.normalMatrix),Ce.setValue(B,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Oe=et.uniformsGroups;for(let Ye=0,ti=Oe.length;Ye<ti;Ye++){let bi=Oe[Ye];kt.update(bi,un),kt.bind(bi,un)}}return un}function hn(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function ss(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(w,k,st){let et=ee.get(w);et.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ee.get(w.texture).__webglTexture=k,ee.get(w.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:st,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let st=ee.get(w);st.__webglFramebuffer=k,st.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,st=0){Z=w,Y=k,G=st;let et=null,nt=!1,Ft=!1;if(w){let Ot=ee.get(w);if(Ot.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(B.FRAMEBUFFER,Ot.__webglFramebuffer),ut.copy(w.viewport),Tt.copy(w.scissor),Kt=w.scissorTest,Rt.viewport(ut),Rt.scissor(Tt),Rt.setScissorTest(Kt),J=-1;return}else if(Ot.__webglFramebuffer===void 0)ae.setupRenderTarget(w);else if(Ot.__hasExternalTextures)ae.rebindTextures(w,ee.get(w.texture).__webglTexture,ee.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let oe=w.depthTexture;if(Ot.__boundDepthTexture!==oe){if(oe!==null&&ee.has(oe)&&(w.width!==oe.image.width||w.height!==oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Ft=!0);let ie=ee.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ie[k])?et=ie[k][st]:et=ie[k],nt=!0):w.samples>0&&ae.useMultisampledRTT(w)===!1?et=ee.get(w).__webglMultisampledFramebuffer:Array.isArray(ie)?et=ie[st]:et=ie,ut.copy(w.viewport),Tt.copy(w.scissor),Kt=w.scissorTest}else ut.copy(N).multiplyScalar(mt).round(),Tt.copy(X).multiplyScalar(mt).round(),Kt=$;if(st!==0&&(et=U),Rt.bindFramebuffer(B.FRAMEBUFFER,et)&&Rt.drawBuffers(w,et),Rt.viewport(ut),Rt.scissor(Tt),Rt.setScissorTest(Kt),nt){let Ot=ee.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,st)}else if(Ft){let Ot=k;for(let zt=0;zt<w.textures.length;zt++){let ie=ee.get(w.textures[zt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+zt,ie.__webglTexture,st,Ot)}}else if(w!==null&&st!==0){let Ot=ee.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ot.__webglTexture,st)}J=-1};function Gn(w){let k=ee.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Te.textureFormatReadable(w.format),k.__typeReadable=Te.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,st,et,nt,Ft,jt,Ot=0){if(!(w&&w.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&jt!==void 0&&(zt=zt[jt]),Array.isArray(zt)&&(zt=zt[0]),zt){let ie=Rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,zt);try{let oe=w.textures[Ot],te=oe.format,Zt=oe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot);let ve=Gn(oe);if(ve.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-et&&st>=0&&st<=w.height-nt&&B.readPixels(k,st,et,nt,wt.convert(te),wt.convert(Zt),Ft)}finally{Rt.bindFramebuffer(B.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(w,k,st,et,nt,Ft,jt,Ot=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ee.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&jt!==void 0&&(zt=zt[jt]),Array.isArray(zt)&&(zt=zt[0]),zt)if(k>=0&&k<=w.width-et&&st>=0&&st<=w.height-nt){let ie=Rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,zt);let oe=w.textures[Ot],te=oe.format,Zt=oe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ot);let ve=Gn(oe);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Fe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Fe),B.bufferData(B.PIXEL_PACK_BUFFER,Ft.byteLength,B.STREAM_READ),B.readPixels(k,st,et,nt,wt.convert(te),wt.convert(Zt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(B.READ_FRAMEBUFFER,ie);let Pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Dd(B,Pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Fe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ft),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Fe),B.deleteSync(Pe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,st=0){let et=Math.pow(2,-st),nt=Math.floor(w.image.width*et),Ft=Math.floor(w.image.height*et),jt=k!==null?k.x:0,Ot=k!==null?k.y:0;ae.setTexture2D(w,0),Rt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,st,0,0,jt,Ot,nt,Ft),Rt.unbindTexture()},this.copyTextureToTexture=function(w,k,st=null,et=null,nt=0,Ft=0){let jt,Ot,zt,ie,oe,te,Zt,ve,Fe,Pe=w.isCompressedTexture?w.mipmaps[Ft]:w.image;if(st!==null)jt=st.max.x-st.min.x,Ot=st.max.y-st.min.y,zt=st.isBox3?st.max.z-st.min.z:1,ie=st.min.x,oe=st.min.y,te=st.isBox3?st.min.z:0;else{let Ce=Math.pow(2,-nt);jt=Math.floor(w.width*Ce),Ot=Math.floor(w.height*Ce),w.isDataArrayTexture?zt=Pe.depth:w.isData3DTexture?zt=Math.floor(Pe.depth*Ce):zt=1,ie=0,oe=0,te=0}et!==null?(Zt=et.x,ve=et.y,Fe=et.z):(Zt=0,ve=0,Fe=0);let _e=wt.convert(k.format),sn=wt.convert(k.type),$t;k.isData3DTexture?(ae.setTexture3D(k,0),$t=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ae.setTexture2DArray(k,0),$t=B.TEXTURE_2D_ARRAY):(ae.setTexture2D(k,0),$t=B.TEXTURE_2D),Rt.activeTexture(B.TEXTURE0),Rt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),Rt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Rt.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);let gn=Rt.getParameter(B.UNPACK_ROW_LENGTH),le=Rt.getParameter(B.UNPACK_IMAGE_HEIGHT),Hi=Rt.getParameter(B.UNPACK_SKIP_PIXELS),un=Rt.getParameter(B.UNPACK_SKIP_ROWS),ki=Rt.getParameter(B.UNPACK_SKIP_IMAGES);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,Pe.width),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Pe.height),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,ie),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,oe),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,te);let Mi=w.isDataArrayTexture||w.isData3DTexture,Vi=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let Ce=ee.get(w),an=ee.get(k),Dn=ee.get(Ce.__renderTarget),Oe=ee.get(an.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ye=0;Ye<zt;Ye++)Mi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(w).__webglTexture,nt,te+Ye),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.get(k).__webglTexture,Ft,Fe+Ye)),B.blitFramebuffer(ie,oe,ie+jt,oe+Ot,Zt,ve,Zt+jt,ve+Ot,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(nt!==0||w.isRenderTargetTexture||ee.has(w)){let Ce=ee.get(w),an=ee.get(k);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,z),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,q);for(let Dn=0;Dn<zt;Dn++)Mi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ce.__webglTexture,nt,te+Dn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ce.__webglTexture,nt),Vi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,an.__webglTexture,Ft,Fe+Dn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,an.__webglTexture,Ft),nt!==0?B.blitFramebuffer(ie,oe,ie+jt,oe+Ot,Zt,ve,Zt+jt,ve+Ot,B.COLOR_BUFFER_BIT,B.NEAREST):Vi?B.copyTexSubImage3D($t,Ft,Zt,ve,Fe+Dn,ie,oe,jt,Ot):B.copyTexSubImage2D($t,Ft,Zt,ve,ie,oe,jt,Ot);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vi?w.isDataTexture||w.isData3DTexture?B.texSubImage3D($t,Ft,Zt,ve,Fe,jt,Ot,zt,_e,sn,Pe.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D($t,Ft,Zt,ve,Fe,Pe.width,Pe.height,zt,_e,Pe.data):B.texSubImage3D($t,Ft,Zt,ve,Fe,jt,Ot,zt,_e,sn,Pe):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ft,Zt,ve,jt,Ot,_e,sn,Pe.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ft,Zt,ve,Pe.width,Pe.height,_e,Pe.data):B.texSubImage2D(B.TEXTURE_2D,Ft,Zt,ve,jt,Ot,_e,sn,Pe);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,gn),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,Hi),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,un),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,ki),Ft===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap($t),Rt.unbindTexture()},this.initRenderTarget=function(w){ee.get(w).__webglFramebuffer===void 0&&ae.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ae.setTextureCube(w,0):w.isData3DTexture?ae.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ae.setTexture2DArray(w,0):ae.setTexture2D(w,0),Rt.unbindTexture()},this.resetState=function(){Y=0,G=0,Z=null,Rt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Re._getDrawingBufferColorSpace(t),e.unpackColorSpace=Re._getUnpackColorSpace()}};var yf={type:"change"},Yh={type:"start"},bf={type:"end"},ec=new Ki,Mf=new Nn,ex=Math.cos(70*Io.DEG2RAD),mn=new I,qn=2*Math.PI,Ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Xh=1e-6,nc=class extends yo{constructor(t,e=null){super(t,e),this.state=Ue.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:oi.ROTATE,MIDDLE:oi.DOLLY,RIGHT:oi.PAN},this.touches={ONE:xi.ROTATE,TWO:xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new qe,this._lastTargetPosition=new I,this._quat=new qe().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Tr,this._sphericalDelta=new Tr,this._scale=1,this._panOffset=new I,this._rotateStart=new Xt,this._rotateEnd=new Xt,this._rotateDelta=new Xt,this._panStart=new Xt,this._panEnd=new Xt,this._panDelta=new Xt,this._dollyStart=new Xt,this._dollyEnd=new Xt,this._dollyDelta=new Xt,this._dollyDirection=new I,this._mouse=new Xt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ix.bind(this),this._onPointerDown=nx.bind(this),this._onPointerUp=sx.bind(this),this._onContextMenu=ux.bind(this),this._onMouseWheel=ax.bind(this),this._onKeyDown=lx.bind(this),this._onTouchStart=cx.bind(this),this._onTouchMove=hx.bind(this),this._onMouseDown=rx.bind(this),this._onMouseMove=ox.bind(this),this._interceptControlDown=dx.bind(this),this._interceptControlUp=fx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ue.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yf),this.update(),this.state=Ue.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;mn.copy(e).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=qn:i>Math.PI&&(i-=qn),s<-Math.PI?s+=qn:s>Math.PI&&(s-=qn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),e.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=mn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ec.origin.copy(this.object.position),ec.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ec.direction))<ex?this.object.lookAt(this.target):(Mf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ec.intersectPlane(Mf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Xh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Xh||this._lastTargetPosition.distanceToSquared(this.target)>Xh?(this.dispatchEvent(yf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?qn/60*this.autoRotateSpeed*t:qn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){mn.setFromMatrixColumn(e,0),mn.multiplyScalar(-t),this._panOffset.add(mn)}_panUp(t,e){this.screenSpacePanning===!0?mn.setFromMatrixColumn(e,1):(mn.setFromMatrixColumn(e,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(t),this._panOffset.add(mn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;mn.copy(s).sub(this.target);let r=mn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-qn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(qn*this._rotateDelta.x/e.clientHeight),this._rotateUp(qn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Xt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function nx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function ix(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function sx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(bf),this.state=Ue.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function rx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case oi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ue.DOLLY;break;case oi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ue.ROTATE}break;case oi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ue.PAN}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Yh)}function ox(n){switch(this.state){case Ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ax(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ue.NONE||(n.preventDefault(),this.dispatchEvent(Yh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(bf))}function lx(n){this.enabled!==!1&&this._handleKeyDown(n)}function cx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case xi.ROTATE:if(this.enableRotate===!1){this.state=Ue.NONE;break}this._handleTouchStartRotate(n),this.state=Ue.TOUCH_ROTATE;break;case xi.PAN:if(this.enablePan===!1){this.state=Ue.NONE;break}this._handleTouchStartPan(n),this.state=Ue.TOUCH_PAN;break;default:this.state=Ue.NONE}break;case 2:switch(this.touches.TWO){case xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ue.TOUCH_DOLLY_PAN;break;case xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ue.TOUCH_DOLLY_ROTATE;break;default:this.state=Ue.NONE}break;default:this.state=Ue.NONE}this.state!==Ue.NONE&&this.dispatchEvent(Yh)}function hx(n){switch(this._trackPointer(n),this.state){case Ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ue.NONE}}function ux(n){this.enabled!==!1&&n.preventDefault()}function dx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function fx(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Zh=new Nn,ic=new Bs,Dr=new Xt,Jh=new I,sc=class extends nc{constructor(t,e){super(t,e),this.screenSpacePanning=!1,this.mouseButtons={LEFT:oi.PAN,MIDDLE:oi.DOLLY,RIGHT:oi.ROTATE},this.touches={ONE:xi.PAN,TWO:xi.DOLLY_ROTATE},this._panWorldStart=new I}_handleMouseDownPan(t){if(super._handleMouseDownPan(t),this._panOffset.set(0,0,0),this.screenSpacePanning===!0)return;Zh.setFromNormalAndCoplanarPoint(this.object.up,this.target);let i=this.domElement.getBoundingClientRect();Dr.x=(t.clientX-i.left)/i.width*2-1,Dr.y=-((t.clientY-i.top)/i.height)*2+1,ic.setFromCamera(Dr,this.object),ic.ray.intersectPlane(Zh,this._panWorldStart)}_handleMouseMovePan(t){if(this.screenSpacePanning===!0){super._handleMouseMovePan(t);return}let i=this.domElement.getBoundingClientRect();Dr.x=(t.clientX-i.left)/i.width*2-1,Dr.y=-((t.clientY-i.top)/i.height)*2+1,ic.setFromCamera(Dr,this.object),ic.ray.intersectPlane(Zh,Jh)&&(Jh.sub(this._panWorldStart),this._panOffset.copy(Jh).negate(),this.update())}};var Sf=new Bn,rc=new I,Lr=class extends gs{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new he(t,3)),this.setAttribute("uv",new he(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,i=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),i.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new _s(e,6,1);this.setAttribute("instanceStart",new mi(s,3,0)),this.setAttribute("instanceEnd",new mi(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let i=this.attributes.instanceColorStart;if(i!==void 0&&i.count===e.length/6)i.data.array=e,i.data.needsUpdate=!0;else{let s=new _s(e,6,1);this.setAttribute("instanceColorStart",new mi(s,3,0)),this.setAttribute("instanceColorEnd",new mi(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new mo(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Sf.setFromBufferAttribute(e),this.boundingBox.union(Sf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)rc.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(rc)),rc.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}};Ht.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Xt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Hn.line={uniforms:Do.merge([Ht.common,Ht.fog,Ht.line]),vertexShader:`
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
		`};var Ms=class extends He{constructor(t){super({type:"LineMaterial",uniforms:Do.clone(Hn.line.uniforms),vertexShader:Hn.line.vertexShader,fragmentShader:Hn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}};var Kh=new Ne,Ef=new I,Tf=new I,En=new Ne,Tn=new Ne,Ni=new Ne,$h=new I,jh=new ye,wn=new vo,wf=new I,oc=new Bn,ac=new Pn,Ui=new Ne,Fi,Gs;function Af(n,t,e){return Ui.set(0,0,-t,1).applyMatrix4(n.projectionMatrix),Ui.multiplyScalar(1/Ui.w),Ui.x=Gs/e.width,Ui.y=Gs/e.height,Ui.applyMatrix4(n.projectionMatrixInverse),Ui.multiplyScalar(1/Ui.w),Math.abs(Math.max(Ui.x,Ui.y))}function px(n,t){let e=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,o=Math.min(i.instanceCount,s.count);for(let a=0,l=o;a<l;a++){wn.start.fromBufferAttribute(s,a),wn.end.fromBufferAttribute(r,a),wn.applyMatrix4(e);let c=new I,u=new I;Fi.distanceSqToSegment(wn.start,wn.end,u,c),u.distanceTo(c)<Gs*.5&&t.push({point:u,pointOnLine:c,distance:Fi.origin.distanceTo(u),object:n,face:null,faceIndex:a,uv:null,uv1:null})}}function mx(n,t,e){let i=t.projectionMatrix,r=n.material.resolution,o=n.matrixWorld,a=n.geometry,l=a.attributes.instanceStart,c=a.attributes.instanceEnd,u=Math.min(a.instanceCount,l.count),h=-t.near;Fi.at(1,Ni),Ni.w=1,Ni.applyMatrix4(t.matrixWorldInverse),Ni.applyMatrix4(i),Ni.multiplyScalar(1/Ni.w),Ni.x*=r.x/2,Ni.y*=r.y/2,Ni.z=0,$h.copy(Ni),jh.multiplyMatrices(t.matrixWorldInverse,o);for(let f=0,p=u;f<p;f++){if(En.fromBufferAttribute(l,f),Tn.fromBufferAttribute(c,f),En.w=1,Tn.w=1,En.applyMatrix4(jh),Tn.applyMatrix4(jh),En.z>h&&Tn.z>h)continue;if(En.z>h){let M=En.z-Tn.z,y=(En.z-h)/M;En.lerp(Tn,y)}else if(Tn.z>h){let M=Tn.z-En.z,y=(Tn.z-h)/M;Tn.lerp(En,y)}En.applyMatrix4(i),Tn.applyMatrix4(i),En.multiplyScalar(1/En.w),Tn.multiplyScalar(1/Tn.w),En.x*=r.x/2,En.y*=r.y/2,Tn.x*=r.x/2,Tn.y*=r.y/2,wn.start.copy(En),wn.start.z=0,wn.end.copy(Tn),wn.end.z=0;let v=wn.closestPointToPointParameter($h,!0);wn.at(v,wf);let g=Io.lerp(En.z,Tn.z,v),m=g>=-1&&g<=1,x=$h.distanceTo(wf)<Gs*.5;if(m&&x){wn.start.fromBufferAttribute(l,f),wn.end.fromBufferAttribute(c,f),wn.start.applyMatrix4(o),wn.end.applyMatrix4(o);let M=new I,y=new I;Fi.distanceSqToSegment(wn.start,wn.end,y,M),e.push({point:y,pointOnLine:M,distance:Fi.origin.distanceTo(y),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}var lc=class extends Ie{constructor(t=new Lr,e=new Ms({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,i=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let o=0,a=0,l=e.count;o<l;o++,a+=2)Ef.fromBufferAttribute(e,o),Tf.fromBufferAttribute(i,o),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+Ef.distanceTo(Tf);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let o=new _s(s,2,1);t.setAttribute("instanceDistanceStart",new mi(o,1,0)),t.setAttribute("instanceDistanceEnd",new mi(o,1,1))}return this}raycast(t,e){let i=this.material.worldUnits,s=t.camera;if(s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Fi=t.ray;let o=this.matrixWorld,a=this.geometry,l=this.material;Gs=l.linewidth+r,a.boundingSphere===null&&a.computeBoundingSphere(),ac.copy(a.boundingSphere).applyMatrix4(o);let c;if(i)c=Gs*.5;else{let h=Math.max(s.near,ac.distanceToPoint(Fi.origin));c=Af(s,h,l.resolution)}if(ac.radius+=c,Fi.intersectsSphere(ac)===!1)return;a.boundingBox===null&&a.computeBoundingBox(),oc.copy(a.boundingBox).applyMatrix4(o);let u;if(i)u=Gs*.5;else{let h=Math.max(s.near,oc.distanceToPoint(Fi.origin));u=Af(s,h,l.resolution)}oc.expandByScalar(u),Fi.intersectsBox(oc)!==!1&&(i?px(this,e):mx(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Kh),this.material.uniforms.resolution.value.set(Kh.z,Kh.w))}};var Nr=class extends Lr{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setPositions(i),this}setColors(t){let e=t.length-3,i=new Float32Array(2*e);for(let s=0;s<e;s+=3)i[2*s]=t[s],i[2*s+1]=t[s+1],i[2*s+2]=t[s+2],i[2*s+3]=t[s+3],i[2*s+4]=t[s+4],i[2*s+5]=t[s+5];return super.setColors(i),this}setFromPoints(t){let e=t.length-1,i=new Float32Array(6*e);for(let s=0;s<e;s++)i[6*s]=t[s].x,i[6*s+1]=t[s].y,i[6*s+2]=t[s].z||0,i[6*s+3]=t[s+1].x,i[6*s+4]=t[s+1].y,i[6*s+5]=t[s+1].z||0;return super.setPositions(i),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}};var cc=class extends lc{constructor(t=new Nr,e=new Ms({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}};var Vn=n=>{let t=n;return()=>(t=t*16807%2147483647)/2147483647},vn=()=>{let n=[],t=[],e=[],i=[],s=[],r=[];return{P:n,N:t,C:e,F:i,O:s,T:r,tri(o,a,l,c,u,h,f,p,d,v,g,m=[0,0],x=[0,0],M=[0,0]){n.push(...o,...a,...l),t.push(...c,...u,...h);for(let y=0;y<3;y++)e.push(...f),i.push(p);s.push(d,v,g),r.push(...m,...x,...M)},geo(){let o=new Le,a=(l,c,u)=>o.setAttribute(l,new he(c,u));return a("position",n,3),a("normal",t,3),a("teinte",e,3),a("feu",i,1),a("occ",s,1),a("tex",r,2),o}}},cn=(n,t,e)=>{let i=Math.hypot(n,t,e)||1;return[n/i,t/i,e/i]},gx=[.43,.3,.22],Qh=new I;function xn(n,t,e,i=gx){let s=t.map(([r,o,a,l],c)=>{let u=t[Math.min(t.length-1,c+1)],h=t[Math.max(0,c-1)],f=cn(u[0]-h[0],u[1]-h[1],u[2]-h[2]),p=Math.abs(f[1])>.9?cn(1,-f[0]/(f[1]||1),0):cn(-f[2],0,f[0]),d=[f[1]*p[2]-f[2]*p[1],f[2]*p[0]-f[0]*p[2],f[0]*p[1]-f[1]*p[0]];return Array.from({length:e+1},(v,g)=>{let m=g/e*Math.PI*2,x=Math.cos(m),M=Math.sin(m),y=[p[0]*x+d[0]*M,p[1]*x+d[1]*M,p[2]*x+d[2]*M];return[[r+y[0]*l,o+y[1]*l,a+y[2]*l],y]})});for(let r=0;r<s.length-1;r++)for(let o=0;o<e;o++){let[a,l,c,u]=[s[r][o],s[r][o+1],s[r+1][o],s[r+1][o+1]],h=r?1:.75;n.tri(a[0],c[0],l[0],a[1],c[1],l[1],i,0,h,1,h),n.tri(l[0],c[0],u[0],l[1],c[1],u[1],i,0,h,1,1)}}function kn(n,t,e,i,s,r,o,a,l=.72){let c=new Pi(s,r).attributes.position,u=[],h=a()*9;for(let f=0;f<c.count;f++){let p=c.getX(f)/s,d=c.getY(f)/s,v=c.getZ(f)/s,g=1+.1*Math.sin(p*5+h)*Math.cos(v*4.6+h*2)+.07*Math.sin(d*7+h),m=[t+p*s*g,e+d*s*g*.88,i+v*s*g],x=cn(m[0]-o[0],(m[1]-o[1])*1.25,m[2]-o[2]),M=cn(x[0]*l+p*(1-l),x[1]*l+d*(1-l),x[2]*l+v*(1-l));u.push([m,M,Math.max(0,Math.min(1,(Math.hypot(m[0]-o[0],m[1]-o[1],m[2]-o[2])-.42)/.5))*.55+.45*Math.max(0,Math.min(1,(m[1]-o[1]+.5)/.9)),[Math.atan2(v,p)*.9+h,d*1.15+h*.7]])}for(let f=0;f<u.length;f+=3){let[p,d,v]=[u[f],u[f+1],u[f+2]],g=[p[3],d[3].slice(),v[3].slice()];for(let m of g.slice(1))m[0]-g[0][0]>2.8&&(m[0]-=5.65),g[0][0]-m[0]>2.8&&(m[0]+=5.65);n.tri(p[0],d[0],v[0],p[1],d[1],v[1],[1,1,1],1,p[2],d[2],v[2],...g)}}var _x={rond0(){let n=vn(),t=Vn(77),e=[0,1.42,0];xn(n,[[0,-.12,0,.19],[.01,.08,0,.125],[.04,.45,.02,.092],[.02,.85,.05,.078],[0,1.25,.02,.055]],7);for(let[s,r,o,a]of[[.4,.42,.62,.05],[2.5,.4,.74,.048],[4.4,.44,.68,.05]])xn(n,[[.03,o,.03,a],[Math.cos(s)*r*.55,o+.24,Math.sin(s)*r*.55,a*.75],[Math.cos(s)*r,o+.55,Math.sin(s)*r,a*.4]],5);let i=21;for(let s=0;s<i;s++){let r=1-(s+.5)/i*1.72,o=Math.sqrt(Math.max(0,1-r*r)),a=s*2.39996+.4,l=.3+t()*.1;kn(n,Math.cos(a)*o*.62,e[1]+r*.46,Math.sin(a)*o*.62,l,1,e,t)}return kn(n,0,e[1],0,.52,1,e,t),n.geo()},rond1(){let n=vn(),t=Vn(31),e=[0,1.42,0];xn(n,[[0,-.1,0,.15],[.03,.5,.02,.09],[0,1.1,.02,.06]],5);for(let[i,s,r,o]of[[0,1.52,0,.66],[.48,1.28,.2,.42],[-.42,1.3,.3,.42],[-.18,1.26,-.5,.42],[.34,1.62,-.34,.36],[-.3,1.68,-.04,.36]])kn(n,i,s,r,o,1,e,t);return n.geo()},rond2(){let n=vn(),t=Vn(9),e=[0,1.4,0];return xn(n,[[0,-.1,0,.13],[0,1.1,0,.08]],3),kn(n,0,1.46,0,.84,0,e,t,.95),kn(n,.46,1.2,.24,.46,0,e,t,.95),n.geo()},palme0(){let n=vn(),t=[];for(let i=0;i<=6;i++){let s=i/6;t.push([.22*s*s,s*1.78-.06,.05*Math.sin(s*3),.085-.04*s+(i?0:.03)])}xn(n,t,6,[.55,.42,.3]);let e=t.at(-1);for(let i=0;i<10;i++){let s=i*2.399+.3,r=i%3===0?.42:i%3===1?.22:.02,o=Math.cos(s),a=Math.sin(s),l=c=>[e[0]+o*c*.98,e[1]+r*Math.sin(c*2.6)*.62-c*c*(.62-r*.5),e[2]+a*c*.98];for(let c=0;c<26;c++){let u=.08+c*.0355,h=l(u),f=l(u+.03),p=.31*Math.sin(Math.min(1,u*1.15+.12)*2.75)+.05;for(let d of[-1,1]){let v=[h[0]+o*.13-a*p*d,h[1]-p*(.34+c*7%5*.05),h[2]+a*.13+o*p*d],g=cn(-a*d*.45,1,o*d*.45),m=.45+u*.55;n.tri(h,f,v,g,g,g,c%2?[.93,.95,.9]:[1,1,1],1,m*.8,m,m+.1)}}}for(let[i,s]of[[.07,.03],[-.05,.07],[.01,-.08]])kn(n,e[0]+i,e[1]-.07,e[2]+s,.055,0,[e[0],e[1],e[2]],Vn(3),.2);return n.geo()},palme1(){let n=vn();xn(n,[[0,-.05,0,.09],[.1,.9,.02,.06],[.22,1.72,0,.045]],4,[.55,.42,.3]);for(let t=0;t<9;t++){let e=t*.698+t%2*.2,i=Math.cos(e),s=Math.sin(e),r=1.72-t%2*.05,o=[.22,r,0],a=.17,l=[.22+i*.48-s*a,r+.13,s*.48+i*a],c=[.22+i*.48+s*a,r+.13,s*.48-i*a],u=[.22+i,r-.3,s],h=cn(i*.2,1,s*.2),f=t%2?[.9,.92,.88]:[1,1,1];n.tri(o,l,c,h,h,h,f,1,.6,.9,.9),n.tri(l,u,c,h,h,h,f,1,.9,1,.9)}return n.geo()},sapin0(){let n=vn(),t=Vn(19);xn(n,[[0,-.1,0,.1],[0,.9,0,.07],[0,2.5,0,.02]],6);let e=8;for(let i=0;i<e;i++){let s=i/(e-1),r=.42+s*2.15,o=1.02*(1-s*.86)*(.94+t()*.12),a=.62-s*.22,l=15-Math.round(s*5),c=t()*6;for(let u=0;u<l;u++){let h=c+u/l*6.2832,f=c+(u+1)/l*6.2832,p=(h+f)/2,d=o*(.86+t()*.2),v=[0,r+a,0],g=[Math.cos(h)*o*.66,r+.08,Math.sin(h)*o*.66],m=[Math.cos(f)*o*.66,r+.08,Math.sin(f)*o*.66],x=[Math.cos(p)*d,r-.1-t()*.05,Math.sin(p)*d],M=cn(Math.cos(h),.62,Math.sin(h)),y=cn(Math.cos(f),.62,Math.sin(f)),S=cn(Math.cos(p),.5,Math.sin(p));n.tri(v,m,g,cn(M[0],1.4,M[2]),y,M,[1,1,1],1,.62,.82,.82,[p,.1],[p+.4,.7],[p-.4,.7]),n.tri(g,m,x,M,y,S,[1.04,1.04,1.02],1,.82,.82,1,[p-.4,.7],[p+.4,.7],[p,1.1])}}return n.geo()},sapin1(){let n=vn();xn(n,[[0,-.1,0,.11],[0,.8,0,.08]],4);for(let t=0;t<4;t++){let e=t/3,i=.4+e*1.75,s=1*(1-e*.72),r=1-e*.15,o=7;for(let a=0;a<o;a++){let l=t*.4+a/o*6.2832,c=t*.4+(a+1)/o*6.2832,u=[Math.cos(l)*s,i-.05,Math.sin(l)*s],h=[Math.cos(c)*s,i-.05,Math.sin(c)*s],f=cn(Math.cos(l),.6,Math.sin(l)),p=cn(Math.cos(c),.6,Math.sin(c));n.tri([0,i+r,0],h,u,cn(f[0],1.2,f[2]),p,f,[1,1,1],1,.6,1,1)}}return n.geo()},para0(){let n=vn(),t=Vn(23),e=[0,1.75,0],i=[.55,.42,.33];xn(n,[[0,-.12,0,.17],[.05,.3,.02,.1],[.1,.9,.02,.085],[.04,1.4,0,.07]],7,i);let s=[[.62,.3,2.02],[-.55,.42,1.92],[-.1,-.62,2],[.12,.05,2.24]];for(let[o,a,l]of s)xn(n,[[.06,1.1,0,.06],[o*.55,(1.1+l)/2+.1,a*.55,.045],[o,l-.1,a,.025]],5,i);for(let[o,a,l]of s)for(let c=0;c<5;c++){let u=c*1.257+t(),h=c?.3:0;kn(n,o+Math.cos(u)*h,l+t()*.05,a+Math.sin(u)*h,c?.27+t()*.08:.36,1,[o,l-.25,a],t,.6)}let r=n.P;for(let o=0;o<r.length;o+=3)if(n.F[o/3]){let a=9,l=0;s.forEach((c,u)=>{let h=Math.hypot(r[o]-c[0],r[o+2]-c[1]);h<a&&(a=h,l=u)}),r[o+1]=s[l][2]+(r[o+1]-s[l][2])*.62}return n.geo()},para1(){let n=vn(),t=Vn(3),e=[0,1.7,0];xn(n,[[0,-.1,0,.15],[.05,1,0,.09],[0,1.9,0,.04]],4,[.55,.42,.33]);for(let[s,r,o,a]of[[.58,.28,2,.5],[-.52,.4,1.92,.5],[-.1,-.58,2,.5],[.1,.05,2.2,.46]]){let l=n.P.length;kn(n,s,0,r,a,0,[s,-.2,r],t,.7);for(let c=l;c<n.P.length;c+=3)n.P[c+1]=o+n.P[c+1]*.5}return n.geo()},saule0(){let n=vn(),t=Vn(43),e=[0,1.3,0];xn(n,[[0,-.1,0,.24],[.04,.3,0,.15],[.02,.9,.03,.11],[0,1.3,0,.06]],7,[.45,.36,.28]);for(let i=0;i<11;i++){let s=i*2.4,r=Math.sqrt(i/11)*.62;kn(n,Math.cos(s)*r,1.55-r*.42,Math.sin(s)*r,.42-r*.12,1,e,t)}for(let i=0;i<190;i++){let s=i*2.39996,r=.5+i%9*.062,o=Math.cos(s)*r,a=Math.sin(s)*r,l=.55+t()*.62,c=.02+t()*.016,u=1.5-r*.42+t()*.08,h=cn(Math.cos(s),.35,Math.sin(s)),f=-Math.sin(s)*c,p=Math.cos(s)*c,d=.72+t()*.28,v=null;for(let g=0;g<=4;g++){let m=g/4,x=1+.16*Math.sin(m*1.9),M=g===4?.15:1-.25*m,y=u-l*m,S=[o*x-f*M,y,a*x-p*M],b=[o*x+f*M,y,a*x+p*M];v&&(n.tri(v[0],b,v[1],h,h,h,[1,1,1],1,d*(.75+.3*m),d,d,[s,m*l],[s+.1,m*l+.15],[s+.1,m*l]),n.tri(v[0],S,b,h,h,h,[1,1,1],1,d*(.75+.3*m),d,d,[s,m*l],[s,m*l+.15],[s+.1,m*l+.15])),v=[S,b]}}return n.geo()},saule1(){let n=vn(),t=Vn(4),e=[0,1.2,0];xn(n,[[0,-.1,0,.2],[0,1.1,0,.1]],4,[.45,.36,.28]),kn(n,0,1.5,0,.62,1,e,t);for(let i=0;i<6;i++){let s=i*1.047;kn(n,Math.cos(s)*.58,1.08,Math.sin(s)*.58,.42,0,e,t)}return n.geo()},banian0(){let n=vn(),t=Vn(61),e=[0,1.05,0],i=[.5,.43,.37];for(let s=0;s<7;s++){let r=s*.9,o=s?.2+s%3*.09:0;xn(n,[[Math.cos(r)*o*1.35,-.1,Math.sin(r)*o*1.35,s?.055:.17],[Math.cos(r)*o,.45,Math.sin(r)*o,s?.04:.13],[Math.cos(r)*o*1.8,1,Math.sin(r)*o*1.8,.04]],6,i)}for(let s=0;s<19;s++){let r=s*2.39996,o=Math.sqrt(s/19)*.78;kn(n,Math.cos(r)*o,1.32-o*o*.42+t()*.05,Math.sin(r)*o,.3+t()*.08,1,e,t)}return n.geo()},banian1(){let n=vn(),t=Vn(6),e=[0,1,0];xn(n,[[0,-.1,0,.2],[0,1,0,.14]],5,[.5,.43,.37]),kn(n,0,1.3,0,.55,1,e,t);for(let i=0;i<6;i++){let s=i*1.047+.3;kn(n,Math.cos(s)*.58,1.08,Math.sin(s)*.58,.42,0,e,t)}return n.geo()},banane0(){let n=vn(),t=Vn(71);xn(n,[[0,-.1,0,.13],[.03,.6,0,.1],[.05,1.15,0,.06]],7,[.55,.6,.32]);for(let e=0;e<11;e++){let i=e*2.4+.2,s=e<5?.75:.35,r=Math.cos(i),o=Math.sin(i),a=l=>[.05+r*l,1.1+s*Math.sin(l*2.3)*.8-l*l*.55,o*l];for(let l=0;l<6;l++){let c=.06+l*.155,u=a(c),h=a(c+.155),f=.2*Math.sin(Math.min(1,c*1.05+.1)*2.9)+.02,p=.2*Math.sin(Math.min(1,(c+.155)*1.05+.1)*2.9)+.02;for(let d of[-1,1]){let v=[u[0]-o*f*d,u[1]-f*.35,u[2]+r*f*d],g=[h[0]-o*p*d,h[1]-p*.35,h[2]+r*p*d],m=cn(-o*d*.5,1,r*d*.5),x=.55+c*.4;n.tri(u,h,v,m,m,m,[1,1,1],1,x,x,x),n.tri(h,g,v,m,m,m,[.95,.97,.93],1,x,x,x)}}}return n.geo()},banane1(){let n=vn();xn(n,[[0,-.05,0,.12],[.05,1.1,0,.06]],4,[.55,.6,.32]);for(let t=0;t<8;t++){let e=t*.785,i=Math.cos(e),s=Math.sin(e),r=cn(i*.3,1,s*.3),o=[i*.5,1.45-t%2*.2,s*.5];n.tri([.05,1.1,0],[o[0]-s*.2,o[1],o[2]+i*.2],[o[0]+s*.2,o[1],o[2]-i*.2],r,r,r,[1,1,1],1,.6,.9,.9),n.tri([o[0]-s*.2,o[1],o[2]+i*.2],[i,1.05,s],[o[0]+s*.2,o[1],o[2]-i*.2],r,r,r,[1,1,1],1,.9,1,.9)}return n.geo()},buis(){let n=vn(),t=Vn(5),e=[0,.15,0];for(let[i,s,r,o]of[[0,.42,0,.55],[.5,.3,.15,.42],[-.45,.28,.3,.42],[-.1,.26,-.5,.4],[.3,.24,.55,.34]])kn(n,i,s,r,o,1,e,t);return n.geo()}};function Rf({U:n,COM:t,sur:e,enM:i,tel:s,logiciel:r,M:o,mers:a}){let l=!s&&!r,c=`uniform vec3 uCible;uniform float uVoir;float voile(float fort){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=vP-cameraPosition;float D=length(a);if(D>300.)return 1.;float t=dot(p,a)/(D*D);vec3 q=p-a*t;return 1.-(1.-smoothstep(.97,1.06,t))*(1.-smoothstep(D*.38,D*.62,length(q)))*(1.-smoothstep(200.,300.,D))*fort;}
float pose(float a){${l?"if(a<.12)discard;return a;":"if(a<.62)discard;return 1.;"}}`,u="normalize(vec3(uSol.x,max(uSol.y,.42),uSol.z))",h=(v,g)=>new He({uniforms:n,defines:g&&!r?{FIN:1}:{},side:v?Ze:ai,alphaToCoverage:l,vertexShader:t+`attribute vec3 teinte;attribute float feu,occ;attribute vec2 tex;varying vec3 vN,vC;varying vec4 vI;varying vec2 vT;varying float vH;uniform vec3 uCible;uniform float uVoir;
// pendant une sc\xE8ne, un arbre entre la cam\xE9ra et l'action s'efface en entier, sans pointill\xE9s
float efface(vec3 o,float r){if(uVoir<1.5)return 1.;vec3 a=uCible-cameraPosition,p=o-cameraPosition;float D=length(a),t=dot(p,a)/(D*D);if(t<-.1||t>.86)return 1.;return max(smoothstep(.74,.86,t),smoothstep(r*.8+D*(.10+.26*t),r*1.3+D*(.14+.32*t),length(p-a*t)));}
void main(){float ef=efface((instanceMatrix*vec4(0.,1.,0.,1.)).xyz,length(instanceMatrix[0].xyz));vec4 p=instanceMatrix*vec4(position*ef,1.);if(ef<.02){gl_Position=vec4(2.,2.,2.,1.);return;}vN=normalize(mat3(instanceMatrix)*normal);vec3 o=instanceMatrix[3].xyz;
#ifdef FIN
p.xz+=vec2(sin(uT*1.15+o.x*.13+position.y*1.7),cos(uT*.93+o.z*.11+position.x*2.))*feu*.012*length(instanceMatrix[0].xyz)*smoothstep(.6,1.6,position.y);
#endif
vC=teinte;vI=vec4(instanceColor,feu);vT=tex;vH=occ;vP=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:t+c+`uniform vec3 uTe;uniform sampler2D tF;varying vec3 vN,vC;varying vec4 vI;varying vec2 vT;varying float vH;
void main(){float op=1.;vec3 e=cameraPosition-vP;float d=length(e);vec3 v=e/d,n=normalize(vN);${v?"if(dot(n,v)<0.)n=-n*vec3(1.,-1.,1.);":""}float l=.5;
#ifdef FIN
l=texture2D(tF,vT*.55).r;${v?"":"if(vI.a>.5&&dot(n,v)<.34&&l<.40)discard;"}
#endif
vec3 s=${u};float w=clamp((dot(n,s)+.38)/1.38,0.,1.);w*=w*(3.-2.*w)*.35+.65;float cr=mix(.50,1.,vH);
vec3 c;if(vI.a>.5){vec3 b=vC*vI.rgb;float ne=smoothstep(.60,.76,min(vI.r,min(vI.g,vI.b)));vec3 ba=b*vec3(.70,.82,.80),ha=b*vec3(1.16,1.12,.94);float h=clamp(n.y*.42+.52,0.,1.)*.6+vH*.4;c=mix(ba,ha,h);
c=mix(c,mix(mix(vec3(.62,.71,.83),vI.rgb*vec3(.80,.87,.95),.4),vec3(1.02,1.03,1.05),smoothstep(-.12,.34,n.y+(l-.5)*.55)),ne);
c*=(.56+.20*n.y+.62*w)*cr*(1.+(l-.5)*mix(.62,.20,ne));c+=b*vec3(1.,.95,.5)*pow(max(dot(-v,s),0.),4.)*.28*vH*(1.-ne);}
else c=vC*(.55+.22*n.y+.55*w)*cr*(.88+.24*l);
gl_FragColor=vec4(loin(c*uTe,d),op);}`});function f(v){let g=new Qe,m=Array.from({length:8},()=>[]);for(let R of v)m[R[4]||0].push(R);let x=[],M=new qe,y=new I(0,1,0),S=new I,b=new ye,_=new pe;[[["rond0","rond1","rond2"],[230,820]],[["palme0","palme1"],[430]],[["buis"],[]],[["sapin0","sapin1"],[330]],[["para0","para1"],[360]],[["saule0","saule1"],[330]],[["banian0","banian1"],[330]],[["banane0","banane1"],[260]]].forEach(([R,D],O)=>{let U=m[O];if(!U.length)return;let z=R,q=D;r?(z=R.length>2?R.slice(1):[R.at(-1)],q=R.length>2?[130]:[]):s&&(z=R.slice(R.length>2?1:0),q=R.length>2?[260]:D.map(Z=>Z*.5));let Y=U.map(([Z,J,K,ut],Tt)=>{let[Kt,it]=i(Z,J),ft=e(Kt,it),gt=Tt*7919%97/97,Lt=Tt*104729%89/89;M.setFromAxisAngle(y,Tt*2.399),b.compose(Qh.set(Kt,ft-.35,it),M,S.set(K*.97,K*(O===2?.85:.9+gt*.26),K*.97)),_.set("#"+ut);let mt=.93+Lt*.15;return Math.min(_.r,_.g,_.b)<.6&&(_.r*=mt*(.97+gt*.07),_.g*=mt,_.b*=mt*.96),{n:Tt,x:Kt,y:ft+K,z:it,m:b.elements.slice(),c:[Math.min(1,_.r),Math.min(1,_.g),Math.min(1,_.b)]}}),G=z.map((Z,J)=>{let K=new Ri(_x[Z](),h(O===1||O===3||O===5||O===7,J<z.length-1||z.length===1),U.length);return K.instanceColor=new Ai(new Float32Array(U.length*3),3),K.count=0,K.frustumCulled=!1,g.add(K),K});x.push({I:Y,E:G,B:q})});let E=new I(1e9,0,0),C=1;return{g,sobre(){C=.4,E.set(1e9,0,0)},maj(R){if(E.distanceToSquared(R)<300)return;let D=E.x>1e8;E.copy(R);for(let{I:O,E:U,B:z}of x){if(!D&&U.length===1&&!r)continue;let q=U.map(()=>0);for(let Y of O){let G=Math.hypot(Y.x-R.x,Y.y-R.y,Y.z-R.z);if(r&&(G>1500?Y.n%4:G>450&&Y.n&1))continue;let Z=0;for(;Z<z.length&&G>z[Z]*C;)Z++;let J=U[Z],K=q[Z]++;J.instanceMatrix.array.set(Y.m,K*16),J.instanceColor.array.set(Y.c,K*3)}U.forEach((Y,G)=>{Y.count=q[G],Y.instanceMatrix.needsUpdate=Y.instanceColor.needsUpdate=!0})}}}}function p(v){let g=[],m=[],x=[],M=[],y=[],S=[],b=0,_=new pe,E=[[.93,.88,.8],[.8,.58,.47],[.76,.78,.82],[.95,.94,.92],[.67,.52,.39],[.86,.78,.62]],C=(q,Y,G,Z,J)=>{g.push(q[0],q[1],q[2]),m.push(...Y),x.push(...G),M.push(...Z),y.push(J),S.push(b)},R=(q,Y,G,Z,J,K,ut,Tt)=>{for(let[Kt,it]of[[q,ut[0]],[Y,ut[1]],[G,ut[2]],[q,ut[0]],[G,ut[2]],[Z,ut[3]]])C(Kt,J,K,it,Tt)},D=[0,0,0];v.forEach(([q,Y,G,...Z],J)=>{let K=G%10-1;b=Math.floor(G/10)-1;let ut=[];for(let St=0;St<Z.length;St+=2)ut.push(new Xt(...i(Z[St],Z[St+1])));ut.length>2&&$i.area(ut)<0&&ut.reverse();let Tt=1e9,Kt=-1e9;for(let St of ut){let Mt=e(St.x,St.y);Tt=Math.min(Tt,Mt),Kt=Math.max(Kt,Mt)}let it=Math.min(Kt,Tt+6),ft=it+q,gt=ut.length,Lt=Math.abs($i.area(ut));_.set("#"+Y);let mt=Math.max(_.r,_.g,_.b)-Math.min(_.r,_.g,_.b)<.14,Yt=[[[.72,.42,.34],[.62,.38,.32],[.8,.58,.47]],[[.93,.9,.84],[.62,.76,.82],[.9,.8,.6],[.7,.8,.66],[.86,.62,.52]],[[.62,.22,.18],[.7,.28,.2],[.52,.36,.26]],[[.88,.72,.54],[.82,.64,.48],[.76,.7,.62]],[[.62,.67,.72],[.72,.7,.64],[.5,.58,.64]],[[.9,.91,.92],[.4,.44,.5],[.78,.8,.84]]][b][J*7%(b===1?5:3)],de=Yt.map((St,Mt)=>St*.82+(mt?St:[_.r,_.g,_.b][Mt])*.18),N=ut.map((St,Mt)=>{let pt=ut[(Mt+1)%gt],Et=St.distanceTo(pt)||1;return[(pt.y-St.y)/Et,-(pt.x-St.x)/Et,Et]}),X=St=>ut.map((Mt,pt)=>{let Et=N[(pt+gt-1)%gt],Wt=N[pt],Jt=St/Math.max(.35,1+Et[0]*Wt[0]+Et[1]*Wt[1]);return[Mt.x-(Et[0]+Wt[0])*Jt,Mt.y-(Et[1]+Wt[1])*Jt]}),$=K>=0&&gt===4,j=$?ft-Math.min(1.6,q*.25):ft+.75,ht=$?0:1;if(ut.forEach((St,Mt)=>{let pt=ut[(Mt+1)%gt],[Et,Wt,Jt]=N[Mt];Jt<.3||R([St.x,Tt-2,St.y],[St.x,j,St.y],[pt.x,j,pt.y],[pt.x,Tt-2,pt.y],[Et,0,Wt],de,[[0,Tt-2-it,Jt],[0,j-it,Jt],[Jt,j-it,Jt],[Jt,Tt-2-it,Jt]],0)}),ht){let St=X(.42),Mt=de.map(Et=>Math.min(1,Et*1.08));ut.forEach((Et,Wt)=>{let Jt=ut[(Wt+1)%gt],me=St[Wt],Ee=St[(Wt+1)%gt],[B,ke]=N[Wt];R([Et.x,j,Et.y],[me[0],j,me[1]],[Ee[0],j,Ee[1]],[Jt.x,j,Jt.y],[0,1,0],Mt,[D,D,D,D],2),R([me[0],j,me[1]],[me[0],ft,me[1]],[Ee[0],ft,Ee[1]],[Ee[0],j,Ee[1]],[-B,0,-ke],de,[D,D,D,D],2)});let pt=St.map(Et=>new Xt(Et[0],Et[1]));for(let Et of $i.triangulateShape(pt,[]))for(let Wt of[Et[0],Et[2],Et[1]])C([pt[Wt].x,ft,pt[Wt].y],[0,1,0],[_.r,_.g,_.b],D,1)}else{let St=K===1?1:0,Mt=[0,1,2,3].map(Pt=>ut[(Pt+St)%4]),[pt,Et,Wt,Jt]=Mt;pt.distanceTo(Et)<Et.distanceTo(Wt)*.55&&([pt,Et,Wt,Jt]=[Et,Wt,Jt,pt]);let me=[Et.x-pt.x,Et.y-pt.y],Ee=Math.hypot(...me)||1,B=[Jt.x-pt.x,Jt.y-pt.y],ke=Math.hypot(...B)||1,we=[me[0]/Ee*.55,me[1]/Ee*.55],Te=[B[0]/ke*.55,B[1]/ke*.55],Rt=Math.min(5.5,ke*.34),Ae=j+Rt,ee=j-.55*Rt/(ke/2),ae=[pt.x+B[0]/2-we[0],Ae,pt.y+B[1]/2-we[1]],P=[Et.x+B[0]/2+we[0],Ae,Et.y+B[1]/2+we[1]],T=[[pt.x-we[0]-Te[0],ee,pt.y-we[1]-Te[1]],[Et.x+we[0]-Te[0],ee,Et.y+we[1]-Te[1]],[Wt.x+we[0]+Te[0],ee,Wt.y+we[1]+Te[1]],[Jt.x-we[0]+Te[0],ee,Jt.y-we[1]+Te[1]]],tt=cn(-B[0]/ke*Rt,ke/2,-B[1]/ke*Rt),yt=cn(B[0]/ke*Rt,ke/2,B[1]/ke*Rt),ct=[_.r,_.g,_.b],Ct=[D,D,D,D];R(T[0],ae,P,T[1],tt,ct,Ct,1),R(T[2],P,ae,T[3],yt,ct,Ct,1);for(let[Pt,at,lt,It]of[[pt,Jt,[pt.x+B[0]/2,Ae,pt.y+B[1]/2],-1],[Wt,Et,[Et.x+B[0]/2,Ae,Et.y+B[1]/2],1]]){let Vt=[me[0]/Ee*It,0,me[1]/Ee*It];for(let F of[[Pt.x,j,Pt.y],lt,[at.x,j,at.y]])C(F,Vt,de,D,2)}}});let O=new Le,U=(q,Y,G)=>O.setAttribute(q,new he(Y,G));U("position",g,3),U("normal",m,3),U("teinte",x,3),U("mur",M,3),U("sorte",y,1),U("sty",S,1);let z=new Ie(O,new He({uniforms:n,defines:r?{}:{FIN:1},side:Ze,alphaToCoverage:l,vertexShader:t+"attribute vec3 teinte,mur;attribute float sorte,sty;varying vec3 vC,vW,vN;varying float vS,vY;void main(){vP=position;vY=sty;vC=teinte;vW=mur;vN=normal;vS=sorte;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:t+c+`uniform sampler2D tC;uniform vec3 uTe;uniform float uL,uNuit;varying vec3 vC,vW,vN;varying float vS,vY;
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
gl_FragColor=vec4(loin(c,d),op);}`}));return z.frustumCulled=!1,z}function d(v){if(s||r)return null;let g=vn(),m=Vn(12);for(let G=0;G<9;G++){let Z=m()*6.28,J=m()*.42,K=Math.cos(Z)*J,ut=Math.sin(Z)*J,Tt=.55+m()*.55,Kt=Math.cos(Z)*(.12+m()*.25),it=Math.sin(Z)*(.12+m()*.25),ft=.055,gt=-Math.sin(Z)*ft,Lt=Math.cos(Z)*ft,mt=[K+Kt*.35,Tt*.6,ut+it*.35],Yt=[K+Kt,Tt,ut+it],de=cn(Kt,1.6,it),N=.45;g.tri([K-gt,-.1,ut-Lt],[K+gt,-.1,ut+Lt],[mt[0]+gt*.7,mt[1],mt[2]+Lt*.7],de,de,de,[1,1,1],1,N,N,.85),g.tri([K-gt,-.1,ut-Lt],[mt[0]+gt*.7,mt[1],mt[2]+Lt*.7],[mt[0]-gt*.7,mt[1],mt[2]-Lt*.7],de,de,de,[1,1,1],1,N,.85,.85),g.tri([mt[0]-gt*.7,mt[1],mt[2]-Lt*.7],[mt[0]+gt*.7,mt[1],mt[2]+Lt*.7],Yt,de,de,de,[1.1,1.1,1],1,.85,.85,1)}let x=vn(),M=Vn(4);for(let G=0;G<5;G++){let Z=G*1.257,J=Math.cos(Z),K=Math.sin(Z),ut=Math.cos(Z+.5),Tt=Math.sin(Z+.5),Kt=Math.cos(Z-.5),it=Math.sin(Z-.5);x.tri([0,.78,0],[ut*.1,.83,Tt*.1],[J*.19,.82,K*.19],[0,1,0],[0,1,0],[0,1,0],[1,1,1],1,.9,1,1),x.tri([0,.78,0],[J*.19,.82,K*.19],[Kt*.1,.83,it*.1],[0,1,0],[0,1,0],[0,1,0],[1,1,1],1,.9,1,1)}xn(x,[[0,-.1,0,.014],[.02,.4,0,.012],[0,.78,0,.01]],3,[.35,.58,.25]);let y=5200,S=new Qe,b=(G,Z)=>{let J=new Ri(G,h(!0,!0),Z);return J.instanceColor=new Ai(new Float32Array(Z*3),3),J.count=0,J.frustumCulled=!1,S.add(J),J},_=b(g.geo(),y),E=b(x.geo(),700),C=new I(1e9,0,0),R=new qe,D=new I(0,1,0),O=new I,U=new ye,z=2.5,q=[[1,.98,.96],[1,.82,.3],[.98,.55,.68],[.72,.62,.98],[1,.45,.38]],Y=(G,Z)=>{let J=Math.sin(G*127.1+Z*311.7)*43758.5453;return J-Math.floor(J)};return{g:S,maj(G,Z){let J=G.y-e(G.x,G.z),K=J>170?0:1;if(S.visible=!!K,!K){C.x=1e9;return}let ut=Z.x-G.x,Tt=Z.z-G.z,Kt=Math.hypot(ut,Tt)||1,it=Math.min(Kt,70+J*.5),ft=G.x+ut/Kt*it,gt=G.z+Tt/Kt*it;if((C.x-ft)**2+(C.z-gt)**2<90)return;C.set(ft,0,gt);let Lt=0,mt=0,Yt=92,de=Math.floor((ft-Yt)/z),N=Math.ceil((ft+Yt)/z),X=Math.floor((gt-Yt)/z),$=Math.ceil((gt+Yt)/z);for(let j=X;j<=$&&Lt<y;j++)for(let ht=de;ht<=N&&Lt<y;ht++){let St=Y(ht,j),Mt=Y(j+9.3,ht-4.1),pt=(ht+St)*z,Et=(j+Mt)*z,Wt=(pt-ft)**2+(Et-gt)**2;if(Wt>Yt*Yt)continue;let Jt=v(pt,Et);if(!Jt)continue;let me=e(pt,Et),Ee=(.75+Mt*.75)*(1-.55*Wt/(Yt*Yt));if(R.setFromAxisAngle(D,St*6.28),St>.955&&mt<700)U.compose(Qh.set(pt,me,Et),R,O.setScalar(.9+Mt*.7)),E.setMatrixAt(mt,U),E.instanceColor.array.set(q[Math.floor(Mt*4.99)],mt++*3);else{U.compose(Qh.set(pt,me,Et),R,O.set(Ee*1.15,Ee,Ee*1.15)),_.setMatrixAt(Lt,U);let B=.92+Mt*.22;_.instanceColor.array.set([Math.min(.95,Jt[0]*B),Math.min(.95,Jt[1]*B),Jt[2]*B],Lt++*3)}}_.count=Lt,E.count=mt;for(let j of[_,E])j.instanceMatrix.needsUpdate=j.instanceColor.needsUpdate=!0}}}return{arbres:f,batiments:p,herbes:d,gene:c,doux:l}}var Ge=n=>{let t=n;return()=>(t=t*16807%2147483647)/2147483647},Mn=(n,t,e)=>{let i=Math.hypot(n,t,e)||1;return[n/i,t/i,e/i]};var Nt=0,xt=1,An=2,Fr=3,xx=4,Oo=5,tu=6,Oi=[.13,.13,.15],Je=[.62,.65,.7],es=[.56,.4,.26],li=[.68,.52,.35],Ur=[.93,.92,.9],eu=class{constructor(){this.P=[],this.N=[],this.C=[],this.S=[],this.O=[],this.T=[],this.m=new ye,this.pile=[]}va(t=0,e=0,i=0,s=0,r=0,o=0){return this.pile.push(this.m.clone()),this.m.multiply(new ye().compose(new I(t,e,i),new qe().setFromEuler(new si(o,s,r,"YXZ")),new I(1,1,1))),this}fin(){return this.m=this.pile.pop(),this}tri(t,e,i,s,r,o,a,l,c=[1,1,1],u=[[0,0],[0,0],[0,0]]){let h=new I;for(let f of[t,e,i])h.set(...f).applyMatrix4(this.m),this.P.push(h.x,h.y,h.z);for(let f of[s,r,o])h.set(...f).transformDirection(this.m),this.N.push(h.x,h.y,h.z);for(let f=0;f<3;f++)this.C.push(...a),this.S.push(l),this.O.push(c[f]),this.T.push(...u[f]);return this}quad(t,e,i,s,r,o,a=Nt,l=1,c){let u=Array.isArray(l)?l:[l,l,l,l],h=c||[[0,0],[1,0],[1,1],[0,1]];return this.tri(t,e,i,r,r,r,o,a,[u[0],u[1],u[2]],[h[0],h[1],h[2]]),this.tri(t,i,s,r,r,r,o,a,[u[0],u[2],u[3]],[h[0],h[2],h[3]])}boite(t,e,i,s,r,o,a=[1,1,1],l=Nt,c=Math.min(s,r,o)*.12){let u=s/2,h=o/2,f=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,1,0]],p=(g,m,x)=>[t+g,e+m,i+x],d=c,v=a.map(g=>Math.min(1,g*1.12));if(this.quad(p(u,d,h-d),p(u,d,-h+d),p(u,r-d,-h+d),p(u,r-d,h-d),f[0],a,l,[.72,.72,1,1]).quad(p(-u,d,-h+d),p(-u,d,h-d),p(-u,r-d,h-d),p(-u,r-d,-h+d),f[1],a,l,[.72,.72,1,1]).quad(p(-u+d,d,h),p(u-d,d,h),p(u-d,r-d,h),p(-u+d,r-d,h),f[2],a,l,[.72,.72,1,1]).quad(p(u-d,d,-h),p(-u+d,d,-h),p(-u+d,r-d,-h),p(u-d,r-d,-h),f[3],a,l,[.72,.72,1,1]).quad(p(-u+d,r,h-d),p(u-d,r,h-d),p(u-d,r,-h+d),p(-u+d,r,-h+d),f[4],a,l),d>.004){let g=Math.SQRT1_2;this.quad(p(u,r-d,h-d),p(u,r-d,-h+d),p(u-d,r,-h+d),p(u-d,r,h-d),[g,g,0],v,l).quad(p(-u,r-d,-h+d),p(-u,r-d,h-d),p(-u+d,r,h-d),p(-u+d,r,-h+d),[-g,g,0],v,l).quad(p(-u+d,r-d,h),p(u-d,r-d,h),p(u-d,r,h-d),p(-u+d,r,h-d),[0,g,g],v,l).quad(p(u-d,r-d,-h),p(-u+d,r-d,-h),p(-u+d,r,-h+d),p(u-d,r,-h+d),[0,g,-g],v,l);for(let[m,x]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let M=p(m*u,d,x*(h-d)),y=p(m*(u-d),d,x*h),S=p(m*(u-d),r-d,x*h),b=p(m*u,r-d,x*(h-d)),_=[m*g,0,x*g];m*x>0?this.quad(y,M,b,S,_,v,l,[.72,.72,1,1]):this.quad(M,y,S,b,_,v,l,[.72,.72,1,1]);let E=Mn(m,1,x),C=p(m*(u-d),r,x*(h-d));m*x>0?this.tri(S,b,C,E,E,E,v,l):this.tri(b,S,C,E,E,E,v,l)}}return this}tube(t,e,i,s,r,o=10,a=[1,1,1],l=Nt,c=s,u=1){for(let h=0;h<o;h++){let f=h/o*6.28318,p=(h+1)/o*6.28318,d=(m,x,M)=>[t+Math.cos(m)*x,e+M,i+Math.sin(m)*x],v=Mn(Math.cos(f),(s-c)/r,Math.sin(f)),g=Mn(Math.cos(p),(s-c)/r,Math.sin(p));if(this.tri(d(f,s,0),d(f,c,r),d(p,s,0),v,v,g,a,l,[.72,1,.72]).tri(d(p,s,0),d(f,c,r),d(p,c,r),g,v,g,a,l,[.72,1,1]),u&&c>.01){let m=[0,1,0];this.tri([t,e+r,i],d(p,c,r),d(f,c,r),m,m,m,a.map(x=>Math.min(1,x*1.08)),l)}}return this}profil(t,e,i,s=Nt,r=0){let o=t.length,a=e/2,l=u=>a-r*Math.max(0,u-t.y0)||a;t.y0??(t.y0=Math.min(...t.map(u=>u[1])));for(let u=0;u<o;u++){let[h,f]=[t[u],t[(u+1)%o]],p=Mn(f[1]-h[1],h[0]-f[0],0),d=l(h[1]),v=l(f[1]);this.quad([h[0],h[1],-d],[h[0],h[1],d],[f[0],f[1],v],[f[0],f[1],-v],p,i,s,p[1]<-.5?.5:1)}let c=t.map(u=>new Xt(u[0],u[1]));for(let u of $i.triangulateShape(c,[])){let h=u.map(x=>t[x]),f=(h[1][0]-h[0][0])*(h[2][1]-h[0][1])-(h[1][1]-h[0][1])*(h[2][0]-h[0][0]),[p,d,v]=f>0?h:[h[0],h[2],h[1]],g=Mn(0,r,1),m=Mn(0,r,-1);this.tri([p[0],p[1],l(p[1])],[d[0],d[1],l(d[1])],[v[0],v[1],l(v[1])],g,g,g,i,s).tri([p[0],p[1],-l(p[1])],[v[0],v[1],-l(v[1])],[d[0],d[1],-l(d[1])],m,m,m,i,s)}return this}roue(t,e,i,s,r=Oi){return this.va(t,i,e,0,0,Math.PI/2).tube(0,-s/2,0,i,s,12,r,xt),this.tube(0,s/2,0,i*.55,.03,8,Je,xt).tube(0,-s/2-.03,0,i*.55,.03,8,Je,xt,i*.55,0),this.fin()}geo(){let t=new Le,e=(i,s,r)=>t.setAttribute(i,new he(s,r));return e("position",this.P,3),e("normal",this.N,3),e("teinte",this.C,3),e("sorte",this.S,1),e("occ",this.O,1),e("tex",this.T,2),t}};function yn(n,t,{n:e=7,w:i=[1,.75,1],fin:s=6,x:r=0,y:o=0,z:a=0,ry:l=0,dur:c=34,haut:u=0}={}){let h=[];for(let x=0;x<e;x++){let M=(x+.5)/e*1.7-.72,y=Math.sqrt(Math.max(0,1-M*M)),S=x*2.39996+t()*.9;h.push([...Mn(Math.cos(S)*y,M+t()*.25,Math.sin(S)*y),.66+t()*.34])}h.push([...Mn(t()*.3-.15,1,t()*.3-.15),.66+t()*.16]);for(let x=0;x<4;x++){let M=x*1.571+t()*1.1;h.push([...Mn(Math.cos(M),.05+t()*.55,Math.sin(M)),.6+t()*.26])}let f=x=>{let M=0;for(let[y,S,b,_]of h){let E=y*x[0]+S*x[1]+b*x[2];E>.06&&(M+=Math.exp(-c*_/E))}return Math.min(1.35,-Math.log(M+1e-60)/c)},p=x=>1+.018*Math.sin(x[0]*13+1.3)*Math.cos(x[1]*11)+.014*Math.sin(x[2]*17+x[1]*9),d=x=>{let M=f(x)*p(x),y=x[0]*M*i[0],S=x[2]*M*i[2],b=Math.cos(l),_=Math.sin(l);return[r+y*b-S*_,o+x[1]*M*i[1]+u,a+y*_+S*b]},v=x=>{let M=9,y=9;for(let[S,b,_,E]of h){let C=S*x[0]+b*x[1]+_*x[2];if(C>.06){let R=E/C;R<M?(y=M,M=R):R<y&&(y=R)}}return Math.max(0,1-(y-M)*9)},g=new Pi(1,s).attributes.position,m=[];for(let x=0;x<g.count;x++){let M=Mn(g.getX(x),g.getY(x),g.getZ(x)),y=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],S=Mn(M[1]*y[2]-M[2]*y[1],M[2]*y[0]-M[0]*y[2],M[0]*y[1]-M[1]*y[0]),b=[M[1]*S[2]-M[2]*S[1],M[2]*S[0]-M[0]*S[2],M[0]*S[1]-M[1]*S[0]],_=.03,E=[S,b].map(R=>{let D=d(Mn(M[0]+R[0]*_,M[1]+R[1]*_,M[2]+R[2]*_)),O=d(Mn(M[0]-R[0]*_,M[1]-R[1]*_,M[2]-R[2]*_));return[D[0]-O[0],D[1]-O[1],D[2]-O[2]]}),C=d(M);m.push([C,Mn(E[0][1]*E[1][2]-E[0][2]*E[1][1],E[0][2]*E[1][0]-E[0][0]*E[1][2],E[0][0]*E[1][1]-E[0][1]*E[1][0]),Math.max(.42,Math.min(1,.62+(C[1]-o)*.5)),v(M)])}for(let x=0;x<m.length;x+=3){let[M,y,S]=[m[x],m[x+1],m[x+2]];n.tri(M[0],y[0],S[0],M[1],y[1],S[1],[1,1,1],xx,[M[2],y[2],S[2]],[[M[3],0],[y[3],0],[S[3],0]])}return n}var bs=(n,t,e,i,s,r,o,a=.85)=>{let l=new Pi(1,r).attributes.position,c=[],u=o()*9;for(let h=0;h<l.count;h++){let f=l.getX(h),p=l.getY(h),d=l.getZ(h),v=s*(1+.09*Math.sin(f*5+u)*Math.cos(d*5+u)+.06*Math.sin(p*7+u));c.push([[t+f*v,e+p*v*a,i+d*v],Mn(f,p+.25,d),.55+.45*Math.max(0,Math.min(1,(p+1)/1.5)),[Math.atan2(d,f)*.8,p]])}for(let h=0;h<c.length;h+=3){let[f,p,d]=[c[h],c[h+1],c[h+2]];n.tri(f[0],p[0],d[0],f[1],p[1],d[1],[1,1,1],Oo,[f[2],p[2],d[2]],[f[3],p[3],d[3]])}return n},bt=n=>()=>{let t=new eu;return n(t,Ge(97)),t.geo()},Cf=(n,{L:t=4.6,w:e=1.9,h:i=1.5,caisse:s=[[-2.25,.42],[2.2,.42],[2.28,.72],[2.1,.92],[.95,1],[-1.55,1.04],[-2.2,1],[-2.3,.7]],vitre:r=[[.98,.98],[.42,1.46],[-1.05,1.5],[-1.62,1.03]],toit:o=[[.4,1.45],[.3,1.53],[-.95,1.56],[-1.05,1.49]],r:a=.36,e:l=1.38}={})=>{n.profil(s,e,[1,1,1],Nt,.12),n.profil(r,e*.88,[.16,.22,.3],An,.22),n.profil(o,e*.74,[1.05,1.05,1.05],Nt,.1);for(let c of[l,-l])for(let u of[e/2-.1,-e/2+.1])n.roue(c,u,a,.26);for(let c of[.62,-.62])n.boite(s[2][0]-.02,.66,c,.06,.16,.34,[1,.96,.8],Fr,.01),n.boite(s.at(-1)[0]+.02,.74,c,.06,.14,.3,[.85,.12,.1],xt,.01);n.boite(s[1][0]+.05,.36,0,.14,.2,e*.96,[.25,.26,.28],xt),n.boite(s[0][0]-.04,.36,0,.14,.2,e*.96,[.25,.26,.28],xt)},vx=n=>{n.boite(0,.32,0,4.5,.7,1.85,[1,1,1],Nt,.12),n.boite(-.3,1.02,0,2.3,.48,1.6,[.16,.22,.3],An,.12),n.boite(-.3,1.48,0,1.7,.06,1.4,[1,1,1],Nt,.01),n.boite(0,0,0,3.4,.5,1.9,Oi,xt,.02)},Pf=(n,t,e,i,s,r)=>{for(let o=0;o<=e;o++)n.tube(-t/2+t*o/e,0,0,s,i,6,r,xt)},If={roc0:[bt((n,t)=>yn(n,Ge(11),{w:[1,.72,.86]})),bt((n,t)=>yn(n,Ge(11),{w:[1,.72,.86],fin:1})),190,4200],roc1:[bt(n=>yn(n,Ge(29),{w:[1,.62,.95],n:8})),bt(n=>yn(n,Ge(29),{w:[1,.62,.95],n:8,fin:1})),190,4200],roc2:[bt(n=>yn(n,Ge(53),{w:[.86,.95,.92],n:6})),bt(n=>yn(n,Ge(53),{w:[.86,.95,.92],n:6,fin:1})),190,4200],amas:[bt(n=>{let t=Ge(7);yn(n,t,{w:[.62,.5,.58],fin:4});for(let e=0;e<5;e++){let i=e*1.3+.4,s=.55+t()*.25;yn(n,t,{w:[.26+t()*.16,.2+t()*.14,.26+t()*.12],fin:2,x:Math.cos(i)*s,z:Math.sin(i)*s,ry:i})}}),bt(n=>{let t=Ge(7);yn(n,t,{w:[.62,.5,.58],fin:1});for(let e=0;e<3;e++){let i=e*2.1;yn(n,t,{w:[.3,.24,.28],fin:0,x:Math.cos(i)*.6,z:Math.sin(i)*.6})}}),140,1700],falaise:[bt(n=>{let t=Ge(41);for(let e=0;e<6;e++)yn(n,t,{w:[.34+t()*.12,.85+t()*.5,.36+t()*.1],fin:5,n:6,x:-.85+e*.34,z:(t()-.5)*.22,ry:t()*3});for(let e=0;e<4;e++)yn(n,t,{w:[.22,.16+t()*.1,.22],fin:2,x:-.8+e*.5,z:.42+t()*.1,ry:t()*3})}),bt(n=>{let t=Ge(41);for(let e=0;e<4;e++)yn(n,t,{w:[.46,.9+t()*.4,.4],fin:1,n:6,x:-.75+e*.5,z:(t()-.5)*.2})}),260,4200],voiture:[bt(n=>Cf(n)),bt(vx),130,1500],pickup:[bt(n=>{Cf(n,{caisse:[[-2.55,.5],[2.5,.5],[2.56,.85],[2.4,1.08],[1.1,1.14],[-2.5,1.14],[-2.6,.8]],vitre:[[1.12,1.12],[.68,1.66],[-.42,1.7],[-.5,1.12]],toit:[[.66,1.65],[.56,1.74],[-.36,1.77],[-.42,1.69]],r:.42,e:1.6,w:2}),n.boite(-1.5,1.12,0,1.75,.03,1.5,[.2,.2,.22],xt,.005)}),bt(n=>{n.boite(0,.4,0,5,.75,1.95,[1,1,1],Nt,.1),n.boite(.3,1.14,0,1.6,.6,1.7,[.16,.22,.3],An,.12),n.boite(0,0,0,4,.5,2,Oi,xt,.02)}),130,1500],camion:[bt(n=>{n.boite(.9,.75,0,2.3,2.5,2.4,[1,1,1],Nt,.2),n.boite(2.35,.7,0,1.2,1.35,2.1,[1,1,1],Nt,.18),n.boite(1.98,2.05,0,.22,.85,2.05,[.16,.22,.3],An,.04);for(let t of[1.21,-1.21])n.boite(1.3,2.05,t,.95,.75,.05,[.16,.22,.3],An,.01);n.boite(-1.3,.72,0,3.4,.28,1.2,[.22,.22,.25],xt),n.boite(2.98,.95,0,.06,.8,1.3,Je,xt,.01);for(let t of[1,-1])n.tube(-.42,.9,t,.1,2.9,8,Je,xt),n.boite(2.98,.8,t*.82,.06,.22,.34,[1,.96,.8],Fr,.01);for(let t of[2.2,-1.3,-2.3])for(let e of[1,-1])n.roue(t,e,.52,.36)}),bt(n=>{n.boite(.9,.5,0,2.3,2.7,2.4,[1,1,1],Nt,.2),n.boite(2.4,.5,0,1.2,1.5,2.1,[1,1,1],Nt,.18),n.boite(-1.2,.3,0,3.6,.6,2.2,Oi,xt,.02)}),150,1900],remorque:[bt(n=>{n.boite(0,1.1,0,11.6,2.75,2.5,[1,1,1],Nt,.07);for(let t=-5;t<6;t++)for(let e of[1.27,-1.27])n.boite(t*1.05,1.25,e,.09,2.45,.05,[.88,.88,.88],Nt,.01);n.boite(0,.82,0,11,.28,1.4,[.22,.22,.25],xt);for(let t of[-4.6,-3.5])for(let e of[1,-1])n.roue(t,e,.52,.36);n.boite(4.3,0,.8,.14,.9,.14,Je,xt).boite(4.3,0,-.8,.14,.9,.14,Je,xt)}),bt(n=>n.boite(0,.9,0,11.6,2.95,2.5,[1,1,1],Nt,.06).boite(-4,0,0,2.4,1,2.2,Oi,xt,.02)),170,2200],campingcar:[bt(n=>{n.profil([[-3.6,.55],[3.4,.55],[3.6,1.2],[3.25,1.55],[2.75,2.5],[2.6,3],[-3.5,3.05],[-3.65,2.8]],2.4,[1,1,1],Nt,.03),n.boite(0,1.25,0,6.6,.3,2.48,[.85,.45,.22],xt,.02);for(let t of[1.2,-1.2])for(let e of[-2.4,-.9,1.2])n.boite(e,1.85,t,1,.68,.06,[.16,.22,.3],An,.01);n.va(3.02,1.62,0,0,.46).boite(0,0,0,.08,.95,2,[.16,.22,.3],An,.01).fin(),n.boite(-1,3.02,0,1.1,.26,.9,[.86,.86,.86],xt);for(let t of[2.3,-2.2])for(let e of[1.08,-1.08])n.roue(t,e,.44,.3)}),bt(n=>n.boite(0,.4,0,7.1,2.6,2.4,[1,1,1],Nt,.15).boite(0,1.7,0,6,.6,2.44,[.16,.22,.3],An,.01)),150,1900],bus:[bt(n=>{n.boite(0,.5,0,9,2.5,2.45,[1,1,1],Nt,.2);for(let t of[1.23,-1.23])for(let e=0;e<7;e++)n.boite(-3.6+e*1.12,1.7,t,.92,.8,.05,[.16,.22,.3],An,.01);n.boite(4.5,1.5,0,.06,1.15,2.1,[.16,.22,.3],An,.01);for(let t of[3,-2.8])for(let e of[1.08,-1.08])n.roue(t,e,.5,.32);n.boite(0,1.3,0,9.03,.12,2.5,Oi,xt,.01)}),bt(n=>n.boite(0,.4,0,9,2.6,2.45,[1,1,1],Nt,.15).boite(0,1.75,0,8.3,.7,2.5,[.16,.22,.3],An,.01)),150,1900],tracteur:[bt(n=>{n.boite(1.1,.85,0,2.1,.95,1.05,[1,1,1],Nt,.14),n.boite(-.55,.85,0,1.4,.7,1.3,[1,1,1],Nt),n.boite(-.55,1.55,0,1.25,1.15,1.25,[.16,.22,.3],An,.06),n.boite(-.55,2.7,0,1.5,.12,1.5,[1,1,1],Nt,.03),n.tube(1.5,1.8,.3,.07,.85,6,Oi,xt);for(let t of[.95,-.95])n.roue(-.9,t,.92,.5),n.roue(1.55,t*.92,.5,.34)}),bt(n=>n.boite(.3,.6,0,3.4,1.1,1.3,[1,1,1],Nt).boite(-.55,1.7,0,1.3,1.1,1.3,[.16,.22,.3],An).boite(-.9,0,0,1.7,1.7,2.2,Oi,xt)),130,1500],bateau:[bt(n=>{n.va(0,0,0);let t=[[-2.6,.95,1],[-1,1.05,1.15],[.9,1.05,1.2],[2.2,.62,1.35],[3.1,.06,1.55]];for(let e=0;e<4;e++){let[i,s,r]=t[e],[o,a,l]=t[e+1];for(let c of[1,-1]){let u=[i,r,c*s],h=[o,l,c*a],f=[o,0,c*a*.55],p=[i,0,c*s*.62],d=Mn((s-a)/(o-i)*1,-.25,c);c>0?n.quad(p,f,h,u,d,[1,1,1],Nt,[.65,.65,1,1]):n.quad(f,p,u,h,d,[1,1,1],Nt,[.65,.65,1,1])}n.quad([i,r-.28,s*.9],[o,l-.28,a*.9],[o,l-.28,-a*.9],[i,r-.28,-s*.9],[0,1,0],li,xt,.8)}n.quad([-2.6,0,.6],[-2.6,1,.95],[-2.6,1,-.95],[-2.6,0,-.6],[-1,0,0],[.95,.95,.95],Nt),n.boite(.2,.85,0,1,.55,1,Ur,xt),n.va(.68,1.35,0,0,.4).boite(0,0,0,.05,.5,1.05,[.16,.22,.3],An,.01).fin(),n.boite(-2.75,.55,0,.35,.75,.4,Oi,xt),n.fin()}),bt(n=>n.boite(0,.1,0,5,.95,1.9,[1,1,1],Nt,.3).boite(.2,1,0,1,.5,1,Ur,xt)),150,1700],conteneur:[bt(n=>{n.boite(0,0,0,6.06,2.6,2.44,[1,1,1],Nt,.05);for(let t=-9;t<=9;t++)for(let e of[1.23,-1.23])n.boite(t*.31,.16,e,.14,2.28,.06,[.82,.82,.82],Nt,.02);for(let t of[.6,-.6])n.boite(3.05,.15,t,.06,2.3,1.08,[.9,.9,.9],Nt,.02),n.boite(3.1,.2,t*.5,.05,2.2,.05,Je,xt,.01)}),bt(n=>n.boite(0,0,0,6.06,2.6,2.44,[1,1,1],Nt,.05)),160,2200],caisse:[bt(n=>{n.boite(0,0,0,1.3,1.25,1.3,[1,1,1],Nt,.03);for(let t of[1,-1]){for(let e of[.02,1.07])n.boite(0,e,t*.66,1.34,.16,.06,[.82,.82,.82],Nt,.02),n.boite(t*.66,e,0,.06,.16,1.34,[.82,.82,.82],Nt,.02);n.va(0,.62,t*.66,0,.75).boite(0,-.07,0,1.45,.14,.05,[.85,.85,.85],Nt,.02).fin()}}),bt(n=>n.boite(0,0,0,1.3,1.25,1.3,[1,1,1],Nt,.06)),70,420],tonneau:[bt(n=>{n.tube(0,0,0,.36,.5,10,[1,1,1],Nt,.44,0).tube(0,.5,0,.44,.5,10,[1,1,1],Nt,.37);for(let t of[.18,.78])n.tube(0,t,0,.435,.07,10,Je,xt,.435,0)}),bt(n=>n.tube(0,0,0,.42,1,6,[1,1,1])),60,380],lampadaire:[bt(n=>{n.tube(0,0,0,.22,.35,8,[.24,.25,.28],xt,.13).tube(0,.3,0,.09,5.6,7,[.24,.25,.28],xt,.06),n.va(0,5.75,0,0,.18).boite(.75,0,0,1.6,.09,.09,[.24,.25,.28],xt).fin(),n.boite(1.5,5.86,0,.75,.15,.3,[.24,.25,.28],xt),n.boite(1.5,5.8,0,.62,.07,.24,[1,.93,.72],Fr,.01)}),bt(n=>n.boite(0,0,0,.14,5.8,.14,[.24,.25,.28],xt,.01).boite(1.1,5.8,0,1.6,.16,.28,[1,.93,.72],Fr,.01)),170,1100],poteau:[bt(n=>{n.tube(0,0,0,.17,8.6,7,es,xt,.12);for(let t of[7.4,8.1]){n.boite(0,t,0,.12,.14,2.3,es,xt);for(let e of[-1,-.5,.5,1])n.tube(0,t+.14,e,.05,.16,5,[.55,.75,.72],xt)}}),bt(n=>n.boite(0,0,0,.2,8.6,.2,es,xt,.01).boite(0,7.6,0,.12,.2,2.2,es,xt,.01)),170,1100],grillage:[bt(n=>{Pf(n,5.12,2,2.25,.045,Je),n.boite(0,2.17,0,5.12,.06,.06,Je,xt,.01),n.quad([-2.56,.05,0],[2.56,.05,0],[2.56,2.2,0],[-2.56,2.2,0],[0,0,1],Je,tu,1,[[0,0],[5.12,0],[5.12,2.2],[0,2.2]])}),bt(n=>n.quad([-2.56,0,0],[2.56,0,0],[2.56,2.2,0],[-2.56,2.2,0],[0,0,1],Je,tu,1,[[0,0],[5.12,0],[5.12,2.2],[0,2.2]])),120,460],cloture:[bt(n=>{for(let t=0;t<4;t++)n.boite(-2.5+t*1.66,0,0,.16,1.25,.16,[1,1,1],Nt,.03);for(let t of[.42,.88])n.boite(0,t,.1,5.1,.15,.06,[.94,.94,.94],Nt,.02)}),bt(n=>{n.boite(0,.82,0,5.1,.2,.08,[1,1,1],Nt,.01).boite(0,.4,0,5.1,.16,.08,[1,1,1],Nt,.01);for(let t of[-2.4,0,2.4])n.boite(t,0,0,.16,1.2,.16,[1,1,1],Nt,.01)}),100,650],rambarde:[bt(n=>{Pf(n,4.9,4,1.05,.04,[.75,.75,.78]);for(let t of[.5,1.02])n.boite(0,t,0,5,.07,.07,[1,1,1],Nt,.02)}),bt(n=>n.boite(0,.95,0,5,.12,.08,[1,1,1],Nt,.01).boite(0,.45,0,5,.07,.06,[1,1,1],Nt,.01)),90,420],haie:[bt(n=>{let t=Ge(3);for(let e=0;e<9;e++)bs(n,-2.1+e*.53,.62+t()*.06,(t()-.5)*.16,.56+t()*.06,1,t,1.02)}),bt(n=>n.boite(0,0,0,5,1.2,1,[1,1,1],Oo,.25)),110,900],buisson:[bt(n=>{let t=Ge(15);for(let[e,i,s,r]of[[0,.62,0,.78],[.72,.46,.2,.56],[-.66,.44,.34,.58],[-.14,.4,-.7,.56],[.42,.36,.74,.48]])bs(n,e,i,s,r,2,t)}),bt(n=>{let t=Ge(15);bs(n,0,.6,0,.9,1,t),bs(n,.6,.4,.3,.6,0,t)}),90,1300],tente:[bt(n=>{n.profil([[-1.9,0],[1.9,0],[0,2.25]],4.2,[1,1,1],Nt),n.quad([0,0,2.115],[.9,0,2.115],[.02,1.75,2.115],[0,1.75,2.115],[0,0,1],[.12,.1,.1],xt).quad([-.9,0,2.115],[0,0,2.115],[0,1.75,2.115],[-.02,1.75,2.115],[0,0,1],[.12,.1,.1],xt),n.boite(0,2.2,0,.09,.09,4.4,[.85,.85,.85],Nt,.02)}),bt(n=>n.profil([[-1.9,0],[1.9,0],[0,2.25]],4.2,[1,1,1],Nt)),110,1e3],auvent:[bt(n=>{for(let[i,s]of[[-1.6,-1.6],[1.6,-1.6],[-1.6,1.6],[1.6,1.6]])n.tube(i,0,s,.05,2.3,6,Je,xt);let t=[0,3.15,0],e=[[-1.8,2.25,-1.8],[1.8,2.25,-1.8],[1.8,2.25,1.8],[-1.8,2.25,1.8]];e.forEach((i,s)=>{let r=e[(s+1)%4],o=Mn((i[0]+r[0])/2,2,(i[2]+r[2])/2);n.tri(r,i,t,o,o,o,s%2?[1,1,1]:[.94,.94,.94],Nt),n.quad([r[0],1.98,r[2]],[i[0],1.98,i[2]],i,r,Mn(o[0],0,o[2]),Ur,xt)})}),bt(n=>n.tube(0,2.1,0,2.3,1,4,[1,1,1],Nt,.05)),110,900],table:[bt(n=>{n.boite(0,.72,0,1.9,.07,.8,li,xt,.02);for(let t of[.72,-.72])n.boite(0,.42,t,1.9,.06,.28,li,xt,.02);for(let t of[-.65,.65])for(let e of[1,-1])n.va(t,0,e*.32,0,0,-e*.5).boite(0,0,0,.08,.82,.08,es,xt,.02).fin()}),bt(n=>n.boite(0,.66,0,1.9,.12,.8,li,xt,.01).boite(0,.38,0,1.9,.08,1.7,li,xt,.01)),60,330],banc:[bt(n=>{n.boite(0,.42,0,1.7,.07,.42,li,xt,.02),n.boite(0,.62,-.22,1.7,.34,.06,li,xt,.02);for(let t of[-.7,.7])n.boite(t,0,-.02,.08,.44,.4,Oi,xt,.02)}),bt(n=>n.boite(0,.3,0,1.7,.2,.42,li,xt,.01).boite(0,.5,-.2,1.7,.4,.06,li,xt,.01)),50,280],foin:[bt(n=>{n.va(0,.72,0,0,Math.PI/2).tube(0,-.7,0,.72,1.4,14,[.93,.76,.36],xt);for(let t of[-.4,0,.4])n.tube(0,t-.02,0,.735,.05,14,[.72,.55,.25],xt,.735,0);n.quad([0,-.701,0],[0,-.701,0],[0,-.701,0],[0,-.701,0],[0,-1,0],[.8,.63,.28],xt);for(let t=0;t<14;t++){let e=t/14*6.283,i=(t+1)/14*6.283,s=[0,-1,0];n.tri([0,-.7,0],[Math.cos(e)*.72,-.7,Math.sin(e)*.72],[Math.cos(i)*.72,-.7,Math.sin(i)*.72],s,s,s,[.8,.63,.28],xt)}n.fin()}),bt(n=>n.boite(0,0,0,1.4,1.4,1.4,[.93,.76,.36],xt,.35)),80,800],benne:[bt(n=>{n.profil([[-1,.15],[1,.15],[1.12,1.25],[-1.12,1.25]],1.3,[1,1,1],Nt),n.va(-.02,1.24,0,0,.05).boite(0,0,0,2.28,.07,1.36,[.2,.21,.23],xt,.02).fin();for(let t of[-.6,0,.6])for(let e of[.66,-.66])n.boite(t,.25,e,.08,.9,.05,[.85,.85,.85],Nt,.01)}),bt(n=>n.boite(0,.1,0,2.1,1.2,1.3,[1,1,1],Nt,.05)),70,450],cuve:[bt(n=>{n.tube(0,.5,0,1.6,4.2,18,[1,1,1],Nt,1.6,0).tube(0,4.7,0,1.6,.55,18,[1,1,1],Nt,.5);for(let t of[1.2,2.6,4])n.tube(0,t,0,1.63,.1,18,Je,xt,1.63,0);for(let t of[.6,2.2,3.8,5.4])n.boite(Math.cos(t)*1.3,0,Math.sin(t)*1.3,.2,.6,.2,Je,xt);for(let t=0;t<10;t++)n.boite(1.68,.7+t*.42,0,.05,.05,.5,Je,xt,.01)}),bt(n=>n.tube(0,0,0,1.6,5,9,[1,1,1],Nt,1.5)),150,2e3],foodtruck:[bt(n=>{n.boite(-.5,.55,0,4.6,2.35,2.2,[1,1,1],Nt,.14),n.profil([[1.7,.55],[2.95,.55],[3,1.25],[2.6,1.45],[2.1,2.45],[1.7,2.5]],2.1,[1,1,1],Nt,.03),n.va(2.4,1.5,0,0,.46).boite(0,0,0,.06,.95,1.8,[.16,.22,.3],An,.01).fin(),n.boite(-.6,1.45,1.1,2.6,.95,.06,[.2,.16,.14],xt,.01),n.va(-.6,2.42,1.12,0,0,.35).boite(0,0,.5,2.8,.06,1,[.92,.3,.25],xt,.01).fin(),n.boite(-.6,1.35,1.25,2.8,.07,.35,Je,xt,.01);for(let t of[2,-1.9])for(let e of[.95,-.95])n.roue(t,e,.42,.28)}),bt(n=>n.boite(0,.4,0,5.8,2.4,2.2,[1,1,1],Nt,.14).boite(-.6,1.4,0,2.6,1,2.26,[.2,.16,.14],xt,.01)),140,1500],statue:[bt(n=>{n.boite(0,0,0,1.7,.5,1.7,[1,1,1],Nt),n.boite(0,.5,0,1.25,.75,1.25,[.95,.95,.95],Nt),n.tube(0,1.25,0,.42,1.1,10,[1,1,1],Nt,.3).tube(0,2.3,0,.36,.85,10,[1,1,1],Nt,.46);let t=Ge(9);n.va(0,3.5,0),bs(n,0,0,0,.32,1,t,1.1),n.fin(),n.S.forEach((e,i)=>{e===Oo&&(n.S[i]=Nt)})}),bt(n=>n.boite(0,0,0,1.5,1.2,1.5,[1,1,1],Nt).boite(0,1.2,0,.8,2.4,.8,[1,1,1],Nt,.2)),110,1e3],sucre:[bt(n=>{let t=[];for(let e=0;e<=13;e++){let i=e/13;t.push(i<.62?[0,i/.62*2.5]:[.55-Math.cos((i-.62)/.38*3.3)*.55,2.5+Math.sin((i-.62)/.38*3.3)*.55])}for(let e=0;e<13;e++){let[i,s]=[t[e],t[e+1]],r=Math.hypot(s[0]-i[0],s[1]-i[1]);n.va(i[0],i[1],0,0,-Math.atan2(s[0]-i[0],s[1]-i[1])).tube(0,0,0,.17,r+.04,8,e%2?[.9,.16,.18]:Ur,xt).fin()}}),bt(n=>n.boite(0,0,0,.3,2.9,.3,[.95,.5,.5],xt).boite(.5,2.8,0,1.2,.3,.3,[.95,.5,.5],xt)),90,650],fete:[bt(n=>{let t=Ge(21);n.tube(0,0,0,.28,1,7,es,xt,.2);for(let e=0;e<5;e++){let i=2.3-e*.43;n.tube(0,.8+e*1.15,0,i,1.75,12,[.16,.42,.24],Oo,i*.25,0)}for(let e=0;e<26;e++){let i=e/26,s=2.2-i*1.85,r=e*2.4;n.va(Math.cos(r)*s*.86,1.15+i*5,Math.sin(r)*s*.86).boite(0,0,0,.22,.22,.22,[[1,.82,.3],[.95,.25,.25],[.3,.65,1]][e%3],Fr,.06).fin()}n.boite(0,6.6,0,.5,.5,.12,[1,.85,.3],Fr,.1)}),bt(n=>n.tube(0,.6,0,2.2,6,7,[.16,.42,.24],Oo,.1)),150,1700],cactus:[bt(n=>{let t=[.36,.56,.32],e=(i,s,r,o,a)=>{n.tube(i,r,s,a,o,9,t,xt,a*.96,0).tube(i,r+o,s,a*.96,a*.7,9,t.map(l=>l*1.1),xt,a*.3)};e(0,0,0,3,.32);for(let[i,s,r]of[[1,1.1,1.1],[-1,1.6,.85]])n.va(0,s,0,0,-i*1.5708).tube(0,0,0,.2,.75,8,t,xt).fin(),e(i*.75,0,s-.1,r,.2)}),bt(n=>n.boite(0,0,0,.55,3.2,.55,[.36,.56,.32],xt,.12).boite(0,1.2,0,1.9,.4,.4,[.36,.56,.32],xt,.1)),110,900],joshua:[bt(n=>{let t=Ge(33),e=[.5,.4,.3],i=(s,r,o,a,l,c,u,h)=>{let f=Math.cos(a)*Math.sin(l),p=Math.cos(l),d=Math.sin(a)*Math.sin(l);n.pile.push(n.m.clone()),n.m.multiply(new ye().compose(new I(s,r,o),new qe().setFromUnitVectors(new I(0,1,0),new I(f,p,d)),new I(1,1,1))),n.tube(0,0,0,u,c,6,e,xt,u*.78),n.fin();let v=[s+f*c,r+p*c,o+d*c];if(h>1)return bs(n,v[0],v[1]+.15,v[2],.52+t()*.14,1,t,.8);for(let g=0;g<2+(h===0?1:0);g++)i(...v,a+g*2.2+t(),.35+t()*.5,c*.72,u*.75,h+1)};i(0,-.1,0,0,.08,2,.26,0)}),bt(n=>{let t=Ge(33);n.boite(0,0,0,.4,2.6,.4,[.5,.4,.3],xt);for(let[e,i,s]of[[.8,3.6,.3],[-.8,3.4,.5],[.1,4.2,-.8],[-.2,3.2,-.2]])bs(n,e,i,s,.8,0,t)}),120,1500],mort:[bt(n=>{let t=[.44,.36,.3],e=Ge(5),i=(s,r,o,a,l,c,u,h)=>{let f=Math.cos(a)*Math.sin(l),p=Math.cos(l),d=Math.sin(a)*Math.sin(l);n.pile.push(n.m.clone()),n.m.multiply(new ye().compose(new I(s,r,o),new qe().setFromUnitVectors(new I(0,1,0),new I(f,p,d)),new I(1,1,1))),n.tube(0,0,0,u,c,6,t,xt,u*.6),n.fin();let v=[s+f*c,r+p*c,o+d*c];if(!(h>2))for(let g=0;g<3-(h>1?1:0);g++)i(...v,a+g*2.1+e(),.4+e()*.5,c*.66,u*.58,h+1)};i(0,-.1,0,0,.06,2.3,.24,0)}),bt(n=>n.boite(0,0,0,.3,3.4,.3,[.44,.36,.3],xt).boite(.3,3,0,2,.16,.16,[.44,.36,.3],xt)),100,900],gravats:[bt(n=>{let t=Ge(17);for(let e=0;e<9;e++){let i=e*2.4,s=Math.sqrt(e)*.42;n.va(Math.cos(i)*s,-.05,Math.sin(i)*s,t()*6,t()*.7-.35,t()*.7-.35).boite(0,0,0,.5+t()*.6,.3+t()*.4,.4+t()*.4,[1,1,1],Nt,.06).fin()}}),bt(n=>n.boite(0,-.1,0,2,.7,1.8,[1,1,1],Nt,.3)),70,480],dino:[bt(n=>{let t=Ge(8),e=[1,1,1];n.va(0,1.9,0);for(let[i,s,r,o,a]of[[0,.1,0,1.25,.86],[-1.2,0,0,1.05,.8],[1.25,.15,0,1,.85],[2.25,.3,0,.72,.9]])bs(n,i,s,r,o,2,t,a);n.fin(),n.S.forEach((i,s)=>{n.S[s]=Nt});for(let[i,s]of[[-1.3,.7],[-1.3,-.7],[1.1,.7],[1.1,-.7]])n.tube(i,0,s,.34,1.6,9,e,Nt,.42);n.va(-1.9,1.8,0,0,1.9).tube(0,0,0,.5,2.4,9,e,Nt,.06).fin(),n.va(1.95,2.35,0,0,.35).tube(0,0,0,.9,.16,12,[.86,.8,.72],Nt,1.05).fin();for(let i of[.35,-.35])n.va(2.45,2.65,i,0,-.9).tube(0,0,0,.12,1,7,Ur,xt,.01).fin();n.va(2.95,2.35,0,0,-.7).tube(0,0,0,.1,.42,7,Ur,xt,.01).fin()}),bt(n=>n.boite(0,.6,0,4.4,2,1.8,[1,1,1],Nt,.5)),130,1400],clim:[bt(n=>{n.boite(0,0,0,2.1,1.05,1.5,[.78,.8,.83],xt,.06),n.tube(0,1.05,0,.55,.12,12,[.35,.37,.4],xt).tube(0,1.1,0,.42,.09,10,[.16,.17,.19],xt);for(let t of[.76,-.76])for(let e=0;e<4;e++)n.boite(0,.2+e*.19,t,1.7,.07,.03,[.45,.47,.5],xt,.01)}),bt(n=>n.boite(0,0,0,2.1,1.1,1.5,[.78,.8,.83],xt,.05)),90,900],bouche:[bt(n=>{n.tube(0,0,0,.32,1,9,Je,xt).tube(0,1,0,.5,.28,9,Je,xt,.2),n.boite(1.1,0,.2,.7,.5,.7,[.6,.62,.66],xt,.04)}),bt(n=>n.boite(0,0,0,.6,1.2,.6,Je,xt,.05)),80,600],verriere:[bt(n=>{n.boite(0,0,0,2.6,.35,1.8,[.85,.86,.88],xt,.04),n.profil([[-1.2,.35],[1.2,.35],[0,.95]],1.6,[.42,.62,.78],An)}),bt(n=>n.boite(0,0,0,2.6,.7,1.8,[.42,.62,.78],An,.2)),90,800],edicule:[bt(n=>{n.boite(0,0,0,3,2.5,2.6,[1,1,1],Nt,.04),n.boite(0,2.45,0,3.3,.16,2.9,[.86,.86,.86],Nt,.03),n.boite(1.51,0,0,.06,2.05,.98,[.4,.3,.24],xt,.01),n.boite(1.56,.95,.34,.05,.06,.12,Je,xt,.01)}),bt(n=>n.boite(0,0,0,3,2.6,2.6,[1,1,1],Nt,.04)),120,1500],cheminee:[bt(n=>{n.boite(0,0,0,.85,3.6,.85,[1,1,1],Nt,.03),n.boite(0,3.5,0,1.05,.18,1.05,[.85,.85,.85],Nt,.03),n.tube(0,3.65,0,.2,.35,7,[.45,.3,.24],xt)}),bt(n=>n.boite(0,0,0,.9,3.7,.9,[1,1,1],Nt,.03)),120,1200],rail:[bt(n=>{for(let t=0;t<7;t++)n.boite(-2.2+t*.73,0,0,.22,.1,1.7,es,xt,.02);for(let t of[.55,-.55])n.boite(0,.1,t,5.1,.12,.08,Je,xt,.02)}),bt(n=>{n.boite(0,0,0,5,.06,1.6,es,xt,.01);for(let t of[.55,-.55])n.boite(0,.06,t,5.1,.12,.1,Je,xt,.01)}),60,420],wagon:[bt(n=>{n.profil([[-.75,.45],[.75,.45],[.98,1.3],[-.98,1.3]],1.15,[.42,.44,.48],xt),n.boite(0,1.24,0,1.75,.05,.98,[.16,.14,.13],xt,.01);for(let t of[.5,-.5])for(let e of[.5,-.5])n.roue(t,e,.24,.1);n.boite(0,.3,0,1.5,.16,.9,es,xt,.02)}),bt(n=>n.boite(0,.2,0,1.8,1.1,1.15,[.42,.44,.48],xt,.05)),60,380],echaf:[bt(n=>{let t=[1,1,1];for(let e of[-2.3,2.3])for(let i of[-.75,.75])n.boite(e,0,i,.1,4.2,.1,t,Nt,.01);for(let e of[2,4])n.boite(0,e,0,4.9,.09,1.7,li,xt,.01);for(let e of[.75,-.75])for(let i of[.1,2.1])n.va(0,i,e,0,.4).boite(0,.9,0,4.7,.07,.06,t,Nt,.01).fin()}),bt(n=>{for(let t of[-2.3,2.3])n.boite(t,0,0,.12,4.2,1.6,[1,1,1],tu,.01);n.boite(0,4,0,4.9,.1,1.7,li,xt,.01).boite(0,2,0,4.9,.1,1.7,li,xt,.01)}),90,700],tapis:[bt(n=>{n.boite(0,.85,0,5.1,.16,1.5,[.2,.2,.22],xt,.05);for(let t of[.8,-.8])n.boite(0,.78,t,5.1,.32,.1,[1,1,1],Nt,.02);for(let t of[-2,0,2])for(let e of[.65,-.65])n.boite(t,0,e,.14,.82,.14,Je,xt,.01)}),bt(n=>n.boite(0,.7,0,5.1,.35,1.7,[1,1,1],Nt,.02)),70,420],bananeG:[bt(n=>{for(let e=0;e<9;e++){let i=-.95+e*1.9/9,s=-.95+(e+1)*1.9/9,r=3.1,o=h=>[Math.sin(h)*r,3.5-Math.cos(h)*r],a=o(i),l=o(s),c=h=>.62*Math.sqrt(Math.max(.05,1-(h/1.02)**2)),u=Math.hypot(l[0]-a[0],l[1]-a[1]);n.va(a[0],a[1],0,0,-Math.atan2(l[0]-a[0],l[1]-a[1])).tube(0,0,0,c(i),u,6,e===0||e===8?[.45,.36,.16]:[1,.84,.26],xt,c(s),0).fin()}}),bt(n=>n.boite(0,.2,0,3.4,1,1,[1,.84,.26],xt,.3).boite(2,.7,0,.8,1.4,.8,[1,.84,.26],xt,.2).boite(-2,.7,0,.8,1.4,.8,[1,.84,.26],xt,.2)),110,900],mur:[bt(n=>n.boite(0,0,0,5,2.4,.35,[1,1,1],Nt,.05)),bt(n=>n.boite(0,0,0,5,2.4,.35,[1,1,1],Nt,.01)),60,700]},Df={falaise:bt(n=>{let t=Ge(41);for(let e=0;e<3;e++)yn(n,t,{w:[.55,.9+t()*.4,.42],fin:0,n:6,x:-.65+e*.65})}),roc0:bt(n=>yn(n,Ge(11),{w:[1,.72,.86],fin:0})),roc1:bt(n=>yn(n,Ge(29),{w:[1,.62,.95],n:8,fin:0})),roc2:bt(n=>yn(n,Ge(53),{w:[.86,.95,.92],n:6,fin:0})),amas:bt(n=>yn(n,Ge(7),{w:[.7,.4,.65],fin:0}))};function Lf({U:n,COM:t,sur:e,enM:i,tel:s,logiciel:r},o){var S;let a=new Qe,l=/^(roc|falaise|amas|conteneur|remorque|cuve|camion|bus|campingcar|foodtruck|voiture|pickup|buisson|haie|cactus|joshua|fete|dino|tente|auvent|bateau|mort|tracteur)/,c=r||s,u=new He({uniforms:n,defines:r?{}:{FIN:1},side:Ze,vertexShader:t+`attribute vec3 teinte;attribute float sorte,occ;attribute vec2 tex;attribute vec4 ic;varying vec3 vN,vC,vI;varying vec2 vT;varying float vS,vO;varying float vB;uniform vec3 uCible;uniform float uVoir;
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
c*=lu*mix(.62,1.,vO);if(vS>2.5&&vS<3.5)gl_FragColor=vec4(loin(mix(c*uTe,c,uNuit),d),1.);else gl_FragColor=vec4(loin(c*uTe,d),1.);}`}),h={};for(let b of o)If[b[0]]&&(!c||l.test(b[0]))&&(h[S=b[0]]??(h[S]=[])).push(b);let f=[],p=new qe,d=new si,v=new ye,g=new I,m=new I,x=new pe;for(let b in h){let[_,E,C,R]=If[b],D=h[b],O=D.map(([,q,Y,G,Z=0,J,K=1,ut=0,Tt=0],Kt)=>{let[it,ft]=i(q,Y),gt=e(it,ft),Lt=/^(roc|falaise|amas)/.test(b),mt=G*(Lt?.55:1),Yt=0,de=0;if(!Lt&&!/lampadaire|poteau|cactus|joshua|fete|cuve|statue|mort|clim|bouche|verriere|edicule|cheminee/.test(b)){let j=(e(it+1.2,ft)-e(it-1.2,ft))/2.4,ht=(e(it,ft+1.2)-e(it,ft-1.2))/(2*1.2);Yt=Math.atan(Math.max(-.45,Math.min(.45,ht))),de=-Math.atan(Math.max(-.45,Math.min(.45,j)))}Lt&&(gt-=G*.16),p.setFromEuler(d.set(-0,0,0));let N=new qe().setFromEuler(new si(-Yt,0,-de)),X=new qe().setFromAxisAngle(new I(0,1,0),Z);return v.compose(g.set(it,gt+ut,ft),N.multiply(X),m.set(G,G*K,G)),x.set("#"+(J||"ffffff")),{x:it,y:gt,z:ft,m:v.elements.slice(),c:[x.r,x.g,x.b,Tt]}}),U=c?[Df[b]?Df[b]():E()]:[_(),E()],z=U.map(q=>{let Y=new Ri(q,u,D.length);return q.setAttribute("ic",new Ai(new Float32Array(D.length*4),4)),Y.count=0,Y.frustumCulled=!1,a.add(Y),Y});f.push({I:O,E:z,d1:C,d2:c?Math.min(b==="falaise"?900:/^roc/.test(b)?650:480,R):R})}let M=new I(1e9,0,0),y=1;return{g:a,sobre(){y=.45,M.set(1e9,0,0)},maj(b){if(!(M.distanceToSquared(b)<220)){M.copy(b);for(let{I:_,E,d1:C,d2:R}of f){let D=E.map(()=>0);for(let O of _){let U=Math.hypot(O.x-b.x,O.y-b.y,O.z-b.z);if(U>R*y&&(R<4e3||c))continue;let z=E.length>1&&U>C*y?1:0,q=E[z],Y=D[z]++;q.instanceMatrix.array.set(O.m,Y*16),q.geometry.attributes.ic.array.set(O.c,Y*4)}E.forEach((O,U)=>{O.count=D[U],O.visible=D[U]>0,O.instanceMatrix.needsUpdate=O.geometry.attributes.ic.needsUpdate=!0})}}}}}var Nf=n=>()=>(n=n*16807%2147483647)/2147483647;function Uf({COM:n,UT:t,H:e,N:i,L:s,tel:r}){let o=new Ns(e,i,i,Qi,zn);o.needsUpdate=!0;let a=n+`precision highp float;uniform sampler2D tH,tS1,tS2,tB,tI,tL,tA;uniform vec3 uSo,uCi,uPS,uPT,uPR,uPN;uniform vec2 uC;uniform float uNuit,uPas,uNb,uRay,uTrou,uL,uHa;varying vec3 vC;
float hh(vec2 p){p=(p+uL*.5)*(${i.toFixed(1)}/uL)-.5;p=clamp(p,0.,${(i-1.01).toFixed(2)});ivec2 i=ivec2(p);vec2 f=p-vec2(i);float a=texelFetch(tH,i,0).r,b=texelFetch(tH,i+ivec2(1,0),0).r,c=texelFetch(tH,i+ivec2(0,1),0).r,d=texelFetch(tH,i+ivec2(1,1),0).r;return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec3 lum(vec3 a,float so,float ci){vec3 c=pow(max(a,0.),vec3(2.2))*(uSo*so+uCi*ci)*1.25*mix(vec3(1.),vec3(.50,.64,1.0),uNuit);c=c*(1.+c*.2)/(1.+c*.75)*.87;return pow(c,vec3(1./2.2));}
`,l=n+"varying vec3 vC;void main(){float d=distance(cameraPosition,vP);gl_FragColor=vec4(loin(vC,d),1.);}",c=`float n=uNb;vec2 g=vec2(mod(float(gl_InstanceID),n),floor(float(gl_InstanceID)/n))-n*.5;vec2 ce=floor(uC/uPas)+g,r=h2(ce),r2=h2(ce+71.7),w=(ce+r)*uPas;float dc=distance(w,uC),fo=(1.-smoothstep(uRay*.70,uRay,dc))*smoothstep(uTrou*.55,uTrou+.01,dc+.02);vec2 u=vec2(w.x/uL+.5,.5-w.y/uL);
gl_Position=vec4(2.,2.,2.,1.);vC=vec3(0.);vP=vec3(0.);if(fo<.02||abs(w.x)>uL*.49||abs(w.y)>uL*.49)return;vec3 a=textureLod(tS1,u,0.).rgb,b=textureLod(tS2,u,0.).rgb;float sd=(textureLod(tB,vec2(min(u.x*.5,.4995),u.y),0.).r-.5)*24.,ro=textureLod(tB,vec2(max(.5+u.x*.5,.5005),u.y),0.).r;if(sd>-.7||ro>.47)return;`,u=(y,S,b,_,E)=>{let C=[],R=[],D=Nf(E);for(let U=0;U<y;U++){let z=D()*6.28,q=Math.sqrt(D())*b,Y=Math.cos(z)*q,G=Math.sin(z)*q,Z=D()*6.28,J=Math.cos(Z),K=Math.sin(Z),ut=.55+D()*.6,Tt=.18+D()*.42,Kt=_*(.75+D()*.5),it=D(),ft=(gt,Lt)=>{let mt=Tt*gt*gt,Yt=Kt*(1-Math.pow(gt,1.8))*Lt;C.push(Y+J*mt-K*Yt,ut*gt*(1-Tt*.22*gt),G+K*mt+J*Yt),R.push(gt,it)};for(let gt=0;gt<S;gt++){let Lt=gt/S,mt=(gt+1)/S;ft(Lt,-1),ft(Lt,1),ft(mt,1),gt<S-1&&(ft(Lt,-1),ft(mt,1),ft(mt,-1))}}let O=new gs;return O.setAttribute("position",new he(C,3)),O.setAttribute("t",new he(R,2)),O},h=(y,S,b,_)=>{y.instanceCount=b.nb*b.nb;let E={...t,tH:{value:o},uC:{value:new Xt},uPas:{value:b.pas},uNb:{value:b.nb},uRay:{value:b.pas*b.nb*.49},uTrou:{value:b.trou||0},uHa:{value:b.ha||1}},C=new Ie(y,new He({uniforms:E,defines:{FIN:1},vertexShader:a+S,fragmentShader:l,side:_?Ze:ai}));return C.frustumCulled=!1,C.userData.u=E,C},f=`attribute vec2 t;void main(){${c}
float he=max(0.,1.-a.r-a.g-a.b-b.r-b.g-b.b),k=smoothstep(.40,.80,he+(r2.x-.5)*.45);bool sec=false;if(k<.05){if(a.g>.75&&r2.y>.965){k=.85;sec=true;}else if(a.r>.8&&r2.y>.988){k=.8;sec=true;}else return;}
float y=hh(w),mo=.62+.55*fract(sin(dot(floor(w*.11),vec2(12.9,78.2)))*43758.5)*.5+.35*sin(w.x*.09+sin(w.y*.13)*2.)*sin(w.y*.07)+.12,s=(.70+r2.x*.65)*k*fo*clamp(mo,.45,1.35)*uHa,an=r.x*6.283,c=cos(an),q=sin(an);vec3 p=position*vec3(1.,s,1.);p.xz*=mix(.6,1.,k*fo)*mix(1.,uHa,.55);p.xz=mat2(c,q,-q,c)*p.xz;float vent=sin(uT*1.7+w.x*.21+w.y*.17+r.x*2.)*.5+sin(uT*3.1+w.x*.6)*.2;p.xz+=vec2(.9,.55)*vent*t.x*t.x*.13*s;vP=vec3(w.x+p.x,y+p.y-.02,w.y+p.z);
vec3 ti=textureLod(tI,u,0.).rgb;float so=textureLod(tL,u,0.).r,ci=textureLod(tA,u,1.).r*1.2;{float nl=max(uSol.y,.1),vi=clamp(so/nl,0.,1.);so=smoothstep(.24,.70,vi)*nl;}vec3 co=ti*vec3(.88,.94,.95)*mix(vec3(1.10,1.0,.72),vec3(.84,1.03,.86),r2.y*.6+t.y*.4);if(sec)co=vec3(.78,.66,.38)*(.85+.3*t.y);co*=mix(.66,1.34,t.x);co=mix(co,co*vec3(1.16,1.1,.8),t.x*t.x*.5);if(!sec&&r2.x>.972&&t.x>.7&&t.y>.55){float f=fract(r2.y*7.3);co=f<.35?vec3(.98,.97,.93):f<.6?vec3(1.,.83,.25):f<.8?vec3(.95,.52,.70):vec3(.66,.56,.98);}
vC=lum(co,so*(.90+.34*t.x),ci*(.80+.35*t.x));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,p=`void main(){${c}
float k=max(max(a.b*.55,b.r*.75),max(a.g*.16,a.r*.07));if(r2.x>k*.62)return;float s=mix(.035,.30,pow(r2.y,5.))*fo,an=r.y*6.283,c=cos(an),q=sin(an);vec3 p=position*vec3(1.,.62,.8)*s;p.xz=mat2(c,q,-q,c)*p.xz;vec3 nn=normal*vec3(1.,1.4,1.2);nn.xz=mat2(c,q,-q,c)*nn.xz;nn=normalize(nn);vP=vec3(w.x,hh(w),w.y)+p+vec3(0.,s*.12,0.);
float so=textureLod(tL,u,0.).r,ci=textureLod(tA,u,1.).r*1.2;vec3 co=uPR*mix(.75,1.2,r.x);if(a.r>.5)co=mix(co,uPN,smoothstep(.2,.7,nn.y));co=mix(co,co*mix(vec3(1.),uPT/uPR,.35),step(.4,a.b));vC=lum(co,so*(.15+1.1*max(dot(nn,uSol),0.)),ci*(.55+.5*nn.y));gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,d=new Qe,v=h(u(10,2,.33,.016,77),f,{pas:.42,nb:r?84:150,ha:.52},1),g=h(u(8,1,.85,.05,31),f,{pas:1.25,nb:r?92:176,trou:r?14:24,ha:.6},1),m=new Pi(1,0);{let y=m.attributes.position,S=Nf(5),b={};for(let _=0;_<y.count;_++){let E=[y.getX(_),y.getY(_),y.getZ(_)].map(R=>R.toFixed(2)).join(),C=b[E]||(b[E]=.78+S()*.4);y.setXYZ(_,y.getX(_)*C,y.getY(_)*C,y.getZ(_)*C)}m.computeVertexNormals()}let x=new gs;x.setAttribute("position",m.attributes.position),x.setAttribute("normal",m.attributes.normal);let M=h(x,p,{pas:1.15,nb:r?50:112},0);return d.add(v,g,M),d.visible=!1,{g:d,haut:o,A:v,B:g,Cc:M,maj(y,S,b){let _=b<260;if(d.visible=_,!_)return;let E=S.x-y.x,C=S.z-y.z,R=Math.hypot(E,C)||1;for(let D of[v,g,M]){let O=D.userData.u.uRay.value,U=Math.min(R,O*.62+b*.35);D.userData.u.uC.value.set(y.x+E/R*U,y.z+C/R*U)}v.visible=b<60,M.visible=b<90}}}var ue=n=>{let t=parseInt(n.slice(1),16);return[(t>>16)/255,(t>>8&255)/255,(t&255)/255]},Ff=n=>()=>(n=n*16807%2147483647)/2147483647;function yx(){let n=[],t=[],e=[],i=[],s=[],r={tri(o,a,l,c,u=0,h,f){if(!h){let d=[a[0]-o[0],a[1]-o[1],a[2]-o[2]],v=[l[0]-o[0],l[1]-o[1],l[2]-o[2]];h=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]];let g=Math.hypot(...h)||1;h=h.map(m=>m/g)}let p=Array.isArray(h[0])?h:[h,h,h];[o,a,l].forEach((d,v)=>{n.push(...d),t.push(...p[v]),e.push(...c),i.push(u),s.push(...f?f[v]:[0,0])})},quad(o,a,l,c,u,h=0,f=[[0,0],[1,0],[1,1],[0,1]]){r.tri(o,a,l,u,h,null,[f[0],f[1],f[2]]),r.tri(o,l,c,u,h,null,[f[0],f[2],f[3]])},boite(o,a,l,c,u,h,f,p=0,d={}){let v=d.haut||f,g=d.kh??p,m=d.sans||"";m.includes("s")||r.quad([o,l,h],[a,l,h],[a,c,h],[o,c,h],f,p),m.includes("n")||r.quad([a,l,u],[o,l,u],[o,c,u],[a,c,u],f,p),m.includes("e")||r.quad([a,l,h],[a,l,u],[a,c,u],[a,c,h],f,p),m.includes("o")||r.quad([o,l,u],[o,l,h],[o,c,h],[o,c,u],f,p),m.includes("h")||r.quad([o,c,h],[a,c,h],[a,c,u],[o,c,u],v,g),d.dessous&&r.quad([o,l,u],[a,l,u],[a,l,h],[o,l,h],f,0)},mur(o,a,l,c,u,h=[],f=3){let p=Math.hypot(a[0]-o[0],a[1]-o[1]),d=(a[0]-o[0])/p,v=(a[1]-o[1])/p,g=-v,m=d,x=(S,b,_=0)=>[o[0]+d*S-g*_,b,o[1]+v*S-m*_],M=[...new Set([0,p,...h.flatMap(S=>[S.u0,S.u1])])].sort((S,b)=>S-b),y=[...new Set([l,c,...h.flatMap(S=>[S.y0,S.y1])])].sort((S,b)=>S-b);for(let S=0;S<M.length-1;S++)for(let b=0;b<y.length-1;b++){let _=(M[S]+M[S+1])/2,E=(y[b]+y[b+1])/2;h.some(C=>_>C.u0&&_<C.u1&&E>C.y0&&E<C.y1)||r.quad(x(M[S],y[b]),x(M[S+1],y[b]),x(M[S+1],y[b+1]),x(M[S],y[b+1]),u,f)}for(let S of h){let b=S.d??.28,_=S.bord||u.map(R=>R*.8),E=S.u1-S.u0,C=S.y1-S.y0;if(r.quad(x(S.u0,S.y0),x(S.u0,S.y0,b),x(S.u0,S.y1,b),x(S.u0,S.y1),_),r.quad(x(S.u1,S.y0,b),x(S.u1,S.y0),x(S.u1,S.y1),x(S.u1,S.y1,b),_),r.quad(x(S.u0,S.y0),x(S.u1,S.y0),x(S.u1,S.y0,b),x(S.u0,S.y0,b),_),r.quad(x(S.u0,S.y1,b),x(S.u1,S.y1,b),x(S.u1,S.y1),x(S.u0,S.y1),_),r.quad(x(S.u0,S.y0,b),x(S.u1,S.y0,b),x(S.u1,S.y1,b),x(S.u0,S.y1,b),S.col||[.3,.36,.44],S.k??4,[[0,0],[E,0],[E,C],[0,C]]),S.croix!==0){let R=S.croix||Math.max(1,Math.round(E/1.7)),D=S.trav??(C>2.4?Math.round(C/1.9):1),O=.055,U=S.cadre||[.93,.92,.9],z=(q,Y,G,Z)=>r.quad(x(q,G,b-.06),x(Y,G,b-.06),x(Y,Z,b-.06),x(q,Z,b-.06),U);for(let q=0;q<=R;q++){let Y=Math.min(S.u1-O,Math.max(S.u0+O,S.u0+E*q/R));z(Y-O,Y+O,S.y0,S.y1)}for(let q=0;q<=D;q++){let Y=Math.min(S.y1-O,Math.max(S.y0+O,S.y0+C*q/D));z(S.u0,S.u1,Y-O,Y+O)}}if(S.garde){let D=[.85,.87,.9],O=Math.round(E/1.2);r.quad(x(S.u0,S.y0+.95-.07,.05),x(S.u1,S.y0+.95-.07,.05),x(S.u1,S.y0+.95,.05),x(S.u0,S.y0+.95,.05),D);for(let U=0;U<=O;U++){let z=S.u0+.04+(E-.08)*U/O;r.quad(x(z-.03,S.y0,.05),x(z+.03,S.y0,.05),x(z+.03,S.y0+.95,.05),x(z-.03,S.y0+.95,.05),D)}}}},cyl(o,a,l,c,u,h,f,p=12,d=0,v=1){for(let g=0;g<p;g++){let m=g/p*6.2832,x=(g+1)/p*6.2832,M=(C,R,D)=>[o+Math.sin(C)*R,D,a+Math.cos(C)*R],y=C=>[Math.sin(C),(u-h)/(c-l)*.8,Math.cos(C)],S=M(m,u,l),b=M(x,u,l),_=M(x,h,c),E=M(m,h,c);r.tri(S,b,_,f,d,[y(m),y(x),y(x)]),r.tri(S,_,E,f,d,[y(m),y(x),y(m)]),v&&h>.01&&r.tri([o,c,a],E,_,f,d,[0,1,0])}},boule(o,a,l,c,u,h,f,p=12,d=0,v=0,g=3){let m=Math.max(5,p*.6|0),x=Ff(g),M=Array.from({length:(p+1)*(m+1)},()=>1+(x()-.5)*v),y=(S,b)=>{let _=S%p/p*6.2832,E=b/m*Math.PI,C=b===0||b===m?M[b]:M[b*p+S%p],R=Math.sin(E);return[[o+Math.sin(_)*R*c*C,a-Math.cos(E)*u*(b===0||b===m?1:C),l+Math.cos(_)*R*h*C],[Math.sin(_)*R/c,-Math.cos(E)/u,Math.cos(_)*R/h].map((D,O,U)=>D/Math.hypot(...U))]};for(let S=0;S<m;S++)for(let b=0;b<p;b++){let _=y(b,S),E=y(b+1,S),C=y(b+1,S+1),R=y(b,S+1);S&&r.tri(_[0],E[0],C[0],f,d,[_[1],E[1],C[1]]),S<m-1&&r.tri(_[0],C[0],R[0],f,d,[_[1],C[1],R[1]])}},marches(o,a,l,c,u,h,f,p){for(let d=0;d<f;d++){let v=l+(c-l)*d/f,g=l+(c-l)*(d+1)/f,m=h-(h-u)*d/f,x=(h-u)/f;r.quad([o,m,g],[a,m,g],[a,m,v],[o,m,v],p),r.quad([o,m-x,g],[a,m-x,g],[a,m,g],[o,m,g],p.map(M=>M*.62))}},lampe(o,a,l,c=1,u=0){let h=[.62,.64,.68];r.cyl(o,a,l,l+6.2,.11,.075,h,7),r.boite(o+Math.min(0,c*1.5)-.06,o+Math.max(0,c*1.5)+.06,l+6.12,l+6.24,a+Math.min(0,u*1.5)-.06,a+Math.max(0,u*1.5)+.06,h);let f=o+c*1.35,p=a+u*1.35;r.boite(f-.55,f+.55,l+6,l+6.13,p-.22,p+.22,[1,.97,.9],5)},cypres(o,a,l,c=8.4,u=1){r.cyl(o,a,l,l+1,.2,.16,[.34,.25,.19],6),r.boule(o,l+c*.54,a,1.32,c*.47,1.32,[.21,.31,.2],13,12,.24,u),r.boule(o,l+c*.36,a,1.5,c*.28,1.5,[.18,.28,.18],12,12,.3,u+7)},haie(o,a,l,c,u,h=1.05,f=1){r.boule(o,l+h*.5,a,c/2*1.12,h*.62,u/2*1.15,[.36,.5,.22],16,12,.1,f),r.boite(o-c/2*.93,o+c/2*.93,l,l+h*.92,a-u/2*.86,a+u/2*.86,[.34,.48,.21],12)},geo(){let o=new Le,a=(l,c,u)=>o.setAttribute(l,new he(c,u));return a("position",n,3),a("normal",t,3),a("teinte",e,3),a("sorte",i,1),a("uv2",s,2),o}};return r}var Mx=[[[845,790],[760,790],[700,810],[660,845],[620,900],[610,950],[640,1020],[670,1080],[665,1150],[690,1215],[760,1250],[830,1265],[890,1300],[940,1350],[985,1400]],[[660,845],[600,835],[520,828],[460,850],[415,900],[395,960],[385,1030],[430,1110],[465,1190],[465,1265],[520,1320],[590,1370],[650,1430],[700,1500],[740,1570],[800,1620],[860,1620],[920,1590],[960,1540],[985,1480],[985,1400]],[[1120,1150],[1120,1200],[1095,1270],[1050,1310],[1e3,1360],[985,1400]],[[1095,1270],[1130,1340],[1180,1410],[1220,1470],[1260,1530]]].map(n=>n.map(([t,e])=>[(t/8-144)*1.4678,(e/8-116)*1.4678]));function bx(n){let t=ue("#a39a97"),e=ue("#cbb0a3"),i=Ff(11),s=(a,l,c,u,h,f)=>{let p=(g,m,x)=>{let M=a+Math.sin(c)*m+Math.cos(c)*g,y=l+Math.cos(c)*m-Math.sin(c)*g;return[M,n.sol(M,y)+x,y]},d=[[-u,h],[u,h],[u,-h],[-u,-h]],v=f.map(g=>g*(.93+i()*.13));n.quad(...d.map(([g,m])=>p(g,m,.13)),v,0),d.forEach((g,m)=>{let x=d[(m+1)%4];n.quad(p(...g,-.1),p(...x,-.1),p(...x,.13),p(...g,.13),v.map(M=>M*.6))})};for(let a of Mx){let l=2;for(let c=0;c<a.length-1;c++){let[u,h]=[a[c],a[c+1]],f=Math.hypot(h[0]-u[0],h[1]-u[1]),p=Math.atan2(h[0]-u[0],h[1]-u[1]);for(;l<f;){let d=u[0]+(h[0]-u[0])*l/f,v=u[1]+(h[1]-u[1])*l/f;Math.hypot(d+30.6,v-86.6)>4.4&&Math.hypot(d+10.4,v-62.8)>4&&Math.hypot(d+90.3,v+15.2)>3.6&&s(d,v,p,1.55,1.42,t),l+=3.9}l-=f}}for(let[a,l]of[[-30.6,86.6],[-10.4,62.8]])for(let[c,u]of[[-1,-1],[1,-1],[1,1],[-1,1]])s(a+c*1.75,l+u*1.75,.6*0,1.68,1.68,e);let r=(a,l,c)=>{let u=n.sol(a,l);return n.cyl(a,l,u-.8,u+.35,c,c,ue("#8d8786"),26),u+.35},o=ue("#8f8680");{let c=r(-14.7,48.8,4.2);n.boule(-14.7+.5,c+1.5,48.8,1.7,1.7,1.5,o,14),n.boule(-14.7+.5,c+3.7,48.8+.1,1.35,1.2,1.2,o,14);for(let u of[-1,1])n.boule(-14.7+.5+u*.95,c+4.7,48.8,.45,.45,.3,o,9),n.boule(-14.7+.5+u*1.05,c+.5,48.8+1.3,.6,.55,.8,o,9);n.boule(-14.7+.5,c+3.5,48.8+1.2,.55,.42,.4,o.map(u=>u*1.1),9),n.boule(-14.7-2.4,c+.8,48.8+.6,.8,.8,.7,o,11),n.boule(-14.7-2.4,c+1.9,48.8+.6,.65,.6,.6,o,11)}{let c=r(4.5,51.3,4.4),u=ue("#77806f");for(let h of[-1,1])n.boule(4.5+h*1.1,c+.5,51.3+.4,.9,.5,.7,u,9);n.cyl(4.5,51.3,c,c+2.6,.85,.6,u,10),n.boule(4.5,c+3.2,51.3,.9,.8,.8,u,10),n.boite(4.5+.2,4.5+2.2,c+2.2,c+2.5,51.3-.2,51.3+.2,ue("#55504c"));for(let h=0;h<9;h++){let f=2.2+h*.28;n.boule(4.5+Math.sin(f)*4.1,c+.5,51.3+Math.cos(f)*4.1,.55,.55,.55,u.map(p=>p*.8),7)}}{let c=n.sol(-76.5,36),u=ue("#ea8aa6"),h=ue("#d56e90");n.boule(-76.5,c+3.6,36,3.4,3.3,4.6,u,18),n.boule(-76.5,c+4.3,36-4.4,2.1,2,1.8,u,14),n.cyl(-76.5,36-6.1,c+3.6,c+4.6,.8,.8,h,10);for(let f of[-1,1]){n.boule(-76.5+f*1.4,c+6.4,36-4.1,.75,.8,.35,h,8);for(let p of[-2.4,2.4])n.cyl(-76.5+f*1.7,36+p,c-.3,c+1.6,.75,.85,h,9)}n.boite(-76.5-.8,-76.5+.8,c+6.85,c+6.98,36-.3,36+.3,ue("#5a3040"))}{let c=n.sol(-58,78),u=ue("#8a7768"),h=9;for(let f=0;f<h;f++){let p=f/h*6.283,d=(v,g=0)=>{let m=4.4*(1-v*.84)**1*(1+.25*Math.sin(v*3.1));return[-58+Math.sin(p+g)*m,c+v*9.4,78+Math.cos(p+g)*m]};for(let v=0;v<6;v++){let g=d(v/6),m=d((v+1)/6),x=d(v/6,6.283/h),M=.1;n.quad([g[0]-M,g[1],g[2]],[g[0]+M,g[1],g[2]],[m[0]+M,m[1],m[2]],[m[0]-M,m[1],m[2]],u),n.quad([g[0],g[1],g[2]-M],[g[0],g[1],g[2]+M],[m[0],m[1],m[2]+M],[m[0],m[1],m[2]-M],u),v&&n.quad([g[0],g[1]-M,g[2]],[x[0],x[1]-M,x[2]],[x[0],x[1]+M,x[2]],[g[0],g[1]+M,g[2]],u)}}n.boite(-58-1.3,-58+1.3,c+9.2,c+11.8,78-1.3,78+1.3,ue("#4b474f")),n.boule(-58+3.6,c+6,78-1.5,1.7,.5,1.6,nu,9,0,.15,3),n.boule(-58-2.9,c+3.6,78+2.4,.5,2,1.4,nu,9,0,.15,4),n.boule(-58-2.4,c+1,78+3.6,1.3,.9,.7,nu,9,0,.15,5)}{let c=r(-38.6,102.9,5),u=[.36,.5,.24];n.haie(-38.6+1.7,102.9-1.4,c,3.4,1.1,1,3),n.haie(-38.6+1.7,102.9+1.5,c,3.4,1.1,1,4),n.haie(-38.6-2.3,102.9-.6,c,3,1.2,1,5),n.boule(-38.6,c+.5,102.9,.7,.6,.7,u,9,12,.1)}}var nu=[.93,.72,.13];function Sx(n){bx(n);let t=3.84,e=ue("#4a5584"),i=ue("#6d7580"),s=ue("#6c5aa2"),r=ue("#514482"),o=ue("#34345a"),a=ue("#cdb0a2"),l=ue("#b9a692"),c=ue("#ece5da"),u=ue("#e2b32c"),h=ue("#8d7722"),f=ue("#b1272e"),p=ue("#5a58b4"),d=[1,.82,.52],v=(N,X,$,j,ht=t)=>n.quad([N,ht,j],[X,ht,j],[X,ht,$],[N,ht,$],a,1);v(-56,41,-30,27.5),v(41,52,-30,20);let g=(N,X,$=-1.5,j=t)=>{let ht=Math.hypot(X[0]-N[0],X[1]-N[1]),St=(X[0]-N[0])/ht,Mt=(X[1]-N[1])/ht,pt=-Mt,Et=St,Wt=.36,Jt=(me,Ee,B)=>[N[0]+St*me-pt*B,Ee,N[1]+Mt*me-Et*B];n.quad(Jt(0,$,0),Jt(ht,$,0),Jt(ht,j+.5,0),Jt(0,j+.5,0),o,3),n.quad(Jt(0,j+.5,0),Jt(ht,j+.5,0),Jt(ht,j+.5,Wt),Jt(0,j+.5,Wt),ue("#8d86a4")),n.quad(Jt(ht,j,Wt),Jt(0,j,Wt),Jt(0,j+.5,Wt),Jt(ht,j+.5,Wt),ue("#5d5880"))};g([-56,27.5],[-15.2,27.5]),g([5.7,27.5],[41,27.5]),g([41,27.5],[41,20]),g([51.7,20],[52,20]),g([52,20],[52,-30]),g([-56,-30],[-56,27.5]),g([52,-30],[12,-30]),g([-24,-30],[-56,-30]);let m=ue("#cbbfb4"),x=[.8,.82,.86];n.marches(-15,5.5,27.5,32.7,0,t,13,m),n.marches(41.2,51.6,20,26,0,t,13,m);for(let N=0;N<11;N++){let X=t-N*t/11,$=-30-N*.5;n.quad([-24,X-t/11,$],[-24,X,$],[12,X,$],[12,X-t/11,$],m.map(j=>j*.65)),n.quad([12,X,$],[12,X,$+.5],[-24,X,$+.5],[-24,X,$],m)}let M=(N,X,$,j=.34)=>{let ht=[[X,-1],[$,-1],[$,.35],[X,t+.5]];for(let St of[0,1]){let Mt=N+St*j,pt=ht.map(([Et,Wt])=>[Mt,Wt,Et]);St?n.quad(pt[1],pt[0],pt[3],pt[2],o,3):n.quad(pt[0],pt[1],pt[2],pt[3],o,3)}n.quad([N,.35,$],[N+j,.35,$],[N+j,t+.5,X],[N,t+.5,X],ue("#8d86a4")),n.quad([N,-1,$],[N+j,-1,$],[N+j,.35,$],[N,.35,$],o,3)};M(-15.35,27.5,32.9),M(5.5,27.5,32.9),M(41,20,26.2,.2),M(51.6,20,26.2);for(let N of[0,1,2,3,4])n.cyl(-4.7,27.8+N*1.2,t-N*.89-.1,t-N*.89+1,.045,.045,x,6);n.quad([-4.76,t+.93,27.7],[-4.64,t+.93,27.7],[-4.64,t-2.72,32.7],[-4.76,t-2.72,32.7],x),v(-19,10,32.7,38.6,.1),v(-50,28,-87.5,-35.4,.09),v(52,59,-35.4,28,.1),v(28,59,-46,-35.4,.09),n.quad([5,.13,-53],[24,.13,-53],[24,.13,-83],[5,.13,-83],ue("#8f837c"),11),n.quad([-2.2,.13,-72],[5,.13,-72],[5,.13,-104],[-2.2,.13,-104],ue("#8f837c"),11);let y=(N,X,$,j,ht={})=>({u0:N,u1:X,y0:$,y1:j,...ht}),S=(N,X)=>X.map($=>({...$,u0:$.u0-N,u1:$.u1-N})),b=23.04,_=19.2;n.mur([-36.8,17.6],[-10.5,17.6],t,b,e,S(-36.8,[y(-35.9,-31.4,11.9,15,{d:2.2,k:3,col:ue("#5c6470"),croix:0,garde:1}),y(-25.9,-16.4,12.2,15.3,{d:2.2,k:3,col:ue("#5c6470"),croix:0,garde:1}),y(-36.3,-31.6,7.4,9.6,{k:5,col:d}),y(-31.2,-26.4,7.4,9.6,{k:5,col:d}),y(-30.8,-26.8,t+.02,6.9,{d:.5,k:4,croix:2,trav:1}),y(-21.3,-16.2,7.7,10.4,{k:5,col:d,croix:2})])),n.mur([-36.8,-17],[-36.8,17.6],t,b,e,[y(22,33.8,7.4,9.6,{k:5,col:d}),...[2,4.4,6.8].flatMap(N=>[8.5,12.4,16.2,19.6].map(X=>y(N,N+.9,X,X+1.3,{k:4,croix:1}))),...[27,30].flatMap(N=>[12,15,18].map(X=>y(N,N+.8,X,X+1.2,{k:4,croix:1}))),y(12,15.5,t+.02,7,{d:.5,croix:2})]),n.mur([-10.5,-17],[-36.8,-17],t,b,e,[y(1.2,24.8,t+.5,8.9,{k:5,col:d,d:.5}),...[2,7.5,13,18.5].flatMap(N=>[11.8,16.6].map(X=>y(N,N+3.4,X,X+2.3,{})))]),n.mur([-10.5,17.6],[-10.5,2],t,b,e,[y(3,7,16.4,18.8,{k:5,col:d})]),n.mur([-10.5,-12],[-10.5,-17],t,b,e),n.boite(-37.9,-25.7,10.25,10.72,17.6,19.6,f,0,{dessous:1}),n.boite(-38.8,-36.8,10.25,10.72,5,19.6,f,0,{dessous:1}),n.boite(-37.4,-9.8,9.4,9.85,-20.2,-17,f,0,{dessous:1}),n.mur([4.4,15.4],[36,15.4],t,_,i,S(4.4,[y(10.6,11.6,14.9,17.3,{k:5,col:d,croix:1}),y(12.8,13.8,14.9,17.3,{k:5,col:d,croix:1}),y(14.9,16,7,10.5,{croix:1}),y(17.4,18.5,7,10.5,{croix:1}),y(28.7,29.7,14.9,17.3,{k:5,col:d,croix:1}),y(31.8,35.4,t+.02,7.5,{d:.5,croix:2})])),n.mur([36,15.4],[36,-17],t,_,i,[y(1.2,6.4,t+.02,7.5,{d:.5,croix:3}),y(11.2,12.1,10.5,14.6,{croix:1}),y(13.6,14.5,10.5,14.6,{croix:1}),y(18,29,6.2,9.4,{k:5,col:d})]),n.mur([36,-17],[4.4,-17],t,_,i,[y(2,6.5,t+.02,7.4,{d:.5,croix:3}),...[14.5,18.5,22.5,26.5].flatMap(N=>[7.2,12.4].map(X=>y(N,N+2.4,X,X+2.9,{croix:2})))]),n.mur([4.4,2],[4.4,15.4],t,_,i,[y(5.5,9.5,12.6,15.6,{})]),n.mur([4.4,-17],[4.4,-12],t,_,i);let E={col:d,k:5,d:.4};n.mur([-10.5,2],[4.4,2],t,19.2,i.map(N=>N*.9),[y(.8,14.1,9.4,13.9,{...E}),y(.8,8.6,t+.02,8.2,{d:.5,k:4})]),n.mur([4.4,-12],[-10.5,-12],t,19.2,i.map(N=>N*.9),[y(1,13.9,t+.4,13.6,{...E})]),n.boite(-10.5,5.2,14.65,15.4,2,15.9,r,2,{haut:s,dessous:1}),n.boite(-10.5,2.6,14.7,15.2,-15.6,-12,c,0,{dessous:1}),n.boite(-10.5,4.4,19.2,19.7,-12,2,r,2,{haut:l,kh:0}),n.boite(-3.5,4.4,8.5,9,2,6.2,l,0,{dessous:1}),n.marches(1.2,4.2,6.2,14.2,t,9,15,m),n.quad([1.15,9.9,6.2],[1.25,9.9,6.2],[1.25,t+1,14.2],[1.15,t+1,14.2],x);for(let N=0;N<6;N++)n.cyl(1.2,6.4+N*1.5,8.6-N*.97,9.8-N*.97,.04,.04,x,5);let C=(N,X,$,j,ht,St,Mt,pt)=>{n.quad([N,ht,j],[X,ht,j],[X,ht,$],[N,ht,$],l,0);let Et=.55;for(let[Wt,Jt,me,Ee]of[[N,X,j-Et,j],[N,X,$,$+Et],[N,N+Et,$,j],[X-Et,X,$,j]])n.boite(Wt-pt*(Wt===N),Jt+pt*(Jt===X),Mt-.75,Mt+.25,me-pt*(me===$),Ee+pt*(Ee===j),St,0,{dessous:1})};C(-36.8,-10.5,-17,17.6,22.2,r,b,.35),C(4.4,36,-17,15.4,18.6,c,_,.12);let R=(N,X,$,j,ht,St,Mt)=>{n.boite(N-.3,X+.3,ht,ht+.55,$-.3,j+.3,c),n.quad([N,ht+.58,j],[X,ht+.58,j],[X,ht+.58,$],[N,ht+.58,$],[.42,.56,.66],4,[[0,0],[X-N,0],[X-N,j-$],[0,j-$]]);for(let pt=0;pt<=St;pt++){let Et=N+(X-N)*pt/St;n.boite(Et-.11,Et+.11,ht+.5,ht+.72,$,j,c)}for(let pt=0;pt<=Mt;pt++){let Et=$+(j-$)*pt/Mt;n.boite(N,X,ht+.5,ht+.71,Et-.11,Et+.11,c)}};R(-21.8,-11.6,-11.2,-5.6,22.2,3,1),R(8.2,18.8,-11.2,.4,18.6,3,3);let D=N=>25.2-.0814*N,O=[-38.6,-23.9,-9.5,7,21.6,38.2],U=[-17.8,-12.8,13.2,18],z=1.05,q=(N,X)=>X===1&&(N===1||N===3),Y=(N,X)=>N>=0&&X>=0&&N<5&&X<3&&!q(N,X);for(let N=0;N<5;N++)for(let X=0;X<3;X++){if(q(N,X))continue;let[$,j,ht,St]=[O[N],O[N+1],U[X],U[X+1]],Mt=D($),pt=D(j);n.quad([$,Mt,St],[j,pt,St],[j,pt,ht],[$,Mt,ht],s,2),n.quad([$,Mt-z,ht],[j,pt-z,ht],[j,pt-z,St],[$,Mt-z,St],r.map(Wt=>Wt*.85));let Et=r.map(Wt=>Wt*.72);Y(N,X+1)||n.quad([$,Mt-z,St],[j,pt-z,St],[j,pt,St],[$,Mt,St],Et),Y(N,X-1)||n.quad([j,pt-z,ht],[$,Mt-z,ht],[$,Mt,ht],[j,pt,ht],Et),Y(N+1,X)||n.quad([j,pt-z,St],[j,pt-z,ht],[j,pt,ht],[j,pt,St],Et),Y(N-1,X)||n.quad([$,Mt-z,ht],[$,Mt-z,St],[$,Mt,St],[$,Mt,ht],Et)}for(let[N,X,$]of[[-34.5,15,22.2],[-14,15.2,22.2],[-34.5,-14.6,22.2],[-14,-14.6,22.2],[6.6,13,18.6],[22.8,13.2,18.6],[33.6,13,18.6],[6.6,-14.6,18.6],[22.8,-14.6,18.6],[33.6,-14.6,18.6]])n.cyl(N,X,$,D(N)-z+.05,.32,.32,[.66,.68,.72],10);let G=(N,X,$,j,ht)=>{n.boite(N,X,-.2,ht,$,j,h,6),n.boite(N-.3,X+.3,ht,ht+.8,$-.3,j+.3,u,6,{dessous:1})};G(20.5,27,15.4,18.6,19.7),G(21.4,27,-21.6,-17,19.7),n.boite(33.4,40.4,10.9,11.55,7.6,19.4,u,0,{haut:c,dessous:1});for(let[N,X]of[[39.8,18.8],[39.8,8.4],[34.4,18.8]])n.cyl(N,X,t,10.95,.16,.16,c,8);let Z=[1,.28,.78],J=[.25,.85,1],K=(N,X,$,j,ht)=>n.boite(N,X,$,j,17.72,17.95,ht,8);n.boite(-23.6,-12.6,15.7,21.5,17.6,17.74,ue("#2b2d4d")),K(-23.3,-12.9,21.1,21.3,Z),K(-23.3,-12.9,15.9,16.1,Z),K(-23.3,-23.1,15.9,21.3,Z),K(-13.1,-12.9,15.9,21.3,Z);for(let[N,X]of[[0,3.4],[1,2.6],[2,3.8],[3,2.2],[4,3.1]])K(-21.9+N*1.75,-21.1+N*1.75,16.8,16.8+X,N%2?Z:J);K(-22.3,-13.8,16.5,16.65,J);let ut=(N,X,$,j,ht,St,Mt)=>{n.boite(N-.16,X+.16,$-.16,j+.16,ht,ht+.14,ue("#23242c")),n.quad([N,$,ht+.16],[X,$,ht+.16],[X,j,ht+.16],[N,j,ht+.16],St,Mt)};ut(6.4,10,5.9,12.4,15.4,[.92,.62,.35],9),ut(31.6,34.6,11.9,16.8,15.4,[.3,.8,.78],9),n.boite(36,36.2,12.9,18.6,-16.6,-4.6,ue("#23242c")),n.quad([36.22,13.1,-4.8],[36.22,13.1,-16.4],[36.22,18.4,-16.4],[36.22,18.4,-4.8],[.62,.32,.95],13),n.boite(-44,-36.8,t,7.5,-3,6.7,e,3),n.boite(-44.5,-36.8,7.5,7.95,-3.5,7.2,u,0,{haut:l,dessous:1});let Tt=(N,X,$,j)=>{n.quad([N,t+.1,j],[X,t+.1,j],[X,t+.1,$],[N,t+.1,$],ue("#6f9a2a"),7);for(let[ht,St,Mt,pt]of[[N-.25,X+.25,j,j+.25],[N-.25,X+.25,$-.25,$],[N-.25,N,$,j],[X,X+.25,$,j]])n.boite(ht,St,t,t+.28,Mt,pt,ue("#a98f82"))};Tt(37.6,47.6,-21,4),Tt(-53,-45.2,-13,5),n.haie(42,3,t+.1,8.6,1.5,1.3,3),n.haie(46.6,-6,t+.1,1.5,12,1.3,4),n.haie(42,-20,t+.1,8,1.4,1.3,5);for(let[N,X]of[[40.5,-3],[43,-7],[40.8,-11],[43.6,-14.5]])n.boite(N-.55,N+.55,t+.1,t+.42,X-.9,X+.9,[.93,.55,.18]),n.boite(N-.55,N+.55,t+.42,t+.95,X-.9,X-.72,[.93,.55,.18]);n.cyl(-48.5,-5,t,t+3,.34,.22,ue("#7a5b45"),8);for(let[N,X,$,j,ht]of[[0,5.4,0,2.7,1],[1.7,4.6,.8,1.9,2],[-1.6,4.7,.5,2,3],[.2,4.5,-1.7,1.9,4],[.3,6.8,.2,1.7,5]])n.boule(-48.5+N,t+X,-5+$,j,j*.82,j,ue("#c3a3a2"),13,12,.2,ht);[[-54.5,-7.5],[-54.3,15.5],[-41,25.8],[-23.2,25.9],[13,25.6],[27.4,25.1],[50,-12],[50,6],[-48,-27],[30,-27.5]].forEach(([N,X],$)=>n.cypres(N,X,t,8.1+$*37%10*.1,$+2)),n.cypres(56,49.2,0,8.4,21),n.cypres(55.6,9,0,8.2,22);for(let[N,X,$,j]of[[-55,25.6,1,0],[-18,25.6,0,-1],[8.6,25.6,0,-1],[36.4,25.2,0,-1],[50.8,9.4,-1,0],[50.8,-20,-1,0],[-55,-20,1,0]])n.lampe(N,X,t,$,j);n.lampe(55.5,36,0,-1,0),n.lampe(21.8,40,0,1,0);for(let[N,X,$]of[[-37,25.9,6],[-29,25.9,5],[18.8,25.9,5],[22.4,25.9,3],[-52.5,8.5,1.4]])n.haie(N,X,t,$,1.3,1,N|0||1);let Kt=(N,X,$)=>{n.cyl(N,X,$,$+.8,.1,.1,c,6),n.cyl(N,X,$+.8,$+.9,.85,.85,c,16);for(let j=0;j<4;j++)n.cyl(N+Math.sin(j*1.571)*1.35,X+Math.cos(j*1.571)*1.35,$,$+.48,.3,.3,c,9)};Kt(38.6,23.4,t),Kt(-9,22.6,t),Kt(30,22,t),Kt(-33,23,t);for(let[N,X]of[[-24,20.4],[-14,21],[12,18.6],[16,18.6]]){n.boite(N-1,N+1,t+.38,t+.5,X-.3,X+.3,ue("#a97c4f"));for(let $ of[-.8,.8])n.boite(N+$-.07,N+$+.07,t,t+.4,X-.25,X+.25,[.3,.3,.34])}let it=(N,X,$=40)=>Array.from({length:$+1},(j,ht)=>{let St=ht/$*6.2832,Mt=Math.cos(St),pt=Math.sin(St),Et=.62;return[-6.4+Math.sign(Mt)*Math.abs(Mt)**Et*N,-45+Math.sign(pt)*Math.abs(pt)**Et*X]}),ft=it(9.2,5.2),gt=it(8.4,4.4);for(let N=0;N<40;N++){let[X,$,j,ht]=[ft[N],ft[N+1],gt[N+1],gt[N]];n.quad([$[0],-.3,$[1]],[X[0],-.3,X[1]],[X[0],.75,X[1]],[$[0],.75,$[1]],ue("#a99a93"),3),n.quad([X[0],.75,X[1]],[ht[0],.75,ht[1]],[j[0],.75,j[1]],[$[0],.75,$[1]],c),n.tri([-6.4,.5,-45],[j[0],.5,j[1]],[ht[0],.5,ht[1]],ue("#3f9fae"),14,[0,1,0])}n.cyl(-6.4,-45,.2,1.5,1.7,1.2,ue("#8b8178"),10),n.boule(-6.4,2.6,-45,1.1,1.5,.8,ue("#c9bca8"),10,0,.3,6),n.boule(-5.5,3.9,-44.8,.8,.6,.55,ue("#c9bca8"),9,0,.25,9);let Lt=(N,X,$,j,ht,St=p,Mt=1.1)=>{n.quad([N,ht-.35,j],[X,ht-.35,j],[X,ht-.35,$],[N,ht-.35,$],St,2);for(let[Et,Wt,Jt,me]of[[N-Mt,X+Mt,j-1+Mt,j+Mt],[N-Mt,X+Mt,$-Mt,$+1-Mt],[N-Mt,N+1-Mt,$-Mt+1,j+Mt-1],[X-1+Mt,X+Mt,$-Mt+1,j+Mt-1]])n.boite(Et,Wt,ht-.75,ht,Jt,me,r,0,{dessous:1});n.quad([N-Mt,ht-.7,$-Mt],[X+Mt,ht-.7,$-Mt],[X+Mt,ht-.7,j+Mt],[N-Mt,ht-.7,j+Mt],r.map(Et=>Et*.7))},mt=(N,X,$,j,ht,St={})=>{n.mur([N,j],[X,j],-1,ht-.5,e,St.s),n.mur([X,j],[X,$],-1,ht-.5,e,St.e),n.mur([X,$],[N,$],-1,ht-.5,e,St.n),n.mur([N,$],[N,j],-1,ht-.5,e,St.o)},Yt=(N,X,$,j=1.1,ht=1.6)=>Array.from({length:N},(St,Mt)=>y(X*(Mt+.5)/N-j/2,X*(Mt+.5)/N+j/2,$,$+ht,{croix:1}));mt(-47,-26.8,-69.4,-34.8,11.4,{e:[y(3,6.4,.02,3.2,{d:.5,croix:2}),y(8.6,13.6,1,3.4,{k:5,col:d}),...Yt(7,34.6,6.6)],s:[y(4,9,1,3.4,{k:5,col:d}),...Yt(4,20.2,6.6)],o:Yt(7,34.6,6.6),n:[]}),Lt(-47,-26.8,-69.4,-34.8,11.6),R(-40.8,-33.4,-62,-47.4,11.2,1,3),mt(-43,-26.8,-83,-69.4,7.5,{e:[y(3.4,5.4,.02,3,{d:.4,croix:1}),...[1,7,9.4].map(N=>y(N,N+.9,2,5,{k:5,col:d,croix:1}))],n:Yt(3,16.2,2.2,2.4,2.4)}),Lt(-43,-26.8,-83,-70.5,7.7),n.boite(-26.8,-24.6,3.5,3.8,-75.6,-72.2,ue("#ef9db4"),0,{dessous:1}),G(-51.6,-46.9,-59.4,-54.4,14),G(-26.9,-22.6,-59.4,-54.4,14),n.cyl(-31,-76.8,7.4,9.6,.7,1.7,ue("#e8c48e"),14),[[0,1.7,1,.5,.68],[.1,1.45,.8,.94,.74],[0,1,.6,.98,.97]].reduce((N,[X,$,...j])=>(n.boule(-31+X,N+$*.5,-76.8,$,$*.72,$,j,14),N+$*.95),9.5),mt(4.6,18.2,-102,-88.2,5.2,{s:[y(2,6,.8,3.4,{k:5,col:d}),y(8,10,.02,3.2,{d:.4,croix:1})],o:Yt(2,13.8,1.4,2,1.8),e:Yt(2,13.8,1.4,2,1.8)}),Lt(4.6,18.2,-102,-88.2,5.5);let de=(N,X,$)=>{n.boite(N-.8,N+.8,$,$+1.2,X-.7,X+.7,ue("#a79f9b")),n.boite(N+.8,N+4.4,$+.5,$+1,X-.25,X+.25,[.93,.93,.95]),n.boite(N+3.9,N+4.4,$+.5,$+1,X-.25,X+2.4,[.93,.93,.95]),n.boite(N+1.6,N+2.1,$+.45,$+.95,X,X+2,[.93,.93,.95])};de(8.6,-92,5.2),n.quad([22,.09,52],[53,.09,52],[53,.09,29.4],[22,.09,29.4],ue("#8f837c"),11);for(let N=0;N<9;N++){let X=30.6+N*2.1;n.quad([24.5,.13,X+1.9],[32.6,.13,X+.25],[32.6,.13,X],[24.5,.13,X+1.65],[.94,.92,.88])}for(let N of[24.3,32.6])n.quad([N,.13,49.3],[N+.2,.13,49.3],[N+.2,.13,30.4],[N,.13,30.4],[.94,.92,.88]);v(52,58,28,75,.12),n.boite(20.7,21.1,-.5,1.5,28,51,o,3,{haut:c,kh:0}),n.boite(57.7,58,-.3,.55,56,75,o,3,{haut:ue("#8d86a4"),kh:0}),n.boite(57.7,58,-.3,.55,28,40,o,3,{haut:ue("#8d86a4"),kh:0});{let St=(Mt,pt=1)=>{let Et=-Math.PI*.02-Math.PI*(Mt/22)*1;return[33.5+Math.sin(Et)*8.2*pt,60.2+Math.cos(Et)*8.6*pt]};for(let Mt=0;Mt<22;Mt++){let[pt,Et,Wt,Jt]=[St(Mt),St(Mt+1),St(Mt+1,.955),St(Mt,.955)],me=2.2;n.quad([Et[0],-.4,Et[1]],[pt[0],-.4,pt[1]],[pt[0],me,pt[1]],[Et[0],me,Et[1]],e,3),n.quad([pt[0],me,pt[1]],[Jt[0],me,Jt[1]],[Wt[0],me,Wt[1]],[Et[0],me,Et[1]],c),n.quad([Jt[0],.1,Jt[1]],[Wt[0],.1,Wt[1]],[Wt[0],me,Wt[1]],[Jt[0],me,Jt[1]],c.map(Ee=>Ee*.85)),n.tri([33.5,.14,60.2],[Wt[0],.14,Wt[1]],[Jt[0],.14,Jt[1]],l,10,[0,1,0])}n.quad([33.5,.14,60.2+8.6*.955],[40.2,.14,60.2+8.6*.955],[40.2,.14,60.2-8.6*.955],[33.5,.14,60.2-8.6*.955],l,10)}n.cyl(32.6,57,.1,.9,1.5,1.7,ue("#7b6a5c"),11),n.boule(32.6,1.7,57,1.35,.9,1.35,[.97,.56,.12],14,0,.06,3),n.cyl(32.6,57,2.4,2.9,.5,.1,[.98,.78,.25],9),mt(40.6,52.6,56,71.8,5.6,{e:[y(5.6,10.2,.02,3.3,{d:.45,croix:3}),y(1.6,2.6,1.8,3,{k:5,col:d,croix:1}),y(13,14,1.8,3,{k:5,col:d,croix:1})],s:[y(1.6,2.8,2,3.2,{k:5,col:d,croix:1}),y(9,10.2,2,3.2,{k:5,col:d,croix:1})],o:Yt(3,15.8,1.8)}),Lt(40.6,52.6,56,71.8,6),de(44,60.5,5.7)}var Ex={br:[{f:Sx,px:1154,py:956,base:23,c:[-12,-2],r:124,h:30}]};function Of({U:n,COM:t,sur:e,enM:i,tel:s,logiciel:r,R:o,gene:a,doux:l,k:c}){let u=new Qe,h=[],f=r||s?1024:2048,p=new Wn({side:Ze});p.colorWrite=!1;for(let v of Ex[c]||[]){let g=yx(),[m,x]=i(v.px,v.py);g.sol=(q,Y)=>e(m+q,x+Y)-v.base,v.f(g);let M=g.geo();M.translate(m,v.base,x),M.computeBoundingSphere();let y=q=>new On(q,q,{depthTexture:new gi(q,q,jn),generateMipmaps:!1,minFilter:Ve,magFilter:Ve}),S=y(f),b=y(f/2),_=()=>new Sr(-v.r,v.r,v.r,-v.r,1,600),E=_(),C=_(),R=new I(m+v.c[0],v.base+6,x+v.c[1]),D={...n,tO:{value:S.depthTexture},tT:{value:b.depthTexture},mO:{value:new ye},mT:{value:new ye},uB:{value:v.base},uPx:{value:1/f}},O=new Ie(M,new He({uniforms:D,defines:r?{}:s?{FIN:1,PETIT:1}:{FIN:1},side:Ze,alphaToCoverage:l,vertexShader:"attribute vec3 teinte;attribute float sorte;attribute vec2 uv2;varying vec3 vC,vN,vP;varying float vS;varying vec2 vQ;void main(){vP=position;vC=teinte;vN=normal;vS=sorte;vQ=uv2;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:t+a+`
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
for(int i=0;i<N;i++){float a=a0+float(i)*2.4,r=(.6+float(i)*float(i)*.13*(10./float(N)))/${(2*v.r).toFixed(1)};float h=(z-texture2D(tT,s+vec2(cos(a),sin(a))*r).r)*599.;o+=clamp(h/(r*${(2*v.r).toFixed(1)}+.8),0.,1.);}return 1.-.78*o/float(N);}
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
float so=max(dot(n,uSol),0.),om=so>0.?ombre(vP,dot(vN,n)<0.?-normalize(vN):normalize(vN),d):0.,ci=ciel(vP,n)*(.66+.34*n.y);so*=om;
so+=.30*(1.-abs(n.y))*(.35+.65*ci)+.10*max(-n.y,0.);vec3 r=lum(c,so,ci);
if(s==4.||s==14.){vec3 rf=reflect(-v,n);float fr=.10+.80*pow(1.-max(dot(n,v),0.),3.);vec3 sk=mix(uBrume,uHaut,sqrt(clamp(rf.y,0.,1.)));sk*=.75+.35*smoothstep(-.2,.5,rf.y);
if(s==14.){float o=texture2D(tN,vP.xz*.10+uT*.02).r-.5;r*=1.+o*.5;r=mix(r,sk,fr*.6);r+=uSolC*smoothstep(.30,.42,o+texture2D(tN,vP.xz*.17-uT*.015).g-.5)*.5*om;}
else{vec3 de=lum(c*.55,so*.6+.05,ci*.8);r=mix(de,sk,clamp(fr+.22,0.,.92)*(.4+.6*ci));r+=.10*smoothstep(.04,.0,abs(fract((vQ.x+vQ.y)*.23)-.5)-.10);r+=uSolC*pow(max(dot(rf,uSol),0.),180.)*om*1.2;float al=n.y>.6?.12:.95;r=mix(r,vec3(1.,.78,.42),uNuit*al*.75);}}
else if(s==5.){vec3 a=vC*mix(1.,1.12,uNuit)*(.80+.26*smoothstep(0.,2.6,vQ.y)+g2*.12);r=mix(r,a,mix(.72,.95,uNuit));r+=.10*pow(1.-max(dot(n,v),0.),3.);}
else if(s==8.){r=vC*(.92+.35*uNuit)+.18;}
else if(s==13.){vec2 q=vQ;float a=atan(q.y-.5,q.x-.4),l=length((q-vec2(.4,.5))*vec2(2.,1.));vec3 k=mix(vec3(.16,.05,.34),vC,smoothstep(.9,.1,l));k+=vec3(.9,.45,1.)*pow(.5+.5*sin(a*5.+l*9.),6.)*smoothstep(.8,.1,l)*.6;r=mix(r,k*(.85+.4*uNuit),.85);}
else if(br>0.){vec3 h=normalize(uSol+v);r+=uSolC*pow(max(dot(n,h),0.),26.)*so*br;}
r=min(r,vec3(1.));gl_FragColor=vec4(loin(r,d),op);}`}));O.frustumCulled=!0,u.add(O);let U=new Ls,z=new Ie(M,p);z.matrixAutoUpdate=!1,z.frustumCulled=!1,U.add(z),C.up.set(0,0,-1),C.position.set(R.x,R.y+200,R.z),C.lookAt(R),C.updateMatrixWorld(),D.mT.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),h.push({rs:S,rh:b,cs:E,ch:C,ce:R,sc:U,u:D,dit:new I})}let d=(v,g,m)=>{o.setRenderTarget(v),o.clear(),o.render(g,m),o.setRenderTarget(null)};return{g:u,nb:h.length,maj(){for(let v of h){if(v.dit.distanceToSquared(n.uSol.value)<1e-6)continue;let g=v.dit.lengthSq()===0;v.dit.copy(n.uSol.value),v.cs.position.copy(v.ce).addScaledVector(v.dit,300),v.cs.lookAt(v.ce),v.cs.updateMatrixWorld(),v.u.mO.value.multiplyMatrices(v.cs.projectionMatrix,v.cs.matrixWorldInverse),g&&d(v.rh,v.sc,v.ch),d(v.rs,v.sc,v.cs)}},jette(){for(let v of h)v.rs.dispose(),v.rh.dispose(),v.rs.depthTexture.dispose(),v.rh.depthTexture.dispose();p.dispose()}}}Re.enabled=!1;var zf={jour:{s:["#fff1d8",1.75],c:["#a9c4ea",.72],te:[1,1,1],az:2.35,el:.82,brume:"#cfe3f5",haut:"#5b9be0",sol:"#fff6e2",nuit:0,dens:2e-4},soir:{s:["#ffb070",2.35],c:["#9583c0",.8],te:[.98,.74,.7],az:3.75,el:.17,brume:"#f2b59a",haut:"#5a5596",sol:"#ffd0a0",nuit:.1,dens:24e-5},nuit:{s:["#9fb8ff",.95],c:["#4458a0",.85],te:[.24,.31,.58],az:2.6,el:.62,brume:"#1d2c5e",haut:"#070d26",sol:"#b9caff",nuit:1,dens:24e-5}},Ws=`uniform vec3 uBrume,uMer,uSolC,uSol;uniform float uT,uDens;uniform sampler2D tN;varying vec3 vP;
vec3 loin(vec3 c,float d){float x=d*uDens;return mix(c,uBrume,1.-exp(-x*sqrt(x)));}
vec3 vague(vec3 c,float d,vec3 v){
#ifdef FIN
vec2 q=vP.xz;float t=uT;vec2 q2=mat2(.8,-.6,.6,.8)*q;float a=mix(texture2D(tN,q*.0062+vec2(t*.006,t*.004)).r+texture2D(tN,q2*.021-vec2(t*.011,-t*.007)).g,texture2D(tN,q2*.00173+t*.001).r+texture2D(tN,q*.00091).g,smoothstep(500.,2200.,d))-1.;a*=1.-.5*smoothstep(900.,3000.,d);float k=1.-smoothstep(300.,3600.,d)*.75;c*=1.+a*.42*k;vec3 r=reflect(-uSol,normalize(vec3(a*.55,1.,a*.4)));float s=max(dot(r,v),0.);c+=uSolC*(pow(s,40.)*.5+smoothstep(.34,.6,a)*.12*(1.-smoothstep(250.,1100.,d)))*k;
#endif
return c;}`,Tx=18,Bf=null;function wx(n,t){let e=Math.round(Math.sqrt(t.H.length)),i=t.M,s=2048*i,r=s/e,o=t.H,a=-1.5,l=t.tel,c=(A,L)=>{let H=Math.max(0,Math.min(e-1.001,(A+s/2)/r-.5)),W=Math.max(0,Math.min(e-1.001,(L+s/2)/r-.5)),V=H|0,Q=W|0,ot=H-V,dt=W-Q;return(o[Q*e+V]*(1-ot)+o[Q*e+V+1]*ot)*(1-dt)+(o[(Q+1)*e+V]*(1-ot)+o[(Q+1)*e+V+1]*ot)*dt},u=(A,L)=>Math.max(c(A,L),a),h=(A,L)=>[(A-1024)*i,(L-1024)*i],f=!1,p=Bf||"";if(!p){let A=document.createElement("canvas").getContext("webgl2");if(!A)throw new Error("webgl");let L=A.getExtension("WEBGL_debug_renderer_info");p=Bf=String(A.getParameter(L?L.UNMASKED_RENDERER_WEBGL:A.RENDERER)),A.getExtension("WEBGL_lose_context")?.loseContext()}f=t.leger??/swiftshader|llvmpipe|software|basic render/i.test(p);let d=new jl({antialias:!f&&!l,powerPreference:"high-performance",stencil:!1}),v=f?.62:Math.min(devicePixelRatio||1,l?1.5:1.25),g=v;d.setPixelRatio(g),d.outputColorSpace=Is,d.domElement.className="c3d",n.append(d.domElement);let m=!1;d.domElement.addEventListener("webglcontextlost",A=>{A.preventDefault(),m||(bi=!1,t.perdu?.())});let x=new Ls,M=new Un(46,1,2,12e3),y=new _o,S=f?{}:{FIN:1},b={uBrume:{value:new pe},uHaut:{value:new pe},uMer:{value:new pe},uSolC:{value:new pe},uSol:{value:new I},uT:{value:0},uDens:{value:2e-4},uNuit:{value:0},uTe:{value:new I(1,1,1)},uVoir:{value:1},uCible:{value:new I},uL:{value:s},tC:{value:null},tN:{value:null},tF:{value:null},tD:{value:null},tL:{value:null},uSo:{value:new I},uCi:{value:new I},uMat:{value:0}};if(!f)for(let[A,L]of[["tN",t.grain],["tF",t.feuilles],["tD",t.detail]])b[A].value=y.load(L,H=>{H.wrapS=H.wrapT=us,H.generateMipmaps=!0,H.anisotropy=4,se()});let _=new Qe,E=64,C=e/E,R=[];{let A=(V,Q)=>o[Math.min(e-1,Math.max(0,Q))*e+Math.min(e-1,Math.max(0,V))],L=E+1,H={},W=V=>{if(H[V])return H[V];let Q=[],ot=(At,qt,Dt,Gt)=>Q.push(At,qt,Dt,qt,Gt,Dt);for(let At=0;At<E;At+=V)for(let qt=0;qt<E;qt+=V){let Dt=At*L+qt;ot(Dt,Dt+V*L,Dt+V,Dt+V*L+V)}let dt=L*L;for(let At=0;At<4;At++)for(let qt=0;qt<E;qt+=V){let Dt=$e=>At===0?$e:At===1?E*L+$e:At===2?$e*L:$e*L+E,Gt=Dt(qt),Ke=Dt(qt+V),Be=dt+At*L+qt,dn=Be+V;At===0||At===3?ot(Gt,Ke,Be,dn):ot(Ke,Gt,dn,Be)}return H[V]=new _n(new Uint16Array(Q),1)};for(let V=0;V<C;V++)for(let Q=0;Q<C;Q++){let ot=-1e9,dt=1e9;for(let De=0;De<=E;De+=2)for(let ci=0;ci<=E;ci+=2){let Xo=A(Q*E+ci,V*E+De);ot=Math.max(ot,Xo),dt=Math.min(dt,Xo)}let At=new Float32Array((L*L+4*L)*3),qt=new Int8Array((L*L+4*L)*3),Dt=De=>(De+.5)*r-s/2,Gt=0,Ke=(De,ci,Xo)=>{let Ts=Q*E+De,Ys=V*E+ci,au=(A(Ts-1,Ys)-A(Ts+1,Ys))/(2*r),lu=(A(Ts,Ys-1)-A(Ts,Ys+1))/(2*r),fc=126/Math.hypot(au,1,lu);At[Gt]=Dt(Ts)-(Ts>e-1,0),At[Gt+1]=A(Ts,Ys)-Xo,At[Gt+2]=Dt(Ys),qt[Gt]=au*fc,qt[Gt+1]=fc,qt[Gt+2]=lu*fc,Gt+=3};for(let De=0;De<=E;De++)for(let ci=0;ci<=E;ci++)Ke(ci,De,0);let Be=Math.min(22,4+(ot-dt)*.3);for(let De=0;De<=E;De++)Ke(De,0,Be);for(let De=0;De<=E;De++)Ke(De,E,Be);for(let De=0;De<=E;De++)Ke(0,De,Be);for(let De=0;De<=E;De++)Ke(E,De,Be);let dn=new Le;dn.setAttribute("position",new _n(At,3)),dn.setAttribute("normal",new _n(qt,3,!0));let $e=[Dt(Q*E+32),(ot+dt)/2,Dt(V*E+32)];dn.boundingSphere=new Pn(new I(...$e),Math.hypot(r*33,r*33,(ot-dt)/2+Be)),dn.setIndex(W(8));let rn=new Ie(dn,null);rn.matrixAutoUpdate=!1,_.add(rn),R.push({q:rn,c:$e,p:8,plat:ot-dt<.02})}_.userData.range=V=>{let Q=(f?.1:l?.45:1)*(i<1?.8:1);for(let ot of R){let dt=Math.hypot(V.x-ot.c[0],(V.y-ot.c[1])*.8,V.z-ot.c[2]),At=ot.plat?32:dt<330*Q?1:dt<760*Q?2:dt<2300*Q?4:8;f?At=Math.max(At,8):l&&(At=Math.max(At,2)),At!==ot.p&&(ot.p=At,ot.q.geometry.setIndex(W(At)))}}}let D=t.mat&&!f?t.mat:null,O={...b},U=new He({uniforms:O,defines:D?l?{FIN:1,MAT:1,LEGER:1}:{FIN:1,MAT:1}:S,vertexShader:"varying vec3 vP,vN;varying vec2 vU;uniform float uL;void main(){vP=position;vN=normal;vU=vec2(position.x/uL+.5,.5-position.z/uL);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:Ws+`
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
gl_FragColor=vec4(loin(c,d),1.);}`});if(_.traverse(A=>{A.isMesh&&(A.material=U)}),x.add(_),D){let A=H=>({value:new I(...H)}),L=t.palette;Object.assign(O,{tS1:{value:null},tS2:{value:null},tB:{value:null},tI:{value:null},tA:{value:null},tMa:{value:null},tCo:{value:null},tRe:{value:null},tMc:{value:null},uPN:A(L.neige),uPS:A(L.sable),uPT:A(L.terre),uPR:A(L.roche),uPD:A(L.dalle),uPG:A(L.route)})}let z=new Ie(new Os(18e3,18e3).rotateX(-Math.PI/2),new He({uniforms:b,defines:S,vertexShader:"varying vec3 vP;void main(){vP=position+vec3(0.,-1.9,0.);gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}",fragmentShader:Ws+"void main(){vec3 e=cameraPosition-vP;float d=length(e);vec3 c=vague(uMer,d,e/d);gl_FragColor=vec4(mix(loin(c,d),uBrume,smoothstep(2200.,7600.,d)),1.);}"}));z.renderOrder=1,z.frustumCulled=!1,x.add(z);let q=new Ie(new ds(9e3,24,14),new He({uniforms:b,defines:S,side:Sn,depthWrite:!1,vertexShader:"varying vec3 vP;void main(){vP=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:Ws+`uniform vec3 uHaut;uniform float uNuit;
void main(){vec3 d=normalize(vP);float y=max(d.y,0.);vec3 c=mix(uBrume,uHaut,sqrt(y));float s=max(dot(d,uSol),0.);c+=uSolC*(pow(s,700.)*.9+pow(s,16.)*.12);
#ifdef FIN
if(d.y>.03){vec2 q=d.xz/(d.y+.14);float n=smoothstep(.5,.78,texture2D(tN,q*.055+uT*.0004).b*.6+texture2D(tN,q*.16+uT*.0007).r*.4);c=mix(c,mix(uBrume,vec3(1.),.35*(1.-uNuit)),n*.5*smoothstep(.03,.22,d.y)*(1.-uNuit*.7));if(uNuit>.5){vec2 g=q*46.,f=fract(g)-.5;float e=fract(sin(dot(floor(g),vec2(12.9,78.2)))*43758.5);c+=vec3(.85,.92,1.)*step(.985,e)*smoothstep(.3,0.,length(f))*(1.-n);}}
#endif
gl_FragColor=vec4(c,1.);}`}));q.frustumCulled=!1,q.renderOrder=2,x.add(q);let Y=null,G=0,Z={},J=A=>new Promise((L,H)=>{let W=zf[A],V=++G,Q=dt=>{if(V!==G)return L();Y=A,Jt(A);for(let[At,[qt,Dt]]of[["uSo",W.s],["uCi",W.c]]){let Gt=new pe(qt).convertSRGBToLinear();b[At].value.set(Gt.r*Dt,Gt.g*Dt,Gt.b*Dt)}b.tC.value=dt,b.uBrume.value.set(W.brume),b.uHaut.value.set(W.haut),b.uSolC.value.set(W.sol),b.uMer.value.set(t.mers[A]),b.uNuit.value=W.nuit,b.uDens.value=W.dens,b.uTe.value.set(...W.te),b.uSol.value.set(Math.sin(W.az)*Math.cos(W.el),Math.sin(W.el),Math.cos(W.az)*Math.cos(W.el)),se(),L()};if(Z[A])return Q(Z[A]);let ot=dt=>{dt.anisotropy=f?1:Math.min(8,d.capabilities.getMaxAnisotropy()),dt.generateMipmaps=!0,dt.minFilter=Kn,Z[A]?.dispose(),Z[A]=dt,d.initTexture(dt)};!B&&A!=="jour"&&!l&&!f&&y.load(t.img("jour"),dt=>{ke(dt.image),dt.dispose(),se()}),y.load(t.img(A),dt=>{A==="jour"&&ke(dt.image),ot(dt),Q(dt),!f&&!l&&d.capabilities.maxTextureSize>=8192&&y.load(t.img(A+"-hd"),At=>{ot(At),Y===A&&(b.tC.value=At,se())})},void 0,()=>H(new Error("image")))}),K={},ut=f?90:170,Tt={coffre:0,c100:1,baril:2,camion:3,cuve:4},Kt=null;y.load(t.icones,A=>{A.generateMipmaps=!0,A.minFilter=Kn,Kt=A;for(let L in K)K[L]&&(K[L].i.material.uniforms.tI.value=A);se()});let it=A=>{let L=new Le,H=[],W=[];for(let[V,Q]of A){let ot=V.toNonIndexed(),dt=ot.attributes.normal,At=new pe(Q);H.push(...ot.attributes.position.array);for(let qt=0;qt<dt.count;qt++){let Dt=.62+.42*Math.max(0,dt.getX(qt)*.45+dt.getY(qt)*.8+dt.getZ(qt)*.38);W.push(At.r*Dt,At.g*Dt,At.b*Dt)}}return L.setAttribute("position",new he(H,3)),L.setAttribute("color",new he(W,3)),L},ft=(A,L,H,W,V,Q)=>new Ci(A,L,H).translate(W,V,Q),gt=(A,L,H,W=10)=>new _i(A,A,L,W).translate(0,H,0),Lt=(A,L)=>[[ft(1.5,.62,.95,0,.31,0),A],[new _i(.475,.475,1.5,8,1,!1,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2).translate(0,.62,0),A],[ft(.14,.72,1.03,-.5,.34,0),L],[ft(.14,.72,1.03,.5,.34,0),L],[ft(.3,.34,.1,0,.6,.5),L]],mt={coffre:()=>Lt("#b5762c","#ffd34d"),c100:()=>Lt("#e0a22a","#fff3bd"),baril:()=>[[gt(.5,1.3,.65),"#2f7fd0"],[gt(.55,.13,.3),"#8fe6ff"],[gt(.55,.13,1),"#8fe6ff"]],camion:()=>[[new _i(.6,.6,2.6,10).rotateZ(Math.PI/2).translate(-.3,1,0),"#1fa9c4"],[ft(.9,1.1,1.2,1.5,.8,0),"#dff9ff"],[ft(3.6,.3,1,.1,.35,0),"#4b5a66"]],cuve:()=>[[gt(1,2,1,12),"#2fb79a"],[gt(1.08,.2,1.9,12),"#c9ffe9"]]};function Yt(A,L){if(K[A]&&(x.remove(K[A].g),K[A].g.traverse(qt=>{qt.geometry?.dispose(),qt.material?.dispose()}),K[A]=null),!L.length)return;let H=new Qe,W=[],V=[],Q=new Float32Array(L.length*3);L.forEach(([qt,Dt,Gt],Ke)=>{let[Be,dn]=h(qt,Dt),$e=u(Be,dn),rn=Gt==null?null:Gt-$e-(t.biais||0),De=rn==null?$e:$e+Math.max(0,rn);W.push([Be,De,dn,rn]),Q.set([Be,De+.8,dn],Ke*3),rn>3&&V.push(Be,$e,dn,Be,De,dn)});let ot=new Le().setAttribute("position",new _n(Q,3)).setAttribute("rang",new _n(Float32Array.from(L,(qt,Dt)=>Dt),1)),dt=new io(ot,new He({uniforms:{...b,tI:{value:Kt},uR:{value:Tt[A]},uE:{value:g},uS:{value:-1},uP:{value:ut}},vertexShader:"attribute float rang;uniform float uE,uS,uP;varying float vD;void main(){float d=distance(position,cameraPosition);vD=d;float s=mix(7.,27.,1.-smoothstep(170.,1050.,d))*(1.-smoothstep(1250.,1900.,d))*(1.+.45*step(abs(rang-uS),.4));gl_PointSize=s*uE;if(d<uP)gl_Position=vec4(2.,2.,2.,1.);else{vec3 v=(cameraPosition-position)/d;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);vec4 q=projectionMatrix*viewMatrix*vec4(position+v*min(45.,d*.4),1.);gl_Position.z=q.z/q.w*gl_Position.w;}}",fragmentShader:"uniform sampler2D tI;uniform float uR;varying float vD;void main(){vec4 c=texture2D(tI,vec2((uR+gl_PointCoord.x)/6.,1.-gl_PointCoord.y));if(c.a<.45)discard;gl_FragColor=vec4(c.rgb,1.);}"}));dt.frustumCulled=!1,dt.renderOrder=3,H.add(dt);let At=new Ri(it(mt[A]()),new Wn({vertexColors:!0}),Math.min(L.length,160));At.count=0,At.frustumCulled=!1,H.add(At),V.length&&H.add(new no(new Le().setAttribute("position",new he(V,3)),new yr({color:"#ffe9a8",transparent:!0,opacity:.5}))),x.add(H),K[A]={g:H,m:At,i:dt,P:W},de.set(1e9,0,0),se()}let de=new I(1e9,0,0),N=new ye,X=new qe,$=new I,j=new I,ht=new I(0,1,0),St=()=>{if(!(de.distanceToSquared(M.position)<36)){de.copy(M.position);for(let A in K){let L=K[A];if(!L)continue;let H=0;for(let W=0;W<L.P.length&&H<L.m.instanceMatrix.count;W++){let V=L.P[W],Q=Math.hypot(V[0]-de.x,V[1]-de.y,V[2]-de.z);Q>ut+8||(N.compose(j.set(V[0],V[1],V[2]),X.setFromAxisAngle(ht,W*2.4%6.28),$.setScalar(Math.max(1.25,Q*.0125))),L.m.setMatrixAt(H++,N))}L.m.count=H,L.m.instanceMatrix.needsUpdate=!0}}},Mt=(A,L,H,W)=>{L.wrapS=L.wrapT=H?us:ni,W&&(L.format=Qi),L.generateMipmaps=!0,L.minFilter=Kn,L.anisotropy=l?2:Math.min(8,d.capabilities.getMaxAnisotropy()),O[A].value=L,d.initTexture(L)},pt=(A,L)=>{let H=A.image,W=H.naturalWidth||H.width,V=H.naturalHeight||H.height;if(!l||Math.max(W,V)<=L)return A;let Q=document.createElement("canvas"),ot=L/Math.max(W,V);Q.width=Math.round(W*ot),Q.height=Math.round(V*ot);let dt=Q.getContext("2d");return dt.imageSmoothingQuality="high",dt.drawImage(H,0,0,Q.width,Q.height),A.image=Q,A.needsUpdate=!0,A},Et=(A,L,H,W=4096)=>V=>new Promise((Q,ot)=>y.load(V,dt=>{Mt(A,pt(dt,W),L,H),Q()},void 0,ot)),Wt={},Jt=A=>{if(!D)return;let L=H=>{Y===A&&(b.tL.value=H,O.pretM&&(b.uMat.value=1),se())};if(Wt[A])return L(Wt[A]);b.uMat.value=0,y.load(D.soleil(A),H=>{pt(H,2048),H.format=Qi,H.generateMipmaps=!0,H.minFilter=Kn,H.anisotropy=4,d.initTexture(H),Wt[A]=H,L(H)},void 0,()=>{})},me=(A,L)=>new Promise((H,W)=>{let V=new Image;V.onload=()=>{try{let Q=V.height/2,ot=l?Q/2:Q,dt=new Uint8Array(ot*ot*4*8),At=document.createElement("canvas");At.width=At.height=ot;let qt=At.getContext("2d",{willReadFrequently:!0});qt.imageSmoothingQuality="high";for(let Gt=0;Gt<8;Gt++)qt.drawImage(V,Gt%4*Q,Math.floor(Gt/4)*Q,Q,Q,0,0,ot,ot),dt.set(qt.getImageData(0,0,ot,ot).data,Gt*ot*ot*4);let Dt=new Ds(dt,ot,ot,8);Dt.format=Qn,Dt.wrapS=Dt.wrapT=us,Dt.minFilter=Kn,Dt.magFilter=bn,Dt.generateMipmaps=!0,Dt.anisotropy=l?2:Math.min(8,d.capabilities.getMaxAnisotropy()),Dt.needsUpdate=!0,d.initTexture(Dt),Dt.image.data=null,O[A].value=Dt,H()}catch(Q){W(Q)}},V.onerror=()=>W(new Error(L)),V.src=L});D&&Promise.all([Et("tS1",0,0,1024)(D.sol1),Et("tS2",0,0,1024)(D.sol2),Et("tB",0,1)(D.bord),Et("tI")(D.teinte),Et("tA",0,1,1024)(D.creux),Et("tMa",1)(D.a),me("tCo",D.b),me("tRe",D.r),Et("tMc",1,1)(D.c)]).then(()=>{O.pretM=!0,b.tL.value&&(b.uMat.value=1,se())}).catch(A=>console.warn("mati\xE8res",A));let Ee=null,B=null,ke=A=>{if(B||l||f)return;let L=document.createElement("canvas");L.width=L.height=1024;let H=L.getContext("2d",{willReadFrequently:!0});H.drawImage(A,0,0,1024,1024),B=H.getImageData(0,0,1024,1024).data},we=(A,L)=>{if(!B)return null;let H=Math.round((A/s+.5)*1024),W=Math.round((L/s+.5)*1024);if(H<0||W<0||H>1023||W>1023)return null;let V=(W*1024+H)*4,Q=B[V]/255,ot=B[V+1]/255,dt=B[V+2]/255;return ot>.22&&ot>dt*1.45&&ot>Q*.93&&c(A,L)>.4?[Q*1.12,ot*1.14,dt*1.05]:null},Te=null,Rt=Rf({U:b,COM:Ws,sur:u,enM:h,tel:l,logiciel:f,M:i}),Ae=null;function ee(A){if(Ae&&(x.remove(Ae.g),Ae.g.traverse(Q=>{Q.geometry?.dispose(),Q.material?.dispose()}),Ae=null),!A)return se();let L=new Qe,H=Rt.arbres(A.arbres);L.add(H.g,Rt.batiments(A.bat)),Te?.jette(),Te=Of({U:b,COM:Ws,sur:u,enM:h,tel:l,logiciel:f,R:d,gene:Rt.gene,doux:Rt.doux,k:t.k}),L.add(Te.g);let W=A.obj?Lf({U:b,COM:Ws,sur:u,enM:h,tel:l,logiciel:f},A.obj):null;W&&L.add(W.g);let V=D?Ee||(Ee=Uf({COM:Ws,UT:O,H:o,N:e,L:s,tel:l})):null;V&&L.add(V.g),x.add(L),Ae={g:L,sobre(){H.sobre(),W?.sobre(),V&&(L.remove(V.g),V.g.traverse(Q=>{Q.geometry?.dispose(),Q.material?.dispose()}),V=Ee=null)},maj:Q=>{H.maj(Q),Te?.maj(),W?.maj(Q),V&&(V.maj(Q,ne.target,Q.y-u(Q.x,Q.z)),O.pretM||(V.g.visible=!1))}},qo&&Ae.sobre(),se()}let ae=new Map,P=[],T=(A,L)=>{se();for(let W of ae.get(A)||[])x.remove(W),W.geometry.dispose(),P.splice(P.indexOf(W.material),1),W.material.dispose();if(ae.delete(A),!L?.length)return;let H=[];for(let{p:W,c:V,l:Q=4,dash:ot,o:dt=1,c2:At}of L){if(W.length<2)continue;let qt=new Nr,Dt=new pe(V),Gt=new pe(At||V);qt.setPositions(W.flat()),qt.setColors(W.flatMap((dn,$e)=>{let rn=Dt.clone().lerp(Gt,$e/(W.length-1));return[rn.r,rn.g,rn.b]}));let Ke=new Ms({linewidth:Q,vertexColors:!0,transparent:dt<1,opacity:dt,dashed:!!ot,dashSize:14,gapSize:10});Ke.resolution.set(n.clientWidth,n.clientHeight);let Be=new cc(qt,Ke);ot&&Be.computeLineDistances(),Be.renderOrder=4,x.add(Be),H.push(Be),P.push(Ke)}ae.set(A,H)},tt=(A,L=2.2)=>{let H=[];for(let W=0;W<A.length-1;W++){let[V,Q]=h(...A[W]),[ot,dt]=h(...A[W+1]),At=Math.max(1,Math.min(200,Math.ceil(Math.hypot(ot-V,dt-Q)/9)));for(let qt=W?1:0;qt<=At;qt++){let Dt=V+(ot-V)*qt/At,Gt=Q+(dt-Q)*qt/At;H.push([Dt,u(Dt,Gt)+L,Gt])}}return H},yt=new ao(.55,1.1,3,8),ct=(()=>{let A=[[0,.05],[.28,.05],[.345,.1],[.36,.19],[.31,.55],[.29,.95],[.315,1.18],[.3,1.29],[.23,1.37],[.11,1.405],[0,1.41]].map(V=>new Xt(...V)),L=new po(new co(A).getPoints(26),22).toNonIndexed(),H=new ds(.325,22,16).translate(0,1.86,0).toNonIndexed(),W=new Le;for(let V of["position","normal"])W.setAttribute(V,new he([...L.attributes[V].array,...H.attributes[V].array],3));return W})(),Ct=(()=>{let A=[],L=(...V)=>{for(let[Q,ot]of V)A.push(Q,.13,ot)};for(let V=0;V<40;V++){let Q=V/40*6.2832,ot=(V+1)/40*6.2832,dt=(At,qt)=>[Math.sin(At)*qt,Math.cos(At)*qt];L(dt(Q,.7),dt(Q,.88),dt(ot,.88)),L(dt(Q,.7),dt(ot,.88),dt(ot,.7))}L([-.34,1],[0,1.42],[.34,1]);let W=new Le;return W.setAttribute("position",new he(A,3)),W})(),Pt=new lo(1,24).rotateX(-Math.PI/2).translate(0,.1,0),at=new He({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 q;void main(){float d=length(q);gl_FragColor=vec4(0.,0.,.03,.42*smoothstep(1.,.25,d));}",polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),lt=new _i(.045,.045,1,6).translate(0,-.5,0),It=()=>{let A=new Qe,L={value:new pe},H=new He({uniforms:{uK:L,uSol:b.uSol,uNuit:b.uNuit},vertexShader:"varying vec3 n,p;void main(){vec4 w=modelMatrix*vec4(position,1.);p=w.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:"uniform vec3 uK,uSol;uniform float uNuit;varying vec3 n,p;void main(){vec3 N=normalize(n),v=normalize(cameraPosition-p);float w=max(dot(N,uSol)*.75+.25,0.),r=pow(1.-max(dot(N,v),0.),3.),s=pow(max(dot(normalize(uSol+v),N),0.),46.);vec3 c=uK*mix(.60+.10*N.y+.52*w,.95,uNuit*.6);gl_FragColor=vec4(c+mix(uK,vec3(1.),.6)*r*.55+vec3(.38)*s,1.);}"}),W=new Wn({transparent:!0,opacity:.34,depthFunc:fr,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-90}),V=new Wn({transparent:!0,opacity:.95,side:Ze,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),Q=new Ie(ct,H),ot=new Ie(ct,W),dt=new Ie(Ct,V),At=new Ie(Pt,at);At.scale.set(.95,1,.95),At.renderOrder=3,dt.renderOrder=4,ot.renderOrder=6;let qt=new Ie(lt,new Wn({transparent:!0,opacity:.55,depthWrite:!1}));return qt.visible=!1,qt.renderOrder=4,A.add(At,ot,Q,dt,qt),A.userData={h:dt,x:ot,f:qt,col:Dt=>{qt.material.color.set(Dt),L.value.set(Dt),W.color.set(Dt),V.color.set(Dt)}},A.visible=!1,x.add(A),A},Vt=(()=>{let A=new Qe,L=new Ie(new ds(3.4,12,6,0,6.29,0,1.15).scale(1.5,.7,.8),new Wn({color:"#ff7ab8",side:Ze}));return L.position.y=2.6,A.add(L,new Ie(yt,new Wn({color:"#fff"}))),A.userData.v=L,A.visible=!1,x.add(A),A})(),F=(()=>{let A=new Qe,L=(H,W,V,Q=0)=>{let ot=new Ie(H,new Wn({color:W}));ot.position.set(Q,V,0),A.add(ot)};return L(new Ci(9,4,4),"#3d63d8",0),L(new Ci(9.2,1,4.2),"#dff1ff",.8),L(new ds(6.5,14,10).scale(1,1.1,1),"#5cb8ff",13),L(new _i(.2,.2,6,5),"#fff",5,2.6),L(new _i(.2,.2,6,5),"#fff",5,-2.6),A.visible=!1,x.add(A),A})(),rt=new Ie(new _i(1,1,1,96,1,!0),new He({transparent:!0,depthWrite:!1,side:Ze,vertexShader:"varying float vY;void main(){vY=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float vY;void main(){gl_FragColor=vec4(.66,.4,1.,.5*pow(1.-vY,1.6)+.05);}"}));rt.visible=!1,rt.renderOrder=5,x.add(rt);let vt=document.createElement("div");vt.className="e3d",n.append(vt);let wt=[],Ut=1,kt=0,re=(A,L)=>{se();let H=[];Ut=1,wt=wt.filter(W=>W.g!==A?!0:(W.el.remove(),!1));for(let{t:W,x:V,y:Q,z:ot,k:dt,clic:At,h:qt=0}of L){let Dt=document.createElement(At?"button":"div");Dt.className=dt||"",Dt.textContent=W,Dt.style.opacity=0,Dt.style.touchAction="none",Dt.addEventListener("wheel",Gt=>{Gt.preventDefault(),d.domElement.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,deltaX:Gt.deltaX,deltaY:Gt.deltaY,deltaMode:Gt.deltaMode,clientX:Gt.clientX,clientY:Gt.clientY,ctrlKey:Gt.ctrlKey}))},{passive:!1}),At&&(Dt.onclick=Gt=>{Gt.stopPropagation(),Gt.detail||At()},Dt.onpointerdown=Gt=>{if(Gt.pointerType==="touch"?!Gt.isPrimary:Gt.button>2)return;Gt.preventDefault();let Ke=Gt.clientX,Be=Gt.clientY;d.domElement.dispatchEvent(new PointerEvent("pointerdown",{bubbles:!0,cancelable:!0,pointerId:Gt.pointerId,pointerType:Gt.pointerType,isPrimary:Gt.isPrimary,button:Gt.button,buttons:Gt.buttons,clientX:Ke,clientY:Be,pageX:Gt.pageX,pageY:Gt.pageY}));let $e=rn=>{rn.pointerId===Gt.pointerId&&(removeEventListener("pointerup",$e,!0),removeEventListener("pointercancel",$e,!0),rn.type==="pointerup"&&!Gt.button&&Math.hypot(rn.clientX-Ke,rn.clientY-Be)<6&&setTimeout(At,0))};addEventListener("pointerup",$e,!0),addEventListener("pointercancel",$e,!0)}),vt.append(Dt),wt.push({g:A,el:Dt,p:new I(V,(Q??u(V,ot))+qt,ot),w:0,v:!0,o:0}),H.push(wt.at(-1))}return H},_t=new I,be=A=>{let L=M.position;for(let H=2;H<18;H++){let W=H/20,V=L.x+(A.x-L.x)*W,Q=L.y+(A.y-L.y)*W,ot=L.z+(A.z-L.z)*W;if(c(V,ot)>Q+3)return!1}return!0},Qt=A=>{let L=os,H=hc,W=[],V=Ut||A-kt>160;if(V&&(kt=A),Ut)for(let Q of wt)Q.w||(Q.w=Q.el.offsetWidth||60);Ut=0;for(let Q of wt){_t.copy(Q.p).project(M);let ot=M.position.distanceTo(Q.p),dt=_t.z<1&&Math.abs(_t.x)<1.1&&Math.abs(_t.y)<1.1,At=Math.round((_t.x+1)/2*L),qt=Math.round((1-_t.y)/2*H);V&&(Q.v=ot>1700||dt&&be(Q.p));let Dt=dt&&Q.v&&(Q.g!=="villes"||ot>(on!=null||Dn?330:120)&&!W.some(Gt=>Math.abs(Gt[0]-At)<(Gt[2]+Q.w)/2&&Math.abs(Gt[1]-qt)<20));Dt&&Q.g==="villes"&&W.push([At,qt,Q.w]),Dt!==Q.o&&(Q.o=Dt,Q.el.style.opacity=Dt?1:0,Q.el.style.pointerEvents=Dt?"":"none"),Dt&&(Q.el.style.transform=`translate(${At}px,${qt}px) translate(-50%,-100%) scale(${Math.max(.72,Math.min(1.25,900/ot)).toFixed(2)})`)}},Bt=-1e9,Me=performance.now(),se=()=>{Bt=performance.now()},ne=new sc(M,d.domElement);ne.enableDamping=!0,ne.dampingFactor=.12,ne.maxPolarAngle=1.5,ne.minDistance=14,ne.maxDistance=3600,ne.zoomToCursor=!0,ne.screenSpacePanning=!1,ne.zoomSpeed=1.5;let Or=new I;ne.addEventListener("change",()=>{Or.distanceTo(M.position)>M.position.distanceTo(ne.target)*9e-4&&(Bt=performance.now()),Or.copy(M.position)});let tn=new Set,Xe={t:1},en="libre",on=null,nn=0,yi=0,Bi=()=>{on!=null&&(on=null,ne.zoomToCursor=!0,t.lache?.())},zi=(A,L,H=1.4)=>{Xe.t=0,Xe.d=H,Xe.p0=M.position.clone(),Xe.c0=ne.target.clone(),Xe.p1=A,Xe.c1=L,se()},Ss=A=>{let L=s/3006,[H,W]=t.centre?h(...t.centre):[0,80],V=new I(H,0,W),Q=new I(H-420*L,1420*L,W+1980*L);en="libre",b.uVoir.value=1,ne.enabled=!0,Bi(),A?zi(Q,V,A):(M.position.copy(Q),ne.target.copy(V))};Ss();let Bo=(A,L,H=330)=>{Bi();let[W,V]=h(A,L),Q=u(W,V),ot=Math.atan2(M.position.x-W,M.position.z-V);en="libre",b.uVoir.value=1,ne.enabled=!0;let dt=W+Math.sin(ot)*H,At=V+Math.cos(ot)*H;zi(new I(dt,Math.max(Q+H*.62,u(dt,At)+25),At),new I(W,Q,V))},zo=(A,L=1.2)=>{let H=A.map(At=>{let[qt,Dt]=h(At[0],At[1]);return new I(qt,At[2]??u(qt,Dt),Dt)}),W=new I;for(let At of H)W.add(At);W.divideScalar(H.length);let V=24;for(let At of H)V=Math.max(V,At.distanceTo(W));V=Math.min(V,230);let Q=H.length>1?W.clone().sub(H[0]):ne.target.clone().sub(M.position);Q.y=0,Q.length()<3&&Q.subVectors(ne.target,M.position).setY(0),Q.length()<1&&Q.set(0,0,-1),Q.normalize();let ot=(M.aspect<1?3.4:2.05)*V,dt=null;for(let At of[.5,-.5,.95,-.95,1.5,-1.5]){let qt=Q.clone().applyAxisAngle(ht,At),Dt=W.clone().addScaledVector(qt,-ot*.86);Dt.y=Math.max(W.y+ot*.62,u(Dt.x,Dt.z)+12);let Gt=0;for(let Be of H){let dn=1;for(let $e=1;$e<16;$e++){let rn=$e/17,De=Dt.x+(Be.x-Dt.x)*rn,ci=Dt.z+(Be.z-Dt.z)*rn;if(c(De,ci)>Dt.y+(Be.y+2-Dt.y)*rn+1){dn=0;break}}Gt+=dn}let Ke=Gt/H.length-Math.abs(At)*.06;(!dt||Ke>dt[0])&&(dt=[Ke,Dt])}en="libre",b.uVoir.value=1,ne.enabled=!0,Bi(),zi(dt[1],W,L)},ns=(A,L)=>{let H=u(A,L)+2.4,W=ne.target.clone().sub(M.position);nn=Math.atan2(W.x,W.z),yi=-.04,Bi(),en="sol",b.uVoir.value=0,ne.enabled=!1,zi(new I(A,H,L),new I(A+Math.sin(nn)*40,H,L+Math.cos(nn)*40),1.1),t.surMode?.(en)},Ho=()=>{if(en!=="sol")return;en="libre",b.uVoir.value=1;let A=M.position,L=160;ne.enabled=!0,zi(new I(A.x-Math.sin(nn)*L,A.y+95,A.z-Math.cos(nn)*L),A.clone(),.9),t.surMode?.(en)},Br=new Bs,ko=(A,L)=>{let H=d.domElement.getBoundingClientRect();Br.setFromCamera(new Xt((A-H.left)/H.width*2-1,1-(L-H.top)/H.height*2),M);let W=Br.ray,V=new I,Q=dt=>V.copy(W.origin).addScaledVector(W.direction,dt),ot=0;for(let dt=2;dt<6e3;dt+=Math.max(2,dt*.012)){if(Q(dt),V.y<u(V.x,V.z)){let At=ot,qt=dt;for(let Dt=0;Dt<14;Dt++){let Gt=(At+qt)/2;Q(Gt),V.y<u(V.x,V.z)?qt=Gt:At=Gt}return Q(qt),Math.abs(V.x)<s/2&&Math.abs(V.z)<s/2?V.clone():null}ot=dt}return null},is=null,hn=null,ss={t:0,x:0,y:0},Gn=null,w=(A,L)=>{let H=d.domElement.getBoundingClientRect(),W=H.width,V=H.height,Q=M.position,ot=l?26:17,dt=null;for(let At in K){let qt=K[At];if(!(!qt||!qt.g.visible))for(let Dt=0;Dt<qt.P.length;Dt++){let Gt=qt.P[Dt],Ke=Math.hypot(Gt[0]-Q.x,Gt[1]-Q.y,Gt[2]-Q.z);if(Ke>1300||(_t.set(Gt[0],Gt[1]+.6,Gt[2]).project(M),_t.z>1))continue;let Be=Math.hypot((_t.x+1)/2*W-(A-H.left),(1-_t.y)/2*V-(L-H.top));Be<ot&&(ot=Be,dt={k:At,i:Dt,p:Gt,d:Ke})}}return dt},k=(A,L)=>{let H=w(A,L);(H?.k!==is?.k||H?.i!==is?.i)&&(is&&K[is.k]&&(K[is.k].i.material.uniforms.uS.value=-1),H&&(K[H.k].i.material.uniforms.uS.value=H.i),is=H,d.domElement.style.cursor=H?"pointer":"",se()),t.surObjet?.(H,A,L)},st={pointerdown:A=>{se(),Gn=null,hn={x:A.clientX,y:A.clientY,m:0,id:A.pointerId,y0:nn,i0:yi,b:A.button},Xe.t<1&&en!=="sol"&&(Xe.t=1),en==="sol"&&d.domElement.setPointerCapture(A.pointerId)},pointermove:A=>{if(hn){se(),hn.m=Math.max(hn.m,Math.hypot(A.clientX-hn.x,A.clientY-hn.y)),en==="sol"&&hn.id===A.pointerId&&(nn=hn.y0+(A.clientX-hn.x)*.0042,yi=Math.max(-1.2,Math.min(1.2,hn.i0+(A.clientY-hn.y)*.0035))),hn.m>5&&(t.surObjet?.(null),en==="libre"&&hn.b===0&&!A.shiftKey&&!A.ctrlKey&&Bi());return}A.pointerType!=="touch"&&(Gn=[A.clientX,A.clientY],t.dort?.()&&se())},pointerup:A=>{let L=hn;if(hn=null,L&&L.m<14&&A.pointerType==="touch"){let H=performance.now();if(H-ss.t<340&&Math.hypot(A.clientX-ss.x,A.clientY-ss.y)<36)return ss.t=0,st.dblclick(A);ss={t:H,x:A.clientX,y:A.clientY}}L&&L.m<6&&k(A.clientX,A.clientY)},pointerleave:()=>{Gn=null,hn||t.surObjet?.(null)},dblclick:A=>{if(A.type==="dblclick"&&ss.t)return;let L=ko(A.clientX,A.clientY);L&&ns(L.x,L.z)},wheel:()=>{se(),Xe.t<1&&(Xe.t=1)}};for(let A in st)d.domElement.addEventListener(A,st[A],{passive:!0});let et={KeyW:"av",KeyZ:"av",ArrowUp:"av",KeyS:"ar",ArrowDown:"ar",KeyA:"ga",KeyQ:"ga",ArrowLeft:"ga",KeyD:"dr",ArrowRight:"dr",KeyE:"ha",Space:"ha",KeyC:"ba",ShiftLeft:"vi"},nt=A=>({z:"av",w:"av",s:"ar",q:"ga",a:"ga",d:"dr",e:"ha"})[A.key.toLowerCase()]||et[A.code],Ft=A=>{if(!bi||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)||A.ctrlKey||A.metaKey||!d.domElement.offsetParent)return;if(A.key==="Escape")return Ho();let L=nt(A);L&&(A.preventDefault(),tn.add(L),se())},jt=A=>tn.delete(nt(A)),Ot=()=>tn.clear();addEventListener("keydown",Ft),addEventListener("keyup",jt),addEventListener("blur",Ot);let zt=null,ie=A=>{if(zt=A,F.visible=Vt.visible=!1,!A){T("drop"),re("drop",[]);return}let L=A.bus.map(([V,Q])=>{let[ot,dt]=h(V,Q);return[ot,A.alt,dt]}),H=A.vol.map(([V,Q,ot])=>{let[dt,At]=h(V,Q);return[dt,ot,At]});zt.B=L,zt.J=H;let W=H.at(-1);T("drop",[{p:L,c:"#ffffff",l:2.4,dash:1,o:.8},{p:H,c:"#ff7ab8",c2:"#7cc4ff",l:6},{p:[W,[W[0],W[1]+60,W[2]]],c:"#ffffff",l:2,o:.5}]),re("drop",[{t:`Saute \xE0 ${A.cpt}`,k:"e3p",x:H[0][0],y:H[0][1],z:H[0][2],h:12},{t:"Ton spot",k:"e3p",x:W[0],y:W[1],z:W[2],h:8},...A.ouvre?[{t:"La glider s'ouvre",k:"e3p",x:A.ouvre[0],y:A.ouvre[1],z:A.ouvre[2],h:6}]:[]])},oe=(A,L,H)=>{let W=(A.length-1)*Math.max(0,Math.min(1,L)),V=Math.min(A.length-2,W|0),Q=W-V;return H.set(A[V][0]+(A[V+1][0]-A[V][0])*Q,A[V][1]+(A[V+1][1]-A[V][1])*Q,A[V][2]+(A[V+1][2]-A[V][2])*Q)},te=new I,Zt=new I,ve=!1,Fe=null,Pe=null,_e=null,sn=-1,$t=150,gn=null,le=[],Hi=A=>{se(),_e=A,sn=-1;for(let L of le)L.visible=!1;if(on=null,!A){T("jeu");return}for(A.T=A.j.map(L=>L.p.map(([H,W,V,Q])=>{let[ot,dt]=h(W,V);return[H,ot,Math.max(Q-.95,c(ot,dt)-.2),dt]})),T("jeu");le.length<A.T.length;)le.push(It());A.T.forEach((L,H)=>{un(H,A.j[H].c,!A.j[H].muet)})},un=(A,L,H)=>{let W=le[A];W&&(W.userData.col(L),W.userData.h.visible=W.userData.x.visible=!!H)},ki=(A,L,H)=>{if(!A.length||L<A[0][0]||L>A.at(-1)[0]+2)return null;let W=0,V=A.length-1;for(;V-W>1;){let dt=W+V>>1;A[dt][0]<=L?W=dt:V=dt}let Q=Math.max(0,Math.min(1,(L-A[W][0])/(A[V][0]-A[W][0]||1))),ot=A[V][0]-A[W][0]>14?0:Q;return H.set(A[W][1]+(A[V][1]-A[W][1])*ot,A[W][2]+(A[V][2]-A[W][2])*ot,A[W][3]+(A[V][3]-A[W][3])*ot)},Mi=A=>{if(!_e||A===sn)return;sn=A,se();let L=[];_e.T.forEach((H,W)=>{if(!_e.j[W].muet){let V=ki(H,A,te);V&&L.push([V.x,V.z])}}),_e.T.forEach((H,W)=>{let V=ki(H,A,te);if(V&&_e.j[W].muet&&!gn?.has(W)&&!L.some(Q=>(Q[0]-V.x)**2+(Q[1]-V.z)**2<$t*$t)&&(V=null),le[W].visible=!!V,V){le[W].position.copy(V);let Q=V.x,ot=V.z,dt=ki(H,A+1,te);dt&&Math.hypot(dt.x-Q,dt.z-ot)>.8&&(le[W].rotation.y=Math.atan2(dt.x-Q,dt.z-ot))}})},Vi=(A,L,H)=>{let W=le[A],[V,Q]=h(L,H);W?.visible&&(W.rotation.y=Math.atan2(V-W.position.x,Q-W.position.z))},Ce=(A,L)=>{$t=A,gn=L?new Set(L):null,sn=-1},an=(A,L=70)=>{_e&&T("jeu",_e.T.flatMap((H,W)=>{if(_e.j[W].muet)return[];let V=[];for(let ot of H)ot[0]>=A-L&&ot[0]<=A&&V.push([ot[1],ot[2]+1.6,ot[3]]);let Q=ki(H,A,te);return Q&&V.push([Q.x,Q.y+1.6,Q.z]),V.length>1?[{p:V,c:_e.j[W].c,l:3.4,o:.8}]:[]}))},Dn=!1,Oe=0,Ye=0,ti=(A,L)=>{A===Oe&&L===Ye||(Oe=A,Ye=L,os=0,se())},bi=!0,rs=0,os=0,hc=0,Hf=performance.now(),iu=0,kf=()=>{let A=n.clientWidth,L=n.clientHeight;if(!(!A||A===os&&L===hc)){os=A,hc=L,d.setSize(A,L);for(let H in K)K[H]&&(K[H].i.material.uniforms.uE.value=g);M.aspect=A/L,M.fov=A<L?62:46,Oe||Ye?M.setViewOffset(A,L,A*Oe,L*Ye,A,L):M.clearViewOffset(),M.updateProjectionMatrix();for(let H of P)H.resolution.set(A,L);Ut=1}};function Vo(){let A=performance.now(),L=Math.min(.1,(A-Me)/1e3);if(Me=A,kf(),t.calme?.()||(b.uT.value+=L),Xe.t<1){Xe.t=Math.min(1,Xe.t+L/Xe.d);let H=Xe.t<.5?4*Xe.t**3:1-(-2*Xe.t+2)**3/2;M.position.lerpVectors(Xe.p0,Xe.p1,H),ne.target.lerpVectors(Xe.c0,Xe.c1,H);let W=u(M.position.x,M.position.z)+2;en!=="sol"&&M.position.y<W&&(M.position.y=W),M.lookAt(ne.target),se()}else if(en==="sol"){let H=(tn.has("vi")?26:9)*L,W=(tn.has("av")?1:0)-(tn.has("ar")?1:0),V=(tn.has("dr")?1:0)-(tn.has("ga")?1:0);M.position.x+=(Math.sin(nn)*W-Math.cos(nn)*V)*H,M.position.z+=(Math.cos(nn)*W+Math.sin(nn)*V)*H;let Q=u(M.position.x,M.position.z)+2.4;M.position.y+=(Q-M.position.y)*Math.min(1,L*9),ne.target.set(M.position.x+Math.sin(nn)*Math.cos(yi)*40,M.position.y+Math.sin(yi)*40,M.position.z+Math.cos(nn)*Math.cos(yi)*40),M.lookAt(ne.target),tn.size&&se()}else{if(tn.size){Bi(),se(),te.subVectors(ne.target,M.position);let H=te.length();te.y=0,te.normalize(),Zt.set(-te.z,0,te.x);let W=Math.max(30,H*.9)*(tn.has("vi")?2.4:1)*L,V=new I;tn.has("av")&&V.addScaledVector(te,W),tn.has("ar")&&V.addScaledVector(te,-W),tn.has("dr")&&V.addScaledVector(Zt,W),tn.has("ga")&&V.addScaledVector(Zt,-W),tn.has("ha")&&(V.y+=W*.7),tn.has("ba")&&(V.y-=W*.7),M.position.add(V),ne.target.add(V)}if(_e&&ve&&on!=null&&le[on]?.visible){let H=le[on].position,W=Pe?Math.atan2(Pe[0]-H.x,Pe[1]-H.z):le[on].rotation.y;Fe==null&&(Fe=W);let V=(W-Fe)%6.2832;V>Math.PI&&(V-=6.2832),V<-Math.PI&&(V+=6.2832),Fe+=V*Math.min(1,L*2.6);let Q=9.5,ot=Math.sin(Fe),dt=Math.cos(Fe),At=1.5;Zt.set(H.x-ot*Q+dt*-At,H.y+4.1,H.z-dt*Q+ot*At),Zt.y=Math.max(Zt.y,u(Zt.x,Zt.z)+2.2);let qt=Math.min(1,L*7);M.position.lerp(Zt,qt),te.set(H.x+ot*9+dt*-At,H.y+1.7,H.z+dt*9+ot*At),ne.target.lerp(te,Math.min(1,L*9)),M.lookAt(ne.target),se()}else _e&&on!=null&&le[on]?.visible&&(te.copy(le[on].position).sub(ne.target).multiplyScalar(Math.min(1,L*5)),ne.target.add(te),M.position.add(te));if(!(_e&&ve&&on!=null)){let H=s*.46;ne.target.x=Math.max(-H,Math.min(H,ne.target.x)),ne.target.z=Math.max(-H,Math.min(H,ne.target.z)),ne.update();let W=u(M.position.x,M.position.z)+3;M.position.y<W&&(M.position.y=W)}}if(zt){let H=zt,W=H.tb,V=(A-Hf)/1e3%(Math.max(W,H.tj+H.tv)+1.6),Q=V/W,ot=(V-H.tj)/H.tv;F.visible=Q<=1,F.visible&&(oe(H.B,Q,F.position),oe(H.B,Math.min(1,Q+.01),te),F.lookAt(te),F.rotateY(Math.PI/2)),Vt.visible=ot>=0&&ot<=1.05,Vt.visible&&(oe(H.J,ot,Vt.position),oe(H.J,Math.min(1,ot+.01),te),te.y=Vt.position.y,te.distanceTo(Vt.position)>.1&&Vt.lookAt(te),Vt.userData.v.visible=ot>H.o,Vt.scale.setScalar(Math.max(1,M.position.distanceTo(Vt.position)*.0052))),F.scale.setScalar(Math.max(1,M.position.distanceTo(F.position)*.0022))}if(_e)for(let H=0;H<_e.T.length;H++){let W=le[H];if(W.visible){let V=Math.max(1,Math.min(_e.j[H].muet?6:9,M.position.distanceTo(W.position)*.0085)),Q=W.position.y-u(W.position.x,W.position.z),ot=W.userData.f;W.scale.setScalar(V),(ot.visible=Q>1.6)&&(ot.scale.y=Q/V)}}b.uCible.value.copy(ne.target),en!=="sol"&&(b.uVoir.value=Dn||on!=null?2:1),Gn&&!hn&&A-Bt>60&&(k(...Gn),Gn=null),St(),_.userData.range(M.position),Ae?.g.visible&&Ae.maj(M.position),d.render(x,M),Qt(A),iu++}let qs=0,Go=0,Xs=0,su=0,Vf=0,Wo=0,uc=0,ru=0,Es=!1,dc=A=>{if(rs=0,!bi)return;if(rs=requestAnimationFrame(dc),document.hidden||!n.clientWidth||t.dort?.()&&performance.now()-Bt>2500){qs=A;return}let L=performance.now()-Bt,H=L<700||_e&&t.joue?.(),W=!!zt||L<12e3&&!f,V=H?1e3/60:W&&!t.calme?.()||L<1200?1e3/30:1e9;if(Es&&L<700&&(Es=!1,d.setPixelRatio(g),os=0),!Es&&g<1&&L>750&&!(_e&&t.joue?.())&&!zt){Es=!0,d.setPixelRatio(Math.min(1,devicePixelRatio||1)),os=0,Vo(),qs=A;return}if(Es||!H&&V>1e8&&!Gn){qs=A,Es&&Gn&&(k(...Gn),Gn=null);return}if(A-qs<Math.max(Wo,Gn&&V>1e8?60:V)-3)return;let Q=A-qs;if(qs=A,Vo(),H&&uc>3&&!Wo&&Q<5e3){Go+=Q,Xs++;let ot=Go/Xs;if(Xs===12||Xs>2&&ot>70){su=Math.round(1e3/ot);let dt=ot>70?.3:.5;ot>24&&g>dt?(g=Math.max(dt,g*(ot>70?.5:.78)),d.setPixelRatio(g),os=0):!qo&&ot>30&&!f?ou():ot>70?(Wo=Math.min(400,ot*2),t.lent?.()):ot>40&&++Vf===3?t.lent?.():ot<18&&g<v&&ru<3&&(ru++,g=Math.min(v,g*1.3),d.setPixelRatio(g),os=0),Xs=Go=0}}else Xs=Go=0;uc=H?uc+1:0},qo=!1,ou=()=>{qo=!0,Ae?.sobre(),l&&U.defines?.MAT&&(delete U.defines.MAT,delete U.defines.LEGER,U.needsUpdate=!0),x.traverse(A=>{let L=A.material;L?.defines?.FIN&&(delete L.defines.FIN,L.needsUpdate=!0)}),se()};return{pret:J(t.ambiance||"jour").then(()=>{Vo(),t.fige||(rs=requestAnimationFrame(dc))}),decor:ee,cadre:zo,enScene:A=>{Dn=!!A,se()},decale:ti,peau:un,regarde:Vi,pres:Ce,trace:an,ou:A=>le[A]?.visible?le[A].position:null,haut:(A,L)=>u(...h(A,L)),voirDecor:A=>{Ae&&Ae.g.visible!==A&&(Ae.g.visible=A,se())},get aDecor(){return!!Ae},logiciel:f,puce:p,objets:Yt,etiquettes:re,trait:T,drape:tt,sol:(A,L)=>c(...h(A,L)),enM:h,vueHaut:Ss,vaVers:Bo,auSol:(A,L)=>ns(...h(A,L)),quitteSol:Ho,dSaut:ie,dJeu:Hi,temps:Mi,get suit(){return on},get dos(){return ve&&on!=null},derriere:A=>{if(A==null){ve=!1;return}on=A,ve=!0,Fe=null,Xe.t=1,en="libre",b.uVoir.value=2,ne.enabled=!0,ne.zoomToCursor=!1;let L=le[A];if(L?.visible){let H=Pe?Math.atan2(Pe[0]-L.position.x,Pe[1]-L.position.z):L.rotation.y;M.position.set(L.position.x-Math.sin(H)*14,L.position.y+7,L.position.z-Math.cos(H)*14),ne.target.copy(L.position)}se()},vise:(A,L)=>{Pe=A==null?null:h(A,L)},taille:A=>le[A]?.scale.x||1,suis:A=>{if(on=A,ve=!1,ne.zoomToCursor=A==null,A!=null&&le[A]?.visible){let L=le[A].position;en="libre",b.uVoir.value=1,ne.enabled=!0,zi(new I(L.x-60,L.y+75,L.z+95),L.clone(),.9)}},calque:(A,L)=>{K[A]&&K[A].g.visible!==L&&(K[A].g.visible=L,se())},ambiance:J,zone:(A,L,H)=>{let W=A!=null;if(W){let[V,Q]=h(A,L);rt.position.set(V,60,Q),rt.scale.set(H,140,H)}(W||rt.visible)&&se(),rt.visible=W},marche(){se(),bi||(bi=!0,Me=performance.now(),rs||(rs=requestAnimationFrame(dc)))},arret(){bi=!1,cancelAnimationFrame(rs),rs=0,tn.clear()},reveil:se,pas:Vo,cam:M,C:ne,R:d,scene3:x,get mode(){return en},get ims(){return iu},get fps(){return su},get ratio(){return g},get net(){return Es},get frein(){return Wo},get sobre(){return qo},allege:ou,detruit(){m=!0,Te?.jette(),bi=!1,cancelAnimationFrame(rs),removeEventListener("keydown",Ft),removeEventListener("keyup",jt),removeEventListener("blur",Ot);for(let A in Z)Z[A].dispose();_.traverse(A=>A.geometry?.dispose()),U.dispose();for(let A in Wt)Wt[A].dispose();if(D)for(let A of["tS1","tS2","tB","tI","tA","tMa","tCo","tRe","tMc"])O[A].value?.dispose();d.dispose(),d.forceContextLoss(),d.domElement.remove(),vt.remove()}}}return Zf(Ax);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
