(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const yu="184",kA=0,Qh=1,GA=2,sc=1,HA=2,$r=3,oo=0,Ke=1,be=2,Bs=0,xr=1,ff=2,Dh=3,Sh=4,YA=5,Co=100,VA=101,zA=102,KA=103,WA=104,JA=200,XA=201,qA=202,jA=203,uf=204,hf=205,ZA=206,$A=207,t1=208,e1=209,n1=210,i1=211,s1=212,o1=213,r1=214,df=0,Af=1,pf=2,yr=3,gf=4,mf=5,Ef=6,xf=7,bu=0,a1=1,c1=2,ts=0,p0=1,g0=2,m0=3,E0=4,x0=5,w0=6,C0=7,v0=300,To=301,br=302,ul=303,hl=304,Kc=306,Uo=1e3,xs=1001,wf=1002,dn=1003,l1=1004,Sa=1005,Ye=1006,dl=1007,Ji=1008,Zn=1009,M0=1010,B0=1011,pa=1012,Iu=1013,ii=1014,Ti=1015,ns=1016,_u=1017,Fu=1018,ga=1020,Q0=35902,D0=35899,S0=1021,R0=1022,gi=1023,bs=1026,So=1027,fo=1028,Tu=1029,Lo=1030,Uu=1031,Lu=1033,oc=33776,rc=33777,ac=33778,cc=33779,Cf=35840,vf=35841,Mf=35842,Bf=35843,Qf=36196,Df=37492,Sf=37496,Rf=37488,yf=37489,Mc=37490,bf=37491,If=37808,_f=37809,Ff=37810,Tf=37811,Uf=37812,Lf=37813,Pf=37814,Nf=37815,Of=37816,kf=37817,Gf=37818,Hf=37819,Yf=37820,Vf=37821,zf=36492,Kf=36494,Wf=36495,Jf=36283,Xf=36284,Bc=36285,qf=36286,f1=3200,jf=0,u1=1,Xs="",Wn="srgb",Qc="srgb-linear",Dc="linear",Ce="srgb",Ko=7680,Rh=519,h1=512,d1=513,A1=514,Pu=515,p1=516,g1=517,Nu=518,m1=519,Zf=35044,yh="300 es",Xi=2e3,ma=2001;function E1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function x1(){const i=Sc("canvas");return i.style.display="block",i}const bh={};function Rc(...i){const t="THREE."+i.shift();console.log(t,...i)}function y0(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=y0(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function pe(...i){i=y0(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $f(...i){const t=i.join(" ");t in bh||(bh[t]=!0,$t(...i))}function w1(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}const C1={[df]:Af,[pf]:Ef,[gf]:xf,[yr]:mf,[Af]:df,[Ef]:pf,[xf]:gf,[mf]:yr};class Go{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const sa=Math.PI/180,Ea=180/Math.PI;function Qs(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Ou(i,t){return(i%t+t)%t}function v1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function M1(i,t,e){return i!==t?(e-i)/(t-i):0}function oa(i,t,e){return(1-e)*i+e*t}function B1(i,t,e,n){return oa(i,t,1-Math.exp(-e*n))}function Q1(i,t=1){return t-Math.abs(Ou(i,t*2)-t)}function D1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function S1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function R1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function y1(i,t){return i+Math.random()*(t-i)}function b1(i){return i*(.5-Math.random())}function I1(i){i!==void 0&&(Ih=i);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _1(i){return i*sa}function F1(i){return i*Ea}function T1(i){return(i&i-1)===0&&i!==0}function U1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function L1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function P1(i,t,e,n,s){const o=Math.cos,r=Math.sin,l=o(e/2),f=r(e/2),a=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),c=r((t-n)/2),u=o((n-t)/2),A=r((n-t)/2);switch(s){case"XYX":i.set(l*d,f*h,f*c,l*a);break;case"YZY":i.set(f*c,l*d,f*h,l*a);break;case"ZXZ":i.set(f*h,f*c,l*d,l*a);break;case"XZX":i.set(l*d,f*A,f*u,l*a);break;case"YXY":i.set(f*u,l*d,f*A,l*a);break;case"ZYZ":i.set(f*A,f*u,l*d,l*a);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const is={DEG2RAD:sa,RAD2DEG:Ea,generateUUID:Qs,clamp:ce,euclideanModulo:Ou,mapLinear:v1,inverseLerp:M1,lerp:oa,damp:B1,pingpong:Q1,smoothstep:D1,smootherstep:S1,randInt:R1,randFloat:y1,randFloatSpread:b1,seededRandom:I1,degToRad:_1,radToDeg:F1,isPowerOfTwo:T1,ceilPowerOfTwo:U1,floorPowerOfTwo:L1,setQuaternionFromProperEuler:P1,normalize:ve,denormalize:_i},hh=class hh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};hh.prototype.isVector2=!0;let Ht=hh;class uo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,l){let f=n[s+0],a=n[s+1],d=n[s+2],h=n[s+3],c=o[r+0],u=o[r+1],A=o[r+2],m=o[r+3];if(h!==m||f!==c||a!==u||d!==A){let p=f*c+a*u+d*A+h*m;p<0&&(c=-c,u=-u,A=-A,m=-m,p=-p);let g=1-l;if(p<.9995){const x=Math.acos(p),v=Math.sin(x);g=Math.sin(g*x)/v,l=Math.sin(l*x)/v,f=f*g+c*l,a=a*g+u*l,d=d*g+A*l,h=h*g+m*l}else{f=f*g+c*l,a=a*g+u*l,d=d*g+A*l,h=h*g+m*l;const x=1/Math.sqrt(f*f+a*a+d*d+h*h);f*=x,a*=x,d*=x,h*=x}}t[e]=f,t[e+1]=a,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const l=n[s],f=n[s+1],a=n[s+2],d=n[s+3],h=o[r],c=o[r+1],u=o[r+2],A=o[r+3];return t[e]=l*A+d*h+f*u-a*c,t[e+1]=f*A+d*c+a*h-l*u,t[e+2]=a*A+d*u+l*c-f*h,t[e+3]=d*A-l*h-f*c-a*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,l=Math.cos,f=Math.sin,a=l(n/2),d=l(s/2),h=l(o/2),c=f(n/2),u=f(s/2),A=f(o/2);switch(r){case"XYZ":this._x=c*d*h+a*u*A,this._y=a*u*h-c*d*A,this._z=a*d*A+c*u*h,this._w=a*d*h-c*u*A;break;case"YXZ":this._x=c*d*h+a*u*A,this._y=a*u*h-c*d*A,this._z=a*d*A-c*u*h,this._w=a*d*h+c*u*A;break;case"ZXY":this._x=c*d*h-a*u*A,this._y=a*u*h+c*d*A,this._z=a*d*A+c*u*h,this._w=a*d*h-c*u*A;break;case"ZYX":this._x=c*d*h-a*u*A,this._y=a*u*h+c*d*A,this._z=a*d*A-c*u*h,this._w=a*d*h+c*u*A;break;case"YZX":this._x=c*d*h+a*u*A,this._y=a*u*h+c*d*A,this._z=a*d*A-c*u*h,this._w=a*d*h-c*u*A;break;case"XZY":this._x=c*d*h-a*u*A,this._y=a*u*h-c*d*A,this._z=a*d*A+c*u*h,this._w=a*d*h+c*u*A;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],l=e[5],f=e[9],a=e[2],d=e[6],h=e[10],c=n+l+h;if(c>0){const u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(d-f)*u,this._y=(o-a)*u,this._z=(r-s)*u}else if(n>l&&n>h){const u=2*Math.sqrt(1+n-l-h);this._w=(d-f)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(o+a)/u}else if(l>h){const u=2*Math.sqrt(1+l-n-h);this._w=(o-a)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(f+d)/u}else{const u=2*Math.sqrt(1+h-n-l);this._w=(r-s)/u,this._x=(o+a)/u,this._y=(f+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,l=e._x,f=e._y,a=e._z,d=e._w;return this._x=n*d+r*l+s*a-o*f,this._y=s*d+r*f+o*l-n*a,this._z=o*d+r*a+n*f-s*l,this._w=r*d-n*l-s*f-o*a,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,o=-o,r=-r,l=-l);let f=1-e;if(l<.9995){const a=Math.acos(l),d=Math.sin(a);f=Math.sin(f*a)/d,e=Math.sin(e*a)/d,this._x=this._x*f+n*e,this._y=this._y*f+s*e,this._z=this._z*f+o*e,this._w=this._w*f+r*e,this._onChangeCallback()}else this._x=this._x*f+n*e,this._y=this._y*f+s*e,this._z=this._z*f+o*e,this._w=this._w*f+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const dh=class dh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,l=t.z,f=t.w,a=2*(r*s-l*n),d=2*(l*e-o*s),h=2*(o*n-r*e);return this.x=e+f*a+r*h-l*d,this.y=n+f*d+l*a-o*h,this.z=s+f*h+o*d-r*a,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,l=e.y,f=e.z;return this.x=s*f-o*l,this.y=o*r-n*f,this.z=n*l-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};dh.prototype.isVector3=!0;let K=dh;const Al=new K,_h=new uo,Ah=class Ah{constructor(t,e,n,s,o,r,l,f,a){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,l,f,a)}set(t,e,n,s,o,r,l,f,a){const d=this.elements;return d[0]=t,d[1]=s,d[2]=l,d[3]=e,d[4]=o,d[5]=f,d[6]=n,d[7]=r,d[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],l=n[3],f=n[6],a=n[1],d=n[4],h=n[7],c=n[2],u=n[5],A=n[8],m=s[0],p=s[3],g=s[6],x=s[1],v=s[4],E=s[7],B=s[2],C=s[5],M=s[8];return o[0]=r*m+l*x+f*B,o[3]=r*p+l*v+f*C,o[6]=r*g+l*E+f*M,o[1]=a*m+d*x+h*B,o[4]=a*p+d*v+h*C,o[7]=a*g+d*E+h*M,o[2]=c*m+u*x+A*B,o[5]=c*p+u*v+A*C,o[8]=c*g+u*E+A*M,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],l=t[5],f=t[6],a=t[7],d=t[8];return e*r*d-e*l*a-n*o*d+n*l*f+s*o*a-s*r*f}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],l=t[5],f=t[6],a=t[7],d=t[8],h=d*r-l*a,c=l*f-d*o,u=a*o-r*f,A=e*h+n*c+s*u;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/A;return t[0]=h*m,t[1]=(s*a-d*n)*m,t[2]=(l*n-s*r)*m,t[3]=c*m,t[4]=(d*e-s*f)*m,t[5]=(s*o-l*e)*m,t[6]=u*m,t[7]=(n*f-a*e)*m,t[8]=(r*e-n*o)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,l){const f=Math.cos(o),a=Math.sin(o);return this.set(n*f,n*a,-n*(f*r+a*l)+r+t,-s*a,s*f,-s*(-a*r+f*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;let ee=Ah;const pl=new ee,Fh=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Th=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N1(){const i={enabled:!0,workingColorSpace:Qc,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ce&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ce&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?Dc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return $f("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return $f("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,o)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qc]:{primaries:t,whitePoint:n,transfer:Dc,toXYZ:Fh,fromXYZ:Th,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Fh,fromXYZ:Th,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),i}const de=N1();function Ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Wo;class O1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wo===void 0&&(Wo=Sc("canvas")),Wo.width=t.width,Wo.height=t.height;const s=Wo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Sc("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ds(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ds(e[n]/255)*255):e[n]=Ds(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let k1=0;class ku{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,l=s.length;r<l;r++)s[r].isDataTexture?o.push(gl(s[r].image)):o.push(gl(s[r]))}else o=gl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function gl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?O1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}let G1=0;const ml=new K;class Sn extends Go{constructor(t=Sn.DEFAULT_IMAGE,e=Sn.DEFAULT_MAPPING,n=xs,s=xs,o=Ye,r=Ji,l=gi,f=Zn,a=Sn.DEFAULT_ANISOTROPY,d=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Qs(),this.name="",this.source=new ku(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=a,this.format=l,this.internalFormat=null,this.type=f,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ml).x}get height(){return this.source.getSize(ml).y}get depth(){return this.source.getSize(ml).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==v0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Uo:t.x=t.x-Math.floor(t.x);break;case xs:t.x=t.x<0?0:1;break;case wf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Uo:t.y=t.y-Math.floor(t.y);break;case xs:t.y=t.y<0?0:1;break;case wf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=v0;Sn.DEFAULT_ANISOTROPY=1;const ph=class ph{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const f=t.elements,a=f[0],d=f[4],h=f[8],c=f[1],u=f[5],A=f[9],m=f[2],p=f[6],g=f[10];if(Math.abs(d-c)<.01&&Math.abs(h-m)<.01&&Math.abs(A-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(h+m)<.1&&Math.abs(A+p)<.1&&Math.abs(a+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(a+1)/2,E=(u+1)/2,B=(g+1)/2,C=(d+c)/4,M=(h+m)/4,w=(A+p)/4;return v>E&&v>B?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=C/n,o=M/n):E>B?E<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(E),n=C/s,o=w/s):B<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(B),n=M/o,s=w/o),this.set(n,s,o,e),this}let x=Math.sqrt((p-A)*(p-A)+(h-m)*(h-m)+(c-d)*(c-d));return Math.abs(x)<.001&&(x=1),this.x=(p-A)/x,this.y=(h-m)/x,this.z=(c-d)/x,this.w=Math.acos((a+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ph.prototype.isVector4=!0;let Oe=ph;class H1 extends Go{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];const s={width:t,height:e,depth:n.depth},o=new Sn(s),r=n.count;for(let l=0;l<r;l++)this.textures[l]=o.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ku(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pn extends H1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class b0 extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Y1 extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zc=class zc{constructor(t,e,n,s,o,r,l,f,a,d,h,c,u,A,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,l,f,a,d,h,c,u,A,m,p)}set(t,e,n,s,o,r,l,f,a,d,h,c,u,A,m,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=o,g[5]=r,g[9]=l,g[13]=f,g[2]=a,g[6]=d,g[10]=h,g[14]=c,g[3]=u,g[7]=A,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinant()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const e=this.elements,n=t.elements,s=1/Jo.setFromMatrixColumn(t,0).length(),o=1/Jo.setFromMatrixColumn(t,1).length(),r=1/Jo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),l=Math.sin(n),f=Math.cos(s),a=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const c=r*d,u=r*h,A=l*d,m=l*h;e[0]=f*d,e[4]=-f*h,e[8]=a,e[1]=u+A*a,e[5]=c-m*a,e[9]=-l*f,e[2]=m-c*a,e[6]=A+u*a,e[10]=r*f}else if(t.order==="YXZ"){const c=f*d,u=f*h,A=a*d,m=a*h;e[0]=c+m*l,e[4]=A*l-u,e[8]=r*a,e[1]=r*h,e[5]=r*d,e[9]=-l,e[2]=u*l-A,e[6]=m+c*l,e[10]=r*f}else if(t.order==="ZXY"){const c=f*d,u=f*h,A=a*d,m=a*h;e[0]=c-m*l,e[4]=-r*h,e[8]=A+u*l,e[1]=u+A*l,e[5]=r*d,e[9]=m-c*l,e[2]=-r*a,e[6]=l,e[10]=r*f}else if(t.order==="ZYX"){const c=r*d,u=r*h,A=l*d,m=l*h;e[0]=f*d,e[4]=A*a-u,e[8]=c*a+m,e[1]=f*h,e[5]=m*a+c,e[9]=u*a-A,e[2]=-a,e[6]=l*f,e[10]=r*f}else if(t.order==="YZX"){const c=r*f,u=r*a,A=l*f,m=l*a;e[0]=f*d,e[4]=m-c*h,e[8]=A*h+u,e[1]=h,e[5]=r*d,e[9]=-l*d,e[2]=-a*d,e[6]=u*h+A,e[10]=c-m*h}else if(t.order==="XZY"){const c=r*f,u=r*a,A=l*f,m=l*a;e[0]=f*d,e[4]=-h,e[8]=a*d,e[1]=c*h+m,e[5]=r*d,e[9]=u*h-A,e[2]=A*h-u,e[6]=l*d,e[10]=m*h+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(V1,t,z1)}lookAt(t,e,n){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Os.crossVectors(n,Hn),Os.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Os.crossVectors(n,Hn)),Os.normalize(),Ra.crossVectors(Hn,Os),s[0]=Os.x,s[4]=Ra.x,s[8]=Hn.x,s[1]=Os.y,s[5]=Ra.y,s[9]=Hn.y,s[2]=Os.z,s[6]=Ra.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],l=n[4],f=n[8],a=n[12],d=n[1],h=n[5],c=n[9],u=n[13],A=n[2],m=n[6],p=n[10],g=n[14],x=n[3],v=n[7],E=n[11],B=n[15],C=s[0],M=s[4],w=s[8],Q=s[12],S=s[1],D=s[5],R=s[9],F=s[13],I=s[2],y=s[6],b=s[10],_=s[14],N=s[3],k=s[7],Y=s[11],j=s[15];return o[0]=r*C+l*S+f*I+a*N,o[4]=r*M+l*D+f*y+a*k,o[8]=r*w+l*R+f*b+a*Y,o[12]=r*Q+l*F+f*_+a*j,o[1]=d*C+h*S+c*I+u*N,o[5]=d*M+h*D+c*y+u*k,o[9]=d*w+h*R+c*b+u*Y,o[13]=d*Q+h*F+c*_+u*j,o[2]=A*C+m*S+p*I+g*N,o[6]=A*M+m*D+p*y+g*k,o[10]=A*w+m*R+p*b+g*Y,o[14]=A*Q+m*F+p*_+g*j,o[3]=x*C+v*S+E*I+B*N,o[7]=x*M+v*D+E*y+B*k,o[11]=x*w+v*R+E*b+B*Y,o[15]=x*Q+v*F+E*_+B*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],l=t[5],f=t[9],a=t[13],d=t[2],h=t[6],c=t[10],u=t[14],A=t[3],m=t[7],p=t[11],g=t[15],x=f*u-a*c,v=l*u-a*h,E=l*c-f*h,B=r*u-a*d,C=r*c-f*d,M=r*h-l*d;return e*(m*x-p*v+g*E)-n*(A*x-p*B+g*C)+s*(A*v-m*B+g*M)-o*(A*E-m*C+p*M)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],l=t[5],f=t[6],a=t[7],d=t[8],h=t[9],c=t[10],u=t[11],A=t[12],m=t[13],p=t[14],g=t[15],x=e*l-n*r,v=e*f-s*r,E=e*a-o*r,B=n*f-s*l,C=n*a-o*l,M=s*a-o*f,w=d*m-h*A,Q=d*p-c*A,S=d*g-u*A,D=h*p-c*m,R=h*g-u*m,F=c*g-u*p,I=x*F-v*R+E*D+B*S-C*Q+M*w;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const y=1/I;return t[0]=(l*F-f*R+a*D)*y,t[1]=(s*R-n*F-o*D)*y,t[2]=(m*M-p*C+g*B)*y,t[3]=(c*C-h*M-u*B)*y,t[4]=(f*S-r*F-a*Q)*y,t[5]=(e*F-s*S+o*Q)*y,t[6]=(p*E-A*M-g*v)*y,t[7]=(d*M-c*E+u*v)*y,t[8]=(r*R-l*S+a*w)*y,t[9]=(n*S-e*R-o*w)*y,t[10]=(A*C-m*E+g*x)*y,t[11]=(h*E-d*C-u*x)*y,t[12]=(l*Q-r*D-f*w)*y,t[13]=(e*D-n*Q+s*w)*y,t[14]=(m*v-A*B-p*x)*y,t[15]=(d*B-h*v+c*x)*y,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,l=t.y,f=t.z,a=o*r,d=o*l;return this.set(a*r+n,a*l-s*f,a*f+s*l,0,a*l+s*f,d*l+n,d*f-s*r,0,a*f-s*l,d*f+s*r,o*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,l=e._z,f=e._w,a=o+o,d=r+r,h=l+l,c=o*a,u=o*d,A=o*h,m=r*d,p=r*h,g=l*h,x=f*a,v=f*d,E=f*h,B=n.x,C=n.y,M=n.z;return s[0]=(1-(m+g))*B,s[1]=(u+E)*B,s[2]=(A-v)*B,s[3]=0,s[4]=(u-E)*C,s[5]=(1-(c+g))*C,s[6]=(p+x)*C,s[7]=0,s[8]=(A+v)*M,s[9]=(p-x)*M,s[10]=(1-(c+m))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const o=this.determinant();if(o===0)return n.set(1,1,1),e.identity(),this;let r=Jo.set(s[0],s[1],s[2]).length();const l=Jo.set(s[4],s[5],s[6]).length(),f=Jo.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Ci.copy(this);const a=1/r,d=1/l,h=1/f;return Ci.elements[0]*=a,Ci.elements[1]*=a,Ci.elements[2]*=a,Ci.elements[4]*=d,Ci.elements[5]*=d,Ci.elements[6]*=d,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,e.setFromRotationMatrix(Ci),n.x=r,n.y=l,n.z=f,this}makePerspective(t,e,n,s,o,r,l=Xi,f=!1){const a=this.elements,d=2*o/(e-t),h=2*o/(n-s),c=(e+t)/(e-t),u=(n+s)/(n-s);let A,m;if(f)A=o/(r-o),m=r*o/(r-o);else if(l===Xi)A=-(r+o)/(r-o),m=-2*r*o/(r-o);else if(l===ma)A=-r/(r-o),m=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return a[0]=d,a[4]=0,a[8]=c,a[12]=0,a[1]=0,a[5]=h,a[9]=u,a[13]=0,a[2]=0,a[6]=0,a[10]=A,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(t,e,n,s,o,r,l=Xi,f=!1){const a=this.elements,d=2/(e-t),h=2/(n-s),c=-(e+t)/(e-t),u=-(n+s)/(n-s);let A,m;if(f)A=1/(r-o),m=r/(r-o);else if(l===Xi)A=-2/(r-o),m=-(r+o)/(r-o);else if(l===ma)A=-1/(r-o),m=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return a[0]=d,a[4]=0,a[8]=0,a[12]=c,a[1]=0,a[5]=h,a[9]=0,a[13]=u,a[2]=0,a[6]=0,a[10]=A,a[14]=m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};zc.prototype.isMatrix4=!0;let le=zc;const Jo=new K,Ci=new le,V1=new K(0,0,0),z1=new K(1,1,1),Os=new K,Ra=new K,Hn=new K,Uh=new le,Lh=new uo;class ro{constructor(t=0,e=0,n=0,s=ro.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],l=s[8],f=s[1],a=s[5],d=s[9],h=s[2],c=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(c,a),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(f,a)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,a)):(this._y=0,this._z=Math.atan2(f,o));break;case"ZYX":this._y=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(f,o)):(this._x=0,this._z=Math.atan2(-r,a));break;case"YZX":this._z=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-d,a),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-ce(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,a),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,u),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ro.DEFAULT_ORDER="XYZ";class Gu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let K1=0;const Ph=new K,Xo=new uo,as=new le,ya=new K,Gr=new K,W1=new K,J1=new uo,Nh=new K(1,0,0),Oh=new K(0,1,0),kh=new K(0,0,1),Gh={type:"added"},X1={type:"removed"},qo={type:"childadded",child:null},El={type:"childremoved",child:null};class on extends Go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:K1++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const t=new K,e=new ro,n=new uo,s=new K(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new ee}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.premultiply(Xo),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(kh,t)}translateOnAxis(t,e){return Ph.copy(t).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ya.copy(t):ya.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Gr,ya,this.up):as.lookAt(ya,Gr,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(as),this.quaternion.premultiply(Xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gh),qo.child=t,this.dispatchEvent(qo),qo.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(X1),El.child=t,this.dispatchEvent(El),El.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),as.multiply(t.parent.matrixWorld)),t.applyMatrix4(as),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gh),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,W1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,J1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(l,f){return l[f.uuid]===void 0&&(l[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const f=l.shapes;if(Array.isArray(f))for(let a=0,d=f.length;a<d;a++){const h=f[a];o(t.shapes,h)}else o(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let f=0,a=this.material.length;f<a;f++)l.push(o(t.materials,this.material[f]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const f=this.animations[l];s.animations.push(o(t.animations,f))}}if(e){const l=r(t.geometries),f=r(t.materials),a=r(t.textures),d=r(t.images),h=r(t.shapes),c=r(t.skeletons),u=r(t.animations),A=r(t.nodes);l.length>0&&(n.geometries=l),f.length>0&&(n.materials=f),a.length>0&&(n.textures=a),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),c.length>0&&(n.skeletons=c),u.length>0&&(n.animations=u),A.length>0&&(n.nodes=A)}return n.object=s,n;function r(l){const f=[];for(const a in l){const d=l[a];delete d.metadata,f.push(d)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}on.DEFAULT_UP=new K(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ui extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q1={type:"move"};class xl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const l=this._targetRay,f=this._grip,a=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(a&&t.hand){r=!0;for(const m of t.hand.values()){const p=e.getJointPose(m,n),g=this._getHandJoint(a,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const d=a.joints["index-finger-tip"],h=a.joints["thumb-tip"],c=d.position.distanceTo(h.position),u=.02,A=.005;a.inputState.pinching&&c>u+A?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!a.inputState.pinching&&c<=u-A&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return l!==null&&(l.visible=s!==null),f!==null&&(f.visible=o!==null),a!==null&&(a.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ui;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ks={h:0,s:0,l:0},ba={h:0,s:0,l:0};function wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Ou(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=wl(r,o,t+1/3),this.g=wl(r,o,t),this.b=wl(r,o,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=Wn){function n(o){o!==void 0&&parseFloat(o)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],l=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Wn){const n=I0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Wn){return de.workingToColorSpace(vn.copy(this),t),Math.round(ce(vn.r*255,0,255))*65536+Math.round(ce(vn.g*255,0,255))*256+Math.round(ce(vn.b*255,0,255))}getHexString(t=Wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(vn.copy(this),e);const n=vn.r,s=vn.g,o=vn.b,r=Math.max(n,s,o),l=Math.min(n,s,o);let f,a;const d=(l+r)/2;if(l===r)f=0,a=0;else{const h=r-l;switch(a=d<=.5?h/(r+l):h/(2-r-l),r){case n:f=(s-o)/h+(s<o?6:0);break;case s:f=(o-n)/h+2;break;case o:f=(n-s)/h+4;break}f/=6}return t.h=f,t.s=a,t.l=d,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Wn){de.workingToColorSpace(vn.copy(this),t);const e=vn.r,n=vn.g,s=vn.b;return t!==Wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ks),this.setHSL(ks.h+t,ks.s+e,ks.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ks),t.getHSL(ba);const n=oa(ks.h,ba.h,e),s=oa(ks.s,ba.s,e),o=oa(ks.l,ba.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new Yt;Yt.NAMES=I0;class Wc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new Wc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class si extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ro,this.environmentIntensity=1,this.environmentRotation=new ro,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const vi=new K,cs=new K,Cl=new K,ls=new K,jo=new K,Zo=new K,Hh=new K,vl=new K,Ml=new K,Bl=new K,Ql=new Oe,Dl=new Oe,Sl=new Oe;class Fi{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),vi.subVectors(t,e),s.cross(vi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){vi.subVectors(s,e),cs.subVectors(n,e),Cl.subVectors(t,e);const r=vi.dot(vi),l=vi.dot(cs),f=vi.dot(Cl),a=cs.dot(cs),d=cs.dot(Cl),h=r*a-l*l;if(h===0)return o.set(0,0,0),null;const c=1/h,u=(a*f-l*d)*c,A=(r*d-l*f)*c;return o.set(1-u-A,A,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,n,s,o,r,l,f){return this.getBarycoord(t,e,n,s,ls)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(o,ls.x),f.addScaledVector(r,ls.y),f.addScaledVector(l,ls.z),f)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ql.setScalar(0),Dl.setScalar(0),Sl.setScalar(0),Ql.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ql,o.x),r.addScaledVector(Dl,o.y),r.addScaledVector(Sl,o.z),r}static isFrontFacing(t,e,n,s){return vi.subVectors(n,e),cs.subVectors(t,e),vi.cross(cs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),vi.cross(cs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Fi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Fi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,l;jo.subVectors(s,n),Zo.subVectors(o,n),vl.subVectors(t,n);const f=jo.dot(vl),a=Zo.dot(vl);if(f<=0&&a<=0)return e.copy(n);Ml.subVectors(t,s);const d=jo.dot(Ml),h=Zo.dot(Ml);if(d>=0&&h<=d)return e.copy(s);const c=f*h-d*a;if(c<=0&&f>=0&&d<=0)return r=f/(f-d),e.copy(n).addScaledVector(jo,r);Bl.subVectors(t,o);const u=jo.dot(Bl),A=Zo.dot(Bl);if(A>=0&&u<=A)return e.copy(o);const m=u*a-f*A;if(m<=0&&a>=0&&A<=0)return l=a/(a-A),e.copy(n).addScaledVector(Zo,l);const p=d*A-u*h;if(p<=0&&h-d>=0&&u-A>=0)return Hh.subVectors(o,s),l=(h-d)/(h-d+(u-A)),e.copy(s).addScaledVector(Hh,l);const g=1/(p+m+c);return r=m*g,l=c*g,e.copy(n).addScaledVector(jo,r).addScaledVector(Zo,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Pi{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,l=o.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(o,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),_a.subVectors(this.max,Hr),$o.subVectors(t.a,Hr),tr.subVectors(t.b,Hr),er.subVectors(t.c,Hr),Gs.subVectors(tr,$o),Hs.subVectors(er,tr),Ao.subVectors($o,er);let e=[0,-Gs.z,Gs.y,0,-Hs.z,Hs.y,0,-Ao.z,Ao.y,Gs.z,0,-Gs.x,Hs.z,0,-Hs.x,Ao.z,0,-Ao.x,-Gs.y,Gs.x,0,-Hs.y,Hs.x,0,-Ao.y,Ao.x,0];return!Rl(e,$o,tr,er,_a)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,$o,tr,er,_a))?!1:(Fa.crossVectors(Gs,Hs),e=[Fa.x,Fa.y,Fa.z],Rl(e,$o,tr,er,_a))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const fs=[new K,new K,new K,new K,new K,new K,new K,new K],Mi=new K,Ia=new Pi,$o=new K,tr=new K,er=new K,Gs=new K,Hs=new K,Ao=new K,Hr=new K,_a=new K,Fa=new K,po=new K;function Rl(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){po.fromArray(i,o);const l=s.x*Math.abs(po.x)+s.y*Math.abs(po.y)+s.z*Math.abs(po.z),f=t.dot(po),a=e.dot(po),d=n.dot(po);if(Math.max(-Math.max(f,a,d),Math.min(f,a,d))>l)return!1}return!0}const tn=new K,Ta=new Ht;let j1=0;class We extends Go{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zf,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ta.fromBufferAttribute(this,e),Ta.applyMatrix3(t),this.setXY(e,Ta.x,Ta.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_i(e,this.array)),e}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_i(e,this.array)),e}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_i(e,this.array)),e}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),o=ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zf&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class _0 extends We{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class F0 extends We{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Pt extends We{constructor(t,e,n){super(new Float32Array(t),e,n)}}const Z1=new Pi,Yr=new K,yl=new K;class Fs{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Z1.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);const e=Yr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Yr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(yl)),this.expandByPoint(Yr.copy(t.center).sub(yl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let $1=0;const ai=new le,bl=new on,nr=new K,Yn=new Pi,Vr=new Pi,ln=new K;class ne extends Go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(E1(t)?F0:_0)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ee().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Pt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Yn.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){const n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const l=e[o];Vr.setFromBufferAttribute(l),this.morphTargetsRelative?(ln.addVectors(Yn.min,Vr.min),Yn.expandByPoint(ln),ln.addVectors(Yn.max,Vr.max),Yn.expandByPoint(ln)):(Yn.expandByPoint(Vr.min),Yn.expandByPoint(Vr.max))}Yn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)ln.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let o=0,r=e.length;o<r;o++){const l=e[o],f=this.morphTargetsRelative;for(let a=0,d=l.count;a<d;a++)ln.fromBufferAttribute(l,a),f&&(nr.fromBufferAttribute(t,a),ln.add(nr)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),l=[],f=[];for(let w=0;w<n.count;w++)l[w]=new K,f[w]=new K;const a=new K,d=new K,h=new K,c=new Ht,u=new Ht,A=new Ht,m=new K,p=new K;function g(w,Q,S){a.fromBufferAttribute(n,w),d.fromBufferAttribute(n,Q),h.fromBufferAttribute(n,S),c.fromBufferAttribute(o,w),u.fromBufferAttribute(o,Q),A.fromBufferAttribute(o,S),d.sub(a),h.sub(a),u.sub(c),A.sub(c);const D=1/(u.x*A.y-A.x*u.y);isFinite(D)&&(m.copy(d).multiplyScalar(A.y).addScaledVector(h,-u.y).multiplyScalar(D),p.copy(h).multiplyScalar(u.x).addScaledVector(d,-A.x).multiplyScalar(D),l[w].add(m),l[Q].add(m),l[S].add(m),f[w].add(p),f[Q].add(p),f[S].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,Q=x.length;w<Q;++w){const S=x[w],D=S.start,R=S.count;for(let F=D,I=D+R;F<I;F+=3)g(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const v=new K,E=new K,B=new K,C=new K;function M(w){B.fromBufferAttribute(s,w),C.copy(B);const Q=l[w];v.copy(Q),v.sub(B.multiplyScalar(B.dot(Q))).normalize(),E.crossVectors(C,Q);const D=E.dot(f[w])<0?-1:1;r.setXYZW(w,v.x,v.y,v.z,D)}for(let w=0,Q=x.length;w<Q;++w){const S=x[w],D=S.start,R=S.count;for(let F=D,I=D+R;F<I;F+=3)M(t.getX(F+0)),M(t.getX(F+1)),M(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,u=n.count;c<u;c++)n.setXYZ(c,0,0,0);const s=new K,o=new K,r=new K,l=new K,f=new K,a=new K,d=new K,h=new K;if(t)for(let c=0,u=t.count;c<u;c+=3){const A=t.getX(c+0),m=t.getX(c+1),p=t.getX(c+2);s.fromBufferAttribute(e,A),o.fromBufferAttribute(e,m),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),l.fromBufferAttribute(n,A),f.fromBufferAttribute(n,m),a.fromBufferAttribute(n,p),l.add(d),f.add(d),a.add(d),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(m,f.x,f.y,f.z),n.setXYZ(p,a.x,a.y,a.z)}else for(let c=0,u=e.count;c<u;c+=3)s.fromBufferAttribute(e,c+0),o.fromBufferAttribute(e,c+1),r.fromBufferAttribute(e,c+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(l,f){const a=l.array,d=l.itemSize,h=l.normalized,c=new a.constructor(f.length*d);let u=0,A=0;for(let m=0,p=f.length;m<p;m++){l.isInterleavedBufferAttribute?u=f[m]*l.data.stride+l.offset:u=f[m]*d;for(let g=0;g<d;g++)c[A++]=a[u++]}return new We(c,d,h)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ne,n=this.index.array,s=this.attributes;for(const l in s){const f=s[l],a=t(f,n);e.setAttribute(l,a)}const o=this.morphAttributes;for(const l in o){const f=[],a=o[l];for(let d=0,h=a.length;d<h;d++){const c=a[d],u=t(c,n);f.push(u)}e.morphAttributes[l]=f}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let l=0,f=r.length;l<f;l++){const a=r[l];e.addGroup(a.start,a.count,a.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const a in f)f[a]!==void 0&&(t[a]=f[a]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const f in n){const a=n[f];t.data.attributes[f]=a.toJSON(t.data)}const s={};let o=!1;for(const f in this.morphAttributes){const a=this.morphAttributes[f],d=[];for(let h=0,c=a.length;h<c;h++){const u=a[h];d.push(u.toJSON(t.data))}d.length>0&&(s[f]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const a in s){const d=s[a];this.setAttribute(a,d.clone(e))}const o=t.morphAttributes;for(const a in o){const d=[],h=o[a];for(let c=0,u=h.length;c<u;c++)d.push(h[c].clone(e));this.morphAttributes[a]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let a=0,d=r.length;a<d;a++){const h=r[a];this.addGroup(h.start,h.count,h.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zf,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new K;class xn{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=_i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_i(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ve(e,this.array),n=ve(n,this.array),s=ve(s,this.array),o=ve(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){Rc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xn(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let tp=0;class Pr extends Go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=xr,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uf,this.blendDst=hf,this.blendEquation=Co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==oo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uf&&(n.blendSrc=this.blendSrc),this.blendDst!==hf&&(n.blendDst=this.blendDst),this.blendEquation!==Co&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ko&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ko&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ko&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const l in o){const f=o[l];delete f.metadata,r.push(f)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const us=new K,Il=new K,Ua=new K,Ys=new K,_l=new K,La=new K,Fl=new K;class Yu{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Il.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Ys.copy(this.origin).sub(Il);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ua),l=Ys.dot(this.direction),f=-Ys.dot(Ua),a=Ys.lengthSq(),d=Math.abs(1-r*r);let h,c,u,A;if(d>0)if(h=r*f-l,c=r*l-f,A=o*d,h>=0)if(c>=-A)if(c<=A){const m=1/d;h*=m,c*=m,u=h*(h+r*c+2*l)+c*(r*h+c+2*f)+a}else c=o,h=Math.max(0,-(r*c+l)),u=-h*h+c*(c+2*f)+a;else c=-o,h=Math.max(0,-(r*c+l)),u=-h*h+c*(c+2*f)+a;else c<=-A?(h=Math.max(0,-(-r*o+l)),c=h>0?-o:Math.min(Math.max(-o,-f),o),u=-h*h+c*(c+2*f)+a):c<=A?(h=0,c=Math.min(Math.max(-o,-f),o),u=c*(c+2*f)+a):(h=Math.max(0,-(r*o+l)),c=h>0?o:Math.min(Math.max(-o,-f),o),u=-h*h+c*(c+2*f)+a);else c=r>0?-o:o,h=Math.max(0,-(r*c+l)),u=-h*h+c*(c+2*f)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Il).addScaledVector(Ua,c),u}intersectSphere(t,e){us.subVectors(t.center,this.origin);const n=us.dot(this.direction),s=us.dot(us)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),l=n-r,f=n+r;return f<0?null:l<0?this.at(f,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,l,f;const a=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,c=this.origin;return a>=0?(n=(t.min.x-c.x)*a,s=(t.max.x-c.x)*a):(n=(t.max.x-c.x)*a,s=(t.min.x-c.x)*a),d>=0?(o=(t.min.y-c.y)*d,r=(t.max.y-c.y)*d):(o=(t.max.y-c.y)*d,r=(t.min.y-c.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(l=(t.min.z-c.z)*h,f=(t.max.z-c.z)*h):(l=(t.max.z-c.z)*h,f=(t.min.z-c.z)*h),n>f||l>s)||((l>n||n!==n)&&(n=l),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,o){_l.subVectors(e,t),La.subVectors(n,t),Fl.crossVectors(_l,La);let r=this.direction.dot(Fl),l;if(r>0){if(s)return null;l=1}else if(r<0)l=-1,r=-r;else return null;Ys.subVectors(this.origin,t);const f=l*this.direction.dot(La.crossVectors(Ys,La));if(f<0)return null;const a=l*this.direction.dot(_l.cross(Ys));if(a<0||f+a>r)return null;const d=-l*Ys.dot(Fl);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ss extends Pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ro,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Yh=new le,go=new Yu,Pa=new Fs,Vh=new K,Na=new K,Oa=new K,ka=new K,Tl=new K,Ga=new K,zh=new K,Ha=new K;class Zt extends on{constructor(t=new ne,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(o&&l){Ga.set(0,0,0);for(let f=0,a=o.length;f<a;f++){const d=l[f],h=o[f];d!==0&&(Tl.fromBufferAttribute(h,t),r?Ga.addScaledVector(Tl,d):Ga.addScaledVector(Tl.sub(e),d))}e.add(Ga)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(o),go.copy(t.ray).recast(t.near),!(Pa.containsPoint(go.origin)===!1&&(go.intersectSphere(Pa,Vh)===null||go.origin.distanceToSquared(Vh)>(t.far-t.near)**2))&&(Yh.copy(o).invert(),go.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&go.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,go)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,l=o.index,f=o.attributes.position,a=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,c=o.groups,u=o.drawRange;if(l!==null)if(Array.isArray(r))for(let A=0,m=c.length;A<m;A++){const p=c[A],g=r[p.materialIndex],x=Math.max(p.start,u.start),v=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,B=v;E<B;E+=3){const C=l.getX(E),M=l.getX(E+1),w=l.getX(E+2);s=Ya(this,g,t,n,a,d,h,C,M,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const A=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=A,g=m;p<g;p+=3){const x=l.getX(p),v=l.getX(p+1),E=l.getX(p+2);s=Ya(this,r,t,n,a,d,h,x,v,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(r))for(let A=0,m=c.length;A<m;A++){const p=c[A],g=r[p.materialIndex],x=Math.max(p.start,u.start),v=Math.min(f.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,B=v;E<B;E+=3){const C=E,M=E+1,w=E+2;s=Ya(this,g,t,n,a,d,h,C,M,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const A=Math.max(0,u.start),m=Math.min(f.count,u.start+u.count);for(let p=A,g=m;p<g;p+=3){const x=p,v=p+1,E=p+2;s=Ya(this,r,t,n,a,d,h,x,v,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function ep(i,t,e,n,s,o,r,l){let f;if(t.side===Ke?f=n.intersectTriangle(r,o,s,!0,l):f=n.intersectTriangle(s,o,r,t.side===oo,l),f===null)return null;Ha.copy(l),Ha.applyMatrix4(i.matrixWorld);const a=e.ray.origin.distanceTo(Ha);return a<e.near||a>e.far?null:{distance:a,point:Ha.clone(),object:i}}function Ya(i,t,e,n,s,o,r,l,f,a){i.getVertexPosition(l,Na),i.getVertexPosition(f,Oa),i.getVertexPosition(a,ka);const d=ep(i,t,e,n,Na,Oa,ka,zh);if(d){const h=new K;Fi.getBarycoord(zh,Na,Oa,ka,h),s&&(d.uv=Fi.getInterpolatedAttribute(s,l,f,a,h,new Ht)),o&&(d.uv1=Fi.getInterpolatedAttribute(o,l,f,a,h,new Ht)),r&&(d.normal=Fi.getInterpolatedAttribute(r,l,f,a,h,new K),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const c={a:l,b:f,c:a,normal:new K,materialIndex:0};Fi.getNormal(Na,Oa,ka,c.normal),d.face=c,d.barycoord=h}return d}class Ts extends Sn{constructor(t=null,e=1,n=1,s,o,r,l,f,a=dn,d=dn,h,c){super(null,r,l,f,a,d,s,o,h,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cr extends We{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ir=new le,Kh=new le,Va=[],Wh=new Pi,np=new le,zr=new Zt,Kr=new Fs;class Jc extends Zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,np)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Wh.copy(t.boundingBox).applyMatrix4(ir),this.boundingBox.union(Wh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ir),Kr.copy(t.boundingSphere).applyMatrix4(ir),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=t.previousInstanceMatrix.clone()),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let l=0;l<n.length;l++)n[l]=s[r+l]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(n),t.ray.intersectsSphere(Kr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,ir),Kh.multiplyMatrices(n,ir),zr.matrixWorld=Kh,zr.raycast(t,Va);for(let r=0,l=Va.length;r<l;r++){const f=Va[r];f.instanceId=o,f.object=this,e.push(f)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,fo,Ti));const o=this.morphTexture.source.data.data;let r=0;for(let a=0;a<n.length;a++)r+=n[a];const l=this.geometry.morphTargetsRelative?1:1-r,f=s*t;return o[f]=l,o.set(n,f+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ul=new K,ip=new K,sp=new ee;class Js{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ul.subVectors(n,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Ul),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||sp.getNormalMatrix(t),s=this.coplanarPoint(Ul).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mo=new Fs,op=new Ht(.5,.5),za=new K;class Xc{constructor(t=new Js,e=new Js,n=new Js,s=new Js,o=new Js,r=new Js){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(o),l[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xi,n=!1){const s=this.planes,o=t.elements,r=o[0],l=o[1],f=o[2],a=o[3],d=o[4],h=o[5],c=o[6],u=o[7],A=o[8],m=o[9],p=o[10],g=o[11],x=o[12],v=o[13],E=o[14],B=o[15];if(s[0].setComponents(a-r,u-d,g-A,B-x).normalize(),s[1].setComponents(a+r,u+d,g+A,B+x).normalize(),s[2].setComponents(a+l,u+h,g+m,B+v).normalize(),s[3].setComponents(a-l,u-h,g-m,B-v).normalize(),n)s[4].setComponents(f,c,p,E).normalize(),s[5].setComponents(a-f,u-c,g-p,B-E).normalize();else if(s[4].setComponents(a-f,u-c,g-p,B-E).normalize(),e===Xi)s[5].setComponents(a+f,u+c,g+p,B+E).normalize();else if(e===ma)s[5].setComponents(f,c,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mo)}intersectsSprite(t){mo.center.set(0,0,0);const e=op.distanceTo(t.center);return mo.radius=.7071067811865476+e,mo.applyMatrix4(t.matrixWorld),this.intersectsSphere(mo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(za.x=s.normal.x>0?t.max.x:t.min.x,za.y=s.normal.y>0?t.max.y:t.min.y,za.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(za)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class rp extends Pr{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Jh=new le,tu=new Yu,Ka=new Fs,Wa=new K;class qc extends on{constructor(t=new ne,e=new rp){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=o,t.ray.intersectsSphere(Ka)===!1)return;Jh.copy(s).invert(),tu.copy(t.ray).applyMatrix4(Jh);const l=o/((this.scale.x+this.scale.y+this.scale.z)/3),f=l*l,a=n.index,h=n.attributes.position;if(a!==null){const c=Math.max(0,r.start),u=Math.min(a.count,r.start+r.count);for(let A=c,m=u;A<m;A++){const p=a.getX(A);Wa.fromBufferAttribute(h,p),Xh(Wa,p,f,s,t,e,this)}}else{const c=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let A=c,m=u;A<m;A++)Wa.fromBufferAttribute(h,A),Xh(Wa,A,f,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const l=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=o}}}}}function Xh(i,t,e,n,s,o,r){const l=tu.distanceSqToPoint(i);if(l<e){const f=new K;tu.closestPointToPoint(i,f),f.applyMatrix4(n);const a=s.ray.origin.distanceTo(f);if(a<s.near||a>s.far)return;o.push({distance:a,distanceToRay:Math.sqrt(l),point:f,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class T0 extends Sn{constructor(t=[],e=To,n,s,o,r,l,f,a,d){super(t,e,n,s,o,r,l,f,a,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ap extends Sn{constructor(t,e,n,s,o,r,l,f,a){super(t,e,n,s,o,r,l,f,a),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Is extends Sn{constructor(t,e,n=ii,s,o,r,l=dn,f=dn,a,d=bs,h=1){if(d!==bs&&d!==So)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:t,height:e,depth:h};super(c,s,o,r,l,f,d,n,a),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ku(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class cp extends Is{constructor(t,e=ii,n=To,s,o,r=dn,l=dn,f,a=bs){const d={width:t,height:t,depth:1},h=[d,d,d,d,d,d];super(t,t,e,n,s,o,r,l,f,a),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class U0 extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends ne{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const l=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const f=[],a=[],d=[],h=[];let c=0,u=0;A("z","y","x",-1,-1,n,e,t,r,o,0),A("z","y","x",1,-1,n,e,-t,r,o,1),A("x","z","y",1,1,t,n,e,s,r,2),A("x","z","y",1,-1,t,n,-e,s,r,3),A("x","y","z",1,-1,t,e,n,s,o,4),A("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(f),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2));function A(m,p,g,x,v,E,B,C,M,w,Q){const S=E/M,D=B/w,R=E/2,F=B/2,I=C/2,y=M+1,b=w+1;let _=0,N=0;const k=new K;for(let Y=0;Y<b;Y++){const j=Y*D-F;for(let P=0;P<y;P++){const O=P*S-R;k[m]=O*x,k[p]=j*v,k[g]=I,a.push(k.x,k.y,k.z),k[m]=0,k[p]=0,k[g]=C>0?1:-1,d.push(k.x,k.y,k.z),h.push(P/M),h.push(1-Y/w),_+=1}}for(let Y=0;Y<w;Y++)for(let j=0;j<M;j++){const P=c+j+y*Y,O=c+j+y*(Y+1),G=c+(j+1)+y*(Y+1),J=c+(j+1)+y*Y;f.push(P,O,J),f.push(O,G,J),N+=6}l.addGroup(u,N,Q),u+=N,c+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Vu extends ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],l=[],f=[],a=new K,d=new Ht;r.push(0,0,0),l.push(0,0,1),f.push(.5,.5);for(let h=0,c=3;h<=e;h++,c+=3){const u=n+h/e*s;a.x=t*Math.cos(u),a.y=t*Math.sin(u),r.push(a.x,a.y,a.z),l.push(0,0,1),d.x=(r[c]/t+1)/2,d.y=(r[c+1]/t+1)/2,f.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Pt(r,3)),this.setAttribute("normal",new Pt(l,3)),this.setAttribute("uv",new Pt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vu(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ei extends ne{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,l=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:l,thetaLength:f};const a=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],c=[],u=[];let A=0;const m=[],p=n/2;let g=0;x(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2));function x(){const E=new K,B=new K;let C=0;const M=(e-t)/n;for(let w=0;w<=o;w++){const Q=[],S=w/o,D=S*(e-t)+t;for(let R=0;R<=s;R++){const F=R/s,I=F*f+l,y=Math.sin(I),b=Math.cos(I);B.x=D*y,B.y=-S*n+p,B.z=D*b,h.push(B.x,B.y,B.z),E.set(y,M,b).normalize(),c.push(E.x,E.y,E.z),u.push(F,1-S),Q.push(A++)}m.push(Q)}for(let w=0;w<s;w++)for(let Q=0;Q<o;Q++){const S=m[Q][w],D=m[Q+1][w],R=m[Q+1][w+1],F=m[Q][w+1];(t>0||Q!==0)&&(d.push(S,D,F),C+=3),(e>0||Q!==o-1)&&(d.push(D,R,F),C+=3)}a.addGroup(g,C,0),g+=C}function v(E){const B=A,C=new Ht,M=new K;let w=0;const Q=E===!0?t:e,S=E===!0?1:-1;for(let R=1;R<=s;R++)h.push(0,p*S,0),c.push(0,S,0),u.push(.5,.5),A++;const D=A;for(let R=0;R<=s;R++){const I=R/s*f+l,y=Math.cos(I),b=Math.sin(I);M.x=Q*b,M.y=p*S,M.z=Q*y,h.push(M.x,M.y,M.z),c.push(0,S,0),C.x=y*.5+.5,C.y=b*.5*S+.5,u.push(C.x,C.y),A++}for(let R=0;R<s;R++){const F=B+R,I=D+R;E===!0?d.push(I,I+1,F):d.push(I+1,I,F),w+=3}a.addGroup(g,w,E===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class jc extends ne{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];l(s),a(n),d(),this.setAttribute("position",new Pt(o,3)),this.setAttribute("normal",new Pt(o.slice(),3)),this.setAttribute("uv",new Pt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(x){const v=new K,E=new K,B=new K;for(let C=0;C<e.length;C+=3)u(e[C+0],v),u(e[C+1],E),u(e[C+2],B),f(v,E,B,x)}function f(x,v,E,B){const C=B+1,M=[];for(let w=0;w<=C;w++){M[w]=[];const Q=x.clone().lerp(E,w/C),S=v.clone().lerp(E,w/C),D=C-w;for(let R=0;R<=D;R++)R===0&&w===C?M[w][R]=Q:M[w][R]=Q.clone().lerp(S,R/D)}for(let w=0;w<C;w++)for(let Q=0;Q<2*(C-w)-1;Q++){const S=Math.floor(Q/2);Q%2===0?(c(M[w][S+1]),c(M[w+1][S]),c(M[w][S])):(c(M[w][S+1]),c(M[w+1][S+1]),c(M[w+1][S]))}}function a(x){const v=new K;for(let E=0;E<o.length;E+=3)v.x=o[E+0],v.y=o[E+1],v.z=o[E+2],v.normalize().multiplyScalar(x),o[E+0]=v.x,o[E+1]=v.y,o[E+2]=v.z}function d(){const x=new K;for(let v=0;v<o.length;v+=3){x.x=o[v+0],x.y=o[v+1],x.z=o[v+2];const E=p(x)/2/Math.PI+.5,B=g(x)/Math.PI+.5;r.push(E,1-B)}A(),h()}function h(){for(let x=0;x<r.length;x+=6){const v=r[x+0],E=r[x+2],B=r[x+4],C=Math.max(v,E,B),M=Math.min(v,E,B);C>.9&&M<.1&&(v<.2&&(r[x+0]+=1),E<.2&&(r[x+2]+=1),B<.2&&(r[x+4]+=1))}}function c(x){o.push(x.x,x.y,x.z)}function u(x,v){const E=x*3;v.x=t[E+0],v.y=t[E+1],v.z=t[E+2]}function A(){const x=new K,v=new K,E=new K,B=new K,C=new Ht,M=new Ht,w=new Ht;for(let Q=0,S=0;Q<o.length;Q+=9,S+=6){x.set(o[Q+0],o[Q+1],o[Q+2]),v.set(o[Q+3],o[Q+4],o[Q+5]),E.set(o[Q+6],o[Q+7],o[Q+8]),C.set(r[S+0],r[S+1]),M.set(r[S+2],r[S+3]),w.set(r[S+4],r[S+5]),B.copy(x).add(v).add(E).divideScalar(3);const D=p(B);m(C,S+0,x,D),m(M,S+2,v,D),m(w,S+4,E,D)}}function m(x,v,E,B){B<0&&x.x===1&&(r[v]=x.x-1),E.x===0&&E.z===0&&(r[v]=B/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jc(t.vertices,t.indices,t.radius,t.detail)}}class yc extends jc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new yc(t.radius,t.detail)}}class Us{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let l=0,f=o-1,a;for(;l<=f;)if(s=Math.floor(l+(f-l)/2),a=n[s]-r,a<0)l=s+1;else if(a>0)f=s-1;else{f=s;break}if(s=f,n[s]===r)return s/(o-1);const d=n[s],c=n[s+1]-d,u=(r-d)/c;return(s+u)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),l=this.getPoint(o),f=e||(r.isVector2?new Ht:new K);return f.copy(l).sub(r).normalize(),f}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new K,s=[],o=[],r=[],l=new K,f=new le;for(let u=0;u<=t;u++){const A=u/t;s[u]=this.getTangentAt(A,new K)}o[0]=new K,r[0]=new K;let a=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),c=Math.abs(s[0].z);d<=a&&(a=d,n.set(1,0,0)),h<=a&&(a=h,n.set(0,1,0)),c<=a&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],l),r[0].crossVectors(s[0],o[0]);for(let u=1;u<=t;u++){if(o[u]=o[u-1].clone(),r[u]=r[u-1].clone(),l.crossVectors(s[u-1],s[u]),l.length()>Number.EPSILON){l.normalize();const A=Math.acos(ce(s[u-1].dot(s[u]),-1,1));o[u].applyMatrix4(f.makeRotationAxis(l,A))}r[u].crossVectors(s[u],o[u])}if(e===!0){let u=Math.acos(ce(o[0].dot(o[t]),-1,1));u/=t,s[0].dot(l.crossVectors(o[0],o[t]))>0&&(u=-u);for(let A=1;A<=t;A++)o[A].applyMatrix4(f.makeRotationAxis(s[A],u*A)),r[A].crossVectors(s[A],o[A])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class L0 extends Us{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,l=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=l,this.aRotation=f}getPoint(t,e=new Ht){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const l=this.aStartAngle+t*o;let f=this.aX+this.xRadius*Math.cos(l),a=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),c=f-this.aX,u=a-this.aY;f=c*d-u*h+this.aX,a=c*h+u*d+this.aY}return n.set(f,a)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class lp extends L0{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function zu(){let i=0,t=0,e=0,n=0;function s(o,r,l,f){i=o,t=l,e=-3*o+3*r-2*l-f,n=2*o-2*r+l+f}return{initCatmullRom:function(o,r,l,f,a){s(r,l,a*(l-o),a*(f-r))},initNonuniformCatmullRom:function(o,r,l,f,a,d,h){let c=(r-o)/a-(l-o)/(a+d)+(l-r)/d,u=(l-r)/d-(f-r)/(d+h)+(f-l)/h;c*=d,u*=d,s(r,l,c,u)},calc:function(o){const r=o*o,l=r*o;return i+t*o+e*r+n*l}}}const qh=new K,jh=new K,Ll=new zu,Pl=new zu,Nl=new zu;class P0 extends Us{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let l=Math.floor(r),f=r-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/o)+1)*o:f===0&&l===o-1&&(l=o-2,f=1);let a,d;this.closed||l>0?a=s[(l-1)%o]:(jh.subVectors(s[0],s[1]).add(s[0]),a=jh);const h=s[l%o],c=s[(l+1)%o];if(this.closed||l+2<o?d=s[(l+2)%o]:(qh.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=qh),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let A=Math.pow(a.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(c),u),p=Math.pow(c.distanceToSquared(d),u);m<1e-4&&(m=1),A<1e-4&&(A=m),p<1e-4&&(p=m),Ll.initNonuniformCatmullRom(a.x,h.x,c.x,d.x,A,m,p),Pl.initNonuniformCatmullRom(a.y,h.y,c.y,d.y,A,m,p),Nl.initNonuniformCatmullRom(a.z,h.z,c.z,d.z,A,m,p)}else this.curveType==="catmullrom"&&(Ll.initCatmullRom(a.x,h.x,c.x,d.x,this.tension),Pl.initCatmullRom(a.y,h.y,c.y,d.y,this.tension),Nl.initCatmullRom(a.z,h.z,c.z,d.z,this.tension));return n.set(Ll.calc(f),Pl.calc(f),Nl.calc(f)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Zh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,l=i*i,f=i*l;return(2*e-2*n+o+r)*f+(-3*e+3*n-2*o-r)*l+o*i+e}function fp(i,t){const e=1-i;return e*e*t}function up(i,t){return 2*(1-i)*i*t}function hp(i,t){return i*i*t}function ra(i,t,e,n){return fp(i,t)+up(i,e)+hp(i,n)}function dp(i,t){const e=1-i;return e*e*e*t}function Ap(i,t){const e=1-i;return 3*e*e*i*t}function pp(i,t){return 3*(1-i)*i*i*t}function gp(i,t){return i*i*i*t}function aa(i,t,e,n,s){return dp(i,t)+Ap(i,e)+pp(i,n)+gp(i,s)}class mp extends Us{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){const n=e,s=this.v0,o=this.v1,r=this.v2,l=this.v3;return n.set(aa(t,s.x,o.x,r.x,l.x),aa(t,s.y,o.y,r.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ep extends Us{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){const n=e,s=this.v0,o=this.v1,r=this.v2,l=this.v3;return n.set(aa(t,s.x,o.x,r.x,l.x),aa(t,s.y,o.y,r.y,l.y),aa(t,s.z,o.z,r.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xp extends Us{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends Us{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Cp extends Us{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ra(t,s.x,o.x,r.x),ra(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class N0 extends Us{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ra(t,s.x,o.x,r.x),ra(t,s.y,o.y,r.y),ra(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class vp extends Us{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),l=o-r,f=s[r===0?r:r-1],a=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Zh(l,f.x,a.x,d.x,h.x),Zh(l,f.y,a.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}}var Mp=Object.freeze({__proto__:null,ArcCurve:lp,CatmullRomCurve3:P0,CubicBezierCurve:mp,CubicBezierCurve3:Ep,EllipseCurve:L0,LineCurve:xp,LineCurve3:wp,QuadraticBezierCurve:Cp,QuadraticBezierCurve3:N0,SplineCurve:vp});class Zc extends jc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Zc(t.radius,t.detail)}}class $c extends ne{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);const o=[],r=[],l=[],f=[],a=[],d=1/e,h=new K,c=new Ht,u=new K,A=new K,m=new K;let p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.normalize(),f.push(u.x,u.y,u.z);break;case t.length-1:f.push(m.x,m.y,m.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,A.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),f.push(u.x,u.y,u.z),m.copy(A)}for(let x=0;x<=e;x++){const v=n+x*d*s,E=Math.sin(v),B=Math.cos(v);for(let C=0;C<=t.length-1;C++){h.x=t[C].x*E,h.y=t[C].y,h.z=t[C].x*B,r.push(h.x,h.y,h.z),c.x=x/e,c.y=C/(t.length-1),l.push(c.x,c.y);const M=f[3*C+0]*E,w=f[3*C+1],Q=f[3*C+0]*B;a.push(M,w,Q)}}for(let x=0;x<e;x++)for(let v=0;v<t.length-1;v++){const E=v+x*t.length,B=E,C=E+t.length,M=E+t.length+1,w=E+1;o.push(B,C,w),o.push(M,w,C)}this.setIndex(o),this.setAttribute("position",new Pt(r,3)),this.setAttribute("uv",new Pt(l,2)),this.setAttribute("normal",new Pt(a,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.points,t.segments,t.phiStart,t.phiLength)}}class oi extends ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,l=Math.floor(n),f=Math.floor(s),a=l+1,d=f+1,h=t/l,c=e/f,u=[],A=[],m=[],p=[];for(let g=0;g<d;g++){const x=g*c-r;for(let v=0;v<a;v++){const E=v*h-o;A.push(E,-x,0),m.push(0,0,1),p.push(v/l),p.push(1-g/f)}}for(let g=0;g<f;g++)for(let x=0;x<l;x++){const v=x+a*g,E=x+a*(g+1),B=x+1+a*(g+1),C=x+1+a*g;u.push(v,E,C),u.push(E,B,C)}this.setIndex(u),this.setAttribute("position",new Pt(A,3)),this.setAttribute("normal",new Pt(m,3)),this.setAttribute("uv",new Pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ln extends ne{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const f=Math.min(r+l,Math.PI);let a=0;const d=[],h=new K,c=new K,u=[],A=[],m=[],p=[];for(let g=0;g<=n;g++){const x=[],v=g/n;let E=0;g===0&&r===0?E=.5/e:g===n&&f===Math.PI&&(E=-.5/e);for(let B=0;B<=e;B++){const C=B/e;h.x=-t*Math.cos(s+C*o)*Math.sin(r+v*l),h.y=t*Math.cos(r+v*l),h.z=t*Math.sin(s+C*o)*Math.sin(r+v*l),A.push(h.x,h.y,h.z),c.copy(h).normalize(),m.push(c.x,c.y,c.z),p.push(C+E,1-v),x.push(a++)}d.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const v=d[g][x+1],E=d[g][x],B=d[g+1][x],C=d[g+1][x+1];(g!==0||r>0)&&u.push(v,E,C),(g!==n-1||f<Math.PI)&&u.push(E,B,C)}this.setIndex(u),this.setAttribute("position",new Pt(A,3)),this.setAttribute("normal",new Pt(m,3)),this.setAttribute("uv",new Pt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class va extends ne{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2,r=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o,thetaStart:r,thetaLength:l},n=Math.floor(n),s=Math.floor(s);const f=[],a=[],d=[],h=[],c=new K,u=new K,A=new K;for(let m=0;m<=n;m++){const p=r+m/n*l;for(let g=0;g<=s;g++){const x=g/s*o;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),A.subVectors(u,c).normalize(),d.push(A.x,A.y,A.z),h.push(g/s),h.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){const g=(s+1)*m+p-1,x=(s+1)*(m-1)+p-1,v=(s+1)*(m-1)+p,E=(s+1)*m+p;f.push(g,x,E),f.push(x,v,E)}this.setIndex(f),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new va(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ku extends ne{constructor(t=new N0(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const l=new K,f=new K,a=new Ht;let d=new K;const h=[],c=[],u=[],A=[];m(),this.setIndex(A),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(c,3)),this.setAttribute("uv",new Pt(u,2));function m(){for(let v=0;v<e;v++)p(v);p(o===!1?e:0),x(),g()}function p(v){d=t.getPointAt(v/e,d);const E=r.normals[v],B=r.binormals[v];for(let C=0;C<=s;C++){const M=C/s*Math.PI*2,w=Math.sin(M),Q=-Math.cos(M);f.x=Q*E.x+w*B.x,f.y=Q*E.y+w*B.y,f.z=Q*E.z+w*B.z,f.normalize(),c.push(f.x,f.y,f.z),l.x=d.x+n*f.x,l.y=d.y+n*f.y,l.z=d.z+n*f.z,h.push(l.x,l.y,l.z)}}function g(){for(let v=1;v<=e;v++)for(let E=1;E<=s;E++){const B=(s+1)*(v-1)+(E-1),C=(s+1)*v+(E-1),M=(s+1)*v+E,w=(s+1)*(v-1)+E;A.push(B,C,w),A.push(C,M,w)}}function x(){for(let v=0;v<=e;v++)for(let E=0;E<=s;E++)a.x=v/e,a.y=E/s,u.push(a.x,a.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Ku(new Mp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if($h(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($h(s[0])){const o=[];for(let r=0,l=s.length;r<l;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){const t={};for(let e=0;e<i.length;e++){const n=Ir(i[e]);for(const s in n)t[s]=n[s]}return t}function $h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function O0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const k0={clone:Ir,merge:yn};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class he extends Pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ir(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sp extends he{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ro extends Pr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jf,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ro,this.combine=bu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class G0 extends Pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rp extends Pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class H0 extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){this.dispatchEvent({type:"dispose"})}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Wu extends H0{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ol=new le,td=new K,ed=new K;class yp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xc,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;td.setFromMatrixPosition(t.matrixWorld),e.position.copy(td),ed.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ed),e.updateMatrixWorld(),Ol.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ol,e.coordinateSystem,e.reversedDepth),e.coordinateSystem===ma||e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ol)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ja=new K,Xa=new uo,Gi=new K;class Y0 extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,Xa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Xa,Gi.set(1,1,1)).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorld.decompose(Ja,Xa,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Xa,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Vs=new K,nd=new Ht,id=new Ht;class jn extends Y0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ea*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,nd,id),e.subVectors(id,nd)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const f=r.fullWidth,a=r.fullHeight;o+=r.offsetX*s/f,e-=r.offsetY*n/a,s*=r.width/f,n*=r.height/a}const l=this.filmOffset;l!==0&&(o+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Nr extends Y0{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,l=s+e,f=s-e;if(this.view!==null&&this.view.enabled){const a=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=a*this.view.offsetX,r=o+a*this.view.width,l-=d*this.view.offsetY,f=l-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,l,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class bp extends yp{constructor(){super(new Nr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ju extends H0{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new bp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class Ho extends ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const sr=-90,or=1;class Ip extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(sr,or,t,e);s.layers=this.layers,this.add(s);const o=new jn(sr,or,t,e);o.layers=this.layers,this.add(o);const r=new jn(sr,or,t,e);r.layers=this.layers,this.add(r);const l=new jn(sr,or,t,e);l.layers=this.layers,this.add(l);const f=new jn(sr,or,t,e);f.layers=this.layers,this.add(f);const a=new jn(sr,or,t,e);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,l,f]=e;for(const a of e)this.remove(a);if(t===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const a of e)this.add(a),a.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,l,f,a,d]=this.children,h=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(h,c,u),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class _p extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Ma extends Hu{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const sd=new le;class Fp{constructor(t,e,n=0,s=1/0){this.ray=new Yu(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sd),this}intersectObject(t,e=!0,n=[]){return eu(t,this,n,e),n.sort(od),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)eu(t[s],this,n,e);return n.sort(od),n}}function od(i,t){return i.distance-t.distance}function eu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,l=o.length;r<l;r++)eu(o[r],t,e,!0)}}const gh=class gh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){const o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=s,this}};gh.prototype.isMatrix2=!0;let rd=gh;function ad(i,t,e,n){const s=Tp(n);switch(e){case S0:return i*t;case fo:return i*t/s.components*s.byteLength;case Tu:return i*t/s.components*s.byteLength;case Lo:return i*t*2/s.components*s.byteLength;case Uu:return i*t*2/s.components*s.byteLength;case R0:return i*t*3/s.components*s.byteLength;case gi:return i*t*4/s.components*s.byteLength;case Lu:return i*t*4/s.components*s.byteLength;case oc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:case cc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vf:case Bf:return Math.max(i,16)*Math.max(t,8)/4;case Cf:case Mf:return Math.max(i,8)*Math.max(t,8)/2;case Qf:case Df:case Rf:case yf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sf:case Mc:case bf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case If:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _f:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ff:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Tf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Of:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case kf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Vf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zf:case Kf:case Wf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Jf:case Xf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bc:case qf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tp(i){switch(i){case Zn:case M0:return{byteLength:1,components:1};case pa:case B0:case ns:return{byteLength:2,components:1};case _u:case Fu:return{byteLength:2,components:4};case ii:case Iu:case Ti:return{byteLength:4,components:1};case Q0:case D0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yu}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yu);function V0(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Up(i){const t=new WeakMap;function e(l,f){const a=l.array,d=l.usage,h=a.byteLength,c=i.createBuffer();i.bindBuffer(f,c),i.bufferData(f,a,d),l.onUploadCallback();let u;if(a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)l.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:c,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,f,a){const d=f.array,h=f.updateRanges;if(i.bindBuffer(a,l),h.length===0)i.bufferSubData(a,0,d);else{h.sort((u,A)=>u.start-A.start);let c=0;for(let u=1;u<h.length;u++){const A=h[c],m=h[u];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++c,h[c]=m)}h.length=c+1;for(let u=0,A=h.length;u<A;u++){const m=h[u];i.bufferSubData(a,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const f=t.get(l);f&&(i.deleteBuffer(f.buffer),t.delete(l))}function r(l,f){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const a=t.get(l);if(a===void 0)t.set(l,e(l,f));else if(a.version<l.version){if(a.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,l,f),a.version=l.version}}return{get:s,remove:o,update:r}}var Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Yp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ag=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",dg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mg=`#ifdef USE_GRADIENTMAP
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,Tg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ug=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Cm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,Dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ym=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`#include <common>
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
}`,Ym=`#if DEPTH_PACKING == 3200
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
}`,Vm=`#define DISTANCE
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
}`,zm=`#define DISTANCE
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
void main () {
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Zm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,t2=`#define MATCAP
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
}`,e2=`#define MATCAP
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
}`,n2=`#define NORMAL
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
}`,i2=`#define NORMAL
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
}`,s2=`#define PHONG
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
}`,o2=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,r2=`#define STANDARD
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
}`,a2=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
}`,c2=`#define TOON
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
}`,l2=`#define TOON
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
}`,f2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,d2=`uniform vec3 color;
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
}`,A2=`uniform float rotation;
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
}`,p2=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Lp,alphahash_pars_fragment:Pp,alphamap_fragment:Np,alphamap_pars_fragment:Op,alphatest_fragment:kp,alphatest_pars_fragment:Gp,aomap_fragment:Hp,aomap_pars_fragment:Yp,batching_pars_vertex:Vp,batching_vertex:zp,begin_vertex:Kp,beginnormal_vertex:Wp,bsdfs:Jp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:jp,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:$p,clipping_planes_vertex:tg,color_fragment:eg,color_pars_fragment:ng,color_pars_vertex:ig,color_vertex:sg,common:og,cube_uv_reflection_fragment:rg,defaultnormal_vertex:ag,displacementmap_pars_vertex:cg,displacementmap_vertex:lg,emissivemap_fragment:fg,emissivemap_pars_fragment:ug,colorspace_fragment:hg,colorspace_pars_fragment:dg,envmap_fragment:Ag,envmap_common_pars_fragment:pg,envmap_pars_fragment:gg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Rg,envmap_vertex:Eg,fog_vertex:xg,fog_pars_vertex:wg,fog_fragment:Cg,fog_pars_fragment:vg,gradientmap_pars_fragment:Mg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:Dg,lights_pars_begin:Sg,lights_toon_fragment:yg,lights_toon_pars_fragment:bg,lights_phong_fragment:Ig,lights_phong_pars_fragment:_g,lights_physical_fragment:Fg,lights_physical_pars_fragment:Tg,lights_fragment_begin:Ug,lights_fragment_maps:Lg,lights_fragment_end:Pg,lightprobes_pars_fragment:Ng,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:Hg,map_fragment:Yg,map_pars_fragment:Vg,map_particle_fragment:zg,map_particle_pars_fragment:Kg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:jg,morphtarget_pars_vertex:Zg,morphtarget_vertex:$g,normal_fragment_begin:tm,normal_fragment_maps:em,normal_pars_fragment:nm,normal_pars_vertex:im,normal_vertex:sm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:cm,iridescence_pars_fragment:lm,opaque_fragment:fm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:dm,dithering_fragment:Am,dithering_pars_fragment:pm,roughnessmap_fragment:gm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:xm,shadowmap_vertex:wm,shadowmask_pars_fragment:Cm,skinbase_vertex:vm,skinning_pars_vertex:Mm,skinning_vertex:Bm,skinnormal_vertex:Qm,specularmap_fragment:Dm,specularmap_pars_fragment:Sm,tonemapping_fragment:Rm,tonemapping_pars_fragment:ym,transmission_fragment:bm,transmission_pars_fragment:Im,uv_pars_fragment:_m,uv_pars_vertex:Fm,uv_vertex:Tm,worldpos_vertex:Um,background_vert:Lm,background_frag:Pm,backgroundCube_vert:Nm,backgroundCube_frag:Om,cube_vert:km,cube_frag:Gm,depth_vert:Hm,depth_frag:Ym,distance_vert:Vm,distance_frag:zm,equirect_vert:Km,equirect_frag:Wm,linedashed_vert:Jm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:jm,meshlambert_vert:Zm,meshlambert_frag:$m,meshmatcap_vert:t2,meshmatcap_frag:e2,meshnormal_vert:n2,meshnormal_frag:i2,meshphong_vert:s2,meshphong_frag:o2,meshphysical_vert:r2,meshphysical_frag:a2,meshtoon_vert:c2,meshtoon_frag:l2,points_vert:f2,points_frag:u2,shadow_vert:h2,shadow_frag:d2,sprite_vert:A2,sprite_frag:p2},It={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Vi={basic:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:yn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:yn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:yn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Yt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:yn([It.points,It.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:yn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:yn([It.common,It.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:yn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:yn([It.sprite,It.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:yn([It.common,It.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:yn([It.lights,It.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Vi.physical={uniforms:yn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const qa={r:0,b:0,g:0},g2=new le,z0=new ee;z0.set(-1,0,0,0,1,0,0,0,1);function m2(i,t,e,n,s,o){const r=new Yt(0);let l=s===!0?0:1,f,a,d=null,h=0,c=null;function u(x){let v=x.isScene===!0?x.background:null;if(v&&v.isTexture){const E=x.backgroundBlurriness>0;v=t.get(v,E)}return v}function A(x){let v=!1;const E=u(x);E===null?p(r,l):E&&E.isColor&&(p(E,1),v=!0);const B=i.xr.getEnvironmentBlendMode();B==="additive"?e.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,v){const E=u(v);E&&(E.isCubeTexture||E.mapping===Kc)?(a===void 0&&(a=new Zt(new ti(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:Ir(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),a.geometry.deleteAttribute("uv"),a.onBeforeRender=function(B,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(a.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(a)),a.material.uniforms.envMap.value=E,a.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,a.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,a.material.uniforms.backgroundRotation.value.setFromMatrix4(g2.makeRotationFromEuler(v.backgroundRotation)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&a.material.uniforms.backgroundRotation.value.premultiply(z0),a.material.toneMapped=de.getTransfer(E.colorSpace)!==Ce,(d!==E||h!==E.version||c!==i.toneMapping)&&(a.material.needsUpdate=!0,d=E,h=E.version,c=i.toneMapping),a.layers.enableAll(),x.unshift(a,a.geometry,a.material,0,0,null)):E&&E.isTexture&&(f===void 0&&(f=new Zt(new oi(2,2),new he({name:"BackgroundMaterial",uniforms:Ir(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=E,f.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,f.material.toneMapped=de.getTransfer(E.colorSpace)!==Ce,E.matrixAutoUpdate===!0&&E.updateMatrix(),f.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||c!==i.toneMapping)&&(f.material.needsUpdate=!0,d=E,h=E.version,c=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null))}function p(x,v){x.getRGB(qa,O0(i)),e.buffers.color.setClear(qa.r,qa.g,qa.b,v,o)}function g(){a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,v=1){r.set(x),l=v,p(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(r,l)},render:A,addToRenderList:m,dispose:g}}function E2(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null);let o=s,r=!1;function l(D,R,F,I,y){let b=!1;const _=h(D,I,F,R);o!==_&&(o=_,a(o.object)),b=u(D,I,F,y),b&&A(D,I,F,y),y!==null&&t.update(y,i.ELEMENT_ARRAY_BUFFER),(b||r)&&(r=!1,E(D,R,F,I),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(y).buffer))}function f(){return i.createVertexArray()}function a(D){return i.bindVertexArray(D)}function d(D){return i.deleteVertexArray(D)}function h(D,R,F,I){const y=I.wireframe===!0;let b=n[R.id];b===void 0&&(b={},n[R.id]=b);const _=D.isInstancedMesh===!0?D.id:0;let N=b[_];N===void 0&&(N={},b[_]=N);let k=N[F.id];k===void 0&&(k={},N[F.id]=k);let Y=k[y];return Y===void 0&&(Y=c(f()),k[y]=Y),Y}function c(D){const R=[],F=[],I=[];for(let y=0;y<e;y++)R[y]=0,F[y]=0,I[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:F,attributeDivisors:I,object:D,attributes:{},index:null}}function u(D,R,F,I){const y=o.attributes,b=R.attributes;let _=0;const N=F.getAttributes();for(const k in N)if(N[k].location>=0){const j=y[k];let P=b[k];if(P===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(P=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(P=D.instanceColor)),j===void 0||j.attribute!==P||P&&j.data!==P.data)return!0;_++}return o.attributesNum!==_||o.index!==I}function A(D,R,F,I){const y={},b=R.attributes;let _=0;const N=F.getAttributes();for(const k in N)if(N[k].location>=0){let j=b[k];j===void 0&&(k==="instanceMatrix"&&D.instanceMatrix&&(j=D.instanceMatrix),k==="instanceColor"&&D.instanceColor&&(j=D.instanceColor));const P={};P.attribute=j,j&&j.data&&(P.data=j.data),y[k]=P,_++}o.attributes=y,o.attributesNum=_,o.index=I}function m(){const D=o.newAttributes;for(let R=0,F=D.length;R<F;R++)D[R]=0}function p(D){g(D,0)}function g(D,R){const F=o.newAttributes,I=o.enabledAttributes,y=o.attributeDivisors;F[D]=1,I[D]===0&&(i.enableVertexAttribArray(D),I[D]=1),y[D]!==R&&(i.vertexAttribDivisor(D,R),y[D]=R)}function x(){const D=o.newAttributes,R=o.enabledAttributes;for(let F=0,I=R.length;F<I;F++)R[F]!==D[F]&&(i.disableVertexAttribArray(F),R[F]=0)}function v(D,R,F,I,y,b,_){_===!0?i.vertexAttribIPointer(D,R,F,y,b):i.vertexAttribPointer(D,R,F,I,y,b)}function E(D,R,F,I){m();const y=I.attributes,b=F.getAttributes(),_=R.defaultAttributeValues;for(const N in b){const k=b[N];if(k.location>=0){let Y=y[N];if(Y===void 0&&(N==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),N==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),Y!==void 0){const j=Y.normalized,P=Y.itemSize,O=t.get(Y);if(O===void 0)continue;const G=O.buffer,J=O.type,V=O.bytesPerElement,tt=J===i.INT||J===i.UNSIGNED_INT||Y.gpuType===Iu;if(Y.isInterleavedBufferAttribute){const q=Y.data,ft=q.stride,mt=Y.offset;if(q.isInstancedInterleavedBuffer){for(let lt=0;lt<k.locationSize;lt++)g(k.location+lt,q.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let lt=0;lt<k.locationSize;lt++)p(k.location+lt);i.bindBuffer(i.ARRAY_BUFFER,G);for(let lt=0;lt<k.locationSize;lt++)v(k.location+lt,P/k.locationSize,J,j,ft*V,(mt+P/k.locationSize*lt)*V,tt)}else{if(Y.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)g(k.location+q,Y.meshPerAttribute);D.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let q=0;q<k.locationSize;q++)p(k.location+q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let q=0;q<k.locationSize;q++)v(k.location+q,P/k.locationSize,J,j,P*V,P/k.locationSize*q*V,tt)}}else if(_!==void 0){const j=_[N];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}x()}function B(){Q();for(const D in n){const R=n[D];for(const F in R){const I=R[F];for(const y in I){const b=I[y];for(const _ in b)d(b[_].object),delete b[_];delete I[y]}}delete n[D]}}function C(D){if(n[D.id]===void 0)return;const R=n[D.id];for(const F in R){const I=R[F];for(const y in I){const b=I[y];for(const _ in b)d(b[_].object),delete b[_];delete I[y]}}delete n[D.id]}function M(D){for(const R in n){const F=n[R];for(const I in F){const y=F[I];if(y[D.id]===void 0)continue;const b=y[D.id];for(const _ in b)d(b[_].object),delete b[_];delete y[D.id]}}}function w(D){for(const R in n){const F=n[R],I=D.isInstancedMesh===!0?D.id:0,y=F[I];if(y!==void 0){for(const b in y){const _=y[b];for(const N in _)d(_[N].object),delete _[N];delete y[b]}delete F[I],Object.keys(F).length===0&&delete n[R]}}}function Q(){S(),r=!0,o!==s&&(o=s,a(o.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Q,resetDefaultState:S,dispose:B,releaseStatesOfGeometry:C,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:m,enableAttribute:p,disableUnusedAttributes:x}}function x2(i,t,e){let n;function s(f){n=f}function o(f,a){i.drawArrays(n,f,a),e.update(a,n,1)}function r(f,a,d){d!==0&&(i.drawArraysInstanced(n,f,a,d),e.update(a,n,d))}function l(f,a,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,a,0,d);let c=0;for(let u=0;u<d;u++)c+=a[u];e.update(c,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=l}function w2(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==gi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(M){const w=M===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Zn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Ti&&!w)}function f(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=e.precision!==void 0?e.precision:"highp";const d=f(a);d!==a&&($t("WebGLRenderer:",a,"not supported, using",d,"instead."),a=d);const h=e.logarithmicDepthBuffer===!0,c=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&c===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=i.getParameter(i.MAX_SAMPLES),C=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:f,textureFormatReadable:r,textureTypeReadable:l,precision:a,logarithmicDepthBuffer:h,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:E,maxSamples:B,samples:C}}function C2(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Js,l=new ee,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(h,c){const u=h.length!==0||c||n!==0||s;return s=c,n=h.length,u},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,c){e=d(h,c,0)},this.setState=function(h,c,u){const A=h.clippingPlanes,m=h.clipIntersection,p=h.clipShadows,g=i.get(h);if(!s||A===null||A.length===0||o&&!p)o?d(null):a();else{const x=o?0:n,v=x*4;let E=g.clippingState||null;f.value=E,E=d(A,c,v,u);for(let B=0;B!==v;++B)E[B]=e[B];g.clippingState=E,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function a(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,c,u,A){const m=h!==null?h.length:0;let p=null;if(m!==0){if(p=f.value,A!==!0||p===null){const g=u+m*4,x=c.matrixWorldInverse;l.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let v=0,E=u;v!==m;++v,E+=4)r.copy(h[v]).applyMatrix4(x,l),r.normal.toArray(p,E),p[E+3]=r.constant}f.value=p,f.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}const js=4,cd=[.125,.215,.35,.446,.526,.582],vo=20,v2=256,Wr=new Nr,ld=new Yt;let kl=null,Gl=0,Hl=0,Yl=!1;const M2=new K;class fd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){const{size:r=256,position:l=M2}=o;kl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(t,n,s,f,l),e>0&&this._blur(f,0,0,e),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,Gl,Hl),this._renderer.xr.enabled=Yl,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===To||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),Gl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:ns,format:gi,colorSpace:Qc,depthBuffer:!1},s=ud(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ud(t,e,n);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=B2(o)),this._blurMaterial=D2(o,t,e),this._ggxMaterial=Q2(o,t,e)}return s}_compileMaterial(t){const e=new Zt(new ne,t);this._renderer.compile(e,Wr)}_sceneToCubeUV(t,e,n,s,o){const f=new jn(90,1,e,n),a=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,c=h.autoClear,u=h.toneMapping;h.getClearColor(ld),h.toneMapping=ts,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Zt(new ti,new Ss({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1})));const m=this._backgroundBox,p=m.material;let g=!1;const x=t.background;x?x.isColor&&(p.color.copy(x),t.background=null,g=!0):(p.color.copy(ld),g=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(f.up.set(0,a[v],0),f.position.set(o.x,o.y,o.z),f.lookAt(o.x+d[v],o.y,o.z)):E===1?(f.up.set(0,0,a[v]),f.position.set(o.x,o.y,o.z),f.lookAt(o.x,o.y+d[v],o.z)):(f.up.set(0,a[v],0),f.position.set(o.x,o.y,o.z),f.lookAt(o.x,o.y,o.z+d[v]));const B=this._cubeSize;rr(s,E*B,v>2?B:0,B,B),h.setRenderTarget(s),g&&h.render(m,f),h.render(t,f)}h.toneMapping=u,h.autoClear=c,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===To||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hd());const o=s?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=o;const l=o.uniforms;l.envMap.value=t;const f=this._cubeSize;rr(e,0,0,3*f,2*f),n.setRenderTarget(e),n.render(r,Wr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(t,o-1,o);e.autoClear=n}_applyGGXFilter(t,e,n){const s=this._renderer,o=this._pingPongRenderTarget,r=this._ggxMaterial,l=this._lodMeshes[n];l.material=r;const f=r.uniforms,a=n/(this._lodMeshes.length-1),d=e/(this._lodMeshes.length-1),h=Math.sqrt(a*a-d*d),c=0+a*1.25,u=h*c,{_lodMax:A}=this,m=this._sizeLods[n],p=3*m*(n>A-js?n-A+js:0),g=4*(this._cubeSize-m);f.envMap.value=t.texture,f.roughness.value=u,f.mipInt.value=A-e,rr(o,p,g,3*m,2*m),s.setRenderTarget(o),s.render(l,Wr),f.envMap.value=o.texture,f.roughness.value=0,f.mipInt.value=A-n,rr(t,p,g,3*m,2*m),s.setRenderTarget(t),s.render(l,Wr)}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,l){const f=this._renderer,a=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&pe("blur direction must be either latitudinal or longitudinal!");const d=3,h=this._lodMeshes[s];h.material=a;const c=a.uniforms,u=this._sizeLods[n]-1,A=isFinite(o)?Math.PI/(2*u):2*Math.PI/(2*vo-1),m=o/A,p=isFinite(o)?1+Math.floor(d*m):vo;p>vo&&$t(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${vo}`);const g=[];let x=0;for(let M=0;M<vo;++M){const w=M/m,Q=Math.exp(-w*w/2);g.push(Q),M===0?x+=Q:M<p&&(x+=2*Q)}for(let M=0;M<g.length;M++)g[M]=g[M]/x;c.envMap.value=t.texture,c.samples.value=p,c.weights.value=g,c.latitudinal.value=r==="latitudinal",l&&(c.poleAxis.value=l);const{_lodMax:v}=this;c.dTheta.value=A,c.mipInt.value=v-n;const E=this._sizeLods[s],B=3*E*(s>v-js?s-v+js:0),C=4*(this._cubeSize-E);rr(e,B,C,3*E,2*E),f.setRenderTarget(e),f.render(h,Wr)}}function B2(i){const t=[],e=[],n=[];let s=i;const o=i-js+1+cd.length;for(let r=0;r<o;r++){const l=Math.pow(2,s);t.push(l);let f=1/l;r>i-js?f=cd[r-i+js-1]:r===0&&(f=0),e.push(f);const a=1/(l-2),d=-a,h=1+a,c=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,A=6,m=3,p=2,g=1,x=new Float32Array(m*A*u),v=new Float32Array(p*A*u),E=new Float32Array(g*A*u);for(let C=0;C<u;C++){const M=C%3*2/3-1,w=C>2?0:-1,Q=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];x.set(Q,m*A*C),v.set(c,p*A*C);const S=[C,C,C,C,C,C];E.set(S,g*A*C)}const B=new ne;B.setAttribute("position",new We(x,m)),B.setAttribute("uv",new We(v,p)),B.setAttribute("faceIndex",new We(E,g)),n.push(new Zt(B,null)),s>js&&s--}return{lodMeshes:n,sizeLods:t,sigmas:e}}function ud(i,t,e){const n=new pn(i,t,e);return n.texture.mapping=Kc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Q2(i,t,e){return new he({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:v2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function D2(i,t,e){const n=new Float32Array(vo),s=new K(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:vo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function hd(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function dd(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function tl(){return`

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
	`}class K0 extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new T0(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ti(5,5,5),o=new he({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Bs});o.uniforms.tEquirect.value=e;const r=new Zt(s,o),l=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Ye),new Ip(1,10,this).update(t,r),e.minFilter=l,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}function S2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,u=!1){return c==null?null:u?r(c):o(c)}function o(c){if(c&&c.isTexture){const u=c.mapping;if(u===ul||u===hl)if(t.has(c)){const A=t.get(c).texture;return l(A,c.mapping)}else{const A=c.image;if(A&&A.height>0){const m=new K0(A.height);return m.fromEquirectangularTexture(i,c),t.set(c,m),c.addEventListener("dispose",a),l(m.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture){const u=c.mapping,A=u===ul||u===hl,m=u===To||u===br;if(A||m){let p=e.get(c);const g=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==g)return n===null&&(n=new fd(i)),p=A?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),p.texture;if(p!==void 0)return p.texture;{const x=c.image;return A&&x&&x.height>0||m&&x&&f(x)?(n===null&&(n=new fd(i)),p=A?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),c.addEventListener("dispose",d),p.texture):null}}}return c}function l(c,u){return u===ul?c.mapping=To:u===hl&&(c.mapping=br),c}function f(c){let u=0;const A=6;for(let m=0;m<A;m++)c[m]!==void 0&&u++;return u===A}function a(c){const u=c.target;u.removeEventListener("dispose",a);const A=t.get(u);A!==void 0&&(t.delete(u),A.dispose())}function d(c){const u=c.target;u.removeEventListener("dispose",d);const A=e.get(u);A!==void 0&&(e.delete(u),A.dispose())}function h(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function R2(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&$f("WebGLRenderer: "+n+" extension not supported."),s}}}function y2(i,t,e,n){const s={},o=new WeakMap;function r(h){const c=h.target;c.index!==null&&t.remove(c.index);for(const A in c.attributes)t.remove(c.attributes[A]);c.removeEventListener("dispose",r),delete s[c.id];const u=o.get(c);u&&(t.remove(u),o.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function l(h,c){return s[c.id]===!0||(c.addEventListener("dispose",r),s[c.id]=!0,e.memory.geometries++),c}function f(h){const c=h.attributes;for(const u in c)t.update(c[u],i.ARRAY_BUFFER)}function a(h){const c=[],u=h.index,A=h.attributes.position;let m=0;if(A===void 0)return;if(u!==null){const x=u.array;m=u.version;for(let v=0,E=x.length;v<E;v+=3){const B=x[v+0],C=x[v+1],M=x[v+2];c.push(B,C,C,M,M,B)}}else{const x=A.array;m=A.version;for(let v=0,E=x.length/3-1;v<E;v+=3){const B=v+0,C=v+1,M=v+2;c.push(B,C,C,M,M,B)}}const p=new(A.count>=65535?F0:_0)(c,1);p.version=m;const g=o.get(h);g&&t.remove(g),o.set(h,p)}function d(h){const c=o.get(h);if(c){const u=h.index;u!==null&&c.version<u.version&&a(h)}else a(h);return o.get(h)}return{get:l,update:f,getWireframeAttribute:d}}function b2(i,t,e){let n;function s(h){n=h}let o,r;function l(h){o=h.type,r=h.bytesPerElement}function f(h,c){i.drawElements(n,c,o,h*r),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawElementsInstanced(n,c,o,h*r,u),e.update(c,n,u))}function d(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,o,h,0,u);let m=0;for(let p=0;p<u;p++)m+=c[p];e.update(m,n,1)}this.setMode=s,this.setIndex=l,this.render=f,this.renderInstances=a,this.renderMultiDraw=d}function I2(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,l){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=l*(o/3);break;case i.LINES:e.lines+=l*(o/2);break;case i.LINE_STRIP:e.lines+=l*(o-1);break;case i.LINE_LOOP:e.lines+=l*o;break;case i.POINTS:e.points+=l*o;break;default:pe("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _2(i,t,e){const n=new WeakMap,s=new Oe;function o(r,l,f){const a=r.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=d!==void 0?d.length:0;let c=n.get(l);if(c===void 0||c.count!==h){let S=function(){w.dispose(),n.delete(l),l.removeEventListener("dispose",S)};var u=S;c!==void 0&&c.texture.dispose();const A=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,p=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],v=l.morphAttributes.color||[];let E=0;A===!0&&(E=1),m===!0&&(E=2),p===!0&&(E=3);let B=l.attributes.position.count*E,C=1;B>t.maxTextureSize&&(C=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const M=new Float32Array(B*C*4*h),w=new b0(M,B,C,h);w.type=Ti,w.needsUpdate=!0;const Q=E*4;for(let D=0;D<h;D++){const R=g[D],F=x[D],I=v[D],y=B*C*4*D;for(let b=0;b<R.count;b++){const _=b*Q;A===!0&&(s.fromBufferAttribute(R,b),M[y+_+0]=s.x,M[y+_+1]=s.y,M[y+_+2]=s.z,M[y+_+3]=0),m===!0&&(s.fromBufferAttribute(F,b),M[y+_+4]=s.x,M[y+_+5]=s.y,M[y+_+6]=s.z,M[y+_+7]=0),p===!0&&(s.fromBufferAttribute(I,b),M[y+_+8]=s.x,M[y+_+9]=s.y,M[y+_+10]=s.z,M[y+_+11]=I.itemSize===4?s.w:1)}}c={count:h,texture:w,size:new Ht(B,C)},n.set(l,c),l.addEventListener("dispose",S)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let A=0;for(let p=0;p<a.length;p++)A+=a[p];const m=l.morphTargetsRelative?1:1-A;f.getUniforms().setValue(i,"morphTargetBaseInfluence",m),f.getUniforms().setValue(i,"morphTargetInfluences",a)}f.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:o}}function F2(i,t,e,n,s){let o=new WeakMap;function r(a){const d=s.render.frame,h=a.geometry,c=t.get(a,h);if(o.get(c)!==d&&(t.update(c),o.set(c,d)),a.isInstancedMesh&&(a.hasEventListener("dispose",f)===!1&&a.addEventListener("dispose",f),o.get(a)!==d&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),o.set(a,d))),a.isSkinnedMesh){const u=a.skeleton;o.get(u)!==d&&(u.update(),o.set(u,d))}return c}function l(){o=new WeakMap}function f(a){const d=a.target;d.removeEventListener("dispose",f),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:l}}const T2={[p0]:"LINEAR_TONE_MAPPING",[g0]:"REINHARD_TONE_MAPPING",[m0]:"CINEON_TONE_MAPPING",[E0]:"ACES_FILMIC_TONE_MAPPING",[w0]:"AGX_TONE_MAPPING",[C0]:"NEUTRAL_TONE_MAPPING",[x0]:"CUSTOM_TONE_MAPPING"};function U2(i,t,e,n,s){const o=new pn(t,e,{type:i,depthBuffer:n,stencilBuffer:s,depthTexture:n?new Is(t,e):void 0}),r=new pn(t,e,{type:ns,depthBuffer:!1,stencilBuffer:!1}),l=new ne;l.setAttribute("position",new Pt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Pt([0,2,0,0,2,0],2));const f=new Sp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),a=new Zt(l,f),d=new Nr(-1,1,1,-1,0,1);let h=null,c=null,u=!1,A,m=null,p=[],g=!1;this.setSize=function(x,v){o.setSize(x,v),r.setSize(x,v);for(let E=0;E<p.length;E++){const B=p[E];B.setSize&&B.setSize(x,v)}},this.setEffects=function(x){p=x,g=p.length>0&&p[0].isRenderPass===!0;const v=o.width,E=o.height;for(let B=0;B<p.length;B++){const C=p[B];C.setSize&&C.setSize(v,E)}},this.begin=function(x,v){if(u||x.toneMapping===ts&&p.length===0)return!1;if(m=v,v!==null){const E=v.width,B=v.height;(o.width!==E||o.height!==B)&&this.setSize(E,B)}return g===!1&&x.setRenderTarget(o),A=x.toneMapping,x.toneMapping=ts,!0},this.hasRenderPass=function(){return g},this.end=function(x,v){x.toneMapping=A,u=!0;let E=o,B=r;for(let C=0;C<p.length;C++){const M=p[C];if(M.enabled!==!1&&(M.render(x,B,E,v),M.needsSwap!==!1)){const w=E;E=B,B=w}}if(h!==x.outputColorSpace||c!==x.toneMapping){h=x.outputColorSpace,c=x.toneMapping,f.defines={},de.getTransfer(h)===Ce&&(f.defines.SRGB_TRANSFER="");const C=T2[c];C&&(f.defines[C]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(m),x.render(a,d),m=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),r.dispose(),l.dispose(),f.dispose()}}const W0=new Sn,nu=new Is(1,1),J0=new b0,X0=new Y1,q0=new T0,Ad=[],pd=[],gd=new Float32Array(16),md=new Float32Array(9),Ed=new Float32Array(4);function Or(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Ad[s];if(o===void 0&&(o=new Float32Array(s),Ad[s]=o),t!==0){n.toArray(o,0);for(let r=1,l=0;r!==t;++r)l+=e,i[r].toArray(o,l)}return o}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function el(i,t){let e=pd[t];e===void 0&&(e=new Int32Array(t),pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function P2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function N2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function O2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function k2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;Ed.set(n),i.uniformMatrix2fv(this.addr,!1,Ed),cn(e,n)}}function G2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;md.set(n),i.uniformMatrix3fv(this.addr,!1,md),cn(e,n)}}function H2(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;gd.set(n),i.uniformMatrix4fv(this.addr,!1,gd),cn(e,n)}}function Y2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function V2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function z2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function K2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function W2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function X2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function q2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function j2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(nu.compareFunction=e.isReversedDepthBuffer()?Nu:Pu,o=nu):o=W0,e.setTexture2D(t||o,s)}function Z2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||X0,s)}function $2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||q0,s)}function tE(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||J0,s)}function eE(i){switch(i){case 5126:return L2;case 35664:return P2;case 35665:return N2;case 35666:return O2;case 35674:return k2;case 35675:return G2;case 35676:return H2;case 5124:case 35670:return Y2;case 35667:case 35671:return V2;case 35668:case 35672:return z2;case 35669:case 35673:return K2;case 5125:return W2;case 36294:return J2;case 36295:return X2;case 36296:return q2;case 35678:case 36198:case 36298:case 36306:case 35682:return j2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return $2;case 36289:case 36303:case 36311:case 36292:return tE}}function nE(i,t){i.uniform1fv(this.addr,t)}function iE(i,t){const e=Or(t,this.size,2);i.uniform2fv(this.addr,e)}function sE(i,t){const e=Or(t,this.size,3);i.uniform3fv(this.addr,e)}function oE(i,t){const e=Or(t,this.size,4);i.uniform4fv(this.addr,e)}function rE(i,t){const e=Or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function aE(i,t){const e=Or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cE(i,t){const e=Or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lE(i,t){i.uniform1iv(this.addr,t)}function fE(i,t){i.uniform2iv(this.addr,t)}function uE(i,t){i.uniform3iv(this.addr,t)}function hE(i,t){i.uniform4iv(this.addr,t)}function dE(i,t){i.uniform1uiv(this.addr,t)}function AE(i,t){i.uniform2uiv(this.addr,t)}function pE(i,t){i.uniform3uiv(this.addr,t)}function gE(i,t){i.uniform4uiv(this.addr,t)}function mE(i,t,e){const n=this.cache,s=t.length,o=el(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=nu:r=W0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||r,o[l])}function EE(i,t,e){const n=this.cache,s=t.length,o=el(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||X0,o[r])}function xE(i,t,e){const n=this.cache,s=t.length,o=el(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||q0,o[r])}function wE(i,t,e){const n=this.cache,s=t.length,o=el(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||J0,o[r])}function CE(i){switch(i){case 5126:return nE;case 35664:return iE;case 35665:return sE;case 35666:return oE;case 35674:return rE;case 35675:return aE;case 35676:return cE;case 5124:case 35670:return lE;case 35667:case 35671:return fE;case 35668:case 35672:return uE;case 35669:case 35673:return hE;case 5125:return dE;case 36294:return AE;case 36295:return pE;case 36296:return gE;case 35678:case 36198:case 36298:case 36306:case 35682:return mE;case 35679:case 36299:case 36307:return EE;case 35680:case 36300:case 36308:case 36293:return xE;case 36289:case 36303:case 36311:case 36292:return wE}}class vE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=eE(e.type)}}class ME{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=CE(e.type)}}class BE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const l=s[o];l.setValue(t,e[l.id],n)}}}const Vl=/(\w+)(\])?(\[|\.)?/g;function xd(i,t){i.seq.push(t),i.map[t.id]=t}function QE(i,t,e){const n=i.name,s=n.length;for(Vl.lastIndex=0;;){const o=Vl.exec(n),r=Vl.lastIndex;let l=o[1];const f=o[2]==="]",a=o[3];if(f&&(l=l|0),a===void 0||a==="["&&r+2===s){xd(e,a===void 0?new vE(l,i,t):new ME(l,i,t));break}else{let h=e.map[l];h===void 0&&(h=new BE(l),xd(e,h)),e=h}}}class lc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const l=t.getActiveUniform(e,r),f=t.getUniformLocation(e,l.name);QE(l,f,this)}const s=[],o=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const l=e[o],f=n[l.id];f.needsUpdate!==!1&&l.setValue(t,f.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function wd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const DE=37297;let SE=0;function RE(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const l=r+1;n.push(`${l===t?">":" "} ${l}: ${e[r]}`)}return n.join(`
`)}const Cd=new ee;function yE(i){de._getMatrix(Cd,de.workingColorSpace,i);const t=`mat3( ${Cd.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Dc:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";const r=/ERROR: 0:(\d+)/.exec(o);if(r){const l=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+RE(i.getShaderSource(t),l)}else return o}function bE(i,t){const e=yE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}const IE={[p0]:"Linear",[g0]:"Reinhard",[m0]:"Cineon",[E0]:"ACESFilmic",[w0]:"AgX",[C0]:"Neutral",[x0]:"Custom"};function _E(i,t){const e=IE[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ja=new K;function FE(){de.getLuminanceCoefficients(ja);const i=ja.x.toFixed(4),t=ja.y.toFixed(4),e=ja.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function UE(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function LE(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let l=1;o.type===i.FLOAT_MAT2&&(l=2),o.type===i.FLOAT_MAT3&&(l=3),o.type===i.FLOAT_MAT4&&(l=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:l}}return e}function ta(i){return i!==""}function Md(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const PE=/^[ \t]*#include +<([\w\d./]+)>/gm;function iu(i){return i.replace(PE,OE)}const NE=new Map;function OE(i,t){let e=se[t];if(e===void 0){const n=NE.get(t);if(n!==void 0)e=se[n],$t('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return iu(e)}const kE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(i){return i.replace(kE,GE)}function GE(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Dd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}const HE={[sc]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function YE(i){return HE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const VE={[To]:"ENVMAP_TYPE_CUBE",[br]:"ENVMAP_TYPE_CUBE",[Kc]:"ENVMAP_TYPE_CUBE_UV"};function zE(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":VE[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const KE={[br]:"ENVMAP_MODE_REFRACTION"};function WE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":KE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const JE={[bu]:"ENVMAP_BLENDING_MULTIPLY",[a1]:"ENVMAP_BLENDING_MIX",[c1]:"ENVMAP_BLENDING_ADD"};function XE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":JE[i.combine]||"ENVMAP_BLENDING_NONE"}function qE(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function jE(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,l=e.fragmentShader;const f=YE(e),a=zE(e),d=WE(e),h=XE(e),c=qE(e),u=TE(e),A=UE(o),m=s.createProgram();let p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(ta).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(ta).join(`
`),g.length>0&&(g+=`
`)):(p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),g=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+a:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?se.tonemapping_pars_fragment:"",e.toneMapping!==ts?_E("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,bE("linearToOutputTexel",e.outputColorSpace),FE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),r=iu(r),r=Md(r,e),r=Bd(r,e),l=iu(l),l=Md(l,e),l=Bd(l,e),r=Qd(r),l=Qd(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const v=x+p+r,E=x+g+l,B=wd(s,s.VERTEX_SHADER,v),C=wd(s,s.FRAGMENT_SHADER,E);s.attachShader(m,B),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(D){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(B)||"",I=s.getShaderInfoLog(C)||"",y=R.trim(),b=F.trim(),_=I.trim();let N=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,B,C);else{const Y=vd(s,B,"vertex"),j=vd(s,C,"fragment");pe("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+y+`
`+Y+`
`+j)}else y!==""?$t("WebGLProgram: Program Info Log:",y):(b===""||_==="")&&(k=!1);k&&(D.diagnostics={runnable:N,programLog:y,vertexShader:{log:b,prefix:p},fragmentShader:{log:_,prefix:g}})}s.deleteShader(B),s.deleteShader(C),w=new lc(s,m),Q=LE(s,m)}let w;this.getUniforms=function(){return w===void 0&&M(this),w};let Q;this.getAttributes=function(){return Q===void 0&&M(this),Q};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(m,DE)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=SE++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=B,this.fragmentShader=C,this}let ZE=0;class $E{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tx(t),e.set(t,n)),n}}class tx{constructor(t){this.id=ZE++,this.code=t,this.usedTimes=0}}function ex(i){return i===Lo||i===Mc||i===Bc}function nx(i,t,e,n,s,o){const r=new Gu,l=new $E,f=new Set,a=[],d=new Map,h=n.logarithmicDepthBuffer;let c=n.precision;const u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(w){return f.add(w),w===0?"uv":`uv${w}`}function m(w,Q,S,D,R,F){const I=D.fog,y=R.geometry,b=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,_=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap,N=t.get(w.envMap||b,_),k=N&&N.mapping===Kc?N.image.height:null,Y=u[w.type];w.precision!==null&&(c=n.getMaxPrecision(w.precision),c!==w.precision&&$t("WebGLProgram.getParameters:",w.precision,"not supported, using",c,"instead."));const j=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,P=j!==void 0?j.length:0;let O=0;y.morphAttributes.position!==void 0&&(O=1),y.morphAttributes.normal!==void 0&&(O=2),y.morphAttributes.color!==void 0&&(O=3);let G,J,V,tt;if(Y){const te=Vi[Y];G=te.vertexShader,J=te.fragmentShader}else G=w.vertexShader,J=w.fragmentShader,l.update(w),V=l.getVertexShaderID(w),tt=l.getFragmentShaderID(w);const q=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),mt=R.isInstancedMesh===!0,lt=R.isBatchedMesh===!0,Dt=!!w.map,Rt=!!w.matcap,wt=!!N,rt=!!w.aoMap,ut=!!w.lightMap,Mt=!!w.bumpMap,_t=!!w.normalMap,kt=!!w.displacementMap,W=!!w.emissiveMap,Ft=!!w.metalnessMap,yt=!!w.roughnessMap,qt=w.anisotropy>0,Et=w.clearcoat>0,Nt=w.dispersion>0,L=w.iridescence>0,T=w.sheen>0,nt=w.transmission>0,H=qt&&!!w.anisotropyMap,X=Et&&!!w.clearcoatMap,Z=Et&&!!w.clearcoatNormalMap,it=Et&&!!w.clearcoatRoughnessMap,$=L&&!!w.iridescenceMap,st=L&&!!w.iridescenceThicknessMap,gt=T&&!!w.sheenColorMap,xt=T&&!!w.sheenRoughnessMap,pt=!!w.specularMap,At=!!w.specularColorMap,Qt=!!w.specularIntensityMap,bt=nt&&!!w.transmissionMap,St=nt&&!!w.thicknessMap,z=!!w.gradientMap,ht=!!w.alphaMap,ot=w.alphaTest>0,vt=!!w.alphaHash,Bt=!!w.extensions;let Ct=ts;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ct=i.toneMapping);const Vt={shaderID:Y,shaderType:w.type,shaderName:w.name,vertexShader:G,fragmentShader:J,defines:w.defines,customVertexShaderID:V,customFragmentShaderID:tt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:c,batching:lt,batchingColor:lt&&R._colorsTexture!==null,instancing:mt,instancingColor:mt&&R.instanceColor!==null,instancingMorph:mt&&R.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!w.alphaToCoverage,map:Dt,matcap:Rt,envMap:wt,envMapMode:wt&&N.mapping,envMapCubeUVHeight:k,aoMap:rt,lightMap:ut,bumpMap:Mt,normalMap:_t,displacementMap:kt,emissiveMap:W,normalMapObjectSpace:_t&&w.normalMapType===u1,normalMapTangentSpace:_t&&w.normalMapType===jf,packedNormalMap:_t&&w.normalMapType===jf&&ex(w.normalMap.format),metalnessMap:Ft,roughnessMap:yt,anisotropy:qt,anisotropyMap:H,clearcoat:Et,clearcoatMap:X,clearcoatNormalMap:Z,clearcoatRoughnessMap:it,dispersion:Nt,iridescence:L,iridescenceMap:$,iridescenceThicknessMap:st,sheen:T,sheenColorMap:gt,sheenRoughnessMap:xt,specularMap:pt,specularColorMap:At,specularIntensityMap:Qt,transmission:nt,transmissionMap:bt,thicknessMap:St,gradientMap:z,opaque:w.transparent===!1&&w.blending===xr&&w.alphaToCoverage===!1,alphaMap:ht,alphaTest:ot,alphaHash:vt,combine:w.combine,mapUv:Dt&&A(w.map.channel),aoMapUv:rt&&A(w.aoMap.channel),lightMapUv:ut&&A(w.lightMap.channel),bumpMapUv:Mt&&A(w.bumpMap.channel),normalMapUv:_t&&A(w.normalMap.channel),displacementMapUv:kt&&A(w.displacementMap.channel),emissiveMapUv:W&&A(w.emissiveMap.channel),metalnessMapUv:Ft&&A(w.metalnessMap.channel),roughnessMapUv:yt&&A(w.roughnessMap.channel),anisotropyMapUv:H&&A(w.anisotropyMap.channel),clearcoatMapUv:X&&A(w.clearcoatMap.channel),clearcoatNormalMapUv:Z&&A(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&A(w.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&A(w.iridescenceMap.channel),iridescenceThicknessMapUv:st&&A(w.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&A(w.sheenColorMap.channel),sheenRoughnessMapUv:xt&&A(w.sheenRoughnessMap.channel),specularMapUv:pt&&A(w.specularMap.channel),specularColorMapUv:At&&A(w.specularColorMap.channel),specularIntensityMapUv:Qt&&A(w.specularIntensityMap.channel),transmissionMapUv:bt&&A(w.transmissionMap.channel),thicknessMapUv:St&&A(w.thicknessMap.channel),alphaMapUv:ht&&A(w.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(_t||qt),vertexNormals:!!y.attributes.normal,vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!y.attributes.uv&&(Dt||ht),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.wireframe===!1&&(w.flatShading===!0||y.attributes.normal===void 0&&_t===!1&&(w.isMeshLambertMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isMeshPhysicalMaterial)),sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ft,skinning:R.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:O,numDirLights:Q.directional.length,numPointLights:Q.point.length,numSpotLights:Q.spot.length,numSpotLightMaps:Q.spotLightMap.length,numRectAreaLights:Q.rectArea.length,numHemiLights:Q.hemi.length,numDirLightShadows:Q.directionalShadowMap.length,numPointLightShadows:Q.pointShadowMap.length,numSpotLightShadows:Q.spotShadowMap.length,numSpotLightShadowsWithMaps:Q.numSpotLightShadowsWithMaps,numLightProbes:Q.numLightProbes,numLightProbeGrids:F.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Dt&&w.map.isVideoTexture===!0&&de.getTransfer(w.map.colorSpace)===Ce,decodeVideoTextureEmissive:W&&w.emissiveMap.isVideoTexture===!0&&de.getTransfer(w.emissiveMap.colorSpace)===Ce,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===be,flipSided:w.side===Ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Bt&&w.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&w.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Vt.vertexUv1s=f.has(1),Vt.vertexUv2s=f.has(2),Vt.vertexUv3s=f.has(3),f.clear(),Vt}function p(w){const Q=[];if(w.shaderID?Q.push(w.shaderID):(Q.push(w.customVertexShaderID),Q.push(w.customFragmentShaderID)),w.defines!==void 0)for(const S in w.defines)Q.push(S),Q.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(g(Q,w),x(Q,w),Q.push(i.outputColorSpace)),Q.push(w.customProgramCacheKey),Q.join()}function g(w,Q){w.push(Q.precision),w.push(Q.outputColorSpace),w.push(Q.envMapMode),w.push(Q.envMapCubeUVHeight),w.push(Q.mapUv),w.push(Q.alphaMapUv),w.push(Q.lightMapUv),w.push(Q.aoMapUv),w.push(Q.bumpMapUv),w.push(Q.normalMapUv),w.push(Q.displacementMapUv),w.push(Q.emissiveMapUv),w.push(Q.metalnessMapUv),w.push(Q.roughnessMapUv),w.push(Q.anisotropyMapUv),w.push(Q.clearcoatMapUv),w.push(Q.clearcoatNormalMapUv),w.push(Q.clearcoatRoughnessMapUv),w.push(Q.iridescenceMapUv),w.push(Q.iridescenceThicknessMapUv),w.push(Q.sheenColorMapUv),w.push(Q.sheenRoughnessMapUv),w.push(Q.specularMapUv),w.push(Q.specularColorMapUv),w.push(Q.specularIntensityMapUv),w.push(Q.transmissionMapUv),w.push(Q.thicknessMapUv),w.push(Q.combine),w.push(Q.fogExp2),w.push(Q.sizeAttenuation),w.push(Q.morphTargetsCount),w.push(Q.morphAttributeCount),w.push(Q.numDirLights),w.push(Q.numPointLights),w.push(Q.numSpotLights),w.push(Q.numSpotLightMaps),w.push(Q.numHemiLights),w.push(Q.numRectAreaLights),w.push(Q.numDirLightShadows),w.push(Q.numPointLightShadows),w.push(Q.numSpotLightShadows),w.push(Q.numSpotLightShadowsWithMaps),w.push(Q.numLightProbes),w.push(Q.shadowMapType),w.push(Q.toneMapping),w.push(Q.numClippingPlanes),w.push(Q.numClipIntersection),w.push(Q.depthPacking)}function x(w,Q){r.disableAll(),Q.instancing&&r.enable(0),Q.instancingColor&&r.enable(1),Q.instancingMorph&&r.enable(2),Q.matcap&&r.enable(3),Q.envMap&&r.enable(4),Q.normalMapObjectSpace&&r.enable(5),Q.normalMapTangentSpace&&r.enable(6),Q.clearcoat&&r.enable(7),Q.iridescence&&r.enable(8),Q.alphaTest&&r.enable(9),Q.vertexColors&&r.enable(10),Q.vertexAlphas&&r.enable(11),Q.vertexUv1s&&r.enable(12),Q.vertexUv2s&&r.enable(13),Q.vertexUv3s&&r.enable(14),Q.vertexTangents&&r.enable(15),Q.anisotropy&&r.enable(16),Q.alphaHash&&r.enable(17),Q.batching&&r.enable(18),Q.dispersion&&r.enable(19),Q.batchingColor&&r.enable(20),Q.gradientMap&&r.enable(21),Q.packedNormalMap&&r.enable(22),Q.vertexNormals&&r.enable(23),w.push(r.mask),r.disableAll(),Q.fog&&r.enable(0),Q.useFog&&r.enable(1),Q.flatShading&&r.enable(2),Q.logarithmicDepthBuffer&&r.enable(3),Q.reversedDepthBuffer&&r.enable(4),Q.skinning&&r.enable(5),Q.morphTargets&&r.enable(6),Q.morphNormals&&r.enable(7),Q.morphColors&&r.enable(8),Q.premultipliedAlpha&&r.enable(9),Q.shadowMapEnabled&&r.enable(10),Q.doubleSided&&r.enable(11),Q.flipSided&&r.enable(12),Q.useDepthPacking&&r.enable(13),Q.dithering&&r.enable(14),Q.transmission&&r.enable(15),Q.sheen&&r.enable(16),Q.opaque&&r.enable(17),Q.pointsUvs&&r.enable(18),Q.decodeVideoTexture&&r.enable(19),Q.decodeVideoTextureEmissive&&r.enable(20),Q.alphaToCoverage&&r.enable(21),Q.numLightProbeGrids>0&&r.enable(22),w.push(r.mask)}function v(w){const Q=u[w.type];let S;if(Q){const D=Vi[Q];S=k0.clone(D.uniforms)}else S=w.uniforms;return S}function E(w,Q){let S=d.get(Q);return S!==void 0?++S.usedTimes:(S=new jE(i,Q,w,s),a.push(S),d.set(Q,S)),S}function B(w){if(--w.usedTimes===0){const Q=a.indexOf(w);a[Q]=a[a.length-1],a.pop(),d.delete(w.cacheKey),w.destroy()}}function C(w){l.remove(w)}function M(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:E,releaseProgram:B,releaseShaderCache:C,programs:a,dispose:M}}function ix(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let l=i.get(r);return l===void 0&&(l={},i.set(r,l)),l}function n(r){i.delete(r)}function s(r,l,f){i.get(r)[l]=f}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function sx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rd(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(c){let u=0;return c.isInstancedMesh&&(u+=2),c.isSkinnedMesh&&(u+=1),u}function l(c,u,A,m,p,g){let x=i[t];return x===void 0?(x={id:c.id,object:c,geometry:u,material:A,materialVariant:r(c),groupOrder:m,renderOrder:c.renderOrder,z:p,group:g},i[t]=x):(x.id=c.id,x.object=c,x.geometry=u,x.material=A,x.materialVariant=r(c),x.groupOrder=m,x.renderOrder=c.renderOrder,x.z=p,x.group=g),t++,x}function f(c,u,A,m,p,g){const x=l(c,u,A,m,p,g);A.transmission>0?n.push(x):A.transparent===!0?s.push(x):e.push(x)}function a(c,u,A,m,p,g){const x=l(c,u,A,m,p,g);A.transmission>0?n.unshift(x):A.transparent===!0?s.unshift(x):e.unshift(x)}function d(c,u){e.length>1&&e.sort(c||sx),n.length>1&&n.sort(u||Sd),s.length>1&&s.sort(u||Sd)}function h(){for(let c=t,u=i.length;c<u;c++){const A=i[c];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:f,unshift:a,finish:h,sort:d}}function ox(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Rd,i.set(n,[r])):s>=o.length?(r=new Rd,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new K,color:new Yt};break;case"SpotLight":e={position:new K,direction:new K,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function ax(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let cx=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fx(i){const t=new rx,e=ax(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new K);const s=new K,o=new le,r=new le;function l(a){let d=0,h=0,c=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let u=0,A=0,m=0,p=0,g=0,x=0,v=0,E=0,B=0,C=0,M=0;a.sort(lx);for(let Q=0,S=a.length;Q<S;Q++){const D=a[Q],R=D.color,F=D.intensity,I=D.distance;let y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Lo?y=D.shadow.map.texture:y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=R.r*F,h+=R.g*F,c+=R.b*F;else if(D.isLightProbe){for(let b=0;b<9;b++)n.probe[b].addScaledVector(D.sh.coefficients[b],F);M++}else if(D.isDirectionalLight){const b=t.get(D);if(b.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const _=D.shadow,N=e.get(D);N.shadowIntensity=_.intensity,N.shadowBias=_.bias,N.shadowNormalBias=_.normalBias,N.shadowRadius=_.radius,N.shadowMapSize=_.mapSize,n.directionalShadow[u]=N,n.directionalShadowMap[u]=y,n.directionalShadowMatrix[u]=D.shadow.matrix,x++}n.directional[u]=b,u++}else if(D.isSpotLight){const b=t.get(D);b.position.setFromMatrixPosition(D.matrixWorld),b.color.copy(R).multiplyScalar(F),b.distance=I,b.coneCos=Math.cos(D.angle),b.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),b.decay=D.decay,n.spot[m]=b;const _=D.shadow;if(D.map&&(n.spotLightMap[B]=D.map,B++,_.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[m]=_.matrix,D.castShadow){const N=e.get(D);N.shadowIntensity=_.intensity,N.shadowBias=_.bias,N.shadowNormalBias=_.normalBias,N.shadowRadius=_.radius,N.shadowMapSize=_.mapSize,n.spotShadow[m]=N,n.spotShadowMap[m]=y,E++}m++}else if(D.isRectAreaLight){const b=t.get(D);b.color.copy(R).multiplyScalar(F),b.halfWidth.set(D.width*.5,0,0),b.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=b,p++}else if(D.isPointLight){const b=t.get(D);if(b.color.copy(D.color).multiplyScalar(D.intensity),b.distance=D.distance,b.decay=D.decay,D.castShadow){const _=D.shadow,N=e.get(D);N.shadowIntensity=_.intensity,N.shadowBias=_.bias,N.shadowNormalBias=_.normalBias,N.shadowRadius=_.radius,N.shadowMapSize=_.mapSize,N.shadowCameraNear=_.camera.near,N.shadowCameraFar=_.camera.far,n.pointShadow[A]=N,n.pointShadowMap[A]=y,n.pointShadowMatrix[A]=D.shadow.matrix,v++}n.point[A]=b,A++}else if(D.isHemisphereLight){const b=t.get(D);b.skyColor.copy(D.color).multiplyScalar(F),b.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[g]=b,g++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=c;const w=n.hash;(w.directionalLength!==u||w.pointLength!==A||w.spotLength!==m||w.rectAreaLength!==p||w.hemiLength!==g||w.numDirectionalShadows!==x||w.numPointShadows!==v||w.numSpotShadows!==E||w.numSpotMaps!==B||w.numLightProbes!==M)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=p,n.point.length=A,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=E+B-C,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=M,w.directionalLength=u,w.pointLength=A,w.spotLength=m,w.rectAreaLength=p,w.hemiLength=g,w.numDirectionalShadows=x,w.numPointShadows=v,w.numSpotShadows=E,w.numSpotMaps=B,w.numLightProbes=M,n.version=cx++)}function f(a,d){let h=0,c=0,u=0,A=0,m=0;const p=d.matrixWorldInverse;for(let g=0,x=a.length;g<x;g++){const v=a[g];if(v.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),h++}else if(v.isSpotLight){const E=n.spot[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(v.isRectAreaLight){const E=n.rectArea[A];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),r.identity(),o.copy(v.matrixWorld),o.premultiply(p),r.extractRotation(o),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),A++}else if(v.isPointLight){const E=n.point[c];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(p),c++}else if(v.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:f,state:n}}function yd(i){const t=new fx(i),e=[],n=[],s=[];function o(c){h.camera=c,e.length=0,n.length=0,s.length=0}function r(c){e.push(c)}function l(c){n.push(c)}function f(c){s.push(c)}function a(){t.setup(e)}function d(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:a,setupLightsView:d,pushLight:r,pushShadow:l,pushLightProbeGrid:f}}function ux(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let l;return r===void 0?(l=new yd(i),t.set(s,[l])):o>=r.length?(l=new yd(i),r.push(l)):l=r[o],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ax=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],px=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],bd=new le,Jr=new K,zl=new K;function gx(i,t,e){let n=new Xc;const s=new Ht,o=new Ht,r=new Oe,l=new G0,f=new Rp,a={},d=e.maxTextureSize,h={[oo]:Ke,[Ke]:oo,[be]:be},c=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:hx,fragmentShader:dx}),u=c.clone();u.defines.HORIZONTAL_PASS=1;const A=new ne;A.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Zt(A,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let g=this.type;this.render=function(C,M,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;this.type===HA&&($t("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=sc);const Q=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Bs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const F=g!==this.type;F&&M.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(y=>y.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,y=C.length;I<y;I++){const b=C[I],_=b.shadow;if(_===void 0){$t("WebGLShadowMap:",b,"has no shadow.");continue}if(_.autoUpdate===!1&&_.needsUpdate===!1)continue;s.copy(_.mapSize);const N=_.getFrameExtents();s.multiply(N),o.copy(_.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/N.x),s.x=o.x*N.x,_.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/N.y),s.y=o.y*N.y,_.mapSize.y=o.y));const k=i.state.buffers.depth.getReversed();if(_.camera._reversedDepth=k,_.map===null||F===!0){if(_.map!==null&&(_.map.depthTexture!==null&&(_.map.depthTexture.dispose(),_.map.depthTexture=null),_.map.dispose()),this.type===$r){if(b.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}_.map=new pn(s.x,s.y,{format:Lo,type:ns,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),_.map.texture.name=b.name+".shadowMap",_.map.depthTexture=new Is(s.x,s.y,Ti),_.map.depthTexture.name=b.name+".shadowMapDepth",_.map.depthTexture.format=bs,_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=dn,_.map.depthTexture.magFilter=dn}else b.isPointLight?(_.map=new K0(s.x),_.map.depthTexture=new cp(s.x,ii)):(_.map=new pn(s.x,s.y),_.map.depthTexture=new Is(s.x,s.y,ii)),_.map.depthTexture.name=b.name+".shadowMap",_.map.depthTexture.format=bs,this.type===sc?(_.map.depthTexture.compareFunction=k?Nu:Pu,_.map.depthTexture.minFilter=Ye,_.map.depthTexture.magFilter=Ye):(_.map.depthTexture.compareFunction=null,_.map.depthTexture.minFilter=dn,_.map.depthTexture.magFilter=dn);_.camera.updateProjectionMatrix()}const Y=_.map.isWebGLCubeRenderTarget?6:1;for(let j=0;j<Y;j++){if(_.map.isWebGLCubeRenderTarget)i.setRenderTarget(_.map,j),i.clear();else{j===0&&(i.setRenderTarget(_.map),i.clear());const P=_.getViewport(j);r.set(o.x*P.x,o.y*P.y,o.x*P.z,o.y*P.w),R.viewport(r)}if(b.isPointLight){const P=_.camera,O=_.matrix,G=b.distance||P.far;G!==P.far&&(P.far=G,P.updateProjectionMatrix()),Jr.setFromMatrixPosition(b.matrixWorld),P.position.copy(Jr),zl.copy(P.position),zl.add(Ax[j]),P.up.copy(px[j]),P.lookAt(zl),P.updateMatrixWorld(),O.makeTranslation(-Jr.x,-Jr.y,-Jr.z),bd.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),_._frustum.setFromProjectionMatrix(bd,P.coordinateSystem,P.reversedDepth)}else _.updateMatrices(b);n=_.getFrustum(),E(M,w,_.camera,b,this.type)}_.isPointLightShadow!==!0&&this.type===$r&&x(_,w),_.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,S,D)};function x(C,M){const w=t.update(m);c.defines.VSM_SAMPLES!==C.blurSamples&&(c.defines.VSM_SAMPLES=C.blurSamples,u.defines.VSM_SAMPLES=C.blurSamples,c.needsUpdate=!0,u.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new pn(s.x,s.y,{format:Lo,type:ns})),c.uniforms.shadow_pass.value=C.map.depthTexture,c.uniforms.resolution.value=C.mapSize,c.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(M,null,w,c,m,null),u.uniforms.shadow_pass.value=C.mapPass.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(M,null,w,u,m,null)}function v(C,M,w,Q){let S=null;const D=w.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)S=D;else if(S=w.isPointLight===!0?f:l,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const R=S.uuid,F=M.uuid;let I=a[R];I===void 0&&(I={},a[R]=I);let y=I[F];y===void 0&&(y=S.clone(),I[F]=y,M.addEventListener("dispose",B)),S=y}if(S.visible=M.visible,S.wireframe=M.wireframe,Q===$r?S.side=M.shadowSide!==null?M.shadowSide:M.side:S.side=M.shadowSide!==null?M.shadowSide:h[M.side],S.alphaMap=M.alphaMap,S.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,S.map=M.map,S.clipShadows=M.clipShadows,S.clippingPlanes=M.clippingPlanes,S.clipIntersection=M.clipIntersection,S.displacementMap=M.displacementMap,S.displacementScale=M.displacementScale,S.displacementBias=M.displacementBias,S.wireframeLinewidth=M.wireframeLinewidth,S.linewidth=M.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const R=i.properties.get(S);R.light=w}return S}function E(C,M,w,Q,S){if(C.visible===!1)return;if(C.layers.test(M.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===$r)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,C.matrixWorld);const F=t.update(C),I=C.material;if(Array.isArray(I)){const y=F.groups;for(let b=0,_=y.length;b<_;b++){const N=y[b],k=I[N.materialIndex];if(k&&k.visible){const Y=v(C,k,Q,S);C.onBeforeShadow(i,C,M,w,F,Y,N),i.renderBufferDirect(w,null,F,Y,C,N),C.onAfterShadow(i,C,M,w,F,Y,N)}}}else if(I.visible){const y=v(C,I,Q,S);C.onBeforeShadow(i,C,M,w,F,y,null),i.renderBufferDirect(w,null,F,y,C,null),C.onAfterShadow(i,C,M,w,F,y,null)}}const R=C.children;for(let F=0,I=R.length;F<I;F++)E(R[F],M,w,Q,S)}function B(C){C.target.removeEventListener("dispose",B);for(const w in a){const Q=a[w],S=C.target.uuid;S in Q&&(Q[S].dispose(),delete Q[S])}}}function mx(i,t){function e(){let z=!1;const ht=new Oe;let ot=null;const vt=new Oe(0,0,0,0);return{setMask:function(Bt){ot!==Bt&&!z&&(i.colorMask(Bt,Bt,Bt,Bt),ot=Bt)},setLocked:function(Bt){z=Bt},setClear:function(Bt,Ct,Vt,te,Ne){Ne===!0&&(Bt*=te,Ct*=te,Vt*=te),ht.set(Bt,Ct,Vt,te),vt.equals(ht)===!1&&(i.clearColor(Bt,Ct,Vt,te),vt.copy(ht))},reset:function(){z=!1,ot=null,vt.set(-1,0,0,0)}}}function n(){let z=!1,ht=!1,ot=null,vt=null,Bt=null;return{setReversed:function(Ct){if(ht!==Ct){const Vt=t.get("EXT_clip_control");Ct?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),ht=Ct;const te=Bt;Bt=null,this.setClear(te)}},getReversed:function(){return ht},setTest:function(Ct){Ct?q(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(Ct){ot!==Ct&&!z&&(i.depthMask(Ct),ot=Ct)},setFunc:function(Ct){if(ht&&(Ct=C1[Ct]),vt!==Ct){switch(Ct){case df:i.depthFunc(i.NEVER);break;case Af:i.depthFunc(i.ALWAYS);break;case pf:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case gf:i.depthFunc(i.EQUAL);break;case mf:i.depthFunc(i.GEQUAL);break;case Ef:i.depthFunc(i.GREATER);break;case xf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ct}},setLocked:function(Ct){z=Ct},setClear:function(Ct){Bt!==Ct&&(Bt=Ct,ht&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){z=!1,ot=null,vt=null,Bt=null,ht=!1}}}function s(){let z=!1,ht=null,ot=null,vt=null,Bt=null,Ct=null,Vt=null,te=null,Ne=null;return{setTest:function(Be){z||(Be?q(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Be){ht!==Be&&!z&&(i.stencilMask(Be),ht=Be)},setFunc:function(Be,rs,Oi){(ot!==Be||vt!==rs||Bt!==Oi)&&(i.stencilFunc(Be,rs,Oi),ot=Be,vt=rs,Bt=Oi)},setOp:function(Be,rs,Oi){(Ct!==Be||Vt!==rs||te!==Oi)&&(i.stencilOp(Be,rs,Oi),Ct=Be,Vt=rs,te=Oi)},setLocked:function(Be){z=Be},setClear:function(Be){Ne!==Be&&(i.clearStencil(Be),Ne=Be)},reset:function(){z=!1,ht=null,ot=null,vt=null,Bt=null,Ct=null,Vt=null,te=null,Ne=null}}}const o=new e,r=new n,l=new s,f=new WeakMap,a=new WeakMap;let d={},h={},c={},u=new WeakMap,A=[],m=null,p=!1,g=null,x=null,v=null,E=null,B=null,C=null,M=null,w=new Yt(0,0,0),Q=0,S=!1,D=null,R=null,F=null,I=null,y=null;const b=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let _=!1,N=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(k)[1]),_=N>=1):k.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),_=N>=2);let Y=null,j={};const P=i.getParameter(i.SCISSOR_BOX),O=i.getParameter(i.VIEWPORT),G=new Oe().fromArray(P),J=new Oe().fromArray(O);function V(z,ht,ot,vt){const Bt=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(z,Ct),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ot;Vt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(ht+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return Ct}const tt={};tt[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),l.setClear(0),q(i.DEPTH_TEST),r.setFunc(yr),Mt(!1),_t(Qh),q(i.CULL_FACE),rt(Bs);function q(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function ft(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function mt(z,ht){return c[z]!==ht?(i.bindFramebuffer(z,ht),c[z]=ht,z===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ht),z===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function lt(z,ht){let ot=A,vt=!1;if(z){ot=u.get(ht),ot===void 0&&(ot=[],u.set(ht,ot));const Bt=z.textures;if(ot.length!==Bt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Vt=Bt.length;Ct<Vt;Ct++)ot[Ct]=i.COLOR_ATTACHMENT0+Ct;ot.length=Bt.length,vt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ot)}function Dt(z){return m!==z?(i.useProgram(z),m=z,!0):!1}const Rt={[Co]:i.FUNC_ADD,[VA]:i.FUNC_SUBTRACT,[zA]:i.FUNC_REVERSE_SUBTRACT};Rt[KA]=i.MIN,Rt[WA]=i.MAX;const wt={[JA]:i.ZERO,[XA]:i.ONE,[qA]:i.SRC_COLOR,[uf]:i.SRC_ALPHA,[n1]:i.SRC_ALPHA_SATURATE,[t1]:i.DST_COLOR,[ZA]:i.DST_ALPHA,[jA]:i.ONE_MINUS_SRC_COLOR,[hf]:i.ONE_MINUS_SRC_ALPHA,[e1]:i.ONE_MINUS_DST_COLOR,[$A]:i.ONE_MINUS_DST_ALPHA,[i1]:i.CONSTANT_COLOR,[s1]:i.ONE_MINUS_CONSTANT_COLOR,[o1]:i.CONSTANT_ALPHA,[r1]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(z,ht,ot,vt,Bt,Ct,Vt,te,Ne,Be){if(z===Bs){p===!0&&(ft(i.BLEND),p=!1);return}if(p===!1&&(q(i.BLEND),p=!0),z!==YA){if(z!==g||Be!==S){if((x!==Co||B!==Co)&&(i.blendEquation(i.FUNC_ADD),x=Co,B=Co),Be)switch(z){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ff:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pe("WebGLState: Invalid blending: ",z);break}else switch(z){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ff:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sh:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",z);break}v=null,E=null,C=null,M=null,w.set(0,0,0),Q=0,g=z,S=Be}return}Bt=Bt||ht,Ct=Ct||ot,Vt=Vt||vt,(ht!==x||Bt!==B)&&(i.blendEquationSeparate(Rt[ht],Rt[Bt]),x=ht,B=Bt),(ot!==v||vt!==E||Ct!==C||Vt!==M)&&(i.blendFuncSeparate(wt[ot],wt[vt],wt[Ct],wt[Vt]),v=ot,E=vt,C=Ct,M=Vt),(te.equals(w)===!1||Ne!==Q)&&(i.blendColor(te.r,te.g,te.b,Ne),w.copy(te),Q=Ne),g=z,S=!1}function ut(z,ht){z.side===be?ft(i.CULL_FACE):q(i.CULL_FACE);let ot=z.side===Ke;ht&&(ot=!ot),Mt(ot),z.blending===xr&&z.transparent===!1?rt(Bs):rt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),r.setFunc(z.depthFunc),r.setTest(z.depthTest),r.setMask(z.depthWrite),o.setMask(z.colorWrite);const vt=z.stencilWrite;l.setTest(vt),vt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),W(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(z){D!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),D=z)}function _t(z){z!==kA?(q(i.CULL_FACE),z!==R&&(z===Qh?i.cullFace(i.BACK):z===GA?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),R=z}function kt(z){z!==F&&(_&&i.lineWidth(z),F=z)}function W(z,ht,ot){z?(q(i.POLYGON_OFFSET_FILL),(I!==ht||y!==ot)&&(I=ht,y=ot,r.getReversed()&&(ht=-ht),i.polygonOffset(ht,ot))):ft(i.POLYGON_OFFSET_FILL)}function Ft(z){z?q(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function yt(z){z===void 0&&(z=i.TEXTURE0+b-1),Y!==z&&(i.activeTexture(z),Y=z)}function qt(z,ht,ot){ot===void 0&&(Y===null?ot=i.TEXTURE0+b-1:ot=Y);let vt=j[ot];vt===void 0&&(vt={type:void 0,texture:void 0},j[ot]=vt),(vt.type!==z||vt.texture!==ht)&&(Y!==ot&&(i.activeTexture(ot),Y=ot),i.bindTexture(z,ht||tt[z]),vt.type=z,vt.texture=ht)}function Et(){const z=j[Y];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Nt(){try{i.compressedTexImage2D(...arguments)}catch(z){pe("WebGLState:",z)}}function L(){try{i.compressedTexImage3D(...arguments)}catch(z){pe("WebGLState:",z)}}function T(){try{i.texSubImage2D(...arguments)}catch(z){pe("WebGLState:",z)}}function nt(){try{i.texSubImage3D(...arguments)}catch(z){pe("WebGLState:",z)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(z){pe("WebGLState:",z)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(z){pe("WebGLState:",z)}}function Z(){try{i.texStorage2D(...arguments)}catch(z){pe("WebGLState:",z)}}function it(){try{i.texStorage3D(...arguments)}catch(z){pe("WebGLState:",z)}}function $(){try{i.texImage2D(...arguments)}catch(z){pe("WebGLState:",z)}}function st(){try{i.texImage3D(...arguments)}catch(z){pe("WebGLState:",z)}}function gt(z){return h[z]!==void 0?h[z]:i.getParameter(z)}function xt(z,ht){h[z]!==ht&&(i.pixelStorei(z,ht),h[z]=ht)}function pt(z){G.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function At(z){J.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function Qt(z,ht){let ot=a.get(ht);ot===void 0&&(ot=new WeakMap,a.set(ht,ot));let vt=ot.get(z);vt===void 0&&(vt=i.getUniformBlockIndex(ht,z.name),ot.set(z,vt))}function bt(z,ht){const vt=a.get(ht).get(z);f.get(ht)!==vt&&(i.uniformBlockBinding(ht,vt,z.__bindingPointIndex),f.set(ht,vt))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},Y=null,j={},c={},u=new WeakMap,A=[],m=null,p=!1,g=null,x=null,v=null,E=null,B=null,C=null,M=null,w=new Yt(0,0,0),Q=0,S=!1,D=null,R=null,F=null,I=null,y=null,G.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),l.reset()}return{buffers:{color:o,depth:r,stencil:l},enable:q,disable:ft,bindFramebuffer:mt,drawBuffers:lt,useProgram:Dt,setBlending:rt,setMaterial:ut,setFlipSided:Mt,setCullFace:_t,setLineWidth:kt,setPolygonOffset:W,setScissorTest:Ft,activeTexture:yt,bindTexture:qt,unbindTexture:Et,compressedTexImage2D:Nt,compressedTexImage3D:L,texImage2D:$,texImage3D:st,pixelStorei:xt,getParameter:gt,updateUBOMapping:Qt,uniformBlockBinding:bt,texStorage2D:Z,texStorage3D:it,texSubImage2D:T,texSubImage3D:nt,compressedTexSubImage2D:H,compressedTexSubImage3D:X,scissor:pt,viewport:At,reset:St}}function Ex(i,t,e,n,s,o,r){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Ht,d=new WeakMap,h=new Set;let c;const u=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return A?new OffscreenCanvas(L,T):Sc("canvas")}function p(L,T,nt){let H=1;const X=Nt(L);if((X.width>nt||X.height>nt)&&(H=nt/Math.max(X.width,X.height)),H<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(H*X.width),it=Math.floor(H*X.height);c===void 0&&(c=m(Z,it));const $=T?m(Z,it):c;return $.width=Z,$.height=it,$.getContext("2d").drawImage(L,0,0,Z,it),$t("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+Z+"x"+it+")."),$}else return"data"in L&&$t("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),L;return L}function g(L){return L.generateMipmaps}function x(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(L,T,nt,H,X,Z=!1){if(L!==null){if(i[L]!==void 0)return i[L];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let it;H&&(it=t.get("EXT_texture_norm16"),it||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=T;if(T===i.RED&&(nt===i.FLOAT&&($=i.R32F),nt===i.HALF_FLOAT&&($=i.R16F),nt===i.UNSIGNED_BYTE&&($=i.R8),nt===i.UNSIGNED_SHORT&&it&&($=it.R16_EXT),nt===i.SHORT&&it&&($=it.R16_SNORM_EXT)),T===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&($=i.R8UI),nt===i.UNSIGNED_SHORT&&($=i.R16UI),nt===i.UNSIGNED_INT&&($=i.R32UI),nt===i.BYTE&&($=i.R8I),nt===i.SHORT&&($=i.R16I),nt===i.INT&&($=i.R32I)),T===i.RG&&(nt===i.FLOAT&&($=i.RG32F),nt===i.HALF_FLOAT&&($=i.RG16F),nt===i.UNSIGNED_BYTE&&($=i.RG8),nt===i.UNSIGNED_SHORT&&it&&($=it.RG16_EXT),nt===i.SHORT&&it&&($=it.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&($=i.RG8UI),nt===i.UNSIGNED_SHORT&&($=i.RG16UI),nt===i.UNSIGNED_INT&&($=i.RG32UI),nt===i.BYTE&&($=i.RG8I),nt===i.SHORT&&($=i.RG16I),nt===i.INT&&($=i.RG32I)),T===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&($=i.RGB8UI),nt===i.UNSIGNED_SHORT&&($=i.RGB16UI),nt===i.UNSIGNED_INT&&($=i.RGB32UI),nt===i.BYTE&&($=i.RGB8I),nt===i.SHORT&&($=i.RGB16I),nt===i.INT&&($=i.RGB32I)),T===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&($=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&($=i.RGBA16UI),nt===i.UNSIGNED_INT&&($=i.RGBA32UI),nt===i.BYTE&&($=i.RGBA8I),nt===i.SHORT&&($=i.RGBA16I),nt===i.INT&&($=i.RGBA32I)),T===i.RGB&&(nt===i.UNSIGNED_SHORT&&it&&($=it.RGB16_EXT),nt===i.SHORT&&it&&($=it.RGB16_SNORM_EXT),nt===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),T===i.RGBA){const st=Z?Dc:de.getTransfer(X);nt===i.FLOAT&&($=i.RGBA32F),nt===i.HALF_FLOAT&&($=i.RGBA16F),nt===i.UNSIGNED_BYTE&&($=st===Ce?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT&&it&&($=it.RGBA16_EXT),nt===i.SHORT&&it&&($=it.RGBA16_SNORM_EXT),nt===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function B(L,T){let nt;return L?T===null||T===ii||T===ga?nt=i.DEPTH24_STENCIL8:T===Ti?nt=i.DEPTH32F_STENCIL8:T===pa&&(nt=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ii||T===ga?nt=i.DEPTH_COMPONENT24:T===Ti?nt=i.DEPTH_COMPONENT32F:T===pa&&(nt=i.DEPTH_COMPONENT16),nt}function C(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==dn&&L.minFilter!==Ye?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function M(L){const T=L.target;T.removeEventListener("dispose",M),Q(T),T.isVideoTexture&&d.delete(T),T.isHTMLTexture&&h.delete(T)}function w(L){const T=L.target;T.removeEventListener("dispose",w),D(T)}function Q(L){const T=n.get(L);if(T.__webglInit===void 0)return;const nt=L.source,H=u.get(nt);if(H){const X=H[T.__cacheKey];X.usedTimes--,X.usedTimes===0&&S(L),Object.keys(H).length===0&&u.delete(nt)}n.remove(L)}function S(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const nt=L.source,H=u.get(nt);delete H[T.__cacheKey],r.memory.textures--}function D(L){const T=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(T.__webglFramebuffer[H]))for(let X=0;X<T.__webglFramebuffer[H].length;X++)i.deleteFramebuffer(T.__webglFramebuffer[H][X]);else i.deleteFramebuffer(T.__webglFramebuffer[H]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[H])}else{if(Array.isArray(T.__webglFramebuffer))for(let H=0;H<T.__webglFramebuffer.length;H++)i.deleteFramebuffer(T.__webglFramebuffer[H]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let H=0;H<T.__webglColorRenderbuffer.length;H++)T.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[H]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=L.textures;for(let H=0,X=nt.length;H<X;H++){const Z=n.get(nt[H]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),r.memory.textures--),n.remove(nt[H])}n.remove(L)}let R=0;function F(){R=0}function I(){return R}function y(L){R=L}function b(){const L=R;return L>=s.maxTextures&&$t("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),R+=1,L}function _(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function N(L,T){const nt=n.get(L);if(L.isVideoTexture&&qt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&nt.__version!==L.version){const H=L.image;if(H===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(nt,L,T);return}}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+T)}function k(L,T){const nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){ft(nt,L,T);return}else L.isExternalTexture&&(nt.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+T)}function Y(L,T){const nt=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&nt.__version!==L.version){ft(nt,L,T);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+T)}function j(L,T){const nt=n.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&nt.__version!==L.version){mt(nt,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+T)}const P={[Uo]:i.REPEAT,[xs]:i.CLAMP_TO_EDGE,[wf]:i.MIRRORED_REPEAT},O={[dn]:i.NEAREST,[l1]:i.NEAREST_MIPMAP_NEAREST,[Sa]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[dl]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},G={[h1]:i.NEVER,[m1]:i.ALWAYS,[d1]:i.LESS,[Pu]:i.LEQUAL,[A1]:i.EQUAL,[Nu]:i.GEQUAL,[p1]:i.GREATER,[g1]:i.NOTEQUAL};function J(L,T){if(T.type===Ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ye||T.magFilter===dl||T.magFilter===Sa||T.magFilter===Ji||T.minFilter===Ye||T.minFilter===dl||T.minFilter===Sa||T.minFilter===Ji)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,P[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,P[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,P[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,O[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,O[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,G[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===dn||T.minFilter!==Sa&&T.minFilter!==Ji||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function V(L,T){let nt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",M));const H=T.source;let X=u.get(H);X===void 0&&(X={},u.set(H,X));const Z=_(T);if(Z!==L.__cacheKey){X[Z]===void 0&&(X[Z]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,nt=!0),X[Z].usedTimes++;const it=X[L.__cacheKey];it!==void 0&&(X[L.__cacheKey].usedTimes--,it.usedTimes===0&&S(T)),L.__cacheKey=Z,L.__webglTexture=X[Z].texture}return nt}function tt(L,T,nt){return Math.floor(Math.floor(L/nt)/T)}function q(L,T,nt,H){const Z=L.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,nt,H,T.data);else{Z.sort((xt,pt)=>xt.start-pt.start);let it=0;for(let xt=1;xt<Z.length;xt++){const pt=Z[it],At=Z[xt],Qt=pt.start+pt.count,bt=tt(At.start,T.width,4),St=tt(pt.start,T.width,4);At.start<=Qt+1&&bt===St&&tt(At.start+At.count-1,T.width,4)===bt?pt.count=Math.max(pt.count,At.start+At.count-pt.start):(++it,Z[it]=At)}Z.length=it+1;const $=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let xt=0,pt=Z.length;xt<pt;xt++){const At=Z[xt],Qt=Math.floor(At.start/4),bt=Math.ceil(At.count/4),St=Qt%T.width,z=Math.floor(Qt/T.width),ht=bt,ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,z),e.texSubImage2D(i.TEXTURE_2D,0,St,z,ht,ot,nt,H,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function ft(L,T,nt){let H=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(H=i.TEXTURE_3D);const X=V(L,T),Z=T.source;e.bindTexture(H,L.__webglTexture,i.TEXTURE0+nt);const it=n.get(Z);if(Z.version!==it.__version||X===!0){if(e.activeTexture(i.TEXTURE0+nt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ot=de.getPrimaries(de.workingColorSpace),vt=T.colorSpace===Xs?null:de.getPrimaries(T.colorSpace),Bt=T.colorSpace===Xs||ot===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let st=p(T.image,!1,s.maxTextureSize);st=Et(T,st);const gt=o.convert(T.format,T.colorSpace),xt=o.convert(T.type);let pt=E(T.internalFormat,gt,xt,T.normalized,T.colorSpace,T.isVideoTexture);J(H,T);let At;const Qt=T.mipmaps,bt=T.isVideoTexture!==!0,St=it.__version===void 0||X===!0,z=Z.dataReady,ht=C(T,st);if(T.isDepthTexture)pt=B(T.format===So,T.type),St&&(bt?e.texStorage2D(i.TEXTURE_2D,1,pt,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,pt,st.width,st.height,0,gt,xt,null));else if(T.isDataTexture)if(Qt.length>0){bt&&St&&e.texStorage2D(i.TEXTURE_2D,ht,pt,Qt[0].width,Qt[0].height);for(let ot=0,vt=Qt.length;ot<vt;ot++)At=Qt[ot],bt?z&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,At.width,At.height,gt,xt,At.data):e.texImage2D(i.TEXTURE_2D,ot,pt,At.width,At.height,0,gt,xt,At.data);T.generateMipmaps=!1}else bt?(St&&e.texStorage2D(i.TEXTURE_2D,ht,pt,st.width,st.height),z&&q(T,st,gt,xt)):e.texImage2D(i.TEXTURE_2D,0,pt,st.width,st.height,0,gt,xt,st.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){bt&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,pt,Qt[0].width,Qt[0].height,st.depth);for(let ot=0,vt=Qt.length;ot<vt;ot++)if(At=Qt[ot],T.format!==gi)if(gt!==null)if(bt){if(z)if(T.layerUpdates.size>0){const Bt=ad(At.width,At.height,T.format,T.type);for(const Ct of T.layerUpdates){const Vt=At.data.subarray(Ct*Bt/At.data.BYTES_PER_ELEMENT,(Ct+1)*Bt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Ct,At.width,At.height,1,gt,Vt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,At.width,At.height,st.depth,gt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,pt,At.width,At.height,st.depth,0,At.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,At.width,At.height,st.depth,gt,xt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,pt,At.width,At.height,st.depth,0,gt,xt,At.data)}else{bt&&St&&e.texStorage2D(i.TEXTURE_2D,ht,pt,Qt[0].width,Qt[0].height);for(let ot=0,vt=Qt.length;ot<vt;ot++)At=Qt[ot],T.format!==gi?gt!==null?bt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,At.width,At.height,gt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,pt,At.width,At.height,0,At.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?z&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,At.width,At.height,gt,xt,At.data):e.texImage2D(i.TEXTURE_2D,ot,pt,At.width,At.height,0,gt,xt,At.data)}else if(T.isDataArrayTexture)if(bt){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ht,pt,st.width,st.height,st.depth),z)if(T.layerUpdates.size>0){const ot=ad(st.width,st.height,T.format,T.type);for(const vt of T.layerUpdates){const Bt=st.data.subarray(vt*ot/st.data.BYTES_PER_ELEMENT,(vt+1)*ot/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,st.width,st.height,1,gt,xt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,gt,xt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,st.width,st.height,st.depth,0,gt,xt,st.data);else if(T.isData3DTexture)bt?(St&&e.texStorage3D(i.TEXTURE_3D,ht,pt,st.width,st.height,st.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,gt,xt,st.data)):e.texImage3D(i.TEXTURE_3D,0,pt,st.width,st.height,st.depth,0,gt,xt,st.data);else if(T.isFramebufferTexture){if(St)if(bt)e.texStorage2D(i.TEXTURE_2D,ht,pt,st.width,st.height);else{let ot=st.width,vt=st.height;for(let Bt=0;Bt<ht;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,pt,ot,vt,0,gt,xt,null),ot>>=1,vt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const ot=i.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),st.parentNode!==ot){ot.appendChild(st),h.add(T),ot.onpaint=te=>{const Ne=te.changedElements;for(const Be of h)Ne.includes(Be.image)&&(Be.needsUpdate=!0)},ot.requestPaint();return}const vt=0,Bt=i.RGBA,Ct=i.RGBA,Vt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,vt,Bt,Ct,Vt,st),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Qt.length>0){if(bt&&St){const ot=Nt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,ht,pt,ot.width,ot.height)}for(let ot=0,vt=Qt.length;ot<vt;ot++)At=Qt[ot],bt?z&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,gt,xt,At):e.texImage2D(i.TEXTURE_2D,ot,pt,gt,xt,At);T.generateMipmaps=!1}else if(bt){if(St){const ot=Nt(st);e.texStorage2D(i.TEXTURE_2D,ht,pt,ot.width,ot.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,xt,st)}else e.texImage2D(i.TEXTURE_2D,0,pt,gt,xt,st);g(T)&&x(H),it.__version=Z.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function mt(L,T,nt){if(T.image.length!==6)return;const H=V(L,T),X=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+nt);const Z=n.get(X);if(X.version!==Z.__version||H===!0){e.activeTexture(i.TEXTURE0+nt);const it=de.getPrimaries(de.workingColorSpace),$=T.colorSpace===Xs?null:de.getPrimaries(T.colorSpace),st=T.colorSpace===Xs||it===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const gt=T.isCompressedTexture||T.image[0].isCompressedTexture,xt=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Ct=0;Ct<6;Ct++)!gt&&!xt?pt[Ct]=p(T.image[Ct],!0,s.maxCubemapSize):pt[Ct]=xt?T.image[Ct].image:T.image[Ct],pt[Ct]=Et(T,pt[Ct]);const At=pt[0],Qt=o.convert(T.format,T.colorSpace),bt=o.convert(T.type),St=E(T.internalFormat,Qt,bt,T.normalized,T.colorSpace),z=T.isVideoTexture!==!0,ht=Z.__version===void 0||H===!0,ot=X.dataReady;let vt=C(T,At);J(i.TEXTURE_CUBE_MAP,T);let Bt;if(gt){z&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,St,At.width,At.height);for(let Ct=0;Ct<6;Ct++){Bt=pt[Ct].mipmaps;for(let Vt=0;Vt<Bt.length;Vt++){const te=Bt[Vt];T.format!==gi?Qt!==null?z?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt,0,0,te.width,te.height,Qt,te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt,St,te.width,te.height,0,te.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt,0,0,te.width,te.height,Qt,bt,te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt,St,te.width,te.height,0,Qt,bt,te.data)}}}else{if(Bt=T.mipmaps,z&&ht){Bt.length>0&&vt++;const Ct=Nt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,vt,St,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if(xt){z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,pt[Ct].width,pt[Ct].height,Qt,bt,pt[Ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,pt[Ct].width,pt[Ct].height,0,Qt,bt,pt[Ct].data);for(let Vt=0;Vt<Bt.length;Vt++){const Ne=Bt[Vt].image[Ct].image;z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt+1,0,0,Ne.width,Ne.height,Qt,bt,Ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt+1,St,Ne.width,Ne.height,0,Qt,bt,Ne.data)}}else{z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,Qt,bt,pt[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,St,Qt,bt,pt[Ct]);for(let Vt=0;Vt<Bt.length;Vt++){const te=Bt[Vt];z?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt+1,0,0,Qt,bt,te.image[Ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Vt+1,St,Qt,bt,te.image[Ct])}}}g(T)&&x(i.TEXTURE_CUBE_MAP),Z.__version=X.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function lt(L,T,nt,H,X,Z){const it=o.convert(nt.format,nt.colorSpace),$=o.convert(nt.type),st=E(nt.internalFormat,it,$,nt.normalized,nt.colorSpace),gt=n.get(T),xt=n.get(nt);if(xt.__renderTarget=T,!gt.__hasExternalTextures){const pt=Math.max(1,T.width>>Z),At=Math.max(1,T.height>>Z);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,Z,st,pt,At,T.depth,0,it,$,null):e.texImage2D(X,Z,st,pt,At,0,it,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),yt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,X,xt.__webglTexture,0,Ft(T)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,X,xt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(L,T,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const H=T.depthTexture,X=H&&H.isDepthTexture?H.type:null,Z=B(T.stencilBuffer,X),it=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;yt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(T),Z,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(T),Z,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Z,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,L)}else{const H=T.textures;for(let X=0;X<H.length;X++){const Z=H[X],it=o.convert(Z.format,Z.colorSpace),$=o.convert(Z.type),st=E(Z.internalFormat,it,$,Z.normalized,Z.colorSpace);yt(T)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft(T),st,T.width,T.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft(T),st,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,st,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(L,T,nt){const H=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const X=n.get(T.depthTexture);if(X.__renderTarget=T,(!X.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H){if(X.__webglInit===void 0&&(X.__webglInit=!0,T.depthTexture.addEventListener("dispose",M)),X.__webglTexture===void 0){X.__webglTexture=i.createTexture(),e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),J(i.TEXTURE_CUBE_MAP,T.depthTexture);const gt=o.convert(T.depthTexture.format),xt=o.convert(T.depthTexture.type);let pt;T.depthTexture.format===bs?pt=i.DEPTH_COMPONENT24:T.depthTexture.format===So&&(pt=i.DEPTH24_STENCIL8);for(let At=0;At<6;At++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,pt,T.width,T.height,0,gt,xt,null)}}else N(T.depthTexture,0);const Z=X.__webglTexture,it=Ft(T),$=H?i.TEXTURE_CUBE_MAP_POSITIVE_X+nt:i.TEXTURE_2D,st=T.depthTexture.format===So?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===bs)yt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,$,Z,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,st,$,Z,0);else if(T.depthTexture.format===So)yt(T)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,$,Z,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,st,$,Z,0);else throw new Error("Unknown depthTexture format")}function wt(L){const T=n.get(L),nt=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const H=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),H){const X=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,H.removeEventListener("dispose",X)};H.addEventListener("dispose",X),T.__depthDisposeCallback=X}T.__boundDepthTexture=H}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(nt)for(let H=0;H<6;H++)Rt(T.__webglFramebuffer[H],L,H);else{const H=L.texture.mipmaps;H&&H.length>0?Rt(T.__webglFramebuffer[0],L,0):Rt(T.__webglFramebuffer,L,0)}else if(nt){T.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[H]),T.__webglDepthbuffer[H]===void 0)T.__webglDepthbuffer[H]=i.createRenderbuffer(),Dt(T.__webglDepthbuffer[H],L,!1);else{const X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Z)}}else{const H=L.texture.mipmaps;if(H&&H.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Dt(T.__webglDepthbuffer,L,!1);else{const X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,T,nt){const H=n.get(L);T!==void 0&&lt(H.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&wt(L)}function ut(L){const T=L.texture,nt=n.get(L),H=n.get(T);L.addEventListener("dispose",w);const X=L.textures,Z=L.isWebGLCubeRenderTarget===!0,it=X.length>1;if(it||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=T.version,r.memory.textures++),Z){nt.__webglFramebuffer=[];for(let $=0;$<6;$++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[$]=[];for(let st=0;st<T.mipmaps.length;st++)nt.__webglFramebuffer[$][st]=i.createFramebuffer()}else nt.__webglFramebuffer[$]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let $=0;$<T.mipmaps.length;$++)nt.__webglFramebuffer[$]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(it)for(let $=0,st=X.length;$<st;$++){const gt=n.get(X[$]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&yt(L)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let $=0;$<X.length;$++){const st=X[$];nt.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[$]);const gt=o.convert(st.format,st.colorSpace),xt=o.convert(st.type),pt=E(st.internalFormat,gt,xt,st.normalized,st.colorSpace,L.isXRRenderTarget===!0),At=Ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,nt.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(nt.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),J(i.TEXTURE_CUBE_MAP,T);for(let $=0;$<6;$++)if(T.mipmaps&&T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)lt(nt.__webglFramebuffer[$][st],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,st);else lt(nt.__webglFramebuffer[$],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);g(T)&&x(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(it){for(let $=0,st=X.length;$<st;$++){const gt=X[$],xt=n.get(gt);let pt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,xt.__webglTexture),J(pt,gt),lt(nt.__webglFramebuffer,L,gt,i.COLOR_ATTACHMENT0+$,pt,0),g(gt)&&x(pt)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&($=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,H.__webglTexture),J($,T),T.mipmaps&&T.mipmaps.length>0)for(let st=0;st<T.mipmaps.length;st++)lt(nt.__webglFramebuffer[st],L,T,i.COLOR_ATTACHMENT0,$,st);else lt(nt.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,$,0);g(T)&&x($),e.unbindTexture()}L.depthBuffer&&wt(L)}function Mt(L){const T=L.textures;for(let nt=0,H=T.length;nt<H;nt++){const X=T[nt];if(g(X)){const Z=v(L),it=n.get(X).__webglTexture;e.bindTexture(Z,it),x(Z),e.unbindTexture()}}}const _t=[],kt=[];function W(L){if(L.samples>0){if(yt(L)===!1){const T=L.textures,nt=L.width,H=L.height;let X=i.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=n.get(L),$=T.length>1;if($)for(let gt=0;gt<T.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,it.__webglMultisampledFramebuffer);const st=L.texture.mipmaps;st&&st.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let gt=0;gt<T.length;gt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,it.__webglColorRenderbuffer[gt]);const xt=n.get(T[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,nt,H,0,0,nt,H,X,i.NEAREST),f===!0&&(_t.length=0,kt.length=0,_t.push(i.COLOR_ATTACHMENT0+gt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(_t.push(Z),kt.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,kt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let gt=0;gt<T.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,it.__webglColorRenderbuffer[gt]);const xt=n.get(T[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,it.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,it.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&f){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ft(L){return Math.min(s.maxSamples,L.samples)}function yt(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(L){const T=r.render.frame;d.get(L)!==T&&(d.set(L,T),L.update())}function Et(L,T){const nt=L.colorSpace,H=L.format,X=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||nt!==Qc&&nt!==Xs&&(de.getTransfer(nt)===Ce?(H!==gi||X!==Zn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",nt)),T}function Nt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(a.width=L.naturalWidth||L.width,a.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(a.width=L.displayWidth,a.height=L.displayHeight):(a.width=L.width,a.height=L.height),a}this.allocateTextureUnit=b,this.resetTextureUnits=F,this.getTextureUnits=I,this.setTextureUnits=y,this.setTexture2D=N,this.setTexture2DArray=k,this.setTexture3D=Y,this.setTextureCube=j,this.rebindTextures=rt,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=yt,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function xx(i,t){function e(n,s=Xs){let o;const r=de.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===_u)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Q0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===D0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===M0)return i.BYTE;if(n===B0)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===Iu)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===S0)return i.ALPHA;if(n===R0)return i.RGB;if(n===gi)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===So)return i.DEPTH_STENCIL;if(n===fo)return i.RED;if(n===Tu)return i.RED_INTEGER;if(n===Lo)return i.RG;if(n===Uu)return i.RG_INTEGER;if(n===Lu)return i.RGBA_INTEGER;if(n===oc||n===rc||n===ac||n===cc)if(r===Ce)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===oc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ac)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===oc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===rc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ac)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cf||n===vf||n===Mf||n===Bf)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Cf)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vf)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mf)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bf)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qf||n===Df||n===Sf||n===Rf||n===yf||n===Mc||n===bf)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Qf||n===Df)return r===Ce?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Sf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rf)return o.COMPRESSED_R11_EAC;if(n===yf)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Mc)return o.COMPRESSED_RG11_EAC;if(n===bf)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===If||n===_f||n===Ff||n===Tf||n===Uf||n===Lf||n===Pf||n===Nf||n===Of||n===kf||n===Gf||n===Hf||n===Yf||n===Vf)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===If)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_f)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ff)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Of)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vf)return r===Ce?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zf||n===Kf||n===Wf)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===zf)return r===Ce?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kf)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wf)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jf||n===Xf||n===Bc||n===qf)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Jf)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Xf)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qf)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ga?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`;class vx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new U0(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new he({vertexShader:wx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mx extends Go{constructor(t,e){super();const n=this;let s=null,o=1,r=null,l="local-floor",f=1,a=null,d=null,h=null,c=null,u=null,A=null;const m=typeof XRWebGLBinding<"u",p=new vx,g={},x=e.getContextAttributes();let v=null,E=null;const B=[],C=[],M=new Ht;let w=null;const Q=new jn;Q.viewport=new Oe;const S=new jn;S.viewport=new Oe;const D=[Q,S],R=new _p;let F=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let tt=B[V];return tt===void 0&&(tt=new xl,B[V]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(V){let tt=B[V];return tt===void 0&&(tt=new xl,B[V]=tt),tt.getGripSpace()},this.getHand=function(V){let tt=B[V];return tt===void 0&&(tt=new xl,B[V]=tt),tt.getHandSpace()};function y(V){const tt=C.indexOf(V.inputSource);if(tt===-1)return;const q=B[tt];q!==void 0&&(q.update(V.inputSource,V.frame,a||r),q.dispatchEvent({type:V.type,data:V.inputSource}))}function b(){s.removeEventListener("select",y),s.removeEventListener("selectstart",y),s.removeEventListener("selectend",y),s.removeEventListener("squeeze",y),s.removeEventListener("squeezestart",y),s.removeEventListener("squeezeend",y),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",_);for(let V=0;V<B.length;V++){const tt=C[V];tt!==null&&(C[V]=null,B[V].disconnect(tt))}F=null,I=null,p.reset();for(const V in g)delete g[V];t.setRenderTarget(v),u=null,c=null,h=null,s=null,E=null,J.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){o=V,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){l=V,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||r},this.setReferenceSpace=function(V){a=V},this.getBaseLayer=function(){return c!==null?c:u},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",y),s.addEventListener("selectstart",y),s.addEventListener("selectend",y),s.addEventListener("squeeze",y),s.addEventListener("squeezestart",y),s.addEventListener("squeezeend",y),s.addEventListener("end",b),s.addEventListener("inputsourceschange",_),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(M),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ft=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=x.stencil?So:bs,ft=x.stencil?ga:ii);const lt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:o};h=this.getBinding(),c=h.createProjectionLayer(lt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),E=new pn(c.textureWidth,c.textureHeight,{format:gi,type:Zn,depthTexture:new Is(c.textureWidth,c.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};u=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new pn(u.framebufferWidth,u.framebufferHeight,{format:gi,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(f),a=null,r=await s.requestReferenceSpace(l),J.setContext(s),J.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function _(V){for(let tt=0;tt<V.removed.length;tt++){const q=V.removed[tt],ft=C.indexOf(q);ft>=0&&(C[ft]=null,B[ft].disconnect(q))}for(let tt=0;tt<V.added.length;tt++){const q=V.added[tt];let ft=C.indexOf(q);if(ft===-1){for(let lt=0;lt<B.length;lt++)if(lt>=C.length){C.push(q),ft=lt;break}else if(C[lt]===null){C[lt]=q,ft=lt;break}if(ft===-1)break}const mt=B[ft];mt&&mt.connect(q)}}const N=new K,k=new K;function Y(V,tt,q){N.setFromMatrixPosition(tt.matrixWorld),k.setFromMatrixPosition(q.matrixWorld);const ft=N.distanceTo(k),mt=tt.projectionMatrix.elements,lt=q.projectionMatrix.elements,Dt=mt[14]/(mt[10]-1),Rt=mt[14]/(mt[10]+1),wt=(mt[9]+1)/mt[5],rt=(mt[9]-1)/mt[5],ut=(mt[8]-1)/mt[0],Mt=(lt[8]+1)/lt[0],_t=Dt*ut,kt=Dt*Mt,W=ft/(-ut+Mt),Ft=W*-ut;if(tt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ft),V.translateZ(W),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),mt[10]===-1)V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const yt=Dt+W,qt=Rt+W,Et=_t-Ft,Nt=kt+(ft-Ft),L=wt*Rt/qt*yt,T=rt*Rt/qt*yt;V.projectionMatrix.makePerspective(Et,Nt,L,T,yt,qt),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function j(V,tt){tt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(tt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let tt=V.near,q=V.far;p.texture!==null&&(p.depthNear>0&&(tt=p.depthNear),p.depthFar>0&&(q=p.depthFar)),R.near=S.near=Q.near=tt,R.far=S.far=Q.far=q,(F!==R.near||I!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,I=R.far),R.layers.mask=V.layers.mask|6,Q.layers.mask=R.layers.mask&-5,S.layers.mask=R.layers.mask&-3;const ft=V.parent,mt=R.cameras;j(R,ft);for(let lt=0;lt<mt.length;lt++)j(mt[lt],ft);mt.length===2?Y(R,Q,S):R.projectionMatrix.copy(Q.projectionMatrix),P(V,R,ft)};function P(V,tt,q){q===null?V.matrix.copy(tt.matrixWorld):(V.matrix.copy(q.matrixWorld),V.matrix.invert(),V.matrix.multiply(tt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(tt.projectionMatrix),V.projectionMatrixInverse.copy(tt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Ea*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(c===null&&u===null))return f},this.setFoveation=function(V){f=V,c!==null&&(c.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(V){return g[V]};let O=null;function G(V,tt){if(d=tt.getViewerPose(a||r),A=tt,d!==null){const q=d.views;u!==null&&(t.setRenderTargetFramebuffer(E,u.framebuffer),t.setRenderTarget(E));let ft=!1;q.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let Rt=0;Rt<q.length;Rt++){const wt=q[Rt];let rt=null;if(u!==null)rt=u.getViewport(wt);else{const Mt=h.getViewSubImage(c,wt);rt=Mt.viewport,Rt===0&&(t.setRenderTargetTextures(E,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(E))}let ut=D[Rt];ut===void 0&&(ut=new jn,ut.layers.enable(Rt),ut.viewport=new Oe,D[Rt]=ut),ut.matrix.fromArray(wt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(wt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(rt.x,rt.y,rt.width,rt.height),Rt===0&&(R.matrix.copy(ut.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(ut)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();const Rt=h.getDepthInformation(q[0]);Rt&&Rt.isValid&&Rt.texture&&p.init(Rt,s.renderState)}if(mt&&mt.includes("camera-access")&&m){t.state.unbindTexture(),h=n.getBinding();for(let Rt=0;Rt<q.length;Rt++){const wt=q[Rt].camera;if(wt){let rt=g[wt];rt||(rt=new U0,g[wt]=rt);const ut=h.getCameraImage(wt);rt.sourceTexture=ut}}}}for(let q=0;q<B.length;q++){const ft=C[q],mt=B[q];ft!==null&&mt!==void 0&&mt.update(ft,tt,a||r)}O&&O(V,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),A=null}const J=new V0;J.setAnimationLoop(G),this.setAnimationLoop=function(V){O=V},this.dispose=function(){}}}const Bx=new le,j0=new ee;j0.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,O0(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,v,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?o(p,g):g.isMeshLambertMaterial?(o(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(o(p,g),h(p,g)):g.isMeshPhongMaterial?(o(p,g),d(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(o(p,g),c(p,g),g.isMeshPhysicalMaterial&&u(p,g,E)):g.isMeshMatcapMaterial?(o(p,g),A(p,g)):g.isMeshDepthMaterial?o(p,g):g.isMeshDistanceMaterial?(o(p,g),m(p,g)):g.isMeshNormalMaterial?o(p,g):g.isLineBasicMaterial?(r(p,g),g.isLineDashedMaterial&&l(p,g)):g.isPointsMaterial?f(p,g,x,v):g.isSpriteMaterial?a(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function o(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ke&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ke&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=t.get(g),v=x.envMap,E=x.envMapRotation;v&&(p.envMap.value=v,p.envMapRotation.value.setFromMatrix4(Bx.makeRotationFromEuler(E)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(j0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function r(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function l(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function f(p,g,x,v){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=v*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function d(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function c(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){const x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Dx(i,t,e,n){let s={},o={},r=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(x,v){const E=v.program;n.uniformBlockBinding(x,E)}function a(x,v){let E=s[x.id];E===void 0&&(A(x),E=d(x),s[x.id]=E,x.addEventListener("dispose",p));const B=v.program;n.updateUBOMapping(x,B);const C=t.render.frame;o[x.id]!==C&&(c(x),o[x.id]=C)}function d(x){const v=h();x.__bindingPointIndex=v;const E=i.createBuffer(),B=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,B,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function h(){for(let x=0;x<l;x++)if(r.indexOf(x)===-1)return r.push(x),x;return pe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(x){const v=s[x.id],E=x.uniforms,B=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let C=0,M=E.length;C<M;C++){const w=Array.isArray(E[C])?E[C]:[E[C]];for(let Q=0,S=w.length;Q<S;Q++){const D=w[Q];if(u(D,C,Q,B)===!0){const R=D.__offset,F=Array.isArray(D.value)?D.value:[D.value];let I=0;for(let y=0;y<F.length;y++){const b=F[y],_=m(b);typeof b=="number"||typeof b=="boolean"?(D.__data[0]=b,i.bufferSubData(i.UNIFORM_BUFFER,R+I,D.__data)):b.isMatrix3?(D.__data[0]=b.elements[0],D.__data[1]=b.elements[1],D.__data[2]=b.elements[2],D.__data[3]=0,D.__data[4]=b.elements[3],D.__data[5]=b.elements[4],D.__data[6]=b.elements[5],D.__data[7]=0,D.__data[8]=b.elements[6],D.__data[9]=b.elements[7],D.__data[10]=b.elements[8],D.__data[11]=0):ArrayBuffer.isView(b)?D.__data.set(new b.constructor(b.buffer,b.byteOffset,D.__data.length)):(b.toArray(D.__data,I),I+=_.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,v,E,B){const C=x.value,M=v+"_"+E;if(B[M]===void 0)return typeof C=="number"||typeof C=="boolean"?B[M]=C:ArrayBuffer.isView(C)?B[M]=C.slice():B[M]=C.clone(),!0;{const w=B[M];if(typeof C=="number"||typeof C=="boolean"){if(w!==C)return B[M]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(w.equals(C)===!1)return w.copy(C),!0}}return!1}function A(x){const v=x.uniforms;let E=0;const B=16;for(let M=0,w=v.length;M<w;M++){const Q=Array.isArray(v[M])?v[M]:[v[M]];for(let S=0,D=Q.length;S<D;S++){const R=Q[S],F=Array.isArray(R.value)?R.value:[R.value];for(let I=0,y=F.length;I<y;I++){const b=F[I],_=m(b),N=E%B,k=N%_.boundary,Y=N+k;E+=k,Y!==0&&B-Y<_.storage&&(E+=B-Y),R.__data=new Float32Array(_.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=E,E+=_.storage}}}const C=E%B;return C>0&&(E+=B-C),x.__size=E,x.__cache={},this}function m(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){const v=x.target;v.removeEventListener("dispose",p);const E=r.indexOf(v.__bindingPointIndex);r.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:f,update:a,dispose:g}}const Sx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function Rx(){return Hi===null&&(Hi=new Ts(Sx,16,16,Lo,ns),Hi.name="DFG_LUT",Hi.minFilter=Ye,Hi.magFilter=Ye,Hi.wrapS=xs,Hi.wrapT=xs,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class yx{constructor(t={}){const{canvas:e=x1(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:l=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:a=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:c=!1,outputBufferType:u=Zn}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=r;const m=u,p=new Set([Lu,Uu,Tu]),g=new Set([Zn,ii,pa,ga,_u,Fu]),x=new Uint32Array(4),v=new Int32Array(4),E=new K;let B=null,C=null;const M=[],w=[];let Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let D=!1,R=null;this._outputColorSpace=Wn;let F=0,I=0,y=null,b=-1,_=null;const N=new Oe,k=new Oe;let Y=null;const j=new Yt(0);let P=0,O=e.width,G=e.height,J=1,V=null,tt=null;const q=new Oe(0,0,O,G),ft=new Oe(0,0,O,G);let mt=!1;const lt=new Xc;let Dt=!1,Rt=!1;const wt=new le,rt=new K,ut=new Oe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _t=!1;function kt(){return y===null?J:1}let W=n;function Ft(U,et){return e.getContext(U,et)}try{const U={alpha:!0,depth:s,stencil:o,antialias:l,premultipliedAlpha:f,preserveDrawingBuffer:a,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yu}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",te,!1),W===null){const et="webgl2";if(W=Ft(et,U),W===null)throw Ft(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw pe("WebGLRenderer: "+U.message),U}let yt,qt,Et,Nt,L,T,nt,H,X,Z,it,$,st,gt,xt,pt,At,Qt,bt,St,z,ht,ot;function vt(){yt=new R2(W),yt.init(),z=new xx(W,yt),qt=new w2(W,yt,t,z),Et=new mx(W,yt),qt.reversedDepthBuffer&&c&&Et.buffers.depth.setReversed(!0),Nt=new I2(W),L=new ix,T=new Ex(W,yt,Et,L,qt,z,Nt),nt=new S2(S),H=new Up(W),ht=new E2(W,H),X=new y2(W,H,Nt,ht),Z=new F2(W,X,H,ht,Nt),Qt=new _2(W,qt,T),xt=new C2(L),it=new nx(S,nt,yt,qt,ht,xt),$=new Qx(S,L),st=new ox,gt=new ux(yt),At=new m2(S,nt,Et,Z,A,f),pt=new gx(S,Z,qt),ot=new Dx(W,Nt,qt,Et),bt=new x2(W,yt,Nt),St=new b2(W,yt,Nt),Nt.programs=it.programs,S.capabilities=qt,S.extensions=yt,S.properties=L,S.renderLists=st,S.shadowMap=pt,S.state=Et,S.info=Nt}vt(),m!==Zn&&(Q=new U2(m,e.width,e.height,s,o));const Bt=new Mx(S,W);this.xr=Bt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const U=yt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=yt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(U){U!==void 0&&(J=U,this.setSize(O,G,!1))},this.getSize=function(U){return U.set(O,G)},this.setSize=function(U,et,dt=!0){if(Bt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}O=U,G=et,e.width=Math.floor(U*J),e.height=Math.floor(et*J),dt===!0&&(e.style.width=U+"px",e.style.height=et+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,U,et)},this.getDrawingBufferSize=function(U){return U.set(O*J,G*J).floor()},this.setDrawingBufferSize=function(U,et,dt){O=U,G=et,J=dt,e.width=Math.floor(U*dt),e.height=Math.floor(et*dt),this.setViewport(0,0,U,et)},this.setEffects=function(U){if(m===Zn){pe("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let et=0;et<U.length;et++)if(U[et].isOutputPass===!0){$t("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(N)},this.getViewport=function(U){return U.copy(q)},this.setViewport=function(U,et,dt,at){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,et,dt,at),Et.viewport(N.copy(q).multiplyScalar(J).round())},this.getScissor=function(U){return U.copy(ft)},this.setScissor=function(U,et,dt,at){U.isVector4?ft.set(U.x,U.y,U.z,U.w):ft.set(U,et,dt,at),Et.scissor(k.copy(ft).multiplyScalar(J).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(U){Et.setScissorTest(mt=U)},this.setOpaqueSort=function(U){V=U},this.setTransparentSort=function(U){tt=U},this.getClearColor=function(U){return U.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(U=!0,et=!0,dt=!0){let at=0;if(U){let ct=!1;if(y!==null){const Ut=y.texture.format;ct=p.has(Ut)}if(ct){const Ut=y.texture.type,Gt=g.has(Ut),Tt=At.getClearColor(),Wt=At.getClearAlpha(),Jt=Tt.r,ie=Tt.g,re=Tt.b;Gt?(x[0]=Jt,x[1]=ie,x[2]=re,x[3]=Wt,W.clearBufferuiv(W.COLOR,0,x)):(v[0]=Jt,v[1]=ie,v[2]=re,v[3]=Wt,W.clearBufferiv(W.COLOR,0,v))}else at|=W.COLOR_BUFFER_BIT}et&&(at|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),dt&&(at|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),at!==0&&W.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),R=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",te,!1),At.dispose(),st.dispose(),gt.dispose(),L.dispose(),nt.dispose(),Z.dispose(),ht.dispose(),ot.dispose(),it.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",mh),Bt.removeEventListener("sessionend",Eh),ho.stop()};function Ct(U){U.preventDefault(),Rc("WebGLRenderer: Context Lost."),D=!0}function Vt(){Rc("WebGLRenderer: Context Restored."),D=!1;const U=Nt.autoReset,et=pt.enabled,dt=pt.autoUpdate,at=pt.needsUpdate,ct=pt.type;vt(),Nt.autoReset=U,pt.enabled=et,pt.autoUpdate=dt,pt.needsUpdate=at,pt.type=ct}function te(U){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Ne(U){const et=U.target;et.removeEventListener("dispose",Ne),Be(et)}function Be(U){rs(U),L.remove(U)}function rs(U){const et=L.get(U).programs;et!==void 0&&(et.forEach(function(dt){it.releaseProgram(dt)}),U.isShaderMaterial&&it.releaseShaderCache(U))}this.renderBufferDirect=function(U,et,dt,at,ct,Ut){et===null&&(et=Mt);const Gt=ct.isMesh&&ct.matrixWorld.determinant()<0,Tt=TA(U,et,dt,at,ct);Et.setMaterial(at,Gt);let Wt=dt.index,Jt=1;if(at.wireframe===!0){if(Wt=X.getWireframeAttribute(dt),Wt===void 0)return;Jt=2}const ie=dt.drawRange,re=dt.attributes.position;let Xt=ie.start*Jt,Qe=(ie.start+ie.count)*Jt;Ut!==null&&(Xt=Math.max(Xt,Ut.start*Jt),Qe=Math.min(Qe,(Ut.start+Ut.count)*Jt)),Wt!==null?(Xt=Math.max(Xt,0),Qe=Math.min(Qe,Wt.count)):re!=null&&(Xt=Math.max(Xt,0),Qe=Math.min(Qe,re.count));const Je=Qe-Xt;if(Je<0||Je===1/0)return;ht.setup(ct,at,Tt,dt,Wt);let Ve,Se=bt;if(Wt!==null&&(Ve=H.get(Wt),Se=St,Se.setIndex(Ve)),ct.isMesh)at.wireframe===!0?(Et.setLineWidth(at.wireframeLinewidth*kt()),Se.setMode(W.LINES)):Se.setMode(W.TRIANGLES);else if(ct.isLine){let wn=at.linewidth;wn===void 0&&(wn=1),Et.setLineWidth(wn*kt()),ct.isLineSegments?Se.setMode(W.LINES):ct.isLineLoop?Se.setMode(W.LINE_LOOP):Se.setMode(W.LINE_STRIP)}else ct.isPoints?Se.setMode(W.POINTS):ct.isSprite&&Se.setMode(W.TRIANGLES);if(ct.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))Se.renderMultiDraw(ct._multiDrawStarts,ct._multiDrawCounts,ct._multiDrawCount);else{const wn=ct._multiDrawStarts,Ot=ct._multiDrawCounts,Gn=ct._multiDrawCount,me=Wt?H.get(Wt).bytesPerElement:1,ri=L.get(at).currentProgram.getUniforms();for(let ki=0;ki<Gn;ki++)ri.setValue(W,"_gl_DrawID",ki),Se.render(wn[ki]/me,Ot[ki])}else if(ct.isInstancedMesh)Se.renderInstances(Xt,Je,ct.count);else if(dt.isInstancedBufferGeometry){const wn=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,Ot=Math.min(dt.instanceCount,wn);Se.renderInstances(Xt,Je,Ot)}else Se.render(Xt,Je)};function Oi(U,et,dt){U.transparent===!0&&U.side===be&&U.forceSinglePass===!1?(U.side=Ke,U.needsUpdate=!0,Da(U,et,dt),U.side=oo,U.needsUpdate=!0,Da(U,et,dt),U.side=be):Da(U,et,dt)}this.compile=function(U,et,dt=null){dt===null&&(dt=U),C=gt.get(dt),C.init(et),w.push(C),dt.traverseVisible(function(ct){ct.isLight&&ct.layers.test(et.layers)&&(C.pushLight(ct),ct.castShadow&&C.pushShadow(ct))}),U!==dt&&U.traverseVisible(function(ct){ct.isLight&&ct.layers.test(et.layers)&&(C.pushLight(ct),ct.castShadow&&C.pushShadow(ct))}),C.setupLights();const at=new Set;return U.traverse(function(ct){if(!(ct.isMesh||ct.isPoints||ct.isLine||ct.isSprite))return;const Ut=ct.material;if(Ut)if(Array.isArray(Ut))for(let Gt=0;Gt<Ut.length;Gt++){const Tt=Ut[Gt];Oi(Tt,dt,ct),at.add(Tt)}else Oi(Ut,dt,ct),at.add(Ut)}),C=w.pop(),at},this.compileAsync=function(U,et,dt=null){const at=this.compile(U,et,dt);return new Promise(ct=>{function Ut(){if(at.forEach(function(Gt){L.get(Gt).currentProgram.isReady()&&at.delete(Gt)}),at.size===0){ct(U);return}setTimeout(Ut,10)}yt.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ll=null;function _A(U){ll&&ll(U)}function mh(){ho.stop()}function Eh(){ho.start()}const ho=new V0;ho.setAnimationLoop(_A),typeof self<"u"&&ho.setContext(self),this.setAnimationLoop=function(U){ll=U,Bt.setAnimationLoop(U),U===null?ho.stop():ho.start()},Bt.addEventListener("sessionstart",mh),Bt.addEventListener("sessionend",Eh),this.render=function(U,et){if(et!==void 0&&et.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;R!==null&&R.renderStart(U,et);const dt=Bt.enabled===!0&&Bt.isPresenting===!0,at=Q!==null&&(y===null||dt)&&Q.begin(S,y);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(et),et=Bt.getCamera()),U.isScene===!0&&U.onBeforeRender(S,U,et,y),C=gt.get(U,w.length),C.init(et),C.state.textureUnits=T.getTextureUnits(),w.push(C),wt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),lt.setFromProjectionMatrix(wt,Xi,et.reversedDepth),Rt=this.localClippingEnabled,Dt=xt.init(this.clippingPlanes,Rt),B=st.get(U,M.length),B.init(),M.push(B),Bt.enabled===!0&&Bt.isPresenting===!0){const Gt=S.xr.getDepthSensingMesh();Gt!==null&&fl(Gt,et,-1/0,S.sortObjects)}fl(U,et,0,S.sortObjects),B.finish(),S.sortObjects===!0&&B.sort(V,tt),_t=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,_t&&At.addToRenderList(B,U),this.info.render.frame++,Dt===!0&&xt.beginShadows();const ct=C.state.shadowsArray;if(pt.render(ct,U,et),Dt===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(at&&Q.hasRenderPass())===!1){const Gt=B.opaque,Tt=B.transmissive;if(C.setupLights(),et.isArrayCamera){const Wt=et.cameras;if(Tt.length>0)for(let Jt=0,ie=Wt.length;Jt<ie;Jt++){const re=Wt[Jt];wh(Gt,Tt,U,re)}_t&&At.render(U);for(let Jt=0,ie=Wt.length;Jt<ie;Jt++){const re=Wt[Jt];xh(B,U,re,re.viewport)}}else Tt.length>0&&wh(Gt,Tt,U,et),_t&&At.render(U),xh(B,U,et)}y!==null&&I===0&&(T.updateMultisampleRenderTarget(y),T.updateRenderTargetMipmap(y)),at&&Q.end(S),U.isScene===!0&&U.onAfterRender(S,U,et),ht.resetDefaultState(),b=-1,_=null,w.pop(),w.length>0?(C=w[w.length-1],T.setTextureUnits(C.state.textureUnits),Dt===!0&&xt.setGlobalState(S.clippingPlanes,C.state.camera)):C=null,M.pop(),M.length>0?B=M[M.length-1]:B=null,R!==null&&R.renderEnd()};function fl(U,et,dt,at){if(U.visible===!1)return;if(U.layers.test(et.layers)){if(U.isGroup)dt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(et);else if(U.isLightProbeGrid)C.pushLightProbeGrid(U);else if(U.isLight)C.pushLight(U),U.castShadow&&C.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||lt.intersectsSprite(U)){at&&ut.setFromMatrixPosition(U.matrixWorld).applyMatrix4(wt);const Gt=Z.update(U),Tt=U.material;Tt.visible&&B.push(U,Gt,Tt,dt,ut.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||lt.intersectsObject(U))){const Gt=Z.update(U),Tt=U.material;if(at&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ut.copy(U.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),ut.copy(Gt.boundingSphere.center)),ut.applyMatrix4(U.matrixWorld).applyMatrix4(wt)),Array.isArray(Tt)){const Wt=Gt.groups;for(let Jt=0,ie=Wt.length;Jt<ie;Jt++){const re=Wt[Jt],Xt=Tt[re.materialIndex];Xt&&Xt.visible&&B.push(U,Gt,Xt,dt,ut.z,re)}}else Tt.visible&&B.push(U,Gt,Tt,dt,ut.z,null)}}const Ut=U.children;for(let Gt=0,Tt=Ut.length;Gt<Tt;Gt++)fl(Ut[Gt],et,dt,at)}function xh(U,et,dt,at){const{opaque:ct,transmissive:Ut,transparent:Gt}=U;C.setupLightsView(dt),Dt===!0&&xt.setGlobalState(S.clippingPlanes,dt),at&&Et.viewport(N.copy(at)),ct.length>0&&Qa(ct,et,dt),Ut.length>0&&Qa(Ut,et,dt),Gt.length>0&&Qa(Gt,et,dt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function wh(U,et,dt,at){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[at.id]===void 0){const Xt=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[at.id]=new pn(1,1,{generateMipmaps:!0,type:Xt?ns:Zn,minFilter:Ji,samples:Math.max(4,qt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace})}const Ut=C.state.transmissionRenderTarget[at.id],Gt=at.viewport||N;Ut.setSize(Gt.z*S.transmissionResolutionScale,Gt.w*S.transmissionResolutionScale);const Tt=S.getRenderTarget(),Wt=S.getActiveCubeFace(),Jt=S.getActiveMipmapLevel();S.setRenderTarget(Ut),S.getClearColor(j),P=S.getClearAlpha(),P<1&&S.setClearColor(16777215,.5),S.clear(),_t&&At.render(dt);const ie=S.toneMapping;S.toneMapping=ts;const re=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),C.setupLightsView(at),Dt===!0&&xt.setGlobalState(S.clippingPlanes,at),Qa(U,dt,at),T.updateMultisampleRenderTarget(Ut),T.updateRenderTargetMipmap(Ut),yt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Qe=0,Je=et.length;Qe<Je;Qe++){const Ve=et[Qe],{object:Se,geometry:wn,material:Ot,group:Gn}=Ve;if(Ot.side===be&&Se.layers.test(at.layers)){const me=Ot.side;Ot.side=Ke,Ot.needsUpdate=!0,Ch(Se,dt,at,wn,Ot,Gn),Ot.side=me,Ot.needsUpdate=!0,Xt=!0}}Xt===!0&&(T.updateMultisampleRenderTarget(Ut),T.updateRenderTargetMipmap(Ut))}S.setRenderTarget(Tt,Wt,Jt),S.setClearColor(j,P),re!==void 0&&(at.viewport=re),S.toneMapping=ie}function Qa(U,et,dt){const at=et.isScene===!0?et.overrideMaterial:null;for(let ct=0,Ut=U.length;ct<Ut;ct++){const Gt=U[ct],{object:Tt,geometry:Wt,group:Jt}=Gt;let ie=Gt.material;ie.allowOverride===!0&&at!==null&&(ie=at),Tt.layers.test(dt.layers)&&Ch(Tt,et,dt,Wt,ie,Jt)}}function Ch(U,et,dt,at,ct,Ut){U.onBeforeRender(S,et,dt,at,ct,Ut),U.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ct.onBeforeRender(S,et,dt,at,U,Ut),ct.transparent===!0&&ct.side===be&&ct.forceSinglePass===!1?(ct.side=Ke,ct.needsUpdate=!0,S.renderBufferDirect(dt,et,at,ct,U,Ut),ct.side=oo,ct.needsUpdate=!0,S.renderBufferDirect(dt,et,at,ct,U,Ut),ct.side=be):S.renderBufferDirect(dt,et,at,ct,U,Ut),U.onAfterRender(S,et,dt,at,ct,Ut)}function Da(U,et,dt){et.isScene!==!0&&(et=Mt);const at=L.get(U),ct=C.state.lights,Ut=C.state.shadowsArray,Gt=ct.state.version,Tt=it.getParameters(U,ct.state,Ut,et,dt,C.state.lightProbeGridArray),Wt=it.getProgramCacheKey(Tt);let Jt=at.programs;at.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?et.environment:null,at.fog=et.fog;const ie=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;at.envMap=nt.get(U.envMap||at.environment,ie),at.envMapRotation=at.environment!==null&&U.envMap===null?et.environmentRotation:U.envMapRotation,Jt===void 0&&(U.addEventListener("dispose",Ne),Jt=new Map,at.programs=Jt);let re=Jt.get(Wt);if(re!==void 0){if(at.currentProgram===re&&at.lightsStateVersion===Gt)return Mh(U,Tt),re}else Tt.uniforms=it.getUniforms(U),R!==null&&U.isNodeMaterial&&R.build(U,dt,Tt),U.onBeforeCompile(Tt,S),re=it.acquireProgram(Tt,Wt),Jt.set(Wt,re),at.uniforms=Tt.uniforms;const Xt=at.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Xt.clippingPlanes=xt.uniform),Mh(U,Tt),at.needsLights=LA(U),at.lightsStateVersion=Gt,at.needsLights&&(Xt.ambientLightColor.value=ct.state.ambient,Xt.lightProbe.value=ct.state.probe,Xt.directionalLights.value=ct.state.directional,Xt.directionalLightShadows.value=ct.state.directionalShadow,Xt.spotLights.value=ct.state.spot,Xt.spotLightShadows.value=ct.state.spotShadow,Xt.rectAreaLights.value=ct.state.rectArea,Xt.ltc_1.value=ct.state.rectAreaLTC1,Xt.ltc_2.value=ct.state.rectAreaLTC2,Xt.pointLights.value=ct.state.point,Xt.pointLightShadows.value=ct.state.pointShadow,Xt.hemisphereLights.value=ct.state.hemi,Xt.directionalShadowMatrix.value=ct.state.directionalShadowMatrix,Xt.spotLightMatrix.value=ct.state.spotLightMatrix,Xt.spotLightMap.value=ct.state.spotLightMap,Xt.pointShadowMatrix.value=ct.state.pointShadowMatrix),at.lightProbeGrid=C.state.lightProbeGridArray.length>0,at.currentProgram=re,at.uniformsList=null,re}function vh(U){if(U.uniformsList===null){const et=U.currentProgram.getUniforms();U.uniformsList=lc.seqWithValue(et.seq,U.uniforms)}return U.uniformsList}function Mh(U,et){const dt=L.get(U);dt.outputColorSpace=et.outputColorSpace,dt.batching=et.batching,dt.batchingColor=et.batchingColor,dt.instancing=et.instancing,dt.instancingColor=et.instancingColor,dt.instancingMorph=et.instancingMorph,dt.skinning=et.skinning,dt.morphTargets=et.morphTargets,dt.morphNormals=et.morphNormals,dt.morphColors=et.morphColors,dt.morphTargetsCount=et.morphTargetsCount,dt.numClippingPlanes=et.numClippingPlanes,dt.numIntersection=et.numClipIntersection,dt.vertexAlphas=et.vertexAlphas,dt.vertexTangents=et.vertexTangents,dt.toneMapping=et.toneMapping}function FA(U,et){if(U.length===0)return null;if(U.length===1)return U[0].texture!==null?U[0]:null;E.setFromMatrixPosition(et.matrixWorld);for(let dt=0,at=U.length;dt<at;dt++){const ct=U[dt];if(ct.texture!==null&&ct.boundingBox.containsPoint(E))return ct}return null}function TA(U,et,dt,at,ct){et.isScene!==!0&&(et=Mt),T.resetTextureUnits();const Ut=et.fog,Gt=at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial?et.environment:null,Tt=y===null?S.outputColorSpace:y.isXRRenderTarget===!0?y.texture.colorSpace:de.workingColorSpace,Wt=at.isMeshStandardMaterial||at.isMeshLambertMaterial&&!at.envMap||at.isMeshPhongMaterial&&!at.envMap,Jt=nt.get(at.envMap||Gt,Wt),ie=at.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,re=!!dt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),Xt=!!dt.morphAttributes.position,Qe=!!dt.morphAttributes.normal,Je=!!dt.morphAttributes.color;let Ve=ts;at.toneMapped&&(y===null||y.isXRRenderTarget===!0)&&(Ve=S.toneMapping);const Se=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,wn=Se!==void 0?Se.length:0,Ot=L.get(at),Gn=C.state.lights;if(Dt===!0&&(Rt===!0||U!==_)){const Ie=U===_&&at.id===b;xt.setState(at,U,Ie)}let me=!1;at.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Gn.state.version||Ot.outputColorSpace!==Tt||ct.isBatchedMesh&&Ot.batching===!1||!ct.isBatchedMesh&&Ot.batching===!0||ct.isBatchedMesh&&Ot.batchingColor===!0&&ct.colorTexture===null||ct.isBatchedMesh&&Ot.batchingColor===!1&&ct.colorTexture!==null||ct.isInstancedMesh&&Ot.instancing===!1||!ct.isInstancedMesh&&Ot.instancing===!0||ct.isSkinnedMesh&&Ot.skinning===!1||!ct.isSkinnedMesh&&Ot.skinning===!0||ct.isInstancedMesh&&Ot.instancingColor===!0&&ct.instanceColor===null||ct.isInstancedMesh&&Ot.instancingColor===!1&&ct.instanceColor!==null||ct.isInstancedMesh&&Ot.instancingMorph===!0&&ct.morphTexture===null||ct.isInstancedMesh&&Ot.instancingMorph===!1&&ct.morphTexture!==null||Ot.envMap!==Jt||at.fog===!0&&Ot.fog!==Ut||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==xt.numPlanes||Ot.numIntersection!==xt.numIntersection)||Ot.vertexAlphas!==ie||Ot.vertexTangents!==re||Ot.morphTargets!==Xt||Ot.morphNormals!==Qe||Ot.morphColors!==Je||Ot.toneMapping!==Ve||Ot.morphTargetsCount!==wn||!!Ot.lightProbeGrid!=C.state.lightProbeGridArray.length>0)&&(me=!0):(me=!0,Ot.__version=at.version);let ri=Ot.currentProgram;me===!0&&(ri=Da(at,et,ct),R&&at.isNodeMaterial&&R.onUpdateProgram(at,ri,Ot));let ki=!1,Ls=!1,Vo=!1;const Re=ri.getUniforms(),Xe=Ot.uniforms;if(Et.useProgram(ri.program)&&(ki=!0,Ls=!0,Vo=!0),at.id!==b&&(b=at.id,Ls=!0),Ot.needsLights){const Ie=FA(C.state.lightProbeGridArray,ct);Ot.lightProbeGrid!==Ie&&(Ot.lightProbeGrid=Ie,Ls=!0)}if(ki||_!==U){Et.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Re.setValue(W,"projectionMatrix",U.projectionMatrix),Re.setValue(W,"viewMatrix",U.matrixWorldInverse);const Ns=Re.map.cameraPosition;Ns!==void 0&&Ns.setValue(W,rt.setFromMatrixPosition(U.matrixWorld)),qt.logarithmicDepthBuffer&&Re.setValue(W,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Re.setValue(W,"isOrthographic",U.isOrthographicCamera===!0),_!==U&&(_=U,Ls=!0,Vo=!0)}if(Ot.needsLights&&(Gn.state.directionalShadowMap.length>0&&Re.setValue(W,"directionalShadowMap",Gn.state.directionalShadowMap,T),Gn.state.spotShadowMap.length>0&&Re.setValue(W,"spotShadowMap",Gn.state.spotShadowMap,T),Gn.state.pointShadowMap.length>0&&Re.setValue(W,"pointShadowMap",Gn.state.pointShadowMap,T)),ct.isSkinnedMesh){Re.setOptional(W,ct,"bindMatrix"),Re.setOptional(W,ct,"bindMatrixInverse");const Ie=ct.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),Re.setValue(W,"boneTexture",Ie.boneTexture,T))}ct.isBatchedMesh&&(Re.setOptional(W,ct,"batchingTexture"),Re.setValue(W,"batchingTexture",ct._matricesTexture,T),Re.setOptional(W,ct,"batchingIdTexture"),Re.setValue(W,"batchingIdTexture",ct._indirectTexture,T),Re.setOptional(W,ct,"batchingColorTexture"),ct._colorsTexture!==null&&Re.setValue(W,"batchingColorTexture",ct._colorsTexture,T));const Ps=dt.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&Qt.update(ct,dt,ri),(Ls||Ot.receiveShadow!==ct.receiveShadow)&&(Ot.receiveShadow=ct.receiveShadow,Re.setValue(W,"receiveShadow",ct.receiveShadow)),(at.isMeshStandardMaterial||at.isMeshLambertMaterial||at.isMeshPhongMaterial)&&at.envMap===null&&et.environment!==null&&(Xe.envMapIntensity.value=et.environmentIntensity),Xe.dfgLUT!==void 0&&(Xe.dfgLUT.value=Rx()),Ls){if(Re.setValue(W,"toneMappingExposure",S.toneMappingExposure),Ot.needsLights&&UA(Xe,Vo),Ut&&at.fog===!0&&$.refreshFogUniforms(Xe,Ut),$.refreshMaterialUniforms(Xe,at,J,G,C.state.transmissionRenderTarget[U.id]),Ot.needsLights&&Ot.lightProbeGrid){const Ie=Ot.lightProbeGrid;Xe.probesSH.value=Ie.texture,Xe.probesMin.value.copy(Ie.boundingBox.min),Xe.probesMax.value.copy(Ie.boundingBox.max),Xe.probesResolution.value.copy(Ie.resolution)}lc.upload(W,vh(Ot),Xe,T)}if(at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(lc.upload(W,vh(Ot),Xe,T),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Re.setValue(W,"center",ct.center),Re.setValue(W,"modelViewMatrix",ct.modelViewMatrix),Re.setValue(W,"normalMatrix",ct.normalMatrix),Re.setValue(W,"modelMatrix",ct.matrixWorld),at.uniformsGroups!==void 0){const Ie=at.uniformsGroups;for(let Ns=0,zo=Ie.length;Ns<zo;Ns++){const Bh=Ie[Ns];ot.update(Bh,ri),ot.bind(Bh,ri)}}return ri}function UA(U,et){U.ambientLightColor.needsUpdate=et,U.lightProbe.needsUpdate=et,U.directionalLights.needsUpdate=et,U.directionalLightShadows.needsUpdate=et,U.pointLights.needsUpdate=et,U.pointLightShadows.needsUpdate=et,U.spotLights.needsUpdate=et,U.spotLightShadows.needsUpdate=et,U.rectAreaLights.needsUpdate=et,U.hemisphereLights.needsUpdate=et}function LA(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(U,et,dt){const at=L.get(U);at.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),L.get(U.texture).__webglTexture=et,L.get(U.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:dt,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,et){const dt=L.get(U);dt.__webglFramebuffer=et,dt.__useDefaultFramebuffer=et===void 0};const PA=W.createFramebuffer();this.setRenderTarget=function(U,et=0,dt=0){y=U,F=et,I=dt;let at=null,ct=!1,Ut=!1;if(U){const Tt=L.get(U);if(Tt.__useDefaultFramebuffer!==void 0){Et.bindFramebuffer(W.FRAMEBUFFER,Tt.__webglFramebuffer),N.copy(U.viewport),k.copy(U.scissor),Y=U.scissorTest,Et.viewport(N),Et.scissor(k),Et.setScissorTest(Y),b=-1;return}else if(Tt.__webglFramebuffer===void 0)T.setupRenderTarget(U);else if(Tt.__hasExternalTextures)T.rebindTextures(U,L.get(U.texture).__webglTexture,L.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const ie=U.depthTexture;if(Tt.__boundDepthTexture!==ie){if(ie!==null&&L.has(ie)&&(U.width!==ie.image.width||U.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(U)}}const Wt=U.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ut=!0);const Jt=L.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Jt[et])?at=Jt[et][dt]:at=Jt[et],ct=!0):U.samples>0&&T.useMultisampledRTT(U)===!1?at=L.get(U).__webglMultisampledFramebuffer:Array.isArray(Jt)?at=Jt[dt]:at=Jt,N.copy(U.viewport),k.copy(U.scissor),Y=U.scissorTest}else N.copy(q).multiplyScalar(J).floor(),k.copy(ft).multiplyScalar(J).floor(),Y=mt;if(dt!==0&&(at=PA),Et.bindFramebuffer(W.FRAMEBUFFER,at)&&Et.drawBuffers(U,at),Et.viewport(N),Et.scissor(k),Et.setScissorTest(Y),ct){const Tt=L.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+et,Tt.__webglTexture,dt)}else if(Ut){const Tt=et;for(let Wt=0;Wt<U.textures.length;Wt++){const Jt=L.get(U.textures[Wt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Wt,Jt.__webglTexture,dt,Tt)}}else if(U!==null&&dt!==0){const Tt=L.get(U.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Tt.__webglTexture,dt)}b=-1},this.readRenderTargetPixels=function(U,et,dt,at,ct,Ut,Gt,Tt=0){if(!(U&&U.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=L.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Gt!==void 0&&(Wt=Wt[Gt]),Wt){Et.bindFramebuffer(W.FRAMEBUFFER,Wt);try{const Jt=U.textures[Tt],ie=Jt.format,re=Jt.type;if(U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Tt),!qt.textureFormatReadable(ie)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(re)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=U.width-at&&dt>=0&&dt<=U.height-ct&&W.readPixels(et,dt,at,ct,z.convert(ie),z.convert(re),Ut)}finally{const Jt=y!==null?L.get(y).__webglFramebuffer:null;Et.bindFramebuffer(W.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(U,et,dt,at,ct,Ut,Gt,Tt=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=L.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Gt!==void 0&&(Wt=Wt[Gt]),Wt)if(et>=0&&et<=U.width-at&&dt>=0&&dt<=U.height-ct){Et.bindFramebuffer(W.FRAMEBUFFER,Wt);const Jt=U.textures[Tt],ie=Jt.format,re=Jt.type;if(U.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Tt),!qt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Xt),W.bufferData(W.PIXEL_PACK_BUFFER,Ut.byteLength,W.STREAM_READ),W.readPixels(et,dt,at,ct,z.convert(ie),z.convert(re),0);const Qe=y!==null?L.get(y).__webglFramebuffer:null;Et.bindFramebuffer(W.FRAMEBUFFER,Qe);const Je=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await w1(W,Je,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Xt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Ut),W.deleteBuffer(Xt),W.deleteSync(Je),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,et=null,dt=0){const at=Math.pow(2,-dt),ct=Math.floor(U.image.width*at),Ut=Math.floor(U.image.height*at),Gt=et!==null?et.x:0,Tt=et!==null?et.y:0;T.setTexture2D(U,0),W.copyTexSubImage2D(W.TEXTURE_2D,dt,0,0,Gt,Tt,ct,Ut),Et.unbindTexture()};const NA=W.createFramebuffer(),OA=W.createFramebuffer();this.copyTextureToTexture=function(U,et,dt=null,at=null,ct=0,Ut=0){let Gt,Tt,Wt,Jt,ie,re,Xt,Qe,Je;const Ve=U.isCompressedTexture?U.mipmaps[Ut]:U.image;if(dt!==null)Gt=dt.max.x-dt.min.x,Tt=dt.max.y-dt.min.y,Wt=dt.isBox3?dt.max.z-dt.min.z:1,Jt=dt.min.x,ie=dt.min.y,re=dt.isBox3?dt.min.z:0;else{const Xe=Math.pow(2,-ct);Gt=Math.floor(Ve.width*Xe),Tt=Math.floor(Ve.height*Xe),U.isDataArrayTexture?Wt=Ve.depth:U.isData3DTexture?Wt=Math.floor(Ve.depth*Xe):Wt=1,Jt=0,ie=0,re=0}at!==null?(Xt=at.x,Qe=at.y,Je=at.z):(Xt=0,Qe=0,Je=0);const Se=z.convert(et.format),wn=z.convert(et.type);let Ot;et.isData3DTexture?(T.setTexture3D(et,0),Ot=W.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(T.setTexture2DArray(et,0),Ot=W.TEXTURE_2D_ARRAY):(T.setTexture2D(et,0),Ot=W.TEXTURE_2D),Et.activeTexture(W.TEXTURE0),Et.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,et.flipY),Et.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),Et.pixelStorei(W.UNPACK_ALIGNMENT,et.unpackAlignment);const Gn=Et.getParameter(W.UNPACK_ROW_LENGTH),me=Et.getParameter(W.UNPACK_IMAGE_HEIGHT),ri=Et.getParameter(W.UNPACK_SKIP_PIXELS),ki=Et.getParameter(W.UNPACK_SKIP_ROWS),Ls=Et.getParameter(W.UNPACK_SKIP_IMAGES);Et.pixelStorei(W.UNPACK_ROW_LENGTH,Ve.width),Et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ve.height),Et.pixelStorei(W.UNPACK_SKIP_PIXELS,Jt),Et.pixelStorei(W.UNPACK_SKIP_ROWS,ie),Et.pixelStorei(W.UNPACK_SKIP_IMAGES,re);const Vo=U.isDataArrayTexture||U.isData3DTexture,Re=et.isDataArrayTexture||et.isData3DTexture;if(U.isDepthTexture){const Xe=L.get(U),Ps=L.get(et),Ie=L.get(Xe.__renderTarget),Ns=L.get(Ps.__renderTarget);Et.bindFramebuffer(W.READ_FRAMEBUFFER,Ie.__webglFramebuffer),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ns.__webglFramebuffer);for(let zo=0;zo<Wt;zo++)Vo&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,L.get(U).__webglTexture,ct,re+zo),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,L.get(et).__webglTexture,Ut,Je+zo)),W.blitFramebuffer(Jt,ie,Gt,Tt,Xt,Qe,Gt,Tt,W.DEPTH_BUFFER_BIT,W.NEAREST);Et.bindFramebuffer(W.READ_FRAMEBUFFER,null),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(ct!==0||U.isRenderTargetTexture||L.has(U)){const Xe=L.get(U),Ps=L.get(et);Et.bindFramebuffer(W.READ_FRAMEBUFFER,NA),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,OA);for(let Ie=0;Ie<Wt;Ie++)Vo?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Xe.__webglTexture,ct,re+Ie):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Xe.__webglTexture,ct),Re?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ps.__webglTexture,Ut,Je+Ie):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ps.__webglTexture,Ut),ct!==0?W.blitFramebuffer(Jt,ie,Gt,Tt,Xt,Qe,Gt,Tt,W.COLOR_BUFFER_BIT,W.NEAREST):Re?W.copyTexSubImage3D(Ot,Ut,Xt,Qe,Je+Ie,Jt,ie,Gt,Tt):W.copyTexSubImage2D(Ot,Ut,Xt,Qe,Jt,ie,Gt,Tt);Et.bindFramebuffer(W.READ_FRAMEBUFFER,null),Et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Re?U.isDataTexture||U.isData3DTexture?W.texSubImage3D(Ot,Ut,Xt,Qe,Je,Gt,Tt,Wt,Se,wn,Ve.data):et.isCompressedArrayTexture?W.compressedTexSubImage3D(Ot,Ut,Xt,Qe,Je,Gt,Tt,Wt,Se,Ve.data):W.texSubImage3D(Ot,Ut,Xt,Qe,Je,Gt,Tt,Wt,Se,wn,Ve):U.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Ut,Xt,Qe,Gt,Tt,Se,wn,Ve.data):U.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Ut,Xt,Qe,Ve.width,Ve.height,Se,Ve.data):W.texSubImage2D(W.TEXTURE_2D,Ut,Xt,Qe,Gt,Tt,Se,wn,Ve);Et.pixelStorei(W.UNPACK_ROW_LENGTH,Gn),Et.pixelStorei(W.UNPACK_IMAGE_HEIGHT,me),Et.pixelStorei(W.UNPACK_SKIP_PIXELS,ri),Et.pixelStorei(W.UNPACK_SKIP_ROWS,ki),Et.pixelStorei(W.UNPACK_SKIP_IMAGES,Ls),Ut===0&&et.generateMipmaps&&W.generateMipmap(Ot),Et.unbindTexture()},this.initRenderTarget=function(U){L.get(U).__webglFramebuffer===void 0&&T.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?T.setTextureCube(U,0):U.isData3DTexture?T.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?T.setTexture2DArray(U,0):T.setTexture2D(U,0),Et.unbindTexture()},this.resetState=function(){F=0,I=0,y=null,Et.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const ye=[{key:"garden",name:"睡莲与日本桥",fr:"Le Bassin aux nymphéas",year:"1899",day:.95,place:"吉维尼",pace:2.38,anchor:10,offset:1.14},{key:"harbor",name:"印象·日出",fr:"Impression, soleil levant",year:"1872",day:0,place:"勒阿弗尔",pace:2.72,anchor:11,offset:1.3},{key:"cathedral",name:"鲁昂大教堂",fr:"La Cathédrale de Rouen",year:"1892 – 1894",day:1.2,place:"鲁昂",pace:4,anchor:34,offset:3.6},{key:"hay",name:"干草堆",fr:"Les Meules",year:"1890 – 1891",day:2,place:"吉维尼",pace:2.82,anchor:10,offset:1.24},{key:"poppies",name:"虞美人花田",fr:"Coquelicots",year:"1873",day:1,place:"阿让特伊",pace:2.95,anchor:12,offset:1.33},{key:"station",name:"圣拉扎尔车站",fr:"La Gare Saint-Lazare",year:"1877",day:1.1,place:"巴黎",pace:3.4,anchor:10,offset:1.86},{key:"magpie",name:"喜鹊",fr:"La Pie",year:"1868 – 1869",day:.22,place:"埃特勒塔",pace:2.69,anchor:11,offset:1.12},{key:"cliffs",name:"埃特勒塔的峭壁",fr:"L’Aiguille et la Porte d’Aval",year:"约 1885 – 1886",day:1.77,place:"埃特勒塔",pace:3.6,anchor:36,offset:2.45}].map((i,t)=>({...i,angle:-t*Math.PI/4})),io=10.65,ss=5.97,Po=3.43,Z0=2.455,Ee=(i,t,e)=>Math.max(t,Math.min(e,i)),vr=i=>Math.atan2(Math.sin(i),Math.cos(i));function bc(i,t=9.82){const e=ye[i].angle,n=t-io;return{x:n*Math.sin(e),z:n*Math.cos(e),y:1.57,yaw:e,pitch:.064}}function No(i,t){const e=ye[t].angle,n=Math.cos(e),s=Math.sin(e),o=i.x*n-i.z*s,r=io+i.x*s+i.z*n,l=Math.hypot(r,Math.max(0,Math.abs(o)-ss/2));return{side:o,depth:r,gain:Ee(1-l/5.55,0,1)**1.5,enter:r<2.24&&Math.abs(o)<ss/2-.08&&Math.cos(e-i.yaw)>.48}}function $0(i,t){return[-t*Math.sin(i),-t*Math.cos(i),i]}const Xu=[1,5,9,13].map(i=>$0(i*Math.PI/8,6.42)),qu=[1,3,5,7,9,11,13,15].map(i=>$0(i*Math.PI/8,9.97));function bx(i,t){const e=Math.max(1,Math.hypot(i,t)/(io+.08));i/=e,t/=e;for(const{angle:n}of ye){const s=Math.cos(n),o=Math.sin(n),r=Math.max(0,-(i*o+t*s)-io+.41);i+=r*o,t+=r*s}for(const[n,s,o]of qu){const r=Math.sin(o),l=Math.cos(o),f=Ee(-(i*r+t*l)-9.97,0,1.082),a=n-r*f,d=s-l*f,h=Math.hypot(i-a,t-d);if(h<.74){const c=h<1e-6?f===0?Math.atan2(l,r):-o:Math.atan2(t-d,i-a);i=a+.74*Math.cos(c),t=d+.74*Math.sin(c)}}for(const[n,s,o]of Xu){const r=Math.cos(o),l=Math.sin(o);let f=(i-n)*r-(t-s)*l,a=(i-n)*l+(t-s)*r;Math.abs(f)<1.69&&Math.abs(a)<.67&&(1.69-Math.abs(f)<.67-Math.abs(a)?f=f>0?1.69:-1.69:a=a>0?.67:-.67,i=n+f*r+a*l,t=s-f*l+a*r)}return{x:i,z:t,y:1.57}}const Kl=(i,t)=>1-Math.exp(-i*t),zs=(i,t,e)=>i+(t-i)*e;class Ix{constructor(t,e,n,s){this.world=t,this.home={...e},this.base=n,this.pace=s,this.reset()}reset(){this.stack=[],this.pose={...this.home},this.mode="walk",this.fov=this.target=this.base,this.align()}align(){this.yaw=this.pose.yaw,this.pitch=this.pose.pitch,this.stop()}stop(){this.impulse=this.vx=this.vy=this.vz=0}enter(t){this.stack.push({mode:this.mode,pose:{...this.pose},fov:this.fov}),this.mode=t,this.align()}leave(){if(!this.stack.length)return;this.mode==="boat"&&this.world.voyage.land();const t=this.stack.pop();this.mode=t.mode,this.pose=t.pose,this.fov=this.target=t.fov,this.align()}fly(){this.mode==="detail"&&this.leave(),this.mode==="flight"?this.leave():this.enter("flight")}board(){if(this.world.voyage){for(;this.mode==="detail"||this.mode==="flight";)this.leave();if(this.mode==="boat"){this.leave();return}this.enter("boat"),this.pose=this.world.voyage.board(),this.align()}}inspect(t){if(!t)return!1;const e=this.pose,n=e.x-t.x,s=e.y-t.y,o=e.z-t.z,r=Math.hypot(n,s,o);return r<.09||r>140?!1:(this.mode!=="detail"&&this.enter("detail"),this.stop(),this.focus={...t},this.pitch=-Math.asin(Ee(s/r,-.998,.998)),this.yaw=Math.atan2(n,o),this.orbitYaw=this.yaw,this.orbitPitch=this.pitch,this.age=0,this.distance=r,this.radius=Ee(r*.53,.24,2.65),this.target=Math.min(40,this.fov),!0)}wheel(t,e=!1){e?this.target=Ee(this.target*Math.exp(t*.0018),14,91):this.mode==="detail"?this.radius=Ee(this.radius*Math.exp(.0016*t),.135,32):this.impulse=Ee(this.impulse-t*.0075,-8,8)}step(t,{forward:e,right:n,up:s,fast:o}){const r=this.pose,l=Kl(t,16);r.yaw+=vr(this.yaw-r.yaw)*l,r.pitch=zs(r.pitch,this.pitch,l);const f=this.mode==="flight",a=o?2:1,d=a*this.pace*(f?1.52:1)/Math.max(1,Math.hypot(e,n,s)),h=this.impulse*Kl(t,10);this.impulse-=h,this.fov=zs(this.fov,this.target,l);const c=Math.sin(r.yaw),u=Math.cos(r.yaw);if(this.mode==="detail"){this.yaw+=n*t*1.04,this.pitch=Ee(this.pitch-s*t,-1.47,1.47),this.radius=Ee(this.radius*Math.exp(-e*t*a),.135,32),this.age+=t,this.orbitYaw+=vr(this.yaw-this.orbitYaw)*l,this.orbitPitch=zs(this.orbitPitch,this.pitch,l);const E=Kl(t,6.7*Math.min(1,this.age*6.7));this.distance=zs(this.distance,this.radius,E);const B=Math.cos(this.orbitPitch)*this.distance,C=this.focus,M=C.x+B*Math.sin(this.orbitYaw),w=C.y-Math.sin(this.orbitPitch)*this.distance,Q=C.z+B*Math.cos(this.orbitYaw),S=M-r.x,D=w-r.y,R=Q-r.z,F=Math.max(1,Math.ceil(Math.hypot(S,D,R)/.078));for(let _=0;_<F;_++){const N={x:r.x+S/F,y:r.y+D/F,z:r.z+R/F};Object.assign(r,this.world.flight?.(N.x,N.y,N.z,r)??N)}const I=Math.atan2(r.x-C.x,r.z-C.z),y=Math.atan2(C.y-r.y,Math.hypot(C.x-r.x,C.z-r.z)),b=Math.min(1,this.age*3);r.yaw+=vr(I-r.yaw)*b,r.pitch=zs(r.pitch,y,b),Math.hypot(r.x-M,r.y-w,r.z-Q)>.02&&(this.pitch=this.orbitPitch=y,this.yaw=this.orbitYaw=I,this.distance=Math.hypot(r.x-C.x,r.y-C.y,r.z-C.z));return}const A=f?Math.sin(r.pitch):0,m=f?Math.cos(r.pitch):1;this.vx=zs(this.vx,(n*u-e*m*c)*d,l),this.vz=zs(this.vz,(-n*c-e*m*u)*d,l),this.vy=zs(this.vy,(s+e*A)*d,l);const p=this.vx*t-c*h*m,g=this.vz*t-u*h*m,x=this.vy*t+h*A;if(this.mode==="boat"){Object.assign(r,this.world.voyage.sail(r,p,g,t));return}if(f){const E=Math.max(1,Math.ceil(Math.hypot(p,g,x)/.08));for(let B=0;B<E;B++){const C=r.x+p/E,M=r.y+x/E,w=r.z+g/E;Object.assign(r,this.world.flight?.(C,M,w,r)??{x:C,y:M,z:w})}return}if(Math.abs(p)+Math.abs(g)<1e-6)return;const v=Math.max(1,Math.ceil(Math.hypot(p,g)/.05));for(let E=0;E<v;E++)Object.assign(r,this.world.constrain(r.x+p/v,r.z+g/v,r.x,r.z))}}class _s extends Zt{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=e.color!==void 0?new Yt(e.color):new Yt(8355711),o=e.textureWidth||512,r=e.textureHeight||512,l=e.clipBias||0,f=e.shader||_s.ReflectorShader,a=e.multisample!==void 0?e.multisample:4,d=new Js,h=new K,c=new K,u=new K,A=new le,m=new K(0,0,-1),p=new Oe,g=new K,x=new K,v=new Oe,E=new le,B=new pn(o,r,{samples:a,type:ns}),C=new he({name:f.name!==void 0?f.name:"unspecified",uniforms:k0.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});C.uniforms.tDiffuse.value=B.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=E,this.material=C,this.onBeforeRender=function(M,w,Q){const S=this._getReflectionCamera(Q);if(c.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(Q.matrixWorld),A.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(A),g.subVectors(c,u),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(c),A.extractRotation(Q.matrixWorld),m.set(0,0,-1),m.applyMatrix4(A),m.add(u),x.subVectors(c,m),x.reflect(h).negate(),x.add(c),S.position.copy(g),S.up.set(0,1,0),S.up.applyMatrix4(A),S.up.reflect(h),S.lookAt(x),S.far=Q.far,S.updateMatrixWorld(),S.projectionMatrix.copy(Q.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(S.projectionMatrix),E.multiply(S.matrixWorldInverse),E.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,c),d.applyMatrix4(S.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const R=S.projectionMatrix;S.isOrthographicCamera?(v.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],v.z=-Q.far,v.w=1):(v.x=(Math.sign(p.x)+R.elements[8])/R.elements[0],v.y=(Math.sign(p.y)+R.elements[9])/R.elements[5],v.z=-1,v.w=(1+R.elements[10])/R.elements[14]),p.multiplyScalar(2/p.dot(v)),R.elements[2]=p.x,R.elements[6]=p.y,S.isOrthographicCamera?(R.elements[10]=p.z-l,R.elements[14]=p.w-1):(R.elements[10]=p.z+1-l,R.elements[14]=p.w),n.visible=!1;const F=M.getRenderTarget(),I=M.xr.enabled,y=M.shadowMap.autoUpdate;M.xr.enabled=!1,M.shadowMap.autoUpdate=!1,M.setRenderTarget(B),M.state.buffers.depth.setMask(!0),M.autoClear===!1&&M.clear(),M.render(w,S),M.xr.enabled=I,M.shadowMap.autoUpdate=y,M.setRenderTarget(F);const b=Q.viewport;b!==void 0&&M.state.viewport(b),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return B},this.dispose=function(){B.dispose(),n.material.dispose()},this._getReflectionCamera=function(M){let w=this._reflectionCameras.get(M);return w===void 0&&(w=M.clone(),this._reflectionCameras.set(M,w)),w}}}_s.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Xr=new K;function ci(i,t,e,n,s,o){const r=2*Math.PI*s/4,l=Math.max(o-2*s,0),f=Math.PI/4;Xr.copy(t),Xr[n]=0,Xr.normalize();const a=.5*r/(r+l),d=1-Xr.angleTo(i)/f;return Math.sign(Xr[e])===1?d*a:l/(r+l)+a+a*(1-d)}class ju extends ti{constructor(t=1,e=1,n=1,s=2,o=.1){const r=s*2+1;if(o=Math.min(t/2,e/2,n/2,o),super(1,1,1,r,r,r),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:o},r===1)return;const l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;const f=new K,a=new K,d=new K(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,A=h.length/6,m=new K,p=.5/r;for(let g=0,x=0;g<h.length;g+=3,x+=2)switch(f.fromArray(h,g),a.copy(f),a.x-=Math.sign(a.x)*p,a.y-=Math.sign(a.y)*p,a.z-=Math.sign(a.z)*p,a.normalize(),h[g+0]=d.x*Math.sign(f.x)+a.x*o,h[g+1]=d.y*Math.sign(f.y)+a.y*o,h[g+2]=d.z*Math.sign(f.z)+a.z*o,c[g+0]=a.x,c[g+1]=a.y,c[g+2]=a.z,Math.floor(g/A)){case 0:m.set(1,0,0),u[x+0]=ci(m,a,"z","y",o,n),u[x+1]=1-ci(m,a,"y","z",o,e);break;case 1:m.set(-1,0,0),u[x+0]=1-ci(m,a,"z","y",o,n),u[x+1]=1-ci(m,a,"y","z",o,e);break;case 2:m.set(0,1,0),u[x+0]=1-ci(m,a,"x","z",o,t),u[x+1]=ci(m,a,"z","x",o,n);break;case 3:m.set(0,-1,0),u[x+0]=1-ci(m,a,"x","z",o,t),u[x+1]=1-ci(m,a,"z","x",o,n);break;case 4:m.set(0,0,1),u[x+0]=1-ci(m,a,"x","y",o,t),u[x+1]=1-ci(m,a,"y","x",o,e);break;case 5:m.set(0,0,-1),u[x+0]=ci(m,a,"x","y",o,t),u[x+1]=1-ci(m,a,"y","x",o,e);break}}static fromJSON(t){return new ju(t.width,t.height,t.depth,t.segments,t.radius)}}function Yo(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function _x(){const t=new Uint8Array(2359296),e=Yo(678);t.fill(128);for(let s=0;s<30800;s++){const o=e()*768,r=e()*768,l=o*2*Math.PI/768,f=r*2*Math.PI/768,a=.55*Math.sin(l*5+Math.sin(8*f))+.51*Math.cos(f*9+l*2)+(e()-.5)*1.6,d=Math.cos(a),h=Math.sin(a),c=4+e()*9,u=1.35+e()*3,A=30+195*e(),m=2*e(),p=3*e();for(let g=-14;g<=14;g++)for(let x=-14;x<=14;x++){const v=(d*g+h*x)/c,E=(-h*g+d*x)/u+.16*v*v;if(E*E+.599*v*v>1)continue;const B=Math.sin(E*13+p+.33*v)+.6*Math.sin(E*29+m),C=1-E*E-v*v*(1+B*.25);if(C<0||C<.24*e())continue;const M=((Math.floor(o)+g+768)%768+(Math.floor(r)+x+768)%768*768)*4;t[M]=128-g*8,t[M+1]=128-x*8,t[M+2]=A+B*9,t[M+3]=Ee(122+33*E+B*19+(C<.18?E>0?55:-65:0),0,255)}}const n=new Ts(t,768,768);return n.wrapS=n.wrapT=Uo,n.magFilter=Ye,n.minFilter=Ji,n.generateMipmaps=!0,n.needsUpdate=!0,n}const Fx=`
varying vec2 vUv;
uniform vec2 size;
uniform sampler2D sceneMap,plate,depthMap;
uniform mat4 unproject,viewProjection;
uniform vec3 eye;
uniform float time,day,strength,pixelAngle;
uniform int motif;
vec3 paint(vec2 p){
 return sqrt(max(texture2D(sceneMap,clamp(p,.0001,.9999)).rgb,vec3(.0)));
}
vec3 world(vec2 uv,float depth){
 vec4 p=unproject*vec4(2.*vec3(uv,depth)-1.,1.);
 return p.xyz/p.w;
}
vec2 project(vec3 p){
 vec4 v=viewProjection*vec4(p,1.);
 return v.xy/v.w*.5+.5;
}
void main(){
 vec2 uv=vUv;
 float z=texture2D(depthMap,uv).x;
 vec3 point=world(uv,z),ray=normalize(point-eye);
 bool sky=z>.999995;
 if(sky)point=ray*90.;
 float depth=sky?90.:length(point-eye);
 float footprint=max(.000035,depth*pixelAngle);
 vec3 dx=dFdx(point),dy=dFdy(point);
 vec3 n=cross(dx,dy);
 n/=max(1.e-12,length(n));
 // Choose two material planes. We never rotate the grain towards the viewer.
 float top=sky?0.:smoothstep(.53,.84,abs(n.y));
 bool water=(motif==0||motif==1||motif==7)&&abs(point.y)<(motif==7?.151:.07)&&top>.65;
 float vert=sky?.39:water?.415:motif==2?1.78:motif==5?1.42:(motif==3||motif==4)?.85:motif==6?.71:1.18;
 vec3 coord=point;
 if(water){coord.z+=time*.056;coord.x+=.045*sin(point.z*1.6-time);}
 vec2 onWall=vec2(coord.z*.654+coord.x,coord.y+.136*coord.x-.255*coord.z);
 vec2 onGround=vec2(coord.x+.27*coord.z,coord.z-.22*coord.x);
 float oct=log2(max(.045,footprint*712.));
 float span=exp2(floor(oct)),blend=smoothstep(0.,1.,fract(oct));
 // Blend samples, never interpolated UV coordinates. Even a small change
 // in the depth derivative on a curved surface must not drag the brush.
 vec2 base=(top>.999?onGround:onWall)*vec2(1.,1./vert);
 if(sky)base=vec2(atan(ray.x,-ray.z),asin(clamp(ray.y,-1.,1.))/.53)*90.;
 vec4 small=textureLod(plate,base/span,.24);
 vec4 large=textureLod(plate,base/(span*2.),.24);
 if(top>.001&&top<=.999){
  vec2 groundUV=onGround*vec2(1.,1./vert)/span;
  small=mix(small,textureLod(plate,groundUV,.24),top);
  large=mix(large,textureLod(plate,groundUV*.5,.24),top);
 }
 vec4 s=mix(small,large,blend);
 vec2 secondary=sky?base:vec2(coord.z*.81+coord.x,coord.y-.65*coord.z+coord.x*.19);
 vec2 u=(secondary.yx+coord.z*.13)*2.1/span,v=(secondary*.35+coord.xy*.04)/span;
 vec4 d=mix(textureLod(plate,u+.12,.85),textureLod(plate,u*.5+.12,.85),blend);
 vec4 l=mix(textureLod(plate,v-.23,.0),textureLod(plate,v*.5-.23,.0),blend);
 vec2 dip=((small.rg-.5)*(1.-blend)+2.*(large.rg-.5)*blend)*span*.039;
 vec3 along=mix(vec3(.81,.04,.39),vec3(1.,0.,.18),top);
 vec3 across=mix(vec3(0.,1.,0.),vec3(-.23,0.,.96),top);
 vec3 shifted=point+along*dip.x+across*dip.y*vert;
 vec2 uv2=project(shifted+(sky?eye:vec3(0.)));
 vec2 offset=clamp(uv2-uv,vec2(-8.)/size,vec2(8.)/size);
 float z2=texture2D(depthMap,uv+offset).x;
 float edge=1.-smoothstep(footprint*3.,footprint*9.,distance(world(uv+offset,z2),world(uv,z)));
 vec3 raw=paint(uv);
 vec3 load=paint(uv+offset);
 float hard=smoothstep(.05,.35,length(raw-load));
 vec3 col=mix(raw,load,(.29+.28*edge)*(1.-hard*.55));
 col=mix(col,paint(uv+offset*.42),.16);
 float lum=dot(col,vec3(.26,.59,.15));
 vec3 shadow=mix(vec3(.146,.157,.35),vec3(.11,.266,.36),s.b);
 col=mix(col,shadow,.245*(1.-smoothstep(.01,.41,lum)));
 col=lum+(col-lum)*1.085;
 float mist=1.-smoothstep(.0,1.,day);
 float dusk=smoothstep(2.,3.,day);
 float gold=exp(-pow(abs(day-2.)*2.,2.));
 col+=vec3(.01,.013,.04)*mist+vec3(.044,.006,-.021)*gold+vec3(.002,-.005,.034)*dusk;
 // Relief ridges catch a warmer raking light late in the day.
 float relief=(s.a-.48)*.252+(d.a-.48)*.08;
 float diffuse=.82+.3*abs(dot(n,normalize(vec3(day-1.25,.54,.3))));
 float value=(s.b-.5)*.174+(l.b-.5)*.069+(d.b-.5)*.035;
 vec3 chroma=(s.b-.5)*vec3(.067,-.029,-.095)+(d.b-.5)*vec3(-.052,.012,.077);
 col+=(value+relief*diffuse+chroma+.006*sin(time*.87+l.b*9.+s.b*6.))*(1.-.36*lum);
 col*=1.023-.074*dot(uv-.5,uv-.5);
 col=clamp(col,.025,1.);
 gl_FragColor=vec4(mix(raw*raw,col*col,strength),1.);
 #include <colorspace_fragment>
}`;function Tx(i){function t(){const m=new pn(32,32);return m.depthTexture=new Is(32,32,ii),m.depthTexture.minFilter=m.depthTexture.magFilter=dn,m}const e=t(),n=t(),s=new si,o=new Nr(-1,1,1,-1,0,2),r={sceneMap:{value:null},depthMap:{value:null},plate:{value:_x()},time:{value:0},unproject:{value:new le},viewProjection:{value:new le},eye:{value:new K},day:{value:0},size:{value:new Ht},strength:{value:1},pixelAngle:{value:0},motif:{value:0}},l="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",f=new oi(2,2),a=new he({uniforms:r,depthTest:!1,depthWrite:!1,vertexShader:l,fragmentShader:Fx});s.add(new Zt(f,a));function d(m,p,g,x,v,E=1){const B=g?g.width:i.domElement.width,C=g?g.height:i.domElement.height,M=g?n:e;M.setSize(B,C),p.updateMatrixWorld(!0),r.sceneMap.value=M.texture,r.depthMap.value=M.depthTexture,r.size.value.set(B,C),r.day.value=v,r.time.value=x,r.strength.value=E,r.eye.value.copy(p.position),r.unproject.value.multiplyMatrices(p.matrixWorld,p.projectionMatrixInverse),r.viewProjection.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),r.pixelAngle.value=2/(p.projectionMatrix.elements[5]*C),r.motif.value=m.index??0,m.update(x,v,p),i.setRenderTarget(M),i.render(m.scene,p),i.setRenderTarget(g),i.render(s,o),i.setRenderTarget(null)}const h=new si,c=new pn(1,1,{depthBuffer:!1}),u={value:new Ht},A=new Uint8Array(4);return h.add(new Zt(f,new he({vertexShader:l,uniforms:{depthMap:{value:e.depthTexture},at:u},fragmentShader:`uniform vec2 at;uniform sampler2D depthMap;
   void main(){float d=floor(texture2D(depthMap,at).x*16777215.+.25);
   gl_FragColor=vec4(floor(d/65536.),mod(floor(d/256.),256.),mod(d,256.),255.)/255.;}`}))),d.pick=(m,p,g)=>{u.value.set(m,p),i.setRenderTarget(c),i.render(h,o),i.readRenderTargetPixels(c,0,0,1,1,A),i.setRenderTarget(null);const x=(A[0]*65536+A[1]*256+A[2])/16777215;return x>.999995?null:new K(m*2-1,p*2-1,x*2-1).unproject(g)},d}const{sin:di,cos:bi,PI:Ic}=Math,Wl=2*Ic,_c={value:0},Yi=12225873,Mo=15190669,Bi=16183783,qr=6509639;function Mr(){const i=[],t=[],e=[],n=[],s=new K,o=new K,r=new le,l=new ee,f=new on;function a(c,u,A=0,m=0,p=0,g=0,x=0,v=0){const E=i.length/3,B=c.attributes.position,C=c.attributes.normal;f.position.set(A,m,p),f.rotation.set(g,x,v,"YXZ"),f.updateMatrix(),r.copy(f.matrix),l.getNormalMatrix(r);const M=new Yt(u).convertLinearToSRGB();for(let w=0;w<B.count;w++)s.fromBufferAttribute(B,w).applyMatrix4(r),o.fromBufferAttribute(C,w).applyMatrix3(l),e.push(M.r,M.g,M.b),i.push(s.x,s.y,s.z),t.push(o.x,o.y,o.z);if(c.index)for(const w of c.index.array)n.push(w+E);else for(let w=0;w<B.count;w++)n.push(w+E)}function d(c,u,A,m,p=A,g=7){const x=new K(...c),v=new K(...u),E=v.clone().sub(x),B=E.length(),C=new ei(p,A,B,g);C.applyQuaternion(new uo().setFromUnitVectors(new K(0,1,0),E.normalize()));const M=x.lerp(v,.5);a(C,m,M.x,M.y,M.z)}function h(c,u){const A=new ne;for(const[p,g]of[["position",i],["normal",t],["color",e]])A.setAttribute(p,new Pt(g,3));A.setIndex(n);const m=new Zt(A,c);return m.name=u,m}return{put:a,rod:d,mesh:h}}function Zu(i){return new he({side:be,vertexColors:!0,uniforms:{dusk:_c},vertexShader:`varying vec3 v,n,ink;void main(){
   n=mat3(modelMatrix)*normal;ink=color;v=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(v,1.);
  }`,fragmentShader:`uniform float dusk;varying vec3 v,n,ink;
  float hash(vec2 q){vec3 a=fract(q.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  void main(){
   vec3 N=normalize(n);
   vec3 sun=normalize(vec3(-.71,1.,-.32));
   vec3 eye=normalize(cameraPosition-v);
   float edge=1.-abs(dot(eye,N));
   float shine=pow(max(dot(reflect(-sun,N),eye),0.),22.);
   vec3 c=ink;
   ${i}
   vec3 blue=c*vec3(.351,.376,.51);
   float rim=smoothstep(4.61,5.19,v.y)*(1.-smoothstep(5.28,5.36,v.y));
   float goldMetal=smoothstep(.18,.33,ink.r-ink.b);
   blue+=vec3(1.,.674,.285)*(.17*max(0.,N.y)+rim*.64+.29*goldMetal*(.5+shine));
   blue+=vec3(.104,.064,.05)*smoothstep(1.,4.88,v.y);
   c=mix(c,blue,dusk);
   gl_FragColor=vec4(c*c,1.);
   #include <colorspace_fragment>
  }`})}const Fc=()=>Zu(`
 float gold=smoothstep(.13,.23,ink.r-ink.b);
 float angle=atan(v.z,v.x);
 float bright=max(.0,dot(N,sun));
 float up=N.y*.5+.5;
 float soft=.5+.5*cos(angle*8.);
 float seam=1.-smoothstep(.09,.77,v.y);
 float lum=.62+.21*up+.225*bright+.065*soft-.23*seam;
 float reflected=.16*abs(dot(eye,N))+.22*shine;
 float lamp=smoothstep(1.,1.23,ink.r*1.23)*.19*smoothstep(4.5,5.45,v.y);
 c*=lum+reflected*gold+lamp;
 c+=vec3(.99,.81,.53)*gold*(.08+.18*pow(edge,3.)+.32*shine);
 c+=vec3(.024,.023,.04)*(1.-bright);
 c+=.014*(hash(floor(v.xz*1450.+v.y*281.))-.5);
`),su=i=>5.43+1.38*(1-i*i/(9.29*9.29));function Ux(i){const t=Mr(),e=(n,s,o,r)=>t.put(new va(n,o,9,192),r,0,s,0,Ic*.5);for(const[n,s,o]of[[.68,.045,Yi],[.82,.02,Mo],[2.55,.032,qr],[4.29,.037,qr],[6.05,.037,qr],[7.72,.038,qr],[9.18,.07,Yi]])e(n,su(n)-.025,s,o);for(let n=0;n<40;n++){const s=Wl*n/40,o=n%5===0,r=[];for(let l=0;l<=10;l++){const f=.68+.858*l;r.push(new K(f*bi(s),su(f)-.032,f*di(s)))}t.put(new Ku(new P0(r),18,o?.061:.021,7,!1),o?Yi:7827035)}for(const[n,s,o,r]of[[9.19,5.412,.071,Mo],[9.28,5.34,.126,Bi],[9.43,5.26,.032,Yi],[9.56,5.29,.083,Bi],[9.72,5.27,.078,Bi],[9.89,5.34,.022,Mo],[10.52,5.22,.128,Bi],[10.49,5.12,.023,Yi],[10.57,5.06,.065,14801612],[10.72,4.998,.095,Bi],[10.72,4.879,.023,Mo]])e(n,s,o,r);for(const[n,s,o]of qu){const l=-di(o)*11.052,f=-bi(o)*11.052;for(const[a,d,h,c]of[[.11,.22,.479,Bi],[.253,.066,.467,Yi],[.34,.104,.434,Bi],[.426,.075,.389,Bi],[4.48,.084,.382,Yi],[4.59,.12,.437,Bi],[4.76,.2,.46,Bi],[4.9,.072,.528,Mo]])t.put(new ei(h,h,d,36),c,l,a,f);t.put(new ei(.322,.351,4.05,32),12761001,l,2.454,f);for(let a=0;a<22;a++){const d=a*Wl/22;t.rod([l+.339*bi(d),.45,f+.339*di(d)],[l+.311*bi(d),4.45,f+.311*di(d)],.033,Bi,.029,8)}for(let a=0;a<12;a++){const d=a*Wl/12;t.put(new Ln(1,8,5).scale(.053,.094,.053),15326922,l+.443*bi(d),4.747,f+.443*di(d))}}for(let n=0;n<8;n++){const s=n*Ic/4;for(const o of[-.135,.135]){const r=s+o,l=10.09*di(r),f=10.09*bi(r);t.put(new ei(.089,.113,.12,16),qr,l,5.293,f),t.put(new ei(.079,.079,.014,16),16774596,l,5.22,f)}}i.add(t.mesh(Fc(),"Galerie · marbre et laiton"))}function Lx(i){const t=Mr(),e=Mr(),n=(s,o,r,l)=>new ju(s,o,r,2,l);for(const[s,o,r]of Xu){const l=(f,a,d,h,c,u)=>f.put(a,d,s+h*bi(r)+u*di(r),c,o-h*di(r)+u*bi(r),0,r);for(let f=-3;f<=3;f++)l(t,n(2.78,.094,.094,.014),f%2?11233087:12024137,0,.47,.104*f);l(e,n(2.54,.072,.508,.02),5584677,0,.385,0);for(const f of[-1,1]){const a=.96*f;l(e,n(.154,.305,.576,.042),7622968,a,.198,0),l(e,n(.193,.041,.616,.017),Yi,a,.05,0),l(e,n(.157,.018,.581,.002),Mo,a,.281,0)}}i.add(e.mesh(Fc(),"Banquettes · piétement")),i.add(t.mesh(Zu(`
  float a=floor(atan(-v.x,-v.z)*4./3.141593)*.785398+.392699;
  vec2 uv=vec2(dot(v.xz,vec2(cos(a),-sin(a))),dot(v.xz,vec2(sin(a),cos(a))));
  float weave=sin(uv.y*975.+sin(uv.x*12.)*.69+sin(uv.y*51.+uv.x)*2.);
  c*=.52+.34*N.y+.063*weave+.055*hash(floor(uv*vec2(18.,420.)));
  c+=.078*shine+.092*pow(edge,4.);
 `),"Banquettes · chêne"))}function Px(i){const t=Mr(),e=Mr(),n=Mr(),s=Yo(412);for(const[o,[r,l,f]]of qu.entries()){const a=o%2===0||o===7,d=[[.306,.025],[.312,.064],[.268,.077],[.34,.24],[.411,.55],[.407,.676],[.429,.693],[.43,.729],[.398,.747],[.374,.717],[.354,.62]];t.put(new $c(d.map(m=>new Ht(...m)),48),14998212,r,0,l);for(const[m,p,g,x]of[[.422,.718,.018,Yi],[.311,.047,.019,Yi],[.408,.638,.009,Mo]])t.put(new va(m,g,6,38),x,r,p,l,Ic*.5);t.put(new ei(.361,.3,.06,36),6115388,r,.646,l);const h=(m,p,g,x,v,E,B)=>{const C=new ne,M=[0,0,0,.34,.026,.142,.49,.094,0,.34,.026,-.142,1,.18,0];C.setAttribute("position",new Pt(M,3)),C.setIndex([0,1,2,2,3,0,1,4,2,2,4,3]),C.computeVertexNormals(),n.put(C.scale(E,E,E),B,m,p,g,0,x,v)},c=a?[2704939,5335858,8030286,8426837,5664063]:[3427897,5466677,7833155,10197586,5402703],u=[r,.66,l],A=[r+.08*di(f+1),a?1.49:1.22,l-.035];e.rod(u,A,.048,7819828,.033);for(let m=0;m<12;m++){const p=m*2.4+f,g=.15+s()*.42,x=(a?1.83:1.46)+s()*(a?1.12:.67),v=[A[0]+.34*g*bi(p),A[1]+.27+s()*.15,A[2]+.34*g*di(p)],E=[r+g*bi(p),x,l+g*di(p)];e.rod(A,v,.018,6637102,.012,5),e.rod(v,E,.012,6637876,.008,5);for(let B=0;B<5;B++){const C=p+B*2.4,M=B*.17+.29,w=E.map((S,D)=>S*M+v[D]*(1-M)),Q=[w[0]+.24*bi(C),w[1]+.12+.15*s(),w[2]+.24*di(C)];e.rod(w,Q,.006,6902069,.0025,4);for(let S=0;S<15;S++){const D=s(),R=Q.map((F,I)=>F*D+w[I]*(1-D));h(...R,C+s()*6.2,s()*1.72-.85,.102+s()*.148,c[Math.floor(s()*5)])}}}}i.add(t.mesh(Fc(),"Jardinières")),i.add(e.mesh(Fc(),"Oliviers · bois")),i.add(n.mesh(Zu(`
  float l=abs(dot(N,sun));
  float a=cos(atan(v.z,v.x)*8.)*.5+.5;
  c*=.65+.45*l+.19*a+.09*(v.y-1.85);
  c+=vec3(.092,.083,.024)*(1.-l)+.054*shine;
 `),"Oliviers · feuilles"))}const tA=`
varying vec3 p;
varying vec2 st;
void main(){
 st=uv;
 p=(modelMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,eA=`
varying vec3 p;
varying vec2 st;
float hash(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
float N(vec2 p){
 vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
uniform sampler2D occlusion;
uniform mat4 toSun;
uniform float dusk;
float shade(vec3 pos){
 vec3 s=(toSun*vec4(pos,1.)).xyz*.5+.5;
 float v=0.;
 if(max(abs(s.x-.5),abs(s.y-.5))>.495)return 0.;
 for(int i=0;i<16;i++){
  float a=float(i)*2.39996;
  vec2 delta=vec2(cos(a),sin(a))*sqrt(float(i))*.00082;
  v+=step(textureLod(occlusion,s.xy+delta,0.).r+.0014,s.z);
 }
 return v*.0625;
}
float gauss(float d){return exp(-d*d);}
float light(vec3 v){
 // Project the curving ribs of the skylight onto floor and wall.
 vec2 q=v.xz+vec2(.69,.79)*(6.11-v.y);
 float r=length(q);
 float band=min(abs(r-2.55),min(abs(r-4.29),min(abs(r-6.05),abs(r-7.72))));
 float bars=abs(sin(atan(q.y,q.x)*20.))*r*.05;
 float thick=abs(sin(atan(q.y,q.x)*4.))*r*.25;
 float rim=smoothstep(8.68,9.4,r);
 float transom=.27*gauss(band*6.4)+.32*gauss(bars*8.45)+.29*gauss(thick*5.5);
 return max(.0,(1.-rim)*(1.-.17*transom)*smoothstep(.44,1.03,r))*(1.-.86*shade(v));
}
void emitColor(vec3 c){
 gl_FragColor=vec4(c*c,1.);
 #include <colorspace_fragment>
}`,Nx=`
void main(){
 vec2 v=p.xz;
 float a=atan(-v.x,-v.y);
 float k=mod(a+.3926991,.7853982)-.3926991;
 float x=length(v)*sin(k),y=p.y;
 vec2 rect=abs(vec2(x+.028,y-2.405))-vec2(3.097,1.827);
 float dist=length(max(rect,0.));
 float wash=gauss((abs(x)-1.39)*.8)*gauss((y-4.21)*1.05);
 float corner=smoothstep(3.26,4.18,abs(x));
 float head=gauss((y-4.84)*5.);
 float lamp=gauss((abs(x)-1.46)*2.25)*gauss((y-4.53)*1.48);
 float plaster=N(vec2(a*16.,y*1.85))+.45*N(vec2(a*149.,y*19.));
 float ao=.13*exp(-max(.0,5.01-y)*5.)+.088*corner+.154*exp(-y*5.1);
 ao+=.184*exp(-dist*7.2)+.235*exp(-dist*29.)+.083*gauss((y-.226)*65.);
 float paint=.778+.016*cos(a*3.0)+.027*sin(a*2.)+.02*(plaster-.74)-ao;
 vec3 c=vec3(paint)+vec3(.039,.026,.014);
 c+=vec3(1.,.88,.71)*(.12*wash+.194*lamp+.134*head+.035*gauss((y-.265)*15.));
 c+=light(p)*vec3(.214,.175,.118)-vec3(.074,.069,.052)*shade(p);
 c+=.016*(N(p.xz*96.+y*72.)-.5);
 c-=corner*gauss((y-1.5)*.88)*.091;
 if(y<.214)c*=.847+.09*smoothstep(.01,.065,y);
 if(abs(y-.19)<.012)c=vec3(.72,.591,.35);
 if(y<.036)c*=.77;
 float sconce=gauss((abs(x)-1.49)/(.44+max(0.,5.08-y)*.36))*gauss((y-4.12)*.59);
 vec3 twilight=c*vec3(.36,.389,.554)+vec3(.031,.026,.018);
 twilight+=vec3(1.,.673,.329)*(.53*sconce+.31*head+.12*gauss((y-.27)*12.));
 twilight+=vec3(.10,.082,.044)*exp(-dist*1.3);
 emitColor(mix(c,twilight,dusk));
}`,Ox=`
void main(){
 float r=length(p.xz);
 float a=atan(p.x,p.z);
 vec2 q=p.xz;
 float pane=hash(vec2(floor(a*6.366198),floor((r-.8)/1.75)));
 float clouds=N(q*.58)+.42*N(q*1.63)+.18*N(q*4.);
 vec3 col=mix(vec3(.498,.702,.891),vec3(1.02,1.,.945),smoothstep(.31,1.14,clouds));
 col=mix(col,vec3(1.,.979,.918),.11+.13*smoothstep(5.,9.23,r));
 col+=.058*(pane-.5)+.06*cos(a+.83)+.024;
 col-=.13*exp(-abs(r-9.24)*5.2);
 if(r<.72)col=vec3(1.,.94,.794);
 if(r>9.24){
  float shade=.797-.24*gauss((r-9.62)*3.37)-.26*gauss((r-10.69)*3.);
  col=vec3(shade+.048,shade+.016,shade-.034)+.11*gauss((r-9.92)*4.2);
  col+=.083*pow(.5+.5*cos(a*8.),8.);
 }
 vec3 twilight=mix(vec3(.058,.118,.259),vec3(.595,.385,.483),smoothstep(.21,1.,r/9.3))+.096*(clouds-.75);
 twilight+=.54*step(.9982,hash(floor(q*30.)));
 if(r>9.23)twilight=col*vec3(.61,.49,.48)+vec3(.38,.206,.083)*gauss((r-9.9)*3.);
 emitColor(mix(col,twilight,dusk));
}`,kx=`
uniform sampler2D tDiffuse;
varying vec4 reflection;
float contact(vec2 pt,vec2 pos,float a){
 vec2 s=mat2(cos(a),sin(a),-sin(a),cos(a))*(pt-pos);
 float d=length(max(abs(s)-vec2(1.39,.349),0.));
 float f=length(max(abs(vec2(abs(s.x)-.96,s.y))-vec2(.092,.29),0.));
 return .30*exp(-3.9*d)+.35*exp(-17.*f);
}
float edge(float d,float t,float aa){return 1.-smoothstep(t-aa,t+aa,abs(d));}
void main(){
 vec2 v=p.xz;
 float a=atan(v.y,v.x);
 float r=length(v);
 float aa=max(.0001,fwidth(r)*.56);
 vec2 tile=mat2(.92388,-.382683,.382683,.92388)*v/1.84+.5;
 vec2 seam=abs(fract(tile+.5)-.5);
 vec2 fuzz=max(fwidth(tile),vec2(.0004));
 float grid=1.-min(1.,min(seam.x/fuzz.x,seam.y/fuzz.y));
 float base=N(v*1.1)+.5*N(v*3.7)+.28*N(v*14.);
 vec2 vein=v*vec2(.77,1.58)+base*.76;
 float tex=N(vein*3.)+.42*N(vein*12.)+.16*N(v*92.);
 float crevice=exp(-abs(tex-.62)*42.);
 float n=hash(floor(tile));
 float val=.657+.02*n+.041*(tex-.73)+.045*(base-.8)-.032*crevice-.087*grid;
 vec3 c=vec3(val+.045,val+.024,val-.006);
 float border=max(edge(r-8.14,.133,aa),edge(r-3.64,.088,aa));
 c=mix(c,vec3(.391,.413,.392)+.14*(tex-.6),border);
 float gilt=max(max(edge(abs(r-8.14)-.174,.018,aa),edge(abs(r-3.64)-.122,.016,aa)),edge(r-8.52,.012,aa));
 c=mix(c,vec3(.879,.722,.424),gilt);
 float ray=light(p);
 c+=ray*vec3(.337,.293,.219)-vec3(.075,.067,.034)*shade(p);
 c-=.227*exp(-max(0.,10.74-r)*3.3);
 float potDist=length(vec2(r-9.97,(mod(a+.00001,.7853982)-.3926991)*r));
 c-=.31*exp(-max(0.,potDist-.26)*6.)+.098*exp(-potDist*1.22);
 ${Xu.map(([i,t,e])=>"c-=contact(v,vec2("+i+","+t+"),"+e+");").join(`
`)}
 vec2 uv=reflection.xy/reflection.w;
 float frost=.00145+.0022*smoothstep(0.,9.,r);
 uv+=(vec2(base,tex)-.8)*.0052;
 vec3 m=vec3(0.);
 for(int i=0;i<14;i++){
  float a=float(i)*2.39996;
  vec2 u=uv+vec2(cos(a)*.57,sin(a))*sqrt(float(i))*frost;
  m+=texture2D(tDiffuse,u).rgb/14.;
 }
 float g=1.-normalize(cameraPosition-p).y;
 c=mix(c,c*vec3(.412,.417,.506)+vec3(.18,.099,.03)*gauss((r-9.64)*1.21),dusk);
 c=mix(c,sqrt(m),.108+.52*g*g+dusk*.126);
 c+=.017*(hash(gl_FragCoord.xy)-.5);
 emitColor(c);
}`;function Id(i){return new he({vertexShader:tA,fragmentShader:eA+i,side:be,uniforms:{dusk:_c}})}function Gx(){const i=[],t=[];for(let n=0;n<=720;n++){const s=n*Math.PI/360;let o=11.448;for(const r of ye)o=Math.min(o,(io+.14)/Math.max(.01,Math.cos(r.angle-s)));for(const r of[-.05,5.47])i.push(-o*Math.sin(s),r,-o*Math.cos(s));if(n){const r=n*2;t.push(r-2,r-1,r,r,r-1,r+1)}}const e=new ne;return e.setAttribute("position",new Pt(i,3)),e.setIndex(t),e}function Hx(){const i=[],t=[],e=[],n=[[-.006,0,3744539],[.009,.017,14726756],[.018,.019,16769442],[.022,.009,8409129],[.029,.01,11109714],[.038,.036,15120488],[.051,.041,10711088],[.061,.032,7356700],[.072,.045,11368760],[.081,.051,15846798],[.094,.05,12948559],[.103,.039,7754033],[.107,.012,4532761],[.107,-.15,5849387]];let s=0;for(const[r,l,f]of n){const a=new Yt(f);for(const[d,h,c]of[[-1,-1,.84],[1,-1,.91],[1,1,1.12],[-1,1,1]])i.push(d*(ss/2+r),h*(Po/2+r),l),t.push(a.r*c,a.g*c,a.b*c);if(s>0)for(let d=0;d<4;d++){const h=s+d,c=s+(d+1)%4;e.push(h-4,h,c,c,c-4,h-4)}s+=4}const o=new ne;return o.setAttribute("position",new Pt(i,3)),o.setAttribute("color",new Pt(t,3)),o.setIndex(e),new Zt(o,new Ss({vertexColors:!0,side:be}))}function Yx(i){const t=document.createElement("canvas");t.width=768,t.height=440;const e=t.getContext("2d");e.fillStyle="#efede5",e.fillRect(0,0,768,440),e.fillStyle="#3a342c",e.font="bold 40px Georgia",e.fillText("CLAUDE  MONET",50,85),e.font="56px STSong, SimSun, serif",e.fillText(i.name,50,195),e.font="italic 37px Georgia",e.fillText(i.fr,50,259),e.fillRect(50,298,662,2),e.font="32px Georgia",e.fillText(i.year+"     /     Huile sur toile",50,368);const n=new ap(t);return n.colorSpace=Wn,n.anisotropy=4,new Zt(new oi(.337,.193),new Ss({map:n}))}function Vx(i){const t=Yo(830),e=[];for(let r=0;r<1050;r++){const l=t()*Math.PI*2,f=2+t()*7.3;e.push(Math.cos(l)*f,t()*4.95,Math.sin(l)*f)}const n=new ne;n.setAttribute("position",new Pt(e,3));const s={value:0},o=new qc(n,new he({uniforms:{time:s},transparent:!0,depthWrite:!1,vertexShader:`uniform float time;varying float faint;
   void main(){
    vec3 pos=position;
    pos.x+=.24*sin(time*.16+pos.y);
    pos.y+=.12*sin(time*.42+pos.z);
    faint=.12+.27*pow(.5+.5*cos(pos.x*7.+time*.56),3.);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
    gl_PointSize=clamp(18./gl_Position.w,1.,5.);
   }`,fragmentShader:`varying float faint;void main(){
    gl_FragColor=vec4(1.,.933,.715,faint*(1.-smoothstep(.0,.5,distance(gl_PointCoord,vec2(.5)))));
  }`}));return i.add(o),r=>s.value=r}function zx(i){const t=new si;t.background=new Yt(16316142),t.add(new Wu(16775920,10066091,2.35));const e=new Ju(16772041,2.1);e.position.set(4,6,-4),t.add(e);const n=new Zt(Gx(),Id(Nx));t.add(n);const s=[];for(let A=0;A<=48;A++){const m=9.29*A/48;s.push(new Ht(m,su(m)+.015))}s.push(new Ht(9.34,5.36),new Ht(11.55,5.36)),t.add(new Zt(new $c(s,160),Id(Ox)));const o=new si;Ux(o),Lx(o),Px(o);const r=new Nr(-13.3,13.3,13.3,-13.3,.1,56);r.position.set(13.8,20,15.8),r.lookAt(0,0,0),r.updateMatrixWorld();const l=new pn(2048,2048);l.depthTexture=new Is(2048,2048,ii);const f={toSun:{value:new le().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse)},occlusion:{value:l.depthTexture}};Object.assign(n.material.uniforms,f),f.dusk=_c;const a=new _s(new Vu(11.64,160),{multisample:0,textureWidth:960,textureHeight:600,shader:{uniforms:_s.ReflectorShader.uniforms,vertexShader:"uniform mat4 textureMatrix;varying vec4 reflection;"+tA.replace("st=uv;","st=uv;reflection=textureMatrix*vec4(position,1.);"),fragmentShader:eA+kx}});Object.assign(a.material.uniforms,f),a.rotation.x=-Math.PI/2,t.add(a);const d=[],h=Hx();for(const[A,m]of ye.entries()){const p=new Ui;p.rotation.y=m.angle,t.add(p);const g=new Zt(new oi(ss,Po),new Ss({map:i[A].texture}));g.position.set(0,Z0,-io);const x=h.clone();x.position.copy(g.position);const v=Yx(m);v.position.set(ss/2+.411,1.496,-io-.109),v.scale.setScalar(1.2);const E=new Zt(new ti(.421,.243,.028),new Ss({color:11768677}));E.position.set(v.position.x,1.49,-io-.126),p.add(g,x,v,E),d.push(g)}function c(A){const m=A.getRenderTarget();o.overrideMaterial=new Ss({side:be}),A.setRenderTarget(l),A.render(o,r),A.setRenderTarget(m),o.overrideMaterial.dispose(),o.overrideMaterial=null,t.add(...o.children.slice())}const u=Vx(t);return{scene:t,art:d,bake:c,update(A,m=0){_c.value=m,u(A)}}}function Kx({batch:i,deck:t,seats:e,rand:n,pick:s,dab:o}){const{sin:r,cos:l,PI:f}=Math,a=i("Jetées and garden benches",{WOOD:1}),d=i("Maison rose · plaster, slate and green shutters",{STONE:1}),h=i("Counterbored screws and forged iron"),c=4289636,u=7641203,A=2442331,m=4683652;function p(Q,S,D,R,F,I,y,b,_,N,k=0){const Y=l(k),j=r(k),P=(lt,Dt,Rt)=>[S+.5*(F*lt*Y+y*Rt*j),D+.5*I*Dt,R+.5*(y*Rt*Y-F*lt*j)],O=P(-1,1,-1),G=P(1,1,-1),J=P(1,1,1),V=P(-1,1,1),tt=P(-1,-1,-1),q=P(1,-1,-1),ft=P(1,-1,1),mt=P(-1,-1,1);Q.quad(O,G,J,V,b),Q.quad(O,tt,q,G,_),Q.quad(V,J,ft,mt,_,N),Q.quad(G,J,ft,q,N),Q.quad(V,O,tt,mt,_,N),Q.quad(tt,q,ft,mt,N)}function g(Q,S,D,R=0){function F(y,b,_){const N=.016*b*l(y*f/4);return[Q+N,S+_+R*N,D+.016*b*r(y*f/4)]}for(let y=0;y<8;y++){h.quad(F(y,1,.002),F(y+1,1,.002),F(y+1,.72,.004),F(y,.72,.004),y<4?2636615:13347191);const b=[Q,S+.004,D];h.quad(b,F(y,.72,.004),F(y+1,.72,.004),b,y<3?10124886:9074777)}const I=(y,b)=>[Q+y,S+.005+y*R,D+b];h.quad(I(-.01,-.002),I(.01,-.002),I(.01,.002),I(-.01,.002),1649477)}for(let Q=0;Q<58;Q++){const S=(Q+.5)*11.2/58-5.6;for(const D of[-1,1])g(S,t(S)+.013,-2.4+D*.722,-2.32*S/31.36)}const x=[12095592,13148025,13545089,11901816,12689274,13612429];function v(Q,S,D,R,F){const I=l(F),y=r(F),b=.182*D,_=(k,Y)=>[Q+I*k+y*Y,S-y*k+I*Y],N=(k,Y,j,P,O,G,J,V,tt)=>{const[q,ft]=_(k,j);p(a,q,Y,ft,P,O,G,J,V,tt,F)};for(const k of[-1,1]){N(k*R*.39,.169,0,.114,.22,b,8415566,7491139,A);for(let Y=0;Y<3;Y++){const j=b*.4*(Y-1);N(k*R*.388,-.208,j,.146,.971,.157,9008980,7361351,A)}N(k*(R*.5-.033),.38,0,.065,.076,b,12026975,8873549,6902101)}for(let k=0;k<D;k++){const Y=.182*(k-(D-1)*.5);N(0,.324,Y,R+n(-.02,.02),.082,.173,s(x),7952452,4275017);for(const j of[-1,1]){const[P,O]=_(j*R*.39,Y);g(P,.365,O)}}}v(0,6.28,18,2,0);for(const Q of[-1,1])v(Q*4.24,-6.3,16,1.72,Math.PI/2);for(const[Q,S,D]of e){const R=(F,I,y,b,_,N,k=!1)=>{const Y=l(D),j=r(D);p(k?h:a,Q+F*Y+y*j,I,S-F*j+y*Y,b,_,N,k?m:9157782,k?A:4354920,k?1388349:2115669,D)};for(let F=0;F<6;F++)R(0,.814,-.26+.102*F,1.94,.049,.09);for(let F=0;F<5;F++)R(0,.91+F*.111,-.277-.023*F,1.94,.083,.041);for(const F of[-1,1]){for(const I of[-1,1])R(F*.82,.564,I*.216,.06,.484,.073,!0),R(F*.82,.354,I*.216,.135,.047,.18,!0);R(F*.82,.759,0,.09,.071,.627,!0),R(F*.82,1.06,-.394,.061,.617,.071,!0),R(F*.89,.936,.169,.038,.232,.038,!0),R(F*.89,1.061,-.019,.082,.055,.478)}}a.finish(),h.finish();const E=5067619,B=16767907,C=-21.78,M=(Q,S,D,R,F,I,y,b,_)=>p(d,Q,S,C+D,R,F,I,y,b,_);M(0,2.92,-2.62,14.7,5.34,5.24,B,16232085,14122872),M(0,.515,.04,14.8,.36,.22,15452318,11438974,7890289),M(0,5.56,.052,14.96,.25,.28,13475966,9266518,5785952),M(0,3.02,.013,14.74,.083,.13,B,15120789,14194298);function w(Q,S,D,R,F){M(Q,S,.087,D+.27,R+.21,.18,B,B,15386268),M(Q,S,.19,D,R,.065,A,c,A);for(const I of[-1,1]){for(let b=0;b<4;b++)M(Q+I*D*.234,S+R*(b-1.5)*.237,.228,D*.406,R*.207,.017,m,b===3?8364709:s([4482165,7508629,5206912]),2639702);const y=Q+I*(D*.766+.117);M(y,S,.138,D*.454,R,.112,c,c,3301460);for(let b=0;b<16;b++)M(y,S+R*(b-7.5)/17,.201,D*.39,.056,.031,u,s([6063457,5802608,4749413]),2118481);for(let b of[-1,1])M(y,S+R*.344*b,.227,D*.44,.076,.042,u,c,2509905)}M(Q,S-R*.5-.102,.16,D+.36,.116,.46,B,15121289,7950935),F&&(M(Q,.898,.24,D,.68,.08,c,2842454,1128778),M(Q,.37,.46,D+.53,.12,.91,13479817,10783612,8546922))}for(let Q=-3;Q<=3;Q++)w(Q*2.14,4.169,.776,1.53,!1),w(Q*2.14,Q===0?1.56:1.814,.894,Q===0?2.28:1.587,Q===0);for(const Q of[-1,1]){const S=Q*7.34,D=[S,5.45,C],R=[S,5.45,C-5.24],F=[S,7.17,C-2.62];d.quad(D,R,F,D,13141887),M(Q*4.94,7.3,-2.73,.54,1.44,.56,12353127,12416341,8407383),M(Q*4.94,8.009,-2.73,.659,.135,.665,B,7950926,6308688);for(let I=0;I<68;I++){const y=(I-34)*.226;for(let b=0;b<12;b++){const _=(N,k)=>[N,7.229-.142*k,C-2.62+Q*k*.249];d.quad(_(y,b),_(y+.226,b),_(y+.226,b+1),_(y,b+1),s([E,5793656,5464177,4671316]),3555418)}}}for(let Q=-4;Q<=4;Q++)if(Q!==0){M(Q*1.77,1.579,1.07,.067,2.52,.07,u,c,A),M(Q*1.77,2.877,.478,.076,.12,1.34,u,c,A);for(let S=0;S<62;S++){const D=n(.64,2.99),R=n(0,6.283);o(Q*1.77+.166*l(R),D,C+1.095+.16*r(R),.18,.26,R,s([2459221,5662273,4360033,9217612,10897256]),.12)}}M(0,2.904,1.07,14.66,.127,.119,u,c,A);for(let Q=0;Q<870;Q++)o(n(-7.2,7.2),n(2.61,3.13),C+n(.77,1.26),.2,.28,n(-1,1),s([10439013,14909574,5405241,4027214,9479495,6781523]),.22);d.finish()}const{cos:Fn,sin:je,PI:Tc,abs:Jl}=Math,ui=2*Tc;function Wx({scene:i,batch:t,paint:e,rand:n,pick:s,bank:o,pathX:r,onJetty:l,deck:f,pigment:a}){function d(b,_,N={HERB:1}){const k=t(b,N);_(k);const Y=k.finish();i.remove(Y);const j=[],P=(O,G,J,V=1,tt=n(0,ui),q=V)=>{j.push(O,G,J,V,tt,q)};return P.finish=()=>{const O=new Jc(Y.geometry,Y.material,j.length/6),G=new le,J=new K;for(let V=0;V<j.length;V+=6){const[tt,q,ft,mt,lt,Dt]=j.slice(V,V+6);G.makeRotationY(lt).scale(J.set(mt,Dt,mt)).setPosition(tt,q,ft),O.setMatrixAt(V/6,G)}return O.name=b,i.add(O),O},P}function h(b,_,N,k,Y,j=2576713,P=6915919){for(let O=0;O<5;O++){const G=(J,V,tt)=>[J[0]+Fn(V*ui/5)*tt,J[1],J[2]+je(V*ui/5)*tt];b.quad(G(_,O,k),G(_,O+1,k),G(N,O+1,Y),G(N,O,Y),O<2?j:P,P)}}function c(b,_,N,k,Y,j,P,O,G){function J(q,ft){const mt=O*q;return[_+Fn(Y)*mt+je(Y)*ft*j,N+P*(q*1.54-q*q*.55)-Jl(ft)*.36*j,k+je(Y)*mt-Fn(Y)*ft*j]}const V=G[0],tt=G[1];for(let q of[-1,1]){const ft=J(0,0),mt=J(.46,.88*q),lt=J(.73,q*.74),Dt=J(1,0),Rt=J(.51,0);b.quad(ft,mt,Rt,ft,V,tt),b.quad(Rt,mt,lt,Dt,V,tt)}}function u(b,_){const N=n(.71,.97),k=[.037,N,.025];h(b,[0,0,0],k,.012,.006);for(let Y=0;Y<8;Y++){const j=Y*.088+.095,P=2.4*Y,O=n(.14,.23),G=[Fn(P)*O,j+.046,je(P)*O];h(b,[.037*j,j,.018*j],G,.004,.002);for(let J of[-1,0,1])c(b,...G,P+.98*J,.046,.052,.117,[2117187,J===0?9612376:6391127])}for(let Y=0;Y<26;Y++){const j=2.4*Y,P=Y/26,O=.111-.086*P,G=(J,V)=>{const tt=O*(J-.27*J*J+.12*V*V*J)+.017*J,q=j+V*(.64-.056*P)+J*.34,ft=N+.107*J*(.7+.37*P)+.032*P-.023*V*V*J;return[k[0]+Fn(q)*tt,ft,k[2]+je(q)*tt]};for(let J=-2;J<2;J++){const V=J*.5,tt=(J+1)*.5;b.quad(G(.04,V),G(.04,tt),G(.72,tt),G(.72,V),_[0],_[1]),b.quad(G(.72,V),G(.72,tt),G(1,tt),G(1,V),_[1],Y>18?_[1]:_[2])}}}function A(b,_){for(let k=0;k<7;k++)c(b,0,.02,0,k*2.4,.035,n(.37,.77),n(.083,.31),[1795671,7843433]);const N=.8;h(b,[0,0,0],[0,N,0],.013,.008);for(let k=0;k<6;k++){const Y=k*Tc/3,j=k%2===1,P=(O,G)=>{const J=j?.057*je(G*2.72):.136*je(G*1.96),V=O*.068*je(G*2.51),tt=je(O*6+G*1.5)*.012*G,q=N+(j?.146*G:.095*je(G*Tc)-.049*G)+tt-.016*O*O;return[Fn(Y)*J+je(Y)*V,q,je(Y)*J-Fn(Y)*V]};for(let O=0;O<4;O++)for(let G=-2;G<2;G++){const J=G*.5,V=O/4;b.quad(P(J,V),P(J+.5,V),P(J+.5,V+.25),P(J,V+.25),O===1&&!j&&G===0?16759606:_[O<2?0:1],_[O===3?2:1])}}}function m(b){h(b,[0,-.64,0],[0,0,0],.003,.008,6517318,8360552);for(let N=0;N<25;N++){let O=function(J,V){const tt=P*(.16+.84*V),q=J*P*.53;return[Fn(k)*tt+je(k)*q,j-V*.038-.016*J*J,je(k)*tt-Fn(k)*q]};var _=O;const k=N*2.4,Y=N/25,j=-.019-N*.024,P=.084-.062*Y,G=s([12891897,16764399,11248604,10260958,16113645]);for(const J of[-1,1]){const V=[0,j,0];b.quad(V,O(J,.57),O(0,.52),V,6770070,9732297),b.quad(O(0,.52),O(J,.57),O(J*.84,.95),O(0,1.1),9926598,G),b.quad(O(0,1.1),O(J*.84,.95),O(J*.32,.47),O(0,.28),G,6638983)}}}const p=d("Centifolia · cerise",b=>u(b,[8857174,15226232,16762553])),g=d("Centifolia · blush",b=>u(b,[12007787,16750233,16772564])),x=d("Irises · indigo",b=>A(b,[5001117,8485072,14732026])),v=d("Irises · ivory",b=>A(b,[13211491,16772002,16777191])),E=d("Wisteria · pendant racemes",m),B=[p,g,x,v];for(let b=0;b<99;b++){const _=b*ui/99,N=s(B);for(let P=0;P<3;P++){const[O,G,J]=o(_+n(-.017,.018),n(3.03,3.56));(Jl(O-r(J))>1.63||J>-10.6)&&N(O,G-.054,J,n(.69,1.41))}const[k,Y,j]=o(_,-.134);!l(k,j)&&Jl(j+2.4)>1.37&&s([x,v,x])(k,Y-.03,j,n(.57,1.02))}for(const b of[-1,1]){for(let _=0;_<56;_++){const N=n(-18.65,-12.84),k=r(N)+n(1.45,2.39)*b;s(B)(k,.3,N,n(.8,1.54))}for(let _=0;_<16;_++){const N=n(3.52,5.39)*b,k=_%4===0?-3.58:-1.22;E(N,f(N)+1.082,k,n(.68,1.05))}for(let _=0;_<22;_++)E(b*n(.39,6.97),2.87,-20.46,n(.63,1.19))}for(let b of[...B,E])b.finish();const C=[],M=[],w=[];function Q(b,_,N,k,Y,j){const P=a(Y);C.push(b,_,N),M.push(P.r,P.g,P.b),w.push(k,k*j,k*n(.41,.89),n(0,ui))}const S=[13019262,10060653,12692884,8813433,13875853,14467989],D=[3301720,10132821,6912051,7832923,5469527,7761777];for(let b=0;b<4110;b++){const[_,N,k]=o(n(0,ui),n(.06,3.28));l(_,k)||Q(_,N-.004,k,n(.014,.057),s(S),n(.15,.46))}for(let b=0;b<650;b++){const _=n(-20.29,-11.8),N=_<-19?n(-4.1,4.1):r(_)+n(-1.08,1.08);Q(N,.316,_,n(.014,.05),s(S),n(.15,.38))}for(let b=0;b<939;b++){const[_,N,k]=o(n(0,ui),n(-.58,-.053));l(_,k)||Q(_,N-.023,k,n(.047,.24),s(D),n(.42,.76))}for(let b=0;b<740;b++){const _=n(-4.69,4.69),N=n(-9.53,6.89);Q(_,-.615,N,n(.063,.264),s(D),n(.34,.65))}const R=new Ho,F=new Zc(1,0);R.setAttribute("position",F.attributes.position),R.setAttribute("centre",new Cr(new Float32Array(C),3)),R.setAttribute("brush",new Cr(new Float32Array(w),4)),R.setAttribute("color",new Cr(new Float32Array(M),3)),R.instanceCount=C.length/3;const I=new Zt(R,e({ROCK:1}));I.name="Gravel, wet flint and moss",I.frustumCulled=!1,i.add(I);const y=t("Pond bed · silt and underwater stems",{GROUND:1});y.quad([-6,-.64,-11],[6,-.64,-11],[6,-.64,8],[-6,-.64,8],3295305,6518378);for(let b=0;b<326;b++){const _=n(-4.9,4.9),N=n(-9.84,7.14);c(y,_,-.642,N,n(0,ui),.038,n(.26,.54),.31,[1457990,5804899])}return[I,y.finish()]}function Jx({batch:i,pick:t,rand:e}){const n=[],s=[];for(let l=0;l<16;l++){const f=l<6,a=l>=6&&l<11,d=i(f?"Koi · pond":a?"Butterfly · iris":"Dragonfly · shore",{CREATURE:1,...f?{KOI:1}:{INSECT:1}});let h=f?15030829:a?4600400:2530972;const c=f?16767636:a?t([16762973,16747361,15712249,16773049]):11332854,u=f?.33:a?.057:.109,A=(x,v)=>{const E=(f?.053:a?.007:.005)*(.31+.69*je(Tc*x));return[E*Fn(v),E*je(v),u*(x-.5)]};for(let x=0;x<8;x++)for(let v=0;v<6;v++){const E=v*ui/6,B=E+ui/6;d.quad(A(x/8,E),A(x/8,B),A((x+1)/8,B),A((x+1)/8,E),f&&je(x*2+l+v)>0?16772302:h,v<3?c:h)}for(let x of[-1,1])if(f)d.quad([0,.014,-.151],[0,.064,-.23],[0,-.039,-.217],[0,-.018,-.151],c,h),d.quad([.034*x,.012,.063],[.104*x,.016,.013],[.093*x,0,-.03],[.034*x,.014,.01],h,c);else for(let v=0;v<2;v++){let E=function(B,C){const M=.038+.036*Fn(B),w=(.019+.017*je(B))*(v?1:-1);return[M*x*C,.008*C,w*C+M*(v?.19:-.084)]};var r=E;for(let B=0;B<12;B++){const C=ui*B/12,M=C+ui/12,w=[0,0,v?.019:-.016];d.quad(w,E(C,.84),E(M,.84),w,h,c),d.quad(E(C,.84),E(C,1),E(M,1),E(M,.84),c,a?4798810:5738147)}}const m=d.finish(),p=e(-3.26,3.26),g=f?e(1.92,5.31):e(-7.89,4.93);f&&s.push(m),n.push({mesh:m,x:p,z:g,phase:l*2.4,koi:f,butterfly:a})}function o(l){for(const{mesh:f,x:a,z:d,phase:h,koi:c,butterfly:u}of n){const A=l*(c?.42:.86)+h,m=A*.73+h;f.position.set(a+1.04*Fn(A),c?-.26+.093*Fn(A):u?1.37+.39*je(m):.57+.22*Fn(A*2),d+.94*je(m)),f.rotation.y=Math.atan2(-1.04*je(A),.686*Fn(m))}}return{move:o,submerged:s}}const{sin:Ue,cos:fn,abs:Pe,PI:ou,max:ao,min:nl,sqrt:Xl,hypot:Tn}=Math,Mn=ou*2,Ge=(i,t,e)=>ao(t,nl(e,i)),ps=i=>.32+1.16*ao(0,1-i*i/31.36),Xx=i=>Pe(i+2.4)<.69,xa=i=>1.22*Ue((-11.5-i)*.81),fc=[[7.61,1.31,-1.89],[-6.36,-7.9,1.03],[3.83,-19.7,-.43]],Ar=(i,t)=>Pe(i)<1.13&&t>4.52&&t<8.32||Pe(t+6.3)<.96&&Pe(i)>2.73&&Pe(i)<5.82;function nA(i,t){for(const[e,n,s]of fc){const o=fn(s),r=Ue(s);let l=(i-e)*o-(t-n)*r,f=(i-e)*r+(t-n)*o;Pe(l)<1.21&&Pe(f)<.62&&(1.21-Pe(l)<.62-Pe(f)?l=l>0?1.21:-1.21:f=f>0?.62:-.62,i=e+o*l+r*f,t=n-r*l+o*f)}return{x:i,z:t}}function qx(i,t){let e=1/0,n=i,s=t;function o(A,m){const p=(i-A)**2+(t-m)**2;p<e&&(e=p,n=A,s=m)}const r=Tn(i/5.64,(t+1.5)/9.22),l=Tn(i/8.25,(t+1.5)/11.9),f=l>1?l:nl(1,ao(1e-5,r));let a=i/f,d=(t+1.5)/f-1.5;if(Pe(d+2.4)<2.5){const A=Ge((2.5-Pe(d+2.4))/.98,0,1);a=(a<0?-1:1)*ao(Pe(a),5.12+.79*A)}o(a,d),o(Ge(i,-6.32,6.32),Ge(t,-3.06,-1.74)),o(Ge(i,-.83,.83),Ge(t,4.89,8.43)),o((i<0?-1:1)*Ge(Pe(i),3.01,6.45),Ge(t,-6.91,-5.69));const h=Ge(t,-19.75,-11.23),c=xa(h);o(Ge(i,c-1.04,c+1.04),h),o(Ge(i,-4.18,4.18),Ge(t,-20.34,-18.93));const u=nA(n,s);return u.y=1.54+(Xx(u.z)?ps(u.x):Ar(u.x,u.z)?.365:.32),u}function jx(i,t,e,n,s){const o=ao(1,Tn(i/8.24,(e+1.5)/11.86));if(o>1){const d=i/o,h=(e+1.5)/o-1.5,c=Ge(e,-20.4,-11.2),u=Ge(i,xa(c)-1.05,xa(c)+1.05),A=Ge(i,-4.17,4.17),m=Ge(e,-20.4,-18.96);Tn(A-i,m-e)<nl(Tn(d-i,h-e),Tn(u-i,c-e))?(i=A,e=m):Tn(d-i,h-e)<Tn(u-i,c-e)?(i=d,e=h):(i=u,e=c)}const r=Tn(i/5.21,(e+1.5)/8.71),l=.43+Ge((r-.794)*6,0,.43),f=Pe(e+2.4),a=(ps(i)+.44)*Ge((2.45-f)/1.32,0,1);t=Ge(t,ao(l,a,Ar(i,e)?.81:0),7.5-Ge((r-.44)*8.1,0,4.32)),f<1.36&&f>.64&&Pe(i)<5.89&&t<ps(i)+1.49&&(n&&Pe(n.x)>=5.89?i=Math.sign(n.x)*5.89:n&&Pe(n.z+2.4)<=.645?e=-2.4+Math.sign(e+2.4)*.64:n&&Pe(n.z+2.4)>=1.355?e=-2.4+Math.sign(e+2.4)*1.36:t=ps(i)+1.49);for(const d of s){if(t<d.y0-.18||t>d.y1+.18)continue;const h=Ge((t-d.y0)/(d.y1-d.y0),0,1),c=d.x0+h*d.dx,u=d.z0+h*d.dz,A=d.r0+h*d.dr+.21,m=Tn(i-c,e-u);m<A&&(i=c+(m<1e-5?1:(i-c)/m)*A,e=u+(m<1e-5?0:(e-u)/m)*A)}return t<1.64&&({x:i,z:e}=nA(i,e)),{x:i,y:t,z:e}}const Uc=`
  uniform float seconds, daylight, leafScale;
  uniform vec3 shadow, sunshine, mist, skyTop;
  float hash21(vec2 p){
    vec3 a=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
    a+=dot(a,a.yzx+19.19);
    return fract((a.x+a.y)*a.z);
  }
  float noise2D(vec2 x) {
    vec2 i=floor(x),f=fract(x);
    vec2 j=f*f*(3.-2.*f);
    return mix(mix(hash21(i),hash21(i+vec2(1.,0.)),j.x),
               mix(hash21(i+vec2(0.,1.)),hash21(i+1.),j.x),j.y);
  }
  vec3 tint(vec3 c,float sun) {
    return c * mix(shadow,sunshine,clamp(sun,0.,1.)) + mist*.009;
  }
  vec3 air(vec3 col,float d) {
    float h=max(0.,d-7.);
    float density=.00087+.00084*(1.-smoothstep(0.,1.,daylight));
    return mix(col,mist,1.-exp(-density*h*h));
  }
`,Zx=`
  varying vec3 ink, world;
  varying float dist;
  ${Uc}
  #if defined(LEAVES) || defined(ROCK)
    attribute vec3 centre;
    attribute vec4 brush;
  #endif
  #ifdef LEAVES
    attribute vec2 axis;
    varying vec2 local;
  #endif
  mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    vec3 pos=position;
    vec3 pigment=color;
    #ifdef USE_INSTANCING
      pos=(instanceMatrix*vec4(pos,1.)).xyz;
    #endif
    #ifdef LEAVES
      // Folded leaf with a midrib. Absolute orientation is independent of the camera.
      local=position.xy;
      pos*=vec3(brush.x,brush.y,brush.x)*leafScale;
      pos.xz=turn(axis.y)*pos.xz;
      pos.yz=turn(axis.x)*pos.yz;
      pos.xz=turn(brush.z)*pos.xz;
      pos+=centre;
      pigment*=.91+position.x*.16+position.y*.16+position.z*.26;
      pos.x+=brush.w*(.084*sin(seconds*1.1+pos.z+pos.x)+.033*sin(seconds*2.+pos.y+pos.z));
      pos.y+=brush.w*.036*cos(seconds*1.4+pos.x+pos.z*.72);
    #endif
    #ifdef ROCK
      pos*=brush.xyz;
      pos.xz=turn(brush.w)*pos.xz;
      pos+=centre;
      pigment*=.72+.47*position.y-.19*position.x;
    #endif
    #ifdef LILIES
      float phase=pos.z*2.1+pos.x*1.13+seconds*1.9;
      pos.x+=.034*cos(phase*.52);
      pos.y+=.013*sin(phase)+.007*cos(phase*.43);
    #endif
    #ifdef HERB
      float bend=clamp(pos.y-.32,0.,1.2);
      pos.x+=bend*bend*.028*sin(seconds*1.34+pos.z+pos.x);
      pos.z+=bend*.021*cos(seconds*1.7+pos.z*2.);
    #endif
    #ifdef CREATURE
      #ifdef INSECT
        float angle=sin(seconds*23.+modelMatrix[3].x*4.)*.98+.26;
        pos.xy=turn(sign(pos.x)*angle)*pos.xy;
      #endif
      #ifdef KOI
        pos.x+=sin(seconds*6.+pos.z*14.)*.032*smoothstep(.0,.21,-pos.z);
      #endif
      pos=(modelMatrix*vec4(pos,1.)).xyz;
    #endif
    float light=dot(pigment,vec3(.35,.5,.15));
    float sun=smoothstep(.025,.53,light);
    float fleck=noise2D(pos.xz*2.3+pos.y*.42+.17*sin(pos.x+seconds*.5));
    float glade=noise2D(pos.xz*.64-pos.y*.51+fleck*.27+.61*(daylight-1.));
    float offset=glade*.73+fleck*.27;
    ink=tint(pigment,sun*.72+offset*.58-.15)*(.77+offset*.48);
    #ifdef WOOD
      float spot=smoothstep(.47,.69,offset);
      ink*=vec3(.74,.86,.96)+vec3(.88,.71,.38)*spot;
      ink+=spot*vec3(.043,.039,.008)*sunshine;
    #endif
    vec4 view=viewMatrix*vec4(pos,1.);
    world=pos;
    dist=length(view.xyz);
    gl_Position=projectionMatrix*view;
  }
`,$x=`
  varying vec3 ink, world;
  varying float dist;
  ${Uc}
  #ifdef GROUND
    uniform vec3 seats[3];
  #endif
  #ifdef LEAVES
    varying vec2 local;
  #endif
  void main(){
    vec3 col=ink;
    vec2 p=world.xz;
    float close=1.-smoothstep(3.,10.,dist);
    #ifdef LEAVES
      float vein=1.-smoothstep(.015,.084,abs(local.x));
      float folds=abs(fract(local.y*4.6-abs(local.x)*.86)-.5);
      col*=.93+vein*.37+(.5-folds)*.38;
      if(dist<.069) discard;
    #endif
    #ifdef GROUND
      float grit=noise2D(p*143.);
      float ochre=noise2D(p*16.+grit*.7);
      float flecks=noise2D(p*2.35+ochre*.27);
      float humid=1.-smoothstep(.065,.35,world.y+.09*ochre);
      float path=abs(world.x-1.22*sin((-11.5-world.z)*.81));
      path=min(path,max(abs(world.x)-4.2,abs(world.z+19.83)-.05));
      float garden=smoothstep(10.93,12.5,-world.z)*(1.-smoothstep(1.06,1.65,path+.54*(flecks-.5)));
      vec3 sand=tint(vec3(.62,.5,.31),.86);
      vec2 ring=(p+vec2(0.,1.5))/vec2(6.72,10.36);
      float edge=abs(length(ring)-1.)*mix(6.72,10.36,clamp(abs(ring.y),0.,1.));
      float shore=1.-smoothstep(.84,1.51,edge+(flecks-.5)*.64+(ochre-.5)*.42);
      vec3 turf=tint(mix(vec3(.084,.179,.049),vec3(.29,.345,.106),flecks),.38);
      vec3 dust=mix(vec3(.38,.268,.19),sand,clamp(.7*flecks+.53*ochre,0.,1.));
      col=mix(turf,dust,max(shore,garden));
      float grass=smoothstep(.3,.72,flecks*.65+ochre*.27+grit*.17);
      col=mix(col,tint(vec3(.18,.24,.054),.32),grass*.33);
      col=mix(col,tint(vec3(.068,.075,.054)+vec3(.04,.11,.013)*grass,.18),humid*.86);
      float fleck=noise2D(p*2.9+.16*sin(seconds*.75+p.x)+ochre*.25);
      float glade=noise2D(p*.64+fleck*.32+.66*(daylight-1.));
      col*=mix(vec3(.48,.61,.91),vec3(1.39,1.27,1.),smoothstep(.36,.61,glade*.72+fleck*.28));
      col*=.65+ochre*.37+grit*.29;
      float shade=1.-smoothstep(.06,.6,abs(abs(p.x)-.4)+abs(p.y-7.6));
      for(int i=0;i<3;i++){
        float a=seats[i].z;
        vec2 rel=p-seats[i].xy;
        rel=mat2(cos(a),sin(a),-sin(a),cos(a))*rel;
        float d=max(abs(rel.x)-.88,abs(rel.y)-.23);
        shade=max(shade,1.-smoothstep(-.08,.36,d));
      }
      col*=mix(vec3(1.),vec3(.38,.46,.68),shade);
      col+=vec3(.074,.054,.029)*smoothstep(.6,.88,grit*ochre);
    #endif
    #ifdef WOOD
      vec2 b=abs(p.y+2.4)<1.2 && abs(p.x)<5.68 && abs(p.y+2.4)<.927 ? p : p.yx;
      b+=world.y*vec2(1.5,.11);
      float knot=noise2D(b*vec2(4.,2.));
      float fibre=noise2D(b*vec2(118.,6.)+knot*4.);
      float grain=noise2D(b*vec2(47.,2.)+knot*2.);
      float chip=noise2D((world.xy+world.z*vec2(.16,1.))*21.+fibre*.73);
      col*=.64+fibre*.39+grain*.32;
      col=mix(col,tint(vec3(.44,.255,.126),.54),smoothstep(.71,.91,chip*.77+grain*.23)*.67);
      col+=vec3(.04,.039,.028)*smoothstep(.61,.86,fibre);
    #endif
    #ifdef BARK
      float wood=noise2D(vec2(world.x+world.z,world.y*.16)*29.+noise2D(world.zy*2.)*.29);
      col*=.7+.58*wood;
    #endif
    #ifdef LILIES
      float vein=noise2D(p*vec2(72.,33.));
      col*=.83+.31*vein;
    #endif
    #ifdef STONE
      float chalk=noise2D((world.xy+world.z*vec2(.5,1.))*16.);
      col*=.88+.26*chalk;
    #endif
    if(close>.01) {
      vec2 grain=world.xy+world.z*vec2(.32,1.);
      float ridges=noise2D(grain*vec2(82.,137.));
      col*=1.+close*.15*(ridges-.5);
    }
    gl_FragColor=vec4(air(col,dist),1.);
    #include <colorspace_fragment>
  }
`;function tw(){const i=new si,t=[],e=(H,X,Z,it)=>jx(H,X,Z,it,t),n={x:.1,y:1.86,z:7.88,yaw:0,pitch:-.136};let s=3308;const o=()=>(s=Math.imul(s,1664525)+1013904223>>>0)/4294967296,r=(H,X)=>H+o()*(X-H),l=H=>H[Math.floor(o()*H.length)],f=new Map;function a(H){return typeof H!="number"?H:(f.has(H)||f.set(H,new Yt(H)),f.get(H))}const d={seconds:{value:0},daylight:{value:1},leafScale:{value:1},shadow:{value:new Yt},sunshine:{value:new Yt},mist:{value:new Yt},skyTop:{value:new Yt},seats:{value:fc.map(([H,X,Z])=>new K(H,X,Z))}};function h(H){return new he({side:be,uniforms:d,vertexShader:Zx,fragmentShader:$x,vertexColors:!0,defines:H})}function c(H,X={}){const Z=[],it=[],$=[];function st(pt,At){const Qt=a(At);Z.push(...pt),it.push(Qt.r,Qt.g,Qt.b)}function gt(pt,At,Qt,bt,St,z=St){const ht=Z.length/3;st(pt,St),st(At,St),st(Qt,z),$.push(ht,ht+1,ht+2),bt!==pt&&(st(bt,z),$.push(ht,ht+2,ht+3))}function xt(){const pt=new ne;pt.setAttribute("position",new Pt(Z,3)),pt.setAttribute("color",new Pt(it,3)),pt.setIndex($),Z.length=it.length=$.length=0;const At=new Zt(pt,h(X));return At.name=H,i.add(At),At}return{quad:gt,finish:xt}}const u=[],A=[],m=[],p=[];function g(H,X,Z,it,$,st,gt,xt=.35,pt=1,At=0){if(Pe(H)<4.25&&Z<-10.96&&Z>-20.2&&(Pe(H-xa(Z))<1.56||Z<-18.58)&&X<3.85)return;if(X>1.04&&X<2.76&&Z>-14.74){const St=Tn(H/5.19,(Z+1.5)/8.78),z=Tn(H/8.94,(Z+1.5)/12.57);if(St>1&&z<1){const ht=St-1<1-z?St:z;H/=ht,Z=(Z+1.5)/ht-1.5}}if(Ar(H,Z)&&X<2.5)return;if(X<1.39){for(const[St,z]of fc)if(Tn(H-St,Z-z)<1.14)return}const Qt=a(gt),bt=u.length*2.399964;X<2.5&&it>.418&&Z>-20&&(it*=.58,$*=.56),u.push(H,X,Z),A.push(it*.5,$*.5,bt,xt),m.push(Qt.r*pt,Qt.g*pt,Qt.b*pt),p.push(At||st,bt*.71)}function x(){const H=new Ho;H.setAttribute("position",new Pt([0,-1,0,-.89,-.26,-.16,-.64,.54,-.23,0,1,-.37,.53,.56,-.08,.94,-.26,-.07,0,.08,.29],3)),H.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]),H.instanceCount=u.length/3;function X(it,$,st){const gt=new Float32Array($.length);let xt=0;for(let pt=0;pt<5;pt++)for(let At=pt;At<H.instanceCount;At+=5)for(let Qt=0;Qt<st;Qt++)gt[xt++]=$[st*At+Qt];H.setAttribute(it,new Cr(gt,st)),$.length=0}X("centre",u,3),X("brush",A,4),X("axis",p,2),X("color",m,3);const Z=new Zt(H,h({LEAVES:1}));return Z.name="Clumps of cupped, windblown leaves",Z.frustumCulled=!1,i.add(Z),H}const v=c("Giverny · Japanese footbridge",{WOOD:1}),E=[5806723,3370344,4226412,7777415,6463371],B=[11850650,9947030,13624748,9094571],C=[4822655,3373430,5284740,4295809,6728321],M=[2114920,2249054,3631481,3495273,2384481],w=[2838877,4489587,7254664,10672812];function Q(H,X,Z,it,$,st,gt,xt,pt){const At=(Ct,Vt,te)=>[Ct,ps(Ct)+Z+Vt,$+te*st/2],Qt=At(H,it,-1),bt=At(X,it,-1),St=At(X,it,1),z=At(H,it,1),ht=At(H,0,-1),ot=At(X,0,-1),vt=At(X,0,1),Bt=At(H,0,1);v.quad(Qt,bt,St,z,gt),v.quad(Bt,vt,ot,ht,pt),v.quad(Qt,bt,ot,ht,xt,pt),v.quad(z,St,vt,Bt,xt,pt),v.quad(Qt,z,Bt,ht,xt,pt),v.quad(bt,St,vt,ot,xt,pt)}for(let H=0;H<58;H++){const X=.19310344827586207*H-5.6,Z=X+11.2/58;Q(X,Z,-.125,.121,-2.4,2.16,3298403,2643826,2111323),Q(X+.004,Z-.004,-.092,.105,-2.4,2.21,l(E),l(C),2378845)}for(const H of[-1,1]){const X=-2.4+.954*H;for(let Z=0;Z<40;Z++){const it=.27999999999999997*Z-5.6,$=it+11.2/40;Q(it,$,-.3,.186,X,.22,l(C),l(M),2308953),Q(it,$,-.34,.06,X,.245,4886919,2913385,2438237),Q(it,$,.095,.078,X,.12,l(B),l(C),l(M)),Q(it,$,.515,.057,X,.075,8964246,4955779,2643816),Q(it,$,.95,.092,X,.125,10407575,l(C),2449002),Q(it,$,1.042,.032,X,.155,l(B),10212264,7186825)}for(let Z=0;Z<=10;Z++){let xt=function(pt,At,Qt,bt){function St(z,ht){return[it+Qt*fn(z*Mn/8),st+pt+ht,X+Qt*Ue(z*Mn/8)]}for(let z=0;z<8;z++){const ht=Ge(Math.floor(1.55+fn((z-2.8)*Mn/8)*1.44)+bt,0,3);v.quad(St(z,At),St(z+1,At),St(z+1,0),St(z,0),w[ht],w[ao(0,ht-1)]),z%2===0&&v.quad(St(z,At),St(z+1,At),St(z+2,At),[it,st+pt+At,X],12572051)}};var nt=xt;const it=1.096*(Z-5),$=Z%2===0,st=ps(it),gt=$?.104:.078;if(xt(0,$?1.24:1.146,gt,0),xt(0,.21,gt*1.3,-1),xt(.19,.046,gt*1.43,0),xt($?1.11:1.04,.065,gt*1.4,1),xt($?1.204:1.114,.042,gt*1.24,1),Z!==10)for(let pt=1;pt<4;pt++){const At=it+1.096*pt/4;Q(At-.018,At+.018,.16,.355,X,.045,8832391,l(C),3961730)}}}v.finish();const S=c("Promenade · ochre gravel and moss",{GROUND:1}),D=[11775358,12825225,12233108,14007435,13021051],R=[6717764,8559184,11908194,4881749,10068831],F=[1588293,3234133,3163748,2446922,3171675,3831128],I=[4226400,3634268,5605960,6851660,4425833,5932629],y=[8695376,10729820,13093993,7513185,6788436,14473337],b=[11190607,13489001,10796910,10273129,8629585,9156197],_=[6575758,14204387,11573963,9601995,7897792,15720941],N=[12862827,15032727,16097248,11951491,14735610,16030072];function k(H,X){const Z=.12*Ue(H*27)+.1*Ue(H*15),it=ao(0,1-X*2)*Z,$=X<0?.32+X:.32;return[(5.38+X+it)*fn(H),$,-1.5+(8.95+X+it)*Ue(H)]}const Y=[-1.07,-.53,-.18,0,.26,.51,.8,1.08,1.4,1.74,2.1,2.45,2.7,2.95,3.25,3.8,4.4,5.4,7.4,11,18,27];for(let H=1;H<Y.length;H++){const X=Y[H-1],Z=Y[H];for(let it=0;it<176;it++){const $=it*Mn/176,st=(it+1)*Mn/176,gt=X<-.12?F:X<.4||X>2.3?R:D;S.quad(k($,X),k(st,X),k(st,Z),k($,Z),l(gt),l(gt))}}S.finish();const j=c("Grove · trunks and distant underpainting",{BARK:1}),P=[3488592,5456727,6838615,7892560,3818062,4613205];function O(H,X,Z,it,$,st,gt,xt,pt=6,At=P){gt>.13&&$>X&&X<5&&Pe(H)<11&&Z<12&&Z>-22&&gt<1&&t.push({x0:H,y0:X,z0:Z,y1:$,dx:it-H,dz:st-Z,r0:gt,dr:xt-gt});for(let Qt=0;Qt<pt;Qt++){const bt=Qt*Mn/pt,St=(Qt+1)*Mn/pt;j.quad([H+gt*fn(bt),X,Z+gt*Ue(bt)],[H+gt*fn(St),X,Z+gt*Ue(St)],[it+xt*fn(St),$,st+xt*Ue(St)],[it+xt*fn(bt),$,st+xt*Ue(bt)],l(At),l(At))}}function G(H,X,Z,it,$,st,gt,xt){for(let pt=0;pt<st;pt++){const At=r(0,Mn),Qt=r(-1,1),bt=r(.3,1)*Xl(1-Qt*Qt),St=bt*fn(At),z=bt*Ue(At),ht=xt*r(.56,1.65);g(H+St*it,X+Qt*$,Z+z*it,ht,ht*r(.32,.91),r(-1.6,1.6),l(gt),.3,.89+.25*Qt-.16*St+r(-.21,.34))}}for(let H=0;H<140;H++){const X=H*Mn/140,[Z,it,$]=k(X,r(9,15));if(Pe(Z)<12.4&&$<-12)continue;const st=r(6,15),gt=l([I,F]);O(Z,it-1,$,Z*.99,st*.5,$*.95,2,2.7,6,F),O(Z*.99,st*.5,$*.95,Z+1,st,$,2.7,1,6,gt),G(Z,st*.69,$,2.5,st*.5,90,gt,1.4)}for(let H=0;H<66;H++){const X=H*Mn/66,[Z,it,$]=k(X,r(3.8,7.4));if(Pe(Z)<5&&$<-12)continue;const st=r(4,11),gt=r(.16,.45),xt=r(-1.5,1.5),pt=r(-1,1);O(Z,it-.1,$,Z+xt*.58,st*.45,$+pt*.32,gt*1.26,gt*.8);for(let Qt=0;Qt<3;Qt++){const bt=Z+xt+r(-2.2,2.2),St=$+pt+r(-2.25,2.25),z=st+r(-1.65,1.3);O(Z+xt*.58,st*.45,$+pt*.32,bt,z,St,gt*.69,.052);const ht=Ue(bt*2+St*.6)+fn(St*1.2)+o()>1;G(bt,z,St,2.02,2.36,85,ht?I:F,.94),G(bt-.58,z+.58,St,2,2,43,ht?y:I,.54)}const At=r(1,2.6);G(Z,At*.48,$,2.2,At,65,I,.64)}for(let H=0;H<172;H++){const[X,,Z]=k(H*Mn/172,r(3.32,3.97)),it=r(.42,1.75),$=l([y,I,b]);G(X,.43,Z,.78,it*.79,27,F,.34),G(X,it*.54+.26,Z,.71,it*.54,25,$,.31),(H%4===1||H%9===2)&&G(X,it+.25,Z,.61,.29,38,l([_,N]),.135)}const J=c("Willow whips",{HERB:1});function V(H,X,Z,it,$,st){for(let gt=0;gt<st;gt++){let xt=H+r(-it,it),pt=Z+r(-it*.52,it*.52),At=X+r(-.45,.33),Qt=r(.34,1.03)*$;const bt=r(-.37,.42),St=r(-.2,.18),z=l([b,y,I,I]),ht=r(.097,.16);for(let ot=0;ot<7;ot++){const vt=(Bt,Ct)=>[xt+bt*Bt/7+.071*Ue(Bt*Qt/7*3+pt)+Ct,At-Qt*Bt/7,pt+St*Bt/7];J.quad(vt(ot,-.006),vt(ot,.006),vt(ot+1,.004),vt(ot+1,-.004),4218160,7706452)}for(let ot=0;ot<Qt;ot+=ht){let vt=ot/Qt,Bt=vt*bt+.086*Ue(ot*3+pt)+r(-.053,.053),Ct=.88+vt*.31+r(-.26,.24);if(At-ot<.13)break;g(xt+Bt,At-ot,pt+St*vt,r(.037,.099),r(.2,.41),r(-.56,.56)+bt*.38,l(z),vt*.8,Ct)}}}V(-5.2,5.77,2.89,1.44,6.24,78),V(5.3,6.42,1.09,1.42,6.43,75),V(-4.35,5.9,-4.7,2.6,5.41,90),V(4.75,5.6,-6.8,2.68,5.05,84),V(-2.1,6.6,5.1,1.14,4.12,30),V(3.9,7.9,4.33,1.33,5.12,33),V(-2.6,7.1,-10.2,1.75,5.35,49);for(let H of[-1,1])for(const X of[2.2,-5.1]){const Z=H*8.96;O(Z,.08,X,Z+H*.76,3.1,X+.6,.36,.18),O(Z+H*.76,3.1,X+.6,Z-3.24*H,5.78,X,.19,.094);for(let it=0;it<8;it++){const $=5.4*H+r(-2.35,1.98),st=X+r(-1.39,1.44),gt=r(5.18,7.2);G($,gt,st,1.58,1.12,171,l([I,F]),.47),G($-.41,gt+.38,st,1.41,.96,70,y,.34)}}const tt=s;for(const H of[-1,1]){O(H*5.3,.12,-13.3,H*4.84,4.7,-12.4,.39,.266),O(H*4.84,4.7,-12.4,H*1.12,6.48,-10.39,.259,.084),O(H*4.84,4.7,-12.4,H*3.12,5.64,-14.42,.229,.084);for(let X=0;X<13;X++){const Z=H*r(.13,5.22),it=r(-13.3,-9.7);G(Z,r(5.19,7.11),it,1.39,1.74,116,l([I,F]),.58),G(Z-.18,r(4.43,5.81),it,1.41,.74,67,y,.35)}for(let X=0;X<12;X++){const Z=H*r(4.35,8.34),it=r(-21,-12.3);O(Z,.15,it,Z+r(-1,1),r(6,9.2),it+.27,.32,.08),G(Z,4.4,it,1.8,3.55,210,I,.9),G(Z-.28,2.1,it,1.37,1.78,180,F,.44)}}s=tt,J.finish(),j.finish();for(let H=0;H<230;H++){let X=H*Mn/230;const[Z,,it]=k(X,-.25);if(Pe(it+2.4)<1.3||Ar(Z,it))continue;const $=r(.26,1.11);for(let st=0;st<18;st++){const gt=r(.35,1)*$;g(Z+r(-.24,.24),.13+gt*.39,it+r(-.2,.2),r(.025,.119),gt,r(-.87,.87),l(st%5?I:y),.29)}H%6===0&&G(Z,$,it,.26,.22,18,l([_,N]),.129)}for(let H=0;H<66;H++){let X=r(3.34,5.46)*(H%2?1:-1),Z=H%5?-1.35:-3.42,it=ps(X)+1.051;if(G(X,it,Z,.23,.136,18,l([I,y]),.135),H%3!==0){const $=r(.14,.65);for(let st=0;st<22;st++){const gt=o(),xt=.104*(1-gt)+.036;g(X+r(-xt,xt),it-$*gt-.032,Z+r(-xt,xt)+(Z>-2?.127:-.127),r(.044,.12),r(.038,.099),r(-1.46,1.46),l(_),.27)}}}const q=s;Kx({batch:c,deck:ps,seats:fc,rand:r,pick:l,dab:g});const ft=Wx({scene:i,batch:c,paint:h,rand:r,pick:l,bank:k,pathX:xa,onJetty:Ar,deck:ps,pigment:a}),mt=Jx({batch:c,pick:l,rand:r});ft.push(...mt.submerged),s=q;const lt=x(),Dt=c("Water lilies · pads and cups",{LILIES:1}),Rt=[3575936,5020279,9282896,4949637,10402661,6657376,3701103,5539186],wt=[[10825066,15620759,16752579,16769005],[11100821,16759758,16772575,16777196],[14903926,16744861,16764840,16775113]];function rt(H,X,Z,it){const $=l(wt);for(let gt=0;gt<23;gt++){let bt=function(St,z){const ht=Ue(ou*St)**.78,ot=At*St,vt=Z*z*(.161-.048*pt)*ht,Bt=Qt*(.61*St+.39*St*St)+.041*Z*z*z*ht;return[H+ot*fn(xt)+vt*Ue(xt),it+Bt,X+ot*Ue(xt)-vt*fn(xt)]};var st=bt;const xt=gt*2.399963,pt=gt/23,At=Z*(1.09-pt*.77),Qt=Z*(.3+.38*pt+r(0,.12));for(let St=0;St<4;St++)for(const z of[-1,1]){const ht=St/4;Dt.quad(bt(ht,0),bt(ht,z),bt(ht+.25,z),bt(ht+.25,0),$[St===0?0:1],$[St>=2?3:2])}}for(let gt=0;gt<28;gt++){const xt=gt*2.4,pt=Z*.198*Xl(gt/28),At=fn(xt)*pt,Qt=Ue(xt)*pt,bt=r(.245,.36)*Z,St=[H+At*.49,it,X+Qt*.49],z=[H+At,it+bt+.016*Z,X+Qt];for(let ht=0;ht<3;ht++){const ot=vt=>[H+At+.029*Z*fn(vt*Mn/3),it+bt-.048*Z,X+Qt+.029*Z*Ue(vt*Mn/3)];Dt.quad(St,ot(ht),z,ot(ht+1),15437096,16768086)}}}const ut=[];function Mt(H,X,Z,it){let $=Z;for(const[ht,ot,vt]of ut){const Bt=Tn(H-ht,X-ot);$=nl($,Bt-vt-.003)}if($<.062)return;Z=$,ut.push([H,X,Z]);const st=r(-2,4),gt=r(.031,.039),xt=l(Rt),pt=a(xt).clone().lerp(a(12834162),r(.1,.4)),At=a(xt).clone().lerp(a(14082715),.22),Qt=a(xt).clone().lerp(a(2506066),.72),bt=r(.77,1.02),St=[H,gt,X];function z(ht,ot,vt=0){const Bt=Z*(1+.042*Ue(ht*7+H)+.026*fn(ht*13+X)),Ct=Z*(.028*Ue(ht*4)+.018*Ue(ht*7+H));return[H+ot*Bt*fn(ht),gt+ot*ot*(Ct+.046*Z)+vt,X+ot*Bt*Ue(ht)*bt]}for(let ht=0;ht<24;ht++){const ot=st+5.86*ht/24,vt=ot+5.86/24,Bt=z(ot,1),Ct=z(vt,1),Vt=z(ot,.63),te=z(vt,.63);if(Dt.quad(St,Vt,te,St,xt,xt),Dt.quad(Vt,te,Ct,Bt,xt,pt),Dt.quad(Bt,Ct,z(vt,1,-.009),z(ot,1,-.009),xt,Qt),ht%2===0){const Ne=[H,gt+.002,X];Dt.quad(Ne,z(ot,.86,.0015),z(ot+.017,.86,.0015),Ne,At,xt)}}for(const ht of[st,st+5.86])Dt.quad(St,z(ht,1),z(ht,1,-.009),[H,gt-.009,X],xt,Qt);if(it||Z>.155){const ht=(ot,vt)=>[H+.012*fn(ot*Mn/4)+.076*vt*vt,gt-(.68+gt)*vt,X+.012*Ue(ot*Mn/4)+.091*vt];for(let ot=0;ot<4;ot++)for(let vt=0;vt<3;vt++)Dt.quad(ht(ot,vt/3),ht(ot+1,vt/3),ht(ot+1,(vt+1)/3),ht(ot,(vt+1)/3),3368263,3295816)}it&&rt(H,X,Z*r(.81,1.08),gt+.001)}const _t=[[-1.89,4.68,1.12,36],[.98,4.01,.78,23],[2.36,5.2,1.4,44],[-.41,5.85,.81,16],[-3.15,2.49,1.74,55],[3.27,1.46,1.84,52],[-1.04,1.24,.63,16],[1.4,.09,.96,21],[-3.9,-.2,1.37,21],[2.7,-5.2,1.63,46],[-2.84,-6.22,2.08,56],[-.8,-8.83,1.38,37],[1.73,-8,1.72,46],[-.2,-4.97,.9,21]],kt=[];for(const[H,X,Z,it]of _t)for(let $=0;$<it;$++){const st=2.4*$,gt=Z*Xl(($+.09)/it)*r(.79,1.1),xt=r(.093,.237),pt=H+fn(st)*gt,At=X+Ue(st)*gt*.68;!Ar(pt,At)&&Tn(pt/4.76,(At+1.5)/8.38)<1&&Pe(At+2.4)>1.3&&kt.push([pt,At,xt,($%6===0||o()<.084)&&xt>.128])}for(const H of kt.sort((X,Z)=>Z[3]-X[3]))Mt(...H);ft.push(Dt.finish());const W=new Zt(new Ln(52,32,16),new he({uniforms:d,side:Ke,depthWrite:!1,vertexShader:`varying vec3 vPos; void main(){
      vPos=position-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }`,fragmentShader:`
      varying vec3 vPos;
      ${Uc}
      void main(){
        vec3 d=normalize(vPos);
        vec2 p=d.xz/(max(.01,d.y)+.26)*4.;
        p.x+=seconds*.011;
        float c=.72*noise2D(p)+.2*noise2D(p*4.8)+.08*noise2D(p*12.);
        vec3 sky=mix(mist,skyTop,smoothstep(.15,.86,d.y));
        sky=mix(sky,mist,smoothstep(.42,.88,c)*.88);
        gl_FragColor=vec4(sky,1.);
        #include <colorspace_fragment>
      }
    `}));W.name="Giverny · light through the trees",i.add(W);const Ft=new pn(640,416),yt=new jn,qt=new le().makeScale(1,-1,1),Et=new Zt(new oi(13,20),new he({uniforms:{...d,image:{value:Ft.texture}},transparent:!0,depthWrite:!0,vertexShader:`
      varying vec3 world;
      varying vec4 screen;
      void main(){
        world=(modelMatrix*vec4(position,1.)).xyz;
        screen=projectionMatrix*viewMatrix*vec4(world,1.);
        gl_Position=screen;
      }
    `,fragmentShader:`
      uniform sampler2D image;
      varying vec3 world;
      varying vec4 screen;
      ${Uc}
      void main(){
        vec2 p=world.xz;
        vec2 uv=screen.xy/screen.w*vec2(.5,-.5)+.5;
        float t=seconds;
        float d=distance(world,cameraPosition);
        float slow=noise2D(p*vec2(1.8,5.4)+vec2(.16,-.46)*t);
        float ripple=noise2D(p*vec2(4.1,22.)+vec2(-.47,.87)*t+slow*1.4);
        float grain=noise2D(p*vec2(12.,58.)+vec2(.4,.7)*t);
        vec2 jitter=vec2(.016*(ripple-.5)+.024*(slow-.5),.088*(ripple-.5)+.053*(grain-.5)+.05*(slow-.5));
        vec3 mirrorInk=texture2D(image,uv+jitter*clamp(9./d,.41,1.1)).rgb;
        float bed=noise2D(p*.66+ripple*.39);
        float jade=smoothstep(.22,.87,bed);
        float glare=pow(1.-smoothstep(.44,1.,normalize(cameraPosition-world).y),.8);
        vec3 pigment=mix(vec3(.108,.095,.235),vec3(.018,.221,.185),jade);
        vec3 lake=mix(tint(pigment,.33),mirrorInk,.51+.24*glare);
        float shafts=smoothstep(.43,.92,noise2D(p*vec2(.75,.24)+ripple*.25+slow*.17));
        float gap=smoothstep(.34,.92,slow*.67+grain*.33);
        lake=mix(lake,mix(skyTop,mist,.42),gap*(.22+.84*shafts));
        float bridgeShade=1.-smoothstep(.81,1.62,abs(p.y+2.7)+grain*.35);
        lake=mix(lake,lake*vec3(.46,.57,.79)+vec3(.013,.019,.043),bridgeShade);
        float sparkle=smoothstep(.76,.932,ripple*.56+grain*.44)*(.21+.79*shafts);
        lake+=vec3(.71,.61,.41)*sunshine*sparkle*(1.-bridgeShade);
        float tenebra=1.-smoothstep(.0,.31,max(abs(p.x)-.97,abs(p.y-6.27)-1.69));
        lake*=1.-tenebra*.38;
        float below=normalize(cameraPosition-world).y;
        float clarity=smoothstep(.38,.94,below)*(1.-smoothstep(2.2,5.,d));
        gl_FragColor=vec4(air(lake,d),mix(.97,.4,clarity));
        #include <colorspace_fragment>
      }
    `}));Et.name="Pond · broken reflection",Et.rotation.x=-ou/2,Et.position.z=-1.5,Et.onBeforeRender=(H,X,Z)=>{const it=H.getRenderTarget();yt.projectionMatrix.copy(Z.projectionMatrix),yt.projectionMatrixInverse.copy(Z.projectionMatrixInverse),yt.matrix.multiplyMatrices(qt,Z.matrixWorld).multiply(qt),yt.matrixAutoUpdate=!1,yt.matrixWorldNeedsUpdate=!0,Et.visible=!1;for(const st of ft)st.visible=!1;const $=lt.instanceCount;lt.instanceCount=Math.ceil($/5),d.leafScale.value=1.64;try{H.setRenderTarget(Ft),H.render(i,yt)}finally{lt.instanceCount=$,d.leafScale.value=1,H.setRenderTarget(it);for(const st of ft)st.visible=!0;Et.visible=!0}},i.add(Et);const Nt=[[10857700,16768462,16111811,9417437],[13889279,16776432,16774603,7846869],[11444189,16757362,16760952,12156325],[8880575,13800129,15703722,6904990]],L=[d.shadow,d.sunshine,d.mist,d.skyTop];function T(H,X){const Z=Ge(Math.floor(X),0,2),it=Ge(X-Z,0,1);mt.move(H),d.seconds.value=H,d.daylight.value=X;for(let $=0;$<L.length;$++)L[$].value.copy(a(Nt[Z][$])).lerp(a(Nt[Z+1][$]),it)}return T(0,.95),{scene:i,spawn:n,constrain:qx,flight:e,fov:53,update:T}}function Lc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},l=i[0].morphTargetsRelative,f=new ne;let a=0;for(let d=0;d<i.length;++d){const h=i[d];let c=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;o[u]===void 0&&(o[u]=[]),o[u].push(h.attributes[u]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;f.addGroup(a,u,d),a+=u}}if(e){let d=0;const h=[];for(let c=0;c<i.length;++c){const u=i[c].index;for(let A=0;A<u.count;++A)h.push(u.getX(A)+d);d+=i[c].attributes.position.count}f.setIndex(h)}for(const d in o){const h=_d(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;f.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[d]=[];for(let c=0;c<h;++c){const u=[];for(let m=0;m<r[d].length;++m)u.push(r[d][m][c]);const A=_d(u);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;f.morphAttributes[d].push(A)}}}return f}function _d(i){let t,e,n,s=-1,o=0;for(let a=0;a<i.length;++a){const d=i[a];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),l=new We(r,e,n);let f=0;for(let a=0;a<i.length;++a){const d=i[a];if(d.isInterleavedBufferAttribute){const h=f/e;for(let c=0,u=d.count;c<u;c++)for(let A=0;A<e;A++){const m=d.getComponent(c,A);l.setComponent(c+h,A,m)}}else r.set(d.array,f);f+=d.count*e}return s!==void 0&&(l.gpuType=s),l}const uc=[5.44,8.52,11.6,14.58],ru=[[-7,15.8],[9,15.8],[-15,20.1],[5,20.6],[15,19.6],[-3.3,20.5]],Br=i=>.54+.27*Ee((i-12.4)/2.4,0,1),ql=4.22;function ew(i,t){const e=[[-16.3,1.4,6,3.1],[16.8,-7,7,3.6]];function n(c,u,A,m){c=Ee(c,-21,21),u=Ee(u,5.55,21.18),u<15.12&&Math.abs(c)>1.54&&(m>=15.12?u=15.12:c=Math.sign(c)*1.54);for(const[p,g]of ru){const x=Math.hypot(c-p,u-g);x<1.02&&(c=p+(c-p)*1.02/(x||1),u=Math.max(15.12,g+(u-g)*1.02/(x||1)))}return{x:c,z:u,y:Br(u)+1.58}}const s=(c,u,A)=>{for(const[m,p,g,x]of[...e,...t.map(([v,E,B])=>[v,E,B*2.1,B*2.1])]){const v=(c-m)/(g+A),E=(u-p)/(x+A),B=Math.hypot(v,E);B<1&&(c=m+(g+A)*v/(B||1),u=p+(x+A)*E/(B||1))}return{x:c,z:u}},o=[[16.8,-7,7.32,2,2.37],[16.36,-7,3.63,1.52,2.87],[18.21,-7,1.26,1.14,3.82],...[-1,1].flatMap(c=>[[15.53+c*.71,-7,.64,.71,5.55],[16.62+c*4.54,-7+c*.34,.39,.35,6.39]]),[-16.3,1.4,5.84,1.57,1.94],[-16.3,1.4,6.25,.99,8.15],[-18.35,1.76,.41,.42,9.42],...ru.map(([c,u])=>[c,u,.91,.57,2.02]),...uc.flatMap(c=>[-1,1].map(u=>[u*1.92,c,.35,.35,Br(c)+.78])),...[-20,-16,-12,-8,-4,4,8,12,16,20].map(c=>[c,14.92,.44,.46,1.51])];function r(c,u,A,m){c=Ee(c,-23,23),A=Ee(A,-21.5,21.25),u=Ee(u,.23,17),(A>14.36||Math.abs(c)<2.24&&A>5.01)&&(u=Math.max(u,Br(A)+.19));function p(g,x,v,E,B){if(u>=B)return;const C=c-g,M=A-x,w=v-Math.abs(C),Q=E-Math.abs(M);w<=0||Q<=0||(m?.y>=B?u=B:w<Q?c=g+Math.sign(C||1)*v:A=x+Math.sign(M||1)*E)}for(const g of o)p(...g);p(i.position.x,i.position.z,.94,2.32,.91);for(const[g,x,v,E]of t){const B=Math.abs(Math.cos(E)),C=Math.abs(Math.sin(E));p(g,x,v*(B*2.11+C*.74)+.41,v*(C*2.11+B*.74)+.21,v*.83),p(g,x,v*(B*.97+C*.32)+.42,v*(C*.97+B*.32)+.22,v*1.71)}return{x:c,y:u,z:A}}let l=!1,f=!1,a=0;function d(c,u){return i.position.set(c,.026*Math.sin(a*1.26),u),{x:c,y:1.17+i.position.y,z:u}}const h={land(){f=l=!1,d(ql,8.64),i.rotation.y=Math.PI/2},board(){return f=l=!0,{...d(ql,8.64),yaw:0,pitch:-.115}},sail(c,u,A,m){Math.hypot(u,A)>5e-4&&(l=!1),l&&(A=-Math.min(1.53,Math.max(0,c.z+4.1)*.56)*m);let p=Ee(c.x+u,-21.5,21.5),g=Ee(c.z+A,-19,12.3);return{x:p,z:g}=s(p,g,2.25),Math.abs(p)<4.16&&g>2.9&&(c.z>2.9?p=Math.sign(c.x||1)*4.16:g=2.9),d(p,g)},animate(c){a=c,i.position.y=.026*Math.sin(c*1.26),i.rotation.z=.017*Math.sin(c*1.46),i.rotation.x=.035*Math.cos(c*.87),f||(i.position.x=ql+.065*Math.cos(c*.54))}};return h.land(),{constrain:n,flight:r,voyage:h}}const nw=["3d4357","344658","344559","484058","5a4756","48435a","39465b","636174","995e47","dba56a","c4895b","886045","b79560","cb9c5e","b1805d","9e7154","945e44","bc8456","82523d","3b3553","a46745","ae7350"],iw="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FQAZAAAUABkAGAAAFQAWABoAABUAGgAZAAAWABcAGwAAFgAbABoAABcAFAAYAAAXABgAGwAAGAAZAB0AABgAHQAcAAAZABoAHgAAGQAeAB0AABoAGwAfAAAaAB8AHgAAGwAYABwAABsAHAAfAAAcAB0AIQAAHAAhACAAAB0AHgAiAAAdACIAIQAAHgAfACMAAB4AIwAiAAAfABwAIAAAHwAgACMAACAAIQAlAAAgACUAJAAAIQAiACYAACEAJgAlAAAiACMAJwAAIgAnACYAACMAIAAkAAAjACQAJwAAJAAlACkAACQAKQAoAAAlACYAKgAAJQAqACkAACYAJwArAAAmACsAKgAAJwAkACgAACcAKAArAAAoACkALQAAKAAtACwAACkAKgAuAAApAC4ALQAAKgArAC8AACoALwAuAAArACgALAAAKwAsAC8AACwALQAxAAAsADEAMAAALQAuADIAAC0AMgAxAAAuAC8AMwAALgAzADIAAC8ALAAwAAAvADAAMwAAMAAxADUAADAANQA0AAAxADIANgAAMQA2ADUAADIAMwA3AAAyADcANgAAMwAwADQAADMANAA3AAA0ADUAOQAANAA5ADgAADUANgA6AAA1ADoAOQAANgA3ADsAADYAOwA6AAA3ADQAOAAANwA4ADsAADgAOQA9AAA4AD0APAAAOQA6AD4AADkAPgA9AAA6ADsAPwAAOgA/AD4AADsAOAA8AAA7ADwAPwAAPAA9AEEAADwAQQBAAAA9AD4AQgAAPQBCAEEAAD4APwBDAAA+AEMAQgAAPwA8AEAAAD8AQABDAABAAEEARQAAQABFAEQAAEEAQgBGAABBAEYARQAAQgBDAEcAAEIARwBGAABDAEAARAAAQwBEAEcAAEQARQBJAABEAEkASAAARQBGAEoAAEUASgBJAABGAEcASwAARgBLAEoAAEcARABIAABHAEgASwAASABJAE0AAEgATQBMAABJAEoATgAASQBOAE0AAEoASwBPAABKAE8ATgAASwBIAEwAAEsATABPAABMAE0AUQAATABRAFAAAE0ATgBSAABNAFIAUQAATgBPAFMAAE4AUwBSAABPAEwAUAAATwBQAFMAAFAAUQBVAABQAFUAVAAAUQBSAFYAAFEAVgBVAABSAFMAVwAAUgBXAFYAAFMAUABUAABTAFQAVwAAVABVAFkAAFQAWQBYAABVAFYAWgAAVQBaAFkAAFYAVwBbAABWAFsAWgAAVwBUAFgAAFcAWABbAABYAFkAXQAAWABdAFwAAFkAWgBeAABZAF4AXQAAWgBbAF8AAFoAXwBeAABbAFgAXAAAWwBcAF8AAFwAXQBhAABcAGEAYAAAXQBeAGIAAF0AYgBhAABeAF8AYwAAXgBjAGIAAF8AXABgAABfAGAAYwAAYABhAGUAAGAAZQBkAABhAGIAZgAAYQBmAGUAAGIAYwBnAABiAGcAZgAAYwBgAGQAAGMAZABnAABkAGUAaQAAZABpAGgAAGUAZgBqAABlAGoAaQAAZgBnAGsAAGYAawBqAABnAGQAaAAAZwBoAGsAAGgAaQBtAABoAG0AbAAAaQBqAG4AAGkAbgBtAABqAGsAbwAAagBvAG4AAGsAaABsAABrAGwAbwAAbABtAHEAAGwAcQBwAABtAG4AcgAAbQByAHEAAG4AbwBzAABuAHMAcgAAbwBsAHAAAG8AcABzAABwAHEAdQAAcAB1AHQAAHEAcgB2AABxAHYAdQAAcgBzAHcAAHIAdwB2AABzAHAAdAAAcwB0AHcAAHQAdQB5AAB0AHkAeAAAdQB2AHoAAHUAegB5AAB2AHcAewAAdgB7AHoAAHcAdAB4AAB3AHgAewAAeAB5AH0AAHgAfQB8AAB5AHoAfgAAeQB+AH0AAHoAewB/AAB6AH8AfgAAewB4AHwAAHsAfAB/AAB8AH0AgQAAfACBAIAAAH0AfgCCAAB9AIIAgQAAfgB/AIMAAH4AgwCCAAB/AHwAgAAAfwCAAIMAAIAAgQCFAACAAIUAhAAAgQCCAIYAAIEAhgCFAACCAIMAhwAAggCHAIYAAIMAgACEAACDAIQAhwAAhACFAIkAAIQAiQCIAACFAIYAigAAhQCKAIkAAIYAhwCLAACGAIsAigAAhwCEAIgAAIcAiACLAACIAIkAjQAAiACNAIwAAIkAigCOAACJAI4AjQAAigCLAI8AAIoAjwCOAACLAIgAjAAAiwCMAI8AAIwAjQCRAACMAJEAkAAAjQCOAJIAAI0AkgCRAACOAI8AkwAAjgCTAJIAAI8AjACQAACPAJAAkwAAlACXAJYAAZQAlgCVAAEnASQBJQEBJwElASYBAZQAlQCZAAGUAJkAmAABlQCWAJoAAZUAmgCZAAGWAJcAmwABlgCbAJoAAZcAlACYAAGXAJgAmwABmACZAJ0AAZgAnQCcAAGZAJoAngABmQCeAJ0AAZoAmwCfAAGaAJ8AngABmwCYAJwAAZsAnACfAAGcAJ0AoQABnAChAKAAAZ0AngCiAAGdAKIAoQABngCfAKMAAZ4AowCiAAGfAJwAoAABnwCgAKMAAaAAoQClAAGgAKUApAABoQCiAKYAAaEApgClAAGiAKMApwABogCnAKYAAaMAoACkAAGjAKQApwABpAClAKkAAaQAqQCoAAGlAKYAqgABpQCqAKkAAaYApwCrAAGmAKsAqgABpwCkAKgAAacAqACrAAGoAKkArQABqACtAKwAAakAqgCuAAGpAK4ArQABqgCrAK8AAaoArwCuAAGrAKgArAABqwCsAK8AAawArQCxAAGsALEAsAABrQCuALIAAa0AsgCxAAGuAK8AswABrgCzALIAAa8ArACwAAGvALAAswABsACxALUAAbAAtQC0AAGxALIAtgABsQC2ALUAAbIAswC3AAGyALcAtgABswCwALQAAbMAtAC3AAG0ALUAuQABtAC5ALgAAbUAtgC6AAG1ALoAuQABtgC3ALsAAbYAuwC6AAG3ALQAuAABtwC4ALsAAbgAuQC9AAG4AL0AvAABuQC6AL4AAbkAvgC9AAG6ALsAvwABugC/AL4AAbsAuAC8AAG7ALwAvwABvAC9AMEAAbwAwQDAAAG9AL4AwgABvQDCAMEAAb4AvwDDAAG+AMMAwgABvwC8AMAAAb8AwADDAAHAAMEAxQABwADFAMQAAcEAwgDGAAHBAMYAxQABwgDDAMcAAcIAxwDGAAHDAMAAxAABwwDEAMcAAcQAxQDJAAHEAMkAyAABxQDGAMoAAcUAygDJAAHGAMcAywABxgDLAMoAAccAxADIAAHHAMgAywAByADJAM0AAcgAzQDMAAHJAMoAzgAByQDOAM0AAcoAywDPAAHKAM8AzgABywDIAMwAAcsAzADPAAHMAM0A0QABzADRANAAAc0AzgDSAAHNANIA0QABzgDPANMAAc4A0wDSAAHPAMwA0AABzwDQANMAAdAA0QDVAAHQANUA1AAB0QDSANYAAdEA1gDVAAHSANMA1wAB0gDXANYAAdMA0ADUAAHTANQA1wAB1ADVANkAAdQA2QDYAAHVANYA2gAB1QDaANkAAdYA1wDbAAHWANsA2gAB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AV4BXQECWgFbAV8BAloBXwFeAQJbAVgBXAECWwFcAV8BAlwBXQFhAQJcAWEBYAECXQFeAWIBAl0BYgFhAQJeAV8BYwECXgFjAWIBAl8BXAFgAQJfAWABYwECYAFhAWUBAmABZQFkAQJhAWIBZgECYQFmAWUBAmIBYwFnAQJiAWcBZgECYwFgAWQBAmMBZAFnAQJkAWUBaQECZAFpAWgBAmUBZgFqAQJlAWoBaQECZgFnAWsBAmYBawFqAQJnAWQBaAECZwFoAWsBAmgBaQFtAQJoAW0BbAECaQFqAW4BAmkBbgFtAQJqAWsBbwECagFvAW4BAmsBaAFsAQJrAWwBbwECbAFtAXEBAmwBcQFwAQJtAW4BcgECbQFyAXEBAm4BbwFzAQJuAXMBcgECbwFsAXABAm8BcAFzAQJwAXEBdQECcAF1AXQBAnEBcgF2AQJxAXYBdQECcgFzAXcBAnIBdwF2AQJzAXABdAECcwF0AXcBAnQBdQF5AQJ0AXkBeAECdQF2AXoBAnUBegF5AQJ2AXcBewECdgF7AXoBAncBdAF4AQJ3AXgBewECeAF5AX0BAngBfQF8AQJ5AXoBfgECeQF+AX0BAnoBewF/AQJ6AX8BfgECewF4AXwBAnsBfAF/AQJ8AX0BgQECfAGBAYABAn0BfgGCAQJ9AYIBgQECfgF/AYMBAn4BgwGCAQJ/AXwBgAECfwGAAYMBAoABgQGFAQKAAYUBhAECgQGCAYYBAoEBhgGFAQKCAYMBhwECggGHAYYBAoMBgAGEAQKDAYQBhwEChAGFAYkBAoQBiQGIAQKFAYYBigEChQGKAYkBAoYBhwGLAQKGAYsBigEChwGEAYgBAocBiAGLAQKIAYkBjQECiAGNAYwBAokBigGOAQKJAY4BjQECigGLAY8BAooBjwGOAQKLAYgBjAECiwGMAY8BAowBjQGRAQKMAZEBkAECjQGOAZIBAo0BkgGRAQKOAY8BkwECjgGTAZIBAo8BjAGQAQKPAZABkwECkAGRAZUBApABlQGUAQKRAZIBlgECkQGWAZUBApIBkwGXAQKSAZcBlgECkwGQAZQBApMBlAGXAQKUAZUBmQEClAGZAZgBApUBlgGaAQKVAZoBmQEClgGXAZsBApYBmwGaAQKXAZQBmAEClwGYAZsBApgBmQGdAQKYAZ0BnAECmQGaAZ4BApkBngGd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AmICBF8CXAJgAgRfAmACYwIEYAJhAmUCBGACZQJkAgRhAmICZgIEYQJmAmUCBGICYwJnAgRiAmcCZgIEYwJgAmQCBGMCZAJnAgRkAmUCaQIEZAJpAmgCBGUCZgJqAgRlAmoCaQIEZgJnAmsCBGYCawJqAgRnAmQCaAIEZwJoAmsCBGgCaQJtAgRoAm0CbAIEaQJqAm4CBGkCbgJtAgRqAmsCbwIEagJvAm4CBGsCaAJsAgRrAmwCbwIEbAJtAnECBGwCcQJwAgRtAm4CcgIEbQJyAnECBG4CbwJzAgRuAnMCcgIEbwJsAnACBG8CcAJzAgRwAnECdQIEcAJ1AnQCBHECcgJ2AgRxAnYCdQIEcgJzAncCBHICdwJ2AgRzAnACdAIEcwJ0AncCBHQCdQJ5AgR0AnkCeAIEdQJ2AnoCBHUCegJ5AgR2AncCewIEdgJ7AnoCBHcCdAJ4AgR3AngCewIEeAJ5An0CBHgCfQJ8AgR5AnoCfgIEeQJ+An0CBHoCewJ/AgR6An8CfgIEewJ4AnwCBHsCfAJ/AgR8An0CgQIEfAKBAoACBH0CfgKCAgR9AoICgQIEfgJ/AoMCBH4CgwKCAgR/AnwCgAIEfwKAAoMCBIACgQKFAgSAAoUChAIEgQKCAoYCBIEChgKFAgSCAoMChwIEggKHAoYCBIMCgAKEAgSDAoQChwIEhAKFAokCBIQCiQKIAgSFAoYCigIEhQKKAokCBIYChwKLAgSGAosCigIEhwKEAogCBIcCiAKLAgSIAokCjQIEiAKNAowCBIkCigKOAgSJAo4CjQIEigKLAo8CBIoCjwKOAgSLAogCjAIEiwKMAo8CBIwCjQKRAgSMApECkAIEjQKOApICBI0CkgKRAgSOAo8CkwIEjgKTApICBI8CjAKQAgSPApACkwIEkAKRApUCBJAClQKUAgSRApIClgIEkQKWApUCBJICkwKXAgSSApcClgIEkwKQApQCBJMClAKXAgSUApUCmQIElAKZApgCBJUClgKaAgSVApoCmQIElgKXApsCBJYCmwKaAgSXApQCmAIElwKYApsCBJgCmQKdAgSYAp0CnAIEmQKaAp4CBJkCngKdAgSaApsCnwIEmgKfAp4CBJsCmAKcAgSbApwCnwIEnAKdAqECBJwCoQKgAgSdAp4CogIEnQKiAqECBJ4CnwKjAgSeAqMCogIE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AwViA2MDZwMFYgNnA2YDBWMDYANkAwVjA2QDZwMFZANlA2kDBWQDaQNoAwVlA2YDagMFZQNqA2kDBWYDZwNrAwVmA2sDagMFZwNkA2gDBWcDaANrAwVoA2kDbQMFaANtA2wDBWkDagNuAwVpA24DbQMFagNrA28DBWoDbwNuAwVrA2gDbAMFawNsA28DBWwDbQNxAwVsA3EDcAMFbQNuA3IDBW0DcgNxAwVuA28DcwMFbgNzA3IDBW8DbANwAwVvA3ADcwMFcANxA3UDBXADdQN0AwVxA3IDdgMFcQN2A3UDBXIDcwN3AwVyA3cDdgMFcwNwA3QDBXMDdAN3AwV4A3sDegMGeAN6A3kDBgsECAQJBAYLBAkECgQGeAN5A30DBngDfQN8AwZ5A3oDfgMGeQN+A30DBnoDewN/AwZ6A38DfgMGewN4A3wDBnsDfAN/AwZ8A30DgQMGfAOBA4ADBn0DfgOCAwZ9A4IDgQMGfgN/A4MDBn4DgwOCAwZ/A3wDgAMGfwOAA4MDBoADgQOFAwaAA4UDhAMGgQOCA4YDBoEDhgOFAwaCA4MDhwMGggOHA4YDBoMDgAOEAwaDA4QDhwMGhAOFA4kDBoQDiQOIAwaFA4YDigMGhQOKA4kDBoYDhwOLAwaGA4sDigMGhwOEA4gDBocDiAOLAwaIA4kDjQMGiAONA4wDBokDigOOAwaJA44DjQMGigOLA48DBooDjwOOAwaLA4gDjAMGiwOMA48DBowDjQORAwaMA5EDkAMGjQOOA5IDBo0DkgORAwaOA48DkwMGjgOTA5IDBo8DjAOQAwaPA5ADkwMGkAORA5UDBpADlQOUAwaRA5IDlgMGkQOWA5UDBpIDkwOXAwaSA5cDlgMGkwOQA5QDBpMDlAOXAwaUA5UDmQMGlAOZA5gDBpUDlgOaAwaVA5oDmQMGlgOXA5sDBpYDmwOaAwaXA5QDmAMGlwOYA5sDBpgDmQOdAwaYA50DnAMGmQOaA54DBpkDngOdAwaaA5sDnwMGmgOfA54DBpsDmAOcAwabA5wDnwMGnAOdA6EDBpwDoQOgAwadA54DogMGnQOiA6EDBp4DnwOjAwaeA6MDogMGnwOcA6ADBp8DoAOjAwagA6EDpQMGoAOlA6QDBqEDogOmAwahA6YDpQMGogOjA6cDBqIDpwOmAwajA6ADpAMGowOkA6cDBqQDpQOpAwakA6kDqAMGpQOmA6oDBqUDqgOpAwamA6cDqwMGpgOrA6oDBqcDpAOoAwanA6gDqwMGqAOpA60DBqgDrQOsAwapA6oDrgMGqQOuA60DBqoDqwOvAwaqA68DrgMGqwOoA6wDBqsDrAOvAwasA60DsQMGrAOxA7ADBq0DrgOyAwatA7IDsQMGrgOvA7MDBq4DswOyAwavA6wDsAMGrwOwA7MDBrADsQO1AwawA7UDtAMGsQOyA7YDBrEDtgO1AwayA7MDtwMGsgO3A7YDBrMDsAO0AwazA7QDtwMGtAO1A7kDBrQDuQO4Awa1A7YDugMGtQO6A7kDBrYDtwO7Awa2A7sDugMGtwO0A7gDBrcDuAO7Awa4A7kDvQMGuAO9A7wDBrkDugO+Awa5A74DvQMGugO7A78DBroDvwO+Awa7A7gDvAMGuwO8A78DBrwDvQPBAwa8A8EDwAMGvQO+A8IDBr0DwgPBAwa+A78DwwMGvgPDA8IDBr8DvAPAAwa/A8ADwwMGwAPBA8UDBsADxQPEAwbBA8IDxgMGwQPGA8UDBsIDwwPHAwbCA8cDxgMGwwPAA8QDBsMDxAPHAwbEA8UDyQMGxAPJA8gDBsUDxgPKAwbFA8oDyQMGxgPHA8sDBsYDywPKAwbHA8QDyAMGxwPIA8sDBsgDyQPNAwbIA80DzAMGyQPKA84DBskDzgPNAwbKA8sDzwMGygPPA84DBssDyAPMAwbLA8wDzwMGzAPNA9EDBswD0QPQAwbNA84D0gMGzQPSA9EDBs4DzwPTAwbOA9MD0gMGzwPMA9ADBs8D0APTAwbQA9ED1QMG0APVA9QDBtED0gPWAwbRA9YD1QMG0gPTA9cDBtID1wPWAwbTA9AD1AMG0wPUA9cDBtQD1QPZAwbUA9kD2AMG1QPWA9oDBtUD2gPZAwbWA9cD2wMG1gPbA9oDBtcD1APYAwbXA9gD2wMG2APZA90DBtgD3QPcAwbZA9oD3gMG2QPeA90DBtoD2wPfAwbaA98D3gMG2wPYA9wDBtsD3APfAwbcA90D4QMG3APhA+ADBt0D3gPiAwbdA+ID4QMG3gPfA+MDBt4D4wPiAwbfA9wD4AMG3wPgA+MDBuAD4QPlAwbgA+UD5AMG4QPiA+YDBuED5gPlAwbiA+MD5wMG4gPnA+YDBuMD4APkAwbjA+QD5wMG5APlA+kDBuQD6QPoAwblA+YD6gMG5QPqA+kDBuYD5wPrAwbmA+sD6gMG5wPkA+gDBucD6APrAwboA+kD7QMG6APtA+wDBukD6gPuAwbpA+4D7QMG6gPrA+8DBuoD7wPuAwbrA+gD7AMG6wPsA+8DBuwD7QPxAwbsA/ED8AMG7QPuA/IDBu0D8gPxAwbuA+8D8wMG7gPzA/IDBu8D7APwAwbvA/AD8wMG8APxA/UDBvAD9QP0AwbxA/ID9gMG8QP2A/UDBvID8wP3AwbyA/cD9gMG8wPwA/QDBvMD9AP3Awb0A/UD+QMG9AP5A/gDBvUD9gP6Awb1A/oD+QMG9gP3A/sDBvYD+wP6Awb3A/QD+AMG9wP4A/sDBvgD+QP9Awb4A/0D/AMG+QP6A/4DBvkD/gP9Awb6A/sD/wMG+gP/A/4DBvsD+AP8Awb7A/wD/wMG/AP9AwEEBvwDAQQABAb9A/4DAgQG/QMCBAEEBv4D/wMDBAb+AwMEAgQG/wP8AwAEBv8DAAQDBAYABAEEBQQGAAQFBAQEBgEEAgQGBAYBBAYEBQQGAgQDBAcEBgIEBwQGBAYDBAAEBAQGAwQEBAcEBgQEBQQJBAYEBAkECAQGBQQGBAoEBgUECgQJBAYGBAcECwQGBgQLBAoEBgcEBAQIBAYHBAgECwQGDAQPBA4EBwwEDgQNBAefBJwEnQQHnwSdBJ4EBwwEDQQRBAcMBBEEEAQHDQQOBBIEBw0EEgQRBAcOBA8EEwQHDgQTBBIEBw8EDAQQBAcPBBAEEwQHEAQRBBUEBxAEFQQUBAcRBBIEFgQHEQQWBBUEBxIEEwQXBAcSBBcEFgQHEwQQBBQEBxMEFAQXBAcUBBUEGQQHFAQZBBgEBxUEFgQaBAcVBBoEGQQHFgQXBBsEBxYEGwQaBAcXBBQEGAQHFwQYBBsEBxgEGQQdBAcYBB0EHAQHGQQaBB4EBxkEHgQdBAcaBBsEHwQHGgQfBB4EBxsEGAQcBAcbBBwEHwQHHAQdBCEEBxwEIQQgBAcdBB4EIgQHHQQiBCEEBx4EHwQjBAceBCMEIgQHHwQcBCAEBx8EIAQjBAcgBCEEJQQHIAQlBCQEByEEIgQmBAchBCYEJQQHIgQjBCcEByIEJwQmBAcjBCAEJAQHIwQkBCcEByQEJQQpBAckBCkEKAQHJQQmBCoEByUEKgQpBAcmBCcEKwQHJgQrBCoEBycEJAQoBAcnBCgEKwQHKAQpBC0EBygELQQsBAcpBCoELgQHKQQuBC0EByoEKwQvBAcqBC8ELgQHKwQoBCwEBysELAQvBAcsBC0EMQQHLAQxBDAEBy0ELgQyBActBDIEMQQHLgQvBDMEBy4EMwQyBAcvBCwEMAQHLwQwBDMEBzAEMQQ1BAcwBDUENAQHMQQyBDYEBzEENgQ1BAcyBDMENwQHMgQ3BDYEBzMEMAQ0BAczBDQENwQHNAQ1BDkEBzQEOQQ4BAc1BDYEOgQHNQQ6BDkEBzYENwQ7BAc2BDsEOgQHNwQ0BDgEBzcEOAQ7BAc4BDkEPQQHOAQ9BDwEBzkEOgQ+BAc5BD4EPQQHOgQ7BD8EBzoEPwQ+BAc7BDgEPAQHOwQ8BD8EBzwEPQRBBAc8BEEEQAQHPQQ+BEIEBz0EQgRBBAc+BD8EQwQHPgRDBEIEBz8EPARABAc/BEAEQwQHQARBBEUEB0AERQREBAdBBEIERgQHQQRGBEUEB0IEQwRHBAdCBEcERgQHQwRABEQEB0MERARHBAdEBEUESQQHRARJBEgEB0UERgRKBAdFBEoESQQHRgRHBEsEB0YESwRKBAdHBEQESAQHRwRIBEsEB0gESQRNBAdIBE0ETAQHSQRKBE4EB0kETgRNBAdKBEsETwQHSgRPBE4EB0sESARMBAdLBEwETwQHTARNBFEEB0wEUQRQBAdNBE4EUgQHTQRSBFEEB04ETwRTBAdOBFMEUgQHTwRMBFAEB08EUARTBAdQBFEEVQQHUARVBFQEB1EEUgRWBAdRBFYEVQQHUgRTBFcEB1IEVwRWBAdTBFAEVAQHUwRUBFcEB1QEVQRZBAdUBFkEWAQHVQRWBFoEB1UEWgRZBAdWBFcEWwQHVgRbBFoEB1cEVARYBAdXBFgEWwQHWARZBF0EB1gEXQRcBAdZBFoEXgQHWQReBF0EB1oEWwRfBAdaBF8EXgQHWwRYBFwEB1sEXARfBAdcBF0EYQQHXARhBGAEB10EXgRiBAddBGIEYQQHXgRfBGMEB14EYwRiBAdfBFwEYAQHXwRgBGMEB2AEYQRlBAdgBGUEZAQHYQRiBGYEB2EEZgRlBAdiBGMEZwQHYgRnBGYEB2MEYARkBAdjBGQEZwQHZARlBGkEB2QEaQRoBAdlBGYEagQHZQRqBGkEB2YEZwRrBAdmBGsEagQHZwRkBGgEB2cEaARrBAdoBGkEbQQHaARtBGwEB2kEagRuBAdpBG4EbQQHagRrBG8EB2oEbwRuBAdrBGgEbAQHawRsBG8EB2wEbQRxBAdsBHEEcAQHbQRuBHIEB20EcgRxBAduBG8EcwQHbgRzBHIEB28EbARwBAdvBHAEcwQHcARxBHUEB3AEdQR0BAdxBHIEdgQHcQR2BHUEB3IEcwR3BAdyBHcEdgQHcwRwBHQEB3MEdAR3BAd0BHUEeQQHdAR5BHgEB3UEdgR6BAd1BHoEeQQHdgR3BHsEB3YEewR6BAd3BHQEeAQHdwR4BHsEB3gEeQR9BAd4BH0EfAQHeQR6BH4EB3kEfgR9BAd6BHsEfwQHegR/BH4EB3sEeAR8BAd7BHwEfwQHfAR9BIEEB3wEgQSABAd9BH4EggQHfQSCBIEEB34EfwSDBAd+BIMEggQHfwR8BIAEB38EgASDBAeABIEEhQQHgASFBIQEB4EEggSGBAeBBIYEhQQHggSDBIcEB4IEhwSGBAeDBIAEhAQHgwSEBIcEB4QEhQSJBAeEBIkEiAQHhQSGBIoEB4UEigSJBAeGBIcEiwQHhgSLBIoEB4cEhASIBAeHBIgEiwQHiASJBI0EB4gEjQSMBAeJBIoEjgQHiQSOBI0EB4oEiwSPBAeKBI8EjgQHiwSIBIwEB4sEjASPBAeMBI0EkQQHjASRBJAEB40EjgSSBAeNBJIEkQQHjgSPBJMEB44EkwSSBAePBIwEkAQHjwSQBJMEB5AEkQSVBAeQBJUElAQHkQSSBJYEB5EElgSVBAeSBJMElwQHkgSXBJYEB5MEkASUBAeTBJQElwQHlASVBJkEB5QEmQSYBAeVBJYEmgQHlQSaBJkEB5YElwSbBAeWBJsEmgQHlwSUBJgEB5cEmASbBAeYBJkEnQQHmASdBJwEB5kEmgSeBAeZBJ4EnQQHmgSbBJ8EB5oEnwSeBAebBJgEnAQHmwScBJ8EB6AEowSiBAigBKIEoQQIMwUwBTEFCDMFMQUyBQigBKEEpQQIoASlBKQECKEEogSmBAihBKYEpQQIogSjBKcECKIEpwSmBAijBKAEpAQIowSkBKcECKQEpQSpBAikBKkEqAQIpQSmBKoECKUEqgSpBAimBKcEqwQIpgSrBKoECKcEpASoBAinBKgEqwQIqASpBK0ECKgErQSsBAipBKoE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egV7BQl0BXsFdQUJdQV7BXYFCXUFdgVwBQmBBXwFfQUJfQV+BX8FCX8FgAWBBQl9BX8FgQUJggWHBYYFCYYFhQWEBQmEBYMFggUJhgWEBYIFCXwFggWDBQl8BYMFfQUJfQWDBYQFCX0FhAV+BQl+BYQFhQUJfgWFBX8FCX8FhQWGBQl/BYYFgAUJgAWGBYcFCYAFhwWBBQmBBYcFggUJgQWCBXwFCY0FiAWJBQmJBYoFiwUJiwWMBY0FCYkFiwWNBQmOBZMFkgUJkgWRBZAFCZAFjwWOBQmSBZAFjgUJiAWOBY8FCYgFjwWJBQmJBY8FkAUJiQWQBYoFCYoFkAWRBQmKBZEFiwUJiwWRBZIFCYsFkgWMBQmMBZIFkwUJjAWTBY0FCY0FkwWOBQmNBY4FiAUJmQWUBZUFCZUFlgWXBQmXBZgFmQUJlQWXBZkFCZoFnwWeBQmeBZ0FnAUJnAWbBZoFCZ4FnAWaBQmUBZoFmwUJlAWbBZUFCZUFmwWcBQmVBZwFlgUJlgWcBZ0FCZYFnQWXBQmXBZ0FngUJlwWeBZgFCZgFngWfBQmYBZ8FmQUJmQWfBZoFCZkFmgWUBQmlBaAFoQUJoQWiBaMFCaMFpAWlBQmhBaMFpQUJpgWrBaoFCaoFqQWoBQmoBacFpgUJqgWoBaYFCaAFpgWnBQmgBacFoQUJoQWnBagFCaEFqAWiBQmiBagFqQUJogWpBaMFCaMFqQWqBQmjBaoFpAUJpAWqBasFCaQFqwWlBQmlBasFpgUJpQWmBaAFCbEFrAWtBQmtBa4FrwUJrwWwBbEFCa0FrwWxBQmyBbcFtgUJtgW1BbQFCbQFswWyBQm2BbQFsgUJrAWyBbMFCawFswWtBQmtBbMFtAUJrQW0Ba4FCa4FtAW1BQmuBbUFrwUJrwW1BbYFCa8FtgWwBQmwBbYFtwUJsAW3BbEFCbEFtwWyBQmxBbIFrAUJvQW4BbkFCbkFugW7BQm7BbwFvQUJuQW7Bb0FCb4FwwXCBQnCBcEFwAUJwAW/Bb4FCcIFwAW+BQm4Bb4FvwUJuAW/BbkFCbkFvwXABQm5BcAFugUJugXABcEFCboFwQW7BQm7BcEFwgUJuwXCBbwFCbwFwgXDBQm8BcMFvQUJvQXDBb4FCb0FvgW4BQnJBcQFxQUJxQXGBccFCccFyAXJBQnFBccFyQUJygXPBc4FCc4FzQXMBQnMBcsFygUJzgXMBcoFCcQFygXLBQnEBcsFxQUJxQXLBcwFCcUFzAXGBQnGBcwFzQUJxgXNBccFCccFzQXOBQnHBc4FyAUJyAXOBc8FCcgFzwXJBQnJBc8FygUJyQXKBcQFCdUF0AXRBQnRBdIF0wUJ0wXUBdUFCdEF0wXVBQnWBdsF2gUJ2gXZBdgFCdgF1wXWBQnaBdgF1gUJ0AXWBdcFCdAF1wXRBQnRBdcF2AUJ0QXYBdIFCdIF2AXZBQnSBdkF0wUJ0wXZBdoFCdMF2gXUBQnUBdoF2wUJ1AXbBdUFCdUF2wXWBQnVBdYF0AUJ4QXcBd0FCd0F3gXfBQnfBeAF4QUJ3QXfBeEFCeIF5wXmBQnmBeUF5AUJ5AXjBeIFCeYF5AXiBQncBeIF4wUJ3AXjBd0FCd0F4wXkBQndBeQF3gUJ3gXkBeUFCd4F5QXfBQnfBeUF5gUJ3wXmBeAFCeAF5gXnBQngBecF4QUJ4QXnBeIFCeEF4gXcBQntBegF6QUJ6QXqBesFCesF7AXtBQnpBesF7QUJ7gXzBfIFCfIF8QXwBQnwBe8F7gUJ8gXwBe4FCegF7gXvBQnoBe8F6QUJ6QXvBfAFCekF8AXqBQnqBfAF8QUJ6gXxBesFCesF8QXyBQnrBfIF7AUJ7AXyBfMFCewF8wXtBQntBfMF7gUJ7QXuBegFCfkF9AX1BQn1BfYF9wUJ9wX4BfkFCfUF9wX5BQn6Bf8F/gUJ/gX9BfwFCfwF+wX6BQn+BfwF+gUJ9AX6BfsFCfQF+wX1BQn1BfsF/AUJ9QX8BfYFCfYF/AX9BQn2Bf0F9wUJ9wX9Bf4FCfcF/gX4BQn4Bf4F/wUJ+AX/BfkFCfkF/wX6BQn5BfoF9AUJBQYABgEGCQEGAgYDBgkDBgQGBQYJAQYDBgUGCQYGCwYKBgkKBgkGCAYJCAYHBgYGCQoGCAYGBgkABgYGBwYJAAYHBgEGCQEGBwYIBgkBBggGAgYJAgYIBgkGCQIGCQYDBgkDBgkGCgYJAwYKBgQGCQQGCgYLBgkEBgsGBQYJBQYLBgYGCQUGBgYABgkRBgwGDQYJDQYOBg8GCQ8GEAYRBgkNBg8GEQYJEgYXBhYGCRYGFQYUBgkUBhMGEgYJFgYUBhIGCQwGEgYTBgkMBhMGDQYJDQYTBhQGCQ0GFAYOBgkOBhQGFQYJDgYVBg8GCQ8GFQYWBgkPBhYGEAYJEAYWBhcGCRAGFwYRBgkRBhcGEgYJEQYSBgwGCRgGGQYaBgobBhwGHQYKHgYfBiAGCiEGIgYjBgo8Bz0HPgcKPwdAB0EHCkIHQwdEBwpFB0YHRwcKGgYiBiEGChoGIQYYBgoZBhsGHQYKGQYdBhoGChwGHgYgBgocBiAGHQYKHwYjBiIGCh8GIgYgBgo8B0UHRwcKPAdHBz0HCkQHRwdGBwpEB0YHQgcKQQdEB0MHCkEHQwc/Bwo9B0EHQAcKPQdABz4HChgGJAYlBgoYBiUGGQYKGwYmBicGChsGJwYcBgoeBigGKQYKHgYpBh8GCiMGKgYrBgojBisGIQYKJAYsBi0GCiQGLQYlBgomBi4GLwYKJgYvBicGCigGMAYxBgooBjEGKQYKKgYyBjMGCioGMwYrBgosBjQGNQYKLAY1Bi0GCi4GNgY3BgouBjcGLwYKMAY4BjkGCjAGOQYxBgoyBjoGOwYKMgY7BjMGCjQGPAY9Bgo0Bj0GNQYKNgY+Bj8GCjYGPwY3Bgo4BkAGQQYKOAZBBjkGCjoGQgZDBgo6BkMGOwYKPAZEBkUGCjwGRQY9Bgo+BkYGRwYKPgZHBj8GCkAGSAZJBgpABkkGQQYKQgZKBksGCkIGSwZDBgpEBkwGTQYKRAZNBkUGCkYGTgZPBgpGBk8GRwYKSAZQBlEGCkgGUQZJBgpKBlIGUwYKSgZTBksGCkwGVAZVBgpMBlUGTQYKTgZWBlcGCk4GVwZPBgpQBlgGWQYKUAZZBlEGClIGWgZbBgpSBlsGUwYKVAZcBl0GClQGXQZVBgpWBl4GXwYKVgZfBlcGClgGYAZhBgpYBmEGWQYKWgZiBmMGCloGYwZbBgpcBmQGZQYKXAZlBl0GCl4GZgZnBgpeBmcGXwYKYAZoBmkGCmAGaQZhBgpiBmoGawYKYgZrBmMGCmQGbAZtBgpkBm0GZQYKZgZuBm8GCmYGbwZnBgpoBnAGcQYKaAZxBmkGCmoGcgZzBgpqBnMGawYKbAZ0BnUGCmwGdQZtBgpuBnYGdwYKbgZ3Bm8GCnAGeAZ5BgpwBnkGcQYKcgZ6BnsGCnIGewZzBgp0BnwGfQYKdAZ9BnUGCnYGfgZ/Bgp2Bn8GdwYKeAaABoEGCngGgQZ5Bgp6BoIGgwYKegaDBnsGCnwGhAaFBgp8BoUGfQYKfgaGBocGCn4GhwZ/BgqABogGiQYKgAaJBoEGCoIGigaLBgqCBosGgwYKhAaMBo0GCoQGjQaFBgqGBo4GjwYKhgaPBocGCogGkAaRBgqIBpEGiQYKigaSBpMGCooGkwaLBgqMBpQGlQYKjAaVBo0GCo4GlgaXBgqOBpcGjwYKkAaYBpkGCpAGmQaRBgqSBpoGmwYKkgabBpMGCpQGnAadBgqUBp0GlQYKlgaeBp8GCpYGnwaXBgqYBqAGoQYKmAahBpkGCpoGogajBgqaBqMGmwYKnAakBqUGCpwGpQadBgqeBqYGpwYKnganBp8GCqAGqAapBgqgBqkGoQYKogaqBqsGCqIGqwajBgqkBqwGrQYKpAatBqUGCqYGrgavBgqmBq8GpwYKqAawBrEGCqgGsQapBgqqBrIGswYKqgazBqsGCqwGtAa1BgqsBrUGrQYKrga2BrcGCq4GtwavBgqwBrgGuQYKsAa5BrEGCrIGuga7BgqyBrsGswYKtAa8Br0GCrQGvQa1Bgq2Br4GvwYKtga/BrcGCrgGwAbBBgq4BsEGuQYKugbCBsMGCroGwwa7Bgq8BsQGxQYKvAbFBr0GCr4GxgbHBgq+BscGvwYKwAbIBskGCsAGyQbBBgrCBsoGywYKwgbLBsMGCsQGzAbNBgrEBs0GxQYKxgbOBs8GCsYGzwbHBgrIBtAG0QYKyAbRBskGCsoG0gbTBgrKBtMGywYKzAbUBtUGCswG1QbNBgrOBtYG1wYKzgbXBs8GCtAG2AbZBgrQBtkG0QYK0gbaBtsGCtIG2wbTBgrUBtwG3QYK1AbdBtUGCtYG3gbfBgrWBt8G1wYK2AbgBuEGCtgG4QbZBgraBuIG4wYK2gbjBtsGCtwG5AblBgrcBuUG3QYK3gbmBucGCt4G5wbfBgrgBugG6QYK4AbpBuEGCuIG6gbrBgriBusG4wYK5AbsBu0GCuQG7QblBgrmBu4G7wYK5gbvBucGCugG8AbxBgroBvEG6QYK6gbyBvMGCuoG8wbrBgrsBvQG9QYK7Ab1Bu0GCu4G9gb3BgruBvcG7wYK8Ab4BvkGCvAG+QbxBgryBvoG+wYK8gb7BvMGCvQG/Ab9Bgr0Bv0G9QYK9gb+Bv8GCvYG/wb3Bgr4BgAHAQcK+AYBB/kGCvoGAgcDBwr6BgMH+wYK/AYEBwUHCvwGBQf9Bgr+BgYHBwcK/gYHB/8GCgAHCAcJBwoABwkHAQcKAgcKBwsHCgIHCwcDBwoEBwwHDQcKBAcNBwUHCgYHDgcPBwoGBw8HBwcKCAcQBxEHCggHEQcJBwoKBxIHEwcKCgcTBwsHCgwHFAcVBwoMBxUHDQcKDgcWBxcHCg4HFwcPBwoQBxgHGQcKEAcZBxEHChIHGgcbBwoSBxsHEwcKFAccBx0HChQHHQcVBwoWBx4HHwcKFgcfBxcHChgHIAchBwoYByEHGQcKGgciByMHChoHIwcbBwocByQHJQcKHAclBx0HCh4HJgcnBwoeBycHHwcKIAcoBykHCiAHKQchBwoiByoHKwcKIgcrByMHCiQHLActBwokBy0HJQcKJgcuBy8HCiYHLwcnBwooBzAHMQcKKAcxBykHCioHMgczBwoqBzMHKwcKLAc0BzUHCiwHNQctBwouBzYHNwcKLgc3By8HCjAHOAc5BwowBzkHMQcKMgc6BzsHCjIHOwczBwo0BzwHPgcKNAc+BzUHCjYHQAc/Bwo2Bz8HNwcKOAdDB0IHCjgHQgc5Bwo6B0YHRQcKOgdFBzsHCiEGKwYkBgohBiQGGAYKGgYdBiAGChoGIAYiBgoZBiUGJgYKGQYmBhsGChwGJwYoBgocBigGHgYKHwYpBioGCh8GKgYjBgorBjMGLAYKKwYsBiQGCiUGLQYuBgolBi4GJgYKJwYvBjAGCicGMAYoBgopBjEGMgYKKQYyBioGCjMGOwY0BgozBjQGLAYKLQY1BjYGCi0GNgYuBgovBjcGOAYKLwY4BjAGCjEGOQY6BgoxBjoGMgYKOwZDBjwGCjsGPAY0Bgo1Bj0GPgYKNQY+BjYGCjcGPwZABgo3BkAGOAYKOQZBBkIGCjkGQgY6BgpDBksGRAYKQwZEBjwGCj0GRQZGBgo9BkYGPgYKPwZHBkgGCj8GSAZABgpBBkkGSgYKQQZKBkIGCksGUwZMBgpLBkwGRAYKRQZNBk4GCkUGTgZGBgpHBk8GUAYKRwZQBkgGCkkGUQZSBgpJBlIGSgYKUwZbBlQGClMGVAZMBgpNBlUGVgYKTQZWBk4GCk8GVwZYBgpPBlgGUAYKUQZZBloGClEGWgZSBgpbBmMGXAYKWwZcBlQGClUGXQZeBgpVBl4GVgYKVwZfBmAGClcGYAZYBgpZBmEGYgYKWQZiBloGCmMGawZkBgpjBmQGXAYKXQZlBmYGCl0GZgZeBgpfBmcGaAYKXwZoBmAGCmEGaQZqBgphBmoGYgYKawZzBmwGCmsGbAZkBgplBm0GbgYKZQZuBmYGCmcGbwZwBgpnBnAGaAYKaQZxBnIGCmkGcgZqBgpzBnsGdAYKcwZ0BmwGCm0GdQZ2BgptBnYGbgYKbwZ3BngGCm8GeAZwBgpxBnkGegYKcQZ6BnIGCnsGgwZ8Bgp7BnwGdAYKdQZ9Bn4GCnUGfgZ2Bgp3Bn8GgAYKdwaABngGCnkGgQaCBgp5BoIGegYKgwaLBoQGCoMGhAZ8Bgp9BoUGhgYKfQaGBn4GCn8GhwaIBgp/BogGgAYKgQaJBooGCoEGigaCBgqLBpMGjAYKiwaMBoQGCoUGjQaOBgqFBo4GhgYKhwaPBpAGCocGkAaIBgqJBpEGkgYKiQaSBooGCpMGmwaUBgqTBpQGjAYKjQaVBpYGCo0GlgaOBgqPBpcGmAYKjwaYBpAGCpEGmQaaBgqRBpoGkgYKmwajBpwGCpsGnAaUBgqVBp0GngYKlQaeBpYGCpcGnwagBgqXBqAGmAYKmQahBqIGCpkGogaaBgqjBqsGpAYKowakBpwGCp0GpQamBgqdBqYGngYKnwanBqgGCp8GqAagBgqhBqkGqgYKoQaqBqIGCqsGswasBgqrBqwGpAYKpQatBq4GCqUGrgamBgqnBq8GsAYKpwawBqgGCqkGsQayBgqpBrIGqgYKswa7BrQGCrMGtAasBgqtBrUGtgYKrQa2Bq4GCq8Gtwa4BgqvBrgGsAYKsQa5BroGCrEGugayBgq7BsMGvAYKuwa8BrQGCrUGvQa+Bgq1Br4GtgYKtwa/BsAGCrcGwAa4Bgq5BsEGwgYKuQbCBroGCsMGywbEBgrDBsQGvAYKvQbFBsYGCr0Gxga+Bgq/BscGyAYKvwbIBsAGCsEGyQbKBgrBBsoGwgYKywbTBswGCssGzAbEBgrFBs0GzgYKxQbOBsYGCscGzwbQBgrHBtAGyAYKyQbRBtIGCskG0gbKBgrTBtsG1AYK0wbUBswGCs0G1QbWBgrNBtYGzgYKzwbXBtgGCs8G2AbQBgrRBtkG2gYK0QbaBtIGCtsG4wbcBgrbBtwG1AYK1QbdBt4GCtUG3gbWBgrXBt8G4AYK1wbgBtgGCtkG4QbiBgrZBuIG2gYK4wbrBuQGCuMG5AbcBgrdBuUG5gYK3QbmBt4GCt8G5wboBgrfBugG4AYK4QbpBuoGCuEG6gbiBgrrBvMG7AYK6wbsBuQGCuUG7QbuBgrlBu4G5gYK5wbvBvAGCucG8AboBgrpBvEG8gYK6QbyBuoGCvMG+wb0BgrzBvQG7AYK7Qb1BvYGCu0G9gbuBgrvBvcG+AYK7wb4BvAGCvEG+Qb6BgrxBvoG8gYK+wYDB/wGCvsG/Ab0Bgr1Bv0G/gYK9Qb+BvYGCvcG/wYABwr3BgAH+AYK+QYBBwIHCvkGAgf6BgoDBwsHBAcKAwcEB/wGCv0GBQcGBwr9BgYH/gYK/wYHBwgHCv8GCAcABwoBBwkHCgcKAQcKBwIHCgsHEwcMBwoLBwwHBAcKBQcNBw4HCgUHDgcGBwoHBw8HEAcKBwcQBwgHCgkHEQcSBwoJBxIHCgcKEwcbBxQHChMHFAcMBwoNBxUHFgcKDQcWBw4HCg8HFwcYBwoPBxgHEAcKEQcZBxoHChEHGgcSBwobByMHHAcKGwccBxQHChUHHQceBwoVBx4HFgcKFwcfByAHChcHIAcYBwoZByEHIgcKGQciBxoHCiMHKwckBwojByQHHAcKHQclByYHCh0HJgceBwofBycHKAcKHwcoByAHCiEHKQcqBwohByoHIgcKKwczBywHCisHLAckBwolBy0HLgcKJQcuByYHCicHLwcwBwonBzAHKAcKKQcxBzIHCikHMgcqBwozBzsHNAcKMwc0BywHCi0HNQc2BwotBzYHLgcKLwc3BzgHCi8HOAcwBwoxBzkHOgcKMQc6BzIHCjsHRQc8Bwo7BzwHNAcKNQc+B0AHCjUHQAc2Bwo3Bz8HQwcKNwdDBzgHCjkHQgdGBwo5B0YHOgcKRwdEB0EHCkcHQQc9BwpIB0sHSgcLSAdKB0kHC2sHaAdpBwtrB2kHagcLSAdJB00HC0gHTQdMBwtJB0oHTgcLSQdOB00HC0oHSwdPBwtKB08HTgcLSwdIB0wHC0sHTAdPBwtMB00HUQcLTAdRB1AHC00HTgdSBwtNB1IHUQcLTgdPB1MHC04HUwdSBwtPB0wHUAcLTwdQB1MHC1AHUQdVBwtQB1UHVAcLUQdSB1YHC1EHVgdVBwtSB1MHVwcLUgdXB1YHC1MHUAdUBwtTB1QHVwcLVAdVB1kHC1QHWQdYBwtVB1YHWgcLVQdaB1kHC1YHVwdbBwtWB1sHWgcLVwdUB1gHC1cHWAdbBwtYB1kHXQcLWAddB1wHC1kHWgdeBwtZB14HXQcLWgdbB18HC1oHXwdeBwtbB1gHXAcLWwdcB18HC1wHXQdhBwtcB2EHYAcLXQdeB2IHC10HYgdhBwteB18HYwcLXgdjB2IHC18HXAdgBwtfB2AHYwcLYAdhB2UHC2AHZQdkBwthB2IHZgcLYQdmB2UHC2IHYwdnBwtiB2cHZgcLYwdgB2QHC2MHZAdnBwtkB2UHaQcLZAdpB2gHC2UHZgdqBwtlB2oHaQcLZgdnB2sHC2YHawdqBwtnB2QHaAcLZwdoB2sHC2wHbwduBwtsB24HbQcLjweMB40HC48HjQeOBwtsB20HcQcLbAdxB3AHC20HbgdyBwttB3IHcQcLbgdvB3MHC24HcwdyBwtvB2wHcAcLbwdwB3MHC3AHcQd1BwtwB3UHdAcLcQdyB3YHC3EHdgd1BwtyB3MHdwcLcgd3B3YHC3MHcAd0BwtzB3QHdwcLdAd1B3kHC3QHeQd4Bwt1B3YHegcLdQd6B3kHC3YHdwd7Bwt2B3sHegcLdwd0B3gHC3cHeAd7Bwt4B3kHfQcLeAd9B3wHC3kHegd+Bwt5B34HfQcLegd7B38HC3oHfwd+Bwt7B3gHfAcLewd8B38HC3wHfQeBBwt8B4EHgAcLfQd+B4IHC30HggeBBwt+B38HgwcLfgeDB4IHC38HfAeABwt/B4AHgwcLgAeBB4UHC4AHhQeEBwuBB4IHhgcLgQeGB4UHC4IHgweHBwuCB4cHhgcLgweAB4QHC4MHhAeHBwuEB4UHiQcLhAeJB4gHC4UHhgeKBwuFB4oHiQcLhgeHB4sHC4YHiweKBwuHB4QHiAcLhweIB4sHC4gHiQeNBwuIB40HjAcLiQeKB44HC4kHjgeNBwuKB4sHjwcLigePB44HC4sHiAeMBwuLB4wHjwcLkAeTB5IHC5AHkgeRBwuzB7AHsQcLswexB7IHC5AHkQeVBwuQB5UHlAcLkQeSB5YHC5EHlgeVBwuSB5MHlwcLkgeXB5YHC5MHkAeUBwuTB5QHlwcLlAeVB5kHC5QHmQeYBwuVB5YHmgcLlQeaB5kHC5YHlwebBwuWB5sHmgcLlweUB5gHC5cHmAebBwuYB5kHnQcLmAedB5wHC5kHmgeeBwuZB54HnQcLmgebB58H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iQgLiwiJCIoIC2gIaQhtCAtoCG0IbAgLaQhqCG4IC2kIbghtCAtqCGsIbwgLaghvCG4IC2sIaAhsCAtrCGwIbwgLbAhtCHEIC2wIcQhwCAttCG4IcggLbQhyCHEIC24IbwhzCAtuCHMIcggLbwhsCHAIC28IcAhzCAtwCHEIdQgLcAh1CHQIC3EIcgh2CAtxCHYIdQgLcghzCHcIC3IIdwh2CAtzCHAIdAgLcwh0CHcIC3QIdQh5CAt0CHkIeAgLdQh2CHoIC3UIegh5CAt2CHcIewgLdgh7CHoIC3cIdAh4CAt3CHgIewgLeAh5CH0IC3gIfQh8CAt5CHoIfggLeQh+CH0IC3oIewh/CAt6CH8IfggLewh4CHwIC3sIfAh/CAt8CH0IgQgLfAiBCIAIC30IfgiCCAt9CIIIgQgLfgh/CIMIC34IgwiCCAt/CHwIgAgLfwiACIMIC4AIgQiFCAuACIUIhAgLgQiCCIYIC4EIhgiFCAuCCIMIhwgLggiHCIYIC4MIgAiECAuDCIQIhwgLhAiFCIkIC4QIiQiICAuFCIYIiggLhQiKCIkIC4YIhwiLCAuGCIsIiggLhwiECIgIC4cIiAiLCAuMCI8IjggLjAiOCI0IC68IrAitCAuvCK0IrggLjAiNCJEIC4wIkQiQCAuNCI4IkggLjQiSCJEIC44IjwiTCAuOCJMIkggLjwiMCJAIC48IkAiTCAuQCJEIlQgLkAiVCJQIC5EIkgiWCAuRCJYIlQgLkgiTCJcIC5IIlwiWCAuTCJAIlAgLkwiUCJcIC5QIlQiZCAuUCJkImAgLlQiWCJoIC5UImgiZCAuWCJcImwgLlgibCJoIC5cIlAiYCAuXCJgImwgLmAiZCJ0IC5gInQicCAuZCJoInggLmQieCJ0IC5oImwifCAuaCJ8InggLmwiYCJwIC5sInAifCAucCJ0IoQgLnAihCKAIC50IngiiCAudCKIIoQgLngifCKMIC54IowiiCAufCJwIoAgLnwigCKMIC6AIoQilCAugCKUIpAgLoQiiCKYIC6EIpgilCAuiCKMIpwgLoginCKYIC6MIoAikCAujCKQIpwgLpAilCKkIC6QIqQioCAulCKYIqggLpQiqCKkIC6YIpwirCAumCKsIqggLpwikCKgIC6cIqAirCAuoCKkIrQgLqAitCKwIC6kIqgiuCAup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DGsJeglvCQx7CXgJdQkMewl1CXEJDHwJfQl+CQ1/CYAJgQkNggmDCYQJDYUJhgmHCQ2ICYkJigkNiwmMCY0JDY4JjwmQCQ2RCZIJkwkNfgmGCYUJDX4JhQl8CQ19CX8JgQkNfQmBCX4JDYAJggmECQ2ACYQJgQkNgwmHCYYJDYMJhgmECQ2ICZEJkwkNiAmTCYkJDZAJkwmSCQ2QCZIJjgkNjQmQCY8JDY0JjwmLCQ2JCY0JjAkNiQmMCYoJDXwJiAmKCQ18CYoJfQkNfwmMCYsJDX8JiwmACQ2CCY8JjgkNggmOCYMJDYcJkgmRCQ2HCZEJhQkNhQmRCYgJDYUJiAl8CQ1+CYEJhAkNfgmECYYJDX0JigmMCQ19CYwJfwkNgAmLCY8JDYAJjwmCCQ2DCY4JkgkNgwmSCYcJDZMJkAmNCQ2TCY0JiQkNlAmVCZYJDZcJmAmZCQ2aCZsJnAkNnQmeCZ8JDaAJoQmiCQ2jCaQJpQkNpgmnCagJDakJqgmrCQ2WCZ4JnQkNlgmdCZQJDZUJlwmZCQ2VCZkJlgkNmAmaCZwJDZgJnAmZCQ2bCZ8JngkNmwmeCZwJDaAJqQmrCQ2gCasJoQkNqAmrCaoJDagJqgmmCQ2lCagJpwkNpQmnCaMJDaEJpQmkCQ2hCaQJogkNlAmgCaIJDZQJogmVCQ2XCaQJowkNlwmjCZgJDZoJpwmmCQ2aCaYJmwkNnwmqCakJDZ8JqQmdCQ2dCakJoAkNnQmgCZQJDZYJmQmcCQ2WCZwJngkNlQmiCaQJDZUJpAmXCQ2YCaMJpwkNmAmnCZoJDZsJpgmqCQ2bCaoJnwkNqwmoCaUJDasJpQmhCQ2sCa0JrgkMrwmwCbEJDLIJswm0CQy1CbYJtwkMuAm5CboJDLsJvAm9CQy+Cb8JwAkMwQnCCcMJDK4Jtgm1CQyuCbUJrAkMrQmvCbEJDK0JsQmuCQywCbIJtAkMsAm0CbEJDLMJtwm2CQyzCbYJtAkMuAnBCcMJDLgJwwm5CQzACcMJwgkMwAnCCb4JDL0JwAm/CQy9Cb8JuwkMuQm9CbwJDLkJvAm6CQysCbgJugkMrAm6Ca0JDK8JvAm7CQyvCbsJsAkMsgm/Cb4JDLIJvgmzCQy3CcIJwQkMtwnBCbUJDLUJwQm4CQy1CbgJrAkMrgmxCbQJDK4JtAm2CQytCboJvAkMrQm8Ca8JDLAJuwm/CQywCb8JsgkMswm+CcIJDLMJwgm3CQzDCcAJvQkMwwm9CbkJDMQJxQnGCQ3HCcgJyQkNygnLCcwJDc0JzgnPCQ3QCdEJ0gkN0wnUCdUJDdYJ1wnYCQ3ZCdoJ2wkNxgnOCc0JDcYJzQnECQ3FCccJyQkNxQnJCcYJDcgJygnMCQ3ICcwJyQkNywnPCc4JDcsJzgnMCQ3QCdkJ2wkN0AnbCdEJDdgJ2wnaCQ3YCdoJ1gkN1QnYCdcJDdUJ1wnTCQ3RCdUJ1AkN0QnUCdIJDcQJ0AnSCQ3ECdIJxQkNxwnUCdMJDccJ0wnICQ3KCdcJ1gkNygnWCcsJDc8J2gnZCQ3PCdkJzQkNzQnZCdAJDc0J0AnECQ3GCckJzAkNxgnMCc4JDcUJ0gnUCQ3FCdQJxwkNyAnTCdcJDcgJ1wnKCQ3LCdYJ2gkNywnaCc8JDdsJ2AnVCQ3bCdUJ0QkN3AndCd4JDd8J4AnhCQ3iCeMJ5AkN5QnmCecJDegJ6QnqCQ3rCewJ7QkN7gnvCfAJDfEJ8gnzCQ3eCeYJ5QkN3gnlCdwJDd0J3wnhCQ3dCeEJ3gkN4AniCeQJDeAJ5AnhCQ3jCecJ5gkN4wnmCeQJDegJ8QnzCQ3oCfMJ6QkN8AnzCfIJDfAJ8gnuCQ3tCfAJ7wkN7QnvCesJDekJ7QnsCQ3pCewJ6gkN3AnoCeoJDdwJ6gndCQ3fCewJ6wkN3wnrCeAJDeIJ7wnuCQ3iCe4J4wkN5wnyCfEJDecJ8QnlCQ3lCfEJ6AkN5QnoCdwJDd4J4QnkCQ3eCeQJ5gkN3QnqCewJDd0J7AnfCQ3gCesJ7wkN4AnvCeIJDeMJ7gnyCQ3jCfIJ5wkN8wnwCe0JDfMJ7QnpCQ30CfUJ9gkA9An2CfcJAIcKhgqFCgCHCoUKhAoA9An4CfkJAPQJ+Qn1CQD1CfkJ+gkA9Qn6CfYJAPYJ+gn7CQD2CfsJ9wkA9wn7CfgJAPcJ+An0CQD4CfwJ/QkA+An9CfkJAPkJ/Qn+CQD5Cf4J+gkA+gn+Cf8JAPoJ/wn7CQD7Cf8J/AkA+wn8CfgJAPwJAAoBCgD8CQEK/QkA/QkBCgIKAP0JAgr+CQD+CQIKAwoA/gkDCv8JAP8JAwoACgD/CQAK/AkAAAoECgUKAAAKBQoBCgABCgUKBgoAAQoGCgIKAAIKBgoHCgACCgcKAwoAAwoHCgQKAAMKBAoACgAECggKCQoABAoJCgUKAAUKCQoKCgAFCgoKBgoABgoKCgsKAAYKCwoHCgAHCgsKCAoABwoICgQKAAgKDAoNCgAICg0KCQoACQoNCg4KAAkKDgoKCgAKCg4KDwoACgoPCgsKAAsKDwoMCgALCgwKCAoADAoQChEKAAwKEQoNCgANChEKEgoADQoSCg4KAA4KEgoTCgAOChMKDwoADwoTChAKAA8KEAoMCgAQChQKFQoAEAoVChEKABEKFQoWCgARChYKEgoAEgoWChcKABIKFwoTCgATChcKFAoAEwoUChAKABQKGAoZCgAUChkKFQoAFQoZChoKABUKGgoWCgAWChoKGwoAFgobChcKABcKGwoYCgAXChgKFAoAGAocCh0KABgKHQoZCgAZCh0KHgoAGQoeChoKABoKHgofCgAaCh8KGwoAGwofChwKABsKHAoYCgAcCiAKIQoAHAohCh0KAB0KIQoiCgAdCiIKHgoAHgoiCiMKAB4KIwofCgAfCiMKIAoAHwogChwKACAKJAolCgAgCiUKIQoAIQolCiYKACEKJgoiCgAiCiYKJwoAIgonCiMKACMKJwokCgAjCiQKIAoAJAooCikKACQKKQolCgAlCikKKgoAJQoqCiYKACYKKgorCgAmCisKJwoAJworCigKACcKKAokCgAoCiwKLQoAKAotCikKACkKLQouCgApCi4KKgoAKgouCi8KACoKLworCgArCi8KLAoAKwosCigKACwKMAoxCgAsCjEKLQoALQoxCjIKAC0KMgouCgAuCjIKMwoALgozCi8KAC8KMwowCgAvCjAKLAoAMAo0CjUKADAKNQoxCgAxCjUKNgoAMQo2CjIKADIKNgo3CgAyCjcKMwoAMwo3CjQKADMKNAowCgA0CjgKOQoANAo5CjUKADUKOQo6CgA1CjoKNgoANgo6CjsKADYKOwo3CgA3CjsKOAoANwo4CjQKADgKPAo9CgA4Cj0KOQoAOQo9Cj4KADkKPgo6CgA6Cj4KPwoAOgo/CjsKADsKPwo8CgA7CjwKOAoAPApACkEKADwKQQo9CgA9CkEKQgoAPQpCCj4KAD4KQgpDCgA+CkMKPwoAPwpDCkAKAD8KQAo8CgBACkQKRQoAQApFCkEKAEEKRQpGCgBBCkYKQgoAQgpGCkcKAEIKRwpDCgBDCkcKRAoAQwpECkAKAEQKSApJCgBECkkKRQoARQpJCkoKAEUKSgpGCgBGCkoKSwoARgpLCkcKAEcKSwpICgBHCkgKRAoASApMCk0KAEgKTQpJCgBJCk0KTgoASQpOCkoKAEoKTgpPCgBKCk8KSwoASwpPCkwKAEsKTApICgBMClAKUQoATApRCk0KAE0KUQpSCgBNClIKTgoATgpSClMKAE4KUwpPCgBPClMKUAoATwpQCkwKAFAKVApVCgBQClUKUQoAUQpVClYKAFEKVgpSCgBSClYKVwoAUgpXClMKAFMKVwpUCgBTClQKUAoAVApYClkKAFQKWQpVCgBVClkKWgoAVQpaClYKAFYKWgpbCgBWClsKVwoAVwpbClgKAFcKWApUCgBYClwKXQoAWApdClkKAFkKXQpeCgBZCl4KWgoAWgpeCl8KAFoKXwpbCgBbCl8KXAoAWwpcClgKAFwKYAphCgBcCmEKXQoAXQphCmIKAF0KYgpeCgBeCmIKYwoAXgpjCl8KAF8KYwpgCgBfCmAKXAoAYApkCmUKAGAKZQphCgBhCmUKZgoAYQpmCmIKAGIKZgpnCgBiCmcKYwoAYwpnCmQKAGMKZApgCgBkCmgKaQoAZAppCmUKAGUKaQpqCgBlCmoKZgoAZgpqCmsKAGYKawpnCgBnCmsKaAoAZwpoCmQKAGgKbAptCgBoCm0KaQoAaQptCm4KAGkKbgpqCgBqCm4KbwoAagpvCmsKAGsKbwpsCgBrCmwKaAoAbApwCnEKAGwKcQptCgBtCnEKcgoAbQpyCm4KAG4KcgpzCgBuCnMKbwoAbwpzCnAKAG8KcApsCgBwCnQKdQoAcAp1CnEKAHEKdQp2CgBxCnYKcgoAcgp2CncKAHIKdwpzCgBzCncKdAoAcwp0CnAKAHQKeAp5CgB0CnkKdQoAdQp5CnoKAHUKegp2CgB2CnoKewoAdgp7CncKAHcKewp4CgB3CngKdAoAeAp8Cn0KAHgKfQp5CgB5Cn0KfgoAeQp+CnoKAHoKfgp/CgB6Cn8KewoAewp/CnwKAHsKfAp4CgB8CoAKgQoAfAqBCn0KAH0KgQqCCgB9CoIKfgoAfgqCCoMKAH4Kgwp/CgB/CoMKgAoAfwqACnwKAIAKhAqFCgCACoUKgQoAgQqFCoYKAIEKhgqCCgCCCoYKhwoAggqHCoMKAIMKhwqECgCDCoQKgAoAiAqJCooKAYgKigqLCgEbCxoLGQsBGwsZCxgLAYgKjAqNCgGICo0KiQoBiQqNCo4KAYkKjgqKCgGKCo4KjwoBigqPCosKAYsKjwqMCgGLCowKiAoBjAqQCpEKAYwKkQqNCgGNCpEKkgoBjQqSCo4KAY4KkgqTCgGOCpMKjwoBjwqTCpAKAY8KkAqMCgGQCpQKlQoBkAqVCpEKAZEKlQqWCgGRCpYKkgoBkgqWCpcKAZIKlwqTCgGTCpcKlAoBkwqUCpAKAZQKmAqZCgGUCpkKlQoBlQqZCpoKAZUKmgqWCgGWCpoKmwoBlgqbCpcKAZcKmwqYCgGXCpgKlAoBmAqcCp0KAZgKnQqZCgGZCp0KngoBmQqeCpoKAZoKngqfCgGaCp8KmwoBmwqfCpwKAZsKnAqYCgGcCqAKoQoBnAqhCp0KAZ0KoQqiCgGdCqIKngoBngqiCqMKAZ4KowqfCgGfCqMKoAoBnwqgCpwKAaAKpAqlCgGgCqUKoQoBoQqlCqYKAaEKpgqiCgGiCqYKpwoBogqnCqMKAaMKpwqkCgGjCqQKoAoBpAqoCqkKAaQKqQqlCgGlCqkKqgoBpQqqCqYKAaYKqgqrCgGmCqsKpwoBpwqrCqgKAacKqAqkCgGoCqwKrQoBqAqtCqkKAakKrQquCgGpCq4KqgoBqgquCq8KAaoKrwqrCgGrCq8KrAoBqwqsCqgKAawKsAqxCgGsCrEKrQoBrQqxCrIKAa0KsgquCgGuCrIKswoBrgqzCq8KAa8KswqwCgGvCrAKrAoBsAq0CrUKAbAKtQqxCgGxCrUKtgoBsQq2CrIKAbIKtgq3CgGyCrcKswoBswq3CrQKAbMKtAqwCgG0CrgKuQoBtAq5CrUKAbUKuQq6CgG1CroKtgoBtgq6CrsKAbYKuwq3CgG3CrsKuAoBtwq4CrQKAbgKvAq9CgG4Cr0KuQoBuQq9Cr4KAbkKvgq6CgG6Cr4KvwoBugq/CrsKAbsKvwq8CgG7CrwKuAoBvArACsEKAbwKwQq9CgG9CsEKwgoBvQrCCr4KAb4KwgrDCgG+CsMKvwoBvwrDCsAKAb8KwAq8CgHACsQKxQoBwArFCsEKAcEKxQrGCgHBCsYKwgoBwgrGCscKAcIKxwrDCgHDCscKxAoBwwrECsAKAcQKyArJCgHECskKxQoBxQrJCsoKAcUKygrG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AkgLTQtJCwJJC00LTgsCSQtOC0oLAkoLTgtPCwJKC08LSwsCSwtPC0wLAksLTAtICwJMC1ALUQsCTAtRC00LAk0LUQtSCwJNC1ILTgsCTgtSC1MLAk4LUwtPCwJPC1MLUAsCTwtQC0wLAlALVAtVCwJQC1ULUQsCUQtVC1YLAlELVgtSCwJSC1YLVwsCUgtXC1MLAlMLVwtUCwJTC1QLUAsCVAtYC1kLAlQLWQtVCwJVC1kLWgsCVQtaC1YLAlYLWgtbCwJWC1sLVwsCVwtbC1gLAlcLWAtUCwJYC1wLXQsCWAtdC1kLAlkLXQteCwJZC14LWgsCWgteC18LAloLXwtbCwJbC18LXAsCWwtcC1gLAlwLYAthCwJcC2ELXQsCXQthC2ILAl0LYgteCwJeC2ILYwsCXgtjC18LAl8LYwtgCwJfC2ALXAsCYAtkC2ULAmALZQthCwJhC2ULZgsCYQtmC2ILAmILZgtnCwJiC2cLYwsCYwtnC2QLAmMLZAtgCwJkC2gLaQsCZAtpC2ULAmULaQtqCwJlC2oLZgsCZgtqC2sLAmYLawtnCwJnC2sLaAsCZwtoC2QLAmgLbAttCwJoC20LaQsCaQttC24LAmkLbgtqCwJqC24LbwsCagtvC2sLAmsLbwtsCwJrC2wLaAsCbAtwC3ELAmwLcQttCwJtC3ELcgsCbQtyC24LAm4LcgtzCwJuC3MLbwsCbwtzC3ALAm8LcAtsCwJwC3QLdQsCcAt1C3ELAnELdQt2CwJxC3YLcgsCcgt2C3cLAnILdwtzCwJzC3cLdAsCcwt0C3ALAnQLeAt5CwJ0C3kLdQsCdQt5C3oLAnULegt2CwJ2C3oLewsCdgt7C3cLAncLewt4CwJ3C3gLdAsCeAt8C30LAngLfQt5CwJ5C30LfgsCeQt+C3oLAnoLfgt/CwJ6C38LewsCewt/C3wLAnsLfAt4CwJ8C4ALgQsCfAuBC30LAn0LgQuCCwJ9C4ILfgsCfguCC4MLAn4Lgwt/CwJ/C4MLgAsCfwuAC3wLAoALhAuFCwKAC4ULgQsCgQuFC4YLAoELhguCCwKCC4YLhwsCgguHC4MLAoMLhwuECwKDC4QLgAsChAuIC4kLAoQLiQuFCwKFC4kLigsChQuKC4YLAoYLiguLCwKGC4sLhwsChwuLC4gLAocLiAuECwKIC4wLjQsCiAuNC4kLAokLjQuOCwKJC44LigsCiguOC48LAooLjwuLCwKLC48LjAsCiwuMC4gLAowLkAuRCwKMC5ELjQsCjQuRC5ILAo0LkguOCwKOC5ILkwsCjguTC48LAo8LkwuQCwKPC5ALjAsCkAuUC5ULApALlQuRCwKRC5ULlgsCkQuWC5ILApILlguXCwKSC5cLkwsCkwuXC5QLApMLlAuQCwKUC5gLmQsClAuZC5ULApULmQuaCwKVC5oLlgsClguaC5sLApYLmwuXCwKXC5sLmAsClwuYC5QLApgLnAudCwKYC50LmQsCmQudC54LApkLnguaCwKaC54LnwsCmgufC5sLApsLnwucCwKbC5wLmAsCnAugC6ELApwLoQudCwKdC6ELogsCnQuiC54LAp4LogujCwKeC6MLnwsCnwujC6ALAp8LoAucCwKgC6QLpQsCoAulC6ELAqELpQumCwKhC6YLogsCogumC6cLAqILpwujCwKjC6cLpAsCowukC6ALAqQLqAupCwKkC6kLpQsCpQupC6oLAqULqgumCwKmC6oLqwsCpgurC6cLAqcLqwuoCwKnC6gLpAsCqAusC60LAqgLrQupCwKpC60LrgsCqQuuC6oLAqoLrguvCwKqC68LqwsCqwuvC6wLAqsLrAuoCwKwC7ELsgsDsAuyC7MLA0MMQgxBDANDDEEMQAwDsAu0C7ULA7ALtQuxCwOxC7ULtgsDsQu2C7ILA7ILtgu3CwOyC7cLswsDswu3C7QLA7MLtAuwCwO0C7gLuQsDtAu5C7ULA7ULuQu6CwO1C7oLtgsDtgu6C7sLA7YLuwu3CwO3C7sLuAsDtwu4C7QLA7gLvAu9CwO4C70LuQsDuQu9C74LA7kLvgu6CwO6C74LvwsDugu/C7sLA7sLvwu8CwO7C7wLuAsDvAvAC8ELA7wLwQu9CwO9C8ELwgsDvQvCC74LA74LwgvDCwO+C8MLvwsDvwvDC8ALA78LwAu8CwPAC8QLxQsDwAvFC8ELA8ELxQvGCwPBC8YLwgsDwgvGC8cLA8ILxwvDCwPDC8cLxAsDwwvEC8ALA8QLyAvJCwPEC8kLxQsDxQvJC8oLA8ULygvGCwPGC8oLywsDxgvLC8cLA8cLywvICwPHC8gLxAsDyAvMC80LA8gLzQvJCwPJC80LzgsDyQvOC8oLA8oLzgvPCwPKC88LywsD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DFIMTgwETgxSDFMMBE4MUwxPDARPDFMMUAwETwxQDEwMBFAMVAxVDARQDFUMUQwEUQxVDFYMBFEMVgxSDARSDFYMVwwEUgxXDFMMBFMMVwxUDARTDFQMUAwEVAxYDFkMBFQMWQxVDARVDFkMWgwEVQxaDFYMBFYMWgxbDARWDFsMVwwEVwxbDFgMBFcMWAxUDARYDFwMXQwEWAxdDFkMBFkMXQxeDARZDF4MWgwEWgxeDF8MBFoMXwxbDARbDF8MXAwEWwxcDFgMBFwMYAxhDARcDGEMXQwEXQxhDGIMBF0MYgxeDAReDGIMYwwEXgxjDF8MBF8MYwxgDARfDGAMXAwEYAxkDGUMBGAMZQxhDARhDGUMZgwEYQxmDGIMBGIMZgxnDARiDGcMYwwEYwxnDGQMBGMMZAxgDARkDGgMaQwEZAxpDGUMBGUMaQxqDARlDGoMZgwEZgxqDGsMBGYMawxnDARnDGsMaAwEZwxoDGQMBGgMbAxtDARoDG0MaQwEaQxtDG4MBGkMbgxqDARqDG4MbwwEagxvDGsMBGsMbwxsDARrDGwMaAwEbAxwDHEMBGwMcQxtDARtDHEMcgwEbQxyDG4MBG4McgxzDARuDHMMbwwEbwxzDHAMBG8McAxsDARwDHQMdQwEcAx1DHEMBHEMdQx2DARxDHYMcgwEcgx2DHcMBHIMdwxzDARzDHcMdAwEcwx0DHAMBHQMeAx5DAR0DHkMdQwEdQx5DHoMBHUMegx2DAR2DHoMewwEdgx7DHcMBHcMewx4DAR3DHgMdAwEeAx8DH0MBHgMfQx5DAR5DH0MfgwEeQx+DHoMBHoMfgx/DAR6DH8MewwEewx/DHwMBHsMfAx4DAR8DIAMgQwEfAyBDH0MBH0MgQyCDAR9DIIMfgwEfgyCDIMMBH4Mgwx/DAR/DIMMgAwEfwyADHwMBIAMhAyFDASADIUMgQwEgQyFDIYMBIEMhgyCDASCDIYMhwwEggyHDIMMBIMMhwyEDASDDIQMgAwEhAyIDIkMBIQMiQyFDASFDIkMigwEhQyKDIYMBIYMigyLDASGDIsMhwwEhwyLDIgMBIcMiAyEDASIDIwMjQwEiAyNDIkMBIkMjQyODASJDI4MigwEigyODI8MBIoMjwyLDASLDI8MjAwEiwyMDIgMBIwMkAyRDASMDJEMjQwEjQyRDJIMBI0MkgyODASODJIMkwwEjgyTDI8MBI8MkwyQDASPDJAMjAwEkAyUDJUMBJAMlQyRDASRDJUMlgwEkQyWDJIMBJIMlgyXDASSDJcMkwwEkwyXDJQMBJMMlAyQDASUDJgMmQwElAyZDJUMBJUMmQyaDASVDJoMlgwElgyaDJsMBJYMmwyXDASXDJsMmAwElwyYDJQMBJgMnAydDASYDJ0MmQwEmQydDJ4MBJkMngyaDASaDJ4MnwwEmgyfDJsMBJsMnwycDASbDJwMmAwEnAygDKEMBJwMoQydDASdDKEMogwEnQyiDJ4MBJ4MogyjDASeDKMMnwwEnwyjDKAMBJ8MoAycDASgDKQMpQwEoAylDKEMBKEMpQymDAShDKYMogwEogymDKcMBKIMpwyjDASjDKcMpAwEowykDKAMBKQMqAypDASkDKkMpQwEpQypDKoMBKUMqgymDASmDKoMqwwEpgyrDKcMBKcMqwyoDASnDKgMpAwEqAysDK0MBKgMrQypDASpDK0MrgwEqQyuDKoMBKoMrgyvDASqDK8MqwwEqwyvDKwMBKsMrAyoDASsDLAMsQwErAyxDK0MBK0MsQyyDAStDLIMrgwErgyyDLMMBK4MswyvDASvDLMMsAwErwywDKwMBLAMtAy1DASwDLUMsQwEsQy1DLYMBLEMtgyyDASyDLYMtwwEsgy3DLMMBLMMtwy0DASzDLQMsAwEtAy4DLkMBLQMuQy1DAS1DLkMugwEtQy6DLYMBLYMugy7DAS2DLsMtwwEtwy7DLgMBLcMuAy0DAS4DLwMvQwEuAy9DLkMBLkMvQy+DAS5DL4MugwEugy+DL8MBLoMvwy7DAS7DL8MvAwEuwy8DLgMBLwMwAzBDAS8DMEMvQwEvQzBDMIMBL0Mwgy+DAS+DMIMwwwEvgzDDL8MBL8MwwzADAS/DMAMvAwEwAzEDMUMBMAMxQzBDATBDMUMxgwEwQzGDMIMBMIMxgzHDATCDMcMwwwEwwzHDMQMBMMMxAzADATEDMgMyQwExAzJDMUMBMUMyQzKDATFDMoMxgwExgzKDMsMBMYMywzHDATHDMsMyAwExwzIDMQMBMgMzAzNDATIDM0MyQwEyQzNDM4MBMkMzgzKDATKDM4MzwwEygzPDMsMBMsMzwzMDATLDMwMyAwEzAzQDNEMBMwM0QzNDATNDNEM0gwEzQzSDM4MBM4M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DVENBVENVQ1WDQVRDVYNUg0FUg1WDVcNBVINVw1TDQVTDVcNVA0FUw1UDVANBVQNWA1ZDQVUDVkNVQ0FVQ1ZDVoNBVUNWg1WDQVWDVoNWw0FVg1bDVcNBVcNWw1YDQVXDVgNVA0FWA1cDV0NBVgNXQ1ZDQVZDV0NXg0FWQ1eDVoNBVoNXg1fDQVaDV8NWw0FWw1fDVwNBVsNXA1YDQVcDWANYQ0FXA1hDV0NBV0NYQ1iDQVdDWINXg0FXg1iDWMNBV4NYw1fDQVfDWMNYA0FXw1gDVwNBWANZA1lDQVgDWUNYQ0FYQ1lDWYNBWENZg1iDQViDWYNZw0FYg1nDWMNBWMNZw1kDQVjDWQNYA0FZA1oDWkNBWQNaQ1lDQVlDWkNag0FZQ1qDWYNBWYNag1rDQVmDWsNZw0FZw1rDWgNBWcNaA1kDQVsDW0Nbg0GbA1uDW8NBv8N/g39DQb/Df0N/A0GbA1wDXENBmwNcQ1tDQZtDXENcg0GbQ1yDW4NBm4Ncg1zDQZuDXMNbw0Gbw1zDXANBm8NcA1sDQZwDXQNdQ0GcA11DXENBnENdQ12DQZxDXYNcg0Gcg12DXcNBnINdw1zDQZzDXcNdA0Gcw10DXANBnQNeA15DQZ0DXkNdQ0GdQ15DXoNBnUNeg12DQZ2DXoNew0Gdg17DXcNBncNew14DQZ3DXgNdA0GeA18DX0NBngNfQ15DQZ5DX0Nfg0GeQ1+DXoNBnoNfg1/DQZ6DX8New0Gew1/DXwNBnsNfA14DQZ8DYANgQ0GfA2BDX0NBn0NgQ2CDQZ9DYINfg0Gfg2CDYMNBn4Ngw1/DQZ/DYMNgA0Gfw2ADXwNBoANhA2FDQaADYUNgQ0GgQ2FDYYNBoENhg2CDQaCDYYNhw0Ggg2HDYMNBoMNhw2EDQaDDYQNgA0GhA2IDYkNBoQNiQ2FDQaFDYkNig0GhQ2KDYYNBoYNig2LDQaGDYsNhw0Ghw2LDYgNBocNiA2EDQaIDYwNjQ0GiA2NDYkNBokNjQ2ODQaJDY4Nig0Gig2ODY8NBooNjw2LDQaLDY8NjA0Giw2MDYgNBowNkA2RDQaMDZENjQ0GjQ2RDZINBo0Nkg2ODQaODZINkw0Gjg2TDY8NBo8Nkw2QDQaPDZANjA0GkA2UDZUNBpANlQ2RDQaRDZUNlg0GkQ2WDZINBpINlg2XDQaSDZcNkw0Gkw2XDZQNBpMNlA2QDQaUDZgNmQ0GlA2ZDZUNBpUNmQ2aDQaVDZoNlg0Glg2aDZsNBpYNmw2XDQaXDZsNmA0Glw2YDZQNBpgNnA2dDQaYDZ0NmQ0GmQ2dDZ4NBpkNng2aDQaaDZ4Nnw0Gmg2fDZsNBpsNnw2cDQabDZwNmA0GnA2gDaENBpwNoQ2dDQadDaENog0GnQ2iDZ4NBp4Nog2jDQaeDaMNnw0Gnw2jDaANBp8NoA2cDQagDaQNpQ0GoA2lDaENBqENpQ2mDQahDaYNog0Gog2mDacNBqINpw2jDQajDacNpA0Gow2kDaANBqQNqA2pDQakDakNpQ0GpQ2pDaoNBqUNqg2mDQamDaoNqw0Gpg2rDacNBqcNqw2oDQanDagNpA0GqA2sDa0NBqgNrQ2pDQapDa0Nrg0GqQ2uDaoNBqoNrg2vDQaqDa8Nqw0Gqw2vDawNBqsNrA2oDQasDbANsQ0GrA2xDa0NBq0NsQ2yDQatDbINrg0Grg2yDbMNBq4Nsw2vDQavDbMNsA0Grw2wDawNBrANtA21DQawDbUNsQ0GsQ21DbYNBrENtg2yDQayDbYNtw0Gsg23DbMNBrMNtw20DQazDbQNsA0GtA24DbkNBrQNuQ21DQa1DbkNug0GtQ26DbYNBrYNug27DQa2DbsNtw0Gtw27DbgNBrcNuA20DQa4DbwNvQ0GuA29DbkNBrkNvQ2+DQa5Db4Nug0Gug2+Db8NBroNvw27DQa7Db8NvA0Guw28DbgNBrwNwA3BDQa8DcENvQ0GvQ3BDcINBr0Nwg2+DQa+DcINww0Gvg3DDb8NBr8Nww3ADQa/DcANvA0GwA3EDcUNBsANxQ3BDQbBDcUNxg0GwQ3GDcINBsINxg3HDQbCDccNww0Gww3HDcQNBsMNxA3ADQbEDcgNyQ0GxA3JDcUNBsUNyQ3KDQbFDcoNxg0Gxg3KDcsNBsYNyw3HDQbHDcsNyA0Gxw3IDcQNBsgNzA3NDQbIDc0NyQ0GyQ3NDc4NBskNzg3KDQbKDc4Nzw0Gyg3PDcsNBssNzw3MDQbLDcwNyA0GzA3QDdENBswN0Q3NDQbNDdEN0g0GzQ3SDc4NBs4N0g3TDQbODdMNzw0Gzw3TDdANBs8N0A3MDQbQDdQN1Q0G0A3VDdENBtEN1Q3WDQbRDdYN0g0G0g3WDdcNBtIN1w3TDQbTDdcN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DgdWDloOWw4HVg5bDlcOB1cOWw5YDgdXDlgOVA4HWA5cDl0OB1gOXQ5ZDgdZDl0OXg4HWQ5eDloOB1oOXg5fDgdaDl8OWw4HWw5fDlwOB1sOXA5YDgdcDmAOYQ4HXA5hDl0OB10OYQ5iDgddDmIOXg4HXg5iDmMOB14OYw5fDgdfDmMOYA4HXw5gDlwOB2AOZA5lDgdgDmUOYQ4HYQ5lDmYOB2EOZg5iDgdiDmYOZw4HYg5nDmMOB2MOZw5kDgdjDmQOYA4HZA5oDmkOB2QOaQ5lDgdlDmkOag4HZQ5qDmYOB2YOag5rDgdmDmsOZw4HZw5rDmgOB2cOaA5kDgdoDmwObQ4HaA5tDmkOB2kObQ5uDgdpDm4Oag4Hag5uDm8OB2oObw5rDgdrDm8ObA4Haw5sDmgOB2wOcA5xDgdsDnEObQ4HbQ5xDnIOB20Ocg5uDgduDnIOcw4Hbg5zDm8OB28Ocw5wDgdvDnAObA4HcA50DnUOB3AOdQ5xDgdxDnUOdg4HcQ52DnIOB3IOdg53DgdyDncOcw4Hcw53DnQOB3MOdA5wDgd0DngOeQ4HdA55DnUOB3UOeQ56Dgd1DnoOdg4Hdg56DnsOB3YOew53Dgd3DnsOeA4Hdw54DnQOB3gOfA59Dgd4Dn0OeQ4HeQ59Dn4OB3kOfg56Dgd6Dn4Ofw4Heg5/DnsOB3sOfw58Dgd7DnwOeA4HfA6ADoEOB3wOgQ59Dgd9DoEOgg4HfQ6CDn4OB34Ogg6DDgd+DoMOfw4Hfw6DDoAOB38OgA58DgeADoQOhQ4HgA6FDoEOB4EOhQ6GDgeBDoYOgg4Hgg6GDocOB4IOhw6DDgeDDocOhA4Hgw6EDoAOB4QOiA6JDgeEDokOhQ4HhQ6JDooOB4UOig6GDgeGDooOiw4Hhg6LDocOB4cOiw6IDgeHDogOhA4HiA6MDo0OB4gOjQ6JDgeJDo0Ojg4HiQ6ODooOB4oOjg6PDgeKDo8Oiw4Hiw6PDowOB4sOjA6IDgeMDpAOkQ4HjA6RDo0OB40OkQ6SDgeNDpIOjg4Hjg6SDpMOB44Okw6PDgePDpMOkA4Hjw6QDowOB5QOlQ6WDgiUDpYOlw4IJw8mDyUPCCcPJQ8kDwiUDpgOmQ4IlA6ZDpUOCJUOmQ6aDgiVDpoOlg4Ilg6aDpsOCJYOmw6XDgiXDpsOmA4Ilw6YDpQOCJgOnA6dDgiYDp0OmQ4ImQ6dDp4OCJkOng6aDgiaDp4Onw4Img6fDpsOCJsOnw6cDgibDpwOmA4InA6gDqEOCJwOoQ6dDgidDqEOog4InQ6iDp4OCJ4Oog6jDgieDqMOnw4Inw6jDqAOCJ8OoA6cDgigDqQOpQ4IoA6lDqEOCKEOpQ6mDgihDqYOog4Iog6mDqcOCKIOpw6jDgijDqcOpA4Iow6kDqAOCKQOqA6pDgikDqkOpQ4IpQ6pDqoOCKUOqg6mDgimDqoOqw4Ipg6rDqcOCKcOqw6oDginDqgOpA4IqA6sDq0OCKgOrQ6pDgipDq0Org4IqQ6uDqoOCKoOrg6vDgiqDq8Oqw4Iqw6vDqwOCKsOrA6oDgisDrAOsQ4IrA6xDq0OCK0OsQ6yDgitDrIOrg4Irg6yDrMOCK4Osw6vDgivDrMOsA4Irw6wDqwOCLAOtA61DgiwDrUOsQ4IsQ61DrYOCLEOtg6yDgiyDrYOtw4Isg63DrMOCLMOtw60DgizDrQOsA4ItA64DrkOCLQOuQ61Dgi1DrkOug4ItQ66DrYOCLYOug67Dgi2DrsOtw4Itw67DrgOCLcOuA60Dgi4DrwOvQ4IuA69DrkOCLkOvQ6+Dgi5Dr4Oug4Iug6+Dr8OCLoOvw67Dgi7Dr8OvA4Iuw68DrgOCLwOwA7BDgi8DsEOvQ4IvQ7BDsIOCL0Owg6+Dgi+DsIOww4Ivg7DDr8OCL8Oww7ADgi/DsAOvA4IwA7EDsUOCMAOxQ7BDgjBDsUOxg4IwQ7GDsIOCMIOxg7HDgjCDscOww4Iww7HDsQOCMMOxA7ADgjEDsgOyQ4IxA7JDsUOCMUOyQ7KDgjFDsoOxg4Ixg7KDssOCMYOyw7HDgjHDssOyA4Ixw7IDsQOCMgOzA7NDgjIDs0OyQ4IyQ7NDs4OCMkOzg7KDgjKDs4Ozw4Iyg7PDssOCMsOzw7MDgjLDswOyA4IzA7QDtEOCMwO0Q7NDgjNDtEO0g4IzQ7SDs4OCM4O0g7TDgjODtMOzw4Izw7TDtAOCM8O0A7MDgjQDtQO1Q4I0A7VDtEOCNEO1Q7WDgjRDtYO0g4I0g7WDtcOCNIO1w7TDgjTDtcO1A4I0w7UDtAOCNQO2A7ZDgjUDtkO1Q4I1Q7ZDtoOCNUO2g7WDgjWDtoO2w4I1g7bDtcOCNcO2w7YDgjXDtgO1A4I2A7cDt0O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bA9rD2oPCW4PbA9qDwlkD2oPaw8JZA9rD2UPCWUPaw9sDwllD2wPZg8JZg9sD20PCWYPbQ9nDwlnD20Pbg8JZw9uD2gPCWgPbg9vDwloD28PaQ8JaQ9vD2oPCWkPag9kDwl1D3APcQ8JcQ9yD3MPCXMPdA91DwlxD3MPdQ8Jdg97D3oPCXoPeQ94Dwl4D3cPdg8Jeg94D3YPCXAPdg93DwlwD3cPcQ8JcQ93D3gPCXEPeA9yDwlyD3gPeQ8Jcg95D3MPCXMPeQ96DwlzD3oPdA8JdA96D3sPCXQPew91Dwl1D3sPdg8JdQ92D3APCYEPfA99Dwl9D34Pfw8Jfw+AD4EPCX0Pfw+BDwmCD4cPhg8Jhg+FD4QPCYQPgw+CDwmGD4QPgg8JfA+CD4MPCXwPgw99Dwl9D4MPhA8JfQ+ED34PCX4PhA+FDwl+D4UPfw8Jfw+FD4YPCX8Phg+ADwmAD4YPhw8JgA+HD4EPCYEPhw+CDwmBD4IPfA8JjQ+ID4kPCYkPig+LDwmLD4wPjQ8JiQ+LD40PCY4Pkw+SDwmSD5EPkA8JkA+PD44PCZIPkA+ODwmID44Pjw8JiA+PD4kPCYkPjw+QDwmJD5APig8Jig+QD5EPCYoPkQ+LDwmLD5EPkg8Jiw+SD4wPCYwPkg+TDwmMD5MPjQ8JjQ+TD44PCY0Pjg+IDwmZD5QPlQ8JlQ+WD5cPCZcPmA+ZDwmVD5cPmQ8Jmg+fD54PCZ4PnQ+cDwmcD5sPmg8Jng+cD5oPCZQPmg+bDwmUD5sPlQ8JlQ+bD5wPCZUPnA+WDwmWD5wPnQ8Jlg+dD5cPCZcPnQ+eDwmXD54PmA8JmA+eD58PCZgPnw+ZDwmZD58Pmg8JmQ+aD5QPCaUPoA+hDwmhD6IPow8Jow+kD6UPCaEPow+lDwmmD6sPqg8Jqg+pD6gPCagPpw+mDwmqD6gPpg8JoA+mD6cPCaAPpw+hDwmhD6cPqA8JoQ+oD6IPCaIPqA+pDwmiD6kPow8Jow+pD6oPCaMPqg+kDwmkD6oPqw8JpA+rD6UPCaUPqw+mDwmlD6YPoA8JsQ+sD60PCa0Prg+vDwmvD7APsQ8JrQ+vD7EPCbIPtw+2Dwm2D7UPtA8JtA+zD7IPCbYPtA+yDwmsD7IPsw8JrA+zD60PCa0Psw+0DwmtD7QPrg8Jrg+0D7UPCa4PtQ+vDwmvD7UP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EgsUEhcSFhILFBIWEhUSCzcSNBI1Egs3EjUSNhILFBIVEhkSCxQSGRIYEgsVEhYSGhILFRIaEhkSCxYSFxIbEgsWEhsSGhILFxIUEhgSCxcSGBIbEgsYEhkSHRILGBIdEhwSCxkSGhIeEgsZEh4SHRILGhIbEh8SCxoSHxIeEgsbEhgSHBILGxIcEh8SCxwSHRIhEgscEiESIBILHRIeEiISCx0SIhIhEgseEh8SIxILHhIjEiISCx8SHBIgEgsfEiASIxILIBIhEiUSCyASJRIkEgshEiISJhILIRImEiUSCyISIxInEgsiEicSJhILIxIgEiQSCyMSJBInEgskEiUSKRILJBIpEigSCyUSJhIqEgslEioSKRILJhInEisSCyYSKxIqEgsnEiQSKBILJxIoEisSCygSKRItEgsoEi0SLBILKRIqEi4SCykSLhItEgsqEisSLxILKhIvEi4SCysSKBIsEgsrEiwSLxILLBItEjESCywSMRIwEgstEi4SMhILLRIyEjESCy4SLxIzEgsuEjMSMhILLxIsEjASCy8SMBIzEgswEjESNRILMBI1EjQSCzESMhI2EgsxEjYSNRILMhIzEjcSCzISNxI2EgszEjASNBILMxI0EjcSCzgSOxI6Egs4EjoSORILWxJYElkSC1sSWRJaEgs4EjkSPRILOBI9EjwSCzkSOhI+Egs5Ej4SPRILOhI7Ej8SCzoSPxI+Egs7EjgSPBILOxI8Ej8SCzwSPRJBEgs8EkESQBILPRI+EkISCz0SQhJBEgs+Ej8SQxILPhJDEkISCz8SPBJAEgs/EkASQxILQBJBEkUSC0ASRRJEEgtBEkISRhILQRJGEkUSC0ISQxJHEgtCEkcSRhILQxJAEkQSC0MSRBJHEgtEEkUSSRILRBJJEkgSC0USRhJKEgtFEkoSSRILRhJHEksSC0YSSxJKEgtHEkQSSBILRxJIEksSC0gSSRJNEgtIEk0STBILSRJKEk4SC0kSThJNEgtKEksSTxILShJPEk4SC0sSSBJMEgtLEkwSTxILTBJNElESC0wSURJQEgtNEk4SUhILTRJSElESC04STxJTEgtOElMSUhILTxJMElASC08SUBJTEgtQElESVRILUBJVElQSC1ESUhJWEgtRElYSVRILUhJTElcSC1ISVxJWEgtTElASVBILUxJUElcSC1QSVRJZEgtUElkSWBILVRJWEloSC1USWhJZEgtWElcSWxILVhJbEloSC1cSVBJYEgtXElgSWxILXBJfEl4SC1wSXhJdEgt/EnwSfRILfxJ9En4SC1wSXRJhEgtcEmESYBILXRJeEmISC10SYhJhEgteEl8SYxILXhJjEmISC18SXBJgEgtfEmASYxILYBJhEmUSC2ASZRJkEgthEmISZhILYRJmEmUSC2ISYxJnEgtiEmcSZhILYxJgEmQSC2MSZBJnEgtkEmUSaRILZBJpEmgSC2USZhJqEgtlEmoSaRILZhJnEmsSC2YSaxJqEgtnEmQSaBILZxJoEmsSC2gSaRJtEgtoEm0SbBILaRJqEm4SC2kSbhJtEgtqEmsSbxILahJvEm4SC2sSaBJsEgtrEmwSbxILbBJtEnESC2wScRJwEgttEm4SchILbRJyEnESC24SbxJzEgtuEnMSchILbxJsEnASC28ScBJzEgtwEnESdRILcBJ1EnQSC3ESchJ2EgtxEnYSdRILchJzEncSC3ISdxJ2EgtzEnASdBILcxJ0EncSC3QSdRJ5Egt0EnkSeBILdRJ2EnoSC3USehJ5Egt2EncSexILdhJ7EnoSC3cSdBJ4Egt3EngSexILeBJ5En0SC3gSfRJ8Egt5EnoSfhILeRJ+En0SC3oSexJ/Egt6En8SfhILexJ4EnwSC3sSfBJ/EguAEoMSghILgBKCEoESC6MSoBKhEgujEqESohILgBKBEoUSC4AShRKEEguBEoIShhILgRKGEoUSC4ISgxKHEguCEocShhILgxKAEoQSC4MShBKHEguEEoUSiRILhBKJEogSC4UShhKKEguFEooSiRILhhKHEosSC4YSixKKEguHEoQSiBILhxKIEosSC4gSiRKNEguIEo0SjBILiRKKEo4SC4kSjhKNEguKEosSjxILihKPEo4SC4sSiBKMEguLEowSjxILjBKNEpESC4wSkRKQEguNEo4SkhILjRKSEpESC44SjxKTEguOEpMSkhILjxKMEpASC48SkBKTEguQEpESlRILkBKVEpQSC5ESkhKWEguREpYSlRILkhKTEpcSC5ISlxKWEguTEpASlBILkxKUEpcSC5QSlRKZEguUEpkSmBILlRKWEpoSC5USmhKZEguWEpcSmxILlhKbEpoSC5cSlBKYEguXEpgSmxILmBKZEp0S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";function wa(i,t=1){const e=i.material=new Ro({vertexColors:!0,side:be});return e.onBeforeCompile=n=>{n.vertexShader=`varying vec3 localPoint;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPoint=position;`),n.fragmentShader=`varying vec3 localPoint;
   float speck(vec3 p){
    p=fract(p*.1031);p+=dot(p,p.yzx+33.33);
    return fract((p.x+p.y)*p.z);
   }
   float fibre(vec3 p){
    vec3 q=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    vec3 a=vec3(1,0,0),b=a.zxy,c=a.yzx;
    return mix(mix(mix(speck(q),speck(q+a),f.x),mix(speck(q+b),speck(q+a+b),f.x),f.y),
    mix(mix(speck(q+c),speck(q+c+a),f.x),mix(speck(q+c+b),speck(q+1.),f.x),f.y),f.z);
   }
   `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 p=localPoint;
    float wash=fibre(p*4.8);
    p.yz+=wash*.009;
    float g=fibre(p*vec3(2.7,146.,119.))-.49;
    float m=fibre(p*vec3(8.,47.,39.))-.47;
    float light=(g*.55+m*.35+(wash-.5)*.45)*${t.toFixed(3)};
    diffuseColor.rgb*=1.+light;
    diffuseColor.rgb+=vec3(.032,.041,.095)*max(0.,.66-wash);
    diffuseColor.rgb+=max(.0,g+m-.56)*vec3(.27,.21,.13);
    // The raised granite and the timber landing have different porosity.
    if(p.z>5.14 && p.y<.854){
     float granite=smoothstep(14.54,14.78,p.z);
     float pool=fibre(p*vec3(.94,1.,1.31))+wash*.15;
     vec3 ray=normalize(cameraPosition-p);
     float sheen=pow(1.-abs(ray.y),2.)*smoothstep(.52,.68,pool);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.57,.53,.58),sheen*mix(.32,.72,granite));
     float contact=1.-smoothstep(.3,1.2,abs(p.z-21.6));
     diffuseColor.rgb*=1.-.24*contact;
    }
    `)},e.customProgramCacheKey=()=>"dock"+t,i}function iA(){const i=new DataView(Uint8Array.from(atob(iw),l=>l.charCodeAt(0)).buffer),t=2+i.getUint16(0,!0)*6,e=(i.byteLength-t)/7,n=new Float32Array(e*9),s=new Float32Array(e*9),o=nw.map(l=>new Yt("#"+l));for(let l=0;l<e;l++){const f=t+l*7,a=o[i.getUint8(f+6)];for(let d=0;d<3;d++){const h=2+i.getUint16(f+2*d,!0)*6,c=l*9+d*3;for(let u=0;u<3;u++)n[c+u]=i.getInt16(h+2*u,!0)*1e-4;a.toArray(s,c)}}const r=new ne;return r.setAttribute("position",new We(n,3)),r.setAttribute("color",new We(s,3)),r.computeVertexNormals(),wa(new Zt(r))}function pr(i,t,e,n=.35,s=.018,o=11371611,r=16){let l=t;for(let f=1;f<=r;f++){const a=f/r,d=t.map((h,c)=>is.lerp(h,e[c],a)-(c===1?4*n*a*(1-a):0));i.line(l,d,s,o),l=d}}function jl(i,t,e,n,s=.2){for(let o=0;o<5;o++){const r=new va(s-.022*o,.012,5,28).rotateX(Math.PI*.5);i.put(r,o%2?13609594:10187081,t,e+o*.002,n)}}function sw(i,t){const e=Yo(243),n=t(),s=3752532,o=3559268,r=7885122,l=12945756,f=u=>u[Math.floor(e()*u.length)],a=u=>new Yt(u).multiplyScalar(.79+.36*e()),d=(u,A,m,p,g,x,v=1)=>n.put(new ei(p*v,p,g,16),x,u,A,m);function h(u,A,m){d(u,m*.5-.14,A,.147,m+.28,r),d(u,m-.075,A,.157,.084,s),d(u,m,A,.136,.01,l);for(let p=0;p<3;p++)d(u,m-.21-p*.026,A,.163,.022,p%2?10118986:12815968)}for(let u=0;u<40;u++){const A=5.18+(u+.5)*.24,m=Br(A),p=A>12.4?-.112:0,g=new ti(4.04+e()*.06,.113,.235).rotateX(p);n.put(g,a(f([10185041,9923924,11173472,8412238])),0,m-.057,A);for(const x of[-1.68,-.69,.69,1.68])d(x,m,A,.019,.008,s),e()<.4&&n.line([x,m+.005,A],[x+e()*.33,m+.005,A+.01],.005,r)}for(const u of[-1,1]){n.box(1.82*u,.26,10,.16,.42,9.56,r);for(const[A,m]of uc.entries()){const p=1.92*u,g=Br(m)+.53;h(p,m,g),A>0&&!(u>0&&A===1)&&pr(n,[p,Br(uc[A-1])+.31,uc[A-1]],[p,g-.22,m],.19,.023)}n.line([1.85*u,-.12,5.5],[1.85*u,.44,8.5],.112,r)}jl(n,-1.21,.554,6.13,.275),jl(n,1.24,.554,10.92),n.box(0,.1,19.95,54,1.29,10.6,o);for(let u=-26;u<=26;u++){for(let A=0;A<3;A++)n.box(u,.68-.286*A,14.8,.991,.269,.43,a(9866890));for(let A=0;A<9;A++)n.box(u+A%2*.5,.756,15.417+.85*A,.995,.112,.846,a(f([8682621,9012101,9471879])))}for(let u=-20;u<=20;u+=4)u&&(d(u,1.02,14.92,.124,.42,o),d(u,1.22,14.92,.189,.077,s),d(u,.852,14.92,.23,.07,s),u%8===0&&jl(n,u-.51,.83,15.21));for(const[u,A]of ru)for(const m of[-1,1]){const p=u+.34*m;d(p,1.075,A,.266,.52,r,1.2),d(p,1.562,A,.32,.47,l,.81),d(p,1.794,A,.228,.026,r);for(const g of[0,.12,.432,.54,.82,.92])d(p,.86+g,A,.27+.072*Math.sin(g*3.34),.031,s);for(let g=0;g<14;g++){const x=Math.cos(g*.4488),v=Math.sin(g*.4488);for(const[E,B]of[[.856,.266],[1.78,.265]])n.line([p+B*x,E,A+B*v],[p+.324*x,1.339,A+.324*v],.008,5388870)}}for(let u=-5;u<=5;u++){const A=u*5.32,m=22.1+e()*.6,p=5.3+e()*3.45,g=5.17,x=a(f([13207148,14855295,13409150,9674922,12888460]));n.box(A,p*.5,m+3,g,p,6,x),n.box(A,1.18,m,g,.64,.18,9863545);for(const E of[-1,1])n.put(new ti(g+.26,.165,3.84).rotateX(E*.52),o,A,p+.84,m+3+E*1.603),n.box(A+E*2.48,p*.52,m,.215,p-.9,.16,a(12158060));n.box(A+1.38,p+1.3,m+2,.64,3.9,.63,x),n.box(A+1.38,p+3.23,m+2,.77,.21,.76,r),n.box(A,p-.15,m,g+.22,.19,.39,11637366);const v=f([5399930,4552052,7885908]);for(let E=-5;E<=5;E++)n.box(A+.218*E,2.075,m-.1,.212,2.54,.11,a(v));for(const E of[-1,1])n.line([A+E*1.1,.98,m-.18],[A,3.14,m-.18],.072,r);if(u%3===0){n.put(new ti(3.52,.103,1.1).rotateX(-.28),v,A,3.47,m-.56);for(const E of[-1,1])n.line([A+1.49*E,2.79,m],[A+1.49*E,3.38,m-1.02],.055,r)}for(let E=4.27;E<p-.5;E+=1.93)for(let B=-1;B<=1;B++){const C=A+B*1.54;n.box(C,E,m-.09,1.02,1.55,.14,v);for(const M of[-1,1])for(const w of[-1,1])n.box(C+M*.204,E+w*.318,m-.17,.343,.581,.05,a(e()<.17?16768916:4350341));if(n.box(C,E-.814,m-.18,1.13,.125,.31,15779221),e()<.17)for(const M of[-1,1])n.put(new ti(.476,1.51,.075).rotateY(-M*.09),a(v),C+.236*M,E,m-.235)}}const c=[];for(const u of[-18,-10,-5,5,12,18]){d(u,2.45,21.83,.062,3.27,s),d(u,1.11,21.83,.132,.64,o,.63),d(u,4.09,21.83,.18,.14,s),d(u,4.79,21.83,.35,.22,s,.28);for(const p of[-1,1])for(const g of[-1,1])n.line([u+p*.11,4.13,21.83+g*.11],[u+p*.19,4.7,21.83+g*.19],.022,s);const m=new Zt(new ei(.248,.15,.568,4),new Ss({color:16764794}));m.position.set(u,4.4,21.83),m.rotation.y=.7854,i.add(m),c.push(m)}return i.add(wa(n.finish(),.94)),u=>{for(const A of c)A.material.color.set(u<.64||u>1.6?16768662:11978442)}}function ow(i,t,e){const f=t(),a=t();function d(g,x,v,E,B=1){const C=[],M=[],w=(S,D)=>g.map((R,F)=>(1-D)*((1-S)*R+S*x[F])+D*((1-S)*v[F]+S*E[F])+(F===2?B*Math.sin(S*3.14)*(.14+.27*Math.sin(D*Math.PI)):0));for(let S=0;S<=12;S++){for(let D=0;D<=10;D++)if(C.push(...w(S/12,D/10)),S*D){let R=S*11+D;M.push(R,R-1,R-11,R-1,R-12,R-11)}if(S%2===0)for(let D=1;D<=8;D++)f.line(w(S/12,(D-1)/8),w(S/12,D/8),.012,11374454)}const Q=new ne;Q.setAttribute("position",new Pt(C,3)),Q.setIndex(M),f.put(Q,14862753,0,0,0)}f.hull(0,0,5.68,1.59,1.36,3688548),f.line([-4.4,1.36,0],[6.58,1.91,0],.074,8477259);for(const g of[-1,1]){const x=1.95*g,v=g===1?7.86:9.17;f.line([x,1,0],[x-.26,v,0],.112,8477259),f.line([x-2,2.2,0],[x+1.38,2.2,0],.066,8477259),d([x-1.96,2.25,0],[x+.92,2.29,0],[x-1.53,v-1.93,0],[x-.23,v-.61,0]),pr(f,[x-.26,v,0],[g*5.44,1.77,0],.11,.026,3688548);for(const E of[-1,1])for(let B=0;B<3;B++)pr(f,[x-.26,v-.96,0],[x-.66+.49*B,1.28,E*1.02],.06,.014,3487571)}d([2.36,2,0],[5.96,1.94,0],[1.85,7.48,0],[1.89,7.5,0],-1);const h=wa(f.finish(),.29);h.position.set(-16.3,0,1.4),h.rotation.y=.21,i.add(h),a.hull(0,0,7.17,2.2,1.86,3487571),a.box(0,1.51,0,7.31,.33,2.33,8477259),a.box(-.44,2.01,0,6.37,.96,2.19,13081461),a.box(-.43,2.54,0,6.68,.142,2.42,14862753),a.box(1.41,3.02,0,1.84,.97,1.57,8477259),a.box(1.4,3.54,0,2.1,.134,1.86,14862753);for(const g of[-1,1]){for(let x=-5;x<=5;x++)a.box(x*.528-.41,2.08,g*1.106,.32,.374,.047,3688548);for(let x=0;x<3;x++)a.box(.86+x*.521,3.12,g*.794,.381,.411,.036,3487571);a.line([g*4.54,1.44,0],[g*4.54-.28,6.16,0],.081,8477259),pr(a,[g*4.54-.28,6.1,0],[g*6.38,2.08,0],.075,.022,3487571),pr(a,[g*4.54-.28,6.1,0],[0,2.5,0],.15,.023,3487571),a.line([-4,2.16,g*1.26],[4,2.16,g*1.26],.031,14862753);for(let x=-6;x<=6;x++)a.line([x*.63,1.41,1.26*g],[x*.63,2.16,g*1.26],.03,14862753);for(let x=0;x<3;x++)a.put(new ei(.398,.42,[2.6,.32,.45][x],18),[9983041,14658915,3688548][x],g*.71-1.27,[3.6,4.78,5.11][x],0);e.unshift(new K(16.8+g*.71-1.27,5.29,-7))}const c=wa(a.finish(),.47);c.position.set(16.8,0,-7),c.rotation.y=-.075,i.add(c);const u=[];for(let g=0;g<9;g++){const x=new Ui,v=t();v.blob(0,0,0,.193,.067,.073,14862753),v.blob(.125,.068,0,.069,.071,.066,16772055),v.line([.17,.055,0],[.26,.049,0],.026,13081461),v.line([-.08,-.009,0],[-.278,.057,0],.056,3688548),x.add(v.finish());for(const E of[-1,1]){const B=t();B.blob(0,.07,.19*E,.12,.035,.225,16247514),B.line([0,.07,E*.32],[-.051,.05,.51*E],.059,14862753),B.line([-.038,.058,E*.478],[-.102,-.032,E*.594],.037,3688548),x.add(B.finish())}i.add(x),u.push(x)}const A=new Jc(new Ln(1,24,12),new he({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},density:{value:.35},color:{value:new Yt}},vertexShader:`varying vec3 p; varying vec3 n;
  void main(){p=position;n=(instanceMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(n,1.);}`,fragmentShader:`varying vec3 p;varying vec3 n;uniform float t,density;uniform vec3 color;
  void main(){
   vec3 q=n+vec3(t*.31,0.,0.);
   float thickness=max(0.,dot(p,normalize(cameraPosition-n)));
   float cloud=.76+.13*sin(q.x+q.z*.71+.7*sin(q.x*1.91))+.08*sin(q.z*1.3+q.y*2.);
   gl_FragColor=vec4(color,density*cloud*thickness*thickness);
  }`}),46),m=Yo(482),p=new le;for(let g=0;g<46;g++){const x=m()*6.28,v=34+m()*8;p.makeScale(6+m()*8,.76+m()*2.85,5.6+m()*7),p.setPosition(Math.sin(x)*v,m()*2,Math.cos(x)*v),A.setMatrixAt(g,p)}return i.add(A),(g,x,v)=>{const E=A.material.uniforms;E.t.value=g,E.density.value=.1+.34*Math.max(0,1-x)+.14*Math.max(0,x-2),E.color.value.copy(v).convertSRGBToLinear(),h.rotation.x=.021*Math.sin(g),h.position.y=.07*Math.cos(g),c.rotation.x=.013*Math.cos(.85*g),c.position.y=.04*Math.sin(g*.74),u.forEach((B,C)=>{const M=g*(.113+.014*C)+C*1.71;B.position.set(Math.sin(M)*(9+C*1.63),3.31+.63*C+.7*Math.sin(1.34*M),-9+Math.cos(M)*(6+C)),B.rotation.y=M,B.children[1].rotation.x=-(B.children[2].rotation.x=.21+.46*Math.sin(5*g+4*C)*Math.pow(Math.cos(M),2))})}}const Fd=`
uniform float t;
uniform vec3 sun,zenith,haze,fire,foam,deep;
varying vec3 wp;
float hash(vec2 p) {vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float N(vec2 p) {
 vec2 q=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(hash(q),hash(q+vec2(1,0)),f.x),mix(hash(q+vec2(0,1)),hash(q+1.),f.x),f.y);
}
`,rw=`
void main(){
 vec3 d=normalize(wp-cameraPosition);
 vec2 p=d.xy+vec2(d.z*.5,0.);
 p.x+=t*.003;
 float billow=N(p*vec2(6.,15.));
 float bank=N(p*vec2(3.,14.)+.45*billow)+.42*N(p*vec2(12.,45.))+.17*N(p*vec2(24.,92.));
 vec3 col=mix(haze,zenith,clamp(d.y*1.94+(.5-billow)*.33,0.,1.));
 col=mix(col,foam,.47*smoothstep(.46,1.22,bank));
 float dist=distance(d,sun);
 col=mix(col,haze,.6*exp(-dist*3.2));
 col+=vec3(.23,.09,.018)*exp(-dist*5.)+vec3(.10,.035,0.)*exp(-dist*19.);
 col+=(billow-.5)*vec3(.105,.085,.067)+.054*(bank-.68);
 col=mix(col,fire,1.-smoothstep(.031,.035,dist));
 gl_FragColor=vec4(col*col,1.);
}`,aw=`
uniform sampler2D tDiffuse;
varying vec4 refl;
void main(){
 vec3 ray=normalize(wp-cameraPosition);
 vec2 p=wp.xz;
 float depth=clamp(-ray.y*2.3,0.,1.);
 float roll=N(p*vec2(.59,1.3)+vec2(.08,-.31)*t);
 vec2 q=vec2(p.x*1.65,p.y*6.9+roll*1.42-t*.56);
 float wave=N(q+vec2(t*.15,0.))+.44*N(q*1.88+vec2(1.5,-t*.45))+.32*N(q*.43+t*.22);
 float flake=smoothstep(.93,1.23,wave);
 vec3 c=mix(foam,deep,pow(depth,.7)*.93);
 c+=vec3(.15,.11,.055)*(roll-.5);
 c=mix(c,haze,.42*flake);
 c+=(wave-.89)*vec3(.29,.272,.218);
 vec2 st=refl.xy/refl.w;
 st+=vec2(.016*(wave-.9),.044*(roll-.5)+.025*(wave-.8))*min(.29+depth,1.);
 vec3 mirror=sqrt(texture2D(tDiffuse,clamp(st,.001,.999)).rgb);
 float dark=(1.-smoothstep(.19,.72,mirror.g))*.74;
 c=mix(c,mirror*.94,.14+dark);
 float x=length(normalize(ray.xz)-normalize(sun.xz))+.028*(roll-.5);
 float beam=exp(-x/(.044+.082*depth))*exp(-abs(ray.y+sun.y)*2.1);
 c=mix(c,haze,beam*.45);
 float spark=smoothstep(1.17,1.35,wave+beam*.53-x*.92-.2*depth);
 c=mix(c,mix(fire,vec3(1.,.88,.44),.26+roll*.38),spark*smoothstep(.04,.52,beam)*.96);
 c+=vec3(.08,.075,.058)*smoothstep(1.19,1.33,wave)*roll;
 c=max(c,vec3(.08,.13,.22));
 gl_FragColor=vec4(c*c,1.);
}`;function ea(){const i=[],t=new K(0,1,0);function e(f,a,d,h,c,u=0){f.index&&(f=f.toNonIndexed()),f.deleteAttribute("uv"),f.deleteAttribute("normal");const A=new Yt(a),m=new Float32Array(f.attributes.position.count*3);for(let p=0;p<m.length;p+=3)A.toArray(m,p);f.setAttribute("color",new We(m,3)),i.push(f.rotateZ(u).translate(d,h,c))}function n(f,a,d,h){const c=new K(...f),u=new K(...a),A=u.clone().sub(c),m=c.lerp(u,.5),p=new ei(d*.74,d,A.length(),5);e(p.applyQuaternion(new uo().setFromUnitVectors(t,A.normalize())),h,m.x,m.y,m.z)}function s(f,a,d,h,c,u,A,m=0){e(new Zc(1,1).scale(h,c,u),A,f,a,d,m)}function o(f,a,d,h,c,u,A){e(new ti(h,c,u),A,f,a,d)}function r(f,a,d,h,c,u){const A=[],m=[];for(let x=0;x<=16;x++){const v=x/8-1,E=1-v*v;for(let B of[-1,1])A.push(f+v*d,p(v)*h,a+B*c*E,f+v*d*.89,-.16*h,a+B*c*E*.59);if(x>0){const B=4*x;for(const[C,M]of[[0,1],[2,3],[0,2]])m.push(B+C,B+M,B+C-4,B+M,B+M-4,B+C-4)}}function p(x){return .68+.32*x*x+.087*x}let g=new ne;g.setAttribute("position",new Pt(A,3)),g.setIndex(m),e(g,u,0,0,0)}function l(){const f=Lc(i);return f.computeVertexNormals(),new Zt(f,new Ss({vertexColors:!0,side:be}))}return{put:e,line:n,blob:s,box:o,hull:r,finish:l}}function Td(i,t){const e=ea(),{blob:n,line:s,box:o,finish:r}=e,l=2373969,f=3556709,a=3419456,d=new Ui;d.add(i.clone());for(let h of[-1,1]){if(!t){s([-1.41,.49,h*.32],[.96,.414,h*.375],.029,12684378),n(-1.25,.49,h*.332,.365,.034,.077,9920843);continue}const c=h<0?-.389:.58,u=h>0,A=u?1.05:.816,m=u?l:f,p=10053205;n(c,A-.177,0,.156,.329,.226,m,-.145),n(c+.041,A+.005,0,.129,.115,.239,f),n(c-.014,A-.43,0,.186,.135,.212,m);for(const g of[-1,1]){const x=c+(u?.109:.299);s([c,A-.41,g*.106],[x,.445,g*.127],.097,l),s([x,.47,g*.13],[x+.065,.162,g*.143],.078,m),n(x+.118,.163,g*.142,.14,.058,.069,a),s([c+.016,A+.006,g*.176],[c+.129,A-.241,g*.225],.083,m),s([c+.127,A-.232,g*.225],[c+.373,A-.292,g*.104],.069,f),n(c+.365,A-.284,g*.1,.071,.057,.054,p)}s([c+.03,A+.05,0],[c+.049,A+.195,0],.091,p),n(c+.05,A+.231,0,.119,.146,.111,p),n(c+.015,A+.262,0,.128,.144,.122,a),n(c+.161,A+.215,0,.026,.042,.032,p),n(c+.06,A+.335,0,.195,.042,.169,l,-.055),n(c+.042,A+.393,0,.134,.078,.13,m),n(c+.098,A+.17,0,.082,.083,.106,a),n(c+.055,A+.066,0,.128,.054,.143,u?7819349:5325655),s([c+.386,A-.268,-h*.12],[c-.53,-.047,h*1.59],.036,8804419),n(c-.48,.022,h*1.46,.064,.122,.236,l,-.65)}return pr(e,[1.61,.54,.208],[1.93,.698,-.046],.027,.017),d.add(wa(r(),.36)),d}function cw(){const i=new si,t=Yo(848),e=ea(),n={t:{value:0},sun:{value:new K}},s={zenith:["6095b6","498dd2","816997","3b4688"],haze:["ecc6ab","ffedbd","ffad6e","bd779f"],fire:["ff481d","fff9c5","ff6424","fd4a50"],foam:["9fb8c6","bbe2e2","c79492","837aab"],deep:["326197","1b6797","524780","303875"]};for(const w in s)n[w]={value:new Yt},s[w]=s[w].map(Q=>new Yt("#"+Q).convertLinearToSRGB());function o(w){return`varying vec3 wp;
 ${w?"uniform mat4 textureMatrix; varying vec4 refl;":""}
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;
 ${w?"refl=textureMatrix*vec4(position,1.);":""}
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
 }`}const r=new Zt(new Ln(222,36,20),new he({side:Ke,depthWrite:!1,vertexShader:o(!1),fragmentShader:Fd+rw,uniforms:n}));r.renderOrder=-5;const l=new _s(new oi(320,320),{clipBias:.002,textureWidth:920,textureHeight:536,multisample:0,shader:{uniforms:_s.ReflectorShader.uniforms,vertexShader:o(!0),fragmentShader:Fd+aw}});Object.assign(l.material.uniforms,n),l.rotation.x=-Math.PI/2,i.add(r,l);const f=[];for(let w=0;w<16;w++){const Q=new Ui;Q.rotation.y=w*Math.PI/8;const S=ea(),D=-49-t()*27;for(let R=0;R<24;R++){let F=t()*26-13,I=.6+t()*3.2;const y=t()<.46?5267584:9468810;if(S.box(F,I*.46,D+t()*2,1+t()*3,I,2,y),t()<.35){const b=I+2+t()*4;if(S.line([F,0,D],[F,b,D],.22,4084599),f.length<38&&t()>.34){const _=new K(F,b,D).applyAxisAngle(new K(0,1,0),Q.rotation.y);f.push(_)}}}Q.add(S.finish()),i.add(Q)}for(let w=0;w<13;w++){const Q=w*2.4+1.2,S=27+t()*18,D=Math.sin(Q)*S,R=Math.cos(Q)*S,F=3362672;if(!(Math.abs(D)<6&&R<0||Math.abs(D)<27&&R>16)){e.hull(D,R,3.2+t()*2,1.1,.93,F),e.box(D,.93,R,4,.73,1.4,5858426),e.box(D+.23,2,R,.5,2.4,.48,F);for(const I of[-1,1]){let y=3.2+t()*3.7;const b=D+I*2;e.line([b,.7,R],[b+I*.27,y,R],.067,F),e.line([b+I*.27,y,R],[D+I*3.8,.8,R],.025,3952739),e.line([b+I*.27,y*.87,R],[D-I,1,R],.024,F),e.line([b-.86,y*.69,R],[b+.91,y*.71,R],.042,F)}}}for(const w of[-1,1])for(let Q=0;Q<5;Q++){const S=w*(8+t()*18),D=-28-t()*19,R=3+t()*5,F=4543864;e.line([S,0,D],[S,R,D],.154,F),e.box(S,R*.75,D,1.1,.55,1,F),e.line([S,R*.65,D],[S-w*3.4,R*1.12,D],.09,F),e.line([S,R,D],[S-w*3.4,R*1.12,D],.037,F),e.line([S-w*3.4,R*1.12,D],[S-w*3.4,R*.58,D],.028,F),e.box(S,.21,D,6.8,.5,3,F)}i.add(e.finish());const a=[[-2.05,-1.25,1,.65],[-.3,-9.8,.85,.32],[5.8,-14,.88,.99],[-12.5,-6,.84,2.2],[16.4,3,.91,-.4],[-10.4,10,1.1,-1],[13.5,9,.85,.46]],d=iA(),h=Td(d,!0),c=Td(d,!1);c.rotation.order="YXZ",i.add(c);const u=ew(c,a),A=sw(i,ea),m=ow(i,ea,f),p=new Wu(16772575,10132186,2.09),g=new Ju(16768172,1.92);i.add(p,g);const x=a.map(([w,Q,S,D])=>{let R=h.clone();return R.rotation.order="YXZ",R.scale.setScalar(S),R.position.set(w,0,Q),R.rotation.y=D,i.add(R),R}),v=new Jc(new Ln(1,10,8),new he({transparent:!0,depthWrite:!1,vertexShader:`varying float alpha;
   void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    float thickness=max(0.,dot(position,normalize(cameraPosition-p.xyz)));
    alpha=thickness*thickness*.175*(1.-smoothstep(1.73,3.14,length(instanceMatrix[0].xyz)));
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:"varying float alpha;void main(){gl_FragColor=vec4(.133,.126,.225,alpha);}"}),f.length*8),E=new on;v.frustumCulled=!1,i.add(v);const B=[.135,.29,-.12,-.21],C=[.116,.433,.092,.017];i.fog=new Wc(10400194,.026);function M(w,Q){const S=Math.min(2,Math.floor(Q)),D=Q-S,R=F=>is.lerp(F[S],F[S+1],D);for(const[F,I]of Object.entries(s))n[F].value.copy(I[S]).lerp(I[S+1],D);n.sun.value.set(R(B),R(C),-1).normalize(),n.t.value=w,A(Q),u.voyage.animate(w),m(w,Q,n.foam.value),g.position.copy(n.sun.value),g.position.y+=.46,g.intensity=R([2.35,2.85,2.43,.88]),p.intensity=R([1.86,2.38,1.98,1.64]),g.color.copy(n.haze.value).lerp(n.fire.value,.14).convertSRGBToLinear(),p.color.copy(n.foam.value).lerp(new Yt(.99,.96,.97),.44).convertSRGBToLinear(),i.fog.color.copy(n.foam.value).lerp(n.haze.value,.31).convertSRGBToLinear(),i.fog.density=R([.029,.018,.023,.033]),x.forEach((F,I)=>{const y=w*.9+I;F.rotation.z=.034*Math.cos(1.7*y),F.rotation.x=.052*Math.sin(y),F.position.y=.046*Math.sin(1.7*y),F.position.x=a[I][0]+.24*Math.sin(y*.22)}),f.forEach((F,I)=>{for(let y=0;y<8;y++){const b=(y+w*.49+I)%8;E.position.copy(F),E.position.y+=Math.sqrt(b)+.15*Math.sin(b*2+I),E.position.x-=b*1.06,E.scale.set(.63+b*.337,.66+b*.139,.65+b*.195),E.updateMatrix(),v.setMatrixAt(I*8+y,E.matrix)}}),v.instanceMatrix.needsUpdate=!0}return{...u,scene:i,spawn:{x:0,y:2.12,z:8.35,yaw:0,pitch:-.063},fov:48,update:M}}const{max:Qr,min:au,abs:zn,hypot:jr,ceil:lw}=Math,hc=(i,t,e)=>Qr(t,au(e,i)),sA=(i,t)=>zn(i)<26&&t>-5?hc((4.55-t)*.276,0,.52):zn(i)<13&&t>-67&&t<=-5?.52:0;function dc(i,t,e){const n=zn(i),s=zn(e+41);if(t>79)return!0;if(t<21.8){if(e>50.36||e<-92||n>(e<-7?33.4:27.43))return!1;if(t<10.9){const o=t<2.95?1.14:3.61;if(e>=3&&jr(n-26.2,zn(Math.round((e-26)/9.5)*9.5-e+26))<o||jr(e-49.2,au(zn(n-9.5),zn(n-19)))<o)return!1}}if(e<=3.15&&e>-6.76&&n<2.55+Qr(0,e-.98)*.58&&t<6.35-.19*n*n)return!0;if(e<=-6.76&&e>=-57.38){const o=zn(e+18.25+Math.round((-e-18.25)/15)*15);if(t>9.19&&o<1.84&&n<1.83||t<2.91&&jr(n-10.78,zn(e+10.75+Math.round((-e-10.75)/15)*15))<.74)return!1;if(n<4.42&&t<16.46)return!0;if(n<11.31&&t<7.45&&e>-56){const r=zn(e+7+Math.round((-e-7)/7.5)*7.5);return n>7.16||r>1.67}}if(n<15.45&&e>-6.85&&e<3.12&&t<42.53||n>14.06&&n<26.81&&e>-10.06&&e<3.09&&t<52.4)return!1;if(e>-81.55&&e<-5.2){const o=jr(n,au(0,e+66));if(o<17.7&&t<23.55||o<8.11&&t<34.15||s<8.57&&n<24.96&&t<35.9||jr(n,s)<(t<52?10.02:Qr(1.31,6.1-(t-48)*.185))&&t<78.2)return!1}return!0}function oA(i,t,e,n,s){i=hc(i,-70,70),e=hc(e,-110,72),t=hc(t,1.62,112);let o=n.x,r=n.z,l=n.y;const f=i-o,a=t-l,d=e-r,h=Qr(1,lw(Qr(zn(f),zn(a),zn(d))/.18));for(let c=0;c<h;c++){dc(o+f/h,l,r)&&(o+=f/h),dc(o,l,r+d/h)&&(r+=d/h);const u=1.62+sA(o,r),A=s?u:Qr(u,l+a/h);dc(o,A,r)&&(l=A)}return{x:o,y:l,z:r}}function fw(i,t,e=i,n=t){const s={x:e,y:1.62+sA(e,n),z:n};return dc(s.x,s.y,s.z)?oA(i,s.y,t,s,!0):{x:-1.6,y:1.62,z:33.9}}function uw(i,t,e,n){return oA(i,t,e,n||{x:-1.6,y:1.62,z:33.9},!1)}const{cos:sn,sin:hn,abs:cu,sqrt:lu,PI:Me}=Math,Rs=2*Me,Lt=16770239,ys=16774885,He=15382169,Zs=5662348,Kn=7570594,fu=5460596,il=4474242,On=16565624,hw=9257830,Pc=9797783,ur=66050,dw=65795,Aw=65796;function Ri(i,t,e,n,s,o){const{box:r,lancet:l,pipe:f,finial:a}=i;l(t,e,n,s,o,il,Lt,!0),r(t,e,n+.051,s+.42,.22,.53,Lt);for(const d of[-1,1]){const h=t+d*(s*.5+.09);f(h,e,n+.13,h,e+o-s*.6,n+.13,.108,Lt,8),r(h,e+o-s*.6,n+.13,.37,.263,.38,He),a(h,e+o-s*.58,n+.13,.324,s*.53)}}function pw(i,t,e,n){const{orient:s,box:o,pipe:r,panel:l,finial:f,spire:a,foil:d}=i;for(const h of[Me/2,Me,-Me/2]){s(t,-3.88,h);const c=h===Me?4.76:5.31;for(let u=0;u<3;u++){const A=u*e/3;for(let m=-1;m<=1;m++)Ri(i,m*2.69,A+1.56,c+.03,2.3,e*.24);for(const m of[A+.4,A+e/3-.24])o(0,m,c,9.74,.34,.64,Lt);for(let m=-4;m<=4;m++)d(m,A+e/3-1.1,c+.24,.431)}for(const u of[-1,1]){o(u*4.19,e*.5,c,.68,e,.79,Lt);for(let A=1;A<7;A++)o(u*4.19,e*A/7,c+.14,.91,.216,.87,He);f(u*4.19,e,c,.8,3.41)}}if(s(t,-3.88,0),n){const h=[0,e+9,0];for(let c=0;c<4;c++){const u=c*Me/2+Me/4,A=u+Me/2,m=[6.45*sn(u),e,6.45*hn(u)],p=[6.45*sn(A),e,6.45*hn(A)];l(m,p,h,h,Zs),r(...m,...h,.12,Kn);for(let g=1;g<9;g++){const x=g/10;r(m[0]*x,e+9*(1-x),m[2]*x,p[0]*x,e+9*(1-x),p[2]*x,.047,Kn,5)}}f(0,e+8.43,0,.56,3.3)}else{a(0,e,0,4.99,4.1,He,12,4.96),a(0,e+4.11,0,4.91,.68,Zs,12,.09);for(let h=0;h<12;h++)r(4.94*sn(h*Me/6),e+4.15,4.94*hn(h*Me/6),0,e+4.86,0,.08,Kn);f(0,e+4.7,0,.61,1.64);for(let h=0;h<12;h++){s(t,-3.88,(h+.5)*Rs/12),Ri(i,0,e+.12,4.866,1.69,3.85),f(-1.29,e+3.44,4.87,.68,3.44),o(0,e+4.21,4.76,2.69,.23,.49,Lt);for(let c=-2;c<=2;c++)i.ogive(c*.48,e+4.32,4.76,.253,.45,.078,Lt,null,3)}}s(0,0,0)}function gw(i,t,e){const{box:n,pipe:s,spire:o,finial:r,orb:l,panel:f}=i,a=Math.sign(t);n(t,7.43,e,1.19,14.86,1.4,Lt),n(t+a*.46,4.59,e,.74,9.18,.83,He);for(const d of[.61,3.81,9.23,11.77,14.7])n(t,d,e,1.51,.33,1.61,Lt);for(const d of[-1,1])s(t+.56*a,.39,e+d*.4,t+.56*a,14.8,e+d*.4,.131,ys);r(t,14.85,e,1.24,6.32);for(const d of[-1,1])r(t+.48*a,14.81,e+d*.5,.5,2.62);for(const d of[0,1]){const h=11.4+3.02*d;let c=[t,h,e],u=c;for(let A=1;A<=12;A++){const m=A/12,p=t+(6.7*a-t)*m,g=h+6.06*lu(1-(1-m)**2),x=[p,g,e],v=[p,h+7.17*m+.64,e];s(...c,...x,.34,Lt,8);for(const E of[-1,1])s(c[0],c[1]-.12,e+E*.29,p,g-.12,e+E*.29,.083,He,5);s(...u,...v,.169,ys,6),A%2===0&&s(...v,...x,.141,Lt,6),A<4&&f(c,u,v,x,He),c=x,u=v}}s(t,14.55,e,t+1.19*a,14.98,e,.17,Pc,6,.24),l(t+1.23*a,14.98,e,.28,.227,.24,Lt,7,4),o(t+a*1.29,15.09,e,.18,.26,Lt)}function mw(i){const{orient:t,box:e,pipe:n,spire:s,finial:o,ring:r,disc:l,panel:f,ogive:a}=i;for(const d of[-1,1]){const h=d*6.8;e(h,18.72,-36,.7,13.63,60,Lt),e(13.05*d,6.19,-36,1.24,12.38,60,Lt),f([0,32,-5.8],[0,32,-66],[h*1.07,25.3,-66],[h*1.07,25.3,-5.8],Zs),f([h,14.32,-5.8],[h,14.32,-66],[13.98*d,12.3,-66],[13.98*d,12.3,-5.8],Kn);for(let c=0;c<=48;c++){const u=-6-c*1.25;n(0,32,u,h*1.07,25.3,u,.047,Kn,5),n(h,14.32,u,13.98*d,12.3,u,.036,Zs,5)}for(const c of[14.76,24.47,25.12])e(h,c,-36,1.04,.29,60.18,He);for(let c=0;c<8;c++){const u=-9.75-7.5*c;if(!(cu(u+41)<7.4)){t(0,u,d*Me*.5),Ri(i,0,15.28,7.19,4.92,8.77),Ri(i,0,2.09,13.75,4.66,9.05);for(let A=-3;A<=3;A++)i.foil(A*.94,24.59,7.293,.384);t(0,0,0)}}for(let c=0;c<=8;c++){const u=-6-7.5*c;cu(u+41)<7||c===0||(e(h,19.96,u,1.38,10.88,.91,Lt),o(h*1.02,25.21,u,.86,3.19),gw(i,d*15.21,u),e(d*14.29,5.68,u,1.61,11.36,1.26,Lt))}t(0,-41,d*Me/2),e(0,12.37,18.32,13.51,24.74,9.89,Lt),i.tri(-6.75,24.69,6.75,24.69,0,31.89,23.26,He),l(0,17.68,23.29,4.96,il,48);for(const c of[1.4,3.57,4.92,5.22])r(0,17.68,23.36,c,.21,Lt,36);for(let c=0;c<14;c++){const u=Rs*c/14;n(sn(u)*1.41,17.68+hn(u)*1.41,23.38,sn(u)*4.93,17.68+hn(u)*4.93,23.38,.097,Lt),i.foil(sn(u+Me/14)*3.99,17.68+hn(u+Me/14)*3.99,23.37,.684)}i.lancet(0,.12,23.32,6.42,11.54,7754602,Lt,!0);for(let c=0;c<4;c++)a(0,6.17,23.4+.146*c,3.24+c*.251,5.52+c*.21,.263,Lt);for(const c of[-1,1]){e(c*5.99,12.56,23.35,1.119,25.12,1.13,Lt),o(c*5.99,25.12,23.52,1.23,5.24),n(c*6.8,24.69,23.32,0,31.89,23.32,.21,ys),f([0,32,0],[0,32,23.44],[c*6.95,24.61,23.44],[c*6.95,24.61,0],Zs),f([c*6.6,13.33,6.71],[c*6.6,25.04,6.71],[c*6.6,25.04,22.64],[c*6.6,13.33,22.64],Lt);for(let u=0;u<21;u++)n(0,32,u*1.17,c*6.95,24.61,u*1.17,.04,Kn,5)}t(0,0,0);for(const c of[-1,1]){t(18.4*d,-41,c===1?0:Me);for(const u of[-2.17,2.17])Ri(i,u,2.04,6.85,3.47,8.97),Ri(i,u,14.61,6.85,3.52,9.28);for(let u=-4;u<=4;u++)i.foil(u,12.34,6.93,.454);for(const u of[.67,11.62,13.09,13.56,24.14])e(0,u,6.89,9.42,.27,.48,Lt);for(const u of[-4.12,0,4.12])e(u,12.29,6.91,.54,24.58,.58,He),n(u,.42,7.24,u,24.61,7.24,.152,ys),o(u,24.62,7.07,.73,3.72);t(10.42*d,-41,c===1?0:Me);for(const u of[-1.52,1.52])Ri(i,u,15.31,6.72,2.55,8.27);for(const u of[14.6,24.17])e(0,u,6.86,6.63,.21,.57,Lt)}t(10.96*d,-6,Me),Ri(i,0,16.8,.09,5.12,11.19);for(let c=-3;c<=3;c++)i.foil(c,30.16,.181,.48);for(const c of[15.61,29.18,31.21])e(0,c,.13,8.12,.33,.53,Lt);t(0,0,0)}n(0,32,-6,0,32,-66,.19,Kn);for(let d=0;d<20;d++)o(0,32,-7-d*3,.27,.86);t(0,-41,0),e(0,30,0,13.4,11.08,13.4,Lt),s(0,35.5,0,6.64,7.23,Pc,8,6.54);for(let d=0;d<4;d++){t(0,-41,d*Me*.5);for(let h=-4;h<=4;h++)i.lancet(h*1.28,31.22,6.73,1.13,3.57,Pc,Lt);for(const h of[30.79,35.21])e(0,h,6.84,13.61,.29,.57,Lt)}for(let d=0;d<8;d++){t(0,-41,(d+.5)*Me/4);for(const h of[-1,1])Ri(i,h*1.18,35.95,6.17,1.86,6.35);e(0,42.8,6.19,5.51,.41,.81,Lt),o(2.59,42.87,6.26,1.01,7.24),n(2.59,35.19,6.26,2.59,42.8,6.26,.473,Lt);for(let h=-2;h<=2;h++)i.foil(h,43.52,6.32,.46)}t(0,-41,0);for(const d of[-5.7,5.7])for(const h of[-5.7,5.7])s(d,35.51,h,1.42,6.09,Lt,8,1.2),s(d,41.6,h,1.29,8.31,Kn,8),o(d,49.47,h,.48,1.44);s(0,42.75,0,4.25,31.42,Zs,12,.09);for(let d=0;d<12;d++){const h=d*Rs/12,c=(d+1)*Rs/12,u=(A,m=h)=>[(5.61-A*.45)*sn(m),42.96+A*2.57,(5.61-A*.45)*hn(m)];n(...u(0),...u(12),.13,fu,7,.058);for(let A=0;A<12;A++)n(...u(A),...u(A,c),.075,Kn,6),n(...u(A),...u(A+1,c),.051,Kn,5),n(...u(A,c),...u(A+1),.051,fu,5),A%2===0&&s(...u(A),.128,.48,Kn,5)}n(0,73,0,0,77.37,0,.078,On),n(-.92,76.2,0,.92,76.2,0,.074,On),i.orb(0,74.47,0,.29,.33,.29,On),t(0,0,0)}function Ew(i){const{orient:t,box:e,panel:n,finial:s,pipe:o,spire:r}=i,l=(f,a,d)=>[a*sn(f),d,-66-a*hn(f)];for(let f=0;f<9;f++){const a=f*Me/9,d=(f+1)*Me/9;for(const[h,c,u]of[[13.64,0,12.39],[7.08,12.26,25.33]])n(l(a,h,c),l(d,h,c),l(d,h,u),l(a,h,u),Lt),o(...l(a,h,c),...l(a,h,u),.32,Lt),s(...l(a,h,u),.55,2.51);n(l(a,13.99,12.31),l(d,13.99,12.31),l(d,6.91,14.42),l(a,6.91,14.42),Kn),n(l(a,7.36,25.26),l(d,7.36,25.26),[0,32,-66],[0,32,-66],Zs),o(...l(a,7.36,25.26),0,32,-66,.09,Kn),t(0,-66,Me*.5+(a+d)*.5),Ri(i,0,2.51,13.56,3.23,8.39),Ri(i,0,15.3,7.08,1.86,8.37),f%2===0&&(r(0,.06,12.61,2.24,6.91,Lt,8,2.24),r(0,6.9,12.61,2.49,4.17,Zs,8),i.lancet(0,1.42,14.86,1.39,4.51,il,Lt,!0)),t(0,0,0)}}function xw(i,t,e,n,s){const{ring:o,pipe:r,disc:l}=i;l(t,e,n,s,ur,56);for(const f of[.15,.25,.58,.89,1,1.06])o(t,e,n+.1,f*s,f>1?.38:.137,Lt,48);for(let f=0;f<16;f++){const a=Rs*f/16,d=sn(a),h=hn(a),c=t+d*s*.714,u=e+h*s*.714;r(t+d*s*.15,e+h*s*.15,n+.13,t+d*s,e+h*s,n+.13,.067,Lt);const A=a+Me/16;o(t+sn(A)*s*.716,e+hn(A)*s*.716,n+.12,.135*s,.109,Lt,12),o(t+sn(A)*s*.462,e+hn(A)*s*.462,n+.13,.079*s,.092,Lt,10),o(c,u,n+.14,.056*s,.061,On,8)}}function Zr(i,t,e,n,s,o,r){const{pipe:l,spire:f,orb:a}=i;l(t,e,n,t,e+s,n,.054,On),f(t,e,n,.21,.14,He,8,.091),a(t,e+s,n,.103,.18,.103,On);for(let d=0;d<r;d++){const h=Rs*d/r,c=o*sn(h),u=o*hn(h);l(t,e+s-.49,n,t+c,e+s-.19,n+u,.036,On,6),l(t+c,e+s-.19,n+u,t+c,e+s,n+u,.031,On,6),f(t+c,e+s,n+u,.043,.135,On,7,.104),f(t+c,e+s+.138,n+u,.047,.24,ys,6,.046),a(t+c,e+s+.408,n+u,.046,.091,.046,dw,6,4)}}function ww(i,t,e){const{pipe:n,spire:s,orb:o}=i;for(const[r,l,f,a,d]of[[.51,.21,.991,.991,He],[.72,.24,.96,.877,Lt],[.96,.116,.87,.83,ys],[1.07,.22,.81,.69,He],[1.29,8.08,.68,.68,Lt],[9.3,.31,.733,.92,Lt],[9.59,.22,1.01,1.01,He],[9.81,5.09,.53,.49,ys],[14.68,.25,.68,.88,Lt],[14.93,.29,.88,.88,He]])s(t,r,e,f,l,d,12,a);for(let r=0;r<12;r++){const l=Rs*r/12,f=t+.665*sn(l),a=e+.665*hn(l);n(f,1.17,a,f,9.29,a,.137,r%2?ys:Lt,8),s(f,1.08,a,.188,.3,Lt,8,.136),s(f,9.01,a,.139,.39,He,7,.246),o(f,9.35,a,.18,.214,.18,Lt,6,4),r%2===0&&(n(f,9.81,a,f,14.91,a,.148,Lt,7),s(f,14.74,a,.152,.37,He,7,.23))}}function Cw(i){const{orient:t,box:e,panel:n,lancet:s,pipe:o,ring:r,ogive:l,disc:f,orb:a,spire:d,finial:h}=i;e(0,.303,-36.11,25.01,.434,60.2,Aw),t(0,-6.04,Me);for(const c of[-1,1]){s(7.71*c,1.1,.14,4.13,8.51,ur,Lt,!0);for(let u=0;u<4;u++)s((u*1.54+.77)*c,8.06,.09,1.48,5.42,Pc,Lt)}for(let c=0;c<4;c++)l(0,6.75,.02+.12*c,3.19+c*.258,4.17+c*.36,.3,Lt);t(0,0,0);for(const c of[-1,1]){e(6.36*c,18.52,-36.06,.4,11.87,60.13,Lt),e(6.14*c,11.98,-36.06,.78,1.64,60.13,He),e(6.06*c,11.37,-36.06,1.12,.24,60.13,Lt),e(12.37*c,6.19,-36.06,.27,11.51,60.13,Lt),e(9.06*c,11.48,-36.06,6.77,.33,60.13,Lt);for(const u of[1.15,2.2,10.75,11.13])e(12.2*c,u,-36,.331,.24,59.92,He);for(const u of[12.79,15.93,16.11])e(5.93*c,u,-36,.72,.22,59.94,Lt);for(let u=0;u<=8;u++){const A=-7-u*7.5;if(u<8){const m=A-3.75;t(0,m,-c*Me/2),s(0,2.39,-12.17,5.13,8.09,ur,Lt,!0),s(0,16.21,-6.12,5.03,6.67,ur,Lt,!0);for(let p=-2;p<=2;p++)s(p*1.27,12.94,-6.11,1.21,2.79,p%2?il:ur,Lt);for(let p=0;p<3;p++)l(0,9.41,-5.95+p*.24,3.74-p*.121,4.23-p*.209,.361,p%2?He:Lt);t(0,0,0);for(let p=0;p<17;p++){const g=(p-8)/8,x=9.41+4.21*lu(1-((cu(g)+1)*.5)**2)/.866;x<13.22&&e(5.86*c,(x+13.21)*.5,m+g*3.59,.91,13.25-x,.489,Lt)}u%2===0&&Zr(i,10.78*c,.56,m,1.47,.24,5)}u<8&&ww(i,5.87*c,A),d(12.09*c,.52,A,.59,8.83,Lt,9,.47);for(let m=0;m<=12;m++){const p=m*Me/12,g=m===12?p:(m+1)*Me/12;m<12&&o((9+3.09*sn(p))*c,8.91+2.19*hn(p),A,(9+3.09*sn(g))*c,8.91+2.19*hn(g),A,.185,Lt)}}}e(0,24.44,-36,13.7,.43,60,He);for(let c=0;c<8;c++){const u=-10.75-c*7.5,A=(m,p)=>[5.96*m,15.04+7.75*lu(Math.max(0,1-Math.min(m*m,p*p)))+.52*(1-m*m)*(1-p*p),u+3.75*p];for(let m=-6;m<6;m++)for(let p=-5;p<5;p++){const g=m/6,x=p/5;n(A(g,x),A(g+1/6,x),A(g+1/6,x+.2),A(g,x+.2),c%2?Lt:15979703)}for(const m of[-1,1])for(let p=0;p<20;p++){const g=sn(Me*p/20),x=sn(Me*(p+1)/20),v=A(g,m*g),E=A(x,m*x);o(...v,...E,.189,Lt),o(v[0],v[1]-.124,v[2],E[0],E[1]-.124,E[2],.113,He,6),m===1&&(o(...A(g,1),...A(x,1),.233,Lt),o(...A(g,0),...A(x,0),.131,He))}if(o(0,22.79,u-3.75,0,22.79,u+3.75,.129,Lt),a(0,23.04,u,.461,.363,.461,On),c%2===1&&c<7){const m=11+.43*c;o(0,23,u,0,m,u,.04,fu),Zr(i,0,m-1.1,u,1.37,1.27,15),Zr(i,0,m-.17,u,1.87,.72,8);for(let p=0;p<12;p++){const g=p*Rs/12,x=(p+1)*Rs/12;o(1.27*sn(g),m+.23,u+1.27*hn(g),1.27*sn(x),m+.23,u+1.27*hn(x),.093,On),p%2===0&&o(1.27*sn(g),m+.23,u+1.27*hn(g),0,m+2.61,u,.033,On)}}}e(0,6.06,-65.62,25.64,12.12,.611,Lt),e(0,18.42,-65.62,13.51,12.6,.611,Lt),xw(i,0,16.7,-65.14,5.26);for(let c=-3;c<=3;c++)s(c*2.72,2.16,-65.04,2.66,8.69,ur,Lt,!0);for(const c of[-1,1]){for(let u=0;u<5;u++){const A=c*(6.36+u*1.09),m=u===0?17.3:10.54-u*.26;o(A,1.1,-64.43,A,m,-64.43,.324,Lt,8),h(A,m,-64.43,.77,u===0?2.6:1.58)}for(let u=0;u<4;u++)Zr(i,c*(2.39+u*.87),.9,-60.63,1.94+u*.35,.286,5)}for(let c=0;c<5;c++)e(0,.596+.13*c,-62.06,14.9-c*.96,.136,7.06-c*.68,He);e(0,1.91,-61.41,3.92,1.44,1.32,hw),e(0,2.65,-61.41,4.47,.179,1.59,ys),o(0,2.68,-62,0,8.87,-62,.136,On),o(-1.61,6.91,-62,1.61,6.91,-62,.126,On);for(let c=-3;c<=3;c++)c!==0&&Zr(i,c*.561,2.73,-61.67,.93,.129,3)}const rA=`
  uniform float day, elapsed;
  vec3 blendHour(vec3 a,vec3 b,vec3 c,vec3 d){
    return mix(mix(mix(a,b,smoothstep(0.,1.,day)),c,smoothstep(1.,2.,day)),d,smoothstep(2.,3.,day));
  }
  float hash(vec2 x){
    vec3 p=fract(vec3(x.xyx)*vec3(.1513,.2371,.1349));
    p+=dot(p,p.zxy+23.);
    return fract((p.x+p.y)*p.z);
  }
  float noise(vec2 x){
    vec2 p=floor(x), q=fract(x);
    q=q*q*(3.-2.*q);
    return mix(mix(hash(p),hash(p+vec2(1,0)),q.x),
      mix(hash(p+vec2(0,1)),hash(p+1.),q.x),q.y);
  }
  vec3 haze(){
    return blendHour(vec3(.87,.80,.93),vec3(1.,.89,.79),vec3(1.,.78,.56),vec3(.99,.49,.51));
  }
`,vw=`
  varying vec3 vPos,vPigment;
  uniform sampler2D relief, heights;
  ${rA}
  // Broken cobalt, vermilion and citrine panes held by an iron lattice.
  vec3 jewels(vec2 p) {
    vec2 q=vec2(p.x+p.y,p.y-p.x)*2.47;
    vec2 edge=abs(fract(q)-.5);
    float lead=smoothstep(.389,.484,max(edge.x,edge.y));
    float d=hash(floor(q));
    vec3 hue=d<.26?vec3(.18,.42,.984):d<.46?vec3(.92,.24,.395):
      d<.69?vec3(.25,.75,.99):d<.83?vec3(1.,.79,.29):vec3(.62,.46,.955);
    float medallion=length(fract(vec2(p.x*.746,p.y*.68))-.5);
    hue=mix(hue,vec3(1.,.86,.53),1.-smoothstep(.015,.041,abs(medallion-.381)));
    hue*=.84+.24*noise(p*.98);
    return mix(hue,vec3(.175,.135,.36),lead*.85);
  }
  float bay(float z){return mod(z+14.5,7.5)-3.75;}
  vec3 paneLight(vec3 p,vec3 sun){
    float dir=sign(sun.x);
    float travel=12.2-dir*p.x;
    vec2 hitPoint=vec2(bay(p.z+travel*.45+day),p.y+travel*(.32+.32*sun.y));
    float w=1.-smoothstep(2.14,2.72,abs(hitPoint.x));
    w*=smoothstep(1.95,2.59,hitPoint.y)*(1.-smoothstep(9.32,10.65,hitPoint.y+hitPoint.x*hitPoint.x*.183));
    vec2 ripple=hitPoint+vec2(.1,.094)*noise(p.xz*2.);
    return w*(.69+.25*sun.y)*smoothstep(0.,.48,abs(sun.x))*
      mix(jewels(ripple),jewels(ripple*.6+.21),.49);
  }
  vec3 navePaint(vec3 p,vec3 n,vec3 sun,vec3 dark,vec3 key,vec3 c){
    float u=abs(p.x), y=p.y, z=p.z;
    float across=dot(n,normalize(vec3(sun.x,.81,.25)));
    bool window=vPigment.r<.01 && vPigment.b<.0099;
    bool candle=vPigment.r<.01 && vPigment.b>.01 && vPigment.b<.013;
    vec3 transmitted=paneLight(p,sun);
    float wallGlow=.7*smoothstep(7.,12.,u)+.47*smoothstep(12.,20.,y);
    float sconce=1.-smoothstep(.0,3.8,length(vec2(mod(z+14.5,15.)-3.75,y-2.24))+abs(u-10.78)*.43);
    float nearDoor=(1.-smoothstep(.0,13.,-z))*(1.-smoothstep(.0,4.8,u));
    float shaft=(.62+.38*noise(p.xz*.3))*smoothstep(-.2,1.,across);
    vec3 stone=mix(dark,vec3(.765,.679,.618)*c,.29+.41*shaft);
    stone+=wallGlow*vec3(.113,.112,.145)+key*(.212*nearDoor+.21*shaft);
    stone+=transmitted*.386+vec3(.341,.155,.08)*sconce;
    stone+=vec3(.245,.144,.091)*(1.-smoothstep(.5,7.1,abs(z+61.4)));
    if(abs(p.z+65.14)<.57 && distance(p.xy,vec2(0.,16.7))<5.58) stone*=.73;
    if(p.y<.524) {
      vec2 uv=p.xz;
      // Limestone and violet marble inlay, mirrored bands and lozenges.
      vec2 tile=vec2(uv.x+uv.y,uv.x-uv.y)*.79;
      float joints=smoothstep(.45,.5,max(abs(fract(tile.x)-.5),abs(fract(tile.y)-.5)));
      float ivory=mod(floor(tile.x)+floor(tile.y),2.);
      float border=abs(u-2.73);
      float ring=abs(length(vec2(p.x,bay(p.z)))-1.27);
      vec3 inset=mix(vec3(.36,.347,.535),vec3(.78,.721,.677),ivory);
      if(border<.49) inset=border<.277 ? vec3(.427,.26,.39):vec3(.82,.64,.39);
      if(ring<.105)inset=vec3(.85,.683,.419);
      if(u>3.51) inset=mix(inset,vec3(.624,.56,.594),.67);
      float seam=hash(floor(tile))*.079-joints*.06;
      float pillar=length(vec2(u-5.87,mod(z+10.75,7.5)-3.75));
      vec3 stoneTile=(inset+seam)*(.55+.25*smoothstep(1.,3.,pillar));
      vec3 ray=normalize(p-cameraPosition);
      float fresnel=pow(max(0.,1.+ray.y),2.);
      vec2 echo=vec2(bay(p.z+ray.z*3.),p.x+ray.x*3.);
      vec3 glint=vec3(.34,.25,.36)+vec3(.19,.19,.05)*noise(echo*.96);
      stone=stoneTile+transmitted*.56+nearDoor*key*.31+glint*fresnel*.28;
    }
    if(window){
      vec2 q=(p.z< -64. || p.z> -6.5)?p.xy:vec2(p.z,p.y);
      stone=jewels(q)*(.89+.19*sun.y)+key*.096;
      if(p.z< -64. && y>11.) {
        vec2 delta=p.xy-vec2(.0,16.7);
        float ray=atan(delta.y,delta.x);
        float wheel=sin(ray*8.+length(delta)*.71);
        stone+=wheel*vec3(.058,-.014,-.064);
      }
    }
    if(candle) stone=vec3(1.,.92,.52)+.05*sin(elapsed*6.+p.x);
    return stone;
  }
  float castShade(vec3 p, vec3 sun){
    float amount=0.;
    for(int j=0;j<11;j++){
      float stepSize=.31+float(j)*.43+float(j*j)*.184;
      vec3 q=p+stepSize*sun;
      float y=texture2D(heights,(q.xz+vec2(96.,116.))/192.).r*80.;
      amount=max(amount,smoothstep(.09,.79,y-q.y)*(1.-stepSize*.014));
    }
    return amount;
  }
  void main(){
    vec3 n=normalize(cross(dFdx(vPos),dFdy(vPos)));
    vec2 uv=abs(n.y)>.67?vPos.xz:vec2(abs(n.x)>.735?vPos.z:vPos.x,vPos.y);
    bool plaza = vPos.y<0.;
    bool interior=vPos.z< -6.01 && vPos.z> -65.58 && vPos.y>.02 &&
      vPos.y<24.36 && abs(vPos.x)<(vPos.y>12.?6.42:12.31);
    bool river=vPigment.r<.01 && vPigment.b>.021;
    vec3 source = vPigment;
    vec3 sun=blendHour(vec3(-2.4,.63,1.),vec3(-.62,1.14,1.),vec3(1.72,.58,1.),vec3(2.24,.19,1.));
    float lit=max(0.,dot(n,normalize(sun)));
    float shadow=0.;
    if(vPos.z<4. && vPos.z>=0. && !plaza && abs(vPos.x)<26.){
      for(int j=0;j<9;j++){
        float t=float(j)*.078+.14;
        t+=.022*float(j*j);
        vec2 p=(vPos.xy+vec2(32.,1.)+sun.xy*t)/64.;
        float d=texture2D(relief,p).r*5.-vPos.z-t;
        shadow=max(shadow,smoothstep(.02,.27,d)*(1.-t*.136));
      }
      vec2 q=vec2(abs(vPos.x),vPos.y);
      float vault=max(1.-smoothstep(.84,1.07,length(q/vec2(4.11,10.74))),
                      1.-smoothstep(.84,1.07,length((q-vec2(10.35,0.))/vec2(2.86,7.9))));
      shadow=max(shadow,vault*.94*(1.-smoothstep(.27,1.56,vPos.z)));
    } else if(!plaza && vPos.z>4.){
      // The shopfronts receive warmth reflected from the square.
      lit=max(lit,.24+.12*noise(uv*.56));
      if(source.r>.97 && source.b<.5) lit+=.52;
      if(source.g>source.b && source.b<.48){
        lit=max(lit,.52);
      }
    }
    if(plaza){
      uv=vPos.xz;
      vec2 blocks=uv*vec2(1.47,2.46)+.052*noise(uv*4.);
      blocks.x+=floor(blocks.y)*.5;
      vec2 mortar=abs(fract(blocks)-.5);
      float joint=smoothstep(.418,.504,max(mortar.x,mortar.y));
      float block=hash(floor(blocks));
      source=mix(vec3(.684,.601,.666),vec3(.97,.91,.81),block)*(.996-joint*.28);
      lit+=.19*(fract(blocks.y)-.5)*joint;
      if(abs(uv.x)<85. && abs(uv.y+20.)<85.) {
        shadow=castShade(vPos,sun);
        float d=uv.y>0. ? min(29.-abs(uv.x),min(52.-uv.y,uv.y-3.)):min(35.-abs(uv.x),uv.y+94.);
        shadow=max(shadow,.44*(1.-smoothstep(0.,4.,d)));
      }
      float field=smoothstep(126.,189.,max(abs(uv.x),abs(uv.y+14.)));
      source=mix(source,vec3(.48,.74,.61),field);
    } else if(!interior && vPos.z< -8. && abs(n.y)>.51 && vPos.y<33. && abs(vPos.x)<27. && vPos.z> -86.) {
      shadow=castShade(vPos,sun);
    } else if(vPos.z<0. && vPos.z> -6.2 && abs(vPos.x)<3.34 && vPos.y<7.14){
      shadow=.8;
    }
    // Pitted limestone and shallow chisel marks, fixed in world space.
    if(!plaza && source.r>.62 && abs(n.y)<.7) {
      vec2 coursing=uv*vec2(1.037,2.75);
      coursing.x+=floor(coursing.y)*.5;
      vec2 gap=abs(fract(coursing)-.5);
      float seam=smoothstep(.462,.505,max(gap.x,gap.y));
      source*=.938+.113*hash(floor(coursing))-.109*seam;
      lit-=seam*.026;
    }
    float grain=noise(uv*vec2(5.,2.)+noise(uv*12.))-.5;
    float wash=noise(uv*.38+grain*.21)-.5;
    float fleck=noise(uv*vec2(3.1,5.9)+vec2(uv.y,uv.x)*1.3)-.5;
    vec3 key=blendHour(vec3(.99,.79,.8),vec3(1.1,1.02,.86),vec3(1.03,.765,.48),vec3(1.02,.518,.475));
    vec3 fill=blendHour(vec3(.555,.534,.83),vec3(.575,.553,.776),vec3(.61,.486,.74),vec3(.53,.342,.649));
    float amount=smoothstep(.02,.69,lit+.1*wash+.075*grain+.045*fleck);
    amount*=1.-.91*min(1.,shadow);
    vec3 dark=fill*(.45+.53*source);
    dark*=.84+.12*n.y+.115*lit;
    vec3 bright=key*mix(pow(source,vec3(1.12)),vec3(1.),.15);
    vec3 color=mix(dark,bright,amount);
    if(vPos.z<2.8 && vPos.z>.016 && abs(vPos.x)<5.4 && vPos.y<6.6) {
      float shade=smoothstep(.33,.99,abs(vPos.x)*.15);
      color*=1.-shade*.067;
    }
    if(vPigment.g>vPigment.r*1.25 && vPigment.g>vPigment.b*1.14 && vPos.z>3.){
      vec2 leaves=vPos.xy+vec2(.65,.54)*vPos.z;
      float flecks=noise(leaves*vec2(11.,19.)+3.*noise(leaves*3.));
      float dapple=noise(leaves*vec2(2.,4.))*.36+flecks*.51+lit*.19;
      color=mix(vec3(.141,.289,.288),vec3(.847,.827,.342),smoothstep(.17,.93,dapple));
      color+=vec3(-.054,.07,.027)*(1.-lit);
    }
    if(interior) color=navePaint(vPos,n,sun,dark,key,source);
    if(river)color=mix(vec3(.28,.59,.76),haze(),.48*noise(uv*vec2(.25,2.1)+elapsed*.13));
    float bark=noise(vec2(uv.x*37.,uv.y*9.)+noise(uv*4.))-.5;
    color+=bark*vec3(.151,.117,.095)*(1.-smoothstep(8.,41.,distance(cameraPosition,vPos)));
    color+=wash*vec3(.145,.079,-.046)+grain*vec3(.16,.18,.16)+fleck*vec3(.11,.058,-.035);
    float dist=distance(vPos,cameraPosition);
    float fog=mix(.0048,.0011,smoothstep(0.,1.,day))*(interior?.56:1.);
    float veil=1.-exp(-dist*fog);
    float farFog=smoothstep(75.,221.,dist);
    color=mix(color,haze(),max(veil,farFog));
    gl_FragColor=vec4(pow(max(vec3(.045),color),vec3(2.18)),1.);
    #include <colorspace_fragment>
  }
`,{cos:Mw,sin:Bw,PI:Za,abs:Qw}=Math,Eo=16441273,ar=5724037,cr=8738418;function Dw(i){const{orient:t,box:e,roof:n,tri:s,pipe:o,spire:r,panel:l,orb:f}=i;let a=7184;const d=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,h=[14789524,14731422,13806998,15914930,15384478];function c(u,A,m,p){t(u,A,m);for(let g=0;g<p;g++){const x=(g-(p-1)/2)*7.14,v=9+d()*5.3,E=h[g%5],B=d()>.6?cr:Eo,C=3.44+d()*1.47;e(x,v*.5,-3.84,7.14,v,7.65,E),n(x,v,3.61,C,ar);for(const M of[0,-7.6])s(x-3.57,v,x+3.57,v,x,v+C,M,E);for(const M of[-1,1])o(x+M*3.62,v,.12,x,v+C,.12,.14,B,5),e(x+M*3.35,v*.5,.06,.201,v,.29,B);e(x+1.61,v+1.92,-3,.82,4.18,1.08,cr),e(x+1.61,v+4,-3,.95,.22,1.21,Eo);for(let M=0;M<3;M++){const w=v*(M+.5)/3;e(x,w+v/6,.06,7.18,.14,.33,B),e(x,w+v/6,-7.71,7.18,.17,.25,B);for(const Q of[-1,0,1]){const S=x+2.16*Q;if(e(S,w,-7.71,1.29,2.14,.22,ar),e(S,w,-7.84,.095,2.15,.081,E),e(S,w+.12,-7.83,1.31,.101,.136,E),M===0&&Q===0){e(S,1.44,.045,1.83,2.87,.21,cr);for(const D of[-1,1])e(S+D*.98,1.5,.17,.23,3,.38,Eo);e(S,2.93,.19,2.32,.23,.5,Eo);for(let D=0;D<3;D++)e(S,.59+D*.82,.164,1.48,.64,.051,ar);f(S+.64,1.22,.254,.09,.09,.084,15907937,6,3)}else{e(S,w,.06,1.31,2.27,.144,d()>.84?16759388:ar),e(S,w-1.12,.13,1.55,.186,.373,Eo),e(S,w+.31,.17,1.34,.09,.131,B),e(S,w,.17,.086,2.29,.131,B);for(const D of[-1,1])e(S+D*.7,w,.13,.109,2.24,.26,Eo)}}}}}c(35,-51,-Za/2,13),c(-35,-51,Za/2,13),c(0,-94,0,10);for(let u=-7;u<=7;u++)for(let A=-8;A<=7;A++){const m=u*20.8,p=A*20.2;if(Qw(m)<51&&p>=-108&&p<=69||m>90&&m<135)continue;const g=d()>.5?0:Za/2;t(m,p,g);for(let x=0;x<3;x++){const v=(x-1)*5.86,E=6.63+d()*8.7,B=5.12+d()*2,C=h[d()*5|0],M=d()>.74?9788768:ar;e(v,E*.5,0,5.89,E,B*2,C);for(const w of[-1,1]){l([v,E+2.86,B],[v,E+2.86,-B],[v+w*2.94,E,-B],[v+w*2.94,E,B],M),s(v-2.94,E,v+2.94,E,v,E+2.86,B*w,C);for(let Q=1;Q<4;Q++)e(v,E*Q*.25,B*w,4.89,.73,.11,ar)}e(v-1.3,E+1.74,1.76,.64,3.56,.84,cr)}for(let x=0;x<4;x++){const v=d()*18-9;r(v,0,8.13,.27,3.19,cr,5,.21),f(v,4.06,8.13,1.47,2.14,1.37,d()<.5?8035445:9809514,6,4)}}t(0,0,0),e(114,.024,0,37,.04,580,65798);for(let u=-3;u<=3;u++){e(114,.88,u*49,41,.48,5.14,Eo);for(let A=0;A<5;A++)e(100+A*7,.52,u*49,.92,.94,5.91,cr)}for(let u=0;u<52;u++){const A=u*2*Za/52,m=201+d()*33;f(m*Mw(A),-12,m*Bw(A),28+d()*39,24+d()*35,28+d()*39,u%2?7770749:6521737,12,6)}}const un=Math.PI,Nn=2*un,{cos:ge,sin:ae,abs:uu,sqrt:Dr,max:hr,min:Bo}=Math,Kt=16770239,mn=16774885,bn=15183236,nn=16105125,Qn=8868979,yo=6051715,gs=6712481,hu=4541586,ds=10781076;function Sw(i=262144){let t=0,e=0,n=new Float32Array(i*3),s=new Uint8Array(i*3),o=new Uint32Array(i*6),r=0,l=0,f=0,a=1;function d(I,y,b){r=I,l=y,f=ae(b),a=ge(b)}function h(I){const y=new I.constructor(i*(I===o?6:3));return y.set(I),y}function c(I,y,b,_){t+4>=i&&(i*=2,n=h(n),s=h(s),o=h(o));const N=t++*3;n[N]=r+I*a+b*f,n[N+1]=y,n[N+2]=l+b*a-I*f,s[N]=_>>16,s[N+1]=_>>8,s[N+2]=_}function u(I,y,b,_){o[e++]=I,o[e++]=y,o[e++]=b,_!==void 0&&(o[e++]=I,o[e++]=b,o[e++]=_)}function A(I,y,b,_,N,k,Y,j){u(t,t+1,t+2),c(I,y,Y,j),c(b,_,Y,j),c(N,k,Y,j)}function m(I,y,b,_,N){u(t,t+1,t+2,t+3),c(I[0],I[1],I[2],N),c(y[0],y[1],y[2],N),c(b[0],b[1],b[2],N),c(_[0],_[1],_[2],N)}function p(I,y,b,_,N,k,Y,j,P=7,O=Y){const G=_-I,J=N-y,V=k-b,tt=Dr(G*G+J*J+V*V)||1,q=Dr(G*G+V*V),ft=q>1e-7?V/q:1,mt=q>1e-7?-G/q:0,lt=J*mt/tt,Dt=(V*ft-G*mt)/tt,Rt=-J*ft/tt,wt=t;for(let rt=0;rt<P;rt++){const ut=Nn*rt/P,Mt=ge(ut),_t=ae(ut),kt=ft*Mt+lt*_t,W=Dt*_t,Ft=mt*Mt+Rt*_t;c(I+Y*kt,y+Y*W,b+Y*Ft,j),c(_+O*kt,N+O*W,k+O*Ft,j)}for(let rt=0;rt<P;rt++){const ut=wt+rt*2,Mt=wt+(rt+1)%P*2;u(ut,ut+1,Mt+1,Mt)}}function g(I,y,b,_,N,k,Y,j=8,P=5){let O=t;for(let G=0;G<=P;G++){const J=un*G/P,V=ae(J),tt=ge(J),q=t;for(let ft=0;ft<j;ft++){const mt=Nn*ft/j;c(I+_*V*ge(mt),y+N*tt,b+k*V*ae(mt),Y)}if(G>0)for(let ft=0;ft<j;ft++){const mt=(ft+1)%j;u(O+ft,O+mt,q+mt,q+ft)}O=q}}function x(I,y,b,_,N,k){u(t,t+1,t+2,t+3),c(I-_/2,y-N/2,b,k),c(I+_/2,y-N/2,b,k),c(I+_/2,y+N/2,b,k),c(I-_/2,y+N/2,b,k)}function v(I,y,b,_,N){for(const k of[-1,1])u(t,t+1,t+2,t+3),c(I,y+_,.04,N),c(I,y+_,-7.62,N),c(I+k*b,y,-7.62,N),c(I+k*b,y,.04,N)}function E(I,y,b,_,N,k,Y){const j=t;for(const P of[b-k/2,b+k/2])c(I-_/2,y-N/2,P,Y),c(I+_/2,y-N/2,P,Y),c(I+_/2,y+N/2,P,Y),c(I-_/2,y+N/2,P,Y);u(j,j+1,j+2,j+3),u(j+4,j+5,j+6,j+7);for(let P=0;P<4;P++){const O=(P+1)%4;u(j+P,j+O,j+4+O,j+4+P)}}function B(I,y,b,_,N,k,Y){const j=Dr((b-I)**2+(_-y)**2)||1,P=(_-y)*k*.5/j,O=(I-b)*k*.5/j,G=t;c(I-P,y-O,N,Y),c(b-P,_-O,N,Y),c(I+P,y+O,N,Y),c(b+P,_+O,N,Y),c(I,y,N+k*.68,Y),c(b,_,N+k*.68,Y),u(G,G+1,G+5,G+4),u(G+2,G+3,G+5,G+4)}function C(I,y,b,_,N,k,Y=6,j=0){const P=t;for(let O=0;O<Y;O++){const G=Nn*O/Y;c(I+_*ge(G),y,b+_*ae(G),k),c(I+j*ge(G),y+N,b+j*ae(G),k)}for(let O=0;O<Y;O++){const G=P+2*O,J=P+2*((O+1)%Y);j?u(G,G+1,J+1,J):u(G,G+1,J),O>0&&O<Y-1&&(j&&u(P+1,G+1,J+1),u(P,G,J))}}function M(I,y,b,_,N,k,Y=10){for(let j=0;j<Y;j++){const P=Nn*j/Y,O=Nn*(j+1)/Y;B(I+_*ge(P),y+_*ae(P),I+_*ge(O),y+_*ae(O),b,N,k)}}function w(I,y,b,_,N,k=12){for(let Y=0;Y<k;Y++){const j=Nn*Y/k,P=Nn*(Y+1)/k;A(I+_*ge(j),y+_*ae(j),I+_*ge(P),y+_*ae(P),I,y,b,N)}}function Q(I,y,b,_,N,k,Y,j,P=8){for(const O of[-1,1]){let G=I+O*_,J=y;for(let V=1;V<=P;V++){const tt=V*un/3/P,q=I+O*_*(2*ge(tt)-1),ft=y+N*ae(tt)/.8660254;j&&A(I,y,G,J,q,ft,b-.016,j),k&&B(G,J,q,ft,b,k,Y),G=q,J=ft}}}function S(I,y,b,_,N=4){w(I,y,b,_,ds),M(I,y,b+.02,_,.15*_,mn,12);for(let k=0;k<N;k++){const Y=Nn*k/N+un/2;M(I+_*.49*ge(Y),y+_*.49*ae(Y),b+.03,_*.39,_*.12,Kt,6)}}function D(I,y,b,_,N,k=hu,Y=Kt,j=!1){const P=_*.5,O=y+N-Bo(_*.86,N*.58);x(I,(O+y)/2,b,_,O-y,k),Q(I,O,b+.016,P,y+N-O,_*.12,Y,k,5);for(const G of[-1,1])B(I+P*G,y,I+P*G,O,b,_*.12,Y);if(B(I-P,y,I+P,y,b,_*.13,Y),!!j){for(const G of[-1,1]){p(I+G*P,y,b+.015,I+G*P,O,b+.015,_*.055,Y),p(I+G*_*.25,y,b+.018,I+G*_*.25,O-.2*_,b+.018,.018*_,yo,5);let J=I+P*G,V=O;for(let tt=1;tt<=6;tt++){const q=tt*un/18,ft=I+G*P*(2*ge(q)-1),mt=O+(y+N-O)*ae(q)/.8660254;p(J,V,b+.02,ft,mt,b+.02,_*.055,Kt,6),J=ft,V=mt}}p(I,y,b+.022,I,O+.13*_,b+.022,_*.05,Y),B(I,y,I,O+.1*_,b+.035,_*.07,Y);for(const G of[-1,1])Q(I+G*_*.25,O-_*.23,b+.035,P*.5,_*.36,_*.07,Y,null,4);for(let G=y+.33*_;G<O-.31*_;G+=.41*_)B(I-P,G,I+P,G,b+.022,_*.024,yo);M(I,O+.34*_,b+.035,P*.32,_*.065,Y)}}function R(I,y,b,_,N){C(I,y,b,_*.51,N*.89,Kt);for(let k=0;k<5;k++){const Y=k*.16;C(I,y+N*Y,b,_*(.68-.57*Y),N*.075,k%2?mn:nn,5,_*(.53-.56*Y))}C(I,y+N*.8,b,_*.16,N*.3,mn,5),E(I,y+N*.94,b,_*.48,.06*N,_*.18,mn)}function F(){const I=new ne;return I.setAttribute("position",new We(n.slice(0,t*3),3)),I.setAttribute("pigment",new We(s.slice(0,t*3),3,!0)),I.setIndex(new We(o.slice(0,e),1)),I}return{orient:d,box:E,quad:x,roof:v,tri:A,rib:B,spire:C,ring:M,disc:w,ogive:Q,foil:S,lancet:D,finial:R,finish:F,panel:m,pipe:p,orb:g}}function Rw(i){const{box:t,quad:e,tri:n,rib:s,spire:o,ring:r,disc:l,ogive:f,foil:a,lancet:d,finial:h,pipe:c,orb:u,panel:A}=i;function m(E,B,C,M){l(E,B,C,M,hu,48);for(const[w,Q,S]of[[1.07,.095,Kt],[1,.055,mn],[.91,.06,nn],[.55,.033,Kt],[.24,.045,mn]])r(E,B,C+.04,M*w,Q*M,S,48);for(let w=0;w<16;w++){const Q=Nn*w/16,S=ge(Q),D=ae(Q);s(E+S*M*.21,B+D*M*.21,E+S*M*.91,B+D*M*.91,C+.06,M*.033,Kt),c(E+S*M*.21,B+D*M*.21,C+.082,E+S*M*.91,B+D*M*.91,C+.082,.079,Kt);for(let F=0;F<6;F++){const I=.22+F*.118,y=I+.118,b=Q+un/8,_=[6844832,7033736,8736378,4818090,7303848];A([E+I*M*S,B+I*M*D,C+.01],[E+y*M*S,B+y*M*D,C+.01],[E+y*M*ge(b),B+y*M*ae(b),C+.01],[E+I*M*ge(b),B+I*M*ae(b),C+.01],_[(w+F*3)%5]),c(E+y*M*S,B+y*M*D,C+.019,E+y*M*ge(b),B+y*M*ae(b),C+.019,.029,yo,5)}const R=Q+Nn/32;for(const[F,I]of[[.73,.134],[.438,.078]]){const y=E+M*F*ge(R),b=B+M*F*ae(R);if(l(y,b,C+.03,M*I,[9853848,6845622,7051713,11363208][w%4]),r(y,b,C+.072,M*I,M*.032,mn),F>.6&&r(y,b,C+.08,M*I*.5,M*.026,nn,6),F>.6)for(let _=0;_<6;_++){const N=_*un/3;c(y+ge(N)*M*I*.51,b+ae(N)*M*I*.51,C+.079,y+ge(N)*M*I,b+ae(N)*M*I,C+.079,.046,Kt,5)}}}a(E,B,C+.1,M*.214,6)}function p(E,B,C,M,w){n(E-M,B,E+M,B,E,B+w,C,Kt),n(E-M*.84,B,E+M*.84,B,E,B+w*.87,C+.04,ds);for(const Q of[-1,1]){s(E+Q*M,B,E,B+w,C+.02,M*.105,mn),s(E+Q*.91*M,B,E,B+w*.91,C+.08,M*.045,bn);for(let S=0;S<12;S++){const D=S/12,R=E+Q*M*(1-D),F=B+w*D;o(R,F,C+.09,M*.052,w*.062,Kt,4)}}h(E,B+w-.27,C+.09,M*.16,M*.48),a(E,B+w*.455,C+.16,M*.234,5);for(let Q=-3;Q<=3;Q++){const S=M*.174,D=w*(.24-.02*uu(Q));d(E+Q*S,B,C+.1,S,D,Qn,Kt)}}function g(E,B,C,M,w){const Q=ae(E*3.13)*.12;o(E,B,C,.58*M,w*.06,nn,8,M*.69),o(E,B+w*.06,C,.72*M,w*.04,mn,8,M*.62),o(E,B+w*.1,C,.52*M,w*.54,Kt,12,M*.37),u(E,B+w*.637,C,.46*M,.15*w,.39*M,Kt),u(E,B+w*.838,C,.26*M,.116*w,.31*M,bn),u(E+M*Q,B+w*.852,C+M*.185,.195*M,.081*w,.22*M,Kt),u(E+M*Q,B+w*.844,C+M*.401,.048*M,.022*w,.069*M,Kt,7,5),o(E,B+w*.91,C,.281*M,w*.072,Kt,8,.109*M);for(let S=-4;S<=4;S++){const D=S/4,R=D*1.45;c(E+ae(R)*M*.48,B+w*.12,C+ge(R)*M*.493,E+M*(ae(R)*.31+.087),B+w*(.583-.07*uu(D)),C+ge(R)*M*.32,M*.061,S%2?Kt:mn,5,M*.037)}for(const S of[-1,1])c(E+S*M*.38,B+w*.71,C,E+S*M*.519,B+w*.535,C+.21*M,M*.17,Kt,7),c(E+S*M*.519,B+w*.535,C+.21*M,E+S*.055*M,B+w*(.61+S*.03),C+.49*M,M*.17,mn,7,M*.106),u(E+S*.075*M,B+w*(.611+S*.03),C+.49*M,.08*M,.038*w,.087*M,nn,6,4),u(E+S*.21*M,B+w*.126,C+M*.39,.153*M,.028*w,.239*M,Kt,6,4);if(M>.47&&w>2.47&&B<4){const S=E+M*Q,D=B+w*.852,R=C+M*.185;for(const I of[-1,1]){u(S+I*.084*M,D+.005*w,R+.193*M,.052*M,.0082*w,.024*M,9597057),c(S+I*.027*M,D+.022*w,R+.213*M,S+I*.14*M,D+.023*w,R+.153*M,.022*M,nn);for(let y=0;y<5;y++){const b=.18+.035*ae(y*2+E);u(S+I*b*M,D+(.05-.029*y)*w,R+.08*M,M*.063,.027*w,M*.086,bn,7,4)}for(let y=0;y<5;y++){const b=.344+.024*y;c(E+I*.389*M,B+w*.706,C+M*.14,E+I*b*M,B+w*(.46-.061*y),C+M*.394,M*.057,y%2?nn:Kt,7,M*.032)}for(let y=0;y<7;y++){const b=y/7,_=(y+1)/7;c(E+I*M*.41*b,B+w*(.676+.073*b*b),C+M*(.404-.18*b*b),E+I*M*.41*_,B+w*(.676+.073*_*_),C+M*(.404-.18*_*_),M*.043,mn)}}const F=ae(E*9.24)>.2;u(S,D-.029*w,R+.198*M,M*.071,.006*w,M*.025,nn),F?c(S,D-.038*w,R+.148*M,S-M*.021,D-.118*w,R+.197*M,M*.142,bn,9,M*.012):r(S,D,C-.054*M,.397*M,.078*M,bn,18),u(E,B+.676*w,C+M*.433,.093*M,.017*w,M*.046,bn),ae(E*3.4)>.1?(t(E-.119*M,B+w*.6,C+.514*M,.34*M,.13*w,M*.109,nn),t(E-.119*M,B+w*.6,C+.582*M,.283*M,.109*w,M*.026,Kt),t(E-.119*M,B+w*.6,C+.599*M,.033*M,.077*w,M*.016,bn),t(E-.119*M,B+w*.615,C+.599*M,.168*M,.008*w,M*.016,bn)):c(E+.252*M,B+.298*w,C+.552*M,E+.221*M,B+.754*w,C+.46*M,.027*M,bn);for(let I=0;I<7;I++){const y=I/6;c(E-.38*M,B+w*(.43-.037*y),C+.327*M,E+M*.29,B+w*(.569-.079*y),C+.428*M,M*.039,I%2?nn:Kt,5)}}o(E,B+w*1.03,C,.72*M,w*.18,Kt,8);for(let S=0;S<5;S++)o(E+.62*M*ge(S*un/4),B+w*.99,C+.62*M*ae(S*un/4),.141*M,w*.14,mn,5)}function x(E,B,C){const w=C*1.24;E&&e(E,.51+w/2,B+.01,C*1.28,w,Qn),f(E,.51+w,B+.04,C*.64,C*.97,C*.05,Kt,Qn);for(let Q=0;Q<8;Q++){const S=.65+Q*.05,D=B+.08+Q*.178;f(E,.51+w,D,C*S,C*S*1.51,C*.063,Q%2?Kt:bn,Q===0?ds:null,13);for(const R of[-1,1]){const F=E+C*S*R;s(F,.51,F,.51+w,D,C*.063,Q%2?Kt:nn),c(F,.51,D,F,.51+w,D,C*.034,Q%2?Kt:nn,10);for(const b of[.07,.116,.19,.922,.976])o(F,.51+w*b,D,C*.045,.146,Kt,9,C*.038);let I=F,y=.51+w;for(let b=1;b<=18;b++){const _=un/3*b/18,N=E+R*C*S*(2*ge(_)-1),k=.51+w+C*S*1.744*ae(_);c(I,y,D,N,k,D,C*.033,Q%2?mn:Kt,7),I=N,y=k}if(Q<7){const b=C*(S+.05);e(E+R*(C*S+b)/2,.51+w/2,D-.01,b-C*S+.015,w,ds);for(let _=0;_<=13;_++){const N=un/3*_/13,k=2*ge(N)-1,Y=1.744*ae(N);_>0&&Q%2===0&&o(E+R*C*S*k,.51+w+C*S*Y,D+.037,.025*C,.078*C,mn,4)}}}}for(const Q of[-1,1]){for(let S=0;S<7;S++){const D=.65+S*.05;t(E+Q*C*(D+.026),.51+w/2,B+.14+S*.178,C*.052,w,.23,ds),f(E,.51+w,B+.09+S*.178,C*(D+.027),C*(D+.027)*1.51,C*.058,ds,null,14)}for(let S=0;S<3;S++){const D=E+Q*C*(.704+S*.099);g(D,.51+w*.21,B+.642+S*.36,C*.129,w*.58)}if(E)for(let S=0;S<2;S++){const D=C*.245,R=E+Q*C*(.177+S*.28);for(let F=0;F<3;F++){const I=.51+w*(.1+F*.29);t(R,I+.102*w,B+.035,D,.26*w,.04,yo),d(R,I,B+.061,.84*D,.225*w,Qn,bn)}}}E&&t(E,.51+w/2,B+.23,.093*C,w,.39,Kt),t(E,.51+w,B+.22,1.35*C,.057*C,.38,Kt),E&&g(E,.51+.21*w,B+.47,C*.11,w*.66);for(let Q=0;Q<3;Q++){const S=9-2*Q,D=.51+w+C*(.05+Q*.195);for(let R=0;R<S;R++){const F=E+C*(R-(S-1)/2)*.114;o(F,D,B+.125,.056*C,.135*C,R%2?nn:Kt,5,.034*C),o(F,D+.13*C,B+.125,.034*C,.058*C,Kt,5)}s(E-C*(S*.057),D,E+C*(S*.057),D,B+.162,C*.041,Kt)}for(const Q of[-1,1]){const S=E+Q*C;t(S,.51+w/2,B+1.18,C*.17,w,.55,Kt);for(const D of[.07,.16,.9,1])t(S,.51+w*D,B+1.22,C*.212,C*.089,.65,nn);h(S,.51+w,B+1.21,C*.15,w*.47)}p(E,.51+w+C*.46,B+.49,C*.96,C*1.93),f(E,.51+w,B+1.46,C*1.024,C*1.55,C*.072,mn,null,18)}function v(E,B,C,M){const w=B>37?4:3,Q=B/w;t(E,B/2,C-.83,M,B,1.7,Kt);for(let S=0;S<w;S++){const D=S*Q,R=M*(1-.1*S);for(const F of[-1,1])t(E+R*F*.367,D+Q*.5,C+.13,R*.18,Q,.55,Kt),s(E+R*F*.367,D,E+R*F*.367,D+Q,C+.4,R*.158,mn);d(E,D+Q*.19,C+.07,R*.56,Q*.66,ds,Kt),g(E,D+.23*Q,C+.34,R*.32,Bo(Q*.45,R*2.42));for(const F of[.09,.96])t(E,D+F*Q,C+.19,R*1.06,.32,.84,nn);for(const F of[-1,1])h(E+F*R*.44,D+Q*.89,C+.21,R*.36,2.33)}h(E,B,C,M*.81,5.3)}t(0,19.925,-3,6.6,25.75,6,Kt);for(const E of[-1,1]){t(9.2*E,16.4,-3,11.8,32.8,6,Kt),i.orient(3.21*E,-1.36,-E*un*.5),t(0,3.68,0,3.21,6.35,.19,Qn);for(let B=0;B<4;B++)for(let C=0;C<2;C++){const M=(C-.5)*1.49,w=1.36+B*1.52;t(M,w,.132,1.32,1.39,.095,yo),t(M,w,.19,1.15,1.23,.07,Qn),a(M,w,.229,.432)}for(const B of[.62,2.11,5.19,6.76]){t(0,B,.179,3.25,.122,.07,yo);for(let C=-4;C<=4;C++)u(C*.33,B,.223,.039,.04,.035,bn,6,4)}r(E,1.78,.316,.144,.052,bn,12),i.orient(0,0,0)}for(const E of[-1,1]){const B=10.35*E;x(B,.04,3.68);for(let C=-2;C<=2;C++)d(B+C*1.51,13.25,.08,1.45,9.4,C%2?ds:gs,Kt,!0),p(B+C*1.51,21.56,.4,.74,2.1),h(B+C*1.51-.72,21,.47,.44,3.68);for(let C=-1;C<=1;C++)d(B+C*2.49,24.52,.17,2.24,5.88,gs,Kt,!0);v(6.21*E,34,1.87,1.41),v(14.51*E,36,2.06,1.58)}for(let E=-4;E<=4;E++)d(E*1.2,9,.04,1.15,10.6,gs,Kt,!0);m(0,24.31,.27,4.99);for(const E of[-1,1]){for(const B of[19.85,28.43])a(4.58*E,B,.29,.81);for(const B of[23.98,31.52,32.86])t(10.34*E,B,.3,8.36,.35,.76,Kt)}x(0,.22,5.34);for(let E=-14;E<=14;E++)d(E*.98,30.18,.31,.96,2.22,ds,Kt),E%2===0&&h(E*.98,32.9,.13,.52,2.2),a(E*.98,33.23,.26,.45);for(const E of[29.97,32.66,33.76])t(0,E,.3,30,.22,.86,Kt);i.orient(0,-6.05,un),m(0,18.4,.035,4.38),i.orient(0,0,0);for(const E of[-1,1]){const B=E*20.46,C=E<0,M=C?38:42.6,w=M/3;t(B,M/2,-3.88,10.6,M,9.5,Kt);for(let Q=0;Q<3;Q++){const S=Q*w,D=C?3:2;for(let R=0;R<D;R++){const F=8.29/D,I=B+F*(R-(D-1)/2);d(I,S+w*.165,1.02,F*.87,w*.702,Q?hu:gs,Kt,!0),p(I,S+w*.663,1.22,F*.46,w*.273),h(I-F*.48,S+w*.73,1.28,.56,3.55)}for(let R=-4;R<=4;R++)a(B+R*1.04,S+w-.65,1.11,.48);for(const R of[S+w-.15,S+w-1.25])t(B,R,1.01,10.9,.24,1.04,Kt);if(Q===0)for(const R of[-1,1])v(B+R*4.49,M,1.97,1.24)}pw(i,B,M,C)}for(let E=0;E<5;E++)t(0,.051+E*.103,1,51.5-E*.41,.103,6.88-E*.68,Kt);t(0,.247,-3.12,6.65,.529,6.34,Kt);for(let E=-.21;E>-6;E-=1.41){for(const B of[-1,1])o(3.17*B,.5,E,.23,4.09,Kt,9,.21),o(3.17*B,4.44,E,.36,.21,nn,8,.4);for(const B of[-1,1]){let C=B*3.15,M=4.65;for(let w=1;w<=12;w++){const Q=w*un/36,S=B*3.15*(2*ge(Q)-1),D=4.65+2.23*ae(Q)/.866,R=hr(-6.11,E-1.415);A([C,M,E],[S,D,E],[S,D,R],[C,M,R],w%2?Kt:14927271),c(C,M,E,S,D,E,.164,Kt,8),E>-1&&A([C,M,E],[S,D,E],[S,7.08,E],[C,7.08,E],nn),C=S,M=D}}}}function yw(i){const{box:t,quad:e,tri:n,rib:s,orient:o,roof:r,spire:l,pipe:f,orb:a,panel:d}=i;let h=1894;const c=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296;function u(A,m,p){o(A,m,p);for(let g=-4;g<=4;g++){const x=g*7.16,v=12.4+ae(g*48+p*2)*1.71+(c()-.5)*2.1,E=[14860716,15915188,15713966,15117466,15653806][(g+5)%5],B=g%3===0,C=B?Qn:Kt,M=[13989976,5803665,15313766][(g+6)%3];t(x,v/2,-3.85,7.17,v,7.65,E);for(let Q=0;Q<4;Q++){const S=v*(1+Q)/4;t(x,S,.09,7.22,.2,.35,C);for(let D=-1;D<=1;D++){const R=x+D*2.17,F=S-v*.126,I=Q===0?1.69:1.23,y=v*.165;if(B&&(t(R-1.01,F,.08,.16,v/4,.14,Qn),D===1&&t(R+1.01,F,.08,.16,v/4,.14,Qn)),Q===0){t(R,F-.24,.06,I,y+.49,.22,D===0?Qn:gs),t(R,F+.83,.48,2.19,.32,1.17,M);for(let b=-2;b<=2;b++)t(R+b*.43,F+.83,1.07,.19,.32,.05,Kt);for(let b=-1;b<=1;b++)t(R+b*.67,F-.08,.22,.084,y+.37,.15,nn),b!==0&&t(R,F+b*.79,.21,I,.086,.15,nn)}else{t(R,F,0,I,y,.16,c()<.17?16761453:gs);for(const b of[-1,1])t(R+b*I*.5,F,.11,.106,y,.15,C);if(t(R,F,.13,.074,y,.15,E),t(R,F,.12,I,.074,.14,E),t(R,F-y*.5,.16,I+.34,.111,.32,Kt),Q===1||Q===2&&c()<.28){t(R,F-y*.5+.11,.38,I+.11,.24,.33,Qn);for(let b=0;b<21;b++){const _=F-y*.5+.26+c()*.21,N=R+(c()-.5)*I,k=[13125721,15631481,16103811,7641190,7965281],Y=.41+c()*.21;if(f(N,F-y*.5+.175,.44,N,_,Y,.022,6456679,4),b%5>2)a(N,_,Y,.118,.058,.087,k[b%5],5,3);else{a(N,_,Y+.042,.042,.038,.036,16763763,5,3);for(let j=0;j<5;j++){const P=ge(j*Nn/5),O=ae(j*Nn/5),G=[N+.018*P,_+.018*O,Y+.03],J=[N+.106*P,_+.106*O,Y+.066],V=[N+.072*P+.044*O,_+.072*O-.044*P,Y+.025],tt=[N+.072*P-.044*O,_+.072*O+.044*P,Y+.031];d(G,V,J,tt,k[b%5])}}}}}}}const w=v+4.32;r(x,v,3.62,4.32,gs),n(x-3.58,v,x+3.58,v,x,w,0,B?E:gs),n(x-3.58,v,x+3.58,v,x,w,-7.61,E);for(let Q=0;Q<4;Q++){const S=v*(Q+.5)/4;t(x,v*(Q+1)/4,-7.69,7.17,.16,.32,C);for(const D of[-1,0,1])t(x+D*2.07,S,-7.725,1.21,v*.163,.22,gs),t(x+D*2.07,S,-7.87,.088,v*.164,.099,E)}for(const Q of[-1,1])s(x+Q*3.66,v,x,w,.17,.275,C),B&&s(x+Q*.2,v,x+Q*1.86,v+2.1,.13,.13,Qn);t(x,v+.93,0,1.3,1.7,.12,yo),t(x+2.29,v+1.55,-1.3,.8,4.77,.92,bn),t(x+2.29,v+3.92,-1.3,1.05,.18,1.06,nn)}for(const g of[-19,-9.5,0,9.5,19]){if(p===un&&g===0)continue;const x=4.1+c()*1.42;l(g,0,2.8,.59,.66,bn,9,.73),l(g,.61,2.8,.79,.15,Kt,9,.79),l(g,.74,2.8,.19,x,Qn,6,.083),l(g,.75,2.8,.69,.031,7623237,12,.69);for(let v=0;v<16;v++){const E=Nn*v/16;f(g+.591*ge(E),.03,2.8+.591*ae(E),g+.71*ge(E),.61,2.8+.71*ae(E),.047,Kt,5)}for(let v=0;v<16;v++){const E=v*2.399,B=Dr(v/16)*1.88,C=g+B*ge(E),M=2.8+B*ae(E),w=x+2.71-1.28*B+c()*.96,Q=g+ge(E)*.66,S=2.8+ae(E)*.66;f(g,x*(.39+.024*v),2.8,Q,w-1.16,S,.083,Qn,7,.067),f(Q,w-1.16,S,C,w-.4,M,.073,Qn,6,.026),a(C,w,M,.64,.65,.61,5602134,7,5);for(let D=0;D<9;D++){const R=D*2.399+v,F=(D-4)/4,I=.594*Dr(1-F*F),y=C+ge(R)*I,b=M+ae(R)*I,_=w+.57*F;f(C,w-.41,M,y,_,b,.038,Qn,5,.016),a(y,_,b,.396,.351,.423,5602134,6,4)}for(let D=0;D<124;D++){const R=c()*Nn,F=c()*2-1,I=Dr(1-F*F)*(.77+c()*.58),y=F*1.16,b=C+ge(R)*I,_=w+y,N=M+I*ae(R),k=c()*.158+.091,Y=c()-.75,P=[3561836,5600856,7378806,9542485,13024616,15257210][Math.floor(c()*3+(y>0?2:0)+(v<9?1:0))],O=ge(R)*k,G=ae(R)*k,J=[b-O,_,N-G],V=[b+O,_+Y*k,N+G],tt=[b,_+.041,N];d(J,[b-G*.45,_-k*.43,N+O*.45],V,tt,P),d(J,[b+G*.45,_+k*.39,N-O*.45],V,tt,P)}}}}u(0,52,un),u(-29,26,un*.5),u(29,26,-un*.5),o(0,0,0),t(0,-.102,-20,790,.2,790,Kt)}function Ud(i,t=!1){const e=t?768:1024,n=e/(t?192:64),s=new Uint8Array(e*e);for(const r of i){const l=r.attributes.position.array,f=r.index.array,a=t?96:32,d=t?116:1,h=t?2:1,c=t?1:2;for(let u=0;u<f.length;u+=3){const A=3*f[u],m=3*f[u+1],p=3*f[u+2],g=(l[A]+a)*n,x=(l[A+h]+d)*n,v=l[A+c],E=(l[m]+a)*n,B=(l[m+h]+d)*n,C=l[m+c],M=(l[p]+a)*n,w=(l[p+h]+d)*n,Q=l[p+c],S=E-g,D=B-x,R=M-g,F=w-x,I=S*F-D*R;if(uu(I)<1e-4||hr(v,C,Q)<0)continue;const y=hr(0,Math.ceil(Bo(g,E,M))),b=Bo(e-1,Math.floor(hr(g,E,M))),_=hr(0,Math.ceil(Bo(x,B,w))),N=Bo(e-1,Math.floor(hr(x,B,w)));for(let k=_;k<=N;k++)for(let Y=y;Y<=b;Y++){const j=((Y-g)*F-(k-x)*R)/I,P=((k-x)*S-(Y-g)*D)/I;if(j>=0&&P>=0&&j+P<=1){const O=(v+(C-v)*j+(Q-v)*P)*(t?3.1875:51),G=k*e+Y;O>s[G]&&(s[G]=Bo(255,O))}}}}const o=new Ts(s,e,e,fo);return o.magFilter=o.minFilter=Ye,o.needsUpdate=!0,o}function bw(i){const t=[];for(let o=0;o<15;o++)for(const r of[-1,1]){const l=.34*r,f=.56*r;t.push(0,0,.09,o,l,.03,.05,o,0,.02,-.11,o,l,.03,.05,o,f,-.03,-.1,o,0,.02,-.11,o,r*.03,0,.145,o,0,.02,-.11,o,r*.1,0,-.27,o)}const e=new ne,n=new Hu(new Float32Array(t),4);e.setAttribute("position",new xn(n,3,0)),e.setAttribute("bird",new xn(n,1,3));const s=new Zt(e,new he({uniforms:i,side:be,vertexShader:`
      attribute float bird;
      uniform float elapsed;
      void main(){
        float phase=bird*.097+floor(bird/5.)*1.66;
        float angle=.302*elapsed+phase+.077*sin(bird*81.);
        float arc=14.37+1.9*cos(bird*51.);
        vec3 center=vec3(arc*cos(angle),15.51+5.3*sin(2.*angle)+2.31*cos(bird*34.),17.+10.*sin(angle));
        vec3 v=position;
        float flap=sin(elapsed*13.71+bird*23.2)*max(.0,cos(1.7*elapsed+bird*.62));
        v.y+=abs(v.x)*(.36+.76*flap)+v.x*.52;
        v.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*v.xz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(center+v*.71,1.);
      }
    `,fragmentShader:`
      void main(){
        gl_FragColor=vec4(.048,.051,.121,1.);
        #include <colorspace_fragment>
      }
    `}));return s.frustumCulled=!1,s}function Iw(i,t){const e=[],n=i.attributes.position.array,s=i.attributes.pigment.array;let o=-1;for(let h=0;h<s.length;h+=3)s[h]===1&&s[h+2]===3&&(o!==h-3&&e.push(n[h],n[h+1]-.07,n[h+2],1),o=h);let r=1893;const l=()=>(r=Math.imul(r,1664525)+1013904223>>>0)/4294967296;for(let h=0;h<1100;h++)e.push((l()-.5)*21,1+l()*10,-7-57*l(),0);const f=new Hu(new Float32Array(e),4),a=new ne;return a.setAttribute("position",new xn(f,3,0)),a.setAttribute("candle",new xn(f,1,3)),new qc(a,new he({uniforms:t,transparent:!0,depthWrite:!1,blending:ff,vertexShader:`
      uniform float elapsed,day;
      attribute float candle;
      varying float strength,kind;
      void main(){
        vec3 p=position;
        float phi=position.x*31.73+position.y*12.87+elapsed;
        kind=candle;
        if(candle<.5){
          p+=vec3(.24*sin(phi*.46),.28*cos(phi*.63),.12*cos(phi*.58));
        }
        vec4 view=modelViewMatrix*vec4(p,1.);
        float dist=max(1.,-view.z);
        float fade=1.-smoothstep(23.,55.,dist);
        strength=(.16+.11*sin(phi*1.37))*fade*(1.-candle)+(.42+.06*cos(phi*4.))*candle;
        gl_Position=projectionMatrix*view;
        gl_PointSize=clamp(mix(7.,363.,candle)/dist,1.4,72.);
      }`,fragmentShader:`
      varying float strength,kind;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float light=pow(max(0.,1.-r),1.25+1.7*kind);
        gl_FragColor=vec4(1.,.67-.31*kind,.39-.31*kind,strength*light);
      }`}))}function _w(){const i=new si,t={day:{value:1.2},elapsed:{value:0}};function e(x,v){const E=Sw(v);return x(E),E.finish()}const n=e(Rw,307200),s=e(mw,156e3),o=e(Ew,24e3),r=e(yw,454e3),l=e(Dw,108e3),f=e(Cw,128e3),a=new he({uniforms:{...t,relief:{value:Ud([n])},heights:{value:Ud([n,s,o,r,l],!0)}},side:be,vertexShader:`
      attribute vec3 pigment;
      varying vec3 vPos,vPigment;
      void main(){
        vPos=position; vPigment=pigment;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,fragmentShader:vw}),d=[n,s,o,r,l,f].map((x,v)=>{const E=new Zt(x,a);return E.name=["Façade occidentale","Flèche et transept","Chevet","Place","Rouen","Nef"][v],i.add(E),E}),h=Iw(f,t),c=bw(t),u=new Xc,A=new le,m=new Pi(new K(-14,0,-6.71),new K(14,25,1)),p=new Pi(new K(-3.5,0,-6.65),new K(3.5,7.2,.22));i.add(c,h);const g=new Zt(new Ln(110,24,16),new he({side:Ke,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;
      }`,fragmentShader:`
      varying vec3 ray;
      ${rA}
      void main(){
        vec3 d=normalize(ray);
        vec3 zenith=blendHour(vec3(.42,.54,.805),vec3(.22,.54,.86),vec3(.49,.59,.826),vec3(.263,.258,.545));
        vec3 sky=mix(haze(),zenith,smoothstep(-.15,.68,d.y));
        vec2 uv=d.xz/(max(.0,d.y)+.21)*vec2(3.,7.)+.016*elapsed;
        float vapor=.65*noise(uv)+.24*noise(uv*2.88)+.11*noise(uv*6.12);
        sky=mix(sky,haze(),smoothstep(.42,.88,vapor)*.63);
        sky+=smoothstep(-.12,.25,d.y)*(.5-vapor)*vec3(.084,.046,-.032);
        gl_FragColor=vec4(pow(sky,vec3(2.18)),1.);
        #include <colorspace_fragment>
      }`}));return g.frustumCulled=!1,i.add(g),{scene:i,spawn:{x:-1.6,y:1.62,z:33.9,yaw:0,pitch:.402},fov:55,constrain:fw,flight:uw,update(x,v,E){t.day.value=v,t.elapsed.value=x,g.position.copy(E.position);const B=E.position,C=B.z<-6.77&&B.z>-58&&Math.abs(B.x)<11.5&&B.y<16.6;C&&(E.updateMatrixWorld(!0),u.setFromProjectionMatrix(A.multiplyMatrices(E.projectionMatrix,E.matrixWorldInverse))),d[0].visible=!C||u.intersectsBox(m),d[3].visible=!C||u.intersectsBox(p),c.visible=d[3].visible,d[5].visible=C||B.z>=-6.77&&B.y<10+Math.max(0,B.z)&&Math.abs(B.x)<32,h.visible=d[5].visible,d[2].visible=!C&&(B.y>14||B.z<-4||Math.abs(B.x)>21),d[1].visible=!C,d[4].visible=!C}}}const{cos:du,sin:Di,sqrt:$u,hypot:aA,abs:_r,exp:ca}=Math,Fw=i=>Math.max(0,Math.min(1,i)),ni=(i,t,e)=>{const n=Fw((e-i)/(t-i));return n*n*(3-2*n)},th=[[-2.42,0,2.41,4.34],[4.47,-5.8,2.06,3.54],[4.57,-20.45,1.62,2.86],[-12.2,7,2.17,3.84],[7,13.9,2.18,3.9],[-21.2,-16.8,1.64,2.91],[22.3,4,1.81,3.04],[-5.3,26,1.55,2.75]],_e={x:15.2,z:-14.9,y:1.27},eh=[[8.2,-15.9,6.35,.68],[8.8,-19.4,7.2,.75],[12.2,-21.6,5,.78],[22.9,-10.6,7.2,.98],[23.4,-14.55,8.4,1.03],[22.7,-18.4,7,.85],[19,-21.1,5.8,.91],[19.6,-6.83,5.3,.88],[-11.9,-18.7,7,.85],[-15.4,-18.9,5.8,.72],[-16.6,-15.1,7.6,.9],[-16,-11.2,5.03,.99],[-15.4,-7.4,6.4,.77],[-19.6,9.1,6.8,.78],[-20.7,5.5,5.32,.79],[19.9,14.4,6.3,.85],[16.6,16.3,7.2,.9],[14.1,19.4,6,.79],[-3.6,19,4.9,1.01],[-.2,19.9,6.6,.74]],la=i=>3.7+.169*(8-i)+8.51*ni(.6,-9.2,i)+1.14*Di(.37*(i-7)),Au=(i,t)=>{const e=5*(la(t+.1)-la(t-.1));return _r(i-la(t))/$u(1+e*e)},nh=(i,t)=>Math.max(_r(i-_e.x)-5.25,_r(t-_e.z-.58)-4.21),Ac=(i,t)=>ni(-8.3,-10.3,i+Di(.45*t)*.71)*ni(-7,-5,t)*ni(23,19,t);function $e(i,t){const e=i*i+t*t,n=.115*Di(i*.49+t*.18)+.09*Di(t*.43-i*.15)+.056*Di(.8*t+.38*i),s=4.6*ca(-((i+15)*(i+15)+(t-16)*(t-16))*.011)+2.47*ca(-((i-22)*(i-22)+(t-13)*(t-13))*.012)+1.83*ca(-((i-12)*(i-12)+(t+16)*(t+16))*.0072),o=n+s+.34*ni(11,28,t),r=ni(-.4,4,nh(i,t)),l=_e.y+(o-_e.y)*r;if(e<420)return l;const f=ni(420,2800,e),a=2.6+1.14*Di(.11*i+Di(t*.13))+.81*du(.14*t-.12*i)+.76*Di(.058*i-.108*t),d=ni(1600,16e3,e);return l*(1-f)+f*(a+n+d*(8.2+4.9*Di(i*.041+t*.036)+3.2*du(.055*t)+2.07*Di(.057*i-.031*t)))}function Tw(i){const e=6.2439024390243905,n=new Uint8Array(512*512),s=new Ts(n,512,512,fo);s.magFilter=s.minFilter=Ye,i.shade={value:s};let o=-10;return function(l){if(Math.abs(o-l)<.002)return;o=l,n.fill(0);const f=i.sun.value,a=aA(f.x,f.z),d=-f.x/a,h=-f.z/a;function c(u,A,m,p,g,x=1,v=0){const E=.46/Math.max(.135,f.y);u+=d*E*v,A+=h*E*v;const B=(p-v)*E,C=Math.max(m,g)+1.7,M=Math.max(0,Math.floor((Math.min(u,u+d*B)-C)*e+512/2)),w=Math.min(512,Math.ceil((Math.max(u,u+d*B)+C)*e+512/2)),Q=Math.max(0,Math.floor((Math.min(A,A+h*B)-C)*e+512/2)),S=Math.min(512,Math.ceil((Math.max(A,A+h*B)+C)*e+512/2));for(let D=Q;D<S;D++){const R=(D+.5-256)/e-A;for(let F=M;F<w;F++){const I=(F+.5-256)/e-u,y=Math.min(B,Math.max(0,d*I+h*R)),b=m+(g-m)*ni(.31*B,B,y),_=$u((I-d*y)**2+(R-h*y)**2),N=255*x*ni(b+.18+y*.085,b-.19,_),k=F+D*512;N>n[k]&&(n[k]=N)}}}for(const[u,A,m,p]of th)c(u,A,m*1.05,p,.23*m);for(const u of[-1,1])c(_e.x+u*4.907,_e.z+4.67,.56,.9,.32,.75);for(const[u,A,m,p]of eh)c(u,A,.19,m*.81,.12,.83),c(u,A,p*1.12,m,p*.47,.81,m*.21);for(let u=-3;u<=3;u++)c(_e.x+u,_e.z,1.01,5.7,.52,.92),c(_e.x+u,_e.z+1.8,1.06,2.7,.75,.87),c(_e.x+u,_e.z-1.8,1.06,2.7,.75,.87);s.needsUpdate=!0}}function Uw({add:i}){const t=new oi(96,96,218,218);t.rotateX(-Math.PI/2);const e=t.attributes.position,n=[],s=[];function o(r){return r+Math.sign(r)*Math.pow(Math.max(_r(r)-30,0),2)*.51}for(let r=0;r<e.count;r++){const l=o(e.getX(r)),f=o(e.getZ(r)),a=Au(l,f),d=nh(l,f),h=ni(-15,-10,f)*ni(33,26,f),c=ca(-((a-1.58)**2)*9)*.105,u=ca(-((a-.61)**2)*24)*.062,A=$e(l,f)+(c-u)*h*ni(-.4,.2,d);e.setXYZ(r,l,A-.014,f),n.push(Math.min(a,4),Math.min(d,4),h),s.push(Ac(l,f))}t.setAttribute("track",new Pt(n,3)),t.setAttribute("cut",new Pt(s,1)),t.computeVertexNormals(),i("Coteaux, ornières et chaumes",t,`
    attribute vec3 track;
    attribute float cut;
    varying vec3 point, grad;
    varying vec4 path;
    void main(){
      point=position; path=vec4(track,cut);
      grad=normal;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `,`
    varying vec3 point, grad;
    varying vec4 path;
    void main(){
      vec2 p=point.xz;
      float r=length(p);
      vec3 f=texture2D(dabs,p*.44).rgb;
      vec3 g=texture2D(dabs,p*.114).rgb;
      float t=texture2D(grain,p*.039).r;
      float light=sunlight(p);
      float grit=(f.b-.5)*.15+(g.r-.5)*.19;
      vec3 col=field(point,.15+.54*f.r,0.,light);
      float furrow=sin((p.x+.57*sin(p.y*.31))*9.2+g.r*.47);
      vec3 harvested=mix(ink[9]*.81,ink[11],.41+.18*furrow+.16*f.r);
      col=mix(col,mix(ink[12],harvested,light),path.w);
      float bank=path.x+(f.b-.5)*.18+(g.g-.5)*.19;
      float pathMix=max((1.-smoothstep(1.02,1.32,bank))*path.z,1.-smoothstep(-.26,.11,path.y+(f.b-.5)*.21));
      float wheel=(1.-smoothstep(.015,.164,abs(bank-.6)))*path.z;
      float centre=(1.-smoothstep(.025,.39,bank))*path.z;
      vec3 dirt=mix(ink[8],ink[11],.64+.32*grit-.25*wheel-.11*centre);
      dirt=mix(ink[12],dirt,light*.91)+grit-.103*wheel+.04*t;
      col=mix(col,dirt,pathMix);
      float parcels=smoothstep(.04,.86,.5+.31*sin(p.x*.29+.3*sin(p.y*.19))+.29*cos(.32*p.y+.15*sin(p.x*.63)));
      float strip=sin((p.y+.34*p.x+.27*sin(p.x*.21))*2.18);
      vec3 crop=mix(ink[8],ink[11],parcels*.74+.081*strip);
      crop=mix(crop,ink[6],smoothstep(43.,104.,r)*.91);
      crop+=.22*dot(grad,sun)+grit*.5;
      col=mix(col,crop,smoothstep(23.,44.,r));
      col+=grit+.12*dot(grad,sun)+.036*(t-.5);
      paint(mix(mist(point,col),mix(ink[5],ink[6],parcels),smoothstep(54.,166.,r)*.54),1.);
    }
  `)}function Lw(){const i=[...th.map(([o,r,l,f])=>({x:o,z:r,r:l*1.107+.68,top:$e(o,r)+f+.53})),...eh.map(([o,r,l,f])=>({x:o,z:r,r:f*1.39+.38,top:$e(o,r)+l+.58}))],t=[[_e.x,_e.z,4.76,3.59,6.24],[_e.x+1.96,_e.z+.3,.81,1.12,7.36],[_e.x-4.87,_e.z+4.66,.58,.91,1.62],[_e.x+4.96,_e.z+4.66,.58,.91,1.62]];function e(o,r,l,f,a){const d=a?32.8:31.45,h=Math.max(1,aA(o,l)/d);o/=h,l/=h;const c=$e(o,l)+(a?1.02:1.57);a?r=Math.max(c,Math.min(24,r)):r=c;for(let u=0;u<2;u++){for(const A of i){if(a&&r>=A.top)continue;const m=o-A.x,p=l-A.z,g=m*m+p*p;if(g>=A.r*A.r)continue;const x=$u(g);if(a&&f?.y>=A.top&&A.top-r<A.r-x+.04){r=A.top;continue}const v=x<1e-5?Math.atan2((f?.z??l+1)-A.z,(f?.x??o)-A.x):Math.atan2(p,m);o=A.x+du(v)*A.r,l=A.z+Di(v)*A.r}for(const[A,m,p,g,x]of t){const v=_e.y+x;if(a&&r>=v)continue;const E=o-A,B=l-m,C=p-_r(E),M=g-_r(B);C<=0||M<=0||(a&&f?.y>=v&&v-r<Math.min(C,M)+.04?r=v:C<M?o=A+Math.sign(E||1)*p:l=m+Math.sign(B||1)*g)}}return{x:o,y:a?Math.max(r,$e(o,l)+1.02):$e(o,l)+1.57,z:l}}function n(o,r,l,f){return e(o,0,r,{x:l,z:f},!1)}function s(o,r,l,f){return e(o,r,l,f,!0)}return{constrain:n,flight:s}}const{sin:rn,cos:dr,PI:Pw}=Math,Nc=2*Pw,Zl=[[0,.889],[.083,.914],[.16,.881],[.255,.923],[.342,.91],[.388,.883],[.411,.931],[.435,1.008],[.464,.994],[.514,.93],[.609,.822],[.71,.666],[.786,.522],[.86,.405],[.918,.3],[.957,.203],[.99,.101],[1,.052],[1.008,0]],Ld=`
  vec3 bale(vec3 p, vec2 n, float elev, float k, float face){
    float cap=smoothstep(.385,.469,elev);
    float light=dot(n,sun.xz)+sun.y*cap*.91;
    float nearEye=1.-smoothstep(1.,6.,distance(p,cameraPosition));
    float fibre=.086*sin(dot(p,vec3(4.1,8.8,-3.5)))+.067*cos(dot(p,vec3(7.4,-5.,2.7)));
    float warm=light+(k-.50)*.62+fibre;
    float lip=1.-smoothstep(.01,.107,abs(elev-.394));
    float shadow=1.-smoothstep(.21,.51,elev);
    vec3 c=mix(ink[14],ink[15],sat(.31+.44*cap+.13*elev+.58*warm));
    c=mix(c,ink[16],smoothstep(-.32,.84,warm+.22*cap));
    c=mix(c,ink[12],sat(.205-.23*warm+.17*shadow-.265*cap+.24*lip));
    c*=1.-.15*lip-.17*(1.-smoothstep(0.,.1,elev));
    c=mix(c,ink[17],smoothstep(.12,1.17,warm+.15*cap)*(.45+.29*cap));
    float halo=1.-abs(dot(n,normalize(cameraPosition.xz-p.xz+vec2(.00001))));
    float gold=smoothstep(.54,.99,halo)*smoothstep(-.54,.329,light);
    c=mix(c,ink[17],.71*gold);
    c=mix(c,ink[18],smoothstep(.913,.99,k)*.72);
    // Sky-blue cool glints and salmon bounce light sit in the violet shade.
    vec3 bounce=mix(ink[13],ink[16],smoothstep(.456,.909,k));
    float raised=smoothstep(.64,.92,k+face*.28);
    c=mix(c,bounce,(.17+.23*nearEye)*raised*(1.-smoothstep(-.4,.7,light)));
    float soft=smoothstep(.57,1.09,light)*nearEye;
    c*=1.-soft*(.091+.09*(1.-k));
    return mist(p,c+vec3(.19,.177,.131)*(k-.49)+face*.104);
  }
`,Pd=`
  varying vec3 matPoint;
  varying vec2 surface;
  void main(){
    vec3 p=matPoint;
    float elev=surface.x;
    vec2 uv=vec2(p.x-.77*p.z,p.y)+vec2(.72*p.z-.34*p.x,.11*p.x+.07*p.z);
    vec3 base=texture2D(dabs,uv*.92+p.zy*.37).rgb-.5;
    float cap=smoothstep(.4,.48,elev);
    vec2 transverse=vec2(p.x*1.27+p.z*.84,p.y*5.4+.57*p.x+.35*p.z);
    vec2 vertical=vec2(p.x*4.81-p.z*4.2+.33*p.y,p.y*1.31);
    vec3 straw=texture2D(dabs,mix(transverse,vertical,cap)+base.r*.01).rgb-.5;
    float shade=.19*base.r+.21*straw.r+.13*straw.g+.051*base.b;
    vec3 chroma=straw.b*vec3(.147,.04,-.092)+base.b*vec3(-.051,.053,.113);
    float phase=dot(p,vec3(6.91,19.4,5.13));
    float grooves=sin(mix(p.y+.31*p.x,p.x+.46*p.z,cap)*1093.+1.63*sin(phase)+.59*base.g);
    shade+=.062*grooves*(1.-smoothstep(.62,1.8,distance(cameraPosition,p)));
    vec3 rgb=hue+(shade+chroma)*surface.y;
    paint(rgb,1.);
  }
`;function Nw(){const i=new ne,t=[],e=[];for(const n of[0,.57])for(let s=0;s<3;s++)t.push(.58*dr(s*Nc/3),n,.58*rn(s*Nc/3));t.push(0,1,0);for(let n=0;n<3;n++){const s=(n+1)%3;e.push(n,s,n+3,s,s+3,n+3,n+3,s+3,6)}return e.push(0,2,1),i.setAttribute("position",new Pt(t,3)),i.setIndex(e),i}function Ow({range:i,random:t,add:e,watch:n}){const s=Nw(),o=[],r=[],l=[],f=[],a=[];th.forEach(([c,u,A,m],p)=>{const g=$e(c,u),x=g-.185,v=i(-.11,.085),E=i(-.097,.082);function B(D){let R=1;for(;Zl[R][0]<D;)R++;const[F,I]=Zl[R-1],[y,b]=Zl[R];return I+(D-F)*(b-I)/(y-F)}function C(D,R,F=0){const I=Math.max(0,Math.min(R,1.008)),y=B(I),b=I>.404,_=.014*rn(D*16+I*13)+.023*rn(D*7-I*6)+.011*rn(D*31+I*21)+.039*rn(D*3+p+I*3.4)+.012*rn(49*D+3*I+p),N=I*62.1+.83*rn(4*D+I*8)+.36*rn(11*D),k=b?.009*rn(D*39+I*5):.014*rn(N)+.006*rn(2*N+.53),Y=A*y*(1+_+k)+F,j=c+Y*dr(D)-(.21+v)*I*I,P=u+Y*rn(D)+(.066+E)*I,O=x+(m+.185)*I,G=y*(.043*dr(D*7)+.051*rn(D*4-I*8)+.108*rn(D*2+p)),J=I<.4?($e(j,P)-g)*(1-I/.4):0;return[j,O+G+J,P]}const M=p<2?131:54,w=p<2?72:39,Q=o.length/3;for(let D=0;D<=w;D++){const R=1.008*D/w;for(let F=0;F<M;F++){const I=Nc*F/M,y=C(I,R),b=.37+.088*dr(59.1*R+rn(I*8))+.09*t();o.push(...y),r.push(I,R,b);const _=Q+M*D+F,N=Q+M*D+(F+1)%M;D&&l.push(_-M,_,N,N,N-M,_-M)}}function S(D,R){const F=new Ho;F.setAttribute("position",s.attributes.position),F.setIndex(s.index),F.instanceCount=R;const I=new Float32Array(R*10);for(let b=0;b<R;b++){let _=i(.019,1);const N=b<R*.093,k=b>R*.85;k&&(_=i(.411,.501)),N&&(_=.029);const Y=_>.398,j=Nc*t(),P=t()*(D?.75:.88)+(D?.24:.044),O=D?i(.0026,.008):i(.013,.039);let G,J;if(N){const V=j+i(-1.41,1.41),tt=A*i(.92,1.36),q=c+tt*dr(j),ft=u+tt*rn(j);G=[q,$e(q,ft)+i(.017,.055),ft];const mt=i(.081,.39),lt=q+mt*dr(V),Dt=ft+mt*rn(V);J=[lt-q,$e(lt,Dt)-G[1]+.046,Dt-ft]}else{const V=i(-.008,D?.103:.036);G=C(j,_,V);const tt=i(.099,D?.332:.272);if(Y){const q=(_>.793?.168:.043)*i(-1,1),ft=k?i(.034,.15):i(.019,.083),mt=C(j+q,Math.max(.439,_-tt/m),V+ft);J=[mt[0]-G[0],-.86*tt,mt[2]-G[2]]}else{const q=rn(57*_+rn(7*j))<0?-1:1,ft=j+q*tt/A,mt=i(-.095,.019)-.098*tt,lt=C(ft,_+mt/m,V+i(-.013,.066));J=[lt[0]-G[0],lt[1]-G[1],lt[2]-G[2]]}}I.set([...G,...J,j,_,P,O],10*b)}const y=new Ma(I,10);return F.setAttribute("anchor",new xn(y,3,0)),F.setAttribute("axis",new xn(y,3,3)),F.setAttribute("info",new xn(y,4,6)),F.boundingSphere=new Fs(new K(c,x+m*.43,u),A*1.56),F}f.push(S(!1,p===0?6960:p===1?5310:2120)),a.push(S(!0,p===0?11800:p===1?8400:3920))});const d=new ne;d.setAttribute("position",new Pt(o,3)),d.setAttribute("info",new Pt(r,3)),d.setIndex(l),d.computeVertexNormals(),e("Les meules · assises",d,Ld+`
    attribute vec3 info;
    varying vec3 matPoint;
    varying vec2 surface;
    void main(){
      vec2 outward=vec2(cos(info.x),sin(info.x));
      matPoint=position;
      surface=vec2(info.y,1.);
      float ridge=dot(outward,normal.xz)+normal.y*.61;
      hue=bale(position,outward,info.y,info.z,ridge*.46-.45);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `,Pd);function h(c,u){const A=Ld+`
      attribute vec3 anchor,axis;
      attribute vec4 info;
      varying vec3 matPoint;
      varying vec2 surface;
      void main(){
        vec2 outward=vec2(cos(info.x),sin(info.x));
        vec3 normal=vec3(outward.x,0.,outward.y);
        vec3 dir=normalize(axis+vec3(.00001));
        vec3 right=normalize(cross(normal,dir)+vec3(0.,.0001,0.));
        vec3 up=cross(dir,right);
        float t=position.y;
        float fade=`+(u?"1.-smoothstep(2.84,4.91,length(anchor-cameraPosition))":"1.")+`;
        vec3 bend=up*(.009+.014*info.z)*sin(t*3.1415);
        vec3 side=right*position.x+up*position.z;
        vec3 p=anchor+fade*(axis*t+bend+side*info.w*(1.-.29*t));
        p.x+=t*t*.008*sin(1.94*time+anchor.y*4.+anchor.z);
        float normalLight=dot(side,sun)+t*.44+side.y;
        float value=info.z;
        hue=bale(p,outward,info.y,value,normalLight);
        matPoint=anchor+axis*t;
        surface=vec2(info.y,.72);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,m=e(u?"Barbes de paille":"Liasses et brins",c,A,Pd);u&&n(m,4.91)}h(f,!1),h(a,!0)}const{sin:Qo,cos:qs,sqrt:Nd,PI:cA}=Math,Pn=2*cA;function kw(i){const t=[],e=[],n=[];function s(h,c,u,A,m=0){return t.push(h,c,u),e.push(A,m),t.length/3-1}function o(h,c,u){n.push(h,c,u)}function r(h,c,u,A){n.push(h,c,u,h,u,A)}function l(h,c,u,A,m=0,p=0,g=0){return s(p+c*qs(h),u,g+c*Qo(h),A,m)}function f(h,c,u=3){let A;for(let m=0;m<=3;m++){const p=m/3,g=h*(1-.48*p),x=t.length/3;for(let v=0;v<u;v++)l(Pn*v/u,g,c*p,1,v/u-.48);for(let v=0;m>0&&v<u;v++)r(A+v,A+(v+1)%u,x+(v+1)%u,x+v);A=x}}function a(h,c,u,A,m,p){const g=l(h,0,c,p,-.6),x=l(h+.29*m,u*.47,c+.58*A,p,-.2),v=l(h,u*.48,c+.71*A,p,.84),E=l(h-.29*m,u*.47,c+.58*A,p,.11),B=l(h-.095,u,c+A,p,.33);o(g,x,v),o(g,v,E),o(x,v,B),o(v,E,B)}if(i==="blade"){const h=s(-.61,0,0,0,-.4),c=s(.54,0,.11,0,0),u=s(-.13,.47,.49,0,.43),A=s(-.08,1,-.12,0,.09);o(h,c,u),o(u,c,A),o(h,u,A)}if(i==="ear"){f(.0059,.953),a(1,.31,.136,.27,.42,2),a(4.13,.53,.112,.22,.51,2);for(let h=0;h<10;h++){const c=2.91*h,u=.73+.022*h,A=l(c,.003,u,3,-.56),m=l(c,.024,u+.027,3,.62),p=l(c+.91,.013,u+.026,3,.032),g=l(c-.92,.013,u+.027,3,-.08),x=l(c,.022,u+.052,3,.89);o(A,m,p),o(A,g,m),o(m,x,p),o(m,g,x),o(p,g,x),o(p,A,g);const v=l(c,.042,u+.116,3,.84);o(x,v,m)}}if(i==="bloom"){f(.0065,1),a(-2.12,.55,.14,.16,1,2),a(.98,.22,.17,.1,.74,2);const h=7;for(let u=0;u<h;u++){const A=u*Pn/h,m=l(A,.007,1,4,-.95),p=l(A-.45,.044,1.012,4,-.35),g=l(A,.048,1.037,4,.2),x=l(A+.48,.047,1.006,4,-.24),v=.011*qs(u*2.4),E=l(A-.421,.075,1.043+v,4,.32),B=l(A,.093,1.068+v,4,.73),C=l(A+.431,.075,1.037+v,4,.51),M=l(A-.237,.089,1.067+v,4,.53),w=l(A+.232,.09,1.053+v,4,.65);o(m,p,g),o(m,g,x),r(p,g,M,E),o(g,B,M),o(g,w,B),r(g,x,C,w)}const c=s(0,1.037,0,5,.72);for(let u=0;u<7;u++)o(c,l(Pn*u/7,.028,1.008,5,-.19),l(Pn*(u+1)/7,.028,1.008,5,.12))}if(i==="stone"){const h=s(.13,.79,0,6,.87);let c;for(let u=0;u<=5;u++){const A=Pn*u/5,m=l(A,1,-.35,6,-.73),p=l(A+.21,.78,.46+.11*qs(A*3),6,.2+Qo(A)*.42);c&&(r(c[0],m,p,c[1]),o(c[1],p,h)),c=[m,p]}}const d=new ne;return d.setAttribute("position",new Pt(t,3)),d.setAttribute("part",new Pt(e,2)),d.setIndex(n),d}function $a(i,t,e,n,s){const o=kw(i),r=new Map;function l(a,d,h,c,u,A,m,p,g){const x=a*a+h*h>700&&i==="blade"?5e3+Math.floor(Math.atan2(h,a)*4/cA):100*Math.floor(a/t)+Math.floor(h/t);let v=r.get(x);v||r.set(x,v=[]),v.push(a,d,h,c,u,A,m,p,g)}function f(){const a=[];for(const c of r.values()){const u=new Ho;u.setAttribute("position",o.attributes.position),u.setAttribute("part",o.attributes.part),u.setIndex(o.index);const A=c.length/9,m=new Ma(new Float32Array(c),9);for(const[g,x]of["root","form","seed"].entries())u.setAttribute(x,new xn(m,3,g*3));u.instanceCount=A;const p=new Pi().setFromBufferAttribute(u.attributes.root);u.boundingSphere=p.expandByScalar(1.08).getBoundingSphere(new Fs),a.push(u)}r.clear();const d=`
      attribute vec3 root,form,seed;
      attribute vec2 part;
      varying vec2 brush;
      const float farLimit=`+e.toFixed(1)+`;
      void main(){
        float a=seed.x;
        float h=position.y;
        float dist=length(root-cameraPosition);
        float size=1.-smoothstep(farLimit*.7,farLimit,dist);
        float c=cos(a),s=sin(a);
        vec2 crosswise=vec2(c,-s);
        vec2 forward=vec2(s,c);
        float ripple=.17*sin(time*1.62+root.x*.92+root.z*.52+sin(root.z*1.1))
          +.082*cos(time*1.93-root.z*1.77+root.x*.33);
        vec2 motion=vec2(ripple,ripple*.41)*form.y+forward*form.z;
        float swaying=min(1.,h)*min(1.,h);
        if(part.x>5.5)motion=vec2(0.);
        float width=form.x;
        if(part.x<.5)width*=.36+.64*smoothstep(1.76,5.3,dist);
        vec2 side=(crosswise*position.x+forward*position.z)*width+motion*swaying;
        if(part.x>3.5&&part.x<5.5)h+=.42*(seed.z-.5)*position.x+.51*sin(a)*position.z;
        vec3 p=root+size*vec3(side.x,h*form.y,side.y);
        float lit=sunlight(root.xz);
        float k=seed.z;
        vec3 grain=field(root,k,h,lit);
        vec3 colour=grain;
        if(part.x<.5){
          colour=mix(grain,ink[18],smoothstep(.965,1.,seed.y)*.7)*(.82+.2*h);
        }else if(part.x<2.5){
          colour=mix(ink[7],mix(ink[8],ink[10],.45),.38+lit*.37+h*.19);
          colour=mix(colour,grain,seed.y<0. ? .77 : .21);
        }else if(part.x<3.5){
          colour=mix(grain,ink[11],sat(.56+.33*part.y)*(.33+.67*lit));
        }else if(part.x<4.5){
          vec3 petal=seed.y<.37?vec3(.99,.167,.156):
            seed.y<.67?vec3(.988,.966,.85):
            seed.y<.9?vec3(.41,.48,.945):vec3(1.,.59,.14);
          colour=mix(ink[12],petal,.51+.45*lit)+.136*(k-.46);
          colour=mix(colour,ink[12],.43*max(0.,-part.y))+.063*position.x;
        }else if(part.x<5.5){
          colour=seed.y<.37?ink[7]:ink[16];
        }else{
          colour=mix(ink[12],mix(ink[8],ink[3],seed.y*.67),.25+.59*lit);
        }
        hue=mist(p,colour+part.y*.17);
        brush=vec2(position.x,position.y)*vec2(.18,.31)+root.xz*.41;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,h=n("Champ · "+i,a,d,`
      varying vec2 brush;
      void main(){
        vec3 d=texture2D(dabs,brush).rgb-.5;
        paint(hue+.094*d.r+.076*d.g,1.);
      }
    `);e<100&&s(h,e)}return{plant:l,finish:f}}function Gw({range:i,random:t,add:e,watch:n}){const s=$a("blade",11,122,e,n),o=$a("ear",5,8.2,e,n),r=$a("bloom",8,20.5,e,n),l=$a("stone",11,18,e,n);function f(a,d){if(nh(a,d)<.01)return!0;if(d<-14||d>32)return!1;const h=Au(a,d);return h<1.21&&!(h<.19&&t()>.83)}for(let a=0;a<108e3;a++){const d=t()*Pn,h=a>=83200,c=h?i(20,48):24*Nd(t()),u=qs(d)*c+2,A=Qo(d)*c;if(f(A,u))continue;const m=1-.68*Ac(A,u),p=i(.12,.52)*(.82+.23*Qo(A*.8-u*1.5)+.18*qs(u*1.21+A*1.9))*m,g=h?i(.11,.34):i(.034,.115);s.plant(A,$e(A,u)-.06,u,g,p+.05,i(-.115,.15)*m,Pn*t(),t(),t())}for(let a=0;a<6400;a++){const d=i(-5,20),h=-9-Math.floor(20*t())*.684-.57*Qo(d*.31)+i(-.066,.066);s.plant(h,$e(h,d)-.048,d,.027,i(.11,.2),i(-.05,.05),Pn*t(),.11,t())}for(let a=0;a<10900;a++){const d=Pn*t(),h=24*Nd(t()),c=h*qs(d),u=h*Qo(d)+2;if(f(c,u)||t()<Ac(c,u)*.96)continue;const A=i(.38,.79)*(.94+.144*qs(c*.84-u*1.22));o.plant(c,$e(c,u)-.04,u,i(.52,.87),A,i(-.19,.19),Pn*t(),-1,t())}for(let a=0;a<561;a++){const d=t()*Pn,h=i(1.3,25.8);let c=qs(d)*h,u=Qo(d)*h+3;a<100&&(u=i(-10,19),c=la(u)+(a%2?1.62:-1.62));const A=t();for(let m=0;m<7;m++){const p=c+i(-.82,.84),g=u+i(-.77,.84);if(f(p,g)||t()<Ac(p,g)*.87)continue;const x=i(.31,.72);r.plant(p,$e(p,g)-.032,g,i(.42,.96),x,i(-.18,.19),Pn*t(),A,t())}}for(let a=0;a<2090;a++){const d=i(-10.5,27),h=la(d)+i(-1.52,1.52),c=Au(h,d),u=Od(c-.6,.15),A=$e(h,d)-.015-.059*u+Od(c-1.58,.34)*.103,m=i(.015,.047)*(c>.88?1.55:1);l.plant(h,A,d,m,m*i(.41,.87),0,Pn*t(),t(),t())}for(let a=0;a<710;a++){const d=_e.x+i(-5.2,5.2),h=_e.z+i(-3.4,4.7),c=i(.02,.061);l.plant(d,$e(d,h)-.022,h,c,c*.61,0,Pn*t(),t(),t())}s.finish(),o.finish(),r.finish(),l.finish()}function Od(i,t){return Math.exp(-(i*i)/(t*t))}const{cos:ms,sin:Jn,PI:ih,sqrt:Hw}=Math,gr=2*ih,Ai=(...i)=>new K(...i),kd=Ai(0,1,0),Gd=Ai(1,0,0),tc=(i,t)=>new K().crossVectors(i,t).normalize(),lr=(i,t,e,n,s)=>i.clone().addScaledVector(t,e).addScaledVector(n,s);function lA(i,t){const e=[],n=[],s=[],o=new Map,r=[];function l(A,m,p,g){o.has(m)||o.set(m,new Yt(m).convertLinearToSRGB());const x=o.get(m);return e.push(A.x,A.y,A.z),n.push(x.r*p,x.g*p,x.b*p),r.push(g),r.length-1}function f(A,m,p,g,x=null,v=1,E=0){const B=l(m,A,v,E),C=l(p,A,v,E),M=l(g,A,v,E);s.push(B,C,M),x&&s.push(B,M,l(x,A,v,E))}function a(A,m,p,g,x=g,v=0){const E=p.clone().sub(m).normalize(),B=tc(E,Math.abs(E.y)>.999?Gd:kd);v&&B.applyAxisAngle(E,v);const C=tc(E,B),M=S=>[lr(S,B,-g/2,C,-x/2),lr(S,B,g/2,C,-x/2),lr(S,B,g/2,C,x/2),lr(S,B,-g/2,C,x/2)],w=M(m),Q=M(p);for(let S=0;S<4;S++){const D=(S+1)%4;f(A,w[S],w[D],Q[D],Q[S],t(.93,1.04))}f(A,w[3],w[2],w[1],w[0],.78),f(A,Q[0],Q[1],Q[2],Q[3],1.11)}function d(A,m,p,g,x){a(A,Ai(m.x-p*.5,m.y,m.z),Ai(m.x+p*.5,m.y,m.z),x,g)}function h(A,m,p,g,x,v=8,E=0){const B=p.clone().sub(m).normalize(),C=tc(B,Math.abs(B.y)>.98?Gd:kd),M=tc(B,C);let w;for(let Q=0;Q<=v;Q++){const S=gr*Q/v,D=lr(m,C,g*ms(S),M,g*Jn(S)),R=lr(p,C,x*ms(S),M,x*Jn(S));w&&(f(A,w[0],D,R,w[1],t(.81,1.09),E),f(A,w[1],R,p,null,1.1,E),f(A,w[0],m,D,null,.67,E)),w=[D,R]}}function c(A,m,p,g,x,v=0,E=7){let B;const C=v===2&&E>6?6:4;for(let M=0;M<=C;M++){const w=M*ih/C,Q=[];for(let S=0;S<E;S++){const D=gr*(S+M*.21)/E,R=Jn(w)*t(.74,1.13),F=C===6?Jn(5.43*S+2.11*M+m.x)*g*.14*Jn(w):0,I=Ai(m.x+p*R*ms(D),m.y-g*ms(w)+F,m.z-x*R*Jn(D));Q.push(I)}if(M)for(let S=0;S<E;S++){const D=(S+1)%E;M===1?f(A,B[S],Q[D],Q[S],null,t(.74,.96),v):M===C?f(A,B[S],B[D],Q[S],null,t(.98,1.17),v):f(A,B[S],B[D],Q[D],Q[S],t(.84,1.14),v)}B=Q}}function u(A){const m=new ne;m.setAttribute("position",new Pt(e,3)),m.setAttribute("pigment",new Pt(n,3)),m.setAttribute("kind",new Pt(r,1)),m.setIndex(s),m.computeVertexNormals(),i(A,m,`
      attribute vec3 pigment;
      attribute float kind;
      varying vec3 anchor,normalWorld;
      varying float role;
      void main(){
        role=kind;
        anchor=position;
        normalWorld=normal;
        vec3 p=position;
        if(kind>1.5){
          p.x+=.089*sin(time*1.42+p.x*.51+p.z*.22)*smoothstep(2.,7.,p.y);
          p.y+=.024*sin(time*1.8+p.x*1.21+p.z*3.9);
        }
        float n=dot(normal,sun);
        float warm=sat(.52+.43*n+.14*normal.y);
        float hueLum=dot(pigment,vec3(.28,.56,.16));
        vec3 bounce=mix(ink[12],ink[13],hueLum);
        vec3 key=mix(vec3(1.),ink[3],.53);
        vec3 c=mix(.73*pigment+.26*bounce,pigment*key*1.21,warm);
        c*=.91+.16*n+.091*normal.y;
        if(kind>1.5){
          c=mix(c,mix(ink[7],ink[8],warm),.32);
        }else if(kind>.5){
          c*=.84+.19*smoothstep(0.,2.,p.y);
        }
        hue=mist(p,c);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,`
      varying vec3 anchor,normalWorld;
      varying float role;
      void main(){
        vec3 p=anchor;
        vec3 n=abs(normalize(normalWorld));
        vec2 uv=n.y>.68?p.xz:n.x>.68?p.zy:p.xy;
        vec3 d=texture2D(dabs,uv*.76).rgb-.5;
        vec3 chips=texture2D(dabs,uv*vec2(.29,.481)).rgb-.5;
        float bark=role>.5&&role<1.5 ? .17*(texture2D(dabs,uv*vec2(3.4,.23)).r-.5) : 0.;
        vec3 impasto=.125*d.r+.157*d.g+chips.b*vec3(-.113,.021,.111)+.124*chips.r+bark;
        if(role>1.5){
          vec2 branch=vec2(p.x+p.z*.63,p.y+p.z*.21);
          vec3 green=texture2D(dabs,branch*.28).rgb-.5;
          float depth=texture2D(dabs,branch*.72).r;
          if(green.r+.47*(depth-.5)<-.332)discard;
          impasto+=green*vec3(.22,.17,.17)+green.r*.148;
        }
        paint(hue+impasto,1.);
      }
    `)}return{face:f,beam:a,box:d,round:h,mass:c,render:u}}function Yw({add:i,range:t}){const{face:e,beam:n,box:s,round:o,mass:r,render:l}=lA(i,t),f=5520201,a=8606787,d=16768941,h=12087104,c=6508909,u=16772557,A=3766388,m=3493995,p=(E,B,C)=>Ai(_e.x+E,_e.y+B,_e.z+C),g=(E,B,C,M,w,Q,S)=>s(E,p(B,C,M),w,Q,S),x=(E,B,C,M,w=M)=>n(E,p(...B),p(...C),M,w),v=(E,B,C,M,w=M,Q=9)=>o(E,p(...B),p(...C),M,w,Q);g(d,0,1.31,0,7.82,2.98,4.99);for(const E of[-1,1]){const B=3.91*E;e(d,p(B,2.79,-2.5),p(B,2.79,2.5),p(B,5.35,0));for(const Q of[-2.45,-1.46,-.6,.6,1.46,2.45])x(a,[B,.14,Q],[B,5.31-Math.abs(Q)*1.02,Q],.125);for(const Q of[.28,2.5,2.78])x(f,[B,Q,-2.5],[B,Q,2.5],.165,.14);for(const Q of[-1,1])x(f,[B,2.8,Q*2.48],[B,5.34,0],.136),x(a,[B,2.82,Q*1.4],[B,3.84,.59*Q],.13),x(a,[B,.34,Q*.59],[B,2.48,Q*1.5],.145),x(a,[B,2.48,Q*1.5],[B,.39,Q*2.35],.122);g(m,B*1.012,3.51,0,.11,.99,.86);for(const Q of[-.43,0,.43])g(u,B*1.03,3.51,Q,.063,1.01,.038);for(const Q of[3,3.51,4.02])g(u,B*1.03,Q,0,.063,.054,.891);for(let Q=0;Q<3;Q++)for(let S=0;S<14;S++)g((Q+S)%3?10910066:13476746,B*1.004,.054+Q*.115,(S-6.5)*.346,.116,.102,.328);const C=2.51*E;for(const Q of[.34,2.46,2.76])x(f,[-4,Q,C],[4,Q,C],.148,.123);for(const Q of[-3.83,-3.33,-1.31,-.735,.735,1.31,3.33,3.83])x(a,[Q,.235,C],[Q,2.79,C],.122);for(const Q of[-1,1])x(a,[1.28*Q,.4,C],[.74*Q,2.44,C],.102),x(a,[3.33*Q,.37,C],[3.88*Q,2.45,C],.108);for(let Q=0;Q<3;Q++)for(let S=0;S<22;S++){const D=(S-10.5)*.35+.08*(Q%2);g((S+2*Q)%3?12289903:11958893,D,.053+Q*.122,C,.329,.108,.168)}g(f,0,1.13,C,1.47,2.31,.14);for(let Q=0;Q<9;Q++)g(Q%2?h:11561540,(Q-4)*.132,1.11,C*1.037,.124,2.09,.094);for(const Q of[.41,1.8])g(a,0,Q,C*1.061,1.18,.127,.061);for(const Q of[.44,1.76]){g(c,-.3,Q,C*1.08,.61,.062,.036);for(const S of[-.52,-.36,-.16])r(14987361,p(S,Q,C*1.093),.022,.022,.017)}r(16698215,p(.411,1.06,C*1.103),.07,.073,.061),g(14266254,0,.063,C*1.196,1.81,.195,.59),g(13938058,0,.221,C*1.104,1.58,.15,.47),x(f,[-.75,2.27,C*1.018],[.75,2.27,C*1.018],.22,.161);for(const Q of[-2.31,2.31]){g(f,Q,1.51,C,1.25,1.53,.136),g(m,Q,1.51,C*1.031,1.08,1.35,.062);for(const S of[-.27,.27])for(const D of[-.44,0,.44])g(t(0,1)<.42?6917537:4550802,Q+S,1.51+D,C*1.048,.45,.36,.027);for(const S of[-.523,0,.523])g(u,Q+S,1.51,C*1.062,.061,1.389,.055);for(let S=0;S<4;S++)g(u,Q,.831+.456*S,C*1.062,1.104,.06,.052);for(const S of[-1,1]){const D=Q+S*.805;g(2447708,D,1.51,C*1.038,.44,1.38,.083);for(let R=0;R<15;R++)g(A,D,.914+R*.083,C*1.059,.349,.065,.049);for(const R of[-.645,.645])g(5543303,D,1.51+R,C*1.065,.45,.095,.056)}g(u,Q,.793,C*1.061,1.31,.096,.23),g(12543049,Q,.706,C*1.122,1.035,.19,.251);for(let S=0;S<29;S++){const D=t(-.45,.45),R=t(-.087,.087),F=t(.84,1.07);x(4613961,[Q+D,.768,C*1.12],[Q+D+.015,F,C*1.12+R],.018),r(6852680,p(Q+D,.859,C*1.12+R),.112,.09,.085,0,5);const I=[15677247,16765013,16683684,16773342][S%4];r(I,p(Q+D+.016,F,C*1.12+R),.073,.048,.068,0,5)}}const M=[10767944,12085845,10441544,9520464,12214603],w=Q=>5.47-.989*Q;x(a,[-4.29,2.49,3.03*E],[4.29,2.49,3.03*E],.16,.178),e(f,p(-4.25,5.46,0),p(4.25,5.46,0),p(4.25,2.45,3.05*E),p(-4.25,2.45,3.05*E));for(let Q=0;Q<18;Q++){const S=Q*3.04/18,D=S+.192,R=Q%2*.109;for(let F=0;F<39;F++){const I=-4.23+R+F*.216,y=I+.214,b=t(.493,.997)*.033;e(M[Math.floor(t(0,5))],p(I,w(S)+.024,S*E),p(y,w(S)+.024,S*E),p(y,w(D)+.05+b,D*E),p(I,w(D)+.046+b,D*E)),e(8209746,p(I,w(D)+.046+b,D*E),p(y,w(D)+.05+b,D*E),p(y,w(D)+.011,D*E),p(I,w(D)+.011,D*E))}}for(let Q=0;Q<18;Q++){const S=-4.2+Q*.494;x(a,[S,5.45,0],[S,2.386,3.016*E],.102,.128),x(13148024,[S,2.33,2.452*E],[S,2.411,2.96*E],.083)}for(const Q of[-1,1])x(11822665,[Q*4.28,5.57,0],[Q*4.28,2.497,3.085*E],.17,.19)}for(let E=0;E<29;E++){const B=E*.299-4.31;v(13466199,[B,5.587,0],[B+.296,5.587,0],.138,.13)}g(8933971,1.96,5.44,.3,.801,2.52,.769);for(let E=0;E<17;E++)for(let B=0;B<3;B++){const C=.3+(B-1)*.271,M=1.96+(B-1)*.272,w=(B+E)%3?12281933:10046539;for(const Q of[-1,1])g(w,M,4.22+E*.147,.3+Q*.381,.261,.129,.08),g(w,1.96+Q*.396,4.218+E*.147,C,.071,.128,.252)}g(15711630,1.96,6.71,.3,1.017,.164,.942);for(const E of[1.74,2.156])v(10045522,[E,6.75,.3],[E,7.029,.3],.173,.127),v(12872276,[E,7.009,.3],[E,7.081,.3],.148),v(f,[E,7.081,.3],[E,7.094,.3],.106);for(const[E,B]of[[-4.87,4.27],[-4.87,4.94],[4.96,4.24],[4.96,4.91]]){v(9854792,[E,.01,B],[E,.43,B],.254,.313,14),v(10117953,[E,.43,B],[E,.85,B],.313,.247,14);for(const C of[.106,.31,.62,.78]){const M=.332-.161*Math.abs(.43-C);v(c,[E,C,B],[E,C+.037,B],M,M,14)}v(f,[E,.852,B],[E,.883,B],.241,.261,16),v(4353915,[E,.884,B],[E,.889,B],.235,.235,16)}l("Maison à colombages · volets, tuiles et bouquets")}function Vw({add:i,range:t,random:e}){const{mass:n,round:s,render:o}=lA(i,t),r=new Ho;r.setAttribute("position",new Pt([0,0,0,.46,.45,-.12,.05,.57,.23,-.49,.42,.06,-.11,1,0],3)),r.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);const l=[],f=7950682;function a(h,c,u,A,m,p,g){l.push(h,c,u,A,m,p,g)}for(const[h,c,u,A]of eh){const m=$e(h,c),p=t(-.24,.21),g=x=>Ai(h+p*x,m+u*x,c+.082*Jn(7*x));for(let x=0;x<5;x++)s(f,g(x*.17),g((x+1)*.17),A*(.21-.036*x),A*(.174-.036*x),9,1);for(let x=0;x<6;x++){const v=gr*x/6;s(f,Ai(h,m+.43,c),Ai(h+A*.59*ms(v),m-.064,c+A*.59*Jn(v)),A*.115,.028,6,1)}for(let x=0;x<27;x++){const v=(x+.4)/27,E=x*2.409,B=.24+.76*Hw(Jn(v*ih)),C=t(.49,.81)*B*A,M=g(.162+.696*v),w=g(.29+.642*v);w.x+=C*ms(E),w.z+=C*Jn(E),s(f,M,w,.057,.017,5,1);const Q=[4682595,8750919,6714964,5399638,9080918][x%5];n(Q,w,.51*B*A,u*.094,.51*B*A,2,8);for(let S=0;S<(v<.26?53:29);S++){const D=e()*gr,R=t(.17,.598)*B*A;a(w.x+R*ms(D),w.y+t(-.97,.85)*.097*u,w.z+R*Jn(D),t(.061,.197),t(.127,.379),D,e())}}n(6584133,g(.953),.245*A,.064*u,.246*A,2,7)}for(let h=0;h<158;h++){const c=t(0,gr),u=t(44,79),A=ms(c)*u,m=Jn(c)*u,p=t(.58,1.38),g=t(2.3,5.6),x=$e(A,m)-.36;s(f,Ai(A,x,m),Ai(A,x+g*.92,m),p*.17,.051,4,1);for(let v=0;v<5;v++){const E=gr*v/5,B=v===4?0:.68*p,C=x+g*(v===4?.84:.58);n(v%2===0?7574615:6778974,Ai(A+B*ms(E),C,m+B*Jn(E)),p*.87,g*.36,p*.77,2,5)}}o("Peupliers · fourches et ramures"),r.instanceCount=l.length/7;const d=new Ma(new Float32Array(l),7);r.setAttribute("root",new xn(d,3,0)),r.setAttribute("form",new xn(d,4,3)),i("Feuilles de peuplier",r,`
    attribute vec3 root;
    attribute vec4 form;
    void main(){
      float h=position.y;
      float a=form.z+.29*h+.16*sin(time*2.7+root.x*2.74+root.z*4.);
      vec2 f=vec2(cos(a),sin(a));
      vec2 side=f*(position.z*form.x+h*.056)+vec2(f.y,-f.x)*position.x*form.x;
      vec3 p=root+vec3(side.x,form.y*h,side.y);
      p.x+=.089*sin(time*1.42+p.x*.51+p.z*.22)*smoothstep(2.,7.,p.y);
      p.y+=.026*sin(time*1.8+p.x*1.21+p.z*3.9);
      float tone=sat(.21+.36*dot(f,sun.xz)+.33*form.w+.39*h);
      vec3 leaf=mix(ink[7],ink[8],tone);
      leaf=mix(leaf,ink[10],.22*smoothstep(.8,1.,tone));
      hue=mist(p,leaf+position.z*.19);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `)}const zw=[["a7bbd6","5799d1","9899ce","505089"],["f5b5ad","accde4","f89491","be77a4"],["fff7d4","fff6ca","ffdb89","ff9868"],["ffdbca","fffdfa","fff0bf","f6ab92"],["d8cddb","faeac5","ffc492","da8a9d"],["91a2c2","9eb6ca","c695ac","926993"],["7f82a6","7797a4","927ca7","69588b"],["505888","436966","70557a","483e75"],["9194a2","94ab6a","cca282","a86876"],["ce9d98","de9950","df7151","b15364"],["f6d6a2","f5dc79","ffc44b","f48a50"],["fdf5d2","fff6bf","ffed96","ffb360"],["666699","455188","5b4396","453870"],["989ace","908fbc","b17db5","9968a8"],["5a5489","8b4c49","83365b","563464"],["b6768c","e28d38","e35c34","c54652"],["ebb58a","ffc54f","ff9627","ed6c37"],["fff4ba","fff892","fff574","ffb534"],["6a74a2","478480","9e729c","715481"],["fff9ca","ffffff","ffffd1","ff9a5f"]],Hd=`
uniform vec3 ink[20];
uniform vec3 sun;
uniform float time;
uniform float day;
uniform sampler2D shade,dabs,grain;
float sat(float x) { return clamp(x,0.,1.); }
float sunlight(vec2 p){
  return 1.-texture2D(shade,p/82.+.5).r;
}
vec3 mist(vec3 p, vec3 hue) {
  float dist = length(cameraPosition-p);
  float q = smoothstep(4.,62.,dist);
  float added = .19 * max(0.,1.-day) * smoothstep(2.,20.,dist);
  float glint = pow(max(0.,dot(normalize(p-cameraPosition),sun)),10.);
  return mix(hue, mix(ink[4],ink[2],.62*glint), sat(q*(.64+.21*glint)+added));
}
vec3 field(vec3 p, float seed, float tip, float light) {
  float x=p.x,z=p.z;
  float wave = .48+.19*sin(z*1.6+x*.3+.6*sin(x*1.9)) + .16*sin(x*.67+z*2.2)
    + .13*sin(x*.86-z*.47)+.07*cos(3.2*z+x*2.31);
  float tone = sat(.92*wave+(seed-.5)*.57+.18*tip);
  vec3 a = mix(ink[9],ink[10],tone);
  a = mix(a,ink[11],smoothstep(.62,1.1,tone+.18*tip));
  vec3 b = mix(ink[12],ink[13],sat(.68*wave+.42*seed+.19*tip));
  vec3 value = mix(b,a,light);
  float cool = smoothstep(.88,.98,.38*wave+.72*seed);
  return mix(value,ink[18],cool*.88) + .04*(seed-.5);
}
`,Yd=`
void paint(vec3 rgb, float opacity) {
  gl_FragColor = sRGBTransferEOTF(vec4(clamp(rgb,0.,1.),opacity));
  #include <colorspace_fragment>
}
`;function Kw(i){const e=new Uint8Array(262144).fill(128);for(let o=0;o<4900;o++){const r=Math.floor(i()*256),l=Math.floor(i()*256),f=.31*n(r,l)+.89*(i()-.5),a=Math.cos(f),d=Math.sin(f),h=1+i()*1.5,c=2.3+i()*4.16,u=i(),A=34+i()*184,m=i()*6;for(let p=-7;p<=7;p++)for(let g=-5;g<=5;g++){const x=(g*a-p*d)/h,v=(g*d+p*a)/c,E=Math.sin(m+x*9.31+v*.84),B=1-x*x-v*v*(1+.31*E);if(B<0)continue;const C=4*((r+p+256)%256+256*((l+g+256)%256));e[C]=Math.max(0,Math.min(255,A+24*E)),e[C+1]=Math.max(0,Math.min(255,128+x*68+33*E+(B<.19?Math.sign(x)*56:0))),e[C+2]=Math.round(255*u)}}function n(o,r){return Math.sin((3*o+r)*Math.PI*2/256)}const s=new Ts(e,256,256);return s.magFilter=Ye,s.minFilter=Ji,s.wrapS=s.wrapT=Uo,s.generateMipmaps=!0,s.needsUpdate=!0,s}function Ww(){let i=37217;function t(){return i=Math.imul(i,1664525)+1013904223|0,(i>>>0)/4294967296}const e=(Q,S)=>Q+(S-Q)*t(),n=zw.map(Q=>Q.map(S=>new Yt("#"+S).convertLinearToSRGB())),s={time:{value:0},day:{value:2},sun:{value:new K},ink:{value:n.map(Q=>Q[2].clone())},dabs:{value:Kw(t)}},o=Tw(s),r=new si,l={x:0,y:$e(0,8.65)+1.57,z:8.65,yaw:0,pitch:.037},f=[];function a(Q,S){for(const D of Q){const R=D.geometry.boundingSphere;f.push({mesh:D,centre:R.center,limit:(S+R.radius)**2})}}function d(Q,S,D,R="",F={}){const I=new he({uniforms:s,side:be,vertexShader:Hd+`varying vec3 hue;
`+D,fragmentShader:Hd+Yd+`varying vec3 hue;
`+(R||"void main(){paint(hue,1.); }"),...F}),y=Array.isArray(S),b=[];for(const _ of y?S:[S]){const N=new Zt(_,I);N.name=Q,N.frustumCulled=y,r.add(N),b.push(N)}return y?b:b[0]}const h=new Uint8Array(256*256);for(let Q=0;Q<h.length;Q++)h[Q]=t()*256;const c=new Ts(h,256,256,fo);c.wrapS=c.wrapT=Uo,c.magFilter=c.minFilter=Ye,c.needsUpdate=!0,s.grain={value:c};const u=d("Ciel et grand soleil",new Ln(1,36,16),`
    void main(){
      hue=position;
      vec4 pos=projectionMatrix*viewMatrix*vec4(position,0.);
      gl_Position=pos.xyww;
    }
  `,`

    float clouds(vec2 p){return texture2D(grain,p/256.).r;}
    void main(){
      vec3 d=normalize(hue);
      float h=max(0.,d.y);
      vec2 p=d.xz/(.14+h);
      p.x+=time*.006;
      float haze=clouds(p*2.3);
      float streak=clouds(p*vec2(7.,17.)+haze*1.6);
      float rag=clouds(p*vec2(21.,69.)+streak*1.3);
      float detail=clouds(p*vec2(79.,147.));
      float mass=.40*haze+.36*streak+.17*rag+.07*detail;
      h+=.05*(rag-.5)+.14*(mass-.5);
      vec3 sky=mix(ink[2],ink[1],smoothstep(-.02,.29,h));
      sky=mix(sky,ink[0],smoothstep(.13,.61,h));
      float wisp=smoothstep(.36,.78,mass)*smoothstep(-.02,.18,h);
      sky=mix(sky,ink[3],.81*wisp);
      float r=length(d-sun);
      float corona=exp(-r*5.)+.18*exp(-r*2.);
      sky=mix(sky,ink[2],sat(corona));
      sky=mix(sky,ink[19],.79*exp(-r*10.));
      sky+=(detail-.5)*.039+(rag-.5)*.034;
      float rim=r+.0025*(detail-.5);
      paint(mix(sky,ink[19],1.-smoothstep(.031,.036,rim)),1.);
    }
  `,{side:Ke,depthWrite:!1});u.renderOrder=4;const A={add:d,watch:a,random:t,range:e};Uw(A),Gw(A),i=974,Ow(A),Yw(A),Vw(A);const m=[],p=[];function g(Q,S,D,R,F,I){const y=(tt,...q)=>{for(const[ft,mt,lt]of q)m.push(Q+ft*D,$e(Q,S)-.39+R*mt,S+lt*F),p.push(tt)},b=[-1,0,-1],_=[1,0,-1],N=[1,0,1],k=[-1,0,1],Y=[-1,1,-1],j=[1,1,-1],P=[1,1,1],O=[-1,1,1],G=I?1.8:1.52,J=[I?0:-1,G,0],V=[I?0:1,G,0];y(.98,k,N,P,P,O,k),y(.78,N,_,j,j,P,N,j,P,V),y(.7,_,b,Y,Y,j,_),y(.68,b,k,O,O,Y,b,O,Y,J),y(.27,O,P,V,V,J,O),y(.08,Y,j,V,V,J,Y)}for(const[Q,S]of[[3.3,-43],[-35,29],[18,43],[46,-13]]){for(let D=0;D<12;D++)g(Q+e(-6,6),S+e(-3,3),e(.55,1.61),e(1.33,2.69),.8,!1);g(Q-1.4,S+1.5,.52,4.32,.49,!0)}const x=new ne;x.setAttribute("position",new Pt(m,3)),x.setAttribute("value",new Pt(p,1)),d("Le clocher",x,`
    attribute float value;
    void main() {
      vec3 tone=mix(ink[7],ink[11],value);
      hue=mist(position,tone);
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `);const v=new ne,E=[];for(let Q=0;Q<1600;Q++){const S=e(-29,29),D=e(-27,31);E.push(S,$e(S,D)+e(.31,4.58),D)}v.setAttribute("position",new Pt(E,3));const B=new qc(v,new he({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
      uniform float time;
      varying float flicker;
      void main(){
        vec3 p=position;
        p.x+=.84*sin(.57*time+p.z)+.24*sin(1.12*time+p.y);
        p.y+=.21*sin(.82*time+p.x);
        p.z+=.58*cos(.31*time+p.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        flicker=.52+.47*sin(time*1.5+p.x*2.32+p.z*3.44);
        gl_PointSize=clamp(117./gl_Position.w,2.,24.);
      }
    `,fragmentShader:Yd+`
      varying float flicker;
      void main(){
        float r=length(gl_PointCoord-.5);
        float a=exp(-r*r*19.)*.45+.82*exp(-r*r*220.);
        paint(vec3(1.,.956,.59),a*flicker);
      }
    `}));B.name="Poussière d’or",r.add(B);const C=[-.49,-.07,.192,.56],M=[.174,1.32,.193,.085];function w(Q,S,D){s.time.value=Q,s.day.value=S;const R=Math.min(2,Math.max(0,Math.floor(S))),F=S-R,I=F*F*(3-2*F);for(let y=0;y<n.length;y++)s.ink.value[y].copy(n[y][R]).lerp(n[y][R+1],I);if(s.sun.value.set(C[R]+(C[R+1]-C[R])*F,M[R]+(M[R+1]-M[R])*I,-1).normalize(),o(S),D)for(const{mesh:y,centre:b,limit:_}of f)y.visible=D.position.distanceToSquared(b)<_}return w(0,2),{scene:r,spawn:l,fov:55,index:3,...Lw(),update:w}}const{sin:Es,cos:$s,PI:fA,sqrt:ec}=Math,Ki=2*fA;function Jw(i){const t=[],e=[],n=[];function s(f,a,d,h,c){return t.push(f,a,d),e.push(h,c),t.length/3-1}function o(f,a,d,h,c){return s($s(a)*f,d,Es(a)*f,h,c)}function r(f,a,d,h){n.push(f,a,d,f,d,h)}if(i==="grass"){const f=s(-.48,0,0,0,-.33),a=s(.39,0,.04,0,-.31),d=s(-.12,.51,.34,0,.26),h=s(-.24,1,-.12,0,.57);n.push(f,a,d,d,a,h,f,d,h)}else if(i==="distant"){const f=s(0,0,0,1,-.48),a=s(.057,.47,-.024,1,.23),d=s(0,1,0,1,.18),h=s(-.039,.69,.035,1,-.07);r(f,a,d,h);const c=s(0,.999,0,2,-.72);for(let u=0;u<8;u++){const A=u*Ki/8;n.push(c,o(.91,A,1.071+.041*(u%2),2,.68),o(.87,A+Ki/8,1.071+.041*((u+1)%2),2,.44))}}else{for(let a=0;a<4;a++){const d=t.length/3;for(let h=0;h<3;h++)o(.036-a*.004,h*Ki/3,a/3,1,h*.26-.37);if(a)for(let h=0;h<3;h++)r(d-3+h,d-3+(h+1)%3,d+(h+1)%3,d+h)}for(let a=0;a<2;a++){const d=a*3.56+.71,h=.31+.25*a,c=o(0,d,h,1,-.51),u=o(.74,d-.24,h+.14,1,-.18),A=o(.79,d+.26,h+.11,1,.42),m=o(.83,d,h+.17,1,.24),p=o(1.42,d+.051,h+.27,1,.62);n.push(c,u,m,c,m,A,u,m,p,A,m,p)}for(let a=0;a<4;a++){const d=fA*.5*a+.084*Es(a*3.42),h=a%2,c=.083+.024*h,u=t.length/3;for(let A=0;A<4;A++){const m=A/3;for(let p=0;p<6;p++){const g=p*.4-1,x=d+g*(.82+.154*m),v=.014*Es(p*3.71+a)*m+.007*$s(4.31*x)*m,E=1+c*m*(.55+.45*m)+.021*m*g*g+v,B=.036+m*(.98-.13*g*g+.073*$s(12.61*x)-.095*h);o(B,x,E,2,m-.49+.22*Es(g*7.11+a));const C=u+A*6+p;A&&p&&r(C-7,C-6,C,C-1)}}}const f=s(0,1.06,0,4,.52);for(let a=0;a<10;a++){const d=a*Ki/10,h=o(.25,d,1.024,3,-.42),c=o(.25,d+Ki/10,1.024,3,-.28);n.push(h,c,f);const u=o(.27,d,1.048+.013*$s(5*d),4,.17);n.push(h,u,c)}}const l=new ne;return l.setAttribute("position",new Pt(t,3)),l.setAttribute("part",new Pt(e,2)),l.setIndex(n),l}function $l(i,t,e){const n=e==="close",s=e==="grass",o=Jw(e),r=new Map;function l(a,d,h,c,u,A,m,p,g){const x=n?3.21:10.1,v=Math.floor(a/x)*100+Math.floor(h/x);let E=r.get(v);E||r.set(v,E=[]),E.push(a,d,h,c,u,A,m,p,g)}function f(){const a=[];for(const c of r.values()){const u=new Ho;u.setAttribute("position",o.attributes.position),u.setAttribute("part",o.attributes.part),u.setIndex(o.index);const A=new Ma(new Float32Array(c),9);u.setAttribute("root",new xn(A,3,0)),u.setAttribute("form",new xn(A,3,3)),u.setAttribute("variety",new xn(A,3,6)),u.instanceCount=c.length/9;const m=new Pi().setFromBufferAttribute(u.attributes.root);m.min.addScalar(-.24),m.max.add(new K(.24,.91,.24)),u.boundingSphere=m.getBoundingSphere(new Fs),a.push(u)}r.clear();const d=n?"1.-smoothstep(2.64,4.19,d)":s?"1.":"smoothstep(2.39,3.75,d)",h=i("Val d’Argenteuil · "+e,a,`
      attribute vec2 part;
      attribute vec3 root,form,variety;
      varying vec3 hue;
      varying vec2 brush;
      void main(){
        float k=variety.z;
        float style=variety.y;
        float d=distance(cameraPosition,root);
        float fade=`+d+`;
        float angle=form.z;
        vec2 forward=vec2(sin(angle),cos(angle));
        vec2 across=vec2(forward.y,-forward.x);
        float high=position.y;
        float h=min(high,1.);
        float ripple=.123*sin(1.58*time+root.z*.72+root.x*.63+.52*sin(root.x*1.7))
          +.069*cos(2.01*time+root.x*1.31-root.z*.98)
          +.052*sin(1.17*time-.56*root.z+.38*root.x);
        float w=form.x;
        if(part.x<.5)w*=.36+.64*smoothstep(1.05,4.86,d);
        if(part.x>1.5){
          w*=fade;
          high+=form.x*(position.x*(k-.5)+.58*sin(angle)*position.z)/form.y*fade;
        }
        vec2 swing=(forward*variety.x+vec2(ripple,.36*ripple))*h*h*form.y;
        vec2 side=w*(position.x*across+position.z*forward)+swing;
        if(part.x>.5&&part.x<1.5)side=w*fade*(position.x*across+position.z*forward)+swing;
        vec3 p=root+vec3(side.x,high*form.y,side.y);
        float light=lightAt(root.xz);
        vec3 shade=meadow(root,k,light,h);
        vec3 c=shade;
        if(part.x<.5){
          c=mix(shade,ink[9],smoothstep(.9,.993,style)*.59);
          c*=.72+.36*h;
        }else if(part.x<1.5){
          c=mix(ink[14],shade,.31+.31*h);
        }else if(part.x<2.5){
          vec3 petal=style<.88?mix(ink[10],ink[11],sat((k-.65)*2.1+.11*part.y)):
            style<.946?mix(ink[3],ink[2],.84):mix(ink[5],vec3(.37,.46,.94),.74);
          c=mix(ink[5],petal,.66+.34*light);
          c=mix(c,ink[14],.66*smoothstep(.21,.68,-part.y));
          c+=part.y*vec3(.11,.088,.123);
        }else if(part.x<3.5)c=style<.88?vec3(.19,.116,.18):vec3(.81,.47,.22);
        else c=style<.88?mix(ink[14],ink[9],.43):ink[9];
        hue=haze(p,c+.076*part.y+.041*(k-.5));
        brush=position.xz*.16+vec2(.3*position.y)+root.xz*.16;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,`
      varying vec3 hue; varying vec2 brush;
      void main(){
        vec3 stroke=texture2D(bristles,brush).rgb-.5;
        paint(hue+.11*stroke.r+.09*stroke.g+stroke.b*vec3(.041,-.031,.064),1.);
      }
    `);n&&t(h,4.25)}return{plant:l,commit:f}}function Xw({add:i,watch:t,random:e,range:n,height:s,trail:o,redness:r,grounds:l,walkers:f}){const a=$l(i,t,"grass"),d=$l(i,t,"close"),h=$l(i,t,"distant");for(let c=0;c<88500;c++){const u=Ki*e(),A=c<53300?ec(e())*16:ec(e())*33,m=A*$s(u),p=A*Es(u)+2;if(l(m,p)<.15)continue;const g=o(m,p),x=g<.57?.28+.59*g:1,v=n(.2,.61)*(.91+.146*Es(m*1.9+p*.73)+.18*$s(p*1.7))*x,E=A>16?n(.06,.19):n(.033,.108);a.plant(m,s(m,p)-.035,p,E,v,n(0,Ki),n(-.29,.42),e(),e())}for(let c=0;c<310;c++){const u=Ki*e(),A=ec(e())*24;let m=A*$s(u),p=A*Es(u);c<191&&(m=n(-12.4,3.04),p=n(-11.6,9.4));const g=e()>.86;for(let x=0;x<66;x++){const v=Ki*e(),E=1.87*ec(e()),B=m+$s(v)*E,C=p+Es(v)*E;if(l(B,C)<.14||o(B,C)<.41)continue;const M=r(B,C);if(e()>.18+.84*M)continue;const w=g&&M<.65?n(.88,1):e()*.88,Q=n(.042,.116)*(w>.88?.73:1),S=n(.37,.79)+.106*Es(B*.83+C*1.37),D=[B,s(B,C)-.033,C,Q,S,Ki*e(),n(-.34,.37),w,e()];f.some(([R,F,I])=>(R-B)**2+(F-C)**2<(.705*I)**2)||(h.plant(...D),d.plant(...D))}}a.commit(),h.commit(),d.commit()}const{cos:yi,sin:Xn,PI:uA,sqrt:qw}=Math,bo=2*uA,En=(...i)=>new K(...i),Vd=En(0,1,0),zd=En(1,0,0),nc=(i,t)=>new K().crossVectors(i,t).normalize(),fr=(i,t,e,n,s)=>i.clone().addScaledVector(t,e).addScaledVector(n,s);function sh(i,t){const e=[],n=[],s=[],o=new Map,r=[];function l(m,p,g,x){o.has(p)||o.set(p,new Yt(p).convertLinearToSRGB());const v=o.get(p);return e.push(m.x,m.y,m.z),n.push(v.r*g,v.g*g,v.b*g),r.push(x),r.length-1}function f(m,p,g,x,v=null,E=1,B=0){const C=l(p,m,E,B),M=l(g,m,E,B),w=l(x,m,E,B);s.push(C,M,w),v&&s.push(C,w,l(v,m,E,B))}function a(m,p,g,x,v=x,E=0){const B=g.clone().sub(p).normalize(),C=nc(B,Math.abs(B.y)>.999?zd:Vd);E&&C.applyAxisAngle(B,E);const M=nc(B,C),w=D=>[fr(D,C,-x/2,M,-v/2),fr(D,C,x/2,M,-v/2),fr(D,C,x/2,M,v/2),fr(D,C,-x/2,M,v/2)],Q=w(p),S=w(g);for(let D=0;D<4;D++){const R=(D+1)%4;f(m,Q[D],Q[R],S[R],S[D],t(.93,1.04))}f(m,Q[3],Q[2],Q[1],Q[0],.78),f(m,S[0],S[1],S[2],S[3],1.11)}function d(m,p,g,x,v){a(m,En(p.x-g*.5,p.y,p.z),En(p.x+g*.5,p.y,p.z),v,x)}function h(m,p,g,x,v,E=8,B=0){const C=g.clone().sub(p).normalize(),M=nc(C,Math.abs(C.y)>.98?zd:Vd),w=nc(C,M);let Q;for(let S=0;S<=E;S++){const D=bo*S/E,R=fr(p,M,x*yi(D),w,x*Xn(D)),F=fr(g,M,v*yi(D),w,v*Xn(D));Q&&(f(m,Q[0],R,F,Q[1],t(.81,1.09),B),f(m,Q[1],F,g,null,1.1,B),f(m,Q[0],p,R,null,.67,B)),Q=[R,F]}}function c(m,p,g,x,v,E=0,B=7){let C;const M=E===2&&B>6?6:4;for(let w=0;w<=M;w++){const Q=w*uA/M,S=[];for(let D=0;D<B;D++){const R=bo*(D+w*.21)/B,F=Xn(Q)*t(.74,1.13),I=M===6?Xn(5.43*D+2.11*w+p.x)*x*.14*Xn(Q):0,y=En(p.x+g*F*yi(R),p.y-x*yi(Q)+I,p.z-v*F*Xn(R));S.push(y)}if(w)for(let D=0;D<B;D++){const R=(D+1)%B;w===1?f(m,C[D],S[R],S[D],null,t(.74,.96),E):w===M?f(m,C[D],C[R],S[D],null,t(.98,1.17),E):f(m,C[D],C[R],S[R],S[D],t(.84,1.14),E)}C=S}}function u(m,p,g,x,v=0){const E=r.length;for(let B=0;B<=g;B++)for(let C=0;C<p;C++){const M=x(B,C*bo/p,C),w=typeof m=="function"?m(B,C):m;if(l(M,w,1,v),B){const Q=E+B*p+C,S=E+B*p+(C+1)%p;s.push(Q-p,Q,S,S,S-p,Q-p)}}}function A(m){const p=new ne;return p.setAttribute("position",new Pt(e,3)),p.setAttribute("pigment",new Pt(n,3)),p.setAttribute("kind",new Pt(r,1)),p.setIndex(s),p.computeVertexNormals(),i(m,p,`
      attribute vec3 pigment;
      attribute float kind;
      varying vec3 hue,anchor,perp;
      varying float role;
      void main(){
        role=kind;anchor=position;perp=normal;
        vec3 p=position;
        if(kind>1.5&&kind<2.5){
          p.x+=.096*sin(time*1.59+position.x*.46+position.z*.72)*smoothstep(1.5,5.,position.y);
          p.y+=.037*sin(time*1.18+position.x*1.31-position.z*2.7);
        }
        if(kind>2.5)p.x+=.014*sin(time*1.51+position.x*4.57-position.z*3.11);
        float key=dot(sun,normalize(normal));
        float tone=sat(.52+.16*normal.y+.39*key);
        float luma=dot(pigment,vec3(.24,.63,.13));
        vec3 shadow=mix(ink[5],ink[6],luma);
        vec3 warm=mix(ink[4],vec3(1.),.21);
        vec3 base=mix(.66*pigment+.32*shadow,pigment*warm*1.18,tone);
        vec3 c=base*(.89+.19*key+.11*normal.y);
        if(kind>1.5&&kind<2.5)c=mix(c,mix(ink[14],ink[7],tone),.26);
        if(kind>.5&&kind<1.5)c*=.91;
        hue=haze(p,c);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,`
      varying vec3 hue,anchor,perp;
      varying float role;
      void main(){
        vec3 n=abs(perp);
        vec2 uv=n.y>.71?anchor.xz:n.x>.69?anchor.zy:anchor.xy;
        vec3 shortMark=texture2D(bristles,uv*.994).rgb-.5;
        vec3 broad=texture2D(bristles,uv*.391).rgb-.5;
        float edge=.139*shortMark.r+.123*shortMark.g+.131*broad.r;
        if(role>1.5&&role<2.5){
          if(broad.g+shortMark.r*.33<-.312)discard;
          edge+=broad.b*.21;
        }else if(role>.5&&role<1.5){
          edge+=.132*(texture2D(bristles,uv*vec2(3.29,.31)).r-.5);
        }
        vec3 pigment=edge+broad.b*vec3(-.124,.058,.102);
        paint(hue+pigment*(role>2.5?.63:1.),1.);
      }
    `)}return{vertex:l,face:f,round:h,mass:c,sweep:u,beam:a,box:d,render:A}}function jw({height:i,woodland:t,random:e,range:n,add:s}){const{mass:o,round:r,render:l}=sh(s,n),f=new Ho;f.setAttribute("position",new Pt([-.1,0,0,.51,.44,-.13,.02,.55,.25,-.49,.48,.05,.096,1,0],3)),f.setIndex([0,1,2,0,2,3,1,4,2,2,4,3]);const a=[],d=7557191,h=[2512721,4745286,3961424,7967813,5466166,7308609];for(const[A,[m,p,g,x]]of t.entries()){const v=i(m,p),E=A%5===2;let B=En(m,v-.28,p);const C=[B];for(let M=1;M<=4;M++){const w=En(m+.15*Xn(M*1.83),v+M*.175*g,p+.114*yi(M*1.93));r(d,B,w,.294-M*.05,.234-M*.047,8,1),C.push(w),B=w}for(let M=0;M<5;M++){const w=M*bo/5;r(8017738,En(m,v+.45,p),En(m+.847*yi(w),v-.06,p+.847*Xn(w)),.166,.029,5,1)}for(let M=0;M<10;M++){const w=M*2.397,Q=C[1+M%3],S=En(m+yi(w)*x*.352,v+g*(.49+.026*M),p+Xn(w)*x*.352);r(d,Q,S,.127,.056,5,1);for(let D=0;D<3;D++){const R=w+.47*(D-1),F=x*n(.41,.911)*(1-M*.061),I=En(m+F*yi(R),S.y+g*n(.081,.244),p+F*Xn(R));r(6771015,S,I,.058,.019,5,1);const y=n(.23,.432)*x;o(h[(D+M)%6],I,y,y*.872,y*.92,2,6);for(let b=0;b<27;b++){const _=bo*e(),N=n(-.93,.92),k=qw(1-N*N)*y*n(.641,1.056);a.push(I.x+k*yi(_),I.y+y*N*.91,I.z+k*Xn(_),n(.082,.218),n(.159,.418),_,e()+(E?.58:0))}}}}for(let A=0;A<157;A++){const m=bo*e(),p=n(35,62),g=yi(m)*p,x=Xn(m)*p,v=i(g,x),E=n(2.7,6.44),B=n(1.07,2.84);r(d,En(g,v-.24,x),En(g,v+E*.61,x),.18,.107,5,1);for(let C=0;C<5;C++){const M=bo*C/5,w=C===4?0:yi(M)*B*.58,Q=C===4?0:Xn(M)*B*.58;o(h[(A+C)%6],En(g+w,v+E*(C===4?.84:.586),x+Q),B*.84,E*.29,B*.8,2,5)}}l("Le verger · troncs et feuillage");const c=new Ma(new Float32Array(a),7);f.setAttribute("root",new xn(c,3,0)),f.setAttribute("form",new xn(c,4,3)),f.instanceCount=a.length/7;const u=s("Les fleurs des arbres",f,`
    attribute vec3 root;
    attribute vec4 form;
    varying vec3 hue;
    void main(){
      float t=position.y;
      float a=form.z+.24*t+.14*sin(time*1.62+root.y*2.57+root.x*1.57);
      vec2 n=vec2(cos(a),sin(a));
      bool flower=form.w>1.;
      vec2 side=(position.z*n+position.x*vec2(-n.y,n.x))*form.x+t*.128*n;
      vec3 p=root+vec3(side.x,form.y*t,side.y)*(flower?.52:1.);
      p.x+=.096*sin(time*1.59+p.x*.46+p.z*.72)*smoothstep(1.5,5.,p.y);
      p.y+=.037*sin(time*1.18+p.x*1.31-p.z*2.7);
      float light=sat(.25+.37*dot(n,sun.xz)+t*.31+.14*form.w);
      vec3 col=flower?mix(vec3(.98,.65,.68),ink[2],light):
        mix(ink[14],ink[7],light);
      hue=haze(p,col+.19*position.z);
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }
  `,`varying vec3 hue;
    void main(){paint(hue,1.);}
  `);u.frustumCulled=!1}function Zw({add:i,range:t,house:e}){const{box:n,round:s,face:o,mass:r,render:l}=sh(i,t),f=(p,g,x)=>En(p+e[0],g+e[2],x+e[1]),a=(p,g,x,v,E,B,C)=>n(p,f(g,x,v),E,B,C),d=16773590,h=12015678,c=15382921,u=5394794,A=8231573,m=3692664;a(d,0,2,0,7,4.32,4.84),a(c,0,.106,0,7.15,.374,4.96),a(c,0,2.16,0,7.23,.125,5.01),a(d,0,4.08,0,7.43,.26,5.14);for(const p of[-1,1]){const g=p*2.46;for(const E of[-1,1])for(let B=0;B<14;B++)a(B%2?15844755:16376251,E*3.392,.331+.267*B,g*.977,B%2?.326:.24,.232,B%2?.245:.324);for(let E=0;E<2;E++)for(let B=0;B<3;B++){const C=(B-1)*2.1,M=1.191+1.872*E;if(!(B===1&&E===0)){a(u,C,M,g,1.082,1.486,.091);for(let w=0;w<2;w++)for(let Q=0;Q<3;Q++)a((w+Q)%3===1?7640488:m,C+(w-.5)*.47,M+(Q-1)*.439,g*1.032,.43,.387,.056);for(const w of[-.47,0,.47])a(d,C+w,M,g*1.045,.059,1.396,.052);for(const w of[-.671,-.231,.231,.671])a(d,C,M+w,g*1.045,1.038,.058,.05);for(const w of[-1,1]){a(4090216,C+w*.767,M,g*1.02,.409,1.427,.06);for(let Q=0;Q<12;Q++)a(A,C+w*.767,M-.582+Q*.106,g*1.037,.346,.089,.061)}if(a(c,C,M-.763,g*1.022,1.29,.112,.24),a(c,C,M+.761,g*1.022,1.26,.097,.21),E===0){a(h,C,M-.722,g*1.083,.98,.185,.224);for(let w=0;w<16;w++){const Q=t(-.46,.46),S=t(.57,.75);r(6522693,f(C+Q,S,g*1.082),.092,.103,.111,0,5),r(w%2?16341064:16756614,f(C+Q,S+.088,g*1.094),.07,.071,.07,0,5)}}}}a(c,0,1.11,g,1.547,2.08,.092),a(4617846,0,1.054,g*1.032,1.22,1.958,.086);for(const E of[-.271,.271])for(const B of[.61,1.443])a(6392449,E,B,g*1.054,.483,.735,.037),a(4286303,E,B,g*1.069,.418,.68,.025);r(16699512,f(.372,1.04,g*1.109),.059,.051,.067),a(14857863,0,.08,g*1.122,1.771,.185,.342),a(16045235,0,.204,g*1.067,1.62,.146,.257),a(h,0,4.255,g*1.112,7.651,.147,.112);const x=[13397840,14185806,12082244,12798784,10636868],v=()=>x[Math.floor(t(0,5))];for(let E=0;E<16;E++){const B=E/16,C=(E+1)/16,M=(Q,S)=>f((3.812-Q*1.978)*S,4.306+1.791*Q,p*2.78*(1-Q)),w=(Q,S)=>f(p*(3.812-Q*1.978),4.31+1.791*Q,2.78*(1-Q)*S);for(let Q=0;Q<28;Q++){const S=Q/14-1,D=(Q+1)/14-1;o(v(),M(B,S),M(B,D),M(C,D),M(C,S))}for(let Q=0;Q<19;Q++){const S=Q*2/19-1,D=(Q+1)*2/19-1;o(v(),w(B,S),w(B,D),w(C,D),w(C,S))}}for(const E of[-1,1])s(h,f(1.84*E,6.105,0),f(3.81*E,4.326,p*2.78),.086,.09);for(let E=0;E<11;E++)a(E%2?12284235:13731420,p*2.42,4.79+.151*E,-.34,.46,.141,.614);a(15119493,p*2.42,6.37,-.34,.573,.138,.729);for(const E of[-.199,.199])s(h,f(p*2.42,6.39,-.34+E),f(p*2.42,6.612,-.34+E),.098,.119);for(const E of[1.21,3.08])for(const B of[-1.11,1.11]){const C=p*3.517;a(11500640,C,E,B,.106,1.466,1.147),a(m,C*1.018,E,B,.08,1.318,.96);for(const M of[-.492,0,.492])a(d,C*1.036,E,B+M,.052,1.396,.066);for(const M of[-.63,-.21,.21,.63])a(d,C*1.036,E+M,B,.054,.06,1.047);a(c,C*1.018,E-.766,B,.26,.108,1.302)}}s(h,f(-1.88,6.109,0),f(1.88,6.109,0),.102,.1),l("Maison blanche à toit rouge")}const{sin:Te,cos:en,PI:pc}=Math,$w=pc*2;function tC({walkers:i,range:t,height:e,add:n}){const{face:s,round:o,mass:r,sweep:l,render:f}=sh(n,t);for(const[m,[p,g,x]]of i.entries()){let Y=function(wt,rt,ut,Mt,_t=Mt,kt=7){o(wt,k(...rt),k(...ut),Mt*x,_t*x,kt)},j=function(wt,rt,ut,Mt,_t,kt=14){l(wt,kt,8,(W,Ft)=>{const yt=pc*W/8;return k(rt[0]+ut*Te(yt)*en(Ft),rt[1]-Mt*en(yt),rt[2]-_t*Te(yt)*Te(Ft))},3)},P=function(wt,rt,ut=28,Mt=0){l(wt,ut,rt.length-1,(_t,kt)=>{const[W,Ft,yt,qt=0,Et=0]=rt[_t],Nt=1+Mt*(.73*en(9*kt+1.5*W)+.51*Te(13*kt-.7*W));return k(Et+Ft*en(kt)*Nt,W,qt-yt*Te(kt)*Nt)},3)},O=function(wt,rt,ut){let Mt;for(let _t=0;_t<rt.length;_t++){const[kt,W,Ft]=rt[_t],yt=ut[_t],qt=[k(kt-yt,W,Ft-.018),k(kt,W+.013,Ft+.007),k(kt+yt,W,Ft-.001)];if(Mt)for(let Et=0;Et<2;Et++)s(wt,Mt[Et],Mt[Et+1],qt[Et+1],qt[Et],t(.91,1.09),3);Mt=qt}},V=function(wt,rt,ut=0){const Mt=G+(.993-G)*wt,_t=.062*Te(11*rt+1.73*Mt)+.033*Te(19*rt-.63*Mt),kt=(J-(J-.149)*Math.pow(wt,1.22))*(1+_t)+ut,W=(.02*Te(7*rt)+.018*en(3*rt))*(1-wt),Ft=.12*(1-wt)+.057*Te(wt*pc);return k(kt*en(rt)+.012*(1-wt)*Te(2*rt),Mt+W,Ft-kt*Te(rt)*1.09)};var a=Y,d=j,h=P,c=O,u=V;const v=m%2===1,E=m<2,B=e(p,g),C=[.77,.82,-2.14,-2.06][m],M=2570068,w=16774107,Q=14473946,S=13256771,D=v?16235406:15576966,R=v?10972223:5255993,F=v?13229027:E?5733532:4538976,I=v?16114883:E?5597836:3688026,y=v?9416387:E?10863047:8419476,b=v?12169142:E?3293790:2700362,_=v?4946069:3032670,N=(wt,rt,ut)=>En(p+x*wt,B+x*rt,g+x*ut),k=(wt,rt,ut)=>N(en(C)*wt+Te(C)*ut,rt,en(C)*ut-Te(C)*wt);for(const wt of[-1,1]){const rt=.094*wt,ut=.097*wt;Y(Q,[rt,.11,ut],[rt*.78,.51,-.07*wt],.061,.079),j(5387330,[rt,.065,ut-.044],.079,.069,.14),j(4735065,[rt,.124,ut+.009],.065,.1,.077)}const G=v?.43:.095,J=v?.367:.459,tt=E?66:42;l((wt,rt)=>wt<2?b:rt%6===1?F:I,tt,15,(wt,rt)=>V(wt/15,rt),3);for(const[wt,rt]of[[.037,y],[.083,b],[.145,y]])l(rt,tt,1,(ut,Mt)=>V(wt+.021*ut,Mt,.009),3);v||(l((wt,rt)=>wt===0?y:rt%5===2?I:F,60,7,(wt,rt)=>{const ut=wt/7,Mt=.34+.14*en(rt*2)-.11*Te(rt),_t=.977-(1-ut)*Mt,kt=.159+.31*(1-ut)*Mt/.46+.021*Te(rt*10+ut)*Te(pc*ut);return k(kt*en(rt),_t+.017*Te(13*rt)*(1-ut),.023+.15*(1-ut)-kt*Te(rt)*.94)},3),j(b,[0,.881,.212],.182,.117,.168)),P(F,[[.947,.164,.154,.022],[1.037,.151,.14,.026],[1.141,.188,.173,-.002],[1.251,.224,.176,-.043],[1.339,.215,.145,-.027],[1.397,.184,.119,-.024],[1.439,.091,.089,-.035]],36,.031),P(_,[[.928,.188,.174,.026],[.993,.175,.166,.021],[1.014,.162,.148,.021]],36,.017);for(const wt of[-1,1])j(_,[.091*wt,.98,.228],.091,.051,.043),O(_,[[.017,.958,.231],[.11*wt,.908,.379],[.168*wt,.79,.398],[.151*wt,.66,.407],[.194*wt,.52,.497]],[.021,.041,.048,.047,.032]);j(M,[0,.99,.236],.041,.059,.042),P(D,[[1.31,.071,.079,-.03],[1.458,.058,.071,-.046],[1.516,.069,.074,-.042]],15),P(w,[[1.341,.253,.176,-.019],[1.403,.2,.139,-.026],[1.42,.13,.109,-.025],[1.438,.079,.082,-.04],[1.466,.077,.081,-.04]],44,.037);for(const wt of[-1,1]){const rt=wt===1,ut=rt?[.283,1.104,.015]:[-.304,1.135,-.013],Mt=rt?[.35,1.172,-.168]:v?[-.268,1.03,-.248]:[-.395,.93,-.152],_t=[wt*.211,1.326,-.023];j(F,_t,.106,.122,.113),Y(F,_t,ut,.102,.075,14),j(F,ut,.077,.085,.081);const kt=ut.map((W,Ft)=>W+(Mt[Ft]-W)*.821);Y(I,ut,kt,.085,.056,14),Y(w,kt,Mt,.06,.039,12),j(v?D:w,Mt,.054,.05,.061),j(v?D:w,[Mt[0]-.029,Mt[1]+.034,Mt[2]-.01],.021,.026,.041,10);for(let W=0;W<3;W++)j(v?D:w,[Mt[0]+.024,Mt[1]+.016*W-.018,Mt[2]-.038],.024,.013,.031,8);if(v&&!rt)for(let W=0;W<7;W++){const Ft=W*2.34,yt=[Mt[0]+.079*en(Ft),Mt[1]+.161+.078*Te(Ft),Mt[2]-.133];Y(4683080,Mt,yt,.006,.004,4),r(W%3?16074039:w,k(...yt),.029,.024,.029)}}const q=v?1.22:1,ft=v?1.612:1.588,mt=(wt,rt,ut)=>[wt*q,ft+rt*q,-.069+ut*q];P(D,[[-.115,.03,.051,-.047],[-.105,.057,.071,-.032],[-.059,.084,.083,-.014],[-.016,.096,.104,.001],[.061,.099,.101,.008],[.109,.072,.087,.011],[.128,0,0,.01]].map(([wt,rt,ut,Mt])=>[ft+wt*q,rt*q,ut*q,-.069+Mt*q]),23),j(D,mt(0,-.026,-.109),.015*q,.023*q,.02*q,9);for(const wt of[-1,1])j(D,mt(wt*.092,-.031,.012),.016,.028,.018,10),Y(6766661,mt(wt*.021,.011,-.103),mt(wt*.063,.007,-.08),.004,.002,5),Y(5323846,mt(wt*.024,-.014,-.104),mt(wt*.053,-.013,-.094),.003,.003,5);for(const wt of[-1,1])Y(10966614,mt(wt*.023,-.059,-.094),mt(0,-.065,-.1),.002,.005,5);j(R,mt(0,.033,.041),.107*q,.117*q,.112*q,19);for(let wt=0;wt<13;wt++){const rt=-1.43+wt*.237;j(R,mt(.093*Te(rt),-.026+.019*en(rt),.097*en(rt)+.031),.027*q,.065*q,.031*q,9)}v||j(R,mt(0,-.039,.143),.078,.065,.072);const lt=ft+.079*q,Dt=v?14922081:15851183;if(l((wt,rt)=>wt===5?11899234:Dt,52,5,(wt,rt)=>{const ut=(.092+.029*wt)*q;return k(ut*en(rt),lt-.031*Te(rt)+.006*Te(rt*4),-.045-ut*Te(rt))},3),P(Dt,[[lt-.01,.145*q,.157*q,-.045],[lt+.089,.137*q,.142*q,-.045],[lt+.114,.112*q,.126*q,-.043],[lt+.125,0,0,-.044]],33),P(v?M:S,[[lt+.009,.151*q,.164*q,-.045],[lt+.048,.145*q,.157*q,-.045]],34),!v){let kt=function(Ft,yt){const qt=(.632+.014*en(10*yt))*x*Ft,Et=x*(.22*Ft*Ft+.006*en(10*yt)*Ft+.013*Math.pow(Ft,4)*en(10*yt));return rt.clone().addScaledVector(Mt,qt*en(yt)).addScaledVector(_t,qt*Te(yt)).addScaledVector(ut,-Et)};var A=kt;for(let Ft=0;Ft<8;Ft++){const yt=.35*Ft-.67;r(Ft%2?S:w,k(.143*en(yt),lt+.059+.027*en(5*yt),.13*Te(yt)-.041),.033,.027,.028)}O(S,[[-.061,lt+.04,.121],[-.09,lt-.016,.171],[-.093,lt-.115,.198],[-.119,1.501,.176],[-.178,1.418,.119]],[.019,.026,.045,.028,.039]);const wt=k(.35,1.172,-.168),rt=N(.827,2.056,.532),ut=rt.clone().sub(wt).normalize(),Mt=En(0,1,0).cross(ut).normalize(),_t=ut.clone().cross(Mt).normalize(),W=E?[4749933,5737848,6855037]:[4413289,5663340,4413546];o(6637122,wt.clone().addScaledVector(ut,-.146),rt,.012,.008),o(13937258,rt,rt.clone().addScaledVector(ut,.096),.019,.009),l((Ft,yt)=>W[Math.floor(yt/7)%3],70,8,(Ft,yt)=>kt(Ft/8,yt)),l(12964782,70,1,(Ft,yt)=>kt(.877+Ft*.032,yt).addScaledVector(ut,.005)),l(2444617,70,1,(Ft,yt)=>kt(1,yt).addScaledVector(ut,-Ft*.018));for(let Ft=0;Ft<10;Ft++){const yt=$w*Ft/10,qt=wt.clone().lerp(rt,.662);o(7034435,qt,kt(.42,yt),.006,.004,5);for(let Et=0;Et<6;Et++)o(2905932,kt(Et/6,yt),kt((Et+1)/6,yt),.007,.007,4)}}}f("Promenade dans les coquelicots")}const eC=[["aac5e1","418ccd","787cc3","434f8b"],["ffdcc9","d4eafa","ffbf7d","f39392"],["fff8e8","fffef5","fff1cf","f4a79e"],["ceb6c5","abc6dc","eb96a3","9573ab"],["ffe4de","fff9dd","ffbf84","f38b8a"],["78659c","425a8a","644483","463c81"],["c5acd0","8bc1bd","c483b5","926da3"],["bab58a","91b641","d2a048","93615f"],["72a294","4e9577","877966","5f5b81"],["eff2be","e3e575","ffdc5e","dc8775"],["f26068","ee251c","f83219","d42551"],["ffaaaa","ff7240","ff9935","f75864"],["a9bfcd","87b8ce","d7a393","9b79a0"],["fff9d8","fffef0","fff2b6","ff9567"],["535d88","235453","585482","343962"],["b89599","c8be7a","db8c63","9c6774"]],Un=Math.max,{abs:ws,sin:qi,cos:to,exp:Io,hypot:pu}=Math,hA=i=>Math.min(1,Un(0,i)),fa=(i,t,e)=>{const n=hA((e-i)/(t-i));return n*n*(3-2*n)},pi=[1.82,-24.6,.39],oh=[[-12.7,-10.7,6.03,2.32],[-15,-4.2,5.66,2.39],[-18,1.83,4.3,2.66],[-14,10.9,7.24,2.36],[-6.8,16,4.3,2.22],[3.28,16.57,6.8,2.67],[13.5,11.2,5.12,2.29],[17.4,3.41,6.7,2.65],[16.94,-5.23,7.32,2.64],[11.55,-11.87,6.66,2.68],[16.42,-16.3,5.4,1.85],[7.67,-16.38,4.26,1.74],[-5.78,-18.22,5.92,2.4],[-11.14,-16.28,4.77,1.85],[-12.7,-22.2,7.24,2.87],[10.89,-22.9,6.62,2.34],[-6.04,-25.64,7.1,2.53]],rh=[[2.31,4.05,1,.19],[.84,4.51,.623,.08],[-7.81,-4.86,.95,1],[-6.18,-3.76,.656,.7]],gu=(i,t)=>Un(ws(i-pi[0])-4.56,ws(t-pi[1])-3.49);function fi(i,t){const e=i*i+t*t,n=3.03*Io(-((i+10)**2/76+(t+6)**2/85)),s=.94*Io(-((i-12)**2/84+(t+6)**2/129)),o=2.72*Io(-((i-6)**2/148+(t-21)**2/76)),r=.077*to(.68*i+.18*t)+.063*qi(.47*t-.23*i)+.027*to(.51*i+.93*t),l=pi[2]+fa(-.3,2.8,gu(i,t))*(r+n+s+o-pi[2]);if(e<735)return l;const f=fa(735,3520,e),a=qi(.063*i+.012*t)+to(.089*t-.033*i)+.92*qi(.11*i-.093*t);return l+(a+2)*f+fa(2600,15e3,e)*(6.8+3.61*to(.08*i+.033*t)+2.97*qi(.069*t-.033*i))}function Kd(i,t){const e=3.1+1.23*qi((t-2)*.28)+.58*qi(.074*i+.45*t);return ws(i-e)}function Wd(i,t){const e=Io(-((i+4.6-.54*t)**2/32+(t-1)**2/115)),n=Io(-((i+9.4)**2/37+(t+6.9)**2/38)),s=Io(-((i+2.8)**2/76+(t-14)**2/53)),o=.5+.25*to(.63*t+.51*i)+.25*qi(.72*i-.24*t+to(.53*t));return hA(.028+(.12+.87*o)*Un(e*1.72,n*1.51,s*1.1)+.37*Io(-((i-11.1)**2/13+(t+2)**2/58)))}const Jd=`
  uniform vec3 ink[16],sun;
  uniform float time,day;
  uniform sampler2D shade,grain,bristles;
  float sat(float v){return clamp(v,0.,1.);}
  float lightAt(vec2 p){return 1.-texture2D(shade,p/72.+.5).x;}
  vec3 haze(vec3 p,vec3 colour){
    float d=distance(cameraPosition,p);
    float fog=smoothstep(4.,63.,d);
    float dawn=.238*max(0.,1.-day)*smoothstep(1.6,24.,d);
    float glow=pow(max(0.,dot(sun,normalize(p-cameraPosition))),7.);
    return mix(colour,mix(ink[12],ink[1],.18+.44*glow),sat(.72*fog+dawn+.13*fog*glow));
  }
  vec3 meadow(vec3 p,float tint,float lit,float tip){
    float mixGreen=sat(.48+.23*sin(.56*p.x+.28*p.z)+.15*cos(.81*p.z+.32*p.x)
      +.11*cos(.98*p.x-.93*p.z)+.32*(tint-.51)-.39*smoothstep(-.2,8.,p.x));
    vec3 grass=mix(ink[8],ink[7],mixGreen);
    grass=mix(grass,ink[9],sat(tip*(.27+tint*.32)+.23*tint-.11));
    vec3 shadow=mix(ink[5],ink[6],sat(.23+.48*tip+.23*tint));
    return mix(shadow,grass,lit)+.091*(tint-.45);
  }
`,nC=`
  void paint(vec3 hue,float a){
    gl_FragColor=sRGBTransferEOTF(vec4(clamp(hue,0.,1.),a));
    #include <colorspace_fragment>
  }
`;function iC(i){const e=new Uint8Array(65536),n=new Uint8Array(256*256*4).fill(128);for(let o=0;o<e.length;o++)e[o]=255*i();for(let o=0;o<6100;o++){const r=Math.floor(i()*256),l=Math.floor(i()*256),f=2.18*i()-.97,a=to(f),d=qi(f),h=1.33+1.64*i(),c=2.2+3.14*i(),u=26+204*i(),A=32+192*i(),m=6*i();for(let p=-5;p<=5;p++)for(let g=-5;g<=5;g++){const x=(a*g+d*p)/c,v=(a*p-d*g)/h,E=qi(v*13.62+m+.91*x);if(v*v+x*x*(1+.29*E)>1)continue;const B=4*((r+g+256)%256+256*((l+p+256)%256));n[B]=u+17*E,n[B+1]=128+61*v+39*E,n[B+2]=A}}function s(o,r){const l=new Ts(o,256,256,r);return l.magFilter=Ye,l.minFilter=Ji,l.generateMipmaps=!0,l.wrapS=l.wrapT=Uo,l.needsUpdate=!0,{value:l}}return{grain:s(e,fo),bristles:s(n,gi)}}function sC(i){const e=7.111111111111111,n=new Uint8Array(512*512),s=new Ts(n,512,512,fo);s.minFilter=s.magFilter=Ye,i.shade={value:s};let o=-1;return function(l){if(ws(l-o)<.002)return;o=l,n.fill(0);const f=i.sun.value,a=pu(f.x,f.z),d=-f.x/a,h=-f.z/a,c=.64*a/Un(.157,f.y);function u(A,m,p,g,x,v){const E=p+v,B=Un(0,Math.floor((Math.min(A,A+d*g)-E)*e+512/2)),C=Math.min(512,Math.ceil((Un(A,A+d*g)+E)*e+512/2)),M=Un(0,Math.floor((Math.min(m,m+h*g)-E)*e+512/2)),w=Math.min(512,Math.ceil((Un(m,m+h*g)+E)*e+512/2));for(let Q=M;Q<w;Q++){const S=(Q+.5-256)/e-m;for(let D=B;D<C;D++){const R=(D+.5-256)/e-A,F=Math.min(g,Un(0,R*d+S*h)),I=Math.sqrt((R-F*d)**2+(S-F*h)**2),y=255*x*fa(p+v,Un(.041,p-v),I),b=D+Q*512;y>n[b]&&(n[b]=y)}}}for(const[A,m,p,g]of oh)u(A,m,.245,p*c*.6,.73,.159),u(A+d*p*c*.32,m+h*p*c*.32,g*.92,c*p*.41,.77,.68);for(const[A,m,p]of rh)u(A,m,.39*p,1.51*c*p,.83,.18),p>.9&&u(A+.51+d*c*1.89,m+h*c*1.89,.657,0,.62,.26);for(let A=-3;A<=3;A++)u(pi[0]+A,pi[1],2.26,4.9*c,.83,.38);s.needsUpdate=!0}}function oC(){const i=oh.map(([e,n,s,o])=>[e,n,.78,o*1.24+.13,fi(e,n)+.344*s,fi(e,n)+s+1.54]);for(const[e,n,s]of rh){const o=fi(e,n);s>.82?i.push([e+.26*s,n+.16*s,.963*s,1.28*s,o+1.07*s,o+2.47*s]):i.push([e,n,.461,.461,o,o+2.14*s])}for(const e of i)e.push(fi(e[0],e[1])+1.52);function t(e,n,s,o,r){const l=Un(1,pu(e,s+4.8)/26.8);e/=l,s=(s+4.8)/l-4.8,n=r?Math.min(19,Un(fi(e,s)+1.02,n)):fi(e,s)+1.52;for(let a=0;a<16;a++){const d=e,h=s;r&&(n=Un(n,fi(e,s)+1.02));for(const[g,x,v,E,B,C,M]of i){if(r&&n>=C)continue;const w=v+(E-v)*fa(B-.43,B+.58,r?n:M),Q=e-g,S=s-x,D=pu(Q,S);if(D>=w-1e-5)continue;if(r&&o?.y>=C&&C-n<w-D+.06){n=C;continue}const R=D<1e-4?Math.atan2((o?.z??s+1)-x,(o?.x??e)-g):Math.atan2(S,Q);e=g+w*to(R),s=x+w*qi(R)}const c=e-pi[0],u=s-pi[1],A=4.32-ws(c),m=3.16-ws(u),p=pi[2]+6.76;if(A>0&&m>0&&n<p&&(r&&o?.y>=p?n=p:A<m?e=pi[0]+4.32*Math.sign(c||1):s=pi[1]+3.16*Math.sign(u||1)),ws(e-d)+ws(s-h)<1e-5)break}return{x:e,y:r?Un(n,fi(e,s)+1.02):fi(e,s)+1.52,z:s}}return{constrain(e,n,s,o){return t(e,0,n,{x:s,z:o},!1)},flight(e,n,s,o){return t(e,n,s,o,!0)}}}function rC(){const i=new si;let t=190387;const e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296,n=(E,B)=>E+e()*(B-E),s=eC.map(E=>E.map(B=>new Yt("#"+B).convertLinearToSRGB())),o={ink:{value:s.map(E=>E[1].clone())},time:{value:0},day:{value:1},sun:{value:new K},...iC(e)},r=sC(o),l=[];function f(E,B,C,M,w={}){const Q=new he({uniforms:o,side:be,vertexShader:Jd+C,fragmentShader:Jd+nC+M,...w}),D=(Array.isArray(B)?B:[B]).map(R=>{const F=new Zt(R,Q);return F.name=E,i.add(F),F});return Array.isArray(B)?D:D[0]}function a(E,B){for(const C of E){const{center:M,radius:w}=C.geometry.boundingSphere;l.push({mesh:C,center:M,distance:(w+B)**2})}}const d=f("Les nuages de juillet",new Ln(1,28,16),`
    varying vec3 way;
    void main(){
      way=position;
      vec4 p=projectionMatrix*viewMatrix*vec4(position,0.);
      gl_Position=p.xyww;
    }
  `,`
    varying vec3 way;
    float noiseAt(vec2 p){return texture2D(grain,p/256.).r;}
    void main(){
      vec3 d=normalize(way);
      float height=max(0.,d.y);
      vec2 p=d.xz/(.32+height);
      p.x+=time*.0083;
      float w=noiseAt(p*4.38);
      vec2 u=p*vec2(3.12,2.84)+.31*w;
      float base=.51*noiseAt(u)+.26*noiseAt(u*2.1+7.)+.142*noiseAt(u*4.72)+.087*noiseAt(u*9.3);
      float detail=noiseAt(u*15.39);
      float body=smoothstep(.414,.573,base+.067*(detail-.5));
      float side=noiseAt((u+vec2(.04,-.22))*1.93);
      vec3 white=mix(ink[3],ink[2],sat(.58*side+2.74*(base-.434)+.19*detail));
      vec3 sky=mix(ink[1],ink[0],smoothstep(-.038,.47,height));
      vec3 col=mix(sky,white,body*smoothstep(-.054,.135,height));
      float dist=length(sun-d);
      col=mix(col,ink[4],.66*exp(-dist*7.));
      col+=.046*(detail-.5)+.067*(noiseAt(u*31.3)-.5);
      paint(mix(col,ink[13],1.-smoothstep(.029,.037,dist)),1.);
    }
  `,{side:Ke,depthWrite:!1});d.renderOrder=6,d.frustumCulled=!1;const h=new oi(81,81,199,199);h.rotateX(-Math.PI/2);const c=h.attributes.position,u=[],A=E=>E+Math.sign(E)*Un(0,ws(E)-28)**2*1.18;for(let E=0;E<c.count;E++){const B=A(c.getX(E)),C=A(c.getZ(E));c.setXYZ(E,B,fi(B,C)-.016,C),u.push(Wd(B,C),Math.min(3,Kd(B,C)),Math.min(3,gu(B,C)))}h.setAttribute("cover",new Pt(u,3)),h.computeVertexNormals(),f("Prairies ondulantes",h,`
    attribute vec3 cover;
    varying vec3 point,gradient,track;
    void main(){
      track=cover;gradient=normal;point=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
    }
  `,`
    varying vec3 point,gradient,track;
    void main(){
      vec3 pigment=texture2D(bristles,point.xz*.38).rgb-.5;
      vec3 marks=texture2D(bristles,point.xz*.089).rgb-.5;
      float lit=lightAt(point.xz);
      float grass=.28+.26*pigment.r+.42*marks.r;
      vec3 hue=meadow(point,grass,lit,.2);
      float clearing=1.-smoothstep(.14,.74,track.y+.28*marks.r+.31*pigment.b);
      clearing=max(clearing,1.-smoothstep(-.48,.28,track.z+.31*marks.g));
      hue=mix(hue,mix(ink[5],ink[15],lit),clearing*.73);
      hue=mix(hue,ink[10],.61*track.x*smoothstep(.184,.481,marks.b+pigment.r*.33));
      hue+=.133*dot(sun,gradient)+.149*pigment.g+.17*marks.r;
      float outcrop=smoothstep(20.,56.,length(point.xz));
      vec3 hill=mix(ink[7],ink[8],.52+.32*sin(.298*point.x+.28*sin(point.z*.62))+.19*cos(point.z*.38));
      hill+=.24*dot(gradient,sun)-.097+marks.b*.22;
      hue=mix(hue,hill,outcrop);
      paint(haze(point,hue),1.);
    }
  `);const m={random:e,range:n,height:fi,trail:Kd,redness:Wd,grounds:gu,walkers:rh,woodland:oh,house:pi,add:f,watch:a};Xw(m),t=1170,jw(m),Zw(m),tC(m);const p=[-.47,-.585,.686,.48],g=[.175,.88,.212,.081],x=[-.92,.26,-.91,-.97];function v(E,B,C){o.day.value=B,o.time.value=E;const M=Math.min(2,Math.floor(B)),w=B-M,Q=w*w*(3-2*w),S=D=>D[M]+(D[M+1]-D[M])*Q;o.sun.value.set(S(p),S(g),S(x)).normalize();for(let D=0;D<s.length;D++)o.ink.value[D].copy(s[D][M]).lerp(s[D][M+1],Q);if(r(B),C)for(const{mesh:D,center:R,distance:F}of l)D.visible=C.position.distanceToSquared(R)<F}return v(0,1),{scene:i,index:4,spawn:{x:0,y:fi(0,9.6)+1.52,z:9.6,yaw:0,pitch:-.065},fov:53,...oC(),update:v}}const ue=3422030,oe=4219242,mi=8623278,xe=5659e3,Ni=11822416,es=16770747,Cs=14195031,Ca=7941954,fe=15251316,gc=10708297,vs=7423824,Oc=6776201,ze=Math.PI,ji=ze*2,{cos:Ks,sin:hs,sqrt:Xd}=Math;function sl(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0)/4294967296}function os(i,t=65536){let e=0,n=0,s=new Float32Array(t*3),o=new Uint8Array(t*4),r=new Uint32Array(t*6);function l(M){const w=new M.constructor(M.length*2);return w.set(M),w}let f=0,a=0,d=0,h=0,c=1;function u(M=0,w=0,Q=0,S=0){f=M,a=w,d=Q,h=hs(S),c=Ks(S)}function A(M,w,Q,S,D=0){e+4>=t&&(t*=2,s=l(s),o=l(o),r=l(r));const R=e*3,F=e*4;return s[R]=f+M*c+Q*h,s[R+1]=a+w,s[R+2]=d+Q*c-M*h,o[F]=S>>16,o[F+1]=S>>8,o[F+2]=S,o[F+3]=D,e++}function m(M,w,Q,S){n+6>=r.length&&(r=l(r)),r[n++]=M,r[n++]=w,r[n++]=Q,S!==void 0&&(r[n++]=M,r[n++]=Q,r[n++]=S)}function p(M,w,Q,S,D,R,F,I){const y=e;for(const b of[-.5,.5])A(M-S*.5,w-D*.5,Q+R*b,F,I),A(M+S*.5,w-D*.5,Q+R*b,F,I),A(M+S*.5,w+D*.5,Q+R*b,F,I),A(M-S*.5,w+D*.5,Q+R*b,F,I);m(y,y+1,y+2,y+3),m(y+4,y+5,y+6,y+7);for(let b=0;b<4;b++){const _=(b+1)%4;m(y+b,y+_,y+_+4,y+b+4)}}function g(M,w,Q,S,D,R){const F=e;A(...M,D,R),A(...w,D,R),A(...Q,D,R),A(...S,D,R),m(F,F+1,F+2,F+3)}function x(M,w,Q,S,D,R,F,I,y=1,b=6,_=F,N=!1){const k=S-M,Y=D-w,j=R-Q,P=Xd(k*k+Y*Y+j*j)||1,O=Xd(k*k+j*j),G=O?j/O:1,J=O?-k/O:0,V=Y*J/P,tt=(j*G-k*J)/P,q=-Y*G/P,ft=e;for(let mt=0;mt<b;mt++){const lt=mt*ji/b,Dt=G*Ks(lt)+V*hs(lt),Rt=tt*hs(lt),wt=J*Ks(lt)+q*hs(lt);A(M+F*Dt,w+F*Rt,Q+F*wt,I,y),A(S+_*Dt,D+_*Rt,R+_*wt,I,y)}for(let mt=0;mt<b;mt++){const lt=ft+2*mt,Dt=ft+2*((mt+1)%b);m(lt,lt+1,Dt+1,Dt),N&&mt>0&&mt<b-1&&(m(ft,lt,Dt),m(ft+1,lt+1,Dt+1))}}function v(M,w,Q,S,D,R,F=1,I=S,y=9){x(M,w,Q,M,w+D,Q,S,R,F,y,I,!0)}function E(M,w,Q,S,D,R,F,I=0,y=9,b=5){for(let _=0;_<=b;_++){const N=ze*_/b,k=e;for(let Y=0;Y<y;Y++){const j=Y*ji/y;A(M+S*hs(N)*Ks(j),w+D*Ks(N),Q+R*hs(N)*hs(j),F,I)}if(_)for(let Y=0;Y<y;Y++){const j=k+Y,P=k+(Y+1)%y;m(j,P,P-y,j-y)}}}function B(M,w,Q,S,D,R,F=1,I=16,y=!1,b=0,_=ji){const N=e,k=6;for(let Y=0;Y<=I;Y++){const j=b+(_-b)*Y/I;for(let P=0;P<k;P++){const O=P*ji/k,G=Ks(j)*(S+D*Ks(O)),J=hs(j)*(S+D*Ks(O)),V=D*hs(O);A(M+(y?V:G),w+J,Q+(y?G:V),R,F)}if(Y)for(let P=0;P<k;P++){const O=N+Y*k+P,G=N+Y*k+(P+1)%k;m(O,G,G-k,O-k)}}}function C(M){const w=new ne;w.setAttribute("position",new We(s.slice(0,e*3),3)),w.setAttribute("pigment",new We(o.slice(0,e*4),4,!0)),w.setIndex(new We(e<65535?new Uint16Array(r.subarray(0,n)):r.slice(0,n),1));const Q=new Zt(w,i);return Q.name=M,Q}return{box:p,post:v,ball:E,pipe:x,pane:g,ring:B,at:u,finish:C}}const{sin:ua,cos:ha}=Math;function qd(i,t){const e=os(i,4096),{pipe:n,ring:s}=e;n(-.87,0,0,.87,0,0,.089,ue,1,12,.089,!0);for(const o of[-1,1]){const r=.74*o;s(r,0,0,t-.067,.072,mi,1,24,!0),s(r,0,0,t-.143,.049,Ca,1,20,!0),n(r-.115,0,0,r+.115,0,0,.159,Ca,1,12,.159,!0);for(let l=0;l<14;l++){const f=l*ji/14;n(r,0,0,r,(t-.119)*ua(f),(t-.119)*ha(f),.046,Ni,1,5)}n(r,.31,0,r+.149*o,.31,0,.089,fe,6,9,.089,!0)}return e.finish("Roues motrices")}function aC(i){const t=os(i,28e3),e=sl(273),{box:n,pipe:s,post:o,ring:r,ball:l,pane:f}=t;n(0,1.19,-4.27,2.02,.358,8.21,ue,1),n(0,1.49,-4.29,2.89,.159,8.03,oe,1),n(0,1.207,-.26,2.86,.419,.24,Ni,1),n(0,1.205,-.122,.71,.264,.046,Ca,1);for(const a of[-1,1]){s(1.03*a,1.21,-.4,1.03*a,1.21,.18,.158,ue,1,12),s(1.03*a,1.21,.18,1.03*a,1.21,.28,.249,xe,1,16,.249,!0);for(let h=0;h<17;h++)l(1.451*a,1.483,-.54-h*.46,.036,.032,.034,fe,6,6,3);n(a*1.12,.851,-1.25,.436,.447,1.28,ue,1),s(a*1.129,.831,-1.84,a*1.129,.831,-.721,.29,oe,1,16,.29,!0);for(const h of[-1.81,-.75])s(a*1.129,.831,h-.043,a*1.129,.831,h+.043,.313,fe,6,16,.313,!0);for(const h of[-2.72,-4.58,-6.44]){r(a*1.23,1.011,h,.983,.067,oe,1,20,!0,0,ze);for(let c=0;c<4;c++)n(a*1.11,1.19+c*.052,h,.116,.048,1.37-.12*c,xe,1)}const d=a*1.057;n(d,1.944,-.39,.381,.589,.38,ue,1),s(d,1.95,-.242,d,1.95,-.117,.173,fe,6,15,.173,!0),l(d,1.95,-.117,.141,.141,.119,es,3,12,6),o(d,2.237,-.39,.161,.09,fe,6,.073),r(d,2.34,-.39,.101,.018,ue,1,10,!1,0,ze)}r(0,.894,-.016,.127,.041,xe);for(let a=0;a<4;a++)r(0,.701-a*.09,.017,.073,.018,ue,1,9,a%2===0);s(0,2.43,-6.43,0,2.43,-.498,.944,oe,1,32,.944,!0),s(0,2.43,-1.79,0,2.43,-.39,.958,ue,1,32,.958,!0);for(let a=0;a<7;a++){const d=-.569-a*.902;s(0,2.43,d,0,2.43,d+.077,.988,a<2?xe:fe,a<2?1:6,32)}r(0,2.43,-.363,.92,.062,xe,1,32),r(0,2.43,-.317,.775,.045,fe,6,32),l(0,2.43,-.368,.758,.76,.146,3685465,1,28,10);for(let a=0;a<26;a++){const d=a*ji/26;l(.859*ha(d),2.43+.859*ua(d),-.306,.031,.031,.032,mi,1,6,3)}for(const a of[2.17,2.69])n(.39,a,-.19,.71,.053,.061,xe,1);r(0,2.43,-.111,.219,.026,mi,1,18);for(let a=0;a<3;a++){const d=a*ze/3;s(.211*ha(d),2.43+.211*ua(d),-.113,-.211*ha(d),2.43-.211*ua(d),-.113,.018,mi,1)}s(0,2.43,-.33,0,2.43,-.02,.076,fe,6,12,.076,!0),o(0,3.22,-1.17,.411,.318,xe,1,.277,24),o(0,3.49,-1.17,.27,.856,ue,1,.319,22),o(0,4.29,-1.17,.339,.128,fe,6,.427,24),o(0,4.42,-1.17,.438,.083,ue,1,.441,24);for(const a of[-3.37,-5.21])o(0,3.16,a,.483,.302,oe,1,.379,18),o(0,3.41,a,.354,.377,fe,6,.342,18),l(0,3.79,a,.344,.186,.344,Cs,6,16,7);o(.34,3.38,-5.68,.069,.764,Cs,6),o(.34,4.11,-5.68,.116,.098,fe,6);for(const a of[-1,1]){for(let h=0;h<9;h++)s(a*.91,2.77,-.6-h*.58,a*1.128,2.77,-.6-h*.58,.026,fe,6);s(a*1.111,2.77,-.57,a*1.111,2.77,-5.83,.038,fe,6);for(const h of[1.73,1.92,2.11])s(a*.982,h,-1.11,a*.982,h,-6.58,.041,Ni,6);s(a*1.111,2.77,-.57,a*1.111,1.53,-.57,.04,fe,6),n(a*1.257,2.178,-7.13,.132,1.246,2.25,oe,1);for(const h of[-8.21,-7.13,-6.04])o(a*1.253,2.81,h,.072,1.14,oe),n(a*1.262,2.17,h,.161,.953,.086,xe,1);for(const h of[1.65,2.53,2.72,3.93])n(a*1.28,h,-7.14,.12,.067,2.287,fe,6);n(a*1.255,3.36,-7.128,.039,1.07,2.118,6447741,7),n(a*1.34,2.132,-7.09,.075,.457,1.31,Ca,1);for(const h of[-1,1]){n(1.391*a,2.132+h*.192,-7.09,.029,.025,1.23,fe,6),n(1.391*a,2.132,-7.09+h*.594,.029,.384,.025,fe,6);for(const c of[-1,1])l(1.413*a,2.132+c*.123,-7.09+h*.521,.024,.023,.021,fe,6,6,4)}const d=(h,c,u,A,m)=>{const p=-7.09-a*(h-1.5)*.224;s(1.417*a,2.132+u,p-c*a,1.417*a,2.132+m,p-A*a,.021,fe,6,5)};d(0,.02,-.124,.02,.124),d(0,-.062,.066,.02,.124);for(const h of[-1,1])r(1.416*a,2.132+.066*h,-7.09+a*.112,.063,.018,fe,6,10,!0);for(const h of[2,3])d(h,-.078,.113,.079,.113),d(h,.079,.113,-.048,-.123);for(let h=0;h<4;h++)n(a*1.28,.41+h*.252,-7.9,.319,.077,.831,xe,1);for(const h of[-8.29,-7.57])s(a*1.34,.41,h,a*1.34,2.61,h,.035,fe,6)}for(const a of[-8.238,-6.028]){n(0,2.761,a,2.417,2.388,.14,oe,1);for(const d of[-1,1])s(d*.663,3.498,a-.083,d*.663,3.498,a+.083,.293,xe,7,18,.293,!0),r(d*.663,3.498,a+.089,.301,.035,fe,6)}for(let a=-9;a<9;a++){const d=a/9,h=(a+1)/9,c=(u,A)=>[1.51*u,4.28-u*u*.269,A];f(c(d,-5.81),c(h,-5.81),c(h,-8.53),c(d,-8.53),ue,1),s(...c(d,-5.81),...c(h,-5.81),.045,fe,6)}n(0,1.376,-10.19,2.62,.27,3.65,ue,1),n(0,2.22,-10.401,2.56,1.45,3.21,oe,1);for(const a of[-1,1]){for(const d of[1.57,2.72,2.91])n(a*1.296,d,-10.405,.101,.056,3.263,Cs,6);for(let d=0;d<7;d++)n(a*1.314,2.164,-9.01-d*.451,.062,1.14,.056,mi,1)}for(let a=0;a<129;a++){const d=e()*2.26-1.13;l(d,3.084-.24*d*d+e()*.134,-8.99-2.82*e(),.17,.151,.189,e()>.5?ue:xe,1,5,3)}return t.finish("Locomotive à vapeur")}function jd(i,t,e=!1){const n=os(i,27e3),{box:s,pipe:o,pane:r}=n,l=e?3:4;for(let f=0;f<l;f++){n.at(0,0,-6.8-f*13.4),s(0,1.23,0,2.59,.379,12.92,ue,1),s(0,2.428,0,2.761,2.228,12.749,t,9);for(const a of[-1,1]){for(const d of[1.45,2.244,3.346])s(a*1.401,d,0,.067,.068,12.88,fe,6);for(let d=-4;d<=4;d++){const h=d*1.38;s(a*1.402,2.813,h,.098,.989,1.129,vs,9),s(a*1.461,2.832,h,.057,.82,.943,(f+d)%3?6252681:13600340,7),s(a*1.506,2.832,h,.039,.855,.049,vs,9),s(a*1.415,1.841,h,.072,.529,1.14,vs,9),s(a*1.469,1.841,h,.061,.426,1.054,t,9),d%3===0&&(s(a*1.53,1.131,h,.267,.119,1.1,ue,1),o(a*1.542,2.047,h+.37,a*1.542,2.432,h+.37,.029,Cs,6))}s(0,2.337,6.407*a,1.138,2.42,.124,vs,9),s(0,2.83,6.493*a,.834,.88,.132,mi,7),s(0,1.298,6.519*a,2.81,.29,.13,Ni,1);for(const d of[-4.63,-3.27,3.27,4.63])o(.63*a,.689,d,.88*a,.689,d,.539,ue,1,13,.539,!0),s(.952*a,1.089,d,.117,.18,1.419,oe,1);for(const d of[-1,1])o(a*.921,1.226,6.393*d,a*.921,1.226,6.66*d,.136,ue,1,9,.177,!0),s(a*.972,2.79,6.391*d,.519,.774,.117,mi,7)}for(let a=-5;a<5;a++){const d=a/5,h=(a+1)/5,c=(u,A)=>[u*1.562,3.907-.331*u*u,A];r(c(d,6.53),c(h,6.53),c(h,-6.53),c(d,-6.53),xe,1);for(const u of[-1,1])o(...c(d,6.53*u),...c(h,6.53*u),.065,ue,1)}s(0,3.612,0,2.86,.21,12.97,xe,1);for(let a=0;a<6;a++)s(0,3.942,-4.89+a*1.96,.653,.11,.619,ue,1)}return n.finish("Voitures de voyageurs")}function cC(i,t){const e=aC(t),n=qd(t,.873),s=qd(t,.553),o=jd(t,11629641),r=jd(t,8405847);for(const[d,h,c]of[[-8.61,15.3,o],[9.41,16.2,r]]){const u=c.clone();u.position.set(d,0,h),i.add(u)}function l(d,h){const c=new Ui;c.position.x=d;const u=e.clone(),A=h.clone();A.position.z=-12.38,c.add(u,A),i.add(c);const m=[];for(const x of[-2.72,-4.58,-6.44,-.897,-9.62,-11.063]){const v=x<=-2&&x>=-7,E=v?.873:.553,B=(v?n:s).clone();B.position.set(0,.148+E,x),c.add(B),m.push({item:B,r:E})}const p=os(t,1024);for(const x of[-1,1]){p.box(.921*x,1.021,-4.58,.086,.144,3.83,mi,1);for(const v of[-2.72,-4.58,-6.44])p.pipe(.838*x,1.021,v,.986*x,1.021,v,.122,fe,6,10,.122,!0)}const g=p.finish("Bielles");return c.add(g),x=>{c.position.z=x;for(const{item:v,r:E}of m)v.rotation.x=x/E;g.position.set(0,.31*ha(x/.873),.31*ua(x/.873))}}const f=l(-4.08,r),a=l(5.07,o);return(d,h)=>{f(d),a(h)}}function mu(i,t){return t?-6.1+10.7*Math.sin(.119*i+.014):6.72+2.41*Math.sin(.216*i+.67)}const ah=`
  uniform float day,t;
  float hash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.173,.287,.124));
    q+=dot(q,q.zxy+17.13);
    return fract((q.x+q.y)*q.z);
  }
  float noise(vec2 p){
    vec2 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
  }
  vec3 hour(vec3 x,vec3 y,vec3 z,vec3 w){
    return mix(mix(mix(x,y,smoothstep(0.,1.,day)),z,smoothstep(1.,2.,day)),w,smoothstep(2.,3.,day));
  }
  vec3 pearl(){
    return hour(vec3(.886,.811,.897),vec3(1.,.891,.711),vec3(1.,.709,.465),vec3(.681,.528,.747));
  }
  vec3 blue(){
    return hour(vec3(.472,.54,.783),vec3(.304,.588,.857),vec3(.421,.47,.771),vec3(.19,.217,.464));
  }
  vec3 cold(){
    return hour(vec3(.436,.418,.676),vec3(.364,.424,.638),vec3(.397,.365,.622),vec3(.314,.286,.533));
  }
  vec3 source(){
    return hour(vec3(1.,.823,.74),vec3(1.09,1.032,.887),vec3(1.17,.725,.409),vec3(.834,.413,.394));
  }
  vec3 sun(){
    return hour(vec3(-1.12,.461,-.81),vec3(-.31,.903,-.91),vec3(.8,.432,-.98),vec3(1.34,.12,-1.));
  }
  vec3 linearPaint(vec3 rgb){return pow(max(vec3(.02),rgb),vec3(2.2));}
`,lC=`
  ${ah}
  uniform vec2 front;
  varying vec3 P,L;
  varying vec4 colorant;
  float grid(float q,float w){
    return 1.-smoothstep(w,w*2.17,abs(fract(q+.5)-.5));
  }
  // Analytic ironwork shadows. The roof's ridge rises to 17.66 m.
  float shade(vec3 p,vec3 s){
    float h=max(.0,(17.7-p.y)/s.y);
    h=max(0.,(17.7-p.y-.437*abs(p.x+h*s.x))/s.y);
    vec2 q=p.xz+h*s.xz;
    if(abs(q.x)>17.21 || q.y< -23. || q.y>33.)return 0.;
    float rafters=grid((q.y+23.)/8.,.032);
    float bracing=grid((q.y+23.)/1.6,.065);
    float bars=grid((abs(q.x)-1.3)/1.32,.077)*.41;
    float slab=smoothstep(10.9,12.4,abs(q.x));
    float trace=grid((abs(q.x)-.6)/8.+(q.y+23.)/8.,.021);
    return clamp(.132+.71*rafters+.466*bracing+bars+.24*trace+.73*slab,0.,1.);
  }
  float railway(vec3 p,vec3 s,float x,float z){
    float q=p.x-x;
    float contact=1.-smoothstep(.98,2.29,abs(q));
    float castTime=clamp(q/(s.x>.0?min(-.01,-s.x):max(.01,-s.x)),0.,3.38/s.y);
    float overlap=1.-smoothstep(1.14,1.93,abs(q+s.x*castTime));
    return max(overlap*.66,contact)*(1.-smoothstep(z+.24,z+1.,p.z+castTime*s.z));
  }
  void main(){
    int kind=int(colorant.a*255.+.5);
    vec3 c=colorant.rgb;
    vec3 v=normalize(cameraPosition-P),s=sun(),light=normalize(s);
    vec3 n=normalize(cross(dFdx(P),dFdy(P)));
    vec2 uv=abs(n.y)>.59?L.xz:abs(n.z)>.709?L.xy:L.zy;
    float d=distance(P,cameraPosition);
    float mottling=noise(uv*2.17+noise(uv*7.24))-.5;
    float dry=noise(uv*vec2(14.,4.3)+2.*mottling)-.5;
    float smudge=noise(uv*vec2(.863,.44)+.37*mottling)-.5;
    float occ=0., pool=0.;
    float N=dot(n,light);
    vec3 sunlit=source(), haze=pearl(), shadeBlue=cold();
    float canopy=1.-smoothstep(16.4,18.7,P.y+.436*abs(P.x));
    bool hall=P.z> -23. && P.z<34. && abs(P.x)<19.;
    if(hall&&kind!=2&&P.y<9.4) occ=shade(P,s);
    if(kind==4){
      vec2 p=uv*vec2(1.15,1.61)+.016*dry;
      p.x+=floor(p.y)*.5;
      float joint=max(grid(p.x,.007),grid(p.y,.013));
      c=mix(vec3(.638,.56,.602),vec3(.886,.797,.702),hash(floor(p)))*(.976-.217*joint);
      pool=clamp(.38+smudge*.862+dry*.493,0.,.81);
      float edge=abs(P.x-.52);
      if(edge>2.021&&edge<2.442)c+=vec3(.106,.111,.091);
    } else if(kind==5){
      float ballast=hash(floor(uv*14.+noise(uv*9.)));
      c=mix(vec3(.336,.312,.429),vec3(.656,.491,.474),.36*ballast+.54*(mottling+.5));
      pool=clamp(.54+smudge+dry*.31,0.,.88);
    } else if(kind==9){
      float grain=noise(uv*vec2(3.71,42.)+.7*mottling);
      c*=.84+.27*grain;
    } else if(kind==0){
      vec2 blocks=uv*vec2(.93,2.61);
      blocks.x+=floor(blocks.y)*.5;
      c*=.925+.114*hash(floor(blocks))-.069*max(grid(blocks.x,.026),grid(blocks.y,.042));
    }
    if(P.y<.76){
      float a=max(railway(P,s,-4.08,front.x),railway(P,s,5.07,front.y));
      a=max(a,max(railway(P,s,-8.61,15.3),railway(P,s,9.41,16.2)));
      occ=min(1.,occ+a);
    }
    vec3 reflected=mix(shadeBlue,blue(),.44+.32*n.y);
    vec3 dark=c*(.39+.096*n.y)+reflected*(.336+c*.21);
    vec3 warm=c*sunlit+sunlit*.111;
    float key=smoothstep(-.23,.88,N+.104*mottling)*(1.-.86*occ);
    vec3 col=mix(dark,warm,key);
    float rim=pow(1.-clamp(dot(n,v),0.,1.),2.3);
    if(kind==1||kind==6) {
      vec3 halfLight=normalize(light+v);
      float glint=pow(max(0.,dot(n,halfLight)),13.);
      col+=.127*rim*haze+.26*glint*sunlit;
      col+=.052*smudge;
      if(kind==6) col=mix(col,c*sunlit+.099,.36)+rim*.098;
    }
    if(kind==4||kind==5) {
      vec2 rfl=P.xz+.19*dry;
      float pools=pool*(.31+.69*smoothstep(.1,.96,1.-abs(v.y)));
      float sheen=.43+.57*noise(rfl*vec2(1.6,6.2));
      col=mix(col,mix(reflected,haze,.44+.29*sheen),pools*.64*sheen);
      col+=mottling*.077;
    }
    if(kind==2){
      float smoke=noise(P.xz*.164+P.y*.11+smudge*.27+vec2(t*.011,0.));
      float stripe=grid((P.z+23.)/1.6,.08)+grid((abs(P.x)-1.3)/1.32,.069);
      col=mix(blue(),haze,.25+.52*smoke);
      col=mix(col,vec3(1.,.976,.981)*sunlit,.273+.145*dry);
      col-=stripe*.084;
      col+=source()*.24*pow(max(0.,dot(-v,light)),12.);
    } else if(kind==3){
      col=mix(vec3(1.,.69,.31),vec3(1.,.941,.707),smoothstep(.73,1.,c.g));
      col+=.045*sin(P.y+t*2.);
    } else if(kind==7) {
      float glint=noise(uv*vec2(3.6,1.47));
      col=mix(col,mix(shadeBlue,haze,.37*glint),.39);
      if(c.r>.75)col=mix(col,vec3(1.,.713,.391),.44+.29*smoothstep(1.,3.,day));
    }
    col+=mottling*vec3(.143,.129,.143)+dry*vec3(.094,.076,.064)+smudge*vec3(.094,.046,-.019);
    float distanceFog=1.-exp(-d*mix(.0107,.0037,smoothstep(0.,1.,day)));
    float nearEnd=1.-smoothstep(-55.,-4.,P.z);
    float lightShaft=smoothstep(.02,.77,dot(-v,light))*nearEnd;
    float bloom=.12*nearEnd+.18*lightShaft;
    float veil=clamp(distanceFog+bloom+smoothstep(96.,177.,d)*.59,.0,.975);
    col=mix(col,mix(haze,blue(),.143+.28*smudge),veil);
    col+=.051*(col-.41);
    gl_FragColor=vec4(linearPaint(col),1.);
    #include <colorspace_fragment>
  }
`;function fC(i){const t={t:{value:0},day:{value:1.1},front:{value:new Ht}},e=new he({uniforms:t,side:be,vertexShader:`
      varying vec3 P,L;
      varying vec4 colorant;
      attribute vec4 pigment;
      void main(){
        P=(modelMatrix*vec4(position,1.)).xyz;
        L=position;
        colorant=pigment;
        gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
      }
    `,fragmentShader:lC}),n=new Zt(new Ln(210,24,14),new he({uniforms:t,side:Ke,depthWrite:!1,vertexShader:`
      varying vec3 dir;
      void main(){
        dir=position;
        gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.)).xyww;
      }
    `,fragmentShader:`
      ${ah}
      varying vec3 dir;
      void main(){
        vec3 v=normalize(dir);
        vec2 p=v.xz/(.31+max(0.,v.y))*vec2(3.14,5.12)-t*.017;
        float v1=noise(p*.86)+.25*noise(2.31*p)+.112*noise(6.1*p);
        vec3 c=mix(pearl(),blue(),smoothstep(.007,.65,v.y));
        c=mix(c,pearl(),smoothstep(.47,1.13,v1)*.71);
        c+=pow(max(0.,dot(v,normalize(sun()))),19.)*.38*source();
        gl_FragColor=vec4(linearPaint(c),1.);
        #include <colorspace_fragment>
      }
    `}));return n.frustumCulled=!1,n.name="Ciel de Paris",i.add(n),{iron:e,uniforms:t,sky:n}}function uC(i,t){const e=sl(1677),n=[];for(let l=0;l<2;l++){for(let f=0;f<34;f++)n.push({engine:l,phase:(f+e()*.7)/34,d:1.4*e(),scale:.69+.45*e(),life:8.14+e()*1.27});for(let f=0;f<19;f++)n.push({engine:l,phase:f/19,d:e()-.5,jet:!0,side:f%2?1:-1,scale:.6+e()*.34,life:2.81+e()*.47})}for(let l=0;l<31;l++)n.push({mist:!0,phase:e(),x:(e()-.5)*32,y:.46+e()*7.4,z:-14-e()*39,d:e(),scale:2.9+e()*4.14});const s=new Jc(new Ln(1,16,12),new he({uniforms:t,depthWrite:!1,transparent:!0,vertexShader:`
      varying vec3 q,p,tint;
      void main(){
        tint=instanceColor;
        q=position;
        p=(instanceMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }
    `,fragmentShader:`
      ${ah}
      varying vec3 q,p,tint;
      void main(){
        vec3 v=normalize(cameraPosition-p);
        float chord=max(0.,dot(normalize(q),v));
        vec2 a=vec2(p.x+.48*p.z,p.y-.39*p.z)+vec2(-.26,-.53)*t;
        float cloud=noise(a*1.39+noise(a*.63));
        float scud=.69*cloud+.24*noise(a*3.3)+.16*noise(a*6.28);
        float w=clamp(chord*chord*1.13+scud*1.16-.592,0.,1.);
        float alpha=tint.x*w*smoothstep(.0,.38,chord)*smoothstep(.04,.87,distance(cameraPosition,p));
        float top=clamp(.12+.49*q.y+.68*scud+.16*tint.z,0.,1.);
        vec3 c=mix(cold(),mix(pearl(),vec3(1.,.988,.962),.24),top);
        c=mix(c,vec3(.337,.319,.479),tint.y*.62);
        c+=.14*scud*source()+.086*(1.-chord)*pearl();
        gl_FragColor=vec4(linearPaint(c),alpha);
        #include <colorspace_fragment>
      }
    `}),n.length);s.name="Panaches et nuées",s.frustumCulled=!1,i.add(s);const o=new le,r=new Yt;return l=>{for(let f=0;f<n.length;f++){const a=n[f];let d,h,c,u,A,m,p;if(a.mist)d=a.x+2.32*Math.sin(.147*l+a.phase*6.28),h=a.y+.44*Math.sin(.273*l+a.phase*6.28),c=a.z,u=a.scale,A=.181,m=.17,p=.48,o.makeScale(u*1.67,u*.72,u);else{const g=(l/a.life+a.phase)%1,x=g*a.life,v=a.engine,E=v?5.07:-4.08;c=mu(l-x,v);const B=1-Math.pow(g,2.48);a.jet?(d=E+(1.08+.921*g+a.d*.43)*a.side,h=.67+g*.82+.28*a.d,c-=1.21+g*3.21,u=a.scale*(.291+g*.91),A=.462*B,m=.08,p=.94,o.makeScale(u,u*.81,u*1.46)):(d=E+(v?1:-1)*(.793*x)+2.24*g*Math.sin(3.23*x+a.phase*14),h=4.43+(8.1+a.d*1.44)*(1-Math.exp(-x*.302)),c+=-1.17-1.1*x+g*2*Math.cos(2.71*x),u=a.scale*(.523+g*4.6),A=.564*B,m=.121+.47*(1-g),p=.42*g,o.makeScale(u*1.37,u*.94,u*1.53))}o.setPosition(d,h,c),s.setMatrixAt(f,o),s.setColorAt(f,r.setRGB(A,m,p))}s.instanceMatrix.needsUpdate=!0,s.instanceColor.needsUpdate=!0}}const{sin:Zi,cos:Ms,abs:hC}=Math,so=14794642,Zd=15324344,$d=[-8.61,-4.08,5.07,9.41],Eu=[-23,-15,-7,1,9,17,25,33],dC=[[-14.21,7.41],[.52,4.85],[14.706,6.56]];function AC(i){const t=os(i,7e4),e=sl(1877),{box:n,pipe:s}=t;n(0,-.316,-28,42,.352,148,xe,5);for(const[o,r]of dC){n(o,.192,4.99,r,.8,57.7,so,4);for(const l of[-1,1]){const f=o+l*(r*.5-.195);n(f,.537,5,.388,.134,57.693,es,4),n(f-l*.241,.597,4.99,.074,.012,57.68,Cs,6);for(let a=0;a<58;a++)n(f,.601,-23.56+a,.39,.015,.034,vs,9)}n(o,.425,-23.922,r,.364,.253,es,4)}n(0,.192,28.68,37,.8,12.97,so,4);for(const o of $d){for(const r of[-1,1]){const l=o+r*.746;n(l,.032,-39,.19,.051,117,ue,1),n(l,.081,-39,.072,.119,117,xe,1),n(l,.127,-39,.123,.052,117,mi,6),n(l+.017,.154,-39,.063,.009,117,13023156,6)}for(let r=0;r<151;r++){const l=18.91-r*.773;if(n(o,-.043,l,2.345,.141,.257,e()>.48?6573144:8410712,9),r<72)for(const f of[-1,1])n(o+f*.914,.054,l,.105,.094,.127,Ni,1),n(o+f*.566,.041,l,.109,.068,.167,xe,1)}for(const r of[-1,1])s(o+r*.74,.14,19.49,o+r*.74,1.21,19.49,.118,ue),s(o+r*.74,.113,17.63,o+r*.74,1.21,19.49,.107,oe),s(o+r*.74,1.23,19.5,o+r*.74,1.23,18.91,.16,ue,1,13,.21,!0);n(o,1.245,19.37,2.92,.376,.317,Ni,9);for(let r=-4;r<=4;r+=2)n(o+r*.302,1.245,19.54,.214,.381,.028,es)}for(let o=0;o<2031;o++){const r=$d[o%4]+(e()-.5)*3.351,l=e()*.129+.049;n(r,-.096,-31*e()-e()*17+17,l,.096+e()*.05,l*.68,e()>.48?9270905:8614275,5)}return t.finish("Quais et traverses")}function pC(i){const t=os(i,15e4),{box:e,pipe:n,post:s,ring:o,pane:r,ball:l}=t;function f(a,d){const h=d?-1:1;for(let u=-14;u<=14;u++){const A=u*1.105,m=17.15-hC(A)*.438;if(n(A,9.76,a,A,m,a,.041,oe),u!==0){const p=A-Math.sign(A)*1.105;r([A,9.87,a],[A,m,a],[p,m+.492,a],[p,9.87,a],11980002,2)}}e(0,9.52,a,33.78,.625,.42,oe,1),e(0,9.93,a,33.86,.184,.58,mi,1);for(let u=-7;u<=7;u++)o(u*2.22,9.52,a+.211*h,.219,.032,fe,6,9);const c=11.34;for(const u of[1.41,1.55])o(0,c,a+.107*h,u,.087,oe,1,36);for(let u=0;u<12;u++){const A=ji*u/12;n(0,c,a+.124*h,Ms(A)*1.35,c+Zi(A)*1.35,a+.124*h,.047,oe)}}for(const a of Eu){const d=h=>17.45-h*.437;for(const h of[-1,1]){const c=h*16.8;s(c,.51,a,.299,8.91,oe,1,.226,14);for(const[A,m,p]of[[.556,.291,.506],[.85,.211,.423],[1.12,.126,.374],[1.39,.145,.336],[5.92,.156,.285],[7.65,.141,.327],[8.11,.18,.383],[8.46,.338,.433],[8.9,.46,.599]])s(c,A,a,p,m,m<.15?fe:xe,m<.15?6:1,p*1.03,10);for(let A=0;A<8;A++){const m=A*ji/8;n(c+.299*Ms(m),1.48,a+.299*Zi(m),c+.231*Ms(m),7.8,a+.231*Zi(m),.035,mi,1,5)}let u=[c,5.54,a];for(let A=1;A<=15;A++){const m=A*ze/30,p=[h*(12.96+3.84*Ms(m)),5.54+3.84*Zi(m),a];n(...u,...p,.117,oe,1,7),A%2===0&&n(...p,p[0],9.65,a,.042,ue),u=p}o(h*15.63,8.46,a,.544,.053,xe,1,18),o(h*14.43,8.94,a,.296,.043,fe,1,15);for(const A of[0,.54])n(h*.03,17.45-A,a,c,d(16.8)-A,a,.132,ue,1,7);for(let A=0;A<21;A++){const m=A*.8,p=m+.8,g=d(m);n(h*m,g-(A%2?.54:0),a,h*p,d(p)-(A%2?0:.54),a,.059,xe),A%3===0&&l(h*m,g-.497,a+.11,.094,.094,.047,Ni,6,6,3)}n(0,11.33,a,c,9.446,a,.08,oe),n(0,11.61,a,c,9.727,a,.047,xe);for(let A=1;A<=5;A++){const m=2.8*A,p=11.33-m*.112;n(m*h,p-.08,a,m*h,d(m)-.43,a,.052,oe),s(m*h,p-.1,a,.128,.35,Ni),n(m*h,p,a,(m-2.8)*h,d(m-2.8)-.39,a,.063,oe)}for(const A of[2.8,8.4,14]){const m=11.33-A*.112;n(A*h,m,a,(A+2.8)*h,d(A+2.8)-.31,a,.059,xe)}}s(0,10.98,a,.096,6.57,oe),s(0,10.89,a,.186,.697,fe,6)}for(const a of[-1,1]){e(a*16.8,9.82,5,.47,.453,56.65,oe,1),e(a*16.8,9.13,5,.58,.199,56.65,mi,1);for(let d=0;d<12;d++){const h=1.3+d*1.32,c=h+1.32,u=m=>17.66-m*.437,A=(m,p)=>[a*m,u(m),p];r(A(h,-23.24),A(c,-23.24),A(c,33.14),A(h,33.14),d<8?13096931:Oc,d<8?2:1),e(a*h,u(h),5,.149,.141,56.61,oe,1)}for(let d=0;d<=35;d++){const h=-23+d*1.6;n(a*1.31,17.09,h,a*17.1,10.19,h,.055,xe),s(a*1.29,17.076,h,.065,1.128,oe)}e(a*1.3,17.61,5,.079,.92,56,14866111,2),r([a*1.5,18.16,-23],[a*1.5,18.16,33],[0,18.69,33],[0,18.69,-23],xe,1);for(let d=0;d<7;d++){const h=-19+d*8,c=a*16.78;for(let u=0;u<10;u++){const A=h-3.9+u*.78;n(c,9.11,A,c,9.8,A+.78,.061,xe)}for(const u of[-1,1])n(c,5.78,h+4*u,c,9.12,h+u,.112,oe),o(c,8.13,h+2.9*u,.497,.064,oe,1,13,!0)}}return f(-23.08,!1),f(33,!0),t.finish("Verrière de la gare")}const dA=[[-1.34,14.3,1],[1.83,10.13,1],[1.86,9.18,2],[-1.38,-11.55,2],[2.15,-2.98,1],[-13.17,14.1,2],[12.43,-13.17,1],[-9.25,29.89,2],[9,29.52,1]],AA=[[-13.51,-7],[-13.51,5],[13.85,-1],[13.85,8],[.46,-19.55]],pA=[[-1.02,-7.1],[2.12,-.82],[-1.01,-21.85],[-11.34,20.01],[11.95,20.01],[-11.34,-18.2],[11.95,-18.2],[-12,27],[12,27]],Sr=[3.97,6.72,6.94];function gC(i){const t=os(i,47e3),{box:e,ring:n,pipe:s,at:o,post:r,ball:l}=t;for(const[a,d,h]of dA){o(a,.601,d,.32*Zi(a+d));for(let c=0;c<h;c++){const u=.57*c+.28;e(0,u,0,.827,.549,.794,c?vs:gc,9);for(const A of[-1,1])e(0,u+A*.219,0,.864,.084,.824,c?Ca:Cs,9),e(A*.267,u,0,.062,.565,.84,c?fe:xe,c?6:1),c?(e(0,u+.073,A*.421,.198,.166,.034,fe,6),n(.422*A,u-.021,0,.101,.018,Cs,6,10,!0,ze,ji)):(s(-.37,u-.221,.404*A,.37,u+.221,.404*A,.046,Cs,9,4),e(A*.421,u,0,.041,.087,.386,vs,9))}}for(const[a,d]of AA){o(a,.606,d,a<1?ze/2:-ze/2);for(const h of[-1,1]){for(const c of[-1,1])s(1.053*h,0,c*.324,1.053*h,.461,c*.251,.052,oe);s(h*1.053,.38,-.229,h*1.053,1.13,-.377,.047,ue),n(h*1.053,.556,0,.311,.044,oe,1,15,!0,0,ze)}for(let h=-2;h<=2;h++)e(0,.447,h*.127,2.54,.094,.114,gc,9);for(let h=0;h<4;h++)e(0,.64+.132*h,-.264-.023*h,2.54,.112,.091,gc,9)}o();for(const[a,d]of pA){r(a,.51,d,.196,.431,ue),r(a,.813,d,.158,.86,oe,1,.102),r(a,1.572,d,.082,2.499,oe,1,.061);for(const h of[.712,1.55,3.69,3.91])r(a,h,d,.151,.137,fe,6,.096);r(a,3.92,d,.091,.304,ue,1,.265),r(a,4.186,d,.226,.56,es,3,.314,8),r(a,4.726,d,.393,.236,ue,1,.091);for(let h=0;h<8;h++){const c=h*ze/4;s(a+.225*Ms(c),4.19,d+.225*Zi(c),a+.323*Ms(c),4.747,d+.323*Zi(c),.021,ue)}l(a,5.011,d,.079,.123,.079,fe,6)}o(...Sr);const f=.952;s(0,0,-.206,0,0,.206,f,oe,1,48,f,!0);for(const a of[-1,1]){s(0,0,a*.205,0,0,a*.224,.866,es,3,48,.866,!0),n(0,0,a*.213,.897,.064,fe,6,48),n(0,0,a*.238,.803,.018,ue,1,45);for(let d=0;d<60;d++){const h=d*ze/30,c=Ms(h),u=Zi(h),A=d%5?.718:.586;s(.767*c,.767*u,a*.257,A*c,A*u,a*.257,d%5?.011:.034,ue,1,5)}l(0,0,a*.355,.073,.073,.024,Cs,6),n(a*1.21,.174,0,.274,.047,oe),s(a*1.479,.23,0,a*.37,1.11,0,.049,oe),s(a*.417,.89,0,a*.417,4.039,0,.043,ue),s(a*.417,2.13,0,a*.417,4.039,2.06,.047,ue),n(.219*a,1.124,0,.174,.041,fe,6)}return r(0,.95,0,.106,.641,fe,6,.041),e(0,4.023,1.01,1.342,.161,2.44,xe,1),t.finish("Bagages et horloge")}function mC(i,t){const e=[];for(const n of[-1,1])for(const[s,o,r]of[[0,.474,.052],[1,.636,.029],[2,.731,.013]]){const l=os(t,24);l.pipe(0,-.109,0,0,o,0,r,s===2?Ni:ue,1,6,r*.6,!0);const f=l.finish("Aiguille");f.position.set(Sr[0],Sr[1],Sr[2]+n*(.276+.038*s)),i.add(f),e.push({p:f,s:n,i:s})}return(n,s)=>{const o=5.759+4*s+n/3600;for(const{p:r,s:l,i:f}of e)r.rotation.z=-l*ji*(f===0?o/12:f===1?o:n/60)}}function EC(i,t,e,n,s,o,r,l=5){const{box:f,pipe:a,pane:d,ring:h}=i,c=s*.5,u=e+o-c;f(t,(e+u)*.5,n,s,u-e,.141,r,7);for(let A=0;A<16;A++){const m=A*ze/16,p=(A+1)*ze/16,g=[t+c*Ms(m),u+c*Zi(m),n+.07],x=[t+c*Ms(p),u+c*Zi(p),n+.07];d([t,u,n+.07],g,x,[t,u,n+.07],r,7),A%2===0&&a(t,u,n+.104,...g,.043,xe,1,5)}for(const[A,m,p]of[[c,.102,oe],[c+.141,.087,es]])h(t,u,n+.087,A,m,p,1,18,!1,0,ze);for(let A=0;A<=l;A++)f(t-c+s*A/l,(e+u)*.5,n+.11,.091,u-e,.101,oe,1);for(let A=0;A<5;A++)f(t,e+(u-e)*A/4,n+.142,s,.085,.111,oe,1)}function xC(i){const t=os(i,137e3),{box:e,at:n}=t;function s(o,r,l,f){n(o,0,r,l);const a=f*8;e(0,5,-2.227,a+.28,10,4.51,Zd),e(0,10.12,-2.23,a+.65,.331,4.89,Oc,1);for(const d of[.781,1.18,6.139,9.641])e(0,d,.143,a,.241,.474,so);for(let d=0;d<f;d++){const h=-a*.5+4+d*8;EC(t,h,1.387,.057,6.475,7.712,d%3===0?13208418:5269637,7);for(const c of[-1,1]){e(h+3.571*c,5,.179,.52,9.47,.491,so),e(h+3.571*c,1.439,.18,.71,1.76,.692,Zd),e(h+.841*c,1.924,.235,1.627,2.697,.296,vs,9),e(h+.841*c,2.479,.399,1.38,1.269,.088,xe,7);for(let u=-1;u<2;u++)e(h+.841*c+u*.39,2.48,.472,.046,1.268,.092,fe,6);e(h+.841*c,1.222,.407,1.413,.857,.107,gc,9)}if(e(h,3.544,.129,4.083,.249,.781,so),d%2){e(h,3.949,.331,3.791,.546,.166,oe,1);for(const u of[-1,1])e(h,3.949+u*.216,.415,3.845,.033,.026,fe,6);const c=d%3+1;for(let u=0;u<c;u++)e(h+(u-(c-1)/2)*.137,3.949,.433,.056,.246,.041,es,3)}}}s(0,33.72,ze,5);for(const o of[-1,1])s(18.48*o,5,-ze*.5*o,7);return t.finish("Salle des pas perdus")}function wC(i){const t=os(i,131072),{box:e,pane:n,at:s,pipe:o}=t,r=sl(3358);function l(f,a,d,h,c){s(f,0,a,d);for(let u=0;u<h;u++){const A=(u-(h-1)*.5)*10.05,m=(c?12:13)+r()*7.16,p=[14921352,14336676,15979673,14459276,13675681][u%5];e(A,m*.5,-4,10.09,m,8,p);const g=(x,v)=>[A+x,m+3.28,v];for(const x of[-1,1])n([A-5.18,m,-4+4.21*x],[A+5.18,m,-4+4.21*x],g(4.06,-4+2.36*x),g(-4.06,-4+2.36*x),Oc),n([A+5.18*x,m,.21],[A+5.18*x,m,-8.21],g(4.06*x,-6.36),g(4.06*x,-1.64),Oc);e(A,m+3.32,-4,8.17,.18,4.76,xe,1);for(const x of[-1,1])e(A+x*3.08,m+3.19,-3.88,.883,3.24,1.48,p),e(A+x*3.08,m+4.766,-3.88,1.041,.234,1.63,Ni);for(let x=0;x<5;x++){const v=m*(x+.5)/5;c&&e(A,v+m*.1,.153,10.08,.137,.374,so);for(let E=-2;E<=2;E++){const B=A+E*1.861;e(B,v,.073,1.075,m*.132,.127,r()<.216?16761703:7104131,7),c&&(e(B,v,.152,.067,m*.133,.097,so),(x===1||x===3)&&e(B,v-.7,.27,1.62,.174,.792,es))}if(c&&(x===1||x===3)){for(const E of[-.42,-.09])e(A,v+E,.628,9.77,.053,.055,ue,1);for(let E=0;E<26;E++)e(A-4.72+E*.371,v-.338,.624,.042,.612,.065,ue,1)}}for(const x of[-1,0,1])e(A+2.793*x,m+.838,-.718,1.43,1.86,1.32,p),e(A+2.793*x,m+.938,-.021,.86,1.18,.186,xe,7),e(A+2.793*x,m+1.784,-.608,1.59,.16,1.48,ue,1)}}for(const f of[-1,1])l(24.74*f,-55,-f*ze/2,7,!0),l(34*f,10,-f*ze/2,6,!0),l(53*f,-16,-f*ze/2,16,!1);l(0,-86,0,6,!0),l(0,52,ze,8,!0),l(0,-114,0,12,!1),l(0,78,ze,12,!1),s(),e(0,-.571,-12,440,.339,450,10194561,5);for(const f of[-62,-55]){e(0,6.05,f,46,.668,.33,xe,1),e(0,8.08,f,46,.166,.242,oe,1);for(let a=-15;a<15;a++)for(const d of[-1,1])o(a*1.5,7.132+.923*d,f,(a+1)*1.5,7.132-.923*d,f,.085,oe)}e(0,6.11,-58.5,47,.373,7.23,vs,9);for(const f of[-17,0,17])e(f,3,-58.5,.79,6,8.34,so);for(const f of[-12,-1.2,1.38,13]){const a=-34+f*.25;t.post(f,-.1,a,.131,6.5,oe),e(f-.71,5.956,a,1.73,.21,.21,Ni,1),e(f-1.176,5.956,a,.347,.22,.219,es),t.ball(f,5.63,a+.131,.16,.166,.131,f>0?14445379:8706196,3)}return t.finish("Paris et pont de l’Europe")}const{max:xu,min:CC,abs:_n,hypot:vC,ceil:MC}=Math,tf=(i,t,e)=>xu(t,CC(e,i)),da=2.207,ef={x:.31,y:da,z:17.35,yaw:.127,pitch:.172};function BC(i,t){return t>=-23.43&&t<32.29&&_n(i)<17.46&&(t>=22.76||i>-1.54&&i<2.508||i<-10.93||i>11.77)}function mc(i,t,e,n){if(t>26.41)return!0;if(e>=32.31||e<-50||_n(i)>17.47||(n||t<5.04)&&!BC(i,e)||e>-23.82&&t>8.37&&t<19.41||e<-23.82&&t<5.04||e<=-29&&t<7.31)return!1;if(t<5.3){for(const[s,o]of pA)if(vC(i-s,e-o)<(t>3.8?.674:.431))return!1}if(t<2.48){for(const[s,o]of AA)if(_n(i-s)<.78&&_n(e-o)<1.69)return!1}for(const[s,o,r]of dA)if(t<.97+r*.61&&_n(i-s)<.829&&_n(e-o)<.866)return!1;if(_n(i)>16.01){for(const s of Eu)if(_n(e-s)<(t>5.16?4:.884))return!1}if(_n(i)>13.13&&t>5.12&&e>-23.83){for(const s of Eu)if(_n(e-s)<.75)return!1}return!(t>5.36&&_n(i-Sr[0])<1.96&&_n(e-Sr[2])<.72)}function t0(i,t,e,n,s){i=tf(i,-56,56),e=tf(e,-78,46),t=tf(t,da,73);let o=n.x,r=n.y,l=n.z;const f=xu(1,MC(xu(_n(i-o),_n(t-r),_n(e-l))/.173)),a=(i-o)/f,d=(t-r)/f,h=(e-l)/f;for(let c=0;c<f;c++)mc(o+a,r,l,s)&&(o+=a),mc(o,r+d,l,s)&&(r+=d),mc(o,r,l+h,s)&&(l+=h);return{x:o,y:r,z:l}}function QC(){const i=new si,{iron:t,uniforms:e,sky:n}=fC(i);i.add(AC(t),pC(t),xC(t),wC(t),gC(t));const s=cC(i,t),o=mC(i,t),r=uC(i,e);return{index:5,scene:i,spawn:{...ef},fov:57,constrain(l,f,a=l,d=f){const h=mc(a,da,d,!0)?{x:a,y:da,z:d}:ef;return t0(l,da,f,h,!0)},flight(l,f,a,d=ef){return t0(l,f,a,d,!1)},update(l,f,a){e.t.value=l,e.day.value=f,n.position.copy(a.position);const d=mu(l,0),h=mu(l,1);e.front.value.set(d,h),s(d,h),r(l),o(l,f)}}}const e0=`
  uniform float time, day;
  uniform vec3 sunrise, air, high, shade, sunlight, sun;
  float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
  }
  float cloud(vec2 p){
    vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);
  }
`;function DC(i){const t=new Nr(-23,23,23,-23,.1,99),e=new pn(1536,1536);e.depthTexture=new Is(1536,1536,ii);const n=new si,s=new G0({side:be}),o={time:{value:0},day:{value:0},sun:{value:new K},shadowView:{value:new le},occluders:{value:e.depthTexture}},r=["sunrise","air","high","shade","sunlight"],l=[[16770220,16043710,9018314,6519481,16769457],[16777186,16053484,6658773,5406410,16775399],[16761974,15835803,8028609,6642858,16759427],[16360325,12027042,3425408,5327253,13012401]].map(A=>A.map(m=>new Yt(m)));r.forEach(A=>o[A]={value:new Yt});let f=-1;function a(A,m){o.time.value=A,o.day.value=m;const p=Math.min(2,Math.floor(m)),g=m-p;r.forEach((E,B)=>o[E].value.copy(l[p][B]).lerp(l[p+1][B],g));const x=[-1.06,-.11,1.14,1.4],v=[.21,1.46,.345,.205];o.sun.value.set(is.lerp(x[p],x[p+1],g),is.lerp(v[p],v[p+1],g),-1).normalize()}function d(A){if(f===o.day.value)return;f=o.day.value,t.position.copy(o.sun.value).multiplyScalar(42),t.lookAt(0,0,0),t.updateMatrixWorld(),o.shadowView.value.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse);const m=A.getRenderTarget();try{A.setRenderTarget(e),A.render(n,t)}finally{A.setRenderTarget(m)}}const h=new Zt(new Ln(95,32,20),new he({side:Ke,depthWrite:!1,uniforms:o,vertexShader:`varying vec3 direction;
    void main(){
      direction=position;
      gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
      gl_Position.z=gl_Position.w*.999998;
    }`,fragmentShader:e0+`
    varying vec3 direction;
    void main(){
      vec3 d=normalize(direction);
      vec2 p=d.xz/max(.19,d.y+.24)*2.5;
      p.x+=time*.011;
      float cl=cloud(p)*.68+cloud(p*3.7)*.23+cloud(p*11.)*.09;
      float halo=pow(max(.0,dot(d,sun)),7.);
      vec3 c=mix(air,high,smoothstep(-.11,.78,d.y));
      c=mix(c,mix(sunrise,air,.6),smoothstep(.39,.75,cl)*.67);
      c+=sunrise*(halo*.42+.17*exp(-max(.0,d.y)*7.));
      c+=vec3(.17,.13,.12)*pow(max(.0,dot(d,sun)),245.);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));h.frustumCulled=!1,h.name="Ciel · winter light",i.add(h);const c=new he({uniforms:o,vertexColors:!0,side:be,vertexShader:`
      attribute float surface;
      varying float kind;
      varying vec3 world,body,normalW;
      void main(){
        vec4 result=modelMatrix*vec4(position,1.);
        world=result.xyz;
        normalW=mat3(modelMatrix)*normal;
        body=color;
        kind=surface;
        gl_Position=projectionMatrix*viewMatrix*result;
      }`,fragmentShader:e0+`
      varying vec3 world,body,normalW;
      varying float kind;
      uniform mat4 shadowView;
      uniform sampler2D occluders;
      float shadow(vec3 w,vec3 n){
        vec3 uv=(shadowView*vec4(w+n*.025+sun*.023,1.)).xyz*.5+.5;
        if(max(abs(uv.x-.5),abs(uv.y-.5))>.495)return 0.;
        float k=0.;
        vec2 dir=vec2(.00052,.00023);
        for(int i=0;i<7;i++){
          k+=step(textureLod(occluders,uv.xy+dir,0.).x,uv.z-.00026);
          dir=mat2(.6428,.766,-.766,.6428)*dir;
        }
        return k/7.;
      }
      void main(){
        vec3 n=normalize(normalW);
        float dist=length(cameraPosition-world);
        float key=clamp(.26+dot(n,sun)*.88,.0,1.);
        vec2 p=world.xz;
        vec2 grain=world.xy+world.z*vec2(.71,-.3);
        float dry=cloud((abs(n.y)>.6?p:grain)*39.);
        float bodyShadow=kind>2.5?0.:shadow(world,n);
        vec3 col;
        if(kind<1.5){
          float h=cloud(p*1.3+.17*dry);
          float fleck=cloud(p*vec2(8.,24.)+h);
          float ridge=cloud(p*vec2(29.,71.)+.42*fleck);
          float cool=clamp(.49-.58*n.y+.3*(.56-key)+1.07*bodyShadow+.22*(.5-h),0.,1.);
          if(kind>.5)cool=.79*cool+.04;
          vec3 c=mix(sunlight,mix(shade,high,.16),cool);
          if(kind<.5){
            // A slender double line of footsteps from the gate, including
            // displaced snow at each edge of the depression.
            float k=floor((p.y+.1)*2.);
            vec2 q=vec2(p.x+2.48-.15*sin(k*1.1)-.034*k,fract((p.y+.1)*2.)-.51);
            float edge=length(q*vec2(12.4,3.8))+.22*(dry-.5);
            float track=1.-smoothstep(.54,1.19,edge);
            float pock=1.-smoothstep(.0,.26,abs(edge-.96));
            c=mix(c,shade,(track*.57)*(1.-smoothstep(11.,15.,abs(p.y))));
            c+=sunlight*pock*.074;
            float band=1.-smoothstep(.06,.29,abs(abs(p.x-6.76-sin(p.y*.42)*.5)-.63));
            c=mix(c,shade,band*.32*smoothstep(1.4,4.5,p.y));
            c*=1.-.26*(1.-smoothstep(.31,.96,abs(p.y)))*(1.-smoothstep(7.43,8.3,abs(p.x)));
          }
          float sparkle=pow(dry,11.)*max(0.,sin(world.x*8.+world.z*21.+time));
          col=c*body*(.778+.16*h+.155*fleck+.128*ridge)+sparkle*.17;
        } else if(kind<2.5) {
          float bark=cloud(vec2(world.x+world.z,world.y*.126)*34.+dry*.65);
          float chip=cloud(grain*17.+bark*.52);
          col=body*mix(shade*.85+vec3(.32,.32,.45),sunlight*1.1,key*(1.-bodyShadow*.81));
          col*=.73+.39*bark+.21*chip;
          col+=vec3(.036,.032,.029)*smoothstep(.64,.88,bark);
        } else if(kind<3.5) {
          col=body*(.76+.55*key+.1*(dry-.5));
        } else {
          col=mix(body,vec3(1.,.526,.122),smoothstep(1.6,2.96,day)*.9);
        }
        float haze=1.-exp(-.00234*pow(max(.0,dist-5.2),1.91));
        col=mix(col,mix(air,high,.29),haze*.94);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`});function u(A,m,p="cast"){const g=new Zt(A,c);return g.name=m,p==="cast"&&n.add(new Zt(A,s)),p==="ground"&&(g.onBeforeRender=d),i.add(g),g}return a(0,.22),{add:u,update:a,uniforms:o}}const{cos:na,sin:Ii,PI:gA,hypot:n0,abs:SC,max:i0}=Math,nf=gA*2,sf=new Map;function RC(i){return sf.has(i)||sf.set(i,new Yt(i)),sf.get(i)}function mA(i){const t=[],e=[],n=[],s=[],o=[];function r(u,A,m,p,g,x,v,E=2,B=1){const C=RC(v);return t.push(u,A,m),e.push(p,g,x),n.push(C.r*B,C.g*B,C.b*B),o.push(E),o.length-1}function l(u,A,m,p,g,x,v=2){const E=r(...u,...g,x,v);r(...A,...g,x,v),r(...m,...g,x,v),s.push(E,E+1,E+2),p!==u&&(r(...p,...g,x,v),s.push(E,E+2,E+3))}function f(u,A,m,p,g,x,v,E=2){const B=u-p*.5,C=u+p*.5,M=A-g*.5,w=A+g*.5,Q=m-x*.5,S=m+x*.5,D=[B,M,Q],R=[C,M,Q],F=[C,M,S],I=[B,M,S],y=[B,w,Q],b=[C,w,Q],_=[C,w,S],N=[B,w,S];l(D,R,F,I,[0,-1,0],v,E),l(y,b,_,N,[0,1,0],v,E),l(y,b,R,D,[0,0,-1],v,E),l(_,N,I,F,[0,0,1],v,E),l(D,I,N,y,[-1,0,0],v,E),l(R,F,_,b,[1,0,0],v,E)}function a(u,A,m,p,g,x=2,v=5){const E=A[0]-u[0],B=A[1]-u[1],C=A[2]-u[2],M=n0(E,B,C);if(M<1e-6)return;const w=E/M,Q=B/M,S=C/M,D=n0(w,S),R=D>.001?S/D:1,F=D>.001?-w/D:0,I=Q*F,y=S*R-w*F,b=-Q*R,_=o.length;for(let N=0;N<v;N++){const k=na(N*nf/v),Y=Ii(N*nf/v),j=k*R+Y*I,P=Y*y,O=k*F+Y*b;r(u[0]+j*m,u[1]+P*m,u[2]+O*m,j,P,O,g,x),r(A[0]+j*p,A[1]+P*p,A[2]+O*p,j,P,O,g,x);const G=_+2*N,J=_+2*((N+1)%v);s.push(G,J,G+1,J,J+1,G+1),N>0&&N<v-1&&m>.027&&s.push(_,G,J,_+1,G+1,J+1)}}function d(u,A,m,p,g,x,v,E=1,B=0,C=7,M=4){const w=o.length,Q=na(B),S=Ii(B);for(let D=0;D<=M;D++){const R=D*gA/M;for(let F=0;F<C;F++){const I=F*nf/C,y=na(I)*Ii(R),b=Ii(I)*Ii(R),_=-na(R),N=E===1?1+.085*Ii(u*2.4+m+D*3.2+I*4):1;if(r(u+(y*p*Q-_*g*S)*N,A+(y*p*S+_*g*Q)*N,m+b*x*N,y*Q-_*S,y*S+_*Q,b,v,E),D===M)continue;const k=w+D*C+F,Y=w+D*C+(F+1)%C;D>0&&s.push(k,Y,Y+C),D<M-1&&s.push(k,Y+C,k+C)}}}function h(u,A="cast"){const m=new ne;return m.setAttribute("position",new Pt(t,3)),m.setAttribute("normal",new Pt(e,3)),m.setAttribute("color",new Pt(n,3)),m.setAttribute("surface",new Pt(o,1)),m.setIndex(s),t.length=e.length=n.length=o.length=s.length=0,i.add(m,u,A)}function c(u,A,m,p){s.push(u,A,m,u,m,p)}return{vertex:r,cell:c,quad:l,box:f,rod:a,oval:d,add:h}}function yC(i,t,e,n){const{oval:s,rod:o,add:r}=mA(i),l=1778240,f=1250607,a=16773596,d=(A,m,p,g,x,v,E,B=0)=>s(A,m,p,g,x,v,E,3,B,16,9);for(const A of[-1,1]){const m=A*.036,p=.022*A;o([t-.046,e+.155,n+m],[t-.013+p,e,n+m],.011,.007,f,3);for(let g=-1;g<=1;g++){const x=g===-1?-.063:.063;o([t-.013+p,e+.007,n+m],[t+x+p,e,n+m+g*.02],.006,.004,f,3),o([t+x+p,e,n+m+g*.02],[t+x+p,e-.016,n+m+g*.02],.004,.001,f,3)}}r("La Pie · claws","detail"),d(-.014,0,0,.187,.107,.099,l,.39),d(.043,-.016,0,.119,.097,.103,a,.38),d(.108,.063,0,.099,.103,.099,f,.36);for(let A of[-1,1]){d(-.041,.023,A*.077,.165,.081,.041,2238795,.36),d(.006,.051,A*.096,.085,.048,.029,a,.41);for(let m=0;m<8;m++){const p=[-.019,.029-m*.009,A*(.119-.002*m)],g=[-.237+m*.006,-.048-m*.011,A*.076];s((p[0]+g[0])*.5,(p[1]+g[1])*.5,A*(.094+.001*m),.112,.012,.014,m%2?1656406:2249831,3,.376+m*.014,10,5)}}const h=r("La Pie · breast and coverts","detail");h.position.set(t,e+.174,n);for(let A=-3;A<=3;A++){const m=[-.442+.011*SC(A),-.079+.004*A,A*.011];o([0,0,A*.009],m,.015,.009,A%2===0?1520706:2237502,3,7),s(...m,.019,.007,.008,2114391,3,.24,8,5)}const c=r("La Pie · blue-black tail","detail");c.position.set(t-.117,e+.148,n),d(.02,.018,0,.095,.089,.086,f,.21),d(.004,.074,0,.053,.031,.065,2042184),o([.082,.018,0],[.195,-.008,0],.036,.0015,l,3,10),o([.075,.003,0],[.179,-.018,0],.021,.002,f,3,8);for(const A of[-1,1])d(.066,.041,.068*A,.019,.018,.009,4542579),d(.067,.042,.072*A,.014,.014,.007,1053225),d(.073,.047,.079*A,.0046,.0046,.0026,a);const u=r("La Pie · head and beak","detail");return u.position.set(t+.122,e+.307,n),A=>{h.scale.y=1+.019*Ii(A*3.5),c.rotation.z=-.032+.047*Ii(A*1.7)-.121*i0(0,na(A*2.6))**9,u.rotation.z=.061*Ii(A*1.3)-.54*i0(0,Ii(A*1.49))**17,u.rotation.y=-.4+.71*Math.tanh(Ii(.79*A)*2)}}const{sin:ke,cos:gn,PI:bC,hypot:EA,abs:Vn,max:kc,min:IC,exp:_C}=Math,of=2*bC,As=(i,t,e)=>kc(t,IC(e,i)),li=(i,t)=>{const e=.09*ke(t*.82+i*.37)+.06*ke(i*1.25-t*.43)+.034*ke(i*1.81+t*1.2),n=.176*_C(-t*t*.95)*As((Vn(i+2.48)-.84)*4,0,1)*As(8.55-Vn(i),0,1),s=kc(0,EA(i,t)-16);return e+n+s*.14*(1.58+.57*ke(i*.26)+.5*gn(t*.44))};function FC(){const i=new si,t=DC(i),{vertex:e,cell:n,box:s,quad:o,oval:r,rod:l,add:f}=mA(t);let a=61093;const d=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296,h=(P,O)=>P+(O-P)*d(),c=P=>P[Math.floor(d()*P.length)],u=16776447,A=15988223,m=[9793622,10054736,6836041,5719379,8741211,11171664],p=[6308941,8544334,7557450,10909273,11238747],g=[],x=(P,O,G,J,V,tt)=>r(P,O,G,J,V,tt,c([u,A,u])),v=[];for(let P=-122;P<=122;P++)v.push(P*.174+Math.sign(P)*kc(0,Vn(P)-98)**2*.091);const E=v.length;for(let P=0;P<E;P++)for(let O=0;O<E;O++){const G=v[O],J=v[P],V=li(G,J),tt=e(G,V,J,(li(G-.05,J)-V)*19,1,(li(G,J-.05)-V)*19,u,0,h(.954,1.03));O&&P&&n(tt,tt-1,tt-E-1,tt-E)}const B=f("Normandie · rolling drifts","ground");B.renderOrder=-5;const C=(P,O,G)=>{g.push({x:(P+O)*.5,z:G,w:(O-P)*.5,d:.31,h:1.66});const J=Math.ceil((O-P)/.39);for(let V=0;V<=J;V++){const tt=P+(O-P)*V/J,q=li(tt,G),ft=.89+.07*ke(1.83*tt)+h(-.073,.06),mt=[tt,q-.16,G],lt=[tt+h(-.047,.047),ft+.078,G+h(-.072,.072)],Dt=V%4?.033:.066;if(l(mt,lt,Dt*1.2,Dt,c(m),2,7),V%4===0&&x(lt[0],lt[1],lt[2],.102,.072,.096),V===J)break;const Rt=P+(O-P)*(V+1)/J;for(let rt=0;rt<12;rt++){const ut=(rt%2?.073:-.073)*(V%2?1:-1),Mt=.073+rt*.067+.037*ke(tt*1.83+rt*.3),_t=[tt-.018,Mt,G+ut],kt=[Rt+.018,Mt+.037*gn(tt*1.83+rt*.3),G-ut];l(_t,kt,h(.021,.039),h(.019,.033),c(p),2,5),rt>8&&d()<.43&&l([_t[0],_t[1]+.024,_t[2]],[kt[0],kt[1]+.03,kt[2]],.027,.026,A,1,5)}const wt=(tt+Rt)*.5;x(wt,.92+.055*ke(wt*1.83),G,.378,h(.138,.255),.31),x(wt,.812+.054*ke(wt*1.83),G+.098,.415,.134,.239);for(const rt of[-1,1]){x(wt+h(-.17,.17),q+.042,G+rt*.155,.373,h(.12,.26),h(.19,.32));for(let ut=0;ut<5;ut++){const Mt=h(tt,Rt),_t=rt*h(.063,.223),kt=[Mt,.41,G+_t],W=[Mt+h(-.28,.28),h(.83,1.31),G+_t+.063];l(kt,W,.012,.003,c(p),2,4),ut%2&&l([Mt,.687,G+_t+.024],[W[0]+h(-.25,.24),W[1]-.075,W[2]],.008,.002,c(p),2,4)}}}};C(-8.27,-3.46,0),C(-1.47,8.04,0);const M=-2.465;g.push({x:M,z:0,w:1.02,d:.097,h:1.42}),g.push({x:M,z:0,w:.376,d:.113,h:1.876,bird:!0});for(const P of[-1,1]){const O=M+P*.959;s(O,.594,0,.136,1.51,.145,6571847),x(O,1.353,0,.12,.086,.125),s(O-P*.103,.632,.022,.071,1.167,.085,8805963);for(const G of[.187,.953])s(O,G,.116,.235,.053,.032,3555928)}for(let P=0;P<5;P++){const O=.183+.246*P;s(M,O,.013,1.807,.075,.11,c(m));for(let G=0;G<9;G++){const J=M+(G-4)*.184;x(J,O+.061,.013,.174,P===4?.057:.034,.101)}for(const G of[-1,1]){const J=M+G*.851;r(J,O,.077,.014,.014,.009,3028040,2)}}l([M-.845,.158,-.093],[M+.845,1.102,-.093],.043,.046,9660232,2,6);for(let P=0;P<12;P++){const O=G=>[M-.936+.038*gn(G*.524),.956+.079*ke(G*.524),.15];l(O(P),O(P+1),.008,.008,2438995)}f("La Pie · willow hurdles, split gate and iron latch");const w=yC(t,M,1.278,0),Q=[];function S(P,O,G,J){const V=li(P,O),tt=G*h(.023,.041)*(J<3?.58:1),q=c(m);Vn(P)<17&&Vn(O)<18&&g.push({x:P,z:O,r:tt+.11,h:G*.8});function ft(lt,Dt,Rt,wt,rt,ut){const Mt=[lt[0]+Rt*gn(Dt)*ke(wt),lt[1]+Rt*gn(wt),lt[2]+Rt*ke(Dt)*ke(wt)],_t=ut<2?c(p):q;if(J>2&&rt>.042&&ut>1){const qt=Mt.map((Et,Nt)=>Et-lt[Nt]);Q.push({base:lt,vec:qt,length2:Rt*Rt,r:rt})}const kt=ut===0?.22:.62,W=gn(Dt*6.3+Mt[0]*2.31)*Rt*.068,Ft=[(lt[0]+Mt[0])*.5+W,(lt[1]+Mt[1])*.5-W,(lt[2]+Mt[2])*.5+W*.7];if(ut>0&&J>2?(l(lt,Ft,rt,rt*.837,_t,2,ut>2?7:4),l(Ft,Mt,rt*.835,rt*kt,_t,2,ut>2?7:4)):l(lt,Mt,rt,rt*kt,_t,2,ut>2?7:4),ut>1||ut===1&&d()>.23){const qt=rt*.63,Et=[lt[0]-.38*rt,lt[1]+qt,lt[2]-.57*rt],Nt=[Mt[0]-.26*rt,Mt[1]+.73*qt,Mt[2]-.43*rt];if(ut>0&&J>2){const L=[Ft[0]-rt*.236,Ft[1]+rt*.72,Ft[2]-rt*.45];l(Et,L,rt*.62+.011,rt*.77+.018,A,1,5),l(L,Nt,rt*.77+.018,rt*.47+.005,A,1,5)}else l(Et,Nt,rt*.54+.011,rt*.34+.005,A,1,4);J>=4&&ut>2&&x(Mt[0],Mt[1]+.043,Mt[2],rt*1.16,rt*.91,rt*1.09)}if(ut<1){for(let qt=0;qt<(J>2?3:2);qt++){const Et=Dt+ke(4.25*Mt[0]+1.24*Mt[2]+qt*2.4)*1.81,Nt=Rt*(.36+.24*gn(Et)),L=[Mt[0]+Nt*gn(Et),Mt[1]+Rt*(.42+qt*.15),Mt[2]+Nt*ke(Et)];if(l(Mt,L,rt*.38,.002,_t,2,3),J>2&&qt===1){const T=[L[0]+.12*gn(Et-1.35),L[1]+.14,L[2]+.12*ke(Et-1.35)];l(L,T,.005,.001,6769750,2,3)}}return}const yt=wt*.78;ft(Mt,Dt+h(-.39,.39),Rt*h(.58,.81),As(yt+h(-.23,.45),.11,1.91),rt*.69,ut-1),ft(Mt,Dt+h(.88,2.08),Rt*h(.59,.85),As(yt+h(.28,.99),.23,1.82),rt*.54,ut-1),(ut>1||d()<.56)&&ft(Mt,Dt-h(.79,2.64),Rt*h(.42,.76),As(yt+h(-.028,.74),.19,1.73),rt*.53,ut-1)}const mt=[P+h(-.17,.17),V+G*.33,O+h(-.15,.15)];l([P,V-.26,O],mt,tt,tt*.68,q,2,9),l([P-tt*.79,V,O-tt*.45],[mt[0]-tt*.49,mt[1],mt[2]-tt*.32],tt*.33,tt*.24,A,1,5);for(let lt=0;lt<4;lt++){const Dt=lt*1.57+h(-.42,.42),Rt=tt*h(1.28,2.03);J>=3&&x(P+gn(Dt)*Rt,V+.033,O+ke(Dt)*Rt,Rt*1.43,Rt*.64,Rt*1.11),ft(mt,Dt,G*h(.245,.355),lt===0?.043:h(.36,1.24),tt*h(.41,.67),J)}}for(const[P,O,G,J]of[[.69,-1.24,5,4],[2.49,-1.48,5.35,4],[4.67,-1.23,6.65,4],[7.02,-1.12,6.53,4],[-5.73,-1.42,4.16,3],[-7.49,-1.83,5.1,3],[-12.65,3.86,5.51,3],[12.62,3.39,5.06,3],[7.29,9.72,6.2,4],[-5.73,12.26,5.28,3],[-11.27,-9.3,5.96,3],[10.21,-11.67,6.13,3],[-3.3,-12.45,5.2,3],[2.11,-13.19,3.89,3],[-2.2,14.13,4.15,3]])S(P,O,G,J);f("Verger · pollards, orchard and snowy boughs");for(let P=0;P<86;P++){const O=P*of/86,G=h(19.1,34.5);S(gn(O)*G,ke(O)*G,h(3.9,9.74),P%3===0?2:1)}f("Bocage · frost on the far hills","distance");const D=[];function R(P,O,G,J,V,tt){const q=li(P,O)+V,ft=P-G/2,mt=P+G/2,lt=q+J*.402,Dt=c([11966337,13343105,11769981,13874586]),Rt=c([5001580,5589082,7427686]),wt=tt||Vn(P)-G/2<16.4&&Vn(O)-J/2<16.9;wt&&g.push({x:P,z:O,w:G/2+.253,d:J/2+.273,h:lt+.49}),s(P,q-V*.5-.22,O,G,V+.44,J,Dt),s(P,q-V+.035,O,G+.14,.42,J+.08,8876914);for(const ut of[-1,1]){const Mt=P+ut*G/2,_t=O+ut*(J*.5+.26),kt=[Mt,q,O-J*.5];o(kt,[Mt,q,O+J*.5],[Mt,lt,O],kt,[ut,0,0],Dt);const W=(Nt,L)=>[Nt,q-.08+L,_t],Ft=(Nt,L)=>[Nt,lt+L,O],yt=(Nt,L,T)=>{const nt=ft-.23,H=mt+.23;o(W(nt,Nt),W(H,Nt),Ft(H,Nt),Ft(nt,Nt),[0,.77,.63*ut],L,T)};yt(-.11,Rt,2),yt(.176,A,1),s(P,q-.143,_t,G+.49,.12,.114,Rt),s(P,q+.021,_t,G+.49,.226,.119,u,1);for(const Nt of[ft-.23,mt+.23])o(W(Nt,-.11),Ft(Nt,-.11),Ft(Nt,.176),W(Nt,.176),[Nt<P?-1:1,0,0],A,1);if(tt){for(let Nt=0;Nt<=G*4;Nt++){const L=ft-.049+Nt*.25;x(L,q+.12,_t,.238,h(.094,.151),.176),d()>.49&&l([L,q+.021,_t],[L+.004,q-h(.16,.39),_t],.023,.002,13162987,1,6)}for(let Nt=0;Nt<14;Nt++){const L=h(.17,.94);r(h(ft,mt),q+.138+L*(lt-q+.09),O+(_t-O)*(1-L),h(.33,.89),.126,.205,u,1,0,8)}}const qt=G>7.4?4:2,Et=O+ut*J*.5;for(let Nt=-qt;Nt<=qt;Nt+=2){const L=P+Nt*G/(2*(qt+1)),T=Nt===0,nt=T?1.97:1.09,H=T?q-V+1.034:q-.385-nt*.5;if(s(L,H,Et,.86,nt+.156,.12,7296339),s(L,H,Et+ut*.062,.705,nt,.058,4870239,T?2:4),!(!tt&&!T&&Vn(O)>25))if(T){for(let X=-2;X<=2;X++)s(L+.137*X,H,Et+ut*.101,.127,nt,.046,c(m));for(const X of[-1,1])s(L,H+.632*X,Et+ut*.138,.726,.096,.047,4934496);if(s(L,H-1.08,Et+ut*.239,1.28,.14,.566,9866642),x(L,H-1.003,Et+ut*.377,.628,.083,.249),r(L+.213,H,Et+ut*.154,.051,.042,.049,12289099,2),tt){for(let X of[-1,1])l([L+X*.497,H+.674,Et+ut*.02],[L+X*.497,H+1.077,Et+ut*.52],.035,.038,5718339);s(L,H+1.114,Et+ut*.295,1.31,.101,.628,6047571);for(let X=-3;X<=3;X++)x(L+X*.177,H+1.185,Et+ut*.306,.288,.088,.389);s(L+.579,H+.477,Et+ut*.207,.151,.216,.157,16102754,4);for(let X of[-1,1])s(L+.579,H+.477+X*.132,Et+ut*.207,.199,.052,.205,4340037)}}else{s(L,H,Et+ut*.119,.048,nt,.078,7956572);for(const X of[-1,1]){s(L,H+.191*X,Et+ut*.109,.72,.044,.081,9008743),s(L+.586*X,H,Et+ut*.054,.301,nt+.06,.094,4808297);for(let Z=-3;Z<=3;Z++)s(L+.586*X,H+Z*.144,Et+ut*.107,.264,.092,.043,c([5599344,6780802,6186355]))}s(L,H-nt*.5-.087,Et+ut*.087,1.06,.136,.281,7760240),x(L,H-nt*.5-.014,Et+ut*.162,.535,.063,.129)}}if(tt)for(let Nt=0;Nt<12;Nt++){x(h(ft,mt),q-V+.053,Et+ut*.123,.67,h(.15,.29),.39);const L=Mt+.018*ut,T=O+(Nt%2?.392:-.392)*J;s(L,q-Nt*.195-.086,T,.083,.159,J*.188,10716274)}}const rt=P+.312*G;s(rt,lt+.27,O,.439,1.163,.507,9264726),s(rt,lt+.835,O,.589,.149,.623,6834005),x(rt,lt+.938,O,.377,.119,.354),tt&&D.push([rt,lt+.984,O]),wt&&g.push({x:rt,z:O,r:.36,h:lt+1.14}),l([ft-.23,lt+.11,O],[mt+.23,lt+.11,O],.173,.173,A,1,8)}R(5.67,-8.2,7.94,4.27,2.49,!0),R(-13.23,-6.38,4.32,4.33,2.31,!0),R(-9.29,9.51,5.12,3.96,2.54,!0),R(6.66,13.8,6.76,3.36,2.71,!0);for(const[P,O]of[[11.7,-17.55],[1.7,-24.4],[-22,-18.9],[19,-4],[20,7],[-19,.74],[.61,22],[-13.32,19]])R(P,O,h(4.6,7.7),h(3.63,5.16),h(2.44,3.58),!1);f("Maisons · plaster, slate, shutters and icicles");for(const[P,O]of[[10.76,-8.55],[-5.63,10.2],[-13.57,-3.43]]){const G=li(P,O);g.push({x:P,z:O,w:.75,d:1.01,h:1.32});for(let J=0;J<5;J++)for(let V=0;V<8-J;V++){const tt=O+(V-(7-J)*.5)*.257,q=G+.096+J*.218,ft=h(.561,.677);l([P-ft,q,tt],[P+ft,q,tt],.131,.132,c(m),2,9);for(const mt of[-1,1]){const lt=P+mt*ft;r(lt,q,tt,.013,.118,.121,14789220,2,0,10,7),r(lt+mt*.009,q,tt,.008,.069,.073,10315076,2)}J===4&&x(P,q+.126,tt,.741,.171,.227)}}const F=2.53,I=10.79,y=li(F,I);g.push({x:F,z:I,r:1.04,h:2.36});for(let P=0;P<4;P++)for(let O=0;O<14;O++){const G=of*O/14+P*.224,J=F+.688*gn(G),V=I+.688*ke(G),tt=(Dt,Rt,wt)=>[F+Rt*gn(Dt),y+P*.226-.036+wt,I+Rt*ke(Dt)],q=G-.223,ft=G+.223,mt=c([8744552,7758967,7958918]),lt=h(.216,.231);o(tt(q,.89,0),tt(ft,.89,0),tt(ft,.89,lt),tt(q,.89,lt),[gn(G),0,ke(G)],mt),o(tt(q,.53,0),tt(ft,.53,0),tt(ft,.53,lt),tt(q,.53,lt),[-gn(G),0,-ke(G)],5786976),o(tt(q,.53,lt),tt(ft,.53,lt),tt(ft,.89,lt),tt(q,.89,lt),[0,1,0],mt),P===3&&x(J,y+.92,V,.294,.107,.254)}for(let P of[-1,1])s(F+P*.758,y+1.09,I,.144,2.37,.145,7032646);l([F-.929,y+1.91,I],[F+.941,y+1.91,I],.108,.103,6637892,2,10),x(F,y+2.01,I,1.117,.087,.129),l([F,y+1.919,I],[F,y+.166,I],.019,.019,10384473);for(let P=-3;P<=3;P++){const O=F+P*.033;l([O-.019,y+1.91,I],[O+.019,y+1.91,I],.137,.137,12489308,2,12)}const b=-3.88,_=11.07,N=li(b,_);g.push({x:b,z:_,w:.843,d:.366,h:.51});for(let P of[-1,1]){const O=_+P*.307,G=J=>[b+.639+.354*ke(J),N+.271-.255*gn(J),O];for(let J=0;J<8;J++)l(G(J*.268),G((J+1)*.268),.028,.028,8406856);l([b-.835,N+.016,O],G(0),.027,.027,8406856);for(let J of[-1,1])s(b+.48*J,N+.18,O,.056,.276,.073,8932677)}for(let P=-2;P<=2;P++)s(b,N+.334,_+P*.146,1.37,.056,.123,c([10245703,10307644,11167042]));f("Cour · well and split beech");for(let P=0;P<371;P++){const O=h(0,of),G=h(8.6,23),J=G*gn(O),V=G*ke(O),tt=li(J,V);if(Vn(J)<4.63&&V<7.95)continue;const q=h(.068,.295);if(x(J,tt-.076,V,h(.28,.71),q,h(.25,.47)),P%3===0)for(let ft=0;ft<5;ft++){const mt=[J+h(-.31,.31),tt+h(.19,.64),V+h(-.27,.27)];l([J,tt-.046,V],mt,.012,.004,c(p),2,4),d()>.57&&r(...mt,.028,.037,.026,10373446,2,0,5,3)}}f("Églantines · hips peeking through the drifts","detail");function k(P){const O=new ne,G=[];if(P)D.forEach(V=>{for(let tt=0;tt<62;tt++)G.push(...V)});else for(let V=0;V<2610;V++)G.push(h(-19,19),h(0,11),h(-18,18));O.setAttribute("position",new Pt(G,3));const J=new qc(O,new he({uniforms:t.uniforms,transparent:!0,depthWrite:!1,defines:P?{SMOKE:1}:{},vertexShader:`
        uniform float time;
        varying float opacity;
        void main(){
          float f=fract(float(gl_VertexID)*.618034);
          vec3 q=position;
          #ifdef SMOKE
            float k=fract(.18*time+f);
            q.y+=k*2.7;
            q.x+=k*(.94+sin(k*4.+time*.64)*.41);
            q.z+=sin(f*82.+time)*.25*k;
            opacity=.13*(1.-k)*(1.-k);
            float size=134.+225.*k;
          #else
            q.y=mod(position.y-time*(.26+.49*f),11.);
            q.x+=1.43*sin(time*.37+q.z)+sin(position.x+time)*.18;
            q.z+=.74*cos(time*.63+position.x);
            opacity=.77*smoothstep(.04,.77,q.y);
            float size=7.+26.*f;
          #endif
          vec4 v=viewMatrix*vec4(q,1.);
          opacity*=smoothstep(.4,1.1,-v.z);
          gl_Position=projectionMatrix*v;
          gl_PointSize=clamp(size/max(.15,-v.z),.8,72.);
        }`,fragmentShader:`
        uniform vec3 air;
        varying float opacity;
        void main(){
          float a=1.-smoothstep(.04,.5,length(gl_PointCoord-.5));
          gl_FragColor=vec4(mix(air,vec3(1.),.59),opacity*a);
          #include <colorspace_fragment>
        }`}));J.frustumCulled=!1,J.name=P?"Cheminées · wisps":"Neige · drifting flakes",i.add(J)}k(!1),k(!0);function Y(P,O,G,J,V){P=As(P,-15.71,15.71),G=As(G,-15.32,16.34);for(let tt=0;tt<2;tt++)for(const q of g){if(!V&&O>q.h+.21)continue;const ft=P-q.x,mt=G-q.z,lt=V?.275:.157;if(q.r){const Dt=EA(ft,mt);if(!V&&Dt<q.r+lt&&J&&J.y>=q.h+.21&&J.y>=O){O=q.h+.211;continue}Dt<q.r+lt&&(P=q.x+(q.r+lt)*(Dt>.001?ft/Dt:1),G=q.z+(q.r+lt)*(Dt>.001?mt/Dt:0))}else{const Dt=q.w+lt,Rt=q.d+lt;if(Vn(ft)>=Dt||Vn(mt)>=Rt)continue;if(!V&&J&&J.y>=q.h+.21&&J.y>=O){O=q.h+.211;continue}Dt-Vn(ft)<Rt-Vn(mt)?P=q.x+(ft>0?Dt:-Dt):G=q.z+(mt>0?Rt:-Rt)}}if(!V)for(const tt of Q){const[q,ft,mt]=tt.base,[lt,Dt,Rt]=tt.vec,wt=As(((P-q)*lt+(O-ft)*Dt+(G-mt)*Rt)/tt.length2,0,1),rt=P-q-lt*wt,ut=O-ft-Dt*wt,Mt=G-mt-Rt*wt,_t=rt*rt+ut*ut+Mt*Mt,kt=tt.r+.144;if(_t<kt*kt){const W=kt/kc(.001,Math.sqrt(_t))-1;P+=rt*W,O+=ut*W,G+=Mt*W}}return{x:P,z:G,y:V?li(P,G)+1.57:As(O,li(P,G)+.49,9.2)}}const j={...Y(0,0,7.35,null,!0),yaw:0,pitch:-.041};return{scene:i,spawn:j,index:6,fov:48,constrain(P,O){return Y(P,0,O,null,!0)},flight(P,O,G,J){return Y(P,O,G,J,!1)},update(P,O){t.update(P,O),w(P)}}}const rf={sky:["7f9bcd","448fd1","8574b6","39316e"],cloud:["fff0d5","ffffed","ffbf99","d68195"],mist:["f4c6ac","dcecf2","ffd492","cf82ac"],sunColor:["ff9c57","fff7bd","ffdc71","ff7278"],midsea:["61a4b2","28b7bc","4b9fae","636093"],deep:["495ba3","285f9a","354987","2a3670"],shadow:["6b6dae","4760a1","6555a2","4c4085"],chalk:["ffd8bb","fbe6bc","ffab66","d97488"],shore:["c2abb7","c6ae93","ca8775","986681"],grass:["939855","93ac47","ac8529","545271"]},s0=`
uniform float sec,day;
uniform vec3 sunDir,sky,cloud,mist,sunColor,midsea,deep,shadow,chalk,shore,grass;
varying vec3 P;
float h(vec2 q){
 vec3 a=fract(q.xyx*.1031);a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float N(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);
}
float foot(float x){return 7.28-.016*min(576.,x*x)+.83*sin(x*.39)+.44*sin(x*.188);}
vec3 air(vec3 c,float d){
 float opacity=1.-exp(-.000056*d*d*(1.84-.88*smoothstep(0.,1.,day)));
 return mix(c,mix(mist,sky,.21),min(.88,opacity));
}
void pigment(vec3 c){c=clamp(c,.02,1.);gl_FragColor=vec4(c*c,1.);}
`,TC=`
void main(){
 vec3 ray=normalize(P-cameraPosition);
 vec2 q=vec2(ray.x+.72*ray.z+sec*.004,ray.y+.14*ray.z);
 float cloudiness=N(q*vec2(4.,7.)+.41*N(q*vec2(3.,13.)));
 float billows=cloudiness+.46*N(q*vec2(8.,24.))+.26*N(q*vec2(17.,55.))+.17*N(q*vec2(49.,110.));
 float lightBand=exp(-abs(ray.y-.164)*8.);
 vec3 c=mix(mist,sky,smoothstep(-.075,.53,ray.y+.145*cloudiness));
 c=mix(c,mix(cloud,mist,.31),smoothstep(.83,1.29,billows)*.84);
 c+=.056*(billows-.7)+.052*lightBand;
 float d=length(sunDir-ray);
 c+=sunColor*(.26*exp(-d*3.7)+.24*exp(-d*14.));
 c=mix(c,vec3(1.,.959,.797),1.-smoothstep(.022,.027,d));
 pigment(c);
}`,UC=`
void main(){
 vec3 n=normalize(cross(dFdx(P),dFdy(P)));
 vec2 v=vec2(P.x+.784*P.z,P.y);
 float chip=N(v*vec2(6.,4.)+P.x*.98);
 float strata=N(v*vec2(.12,2.35)+.36*chip+.34*sin(P.z*.78));
 float rain=N(v*vec2(2.7,.21)+.34*chip)+.6*N(v*vec2(7.3,.86));
 float flint=N(v*vec2(.27,13.5)+rain);
 float sun=dot(n,normalize(vec3(sunDir.x*1.36,.41+.7*sunDir.y,.64)));
 float blocks=N(v*vec2(.53,.24)+.53*chip);
 float light=smoothstep(-.42,.93,sun*.73+.33*(rain-.8)+.35*(strata-.5)+.53*(blocks-.5));
 light*=.32+.68*smoothstep(-.3,3.6,P.y);
 vec3 c=mix(shadow,chalk,light);
 c+=.13*(strata-.5)+.092*(flint-.5)+.089*(chip-.5);
 c+=vec3(.035,-.025,.026)*sin(P.y*3.+2.*chip);
 c=mix(c,grass*(.61+.57*light)+.12*(rain-.6),smoothstep(.37,.69,n.y)*smoothstep(6.,10.,P.y));
 c+=vec3(.115,.055,.01)*smoothstep(.38,.74,blocks)*smoothstep(2.,12.,P.y);
 c=mix(c,deep*(.54+.36*rain),.72*(1.-smoothstep(.22,1.5,P.y+.35*chip)));
 pigment(air(c,distance(cameraPosition,P)));
}`,LC=`
void main(){
 vec2 q=P.xz;
 float v=N(q*1.4)+.48*N(q*6.)+.23*N(q*27.);
 float sand=N(q*102.)-.48;
 float slope=foot(q.x);
 float wet=1.-smoothstep(.4,3.1,q.y-slope+.26*sin(sec+q.x)+.47*v);
 float grassland=smoothstep(18.,24.1,q.y+.14*abs(q.x)+v);
 vec3 c=mix(shore,grass,grassland)*(.78+.27*v+.15*sand);
 c=mix(c,mix(shadow,mist,.26+.31*v),wet*.66);
 c=mix(c,shadow,.45*smoothstep(14.,27.,q.x+2.*v));
 c*=1.-.17*(1.-smoothstep(1.1,2.8,length((q-vec2(-6.4,16.))*vec2(.73,1.38))));
 c*=1.-.17*(1.-smoothstep(1.1,2.8,length((q-vec2(9.17,13.68))*vec2(.73,1.38))));
 c+=wet*.134*max(0.,sin(P.x*.22+P.z*.6));
 pigment(air(c,distance(cameraPosition,P)));
}`,PC=`
uniform sampler2D tDiffuse;
varying vec4 uvMirror;
void main(){
 vec2 p=P.xz;
 float t=sec;
 vec3 ray=normalize(P-cameraPosition);
 float depth=clamp(.13-ray.y,0.,1.);
 float tide=foot(p.x)-p.y+smoothstep(24.,32.,-p.x)*99.;
 float swell=N(p*vec2(.31,.86)-vec2(.15,.31)*t);
 float edge=N(p*vec2(.86,3.42)-vec2(.11,.53)*t+1.45*swell);
 float grain=N(p*vec2(4.,18.)-.81*t+.86*edge);
 float sea=swell+.65*edge+.34*grain;
 vec3 c=mix(mix(mist,midsea,.62),midsea,smoothstep(.025,.172,-ray.y));
 float pocket=.54*smoothstep(.64,1.16,sea)+.34*smoothstep(.15,.6,-ray.y);
 c=mix(c,deep,pocket);
 vec2 st=uvMirror.xy/uvMirror.w;
 st+=vec2((swell-.5)*.022,(sea-1.)*.082+grain*.012);
 vec3 m=sqrt(texture2D(tDiffuse,clamp(st,.001,.999)).rgb);
 float dark=1.-smoothstep(.31,.85,m.g);
 c=mix(c,m,clamp(.14+.58*dark,.13,.75)*smoothstep(.027,.087,-ray.y));
 c+=.24*(edge-.5)+.084*(grain-.5)+.10*(swell-.5);
 float x=length(normalize(ray.xz)-normalize(sunDir.xz));
 float fire=exp(-x*6.9-abs(ray.y+sunDir.y)*1.5);
 c=mix(c,sunColor,fire*(.22+.93*smoothstep(.98,1.55,sea)));
 float dash=smoothstep(1.38,1.59,sea);
 float wave=sin(tide*1.96+t*1.32+swell*1.16+p.x*.19);
 float shoreBreak=(1.-smoothstep(1.,9.,tide))*smoothstep(.63,1.52,wave+.62*edge+.47*grain);
 float tideLine=(1.-smoothstep(.01,1.31,tide+1.3*(edge-.4)));
 float arch=length((p-vec2(-8.,-23.7))*vec2(1.,.82))-2.42;
 float needle=length((p-vec2(-15.35,-26.8))*vec2(.83,1.))-2.43;
 float spray=(1.-smoothstep(.21,2.31,min(arch,needle)+swell-.72))*smoothstep(.7,1.51,sea);
 float white=clamp(shoreBreak+dash*.67+.96*tideLine+spray,0.,1.);
 c=mix(c,mix(mist,vec3(.98,1.,.993),.71),white*.91);
 c=mix(mix(mist,deep,.33),c,smoothstep(.003,.054,-ray.y));
 pigment(c);
}`,NC=`varying vec3 P;
 void main(){
  P=(modelMatrix*vec4(position,1.)).xyz;
  gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
 }`;function OC(i){const t={sunDir:{value:new K},sec:{value:0},day:{value:0}};for(const[f,a]of Object.entries(rf))t[f]={value:new Yt},typeof a[0]=="string"&&(rf[f]=a.map(d=>new Yt("#"+d).convertLinearToSRGB()));const e=(f,a=be)=>new he({uniforms:t,side:a,vertexShader:NC,fragmentShader:s0+f}),n=new Zt(new Ln(244,48,24),e(TC,Ke));n.material.depthWrite=!1,n.renderOrder=-9,i.add(n);const s=new _s(new oi(332,332,124,145),{textureWidth:912,textureHeight:544,clipBias:.002,multisample:0,shader:{uniforms:_s.ReflectorShader.uniforms,fragmentShader:s0+PC,vertexShader:`uniform float sec;uniform mat4 textureMatrix;varying vec3 P;varying vec4 uvMirror;
     void main(){
      vec3 q=position;
      q.z=.084*sin(.54*q.x+q.y*1.18+sec*1.45)+.054*sin(.52*q.y-.73*q.x+sec*1.02);
      P=(modelMatrix*vec4(q,1.)).xyz;
      uvMirror=textureMatrix*vec4(q,1.);
      gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);
     }`}});s.rotation.x=-Math.PI*.5,Object.assign(s.material.uniforms,t),i.add(s),i.fog=new Wc(15584443,.015);const o=new Wu(16574171,8878267,1.87),r=new Ju(16767656,2.01);i.add(r,o);function l(f,a){const d=Math.min(2,Math.floor(a)),h=a-d,c=u=>is.lerp(u[d],u[d+1],h);t.sec.value=f,t.day.value=a;for(const[u,A]of Object.entries(rf))t[u].value.copy(A[d]).lerp(A[d+1],h);t.sunDir.value.set(c([-.44,.31,-.693,-.812]),c([.118,.94,.102,.025]),-1).normalize(),r.position.set(t.sunDir.value.x,.45+t.sunDir.value.y,.46),r.color.copy(t.chalk.value).convertSRGBToLinear(),o.color.copy(t.mist.value).convertSRGBToLinear(),o.intensity=c([2.68,2.31,2.46,1.84]),i.fog.color.copy(t.mist.value).convertSRGBToLinear()}return{stone:e(UC),sand:e(LC),update:l}}const{sin:jt,cos:Ze,abs:$n,sqrt:kC,hypot:o0,PI:Fo,max:Ei,min:ch,pow:Ec}=Math,Gc=Fo*2,ol=i=>7.28-.016*ch(24,$n(i))**2+.83*jt(i*.39)+.44*jt(i*.188),wi=(i,t)=>(t-ol(i))*(.134+.018*jt(i*.37))+.046*jt(i*1.239+t*.48)+.064*Ze(t*.56)+.32*Ei(0,t-22)+.008*Ei(0,ch(23,$n(i))-12)**2-2.4*Ei(0,-i-25),xA=i=>-1.67+12.68*Ec(Ei(0,1-((i+.16)/6.56)**2),.565),wA=i=>14.1+4.94*Math.tanh((i-.62)*.139)+.72*jt(i*.42)+.37*jt(.93*i)+1.3*jt(i*.13)+3.21*Math.exp(-(((i+2.46)*.25)**2)),CA=i=>-24.6+.12*i+.86*jt(i*.31),vA=i=>1.94+4.27*Ee((i+6.32)/18,0,1),r0=[[-32,-27,.82],[-47,-72,1.42],[-36,-82,.71],[-15,-68,.68],[1.82,-52,.82]],lh=[[-8.04,-24,2.72,1.56],[-15.54,-26.86,3.28,2.21],[-11.2,4.1,1.92,1.26],[-9.9,5.4,1.07,.73],[8.42,2.84,2.04,1.04],[5.82,4.66,1.16,.69],[-6.72,6.92,.74,.56],[-7.9,7.6,.55,.47],[10.24,6.28,.84,1.15],[12.5,7.24,.78,.69]];function _o(i,t,e){const n=[],s=[];for(let r=0;r<=i;r++)for(let l=0;l<=t;l++)if(n.push(...e(l/t,r/i)),r*l){const f=n.length/3-1,a=f-t-1;s.push(a-1,f-1,a,a,f-1,f)}const o=new ne;return o.setAttribute("position",new Pt(n,3)),o.setIndex(s),o}function GC(i,t,e){const n=_o(112,290,(d,h)=>{const c=-10.65+d*39.1,u=h*Gc,A=wA(c),m=xA(c),p=kC(Ee((c+10.65)/3.76,0,1)),g=Ze(u),x=jt(u),v=(A+m)*.5+Math.sign(g)*Ec($n(g),.33)*(A-m)*.5,E=.031*jt(4.31*v+.17*c)+.022*jt(v*2.67+.47*c),B=.088*jt(c*7.1+.19*v)+.34*jt(c*1.91-.24*v)+.26*jt(2.8*c-.091*v+.75*Ze(.54*c)),C=vA(c)+B+E+.099*jt(v*1.33+c*4)+.072*Ze(c*12.8+h*55)*jt(c*3.5-v*.82),M=.12*jt(h*37+c*11)+.17*jt(c*4+u)+.12*Ze(v*4.46);return[c+.208*jt(v*.8+h*12)*p+.051*Ze(c*6+v*.78),-1.45+(v+1.45)*Ec(p,.46)+M*p,CA(c)+Math.sign(x)*Ec($n(x),.66)*C*p]}),s=_o(109,58,(d,h)=>{const c=d*Gc,u=(.118+2.9*(1-h)**.63)*(.83+.17*jt(c*3+h)+.09*jt(6*c+h*17)+.073*jt(c*11-h*3)+.065*Ze(c*17+h*58));return[-15.35+.83*h+.39*jt(h*7)+u*Ze(c),-1.42+16.21*h+.18*jt(c*7+h*12),-26.87+.85*u*jt(c)+.43*jt(h*2.78)]}),o=_o(66,280,(d,h)=>{const c=-34+76*d,u=23.7+1.28*Ze(c*.36)+.87*jt(c*.64)+.58*jt(c*1.61),A=19+2.63*jt(c*.242)+2.65*Ze(c*.371)+.45*jt(c*2.63);return[u+1.28*h-.96*jt(Fo*h)+.41*jt(c*4.5+h)+.126*jt(h*135+c*.28)+Ei(0,h-.91)*100,A*h-1.6+.17*jt(c*1.4+h*66),c+.191*Ze(h*23+d*14)]}),r=_o(45,230,(d,h)=>{const c=d*79-46,u=30+jt(c*.44)+1.47*jt(c*.16)+.55*Ze(c*2.35);return[c+.25*Ze(h*3.45+c),h*(11.9+3.65*Ze(c*.24)+jt(c*.94))+3,u+h+Ei(0,h-.78)*36+.079*jt(h*88+d*8)]}),l=Lc([n,s,o,r]),f=new Zt(l,t);f.name="Aval · voûte, aiguille et falaises",i.add(f);const a=[];for(const[d,h,c,u]of lh)for(let A=0;A<8;A++){const m=A===0?1:e()*.48+.22,p=A===0?0:(e()-.5)*2.2*c,g=A===0?0:(e()-.5)*c*1.86;a.push(new yc(1,1).scale(c*m,u*m,c*m*.76).rotateY(e()*Fo).translate(d+p,Ei(-.11,wi(d+p,h+g)-.07),h+g))}for(let d=0;d<100;d++){const h=18+e()*6,c=e()*44-16,u=e()**2*2.47+.44;a.push(new yc(u,1).scale(1,.56+e(),1.15).rotateY(e()*Fo).translate(h,Ei(0,wi(h,c))-.28*u,c))}i.add(new Zt(Lc(a),t))}function HC(i,t){const e=[],n=[],s=[];function o(a,d,h,c,u){e.push(a,d,h),n.push(c.r*u,c.g*u,c.b*u)}const r=[6576242,9465979,11633511,10656650,13808791,15323821,8095118].map(a=>new Yt(a)),l=[5401925,9149254,12495952,13877363,6914117].map(a=>new Yt(a));for(let a=0;a<4760;a++){const d=t()*41-23,h=ol(d)+t()*15,c=wi(d,h);if(c<-.05)continue;const u=.017+.117*t()**3,A=.37+t()*.47,m=r[Math.floor(t()*7)],p=t()*6.28,g=e.length/3;o(d,c+u*.405,h,m,1.32);for(let x=0;x<7;x++){const v=Ze(x*Gc/6)*u,E=jt(x*Gc/6)*u*A,B=Ze(p)*v-jt(p)*E,C=jt(p)*v+Ze(p)*E;if(o(d+.8*B,c+u*.228+.13*C,h+.8*C,m,.97+t()*.24),o(d+B,c-.033+.13*C,h+C,m,.36+t()*.21),x){const M=g+2*x+1;s.push(g,M-2,M,M-2,M-1,M,M,M-1,M+1)}}}for(let a=0;a<2110;a++){const d=-27+t()*45,h=19.9+5.78*t()+1.84*jt(.73*d),c=wi(d,h);if(!($n(d+1)<1.32))for(let u=0;u<7;u++){const A=.094+t()*.415,m=.38*(t()-.5),p=.32*(t()-.5),g=e.length/3,x=l[Math.floor(t()*5)];o(d+m-.019,c-.12,h+p,x,.59),o(d+m+.021,c-.12,h+p+.012,x,.82),o(d+m+A*(t()-.2),c+A,h+p+.08,x,1.45),s.push(g,g+1,g+2)}}const f=new ne;f.setAttribute("position",new Pt(e,3)),f.setAttribute("color",new Pt(n,3)),f.setIndex(s),f.computeVertexNormals(),i.add(new Zt(f,new Ro({vertexColors:!0,side:be})))}function YC(i,t){const e=[],n=(l,f,a,d,h,c,u,A=0)=>{const m=new ti(d,h,c).rotateZ(A).translate(l,f,a),p=new Yt(u),g=[];for(let x=0;x<m.attributes.position.count;x++)g.push(p.r,p.g,p.b);m.setAttribute("color",new Pt(g,3)),e.push(m)};for(const[l,f]of[-18.1,-15.35,-12.6,-9.85,-7.1,4.49,7.24,10,12.75].entries()){const a=26.73+.35*jt(l),d=wi(f,a-.96),h=[3828116,13656382,6196619,12021608][l%4];n(f,d+.84,a,2.26,2.82,1.87,16769709),n(f,d-.21,a-1.21,2.32,.24,.73,8409927),n(f,d+1.06,a-.95,1.11,2.16,.19,h),n(f,d+1.12,a-1.06,.78,1.7,.09,15913879);for(let c=-3;c<=3;c++)n(f+c*.109,d+1.12,a-1.12,.065,1.69,.04,h);for(const c of[-1,1]){for(let u=0;u<3;u++)n(f+c*(.689+u*.192),d+1.04,a-.943,.091,2.4,.09,h);n(f+c*.62,d+2.54,a,1.48,.124,2.27,5522789,-c*.45),n(f+c*.62,d+2.54,a-1.148,1.49,.132,.033,16769709,-c*.45)}for(let c=0;c<6;c++)n(f,d+2.27+c*.098,a,2.32-c*.39,.103,1.91,c%2?h:16769709)}const r=[16768080,16767632,16756122,16773882,15048382];for(let l=0;l<172;l++){const f=t()*36-21,a=20.83+2.79*t()+1.73*jt(f*.68);if($n(f+1)<1.7)continue;const d=.17+t()*.279,h=r[l%5];for(let c=0;c<8;c++){const u=t()*6.28,A=t()*.41,m=f+d*Ze(u),p=a+d*jt(u),g=wi(m,p)+A;n(m,g-A*.5,p,.013,A,.014,6852677),c%2===0&&n(m,g,p,.069,.043,.052,h,t())}}i.add(new Zt(Lc(e),new Ro({vertexColors:!0})))}function VC(i){const t=iA(),e=[];for(const[o,r,l]of r0){const f=new Ui;f.add(t.clone());const a=new Zt(new ei(.025,.056,4.55,8),new Ro({color:6307646}));a.position.y=2.47,f.add(a);for(const d of[-1,1]){const h=_o(8,7,(c,u)=>[d*(.072+c*(1-u)*1.64),.75+u*(d===1?3.14:3.9),.38*jt(c*Fo)*(1-u)]);h.computeVertexNormals(),f.add(new Zt(h,new Ro({color:d===1?16766617:16774087,side:be})))}f.scale.setScalar(l),f.position.set(o,0,r),i.add(f),e.push(f)}for(const[o,r,l]of[[-6.4,16,.34],[9.17,13.68,-.35]]){const f=t.clone();f.position.set(o,wi(o,r)+.04,r),f.rotation.set(-.23,l,.035),i.add(f)}const n=[],s=new Ro({color:16774363});for(let o=0;o<12;o++){const r=new Ui;r.add(new Zt(new Ln(.09,9,6).scale(2,.77,.76),s));for(const l of[-1,1]){const f=_o(6,3,(d,h)=>[(d-.5)*(.26-.19*h)-.13*h*h,.119*jt(Fo*h)+.021*jt(d*Fo),l*(.013+.56*h)]);f.computeVertexNormals();const a=new Zt(f,new Ro({side:be,color:16772822}));r.add(a)}i.add(r),n.push(r)}return o=>{e.forEach((r,l)=>{r.rotation.x=.083*jt(o+l),r.rotation.z=.054*jt(o*1.74+l),r.position.y=.117*Ze(o+l),r.position.x=r0[l][0]+2.7*jt(.103*o+l)}),n.forEach((r,l)=>{const f=o*(.145+.005*l)+l*1.65;r.position.set(-4+(11+l)*jt(f),4.3+.69*l+1.53*Ze(f*2),-9.6+(6+l*.52)*Ze(f)),r.rotation.y=f,r.children[1].rotation.x=-(r.children[2].rotation.x=.38*jt(5*o+3*l))})}}const MA=i=>i*1.46+.21;function a0(i,t){i=Ee(i,-22.25,14.37);let e=ol(i)+1.2;for(const[n,s,o]of lh){const r=MA(o)+.06;e=Ei(e,s+r-(i-n)**2/(2*r))}t=Ee(t,e,24.42);for(const[n,s]of[[-6.4,16],[9.17,13.68]]){const o=2.42-$n(i-n),r=1.48-$n(t-s);ch(o,r)>0&&(o<r?i=n+Math.sign(i-n||1)*2.42:t=s+Math.sign(t-s||1)*1.48)}return{x:i,z:t,y:wi(i,t)+1.58}}function zC(i,t,e,n){const s=(o,r,l)=>{if(o>=14.58||l>=24.77||o<=-27.58||l<=-41.68||$n(l-CA(o))<vA(o)+1.22&&o>-11&&r<wA(o)+.93&&r>xA(o)-.86||o0(o+15.04,l+26.8)<Ei(1.19,3.42-.139*r)&&r<15.52)return!1;for(const[f,a,d,h]of lh)if(r<h+Ei(0,wi(o,l))+.43&&o0(o-f,l-a)<MA(d))return!1;return!(r<wi(o,l)+1.01&&($n(o+6.4)<2.41&&$n(l-16)<1.49||$n(o-9.17)<2.41&&$n(l-13.68)<1.49))};return s(i,n.y,n.z)||(i=n.x),s(i,n.y,e)||(e=n.z),t=Ee(t,Ei(.35,wi(i,e)+.53),30),s(i,t,e)||(t=n.y),{x:i,y:t,z:e}}function KC(){const i=new si,t=Yo(917),e=OC(i);GC(i,e.stone,t);const n=_o(128,196,(r,l)=>{const f=-40+75*r,a=ol(f)-4+45*l;return[f,wi(f,a),a]});i.add(new Zt(n,e.sand)),HC(i,t),YC(i,t);const s=VC(i);function o(r,l){e.update(r,l),s(r)}return o(0,1.77),{scene:i,index:7,spawn:{...a0(0,15.64),yaw:.025,pitch:.107},fov:54,update:o,constrain:a0,flight:zC}}const WC=[[37,44,53,60,63,68,72,77],[42,49,56,61,65,68,73,80],[39,46,55,61,65,70,73,77],[44,51,58,61,66,70,75,78],[34,41,53,60,65,68,72,77],[32,39,51,58,63,68,70,75],[30,37,49,56,60,65,68,73],[37,44,53,58,63,68,72,75]],JC=[[[0,0],[.42,1],[.98,2],[1.01,3],[1.6,5],[2.37,6],[2.9,5],[3.54,4]],[[0,0],[.39,1],[.8,3],[1.2,5],[1.85,7],[2.26,6],[2.65,5],[3.31,3],[3.33,4]],[[0,0],[.07,2],[.85,1],[1.46,3],[1.5,4],[2.2,6],[3.15,5]],[[0,0],[.51,1],[.96,2],[1.33,3],[1.37,5],[2.42,4],[3.51,3]]],qe=(i,t)=>i+Math.random()*(t-i);class XC{started=!1;active=!1;constructor(t){this.levels=Array(t).fill(0)}start(){if(this.started)return;this.started=!0;const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.c=new t({latencyHint:"interactive"});this.active=!0,this.out=e.createGain(),this.out.gain.value=0,this.meter=e.createAnalyser(),this.meter.fftSize=1024,this.out.connect(this.meter).connect(e.destination);const n=(a,d=this.out)=>{const h=e.createGain();return h.gain.value=a,h.connect(d),h};this.piano=n(.57);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.85),e.sampleRate);for(let a=0;a<2;a++){const d=s.getChannelData(a);for(let h=720;h<d.length;h++)d[h]=qe(-1,1)*(1-h/d.length)**3.6}const o=e.createConvolver();o.buffer=s,o.connect(n(.47)),this.piano.connect(o),this.buses=this.levels.map(()=>n(0)),this.buses.forEach(a=>a.connect(o));const r=e.createBuffer(2,e.sampleRate*6,e.sampleRate);for(let a=0;a<2;a++){const d=r.getChannelData(a);for(let h=0;h<d.length;h++)d[h]=qe(-1,1)}function l(a,d,h,c,u){const A=e.createBufferSource();A.buffer=r,A.loop=!0;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.value=d,m.Q.value=h;const p=n(c,this.buses[a]),g=e.createOscillator();g.frequency.value=1/u,g.connect(n(c*.48,p.gain)),g.start(),A.connect(m).connect(p),A.start(0,qe(0,5))}const f=l.bind(this);f(0,760,1.6,.112,3.7),f(0,2240,1.1,.035,5.2),f(1,210,.72,.22,5.6),f(1,1270,1.2,.078,3.5),f(2,242,2.45,.151,9),f(2,683,1.2,.038,3),f(3,421,1.6,.167,6.8),f(3,2340,1.86,.044,2.86),f(4,515,1.07,.132,5.6),f(4,3180,1.19,.033,2.72),f(5,94,1.42,.24,7.9),f(5,2140,1.31,.041,3.05),f(6,283,2.2,.069,7.4),f(6,1443,2,.018,4.9),f(7,260,.86,.225,6.9),f(7,1620,.74,.149,6.6),f(7,3860,.9,.044,3.35),this.phrase=0,this.next=e.currentTime+.08,this.fx=this.levels.map(()=>0),this.lastMix=-1,this.timer=setInterval(()=>this.schedule(),130),this.schedule(),this.out.gain.setTargetAtTime(.83,e.currentTime,.34),e.resume().catch(()=>{this.active=!1})}tone(t,e,n,s,o,r=.009,l=e,f=0){const a=this.c,d=a.createOscillator(),h=a.createGain(),c=a.createStereoPanner();d.frequency.value=e,c.pan.value=f,l!==e&&d.frequency.exponentialRampToValueAtTime(l,n+s),h.gain.setValueAtTime(0,n),h.gain.linearRampToValueAtTime(o,n+r),h.gain.exponentialRampToValueAtTime(12e-6,n+s),d.connect(h).connect(c).connect(t),d.start(n),d.stop(n+s+.01)}note(t,e,n){const s=440*2**((t-69)/12),o=Math.min(6.2,4.1*440/s),r=(t-57)*.013,l=[[1,.82,1],[1.0018,.41,.89],[2.0007,.39,.65],[3.003,.18,.47],[4.014,.113,.26],[5.03,.054,.17],[7.082,.029,.09]];for(const[f,a,d]of l)this.tone(this.piano,s*f,e,o*d,a*.147*n,.008,s*f,r)}schedule(){const t=this.c;if(t.state==="closed"||document.hidden||!this.active)return;const e=t.currentTime;if(this.next<e+.45){const n=Math.max(this.next,e+.04),s=WC[this.phrase%8],o=JC[(this.phrase+Math.floor(this.phrase/8))%4],r=qe(1.03,1.27);for(const[l,f]of o)this.note(s[f],n+l*r+qe(0,.018),qe(.58,.87)*(f<2?.78:1));this.next=n+r*(this.phrase%4===3?5.35:4.55),this.phrase++}this.levels.forEach((n,s)=>{if(n<.022||this.fx[s]>e)return;const o=this.buses[s],r=e+.04,l=qe(-.75,.75);if(s===0){const f=qe(560,960);this.tone(o,f,r,.25,.035,.012,f*1.75,l),Math.random()<.55&&this.tone(o,f*1.1,r+.16,.14,.018,.009,f*1.85,l),this.fx[s]=e+qe(.47,2.88)}else if(s===1)this.tone(o,96,r,4.88,.108,.95,95,-.4),this.tone(o,144.6,r,4.09,.037,.83,142,-.4),this.fx[s]=e+qe(13,24);else if(s===2){for(const[f,a]of[[1,.056],[2.01,.024],[2.4,.019],[3.03,.01],[4.2,.006]])this.tone(o,207.65*f,r,7,a,.029,207.65*f,.25);this.fx[s]=e+qe(10.5,23)}else if(s===4){const f=qe(950,1510);for(const[a,d]of[[0,1],[.107,1.24],[.266,1.12],[.42,1.18],[.54,.94]])this.tone(o,f*d,r+a,.15,.016,.036,f*(d+.25),l);this.fx[s]=e+qe(2.5,7.4)}else if(s===5)if(Math.random()<.115){for(const f of[398,511,609])this.tone(o,f,r,1.72,.037,.31,f*.972,l);this.fx[s]=e+qe(2.4,4.65)}else{for(const f of[0,.184])this.tone(o,93,r+f,.33,.083,.016,64,l*.5),this.tone(o,701,r+f,.12,.016,.006,384,l*.5);this.fx[s]=e+qe(1.27,2.45)}else if(s===6){const f=qe(1370,1510);for(let a=0;a<3;a++)this.tone(o,f+a*20,r+a*.109,.101,.018,.012,664,l);this.fx[s]=e+qe(6.6,16)}else if(s===7)this.tone(o,644,r,.76,.037,.12,1217,l),this.tone(o,1137,r+.285,1.07,.021,.15,712,l),this.fx[s]=e+qe(5.3,12.6);else{for(let f=0;f<3;f++)this.tone(o,qe(1920,2200),r+f*.16,.18,.009,.022,qe(2560,2960),l);this.fx[s]=e+qe(3,8)}})}mix(t){if(!this.c||!this.active)return;const e=this.c.currentTime;if(!(e-this.lastMix<.04)){this.lastMix=e;for(let n=0;n<this.levels.length;n++)this.levels[n]=t[n],this.buses[n].gain.setTargetAtTime(t[n]*.84,e,.36)}}toggle(){if(!this.started)return this.start();this.c&&(this.active=!this.active,this.out.gain.setTargetAtTime(this.active?.83:0,this.c.currentTime,.055),this.active&&(this.c.resume(),this.next=this.c.currentTime+.13))}visible(t){this.c&&(t?this.c.resume():this.c.suspend()).catch(()=>{})}status(){if(!this.c)return{active:!1};const t=new Float32Array(this.meter.fftSize);return this.meter.getFloatTimeDomainData(t),{active:this.active,state:this.c.state,phrase:this.phrase,gains:this.buses.map(e=>e.gain.value),peak:t.reduce((e,n)=>Math.max(e,Math.abs(n)),0)}}}const qC={garden:tw,harbor:cw,cathedral:_w,hay:Ww,poppies:rC,station:QC,magpie:FC,cliffs:KC},kn=ye.length,mr=i=>String(i).padStart(2,"0"),zt=i=>document.querySelector(i),Fr=i=>[...document.querySelectorAll(i)],Qi=zt("#view"),Ba=document.body,qn=zt("#panel"),xi=zt("#hour"),Hc=matchMedia("(prefers-reduced-motion:reduce)").matches,wu=new URLSearchParams(location.search).has("inspect"),Oo=new XC(kn),rl=matchMedia("(pointer:coarse)").matches,co=is.lerp,xc=i=>i*i*(3-2*i),ko=()=>performance.now()/1e3,Wi=new Set,zi={x:0,z:0},hi={x:0,z:0};let Dn,Si,Tr,al,Li,ia,Rr,lo,kr,An=0,Fe=!1,$i=!1,De=null,Cu=!1,Aa=0,c0=0,wc=0,we=bc(0),eo=we.yaw,no=we.pitch,Ae=null,vu=-1,Le=null,Ur=0,Bn=null,xo=null,l0=0,Ws=0,Cc=0,Do=ye[0].day,vc=0;const f0=new Fp,u0=new Ht;function BA(i,t,e,n){i.position.set(t.x,t.y,t.z),i.rotation.set(t.pitch,t.yaw,0,"YXZ"),i.aspect=n,i.fov=e,i.updateProjectionMatrix(),i.updateMatrixWorld()}function Mu(){lo=innerWidth/innerHeight,kr=lo<.8,Dn.setPixelRatio(Math.min(rl?1.5:1.8,devicePixelRatio,Math.sqrt(36e5/(innerWidth*innerHeight)))),Dn.setSize(innerWidth,innerHeight,!1)}function Bu(i){return bc(i,kr?10.97:lo<1.12?10.19:9.82)}function QA(i){const t={...Li[i].spawn};return kr&&(i===4&&(t.x=2,t.z=9,t.y=1.829,t.yaw=-.025),i===6&&(t.yaw=.19),i===3&&(t.yaw=-.21),i===1&&(t.yaw=.034)),t}function DA(i){return Li[i].fov+(kr?i===3?10:19:0)}const Qu=()=>kr?76:lo>1.86?52:57;function SA(){return Fe?Le.fov:De?.lens??Qu()}function cl(){we=Le.pose,no=Le.pitch,eo=Le.yaw}function RA(){clearTimeout(l0);const i=Le?.mode,t=i==="detail",e=i==="flight",n=i==="boat";zt("#board").hidden=!Fe||An!==1||t||e,zt("#board span").textContent=n?"回到岸上":"登船",zt("#fly").hidden=t||n,zt("#fly span").textContent=e?"返回步道":"自由摄影",zt("#leave").hidden=!t,zt("#lift").hidden=!e;const s=zt("#cue");s.textContent=rl?t?"拖动环绕 · 双指缩放":e?"拖动环顾 · 右侧升降":"摇杆移动 · 双击细看 · 双指变焦":t?"拖动环绕　滚轮调整距离　Esc 退出":e?"WASD 飞行　Q 降低 / E 升高　C 返回":n?"WASD 驾船　拖动环顾　B 靠岸":"WASD 行走　滚轮前后移动　双击细看　Ctrl + 滚轮变焦",s.hidden=!Fe,Fe&&(l0=setTimeout(()=>s.hidden=!0,6400))}function wo(i,t){!Fe||De||qn.open||i==="board"&&zt("#board").hidden||i==="fly"&&zt("#fly").hidden||(Lr(),Le[i](t)!==!1&&(cl(),RA()))}function h0(i){!Fe||$i||De||wo("inspect",al.pick(i.clientX/innerWidth,1-i.clientY/innerHeight,Rr))}function fh(i){An=i;const t=ye[i];for(const e of Fr(".name"))e.textContent=t.name;for(const e of Fr(".french"))e.textContent=t.fr+"  ·  "+t.year;zt("#count").textContent=mr(i+1)+"  /  "+mr(kn),zt("#enter").setAttribute("aria-label","进入"+t.name),xi.value=Do=t.day,yA()}function yA(){const i=Math.round(+xi.value),t=Fr(".ticks button");t.forEach((e,n)=>e.classList.toggle("active",i===n)),xi.setAttribute("aria-valuetext",t[i].textContent)}function af(i){xi.value=i,ye[An].day=+xi.value,yA()}function bA(i){we={...i},no=i.pitch,eo=i.yaw}function Lr(){Wi.clear(),hi.x=hi.z=Ur=0,Ae=Bn=xo=null,zi.x=zi.z=0,Le?.stop(),zt("#stick div").style.transform=""}function Er(i){$i=i,Ba.classList.toggle("photo",$i),zt("#hud").inert=$i,$i&&(zt("#cue").hidden=!0)}function Yc(i,t){Fe&&Li[An].voyage?.land(),Fe=i,Ba.classList.toggle("world",Fe),fh(t),bA(Fe?QA(t):Bu(t)),Le=Fe?new Ix(Li[t],we,DA(t),ye[t].pace):null,Le&&cl(),RA(),Qi.classList.remove("on-art"),vu=-1,vc=0}function In(i,t=An){if(qn.open||!Number.isInteger(t)||!ye[t])return;if(De){De.kind==="look"&&(i==="enter"||i==="look")&&(De.queued={kind:i,i:t}),De.kind==="enter"&&i==="back"&&(De.queued={kind:i,i:t});return}Lr(),Er(!1),document.activeElement?.blur(),i==="look"&&t===An&&Fe&&(i="reset");const e=i==="look"?.94:i==="reset"?.58:i==="enter"&&No(we,t).depth<2.65?.86:1.34;De={kind:i,i:t,start:ko(),length:Hc?.32:e,from:{...we},prev:An,swapped:!1},(i==="look"||i==="enter")&&fh(t),Ba.classList.toggle("passing",i!=="look")}function cf(i,t,e){for(const n of["x","y","z","pitch"])we[n]=co(i[n],t[n],e);we.yaw=i.yaw+vr(t.yaw-i.yaw)*e,eo=we.yaw,no=we.pitch}function jC(i){const t=De,{kind:e,i:n,from:s}=t,o=Ee((i-t.start)/t.length,0,1),r=xc(o),l=e==="enter",f=e==="back",a=l?.78:f?.21:.5,d=e==="look"&&(Math.abs(vr(ye[n].angle-s.yaw))>1.8||Math.hypot(s.x,s.z)>3),h=Hc||d||e==="reset",u=h?Math.sin(o*Math.PI)**2:Math.exp(-(((o-(h?.5:a))/.125)**2))*(l?.18:.86);if(zt("#wash").style.opacity=e==="look"&&!h?"0":String(u),h)!t.swapped&&o>=.5&&(Yc(l||e==="reset"&&Fe,n),t.swapped=!0);else if(e==="look")cf(s,Bu(n),r);else{const A=bc(n,.94*Math.min(Po,ss/lo)/2/Math.tan(is.degToRad(Qu()/2)));if(A.y=Z0,A.pitch=0,o>=a&&!t.swapped&&(Yc(l,n),t.swapped=!0),l&&o<a){const m=No(s,n).depth;if(m<2.62){const v=bc(n,Math.min(2.26,m*.94));A.x=v.x,A.z=v.z}const p=xc(o/a),g=No(A,n).depth,x=is.radToDeg(2*Math.atan(.994*Math.min(Po,ss/lo)/(2*g)));t.lens=co(Qu(),x,p),cf(s,A,p)}else f&&o>=a&&cf(A,Bu(n),xc((o-a)/(1-a)))}o>=1&&(De=null,zt("#wash").style.opacity=0,Ba.classList.remove("passing"),t.queued&&In(t.queued.kind,t.queued.i))}function ZC(i){const t=(h,c)=>+(Wi.has(h)||Wi.has(c)),e=t("KeyW","ArrowUp")-t("KeyS","ArrowDown")-zi.z,n=t("KeyD","ArrowRight")-t("KeyA","ArrowLeft")+zi.x;if(Fe){Le.step(i,{forward:e,right:n,up:t("KeyE","PageUp")-t("KeyQ","PageDown"),fast:Wi.has("ShiftLeft")||Wi.has("ShiftRight")}),cl();return}const s=1-Math.exp(-i*17);we.yaw+=(eo-we.yaw)*s,we.pitch+=(no-we.pitch)*s;const o=(Wi.has("ShiftLeft")?1.7:1)*2.77/Math.max(1,Math.hypot(e,n)),r=Math.cos(we.yaw),l=Math.sin(we.yaw);hi.x=co(hi.x,(n*r-e*l)*o,s),hi.z=co(hi.z,(-n*l-e*r)*o,s);const f=Ur*(1-Math.exp(-i*10));if(Ur-=f,Math.abs(hi.x)+Math.abs(hi.z)+Math.abs(f)>.001){const h=Math.ceil(i*100);for(let c=0;c<h;c++)Object.assign(we,bx(we.x+(hi.x*i-l*f)/h,we.z+(hi.z*i-r*f)/h))}let a=-1,d=0;for(let h=0;h<kn;h++){const c=No(we,h);if(c.enter){In("enter",h);return}const u=ye[h].angle+Math.atan2(c.side,c.depth),A=Math.cos(u-we.yaw);A>d&&(d=A,a=h)}a!==An&&a>=0&&fh(a)}function Vc(i,t=ia[i],e=!1){const n=No(we,i),s={...Li[i].spawn},o=e?0:Ee(1-n.depth/7,0,1),r=De?.kind==="enter"&&i===An?xc(Ee((ko()-De.start)/De.length/.78,0,1)):0;if(kr&&r>0){const A=QA(i);for(const m of["x","y","z","pitch"])s[m]=co(s[m],A[m],r);s.yaw+=vr(A.yaw-s.yaw)*r}const f=(e?0:(1-r)*Math.tanh(n.side*(.31+.52*o)))*ye[i].offset,a=e?0:(we.y-1.57)*.33*(1-r),d=ye[i].anchor,h=ss/Po,c=is.radToDeg(2*Math.atan(Math.tan(is.degToRad(DA(i)/2))*Math.max(1,lo/h)));BA(Si,s,co(Li[i].fov,c,r),h),Si.translateX(f),Si.translateY(a),Si.updateMatrixWorld();const u=Si.projectionMatrix.elements;u[8]=-f*u[0]/d,u[9]=-a*u[5]/d,Si.projectionMatrixInverse.copy(Si.projectionMatrix).invert(),al(Li[i],Si,t,Aa,ye[i].day)}const Du=ye.map(()=>0);function Su(i){const t=Cu?0:Ee(i-c0,0,.07);if(c0=i,Cu||(Aa+=t*(Hc?.2:1),De?jC(i):qn.open||ZC(t),Do=co(Do,+xi.value,1-Math.exp(-t*16)),Math.abs(Do-+xi.value)<5e-4&&(Do=+xi.value)),Dn.info.reset(),!Fe){const e=!!De||!!Ae||Math.hypot(hi.x,hi.z,Ur)>.01;if((e&&!rl||wc%2===0)&&Vc(An),!De&&wc%(e?2:4)===1)for(let n=0;n<kn;n++){vc=(vc+1)%kn;const s=vc,o=No(we,s);if(!(s===An||Math.cos(ye[s].angle+Math.atan2(o.side,o.depth)-we.yaw)<.24)){Vc(s);break}}}BA(Rr,we,SA(),lo),Fe?al(Li[An],Rr,null,Aa,Do):(Cc=co(Cc,Ws,Hc?1:1-Math.exp(-t*3.55)),Tr.update(Aa,Cc),Dn.render(Tr.scene,Rr));for(let e=0;e<kn;e++)Du[e]=Fe?+(e===An):No(we,e).gain;Oo.mix(Du),wc++}function IA(){Su(ko()),requestAnimationFrame(IA)}function d0(i){return Fe||De||$i?-1:(u0.set(i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2),f0.setFromCamera(u0,Rr),Tr.art.indexOf(f0.intersectObjects(Tr.art,!1)[0]?.object))}function uh(){const i=Oo.active;zt("#sound").classList.toggle("playing",i),zt("#sound use").setAttribute("href",i?"#soundwave":"#silent"),zt("#sound").setAttribute("aria-label",i?"关闭声音":"开启声音"),zt("#sound").title=(i?"关闭":"开启")+"声音 (M)"}function A0(i){!Oo.started&&i.target.closest?.("#sound")==null&&i.code!=="KeyM"&&(Oo.start(),uh())}function lf(i){if(Lr(),zt("#catalog").hidden=!i,zt("#instructions").hidden=i,zt("h2").textContent=i?"作品目录":"操作指南",i)for(const[t,e]of Fr("#catalog button").entries())e.setAttribute("aria-current",String(t===An));qn.showModal(),qn.scrollTop=0,i&&zt('#catalog [aria-current="true"]').scrollIntoView({block:"nearest"})}function $C(){window.addEventListener("resize",Mu),window.addEventListener("blur",Lr),document.addEventListener("visibilitychange",()=>{Lr(),Oo.visible(!document.hidden)}),document.addEventListener("pointerdown",A0,!0),document.addEventListener("keydown",A0,!0),Qi.addEventListener("wheel",n=>{if(n.preventDefault(),De||qn.open)return;const s=Ee(n.deltaY*(n.deltaMode===1?16:n.deltaMode===2?360:1),-360,360);Fe?Le.wheel(s,n.ctrlKey||n.metaKey):Ur=Ee(Ur-s*.007,-5,5)},{passive:!1}),Qi.addEventListener("dblclick",n=>{n.pointerType!=="touch"&&!n.sourceCapabilities?.firesTouchEvents&&h0(n)}),Qi.addEventListener("pointerdown",n=>{if(Fe&&Ae&&!Bn&&n.pointerType==="touch"){Ae.drag=!0,Bn={id:n.pointerId,px:n.clientX,py:n.clientY},xo=null,Bn.distance=Math.hypot(n.clientX-Ae.px,n.clientY-Ae.py),Qi.setPointerCapture(n.pointerId);return}Ae||De||n.button!==0||(document.activeElement?.blur(),Ae={id:n.pointerId,x:n.clientX,y:n.clientY,px:n.clientX,py:n.clientY,yaw:eo,pitch:no,drag:!1},Qi.setPointerCapture(n.pointerId))}),Qi.addEventListener("pointermove",n=>{if(!Ae){n.pointerType==="mouse"&&(vu=d0(n),Qi.classList.toggle("on-art",vu>=0));return}if(Bn){if(n.pointerId!==Ae.id&&n.pointerId!==Bn.id)return;const r=n.pointerId===Ae.id?Ae:Bn;r.px=n.clientX,r.py=n.clientY;const l=Math.max(8,Math.hypot(Bn.px-Ae.px,Bn.py-Ae.py));Le.wheel(Math.log(Math.max(8,Bn.distance)/l)/.0018,Le.mode!=="detail"),Bn.distance=l;return}if(n.pointerId!==Ae.id||De)return;Ae.px=n.clientX,Ae.py=n.clientY;const s=n.clientX-Ae.x,o=n.clientY-Ae.y;if(Math.hypot(s,o)>4&&(Ae.drag=!0),Ae.drag){const r=2.64/Math.max(560,Math.min(1150,innerWidth))*(Fe&&Le.mode!=="detail"?Ee(Le.fov/52,.29,1.13):1);eo=Ae.yaw+s*r,no=Ee(Ae.pitch+o*r,-1.5,1.5),Le&&(Le.yaw=eo,Le.pitch=no)}});function i(n){if(Ae)if(Bn&&(n.pointerId===Bn.id||n.pointerId===Ae.id)){const s=n.pointerId===Ae.id?Bn:Ae;Ae={...s,x:s.px,y:s.py,yaw:eo,pitch:no,drag:!0},Bn=null}else Ae.id===n.pointerId&&(Ae=null)}Qi.addEventListener("pointerup",n=>{if(Bn){i(n);return}if(!(!Ae||n.pointerId!==Ae.id)){if(!Ae.drag&&!De)if($i)Er(!1);else if(Fe&&n.pointerType==="touch")xo&&ko()-xo.time<.38&&Math.hypot(n.clientX-xo.x,n.clientY-xo.y)<28?h0(n):xo={time:ko(),x:n.clientX,y:n.clientY};else{const s=d0(n);s>=0&&In("enter",s)}Ae=null}});for(const n of["lostpointercapture","pointercancel"])Qi.addEventListener(n,i);const t=zt("#stick"),e=n=>{if(!t.hasPointerCapture(n.pointerId))return;const s=t.getBoundingClientRect(),o=n.clientX-s.left-s.width/2,r=n.clientY-s.top-s.height/2,l=Math.max(25,Math.hypot(o,r));zi.x=o/l,zi.z=r/l,zt("#stick div").style.transform="translate("+zi.x*23+"px,"+zi.z*23+"px)"};t.onpointerdown=n=>{t.setPointerCapture(n.pointerId),e(n)},t.onpointermove=e,t.onlostpointercapture=t.onpointercancel=()=>{zi.x=zi.z=0,zt("#stick div").style.transform=""},zt("#light").onclick=()=>{Fe||De||(Ws=1-Ws,Ba.classList.toggle("evening",!!Ws),zt("#light").setAttribute("aria-pressed",String(!!Ws)),zt("#light").setAttribute("aria-label",Ws?"切换日光展厅":"切换暮光展厅"),zt("#light").title=(Ws?"切换日光展厅":"切换暮光展厅")+" (L)",zt("#light use").setAttribute("href",Ws?"#sunIcon":"#moonIcon"))},zt("#index").onclick=()=>lf(!0),zt("#help").onclick=()=>lf(!1),zt("#close").onclick=()=>qn.close(),qn.onclick=n=>{const s=qn.getBoundingClientRect();n.target===qn&&(n.clientX<s.x||n.clientY<s.y||n.clientX>s.right||n.clientY>s.bottom)&&qn.close()},zt("#sound").onclick=()=>{Oo.toggle(),uh()};for(const n of Fr("#lift button"))n.onpointerdown=s=>{n.setPointerCapture(s.pointerId),Wi.add(n.dataset.key)},n.onlostpointercapture=()=>Wi.delete(n.dataset.key);zt("#board").onclick=()=>wo("board"),zt("#fly").onclick=()=>wo("fly"),zt("#leave").onclick=()=>wo("leave"),zt("#back").onclick=()=>In("back"),zt("#restore").onclick=()=>In("reset"),zt("#camera").onclick=()=>Er(!0),zt("#expand").onclick=async()=>{if(document.fullscreenEnabled)try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{zt("#expand").title="当前浏览器未允许全屏"}},document.addEventListener("fullscreenchange",()=>{const n=document.fullscreenElement;zt("#expand use").setAttribute("href",n?"#contract":"#full"),zt("#expand").title=n?"退出全屏 (F)":"全屏 (F)"}),document.fullscreenEnabled||(zt("#expand").hidden=!0),zt("#prev").onclick=()=>In("look",(An+kn-1)%kn),zt("#next").onclick=()=>In("look",(An+1)%kn),zt("#enter").onclick=zt("#invitation").onclick=()=>In("enter"),Fr(".ticks button").forEach((n,s)=>{n.onclick=()=>af(s)}),xi.oninput=()=>af(+xi.value),window.addEventListener("keyup",n=>Wi.delete(n.code)),window.addEventListener("keydown",n=>{if(!(qn.open||n.ctrlKey||n.altKey||n.metaKey)){if(n.target===xi&&n.code.startsWith("Arrow")){n.preventDefault(),af(Ee(+xi.value+(["ArrowUp","ArrowRight"].includes(n.code)?.05:-.05),0,3));return}if(!(n.code==="Enter"&&n.target.closest?.("button"))&&(n.code.startsWith("Arrow")&&n.preventDefault(),!n.repeat)){if(De){n.code==="Enter"&&De.kind==="look"&&In("enter"),n.code==="Escape"&&De.kind==="enter"&&In("back");return}Wi.add(n.code),n.code==="Escape"?$i?Er(!1):Fe&&(Le.mode==="walk"?In("back"):wo("leave")):n.code==="KeyC"?wo("fly"):n.code==="KeyB"&&An===1?wo("board"):n.code==="KeyH"?Er(!$i):n.code==="KeyM"?zt("#sound").click():n.code==="KeyF"?zt("#expand").click():n.code==="KeyR"?In("reset"):n.key==="?"?lf(!1):Fe||(n.code==="KeyL"&&zt("#light").click(),n.code==="Enter"&&In("enter"),/^Digit[1-8]$/.test(n.code)&&In("look",Number(n.code.slice(-1))-1))}}})}function tv(){window.__THREE_GAME_DIAGNOSTICS__={get renderer(){return{...Dn.info.render,...Dn.info.memory,render:{...Dn.info.render},memory:{...Dn.info.memory}}},get state(){return{pose:{...we},lamp:Cc,mode:Le?.mode,fov:SA(),focus:Le?.mode==="detail"?Le.focus:null,selected:An,inside:Fe,photo:$i,day:Do,trip:De?.kind,frame:wc,audio:Oo.status(),volume:[...Du]}}},window.__THREE_GAME_TEST_HOOKS__={moveTo(i){Le?(Object.assign(Le.pose,i),Le.align(),cl()):bA({...we,...i}),Su(ko())},setPausedForScreenshot(i){Cu=i},async setState(i){const t=["gallery",...ye.map(e=>e.key)].indexOf(i);if(t<0)throw Error(i);Lr(),Aa=2,De=null,Er(!1),Yc(t>0,Math.max(0,t-1));for(let e=0;e<kn;e++)Vc(e);return Su(ko()),{state:i}}}}async function ic(i,t){zt("#load").style.setProperty("--progress",i),zt("#load small").textContent=t,await new Promise(e=>document.hidden?setTimeout(e,0):requestAnimationFrame(()=>setTimeout(e,0)))}async function ev(){await ic(.045,"光影与色彩"),Dn=new yx({canvas:Qi,antialias:!0,powerPreference:"high-performance"}),Dn.info.autoReset=!1,Si=new jn(53,1,.05,360),Rr=Si.clone(),Mu(),al=Tx(Dn);const i=rl?720:1120;ia=ye.map(()=>new pn(i,Math.round(i*Po/ss),{depthBuffer:!1})),Tr=zx(ia),Li=[],Tr.bake(Dn);const t=document.createElement("canvas");t.width=608,t.height=Math.round(t.width*Po/ss);const e=t.getContext("2d"),n=e.createImageData(t.width,t.height),s=new Uint8Array(n.data.buffer),o=new pn(t.width,t.height,{depthBuffer:!1}),r=new Zt(new oi(2,2),new he({depthTest:!1,depthWrite:!1,uniforms:{painting:{value:null}},vertexShader:"varying vec2 at;void main(){at=vec2(uv.x,1.-uv.y);gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform sampler2D painting;varying vec2 at;void main(){gl_FragColor=vec4(pow(texture2D(painting,at).rgb,vec3(1./2.2)),1.);}"}));r.frustumCulled=!1;for(let l=0;l<kn;l++){const f=mr(l+1)+" / "+mr(kn)+"　"+ye[l].name;await ic(.1+l*.89/kn,f),Li[l]=qC[ye[l].key](),Li[l].index=l,await ic(.1+(l+.58)*.89/kn,f),Vc(l,ia[l],!0),r.material.uniforms.painting.value=ia[l].texture,Dn.setRenderTarget(o),Dn.render(r,Si),Dn.setRenderTarget(null),Dn.readRenderTargetPixels(o,0,0,t.width,t.height,s),e.putImageData(n,0,0);const a=document.createElement("button"),d=new Image;d.src=t.toDataURL("image/jpeg",.86),d.alt="";const h=document.createElement("span"),c=document.createElement("small");h.textContent=ye[l].name,c.textContent=ye[l].year,a.setAttribute("aria-label",mr(l+1)+" "+ye[l].name+" "+ye[l].place),a.dataset.work=l,d.alt="";const u=document.createElement("em");u.textContent=mr(l+1)+"　"+ye[l].place,h.append(c),a.append(d,h,u),zt("#catalog").append(a),a.onclick=()=>{qn.close(),In("look",l)}}o.dispose(),r.material.dispose(),r.geometry.dispose(),await ic(1,"光影与色彩"),Mu(),Yc(!1,0),$C(),uh(),wu&&tv(),IA(),zt("#load").classList.add("done"),wu&&(zt("#load").hidden=!0)}const Ru=ev();wu&&(window.__THREE_GAME_TEST_HOOKS__={async setState(i){return await Ru,window.__THREE_GAME_TEST_HOOKS__.setState(i)},async setPausedForScreenshot(i){return await Ru,window.__THREE_GAME_TEST_HOOKS__.setPausedForScreenshot(i)}});Ru.catch(i=>{console.error(i),zt("#load small").textContent="展厅未能加载，请开启浏览器的 WebGL 2 硬件加速后重新打开。"});
