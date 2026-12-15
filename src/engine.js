/*The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var HD=(()=>{var th=Object.defineProperty;var Lm=Object.getOwnPropertyDescriptor;var Dm=Object.getOwnPropertyNames;var Um=Object.prototype.hasOwnProperty;var Nm=(n,e)=>{for(var t in e)th(n,t,{get:e[t],enumerable:!0})},Fm=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Dm(e))!Um.call(n,s)&&s!==t&&th(n,s,{get:()=>e[s],enumerable:!(i=Lm(e,s))||i.enumerable});return n};var Bm=n=>Fm(th({},"__esModule",{value:!0}),n);var Fv={};Nm(Fv,{X:()=>zt,Z:()=>Wt,choreography:()=>fm,clear:()=>wn,create:()=>Nv,ground:()=>In,maps:()=>hn,route:()=>_p,sampleDuel:()=>dm,screen:()=>Cs,setBridge:()=>dp,snap:()=>xp,strideLength:()=>_a,textures:()=>Mp,walkable:()=>go});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var zf=0,Wh=1,Vf=2;var Xh=1,Bc=2,Di=3,zn=0,ln=1,Zt=2,as=0,Xs=1,ti=2,qh=3,Yh=4,Gf=5,bs=100,Hf=101,Wf=102,Xf=103,qf=104,Yf=200,Zf=201,Jf=202,jf=203,cc=204,lc=205,$f=206,Kf=207,Qf=208,ed=209,td=210,nd=211,id=212,sd=213,rd=214,Oc=0,kc=1,zc=2,qs=3,Vc=4,Gc=5,oo=6,Hc=7,la=0,od=1,ad=2,cs=0,cd=1,ld=2,hd=3,ud=4,fd=5,dd=6,pd=7,Ph="attached",md="detached",Zh=300,lr=301,hr=302,Wc=303,Xc=304,ha=306,Xr=1e3,Ci=1001,hc=1002,gn=1003,gd=1004;var ua=1005;var Sn=1006,qc=1007;var Es=1008;var Hn=1009,Jh=1010,jh=1011,ao=1012,Yc=1013,As=1014,ni=1015,Ui=1016,Zc=1017,Jc=1018,co=1020,$h=35902,Kh=35899,Qh=1021,eu=1022,Wn=1023,qr=1026,lo=1027,jc=1028,$c=1029,tu=1030,Kc=1031;var Qc=1033,fa=33776,da=33777,pa=33778,ma=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,ol=37496,al=37808,cl=37809,ll=37810,hl=37811,ul=37812,fl=37813,dl=37814,pl=37815,ml=37816,gl=37817,xl=37818,_l=37819,vl=37820,yl=37821,bl=36492,Ml=36494,Sl=36495,wl=36283,Tl=36284,El=36285,Al=36286;var zo=2300,uc=2301,ac=2302,Lh=2400,Dh=2401,Uh=2402;var xd=3200,Cl=3201;var Rl=0,_d=1,ls="",on="srgb",Ys="srgb-linear",Vo="linear",vt="srgb";var Ws=7680;var Nh=519,vd=512,yd=513,bd=514,nu=515,Md=516,Sd=517,wd=518,Td=519,fc=35044,ga=35048;var iu="300 es",gi=2e3,Go=2001;var is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ef=1234567,Fo=Math.PI/180,Yr=180/Math.PI;function xi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function su(n,e){return(n%e+e)%e}function Om(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function km(n,e,t){return n!==e?(t-n)/(e-n):0}function Bo(n,e,t){return(1-t)*n+t*e}function zm(n,e,t,i){return Bo(n,e,1-Math.exp(-t*i))}function Vm(n,e=1){return e-Math.abs(su(n,e*2)-e)}function Gm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Hm(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Wm(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Xm(n,e){return n+Math.random()*(e-n)}function qm(n){return n*(.5-Math.random())}function Ym(n){n!==void 0&&(ef=n);let e=ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(n){return n*Fo}function Jm(n){return n*Yr}function jm(n){return(n&n-1)===0&&n!==0}function $m(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Km(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Qm(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),f=r((e-i)/2),d=a((e-i)/2),u=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var gt={DEG2RAD:Fo,RAD2DEG:Yr,generateUUID:xi,clamp:st,euclideanModulo:su,mapLinear:Om,inverseLerp:km,lerp:Bo,damp:zm,pingpong:Vm,smoothstep:Gm,smootherstep:Hm,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:Ym,degToRad:Zm,radToDeg:Jm,isPowerOfTwo:jm,ceilPowerOfTwo:$m,floorPowerOfTwo:Km,setQuaternionFromProperEuler:Qm,normalize:_t,denormalize:mi},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=u,e[t+2]=p,e[t+3]=x;return}if(f!==x||c!==d||l!==u||h!==p){let g=1-o,m=c*d+l*u+h*p+f*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(b,m*v);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b}let y=o*v;if(c=c*g+d*y,l=l*g+u*y,h=h*g+p*y,f=f*g+x*y,g===1-o){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*f+c*u-l*d,e[t+1]=c*p+h*d+l*f-o*u,e[t+2]=l*p+h*u+o*d-c*f,e[t+3]=h*p-o*f-c*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),d=c(i/2),u=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-t;return this._w=u*a+t*this._w,this._x=u*i+t*this._x,this._y=u*s+t*this._y,this._z=u*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new k,tf=new _i,tt=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],b=s[2],M=s[5],I=s[8];return r[0]=a*x+o*v+c*b,r[3]=a*g+o*_+c*M,r[6]=a*m+o*y+c*I,r[1]=l*x+h*v+f*b,r[4]=l*g+h*_+f*M,r[7]=l*m+h*y+f*I,r[2]=d*x+u*v+p*b,r[5]=d*g+u*_+p*M,r[8]=d*m+u*y+p*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,p=t*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(s*l-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=u*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new tt;function ru(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ed(){let n=Ho("canvas");return n.style.display="block",n}var nf={};function Zr(n){n in nf||(nf[n]=!0,console.warn(n))}function Ad(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var sf=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rf=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e0(){let n={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Vo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ys]:{primaries:e,whitePoint:i,transfer:Vo,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:sf,fromXYZ:rf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var ft=e0();function ns(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,dc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ar===void 0&&(Ar=Ho("canvas")),Ar.width=e.width,Ar.height=e.height;let s=Ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ns(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ns(t[i]/255)*255):t[i]=ns(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},t0=0,Jr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=xi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sh(s[a].image)):r.push(sh(s[a]))}else r=sh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function sh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var n0=0,rh=new k,an=class n extends is{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ci,s=Ci,r=Sn,a=Es,o=Wn,c=Hn,l=n.DEFAULT_ANISOTROPY,h=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=xi(),this.name="",this.source=new Jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rh).x}get height(){return this.source.getSize(rh).y}get depth(){return this.source.getSize(rh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xr:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case hc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xr:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case hc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Zh;an.DEFAULT_ANISOTROPY=1;var nt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(u+1)/2,b=(m+1)/2,M=(h+d)/4,I=(f+x)/4,C=(p+g)/4;return _>y&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=I/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=C/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=I/r,s=C/r),this.set(i,s,r,t),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pc=class extends is{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let s={width:e,height:t,depth:i.depth},r=new an(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Sn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Jr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wo=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mc=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(r,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Da.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Da.copy(i.boundingBox)),Da.applyMatrix4(e.matrixWorld),this.union(Da)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(To),Ua.subVectors(this.max,To),Cr.subVectors(e.a,To),Rr.subVectors(e.b,To),Ir.subVectors(e.c,To),ms.subVectors(Rr,Cr),gs.subVectors(Ir,Rr),zs.subVectors(Cr,Ir);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-zs.z,zs.y,ms.z,0,-ms.x,gs.z,0,-gs.x,zs.z,0,-zs.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-zs.y,zs.x,0];return!oh(t,Cr,Rr,Ir,Ua)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,Cr,Rr,Ir,Ua))?!1:(Na.crossVectors(ms,gs),t=[Na.x,Na.y,Na.z],oh(t,Cr,Rr,Ir,Ua))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new k,new k,new k,new k,new k,new k,new k,new k],fi=new k,Da=new vi,Cr=new k,Rr=new k,Ir=new k,ms=new k,gs=new k,zs=new k,To=new k,Ua=new k,Na=new k,Vs=new k;function oh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Vs.fromArray(n,r);let o=s.x*Math.abs(Vs.x)+s.y*Math.abs(Vs.y)+s.z*Math.abs(Vs.z),c=e.dot(Vs),l=t.dot(Vs),h=i.dot(Vs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var i0=new vi,Eo=new k,ah=new k,yi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):i0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);let t=Eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(ah)),this.expandByPoint(Eo.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new k,ch=new k,Fa=new k,xs=new k,lh=new k,Ba=new k,hh=new k,Zs=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ch.copy(e).add(t).multiplyScalar(.5),Fa.copy(t).sub(e).normalize(),xs.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Fa),o=xs.dot(this.direction),c=-xs.dot(Fa),l=xs.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*c-o,d=a*o-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(Fa,d),u}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),s=$i.dot($i)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,s,r){lh.subVectors(t,e),Ba.subVectors(i,e),hh.crossVectors(lh,Ba);let a=this.direction.dot(hh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xs.subVectors(this.origin,e);let c=o*this.direction.dot(Ba.crossVectors(xs,Ba));if(c<0)return null;let l=o*this.direction.dot(lh.cross(xs));if(l<0||c+l>a)return null;let h=-o*xs.dot(hh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ke=class n{constructor(e,t,i,s,r,a,o,c,l,h,f,d,u,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,f,d,u,p,x,g)}set(e,t,i,s,r,a,o,c,l,h,f,d,u,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*f,p=o*h,x=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+p*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=p+u*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,u=c*f,p=l*h,x=l*f;t[0]=d+x*o,t[4]=p*o-u,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,u=c*f,p=l*h,x=l*f;t[0]=d-x*o,t[4]=-a*f,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,u=a*f,p=o*h,x=o*f;t[0]=c*h,t[4]=p*l-u,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=u*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,u=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-d*f,t[8]=p*f+u,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=u*f+p,t[10]=d-x*f}else if(e.order==="XZY"){let d=a*c,u=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=d*f+x,t[5]=a*h,t[9]=u*f-p,t[2]=p*f-u,t[6]=o*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s0,e,r0)}lookAt(e,t,i){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),_s.crossVectors(i,Bn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),_s.crossVectors(i,Bn)),_s.normalize(),Oa.crossVectors(Bn,_s),s[0]=_s.x,s[4]=Oa.x,s[8]=Bn.x,s[1]=_s.y,s[5]=Oa.y,s[9]=Bn.y,s[2]=_s.z,s[6]=Oa.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],b=i[15],M=s[0],I=s[4],C=s[8],w=s[12],S=s[1],O=s[5],R=s[9],T=s[13],E=s[2],L=s[6],P=s[10],B=s[14],U=s[3],z=s[7],V=s[11],J=s[15];return r[0]=a*M+o*S+c*E+l*U,r[4]=a*I+o*O+c*L+l*z,r[8]=a*C+o*R+c*P+l*V,r[12]=a*w+o*T+c*B+l*J,r[1]=h*M+f*S+d*E+u*U,r[5]=h*I+f*O+d*L+u*z,r[9]=h*C+f*R+d*P+u*V,r[13]=h*w+f*T+d*B+u*J,r[2]=p*M+x*S+g*E+m*U,r[6]=p*I+x*O+g*L+m*z,r[10]=p*C+x*R+g*P+m*V,r[14]=p*w+x*T+g*B+m*J,r[3]=v*M+_*S+y*E+b*U,r[7]=v*I+_*O+y*L+b*z,r[11]=v*C+_*R+y*P+b*V,r[15]=v*w+_*T+y*B+b*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],d=e[10],u=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*c*f-s*l*f-r*o*d+i*l*d+s*o*u-i*c*u)+x*(+t*c*u-t*l*d+r*a*d-s*a*u+s*l*h-r*c*h)+g*(+t*l*f-t*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+m*(-s*o*h-t*c*f+t*o*d+s*a*f-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],d=e[10],u=e[11],p=e[12],x=e[13],g=e[14],m=e[15],v=f*g*l-x*d*l+x*c*u-o*g*u-f*c*m+o*d*m,_=p*d*l-h*g*l-p*c*u+a*g*u+h*c*m-a*d*m,y=h*x*l-p*f*l+p*o*u-a*x*u-h*o*m+a*f*m,b=p*f*c-h*x*c-p*o*d+a*x*d+h*o*g-a*f*g,M=t*v+i*_+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return e[0]=v*I,e[1]=(x*d*r-f*g*r-x*s*u+i*g*u+f*s*m-i*d*m)*I,e[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*m+i*c*m)*I,e[3]=(f*c*r-o*d*r-f*s*l+i*d*l+o*s*u-i*c*u)*I,e[4]=_*I,e[5]=(h*g*r-p*d*r+p*s*u-t*g*u-h*s*m+t*d*m)*I,e[6]=(p*c*r-a*g*r-p*s*l+t*g*l+a*s*m-t*c*m)*I,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*u+t*c*u)*I,e[8]=y*I,e[9]=(p*f*r-h*x*r-p*i*u+t*x*u+h*i*m-t*f*m)*I,e[10]=(a*x*r-p*o*r+p*i*l-t*x*l-a*i*m+t*o*m)*I,e[11]=(h*o*r-a*f*r-h*i*l+t*f*l+a*i*u-t*o*u)*I,e[12]=b*I,e[13]=(h*x*s-p*f*s+p*i*d-t*x*d-h*i*g+t*f*g)*I,e[14]=(p*o*s-a*x*s-p*i*c+t*x*c+a*i*g-t*o*g)*I,e[15]=(a*f*s-h*o*s+h*i*c-t*f*c-a*i*d+t*o*d)*I,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=c*l,_=c*h,y=c*f,b=i.x,M=i.y,I=i.z;return s[0]=(1-(x+m))*b,s[1]=(u+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+_)*I,s[9]=(g-v)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),a=Pr.set(s[4],s[5],s[6]).length(),o=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],di.copy(this);let l=1/r,h=1/a,f=1/o;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=gi,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===gi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Go)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),u=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===gi)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Go)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new k,di=new Ke,s0=new k(0,0,0),r0=new k(1,1,1),_s=new k,Oa=new k,Bn=new k,of=new Ke,af=new _i,Cn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(of,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return af.setFromEuler(this),this.setFromQuaternion(af,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},o0=0,cf=new k,Lr=new _i,Ki=new Ke,ka=new k,Ao=new k,a0=new k,c0=new _i,lf=new k(1,0,0),hf=new k(0,1,0),uf=new k(0,0,1),ff={type:"added"},l0={type:"removed"},Dr={type:"childadded",child:null},uh={type:"childremoved",child:null},Lt=class n extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new Cn,i=new _i,s=new k(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new tt}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(lf,e)}rotateY(e){return this.rotateOnAxis(hf,e)}rotateZ(e){return this.rotateOnAxis(uf,e)}translateOnAxis(e,t){return cf.copy(e).applyQuaternion(this.quaternion),this.position.add(cf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lf,e)}translateY(e){return this.translateOnAxis(hf,e)}translateZ(e){return this.translateOnAxis(uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ka.copy(e):ka.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Ao,ka,this.up):Ki.lookAt(ka,Ao,this.up),this.quaternion.setFromRotationMatrix(Ki),s&&(Ki.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(Ki),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ff),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(l0),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ff),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,a0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,c0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Lt.DEFAULT_UP=new k(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pi=new k,Qi=new k,fh=new k,es=new k,Ur=new k,Nr=new k,df=new k,dh=new k,ph=new k,mh=new k,gh=new nt,xh=new nt,_h=new nt,ts=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Qi.subVectors(i,t),fh.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(Qi),c=pi.dot(fh),l=Qi.dot(Qi),h=Qi.dot(fh),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,es.x),c.addScaledVector(a,es.y),c.addScaledVector(o,es.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return gh.setScalar(0),xh.setScalar(0),_h.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,i),_h.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(gh,r.x),a.addScaledVector(xh,r.y),a.addScaledVector(_h,r.z),a}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Qi.subVectors(e,t),pi.cross(Qi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),pi.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ur.subVectors(s,i),Nr.subVectors(r,i),dh.subVectors(e,i);let c=Ur.dot(dh),l=Nr.dot(dh);if(c<=0&&l<=0)return t.copy(i);ph.subVectors(e,s);let h=Ur.dot(ph),f=Nr.dot(ph);if(h>=0&&f<=h)return t.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Ur,a);mh.subVectors(e,r);let u=Ur.dot(mh),p=Nr.dot(mh);if(p>=0&&u<=p)return t.copy(r);let x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Nr,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return df.subVectors(r,s),o=(f-h)/(f-h+(u-p)),t.copy(s).addScaledVector(df,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(Ur,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},za={h:0,s:0,l:0};function vh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=ft.workingColorSpace){if(e=su(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=vh(a,r,e+1/3),this.g=vh(a,r,e),this.b=vh(a,r,e-1/3)}return ft.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let i=Cd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return ft.workingToColorSpace(mn.copy(this),e),Math.round(st(mn.r*255,0,255))*65536+Math.round(st(mn.g*255,0,255))*256+Math.round(st(mn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.workingToColorSpace(mn.copy(this),t);let i=mn.r,s=mn.g,r=mn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=on){ft.workingToColorSpace(mn.copy(this),e);let t=mn.r,i=mn.g,s=mn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(za);let i=Bo(vs.h,za.h,t),s=Bo(vs.s,za.s,t),r=Bo(vs.l,za.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Fe;Fe.NAMES=Cd;var h0=0,bi=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:h0++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=Xs,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=lc,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==cc&&(i.blendSrc=this.blendSrc),this.blendDst!==lc&&(i.blendDst=this.blendDst),this.blendEquation!==bs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Dt=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new k,Va=new pe,u0=0,Tt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:u0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fc&&(e.usage=this.usage),e}};var Js=class extends Tt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Xo=class extends Tt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ze=class extends Tt{constructor(e,t,i){super(new Float32Array(e),t,i)}},f0=0,Kn=new Ke,yh=new Lt,Fr=new k,On=new vi,Co=new vi,tn=new k,ut=class n extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ru(e)?Xo:Js)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return yh.lookAt(e),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ze(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];On.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Co.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(On.min,Co.min),On.expandByPoint(tn),tn.addVectors(On.max,Co.max),On.expandByPoint(tn)):(On.expandByPoint(Co.min),On.expandByPoint(Co.max))}On.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)tn.fromBufferAttribute(o,l),c&&(Fr.fromBufferAttribute(e,l),tn.add(Fr)),s=Math.max(s,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Tt(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new k,c[C]=new k;let l=new k,h=new k,f=new k,d=new pe,u=new pe,p=new pe,x=new k,g=new k;function m(C,w,S){l.fromBufferAttribute(i,C),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,S),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,w),p.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let O=1/(u.x*p.y-p.x*u.y);isFinite(O)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(O),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(O),o[C].add(x),o[w].add(x),o[S].add(x),c[C].add(g),c[w].add(g),c[S].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let C=0,w=v.length;C<w;++C){let S=v[C],O=S.start,R=S.count;for(let T=O,E=O+R;T<E;T+=3)m(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let _=new k,y=new k,b=new k,M=new k;function I(C){b.fromBufferAttribute(s,C),M.copy(b);let w=o[C];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),y.crossVectors(M,w);let O=y.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,O)}for(let C=0,w=v.length;C<w;++C){let S=v[C],O=S.start,R=S.count;for(let T=O,E=O+R;T<E;T+=3)I(e.getX(T+0)),I(e.getX(T+1)),I(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Tt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new Tt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=e(d,i);c.push(u)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},pf=new Ke,Gs=new Zs,Ga=new yi,mf=new k,Ha=new k,Wa=new k,Xa=new k,bh=new k,qa=new k,gf=new k,Ya=new k,yt=class extends Lt{constructor(e=new ut,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){qa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(bh.fromBufferAttribute(f,e),a?qa.addScaledVector(bh,h):qa.addScaledVector(bh.sub(t),h))}t.add(qa)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ga.copy(i.boundingSphere),Ga.applyMatrix4(r),Gs.copy(e.ray).recast(e.near),!(Ga.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(Ga,mf)===null||Gs.origin.distanceToSquared(mf)>(e.far-e.near)**2))&&(pf.copy(r).invert(),Gs.copy(e.ray).applyMatrix4(pf),!(i.boundingBox!==null&&Gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,b=_;y<b;y+=3){let M=o.getX(y),I=o.getX(y+1),C=o.getX(y+2);s=Za(this,m,e,i,l,h,f,M,I,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=Za(this,a,e,i,l,h,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,b=_;y<b;y+=3){let M=y,I=y+1,C=y+2;s=Za(this,m,e,i,l,h,f,M,I,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=Za(this,a,e,i,l,h,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function d0(n,e,t,i,s,r,a,o){let c;if(e.side===ln?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===zn,o),c===null)return null;Ya.copy(o),Ya.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ya);return l<t.near||l>t.far?null:{distance:l,point:Ya.clone(),object:n}}function Za(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Ha),n.getVertexPosition(c,Wa),n.getVertexPosition(l,Xa);let h=d0(n,e,t,i,Ha,Wa,Xa,gf);if(h){let f=new k;ts.getBarycoord(gf,Ha,Wa,Xa,f),s&&(h.uv=ts.getInterpolatedAttribute(s,o,c,l,f,new pe)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,c,l,f,new pe)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};ts.getNormal(Ha,Wa,Xa,d.normal),h.face=d,h.barycoord=f}return h}var rt=class n extends ut{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(h,3)),this.setAttribute("uv",new Ze(f,2));function p(x,g,m,v,_,y,b,M,I,C,w){let S=y/I,O=b/C,R=y/2,T=b/2,E=M/2,L=I+1,P=C+1,B=0,U=0,z=new k;for(let V=0;V<P;V++){let J=V*O-T;for(let K=0;K<L;K++){let ue=K*S-R;z[x]=ue*v,z[g]=J*_,z[m]=E,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=M>0?1:-1,h.push(z.x,z.y,z.z),f.push(K/I),f.push(1-V/C),B+=1}}for(let V=0;V<C;V++)for(let J=0;J<I;J++){let K=d+J+L*V,ue=d+J+L*(V+1),Ee=d+(J+1)+L*(V+1),Re=d+(J+1)+L*V;c.push(K,ue,Re),c.push(ue,Ee,Re),U+=6}o.addGroup(u,U,w),u+=U,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ur(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=ur(n[t]);for(let s in i)e[s]=i[s]}return e}function p0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}var Il={clone:ur,merge:_n},m0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$t=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m0,this.fragmentShader=g0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=p0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},qo=class extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ys=new k,xf=new pe,_f=new pe,jt=class extends qo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yr*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,xf,_f),t.subVectors(_f,xf)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Br=-90,Or=1,gc=class extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jt(Br,Or,e,t);s.layers=this.layers,this.add(s);let r=new jt(Br,Or,e,t);r.layers=this.layers,this.add(r);let a=new jt(Br,Or,e,t);a.layers=this.layers,this.add(a);let o=new jt(Br,Or,e,t);o.layers=this.layers,this.add(o);let c=new jt(Br,Or,e,t);c.layers=this.layers,this.add(c);let l=new jt(Br,Or,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Go)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yo=class extends an{constructor(e=[],t=lr,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xc=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rt(5,5,5),r=new $t({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:as});r.uniforms.tEquirect.value=t;let a=new yt(s,r),o=t.minFilter;return t.minFilter===Es&&(t.minFilter=Sn),new gc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},kn=class extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var js=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Fe(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},$s=class extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fc,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new k,Kr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ms=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kr,Ro=new k,zr=new k,Vr=new k,Gr=new pe,Io=new pe,Rd=new Ke,Ja=new k,Po=new k,ja=new k,vf=new pe,Mh=new pe,yf=new pe,Ks=class extends Lt{constructor(e=new Ms){if(super(),this.isSprite=!0,this.type="Sprite",kr===void 0){kr=new ut;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Zo(t,5);kr.setIndex([0,1,2,0,2,3]),kr.setAttribute("position",new Kr(i,3,0,!1)),kr.setAttribute("uv",new Kr(i,2,3,!1))}this.geometry=kr,this.material=e,this.center=new pe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),Rd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-Vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;$a(Ja.set(-.5,-.5,0),Vr,a,zr,s,r),$a(Po.set(.5,-.5,0),Vr,a,zr,s,r),$a(ja.set(.5,.5,0),Vr,a,zr,s,r),vf.set(0,0),Mh.set(1,0),yf.set(1,1);let o=e.ray.intersectTriangle(Ja,Po,ja,!1,Ro);if(o===null&&($a(Po.set(-.5,.5,0),Vr,a,zr,s,r),Mh.set(0,1),o=e.ray.intersectTriangle(Ja,ja,Po,!1,Ro),o===null))return;let c=e.ray.origin.distanceTo(Ro);c<e.near||c>e.far||t.push({distance:c,point:Ro.clone(),uv:ts.getInterpolation(Ro,Ja,Po,ja,vf,Mh,yf,new pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function $a(n,e,t,i,s,r){Gr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Io.x=r*Gr.x-s*Gr.y,Io.y=s*Gr.x+r*Gr.y):Io.copy(Gr),n.copy(e),n.x+=Io.x,n.y+=Io.y,n.applyMatrix4(Rd)}var bf=new k,Mf=new nt,Sf=new nt,_0=new k,wf=new Ke,Ka=new k,Sh=new yi,Tf=new Ke,wh=new Zs,Ii=class extends yt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ph,this.bindMatrix=new Ke,this.bindMatrixInverse=new Ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ka),this.boundingBox.expandByPoint(Ka)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ka),this.boundingSphere.expandByPoint(Ka)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sh.copy(this.boundingSphere),Sh.applyMatrix4(s),e.ray.intersectsSphere(Sh)!==!1&&(Tf.copy(s).invert(),wh.copy(e.ray).applyMatrix4(Tf),!(this.boundingBox!==null&&wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===md?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Mf.fromBufferAttribute(s.attributes.skinIndex,e),Sf.fromBufferAttribute(s.attributes.skinWeight,e),bf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Sf.getComponent(r);if(a!==0){let o=Mf.getComponent(r);wf.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(_0.copy(bf).applyMatrix4(wf),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},xn=class extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qs=class extends an{constructor(e=null,t=1,i=1,s,r,a,o,c,l=gn,h=gn,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ef=new Ke,v0=new Ke,ss=class n{constructor(e=[],t=[]){this.uuid=xi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:v0;Ef.multiplyMatrices(o,t[r]),Ef.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Qs(t,e,e,Wn,ni);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new xn),this.bones.push(a),this.boneInverses.push(new Ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Qr=class extends Tt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new Ke,Af=new Ke,Qa=[],Cf=new vi,y0=new Ke,Lo=new yt,Do=new yi,rs=class extends yt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,y0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Cf.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(Cf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Hr),Do.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(i),e.ray.intersectsSphere(Do)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),Af.multiplyMatrices(i,Hr),Lo.matrixWorld=Af,Lo.raycast(e,Qa);for(let a=0,o=Qa.length;a<o;a++){let c=Qa[a];c.instanceId=r,c.object=this,t.push(c)}Qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,jc,ni));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Th=new k,b0=new k,M0=new tt,Qn=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Th.subVectors(i,t).cross(b0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Th),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M0.getNormalMatrix(e),s=this.coplanarPoint(Th).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hs=new yi,S0=new pe(.5,.5),ec=new k,eo=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(l-a,u-h,m-p,b-v).normalize(),s[1].setComponents(l+a,u+h,m+p,b+v).normalize(),s[2].setComponents(l+o,u+f,m+x,b+_).normalize(),s[3].setComponents(l-o,u-f,m-x,b-_).normalize(),i)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,u-d,m-g,b-y).normalize();else if(s[4].setComponents(l-c,u-d,m-g,b-y).normalize(),t===gi)s[5].setComponents(l+c,u+d,m+g,b+y).normalize();else if(t===Go)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(e){Hs.center.set(0,0,0);let t=S0.distanceTo(e.center);return Hs.radius=.7071067811865476+t,Hs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ec.x=s.normal.x>0?e.max.x:e.min.x,ec.y=s.normal.y>0?e.max.y:e.min.y,ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ss=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rf=new Ke,Fh=new Zs,tc=new yi,nc=new k,er=class extends Lt{constructor(e=new ut,t=new Ss){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;Rf.copy(s).invert(),Fh.copy(e.ray).applyMatrix4(Rf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,x=u;p<x;p++){let g=l.getX(p);nc.fromBufferAttribute(f,g),If(nc,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,x=u;p<x;p++)nc.fromBufferAttribute(f,p),If(nc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function If(n,e,t,i,s,r,a){let o=Fh.distanceSqToPoint(n);if(o<t){let c=new k;Fh.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Jo=class extends an{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},tr=class extends an{constructor(e,t,i=As,s,r,a,o=gn,c=gn,l,h=qr,f=1){if(h!==qr&&h!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},jo=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yt=class n extends ut{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new k,h=new pe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=i+f/t*s;l.x=e*Math.cos(u),l.y=e*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(o,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cn=class n extends ut{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(u,2));function v(){let y=new k,b=new k,M=0,I=(t-e)/i;for(let C=0;C<=r;C++){let w=[],S=C/r,O=S*(t-e)+e;for(let R=0;R<=s;R++){let T=R/s,E=T*c+o,L=Math.sin(E),P=Math.cos(E);b.x=O*L,b.y=-S*i+g,b.z=O*P,f.push(b.x,b.y,b.z),y.set(L,I,P).normalize(),d.push(y.x,y.y,y.z),u.push(T,1-S),w.push(p++)}x.push(w)}for(let C=0;C<s;C++)for(let w=0;w<r;w++){let S=x[w][C],O=x[w+1][C],R=x[w+1][C+1],T=x[w][C+1];(e>0||w!==0)&&(h.push(S,O,T),M+=3),(t>0||w!==r-1)&&(h.push(O,R,T),M+=3)}l.addGroup(m,M,0),m+=M}function _(y){let b=p,M=new pe,I=new k,C=0,w=y===!0?e:t,S=y===!0?1:-1;for(let R=1;R<=s;R++)f.push(0,g*S,0),d.push(0,S,0),u.push(.5,.5),p++;let O=p;for(let R=0;R<=s;R++){let E=R/s*c+o,L=Math.cos(E),P=Math.sin(E);I.x=w*P,I.y=g*S,I.z=w*L,f.push(I.x,I.y,I.z),d.push(0,S,0),M.x=L*.5+.5,M.y=P*.5*S+.5,u.push(M.x,M.y),p++}for(let R=0;R<s;R++){let T=b+R,E=O+R;y===!0?h.push(E,E+1,T):h.push(E+1,E,T),C+=3}l.addGroup(m,C,y===!0?1:2),m+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var _c=class n extends ut{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(r.slice(),3)),this.setAttribute("uv",new Ze(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,y=new k,b=new k;for(let M=0;M<t.length;M+=3)u(t[M+0],_),u(t[M+1],y),u(t[M+2],b),c(_,y,b,v)}function c(v,_,y,b){let M=b+1,I=[];for(let C=0;C<=M;C++){I[C]=[];let w=v.clone().lerp(y,C/M),S=_.clone().lerp(y,C/M),O=M-C;for(let R=0;R<=O;R++)R===0&&C===M?I[C][R]=w:I[C][R]=w.clone().lerp(S,R/O)}for(let C=0;C<M;C++)for(let w=0;w<2*(M-C)-1;w++){let S=Math.floor(w/2);w%2===0?(d(I[C][S+1]),d(I[C+1][S]),d(I[C][S])):(d(I[C][S+1]),d(I[C+1][S+1]),d(I[C+1][S]))}}function l(v){let _=new k;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;a.push(y,1-b)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],b=a[v+4],M=Math.max(_,y,b),I=Math.min(_,y,b);M>.9&&I<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,_){let y=v*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function p(){let v=new k,_=new k,y=new k,b=new k,M=new pe,I=new pe,C=new pe;for(let w=0,S=0;w<r.length;w+=9,S+=6){v.set(r[w+0],r[w+1],r[w+2]),_.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),M.set(a[S+0],a[S+1]),I.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),b.copy(v).add(_).add(y).divideScalar(3);let O=g(b);x(M,S+0,v,O),x(I,S+2,_,O),x(C,S+4,y,O)}}function x(v,_,y,b){b<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,s=[],r=[],a=[],o=new k,c=new Ke;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(st(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(st(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},to=class extends Vn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new pe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends to{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function au(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ic=new k,Eh=new au,Ah=new au,Ch=new au,yc=class extends Vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new k){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ic.subVectors(s[0],s[1]).add(s[0]),l=ic);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ic.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ic),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Eh.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,x,g),Ah.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,x,g),Ch.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Eh.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ah.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ch.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Eh.calc(c),Ah.calc(c),Ch.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function w0(n,e){let t=1-n;return t*t*e}function T0(n,e){return 2*(1-n)*n*e}function E0(n,e){return n*n*e}function Oo(n,e,t,i){return w0(n,e)+T0(n,t)+E0(n,i)}function A0(n,e){let t=1-n;return t*t*t*e}function C0(n,e){let t=1-n;return 3*t*t*n*e}function R0(n,e){return 3*(1-n)*n*n*e}function I0(n,e){return n*n*n*e}function ko(n,e,t,i,s){return A0(n,e)+C0(n,t)+R0(n,i)+I0(n,s)}var $o=class extends Vn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends Vn{constructor(e=new k,t=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ko(e,s.x,r.x,a.x,o.x),ko(e,s.y,r.y,a.y,o.y),ko(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends Vn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Vn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nr=class extends Vn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Oo(e,s.x,r.x,a.x),Oo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},os=class extends Vn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Oo(e,s.x,r.x,a.x),Oo(e,s.y,r.y,a.y),Oo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Pf(o,c.x,l.x,h.x,f.x),Pf(o,c.y,l.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:yc,CubicBezierCurve:$o,CubicBezierCurve3:bc,EllipseCurve:to,LineCurve:Ko,LineCurve3:Mc,QuadraticBezierCurve:nr,QuadraticBezierCurve3:os,SplineCurve:Qo}),wc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Sc[s.type]().fromJSON(s))}return this}},ir=class extends wc{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Ko(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new nr(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new $o(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Qo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new to(e,t,i,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pi=class extends ir{constructor(e){super(e),this.uuid=xi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ir().fromJSON(s))}return this}};function P0(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Id(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=F0(n,e,r,t)),n.length>80*t){o=1/0,c=1/0;let h=-1/0,f=-1/0;for(let d=t;d<s;d+=t){let u=n[d],p=n[d+1];u<o&&(o=u),p<c&&(c=p),u>h&&(h=u),p>f&&(f=p)}l=Math.max(h-o,f-c),l=l!==0?32767/l:0}return ea(r,a,t,o,c,l,0),a}function Id(n,e,t,i,s){let r;if(s===Y0(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Lf(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Lf(a/i|0,n[a],n[a+1],r);return r&&no(r,r.next)&&(na(r),r=r.next),r}function sr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(no(t,t.next)||Bt(t.prev,t,t.next)===0)){if(na(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ea(n,e,t,i,s,r,a){if(!n)return;!a&&r&&V0(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?D0(n,i,s,r):L0(n)){e.push(c.i,n.i,l.i),na(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=U0(sr(n),e),ea(n,e,t,i,s,r,2)):a===2&&N0(n,e,t,i,s,r):ea(sr(n),e,t,i,s,r,1);break}}}function L0(n){let e=n.prev,t=n,i=n.next;if(Bt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),f=Math.min(o,c,l),d=Math.max(s,r,a),u=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&No(s,o,r,c,a,l,p.x,p.y)&&Bt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function D0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Bt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,c,l),p=Math.min(h,f,d),x=Math.max(o,c,l),g=Math.max(h,f,d),m=Bh(u,p,e,t,i),v=Bh(x,g,e,t,i),_=n.prevZ,y=n.nextZ;for(;_&&_.z>=m&&y&&y.z<=v;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&No(o,h,c,f,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=u&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&No(o,h,c,f,l,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=m;){if(_.x>=u&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==a&&No(o,h,c,f,l,d,_.x,_.y)&&Bt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&No(o,h,c,f,l,d,y.x,y.y)&&Bt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function U0(n,e){let t=n;do{let i=t.prev,s=t.next.next;!no(i,s)&&Ld(i,t,t.next,s)&&ta(i,s)&&ta(s,i)&&(e.push(i.i,t.i,s.i),na(t),na(t.next),t=n=s),t=t.next}while(t!==n);return sr(t)}function N0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&W0(a,o)){let c=Dd(a,o);a=sr(a,a.next),c=sr(c,c.next),ea(a,e,t,i,s,r,0),ea(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function F0(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Id(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(H0(l))}s.sort(B0);for(let r=0;r<s.length;r++)t=O0(s[r],t);return t}function B0(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function O0(n,e){let t=k0(n,e);if(!t)return e;let i=Dd(t,n);return sr(i,i.next),sr(t,t.next)}function k0(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(no(n,t))return t;do{if(no(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Pd(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);ta(t,n)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&z0(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function z0(n,e){return Bt(n.prev,n,e.prev)<0&&Bt(e.next,n,n.next)<0}function V0(n,e,t,i){let s=n;do s.z===0&&(s.z=Bh(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,G0(s)}function G0(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Bh(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function H0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Pd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function No(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Pd(n,e,t,i,s,r,a,o)}function W0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!X0(n,e)&&(ta(n,e)&&ta(e,n)&&q0(n,e)&&(Bt(n.prev,n,e.prev)||Bt(n,e.prev,e))||no(n,e)&&Bt(n.prev,n,n.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function no(n,e){return n.x===e.x&&n.y===e.y}function Ld(n,e,t,i){let s=rc(Bt(n,e,t)),r=rc(Bt(n,e,i)),a=rc(Bt(t,i,n)),o=rc(Bt(t,i,e));return!!(s!==r&&a!==o||s===0&&sc(n,t,e)||r===0&&sc(n,i,e)||a===0&&sc(t,n,i)||o===0&&sc(t,e,i))}function sc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function rc(n){return n>0?1:n<0?-1:0}function X0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ld(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ta(n,e){return Bt(n.prev,n,n.next)<0?Bt(n,e,n.next)>=0&&Bt(n,n.prev,e)>=0:Bt(n,e,n.prev)<0||Bt(n,n.next,e)<0}function q0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Dd(n,e){let t=Oh(n.i,n.x,n.y),i=Oh(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lf(n,e,t,i){let s=Oh(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function na(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Oh(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Y0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var kh=class{static triangulate(e,t,i=2){return P0(e,t,i)}},Ri=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Df(e),Uf(i,e);let a=e.length;t.forEach(Df);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Uf(i,t[c]);let o=kh.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Df(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Uf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ia=class n extends ut{constructor(e=new Pi([new pe(.5,.5),new pe(-.5,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ze(s,3)),this.setAttribute("uv",new Ze(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:Z0,_,y=!1,b,M,I,C;m&&(_=m.getSpacedPoints(h),y=!0,d=!1,b=m.computeFrenetFrames(h,!1),M=new k,I=new k,C=new k),d||(g=0,u=0,p=0,x=0);let w=o.extractPoints(l),S=w.shape,O=w.holes;if(!Ri.isClockWise(S)){S=S.reverse();for(let j=0,X=O.length;j<X;j++){let H=O[j];Ri.isClockWise(H)&&(O[j]=H.reverse())}}function T(j){let H=10000000000000001e-36,Y=j[0];for(let he=1;he<=j.length;he++){let te=he%j.length,oe=j[te],ge=oe.x-Y.x,be=oe.y-Y.y,F=ge*ge+be*be,A=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(Y.x),Math.abs(Y.y)),q=H*A*A;if(F<=q){j.splice(te,1),he--;continue}Y=oe}}T(S),O.forEach(T);let E=O.length,L=S;for(let j=0;j<E;j++){let X=O[j];S=S.concat(X)}function P(j,X,H){return X||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(X,H)}let B=S.length;function U(j,X,H){let Y,he,te,oe=j.x-X.x,ge=j.y-X.y,be=H.x-j.x,F=H.y-j.y,A=oe*oe+ge*ge,q=oe*F-ge*be;if(Math.abs(q)>Number.EPSILON){let ee=Math.sqrt(A),fe=Math.sqrt(be*be+F*F),ie=X.x-ge/ee,Le=X.y+oe/ee,me=H.x-F/fe,Te=H.y+be/fe,Ie=((me-ie)*F-(Te-Le)*be)/(oe*F-ge*be);Y=ie+oe*Ie-j.x,he=Le+ge*Ie-j.y;let ye=Y*Y+he*he;if(ye<=2)return new pe(Y,he);te=Math.sqrt(ye/2)}else{let ee=!1;oe>Number.EPSILON?be>Number.EPSILON&&(ee=!0):oe<-Number.EPSILON?be<-Number.EPSILON&&(ee=!0):Math.sign(ge)===Math.sign(F)&&(ee=!0),ee?(Y=-ge,he=oe,te=Math.sqrt(A)):(Y=oe,he=ge,te=Math.sqrt(A/2))}return new pe(Y/te,he/te)}let z=[];for(let j=0,X=L.length,H=X-1,Y=j+1;j<X;j++,H++,Y++)H===X&&(H=0),Y===X&&(Y=0),z[j]=U(L[j],L[H],L[Y]);let V=[],J,K=z.concat();for(let j=0,X=E;j<X;j++){let H=O[j];J=[];for(let Y=0,he=H.length,te=he-1,oe=Y+1;Y<he;Y++,te++,oe++)te===he&&(te=0),oe===he&&(oe=0),J[Y]=U(H[Y],H[te],H[oe]);V.push(J),K=K.concat(J)}let ue;if(g===0)ue=Ri.triangulateShape(L,O);else{let j=[],X=[];for(let H=0;H<g;H++){let Y=H/g,he=u*Math.cos(Y*Math.PI/2),te=p*Math.sin(Y*Math.PI/2)+x;for(let oe=0,ge=L.length;oe<ge;oe++){let be=P(L[oe],z[oe],te);ne(be.x,be.y,-he),Y===0&&j.push(be)}for(let oe=0,ge=E;oe<ge;oe++){let be=O[oe];J=V[oe];let F=[];for(let A=0,q=be.length;A<q;A++){let ee=P(be[A],J[A],te);ne(ee.x,ee.y,-he),Y===0&&F.push(ee)}Y===0&&X.push(F)}}ue=Ri.triangulateShape(j,X)}let Ee=ue.length,Re=p+x;for(let j=0;j<B;j++){let X=d?P(S[j],K[j],Re):S[j];y?(I.copy(b.normals[0]).multiplyScalar(X.x),M.copy(b.binormals[0]).multiplyScalar(X.y),C.copy(_[0]).add(I).add(M),ne(C.x,C.y,C.z)):ne(X.x,X.y,0)}for(let j=1;j<=h;j++)for(let X=0;X<B;X++){let H=d?P(S[X],K[X],Re):S[X];y?(I.copy(b.normals[j]).multiplyScalar(H.x),M.copy(b.binormals[j]).multiplyScalar(H.y),C.copy(_[j]).add(I).add(M),ne(C.x,C.y,C.z)):ne(H.x,H.y,f/h*j)}for(let j=g-1;j>=0;j--){let X=j/g,H=u*Math.cos(X*Math.PI/2),Y=p*Math.sin(X*Math.PI/2)+x;for(let he=0,te=L.length;he<te;he++){let oe=P(L[he],z[he],Y);ne(oe.x,oe.y,f+H)}for(let he=0,te=O.length;he<te;he++){let oe=O[he];J=V[he];for(let ge=0,be=oe.length;ge<be;ge++){let F=P(oe[ge],J[ge],Y);y?ne(F.x,F.y+_[h-1].y,_[h-1].x+H):ne(F.x,F.y,f+H)}}}Q(),se();function Q(){let j=s.length/3;if(d){let X=0,H=B*X;for(let Y=0;Y<Ee;Y++){let he=ue[Y];ce(he[2]+H,he[1]+H,he[0]+H)}X=h+g*2,H=B*X;for(let Y=0;Y<Ee;Y++){let he=ue[Y];ce(he[0]+H,he[1]+H,he[2]+H)}}else{for(let X=0;X<Ee;X++){let H=ue[X];ce(H[2],H[1],H[0])}for(let X=0;X<Ee;X++){let H=ue[X];ce(H[0]+B*h,H[1]+B*h,H[2]+B*h)}}i.addGroup(j,s.length/3-j,0)}function se(){let j=s.length/3,X=0;G(L,X),X+=L.length;for(let H=0,Y=O.length;H<Y;H++){let he=O[H];G(he,X),X+=he.length}i.addGroup(j,s.length/3-j,1)}function G(j,X){let H=j.length;for(;--H>=0;){let Y=H,he=H-1;he<0&&(he=j.length-1);for(let te=0,oe=h+g*2;te<oe;te++){let ge=B*te,be=B*(te+1),F=X+Y+ge,A=X+he+ge,q=X+he+be,ee=X+Y+be;_e(F,A,q,ee)}}}function ne(j,X,H){c.push(j),c.push(X),c.push(H)}function ce(j,X,H){le(j),le(X),le(H);let Y=s.length/3,he=v.generateTopUV(i,s,Y-3,Y-2,Y-1);N(he[0]),N(he[1]),N(he[2])}function _e(j,X,H,Y){le(j),le(X),le(Y),le(X),le(H),le(Y);let he=s.length/3,te=v.generateSideWallUV(i,s,he-6,he-3,he-2,he-1);N(te[0]),N(te[1]),N(te[3]),N(te[1]),N(te[2]),N(te[3])}function le(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function N(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return J0(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sc[s.type]().fromJSON(s)),new n(i,e.options)}},Z0={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new pe(r,a),new pe(o,c),new pe(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],f=e[i*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new pe(a,1-c),new pe(l,1-f),new pe(d,1-p),new pe(x,1-m)]:[new pe(o,1-c),new pe(h,1-f),new pe(u,1-p),new pe(g,1-m)]}};function J0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rr=class n extends ut{constructor(e=[new pe(0,-.5),new pe(.5,0),new pe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=st(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,f=new k,d=new pe,u=new k,p=new k,x=new k,g=0,m=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[v+1].x-e[v].x,m=e[v+1].y-e[v].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),c.push(u.x,u.y,u.z),x.copy(p)}for(let v=0;v<=t;v++){let _=i+v*h*s,y=Math.sin(_),b=Math.cos(_);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*y,f.y=e[M].y,f.z=e[M].x*b,a.push(f.x,f.y,f.z),d.x=v/t,d.y=M/(e.length-1),o.push(d.x,d.y);let I=c[3*M+0]*y,C=c[3*M+1],w=c[3*M+0]*b;l.push(I,C,w)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let y=_+v*e.length,b=y,M=y+e.length,I=y+e.length+1,C=y+1;r.push(b,M,C),r.push(I,C,M)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("uv",new Ze(o,2)),this.setAttribute("normal",new Ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},ei=class n extends _c{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},nn=class n extends ut{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=e/o,d=t/c,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let _=0;_<l;_++){let y=_*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let v=0;v<o;v++){let _=v+l*m,y=v+l*(m+1),b=v+1+l*(m+1),M=v+1+l*m;u.push(_,y,M),u.push(y,b,M)}this.setIndex(u),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var sa=class n extends ut{constructor(e=new Pi([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2));function l(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,p=d.holes;Ri.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,m=p.length;g<m;g++){let v=p[g];Ri.isClockWise(v)===!0&&(p[g]=v.reverse())}let x=Ri.triangulateShape(u,p);for(let g=0,m=p.length;g<m;g++){let v=p[g];u=u.concat(v)}for(let g=0,m=u.length;g<m;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let g=0,m=x.length;g<m;g++){let v=x[g],_=v[0]+f,y=v[1]+f,b=v[2]+f;i.push(_,y,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return j0(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function j0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Li=class n extends ut{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,d=new k,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=0;m===0&&a===0?y=.5/t:m===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let M=b/t;f.x=-e*Math.cos(s+M*r)*Math.sin(a+_*o),f.y=e*Math.cos(a+_*o),f.z=e*Math.sin(s+M*r)*Math.sin(a+_*o),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(M+y,1-_),v.push(l++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<t;v++){let _=h[m][v+1],y=h[m][v],b=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&u.push(_,y,M),(m!==i-1||c<Math.PI)&&u.push(y,b,M)}this.setIndex(u),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(x,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rn=class n extends ut{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new k,f=new k,d=new k;for(let u=0;u<=i;u++)for(let p=0;p<=s;p++){let x=p/s*r,g=u/i*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),o.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=s;p++){let x=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,v=(s+1)*u+p;a.push(x,g,v),a.push(g,m,v)}this.setIndex(a),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var or=class n extends ut{constructor(e=new os(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new pe,h=new k,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(u,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),v(),m()}function g(_){h=e.getPointAt(_/t,h);let y=a.normals[_],b=a.binormals[_];for(let M=0;M<=s;M++){let I=M/s*Math.PI*2,C=Math.sin(I),w=-Math.cos(I);c.x=w*y.x+C*b.x,c.y=w*y.y+C*b.y,c.z=w*y.z+C*b.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),I=(s+1)*_+y,C=(s+1)*(_-1)+y;p.push(b,M,C),p.push(M,I,C)}}function v(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ct=class extends bi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var sn=class extends bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=la,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},io=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function oc(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends ar{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lh,endingEnd:Lh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dh:r=e,o=2*t-i;break;case Uh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Dh:a=e,c=2*i-t;break;case Uh:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-u)*g+(1.5+u)*x+.5*p,y=u*g-u*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[l+b]+_*a[c+b]+y*a[f+b];return r}},Ac=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},Cc=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Gn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oc(t,this.TimeBufferType),this.values=oc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:oc(e.times,Array),values:oc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zo:t=this.InterpolantFactoryMethodDiscrete;break;case uc:t=this.InterpolantFactoryMethodLinear;break;case ac:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zo;case this.InterpolantFactoryMethodLinear:return uc;case this.InterpolantFactoryMethodSmooth:return ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&$0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ac,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[d+p]||x!==t[u+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)t[d+u]=t[f+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=uc;var ws=class extends Gn{constructor(e,t,i){super(e,t,i)}};ws.prototype.ValueTypeName="bool";ws.prototype.ValueBufferType=Array;ws.prototype.DefaultInterpolation=zo;ws.prototype.InterpolantFactoryMethodLinear=void 0;ws.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Rc.prototype.ValueTypeName="color";var Ic=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="number";var Pc=class extends ar{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)_i.slerpFlat(r,0,a,l-o,a,l,c);return r}},ra=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Gn{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=zo;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Gn{constructor(e,t,i,s){super(e,t,i,s)}};Lc.prototype.ValueTypeName="vector";var Dc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ud=new Dc,Uc=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=class extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},oa=class extends so{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Rh=new Ke,Nf=new k,Ff=new k,Nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Nf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nf),Ff.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ff),t.updateMatrixWorld(),Rh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Rh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Bf=new Ke,Uo=new k,Ih=new k,zh=class extends Nc{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pe(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Uo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Uo),Ih.copy(i.position),Ih.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ih),i.updateMatrixWorld(),s.makeTranslation(-Uo.x,-Uo.y,-Uo.z),Bf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bf,i.coordinateSystem,i.reversedDepth)}},aa=class extends so{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new zh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cr=class extends qo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vh=class extends Nc{constructor(){super(new cr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ro=class extends so{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Vh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fc=class extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cu="\\[\\]\\.:\\/",K0=new RegExp("["+cu+"]","g"),lu="[^"+cu+"]",Q0="[^"+cu.replace("\\.","")+"]",e1=/((?:WC+[\/:])*)/.source.replace("WC",lu),t1=/(WCOD+)?/.source.replace("WCOD",Q0),n1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lu),i1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lu),s1=new RegExp("^"+e1+t1+n1+i1+"$"),r1=["material","materials","bones","map"],Gh=class{constructor(e,t,i){let s=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(K0,"")}static parseTrackName(e){let t=s1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);r1.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Gh;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ov=new Float32Array(1);var Of=new Ke,ca=class{constructor(e,t,i=0,s=1/0){this.ray=new Zs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Of.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(e,t=!0,i=[]){return Hh(e,this,i,t),i.sort(kf),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Hh(e[s],this,i,t);return i.sort(kf),i}};function kf(n,e){return n.distance-e.distance}function Hh(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Hh(r[a],e,t,!0)}}function hu(n,e,t,i){let s=o1(i);switch(t){case Qh:return n*e;case jc:return n*e/s.components*s.byteLength;case $c:return n*e/s.components*s.byteLength;case tu:return n*e*2/s.components*s.byteLength;case Kc:return n*e*2/s.components*s.byteLength;case eu:return n*e*3/s.components*s.byteLength;case Wn:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case fa:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(n,16)*Math.max(e,8)/4;case el:case nl:return Math.max(n,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case _l:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case yl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case bl:case Ml:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case Tl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case El:case Al:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function o1(n){switch(n){case Hn:case Jh:return{byteLength:1,components:1};case ao:case jh:case Ui:return{byteLength:2,components:1};case Zc:case Jc:return{byteLength:2,components:4};case As:case Yc:case ni:return{byteLength:4,components:1};case $h:case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function sp(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function u1(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,b1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T1=`#ifdef USE_IRIDESCENCE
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
#endif`,E1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,F1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,B1=`vec3 transformedNormal = objectNormal;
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
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G1="gl_FragColor = linearToOutputTexel( gl_FragColor );",H1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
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
#endif`,J1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ng=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ig=`uniform bool receiveShadow;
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
#endif`,sg=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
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
#endif`,rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#endif`,hg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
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
}`,ug=`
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eg=`#ifdef USE_MORPHNORMALS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ig=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Vg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jg=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,ex=`#ifdef USE_SKINNING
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
#endif`,tx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rx=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ox=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fx=`uniform sampler2D t2D;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`#include <common>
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
}`,_x=`#if DEPTH_PACKING == 3200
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
}`,vx=`#define DISTANCE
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
}`,yx=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,wx=`uniform vec3 diffuse;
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
}`,Tx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Ax=`#define LAMBERT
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
}`,Cx=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Ix=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Lx=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dx=`#define PHONG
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
}`,Ux=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Fx=`#define STANDARD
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
}`,Bx=`#define TOON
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
}`,Ox=`#define TOON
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
}`,kx=`uniform float size;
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
}`,zx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Gx=`uniform vec3 color;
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
}`,Hx=`uniform float rotation;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:f1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:x1,aomap_fragment:_1,aomap_pars_fragment:v1,batching_pars_vertex:y1,batching_vertex:b1,begin_vertex:M1,beginnormal_vertex:S1,bsdfs:w1,iridescence_fragment:T1,bumpmap_pars_fragment:E1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:C1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:I1,color_fragment:P1,color_pars_fragment:L1,color_pars_vertex:D1,color_vertex:U1,common:N1,cube_uv_reflection_fragment:F1,defaultnormal_vertex:B1,displacementmap_pars_vertex:O1,displacementmap_vertex:k1,emissivemap_fragment:z1,emissivemap_pars_fragment:V1,colorspace_fragment:G1,colorspace_pars_fragment:H1,envmap_fragment:W1,envmap_common_pars_fragment:X1,envmap_pars_fragment:q1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:sg,envmap_vertex:Z1,fog_vertex:J1,fog_pars_vertex:j1,fog_fragment:$1,fog_pars_fragment:K1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:eg,lights_lambert_fragment:tg,lights_lambert_pars_fragment:ng,lights_pars_begin:ig,lights_toon_fragment:rg,lights_toon_pars_fragment:og,lights_phong_fragment:ag,lights_phong_pars_fragment:cg,lights_physical_fragment:lg,lights_physical_pars_fragment:hg,lights_fragment_begin:ug,lights_fragment_maps:fg,lights_fragment_end:dg,logdepthbuf_fragment:pg,logdepthbuf_pars_fragment:mg,logdepthbuf_pars_vertex:gg,logdepthbuf_vertex:xg,map_fragment:_g,map_pars_fragment:vg,map_particle_fragment:yg,map_particle_pars_fragment:bg,metalnessmap_fragment:Mg,metalnessmap_pars_fragment:Sg,morphinstance_vertex:wg,morphcolor_vertex:Tg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Ag,morphtarget_vertex:Cg,normal_fragment_begin:Rg,normal_fragment_maps:Ig,normal_pars_fragment:Pg,normal_pars_vertex:Lg,normal_vertex:Dg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Ng,clearcoat_normal_fragment_maps:Fg,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:Og,opaque_fragment:kg,packing:zg,premultiplied_alpha_fragment:Vg,project_vertex:Gg,dithering_fragment:Hg,dithering_pars_fragment:Wg,roughnessmap_fragment:Xg,roughnessmap_pars_fragment:qg,shadowmap_pars_fragment:Yg,shadowmap_pars_vertex:Zg,shadowmap_vertex:Jg,shadowmask_pars_fragment:jg,skinbase_vertex:$g,skinning_pars_vertex:Kg,skinning_vertex:Qg,skinnormal_vertex:ex,specularmap_fragment:tx,specularmap_pars_fragment:nx,tonemapping_fragment:ix,tonemapping_pars_fragment:sx,transmission_fragment:rx,transmission_pars_fragment:ox,uv_pars_fragment:ax,uv_pars_vertex:cx,uv_vertex:lx,worldpos_vertex:hx,background_vert:ux,background_frag:fx,backgroundCube_vert:dx,backgroundCube_frag:px,cube_vert:mx,cube_frag:gx,depth_vert:xx,depth_frag:_x,distanceRGBA_vert:vx,distanceRGBA_frag:yx,equirect_vert:bx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:wx,meshbasic_vert:Tx,meshbasic_frag:Ex,meshlambert_vert:Ax,meshlambert_frag:Cx,meshmatcap_vert:Rx,meshmatcap_frag:Ix,meshnormal_vert:Px,meshnormal_frag:Lx,meshphong_vert:Dx,meshphong_frag:Ux,meshphysical_vert:Nx,meshphysical_frag:Fx,meshtoon_vert:Bx,meshtoon_frag:Ox,points_vert:kx,points_frag:zx,shadow_vert:Vx,shadow_frag:Gx,sprite_vert:Hx,sprite_frag:Wx},De={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Ni={basic:{uniforms:_n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:_n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Fe(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:_n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:_n([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:_n([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Fe(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:_n([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:_n([De.points,De.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:_n([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:_n([De.common,De.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:_n([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:_n([De.sprite,De.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:_n([De.common,De.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:_n([De.lights,De.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ni.physical={uniforms:_n([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Pl={r:0,b:0,g:0},fr=new Cn,Xx=new Ke;function qx(n,e,t,i,s,r,a){let o=new Fe(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function x(_){let y=!1,b=p(_);b===null?m(o,c):b&&b.isColor&&(m(b,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===ha)?(h===void 0&&(h=new yt(new rt(1,1,1),new $t({name:"BackgroundCubeMaterial",uniforms:ur(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),fr.copy(y.backgroundRotation),fr.x*=-1,fr.y*=-1,fr.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(fr.y*=-1,fr.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xx.makeRotationFromEuler(fr)),h.material.toneMapped=ft.getTransfer(b.colorSpace)!==vt,(f!==b||d!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new yt(new nn(2,2),new $t({name:"BackgroundMaterial",uniforms:ur(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ft.getTransfer(b.colorSpace)!==vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,y){_.getRGB(Pl,ou(n)),i.buffers.color.setClear(Pl.r,Pl.g,Pl.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),c=y,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,m(o,c)},render:x,addToRenderList:g,dispose:v}}function Yx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,O,R,T,E){let L=!1,P=f(T,R,O);r!==P&&(r=P,l(r.object)),L=u(S,T,R,E),L&&p(S,T,R,E),E!==null&&e.update(E,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,y(S,O,R,T),E!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,O,R){let T=R.wireframe===!0,E=i[S.id];E===void 0&&(E={},i[S.id]=E);let L=E[O.id];L===void 0&&(L={},E[O.id]=L);let P=L[T];return P===void 0&&(P=d(c()),L[T]=P),P}function d(S){let O=[],R=[],T=[];for(let E=0;E<t;E++)O[E]=0,R[E]=0,T[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:R,attributeDivisors:T,object:S,attributes:{},index:null}}function u(S,O,R,T){let E=r.attributes,L=O.attributes,P=0,B=R.getAttributes();for(let U in B)if(B[U].location>=0){let V=E[U],J=L[U];if(J===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),V===void 0||V.attribute!==J||J&&V.data!==J.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(S,O,R,T){let E={},L=O.attributes,P=0,B=R.getAttributes();for(let U in B)if(B[U].location>=0){let V=L[U];V===void 0&&(U==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),U==="instanceColor"&&S.instanceColor&&(V=S.instanceColor));let J={};J.attribute=V,V&&V.data&&(J.data=V.data),E[U]=J,P++}r.attributes=E,r.attributesNum=P,r.index=T}function x(){let S=r.newAttributes;for(let O=0,R=S.length;O<R;O++)S[O]=0}function g(S){m(S,0)}function m(S,O){let R=r.newAttributes,T=r.enabledAttributes,E=r.attributeDivisors;R[S]=1,T[S]===0&&(n.enableVertexAttribArray(S),T[S]=1),E[S]!==O&&(n.vertexAttribDivisor(S,O),E[S]=O)}function v(){let S=r.newAttributes,O=r.enabledAttributes;for(let R=0,T=O.length;R<T;R++)O[R]!==S[R]&&(n.disableVertexAttribArray(R),O[R]=0)}function _(S,O,R,T,E,L,P){P===!0?n.vertexAttribIPointer(S,O,R,E,L):n.vertexAttribPointer(S,O,R,T,E,L)}function y(S,O,R,T){x();let E=T.attributes,L=R.getAttributes(),P=O.defaultAttributeValues;for(let B in L){let U=L[B];if(U.location>=0){let z=E[B];if(z===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let V=z.normalized,J=z.itemSize,K=e.get(z);if(K===void 0)continue;let ue=K.buffer,Ee=K.type,Re=K.bytesPerElement,Q=Ee===n.INT||Ee===n.UNSIGNED_INT||z.gpuType===Yc;if(z.isInterleavedBufferAttribute){let se=z.data,G=se.stride,ne=z.offset;if(se.isInstancedInterleavedBuffer){for(let ce=0;ce<U.locationSize;ce++)m(U.location+ce,se.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ce=0;ce<U.locationSize;ce++)g(U.location+ce);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let ce=0;ce<U.locationSize;ce++)_(U.location+ce,J/U.locationSize,Ee,V,G*Re,(ne+J/U.locationSize*ce)*Re,Q)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<U.locationSize;se++)m(U.location+se,z.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<U.locationSize;se++)g(U.location+se);n.bindBuffer(n.ARRAY_BUFFER,ue);for(let se=0;se<U.locationSize;se++)_(U.location+se,J/U.locationSize,Ee,V,J*Re,J/U.locationSize*se*Re,Q)}}else if(P!==void 0){let V=P[B];if(V!==void 0)switch(V.length){case 2:n.vertexAttrib2fv(U.location,V);break;case 3:n.vertexAttrib3fv(U.location,V);break;case 4:n.vertexAttrib4fv(U.location,V);break;default:n.vertexAttrib1fv(U.location,V)}}}}v()}function b(){C();for(let S in i){let O=i[S];for(let R in O){let T=O[R];for(let E in T)h(T[E].object),delete T[E];delete O[R]}delete i[S]}}function M(S){if(i[S.id]===void 0)return;let O=i[S.id];for(let R in O){let T=O[R];for(let E in T)h(T[E].object),delete T[E];delete O[R]}delete i[S.id]}function I(S){for(let O in i){let R=i[O];if(R[S.id]===void 0)continue;let T=R[S.id];for(let E in T)h(T[E].object),delete T[E];delete R[S.id]}}function C(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Zx(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];t.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)a(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];t.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Jx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Wn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let C=I===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Hn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ni&&!C)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function jx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Qn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let v=r?0:i,_=v*4,y=m.clippingState||null;c.value=y,y=h(p,d,_,u);for(let b=0;b!==_;++b)y[b]=t[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=u;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function $x(n){let e=new WeakMap;function t(a,o){return o===Wc?a.mapping=lr:o===Xc&&(a.mapping=hr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Wc||o===Xc)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new xc(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var uo=4,Nd=[.125,.215,.35,.446,.526,.582],mr=20,uu=new cr,Fd=new Fe,fu=null,du=0,pu=0,mu=!1,pr=(1+Math.sqrt(5))/2,ho=1/pr,Bd=[new k(-pr,ho,0),new k(pr,ho,0),new k(-ho,0,pr),new k(ho,0,pr),new k(0,pr,-ho),new k(0,pr,ho),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Kx=new k,Ul=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Kx}=r;fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(fu,du,pu),this._renderer.xr.enabled=mu,e.scissorTest=!1,Ll(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===lr||e.mapping===hr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),fu=this._renderer.getRenderTarget(),du=this._renderer.getActiveCubeFace(),pu=this._renderer.getActiveMipmapLevel(),mu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Ui,format:Wn,colorSpace:Ys,depthBuffer:!1},s=Od(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Od(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qx(r)),this._blurMaterial=e2(r,e,t)}return s}_compileMaterial(e){let t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,uu)}_sceneToCubeUV(e,t,i,s,r){let c=new jt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Fd),f.toneMapping=cs,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Dt({name:"PMREM.Background",side:ln,depthWrite:!1,depthTest:!1}),g=new yt(new rt,x),m=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,m=!0):(x.color.copy(Fd),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):y===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;Ll(s,y*b,_>2?b:0,b,b),f.setRenderTarget(s),m&&f.render(g,c),f.render(e,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===lr||e.mapping===hr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ll(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,uu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bd[(s-r-1)%Bd.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new yt(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*mr-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):mr;g>mr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${mr}`);let m=[],v=0;for(let I=0;I<mr;++I){let C=I/x,w=Math.exp(-C*C/2);m.push(w),I===0?v+=w:I<g&&(v+=2*w)}for(let I=0;I<m.length;I++)m[I]=m[I]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let y=this._sizeLods[s],b=3*y*(s>_-uo?s-_+uo:0),M=4*(this._cubeSize-y);Ll(t,b,M,3*y,2*y),c.setRenderTarget(t),c.render(f,uu)}};function Qx(n){let e=[],t=[],i=[],s=n,r=n-uo+1+Nd.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-uo?c=Nd[a-n+uo-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*u),_=new Float32Array(g*p*u),y=new Float32Array(m*p*u);for(let M=0;M<u;M++){let I=M%3*2/3-1,C=M>2?0:-1,w=[I,C,0,I+2/3,C,0,I+2/3,C+1,0,I,C,0,I+2/3,C+1,0,I,C+1,0];v.set(w,x*p*M),_.set(d,g*p*M);let S=[M,M,M,M,M,M];y.set(S,m*p*M)}let b=new ut;b.setAttribute("position",new Tt(v,x)),b.setAttribute("uv",new Tt(_,g)),b.setAttribute("faceIndex",new Tt(y,m)),e.push(b),s>uo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Od(n,e,t){let i=new An(n,e,t);return i.texture.mapping=ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ll(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function e2(n,e,t){let i=new Float32Array(mr),s=new k(0,1,0);return new $t({name:"SphericalGaussianBlur",defines:{n:mr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function kd(){return new $t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tu(),fragmentShader:`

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
		`,blending:as,depthTest:!1,depthWrite:!1})}function zd(){return new $t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:as,depthTest:!1,depthWrite:!1})}function Tu(){return`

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
	`}function t2(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===Wc||c===Xc,h=c===lr||c===hr;if(l||h){let f=e.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ul(n)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(t===null&&(t=new Ul(n)),f=l?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function n2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Zr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i2(n,e,t,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let p in d.attributes)e.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(e.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)e.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],M=v[_+1],I=v[_+2];d.push(b,M,M,I,I,b)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,M=_+1,I=_+2;d.push(b,M,M,I,I,b)}}else return;let g=new(ru(d)?Xo:Js)(d,1);g.version=x;let m=r.get(f);m&&e.remove(m),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function s2(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];t.update(g,i,1)}function f(d,u,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/a,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v]*x[v];t.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function r2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function o2(n,e,t){let i=new WeakMap,s=new nt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let w=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let M=new Float32Array(y*b*4*f),I=new Wo(M,y,b,f);I.type=ni,I.needsUpdate=!0;let C=_*4;for(let S=0;S<f;S++){let O=g[S],R=m[S],T=v[S],E=y*b*4*S;for(let L=0;L<O.count;L++){let P=L*C;u===!0&&(s.fromBufferAttribute(O,L),M[E+P+0]=s.x,M[E+P+1]=s.y,M[E+P+2]=s.z,M[E+P+3]=0),p===!0&&(s.fromBufferAttribute(R,L),M[E+P+4]=s.x,M[E+P+5]=s.y,M[E+P+6]=s.z,M[E+P+7]=0),x===!0&&(s.fromBufferAttribute(T,L),M[E+P+8]=s.x,M[E+P+9]=s.y,M[E+P+10]=s.z,M[E+P+11]=T.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new pe(y,b)},i.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let p=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function a2(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==l&&(e.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var rp=new an,Vd=new tr(1,1),op=new Wo,ap=new mc,cp=new Yo,Gd=[],Hd=[],Wd=new Float32Array(16),Xd=new Float32Array(9),qd=new Float32Array(4);function po(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Fl(n,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function c2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function l2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function h2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Kt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function u2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function f2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;qd.set(i),n.uniformMatrix2fv(this.addr,!1,qd),Qt(t,i)}}function d2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Xd.set(i),n.uniformMatrix3fv(this.addr,!1,Xd),Qt(t,i)}}function p2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Kt(t,i))return;Wd.set(i),n.uniformMatrix4fv(this.addr,!1,Wd),Qt(t,i)}}function m2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function g2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function x2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function _2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function v2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function y2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Kt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function b2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Kt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function M2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Kt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function S2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Vd.compareFunction=nu,r=Vd):r=rp,t.setTexture2D(e||r,s)}function w2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ap,s)}function T2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||cp,s)}function E2(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||op,s)}function A2(n){switch(n){case 5126:return c2;case 35664:return l2;case 35665:return h2;case 35666:return u2;case 35674:return f2;case 35675:return d2;case 35676:return p2;case 5124:case 35670:return m2;case 35667:case 35671:return g2;case 35668:case 35672:return x2;case 35669:case 35673:return _2;case 5125:return v2;case 36294:return y2;case 36295:return b2;case 36296:return M2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return w2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return E2}}function C2(n,e){n.uniform1fv(this.addr,e)}function R2(n,e){let t=po(e,this.size,2);n.uniform2fv(this.addr,t)}function I2(n,e){let t=po(e,this.size,3);n.uniform3fv(this.addr,t)}function P2(n,e){let t=po(e,this.size,4);n.uniform4fv(this.addr,t)}function L2(n,e){let t=po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function D2(n,e){let t=po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function U2(n,e){let t=po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function N2(n,e){n.uniform1iv(this.addr,e)}function F2(n,e){n.uniform2iv(this.addr,e)}function B2(n,e){n.uniform3iv(this.addr,e)}function O2(n,e){n.uniform4iv(this.addr,e)}function k2(n,e){n.uniform1uiv(this.addr,e)}function z2(n,e){n.uniform2uiv(this.addr,e)}function V2(n,e){n.uniform3uiv(this.addr,e)}function G2(n,e){n.uniform4uiv(this.addr,e)}function H2(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||rp,r[a])}function W2(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ap,r[a])}function X2(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||cp,r[a])}function q2(n,e,t){let i=this.cache,s=e.length,r=Fl(t,s);Kt(i,r)||(n.uniform1iv(this.addr,r),Qt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||op,r[a])}function Y2(n){switch(n){case 5126:return C2;case 35664:return R2;case 35665:return I2;case 35666:return P2;case 35674:return L2;case 35675:return D2;case 35676:return U2;case 5124:case 35670:return N2;case 35667:case 35671:return F2;case 35668:case 35672:return B2;case 35669:case 35673:return O2;case 5125:return k2;case 36294:return z2;case 36295:return V2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}var xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=A2(t.type)}},_u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Y2(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},gu=/(\w+)(\])?(\[|\.)?/g;function Yd(n,e){n.seq.push(e),n.map[e.id]=e}function Z2(n,e,t){let i=n.name,s=i.length;for(gu.lastIndex=0;;){let r=gu.exec(i),a=gu.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Yd(t,l===void 0?new xu(o,n,e):new _u(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new vu(o),Yd(t,f)),t=f}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Z2(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Zd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var J2=37297,j2=0;function $2(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Jd=new tt;function K2(n){ft._getMatrix(Jd,ft.workingColorSpace,n);let e=`mat3( ${Jd.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(n)){case Vo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$2(n.getShaderSource(e),o)}else return r}function Q2(n,e){let t=K2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e_(n,e){let t;switch(e){case cd:t="Linear";break;case ld:t="Reinhard";break;case hd:t="Cineon";break;case ud:t="ACESFilmic";break;case dd:t="AgX";break;case pd:t="Neutral";break;case fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Dl=new k;function t_(){ft.getLuminanceCoefficients(Dl);let n=Dl.x.toFixed(4),e=Dl.y.toFixed(4),t=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function i_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xa(n){return n!==""}function $d(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(n){return n.replace(r_,a_)}var o_=new Map;function a_(n,e){let t=it[e];if(t===void 0){let i=o_.get(e);if(i!==void 0)t=it[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return yu(t)}var c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qd(n){return n.replace(c_,l_)}function l_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ep(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Bc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(e="SHADOWMAP_TYPE_VSM"),e}function u_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case lr:case hr:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===hr&&(e="ENVMAP_MODE_REFRACTION"),e}function d_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case la:e="ENVMAP_BLENDING_MULTIPLY";break;case od:e="ENVMAP_BLENDING_MIX";break;case ad:e="ENVMAP_BLENDING_ADD";break}return e}function p_(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function m_(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=h_(t),l=u_(t),h=f_(t),f=d_(t),d=p_(t),u=n_(t),p=i_(r),x=s.createProgram(),g,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),m.length>0&&(m+=`
`)):(g=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),m=[ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?it.tonemapping_pars_fragment:"",t.toneMapping!==cs?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,Q2("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=yu(a),a=$d(a,t),a=Kd(a,t),o=yu(o),o=$d(o,t),o=Kd(o,t),a=Qd(a),o=Qd(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+a,y=v+m+o,b=Zd(s,s.VERTEX_SHADER,_),M=Zd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,M),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(O){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(M)||"",L=R.trim(),P=T.trim(),B=E.trim(),U=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,M);else{let V=jd(s,b,"vertex"),J=jd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+L+`
`+V+`
`+J)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||B==="")&&(z=!1);z&&(O.diagnostics={runnable:U,programLog:L,vertexShader:{log:P,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(M),C=new fo(s,x),w=s_(s,x)}let C;this.getUniforms=function(){return C===void 0&&I(this),C};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,J2)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=j2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var g_=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mu(e),t.set(e,i)),i}},Mu=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};function x_(n,e,t,i,s,r,a){let o=new jr,c=new bu,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function g(w,S,O,R,T){let E=R.fog,L=T.geometry,P=w.isMeshStandardMaterial?R.environment:null,B=(w.isMeshStandardMaterial?t:e).get(w.envMap||P),U=B&&B.mapping===ha?B.image.height:null,z=p[w.type];w.precision!==null&&(u=s.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let V=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=V!==void 0?V.length:0,K=0;L.morphAttributes.position!==void 0&&(K=1),L.morphAttributes.normal!==void 0&&(K=2),L.morphAttributes.color!==void 0&&(K=3);let ue,Ee,Re,Q;if(z){let et=Ni[z];ue=et.vertexShader,Ee=et.fragmentShader}else ue=w.vertexShader,Ee=w.fragmentShader,c.update(w),Re=c.getVertexShaderID(w),Q=c.getFragmentShaderID(w);let se=n.getRenderTarget(),G=n.state.buffers.depth.getReversed(),ne=T.isInstancedMesh===!0,ce=T.isBatchedMesh===!0,_e=!!w.map,le=!!w.matcap,N=!!B,j=!!w.aoMap,X=!!w.lightMap,H=!!w.bumpMap,Y=!!w.normalMap,he=!!w.displacementMap,te=!!w.emissiveMap,oe=!!w.metalnessMap,ge=!!w.roughnessMap,be=w.anisotropy>0,F=w.clearcoat>0,A=w.dispersion>0,q=w.iridescence>0,ee=w.sheen>0,fe=w.transmission>0,ie=be&&!!w.anisotropyMap,Le=F&&!!w.clearcoatMap,me=F&&!!w.clearcoatNormalMap,Te=F&&!!w.clearcoatRoughnessMap,Ie=q&&!!w.iridescenceMap,ye=q&&!!w.iridescenceThicknessMap,Pe=ee&&!!w.sheenColorMap,Ge=ee&&!!w.sheenRoughnessMap,Be=!!w.specularMap,Ce=!!w.specularColorMap,We=!!w.specularIntensityMap,W=fe&&!!w.transmissionMap,Se=fe&&!!w.thicknessMap,Ae=!!w.gradientMap,Ne=!!w.alphaMap,Me=w.alphaTest>0,xe=!!w.alphaHash,ke=!!w.extensions,Ye=cs;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ye=n.toneMapping);let He={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:ue,fragmentShader:Ee,defines:w.defines,customVertexShaderID:Re,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:ce,batchingColor:ce&&T._colorsTexture!==null,instancing:ne,instancingColor:ne&&T.instanceColor!==null,instancingMorph:ne&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ys,alphaToCoverage:!!w.alphaToCoverage,map:_e,matcap:le,envMap:N,envMapMode:N&&B.mapping,envMapCubeUVHeight:U,aoMap:j,lightMap:X,bumpMap:H,normalMap:Y,displacementMap:d&&he,emissiveMap:te,normalMapObjectSpace:Y&&w.normalMapType===_d,normalMapTangentSpace:Y&&w.normalMapType===Rl,metalnessMap:oe,roughnessMap:ge,anisotropy:be,anisotropyMap:ie,clearcoat:F,clearcoatMap:Le,clearcoatNormalMap:me,clearcoatRoughnessMap:Te,dispersion:A,iridescence:q,iridescenceMap:Ie,iridescenceThicknessMap:ye,sheen:ee,sheenColorMap:Pe,sheenRoughnessMap:Ge,specularMap:Be,specularColorMap:Ce,specularIntensityMap:We,transmission:fe,transmissionMap:W,thicknessMap:Se,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===Xs&&w.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Me,alphaHash:xe,combine:w.combine,mapUv:_e&&x(w.map.channel),aoMapUv:j&&x(w.aoMap.channel),lightMapUv:X&&x(w.lightMap.channel),bumpMapUv:H&&x(w.bumpMap.channel),normalMapUv:Y&&x(w.normalMap.channel),displacementMapUv:he&&x(w.displacementMap.channel),emissiveMapUv:te&&x(w.emissiveMap.channel),metalnessMapUv:oe&&x(w.metalnessMap.channel),roughnessMapUv:ge&&x(w.roughnessMap.channel),anisotropyMapUv:ie&&x(w.anisotropyMap.channel),clearcoatMapUv:Le&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ie&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(w.sheenRoughnessMap.channel),specularMapUv:Be&&x(w.specularMap.channel),specularColorMapUv:Ce&&x(w.specularColorMap.channel),specularIntensityMapUv:We&&x(w.specularIntensityMap.channel),transmissionMapUv:W&&x(w.transmissionMap.channel),thicknessMapUv:Se&&x(w.thicknessMap.channel),alphaMapUv:Ne&&x(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Y||be),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(_e||Ne),fog:!!E,useFog:w.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:G,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:K,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ye,decodeVideoTexture:_e&&w.map.isVideoTexture===!0&&ft.getTransfer(w.map.colorSpace)===vt,decodeVideoTextureEmissive:te&&w.emissiveMap.isVideoTexture===!0&&ft.getTransfer(w.emissiveMap.colorSpace)===vt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Zt,flipSided:w.side===ln,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function m(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let O in w.defines)S.push(O),S.push(w.defines[O]);return w.isRawShaderMaterial===!1&&(v(S,w),_(S,w),S.push(n.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function v(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function _(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=p[w.type],O;if(S){let R=Ni[S];O=Il.clone(R.uniforms)}else O=w.uniforms;return O}function b(w,S){let O;for(let R=0,T=h.length;R<T;R++){let E=h[R];if(E.cacheKey===S){O=E,++O.usedTimes;break}}return O===void 0&&(O=new m_(n,S,w,r),h.push(O)),O}function M(w){if(--w.usedTimes===0){let S=h.indexOf(w);h[S]=h[h.length-1],h.pop(),w.destroy()}}function I(w){c.remove(w)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:I,programs:h,dispose:C}}function __(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function v_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function np(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f,d,u,p,x,g){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},n[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),e++,m}function o(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):t.push(m)}function c(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):t.unshift(m)}function l(f,d){t.length>1&&t.sort(f||v_),i.length>1&&i.sort(d||tp),s.length>1&&s.sort(d||tp)}function h(){for(let f=e,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function y_(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new np,n.set(i,[a])):s>=r.length?(a=new np,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function b_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Fe};break;case"SpotLight":t={position:new k,direction:new k,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function M_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var S_=0;function w_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T_(n){let e=new b_,t=M_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new Ke,a=new Ke;function o(l){let h=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,b=0,M=0,I=0;l.sort(w_);for(let w=0,S=l.length;w<S;w++){let O=l[w],R=O.color,T=O.intensity,E=O.distance,L=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=R.r*T,f+=R.g*T,d+=R.b*T;else if(O.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(O.sh.coefficients[P],T);I++}else if(O.isDirectionalLight){let P=e.get(O);if(P.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,i.directionalShadow[u]=U,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=O.shadow.matrix,v++}i.directional[u]=P,u++}else if(O.isSpotLight){let P=e.get(O);P.position.setFromMatrixPosition(O.matrixWorld),P.color.copy(R).multiplyScalar(T),P.distance=E,P.coneCos=Math.cos(O.angle),P.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),P.decay=O.decay,i.spot[x]=P;let B=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,B.updateMatrices(O),O.castShadow&&M++),i.spotLightMatrix[x]=B.matrix,O.castShadow){let U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,i.spotShadow[x]=U,i.spotShadowMap[x]=L,y++}x++}else if(O.isRectAreaLight){let P=e.get(O);P.color.copy(R).multiplyScalar(T),P.halfWidth.set(O.width*.5,0,0),P.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=P,g++}else if(O.isPointLight){let P=e.get(O);if(P.color.copy(O.color).multiplyScalar(O.intensity),P.distance=O.distance,P.decay=O.decay,O.castShadow){let B=O.shadow,U=t.get(O);U.shadowIntensity=B.intensity,U.shadowBias=B.bias,U.shadowNormalBias=B.normalBias,U.shadowRadius=B.radius,U.shadowMapSize=B.mapSize,U.shadowCameraNear=B.camera.near,U.shadowCameraFar=B.camera.far,i.pointShadow[p]=U,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=O.shadow.matrix,_++}i.point[p]=P,p++}else if(O.isHemisphereLight){let P=e.get(O);P.skyColor.copy(O.color).multiplyScalar(T),P.groundColor.copy(O.groundColor).multiplyScalar(T),i.hemi[m]=P,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.directionalLength!==u||C.pointLength!==p||C.spotLength!==x||C.rectAreaLength!==g||C.hemiLength!==m||C.numDirectionalShadows!==v||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==b||C.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=I,C.directionalLength=u,C.pointLength=p,C.spotLength=x,C.rectAreaLength=g,C.hemiLength=m,C.numDirectionalShadows=v,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=b,C.numLightProbes=I,i.version=S_++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=l.length;m<v;m++){let _=l[m];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function ip(n){let e=new T_(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function E_(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ip(n),e.set(s,[o])):r>=a.length?(o=new ip(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`;function R_(n,e,t){let i=new eo,s=new pe,r=new pe,a=new nt,o=new io({depthPacking:Cl}),c=new Tc,l={},h=t.maxTextureSize,f={[zn]:ln,[ln]:zn,[Zt]:Zt},d=new $t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:A_,fragmentShader:C_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new ut;p.setAttribute("position",new Tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new yt(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xh;let m=this.type;this.render=function(M,I,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),S=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),R=n.state;R.setBlending(as),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let T=m!==Di&&this.type===Di,E=m===Di&&this.type!==Di;for(let L=0,P=M.length;L<P;L++){let B=M[L],U=B.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();if(s.multiply(z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,U.mapSize.y=r.y)),U.map===null||T===!0||E===!0){let J=this.type!==Di?{minFilter:gn,magFilter:gn}:{};U.map!==null&&U.map.dispose(),U.map=new An(s.x,s.y,J),U.map.texture.name=B.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let V=U.getViewportCount();for(let J=0;J<V;J++){let K=U.getViewport(J);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),R.viewport(a),U.updateMatrices(B,J),i=U.getFrustum(),y(I,C,U.camera,B,this.type)}U.isPointLightShadow!==!0&&this.type===Di&&v(U,C),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(w,S,O)};function v(M,I){let C=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new An(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(I,null,C,d,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(I,null,C,u,x,null)}function _(M,I,C,w){let S=null,O=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)S=O;else if(S=C.isPointLight===!0?c:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let R=S.uuid,T=I.uuid,E=l[R];E===void 0&&(E={},l[R]=E);let L=E[T];L===void 0&&(L=S.clone(),E[T]=L,I.addEventListener("dispose",b)),S=L}if(S.visible=I.visible,S.wireframe=I.wireframe,w===Di?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=C}return S}function y(M,I,C,w,S){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Di)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let T=e.update(M),E=M.material;if(Array.isArray(E)){let L=T.groups;for(let P=0,B=L.length;P<B;P++){let U=L[P],z=E[U.materialIndex];if(z&&z.visible){let V=_(M,z,w,S);M.onBeforeShadow(n,M,I,C,T,V,U),n.renderBufferDirect(C,null,T,V,M,U),M.onAfterShadow(n,M,I,C,T,V,U)}}}else if(E.visible){let L=_(M,E,w,S);M.onBeforeShadow(n,M,I,C,T,L,null),n.renderBufferDirect(C,null,T,L,M,null),M.onAfterShadow(n,M,I,C,T,L,null)}}let R=M.children;for(let T=0,E=R.length;T<E;T++)y(R[T],I,C,w,S)}function b(M){M.target.removeEventListener("dispose",b);for(let C in l){let w=l[C],S=M.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var I_={[Oc]:kc,[zc]:oo,[Vc]:Hc,[qs]:Gc,[kc]:Oc,[oo]:zc,[Hc]:Vc,[Gc]:qs};function P_(n,e){function t(){let W=!1,Se=new nt,Ae=null,Ne=new nt(0,0,0,0);return{setMask:function(Me){Ae!==Me&&!W&&(n.colorMask(Me,Me,Me,Me),Ae=Me)},setLocked:function(Me){W=Me},setClear:function(Me,xe,ke,Ye,He){He===!0&&(Me*=Ye,xe*=Ye,ke*=Ye),Se.set(Me,xe,ke,Ye),Ne.equals(Se)===!1&&(n.clearColor(Me,xe,ke,Ye),Ne.copy(Se))},reset:function(){W=!1,Ae=null,Ne.set(-1,0,0,0)}}}function i(){let W=!1,Se=!1,Ae=null,Ne=null,Me=null;return{setReversed:function(xe){if(Se!==xe){let ke=e.get("EXT_clip_control");xe?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Se=xe;let Ye=Me;Me=null,this.setClear(Ye)}},getReversed:function(){return Se},setTest:function(xe){xe?se(n.DEPTH_TEST):G(n.DEPTH_TEST)},setMask:function(xe){Ae!==xe&&!W&&(n.depthMask(xe),Ae=xe)},setFunc:function(xe){if(Se&&(xe=I_[xe]),Ne!==xe){switch(xe){case Oc:n.depthFunc(n.NEVER);break;case kc:n.depthFunc(n.ALWAYS);break;case zc:n.depthFunc(n.LESS);break;case qs:n.depthFunc(n.LEQUAL);break;case Vc:n.depthFunc(n.EQUAL);break;case Gc:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case Hc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=xe}},setLocked:function(xe){W=xe},setClear:function(xe){Me!==xe&&(Se&&(xe=1-xe),n.clearDepth(xe),Me=xe)},reset:function(){W=!1,Ae=null,Ne=null,Me=null,Se=!1}}}function s(){let W=!1,Se=null,Ae=null,Ne=null,Me=null,xe=null,ke=null,Ye=null,He=null;return{setTest:function(et){W||(et?se(n.STENCIL_TEST):G(n.STENCIL_TEST))},setMask:function(et){Se!==et&&!W&&(n.stencilMask(et),Se=et)},setFunc:function(et,dn,Jt){(Ae!==et||Ne!==dn||Me!==Jt)&&(n.stencilFunc(et,dn,Jt),Ae=et,Ne=dn,Me=Jt)},setOp:function(et,dn,Jt){(xe!==et||ke!==dn||Ye!==Jt)&&(n.stencilOp(et,dn,Jt),xe=et,ke=dn,Ye=Jt)},setLocked:function(et){W=et},setClear:function(et){He!==et&&(n.clearStencil(et),He=et)},reset:function(){W=!1,Se=null,Ae=null,Ne=null,Me=null,xe=null,ke=null,Ye=null,He=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,M=null,I=new Fe(0,0,0),C=0,w=!1,S=null,O=null,R=null,T=null,E=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(U)[1]),P=B>=1):U.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),P=B>=2);let z=null,V={},J=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),ue=new nt().fromArray(J),Ee=new nt().fromArray(K);function Re(W,Se,Ae,Ne){let Me=new Uint8Array(4),xe=n.createTexture();n.bindTexture(W,xe),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<Ae;ke++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(Se+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return xe}let Q={};Q[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(qs),H(!1),Y(Wh),se(n.CULL_FACE),j(as);function se(W){h[W]!==!0&&(n.enable(W),h[W]=!0)}function G(W){h[W]!==!1&&(n.disable(W),h[W]=!1)}function ne(W,Se){return f[W]!==Se?(n.bindFramebuffer(W,Se),f[W]=Se,W===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Se),W===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function ce(W,Se){let Ae=u,Ne=!1;if(W){Ae=d.get(Se),Ae===void 0&&(Ae=[],d.set(Se,Ae));let Me=W.textures;if(Ae.length!==Me.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,ke=Me.length;xe<ke;xe++)Ae[xe]=n.COLOR_ATTACHMENT0+xe;Ae.length=Me.length,Ne=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Ae)}function _e(W){return p!==W?(n.useProgram(W),p=W,!0):!1}let le={[bs]:n.FUNC_ADD,[Hf]:n.FUNC_SUBTRACT,[Wf]:n.FUNC_REVERSE_SUBTRACT};le[Xf]=n.MIN,le[qf]=n.MAX;let N={[Yf]:n.ZERO,[Zf]:n.ONE,[Jf]:n.SRC_COLOR,[cc]:n.SRC_ALPHA,[td]:n.SRC_ALPHA_SATURATE,[Qf]:n.DST_COLOR,[$f]:n.DST_ALPHA,[jf]:n.ONE_MINUS_SRC_COLOR,[lc]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[Kf]:n.ONE_MINUS_DST_ALPHA,[nd]:n.CONSTANT_COLOR,[id]:n.ONE_MINUS_CONSTANT_COLOR,[sd]:n.CONSTANT_ALPHA,[rd]:n.ONE_MINUS_CONSTANT_ALPHA};function j(W,Se,Ae,Ne,Me,xe,ke,Ye,He,et){if(W===as){x===!0&&(G(n.BLEND),x=!1);return}if(x===!1&&(se(n.BLEND),x=!0),W!==Gf){if(W!==g||et!==w){if((m!==bs||y!==bs)&&(n.blendEquation(n.FUNC_ADD),m=bs,y=bs),et)switch(W){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case qh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case qh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}v=null,_=null,b=null,M=null,I.set(0,0,0),C=0,g=W,w=et}return}Me=Me||Se,xe=xe||Ae,ke=ke||Ne,(Se!==m||Me!==y)&&(n.blendEquationSeparate(le[Se],le[Me]),m=Se,y=Me),(Ae!==v||Ne!==_||xe!==b||ke!==M)&&(n.blendFuncSeparate(N[Ae],N[Ne],N[xe],N[ke]),v=Ae,_=Ne,b=xe,M=ke),(Ye.equals(I)===!1||He!==C)&&(n.blendColor(Ye.r,Ye.g,Ye.b,He),I.copy(Ye),C=He),g=W,w=!1}function X(W,Se){W.side===Zt?G(n.CULL_FACE):se(n.CULL_FACE);let Ae=W.side===ln;Se&&(Ae=!Ae),H(Ae),W.blending===Xs&&W.transparent===!1?j(as):j(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let Ne=W.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),te(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):G(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(W){S!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),S=W)}function Y(W){W!==zf?(se(n.CULL_FACE),W!==O&&(W===Wh?n.cullFace(n.BACK):W===Vf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):G(n.CULL_FACE),O=W}function he(W){W!==R&&(P&&n.lineWidth(W),R=W)}function te(W,Se,Ae){W?(se(n.POLYGON_OFFSET_FILL),(T!==Se||E!==Ae)&&(n.polygonOffset(Se,Ae),T=Se,E=Ae)):G(n.POLYGON_OFFSET_FILL)}function oe(W){W?se(n.SCISSOR_TEST):G(n.SCISSOR_TEST)}function ge(W){W===void 0&&(W=n.TEXTURE0+L-1),z!==W&&(n.activeTexture(W),z=W)}function be(W,Se,Ae){Ae===void 0&&(z===null?Ae=n.TEXTURE0+L-1:Ae=z);let Ne=V[Ae];Ne===void 0&&(Ne={type:void 0,texture:void 0},V[Ae]=Ne),(Ne.type!==W||Ne.texture!==Se)&&(z!==Ae&&(n.activeTexture(Ae),z=Ae),n.bindTexture(W,Se||Q[W]),Ne.type=W,Ne.texture=Se)}function F(){let W=V[z];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(){try{n.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{n.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ie(){try{n.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{n.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{n.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{n.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{n.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{n.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(W){ue.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),ue.copy(W))}function Ge(W){Ee.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),Ee.copy(W))}function Be(W,Se){let Ae=l.get(Se);Ae===void 0&&(Ae=new WeakMap,l.set(Se,Ae));let Ne=Ae.get(W);Ne===void 0&&(Ne=n.getUniformBlockIndex(Se,W.name),Ae.set(W,Ne))}function Ce(W,Se){let Ne=l.get(Se).get(W);c.get(Se)!==Ne&&(n.uniformBlockBinding(Se,Ne,W.__bindingPointIndex),c.set(Se,Ne))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,V={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,M=null,I=new Fe(0,0,0),C=0,w=!1,S=null,O=null,R=null,T=null,E=null,ue.set(0,0,n.canvas.width,n.canvas.height),Ee.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:G,bindFramebuffer:ne,drawBuffers:ce,useProgram:_e,setBlending:j,setMaterial:X,setFlipSided:H,setCullFace:Y,setLineWidth:he,setPolygonOffset:te,setScissorTest:oe,activeTexture:ge,bindTexture:be,unbindTexture:F,compressedTexImage2D:A,compressedTexImage3D:q,texImage2D:Ie,texImage3D:ye,updateUBOMapping:Be,uniformBlockBinding:Ce,texStorage2D:me,texStorage3D:Te,texSubImage2D:ee,texSubImage3D:fe,compressedTexSubImage2D:ie,compressedTexSubImage3D:Le,scissor:Pe,viewport:Ge,reset:We}}function L_(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return u?new OffscreenCanvas(F,A):Ho("canvas")}function x(F,A,q){let ee=1,fe=be(F);if((fe.width>q||fe.height>q)&&(ee=q/Math.max(fe.width,fe.height)),ee<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let ie=Math.floor(ee*fe.width),Le=Math.floor(ee*fe.height);f===void 0&&(f=p(ie,Le));let me=A?p(ie,Le):f;return me.width=ie,me.height=Le,me.getContext("2d").drawImage(F,0,0,ie,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ie+"x"+Le+")."),me}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){n.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,A,q,ee,fe=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ie=A;if(A===n.RED&&(q===n.FLOAT&&(ie=n.R32F),q===n.HALF_FLOAT&&(ie=n.R16F),q===n.UNSIGNED_BYTE&&(ie=n.R8)),A===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.R8UI),q===n.UNSIGNED_SHORT&&(ie=n.R16UI),q===n.UNSIGNED_INT&&(ie=n.R32UI),q===n.BYTE&&(ie=n.R8I),q===n.SHORT&&(ie=n.R16I),q===n.INT&&(ie=n.R32I)),A===n.RG&&(q===n.FLOAT&&(ie=n.RG32F),q===n.HALF_FLOAT&&(ie=n.RG16F),q===n.UNSIGNED_BYTE&&(ie=n.RG8)),A===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RG8UI),q===n.UNSIGNED_SHORT&&(ie=n.RG16UI),q===n.UNSIGNED_INT&&(ie=n.RG32UI),q===n.BYTE&&(ie=n.RG8I),q===n.SHORT&&(ie=n.RG16I),q===n.INT&&(ie=n.RG32I)),A===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),q===n.UNSIGNED_INT&&(ie=n.RGB32UI),q===n.BYTE&&(ie=n.RGB8I),q===n.SHORT&&(ie=n.RGB16I),q===n.INT&&(ie=n.RGB32I)),A===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),q===n.UNSIGNED_INT&&(ie=n.RGBA32UI),q===n.BYTE&&(ie=n.RGBA8I),q===n.SHORT&&(ie=n.RGBA16I),q===n.INT&&(ie=n.RGBA32I)),A===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),A===n.RGBA){let Le=fe?Vo:ft.getTransfer(ee);q===n.FLOAT&&(ie=n.RGBA32F),q===n.HALF_FLOAT&&(ie=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ie=Le===vt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(F,A){let q;return F?A===null||A===As||A===co?q=n.DEPTH24_STENCIL8:A===ni?q=n.DEPTH32F_STENCIL8:A===ao&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===As||A===co?q=n.DEPTH_COMPONENT24:A===ni?q=n.DEPTH_COMPONENT32F:A===ao&&(q=n.DEPTH_COMPONENT16),q}function b(F,A){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==gn&&F.minFilter!==Sn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function M(F){let A=F.target;A.removeEventListener("dispose",M),C(A),A.isVideoTexture&&h.delete(A)}function I(F){let A=F.target;A.removeEventListener("dispose",I),S(A)}function C(F){let A=i.get(F);if(A.__webglInit===void 0)return;let q=F.source,ee=d.get(q);if(ee){let fe=ee[A.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&w(F),Object.keys(ee).length===0&&d.delete(q)}i.remove(F)}function w(F){let A=i.get(F);n.deleteTexture(A.__webglTexture);let q=F.source,ee=d.get(q);delete ee[A.__cacheKey],a.memory.textures--}function S(F){let A=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let fe=0;fe<A.__webglFramebuffer[ee].length;fe++)n.deleteFramebuffer(A.__webglFramebuffer[ee][fe]);else n.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[ee]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let q=F.textures;for(let ee=0,fe=q.length;ee<fe;ee++){let ie=i.get(q[ee]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(q[ee])}i.remove(F)}let O=0;function R(){O=0}function T(){let F=O;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function E(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function L(F,A){let q=i.get(F);if(F.isVideoTexture&&oe(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&q.__version!==F.version){let ee=F.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,F,A);return}}else F.isExternalTexture&&(q.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+A)}function P(F,A){let q=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){Q(q,F,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+A)}function B(F,A){let q=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&q.__version!==F.version){Q(q,F,A);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+A)}function U(F,A){let q=i.get(F);if(F.version>0&&q.__version!==F.version){se(q,F,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+A)}let z={[Xr]:n.REPEAT,[Ci]:n.CLAMP_TO_EDGE,[hc]:n.MIRRORED_REPEAT},V={[gn]:n.NEAREST,[gd]:n.NEAREST_MIPMAP_NEAREST,[ua]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[qc]:n.LINEAR_MIPMAP_NEAREST,[Es]:n.LINEAR_MIPMAP_LINEAR},J={[vd]:n.NEVER,[Td]:n.ALWAYS,[yd]:n.LESS,[nu]:n.LEQUAL,[bd]:n.EQUAL,[wd]:n.GEQUAL,[Md]:n.GREATER,[Sd]:n.NOTEQUAL};function K(F,A){if(A.type===ni&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Sn||A.magFilter===qc||A.magFilter===ua||A.magFilter===Es||A.minFilter===Sn||A.minFilter===qc||A.minFilter===ua||A.minFilter===Es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,V[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,V[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===gn||A.minFilter!==ua&&A.minFilter!==Es||A.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ue(F,A){let q=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",M));let ee=A.source,fe=d.get(ee);fe===void 0&&(fe={},d.set(ee,fe));let ie=E(A);if(ie!==F.__cacheKey){fe[ie]===void 0&&(fe[ie]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),fe[ie].usedTimes++;let Le=fe[F.__cacheKey];Le!==void 0&&(fe[F.__cacheKey].usedTimes--,Le.usedTimes===0&&w(A)),F.__cacheKey=ie,F.__webglTexture=fe[ie].texture}return q}function Ee(F,A,q){return Math.floor(Math.floor(F/q)/A)}function Re(F,A,q,ee){let ie=F.updateRanges;if(ie.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,q,ee,A.data);else{ie.sort((ye,Pe)=>ye.start-Pe.start);let Le=0;for(let ye=1;ye<ie.length;ye++){let Pe=ie[Le],Ge=ie[ye],Be=Pe.start+Pe.count,Ce=Ee(Ge.start,A.width,4),We=Ee(Pe.start,A.width,4);Ge.start<=Be+1&&Ce===We&&Ee(Ge.start+Ge.count-1,A.width,4)===Ce?Pe.count=Math.max(Pe.count,Ge.start+Ge.count-Pe.start):(++Le,ie[Le]=Ge)}ie.length=Le+1;let me=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Ie=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let ye=0,Pe=ie.length;ye<Pe;ye++){let Ge=ie[ye],Be=Math.floor(Ge.start/4),Ce=Math.ceil(Ge.count/4),We=Be%A.width,W=Math.floor(Be/A.width),Se=Ce,Ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,W),t.texSubImage2D(n.TEXTURE_2D,0,We,W,Se,Ae,q,ee,A.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ie)}}function Q(F,A,q){let ee=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=n.TEXTURE_3D);let fe=ue(F,A),ie=A.source;t.bindTexture(ee,F.__webglTexture,n.TEXTURE0+q);let Le=i.get(ie);if(ie.version!==Le.__version||fe===!0){t.activeTexture(n.TEXTURE0+q);let me=ft.getPrimaries(ft.workingColorSpace),Te=A.colorSpace===ls?null:ft.getPrimaries(A.colorSpace),Ie=A.colorSpace===ls||me===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let ye=x(A.image,!1,s.maxTextureSize);ye=ge(A,ye);let Pe=r.convert(A.format,A.colorSpace),Ge=r.convert(A.type),Be=_(A.internalFormat,Pe,Ge,A.colorSpace,A.isVideoTexture);K(ee,A);let Ce,We=A.mipmaps,W=A.isVideoTexture!==!0,Se=Le.__version===void 0||fe===!0,Ae=ie.dataReady,Ne=b(A,ye);if(A.isDepthTexture)Be=y(A.format===lo,A.type),Se&&(W?t.texStorage2D(n.TEXTURE_2D,1,Be,ye.width,ye.height):t.texImage2D(n.TEXTURE_2D,0,Be,ye.width,ye.height,0,Pe,Ge,null));else if(A.isDataTexture)if(We.length>0){W&&Se&&t.texStorage2D(n.TEXTURE_2D,Ne,Be,We[0].width,We[0].height);for(let Me=0,xe=We.length;Me<xe;Me++)Ce=We[Me],W?Ae&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,Ge,Ce.data):t.texImage2D(n.TEXTURE_2D,Me,Be,Ce.width,Ce.height,0,Pe,Ge,Ce.data);A.generateMipmaps=!1}else W?(Se&&t.texStorage2D(n.TEXTURE_2D,Ne,Be,ye.width,ye.height),Ae&&Re(A,ye,Pe,Ge)):t.texImage2D(n.TEXTURE_2D,0,Be,ye.width,ye.height,0,Pe,Ge,ye.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){W&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Be,We[0].width,We[0].height,ye.depth);for(let Me=0,xe=We.length;Me<xe;Me++)if(Ce=We[Me],A.format!==Wn)if(Pe!==null)if(W){if(Ae)if(A.layerUpdates.size>0){let ke=hu(Ce.width,Ce.height,A.format,A.type);for(let Ye of A.layerUpdates){let He=Ce.data.subarray(Ye*ke/Ce.data.BYTES_PER_ELEMENT,(Ye+1)*ke/Ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,Ye,Ce.width,Ce.height,1,Pe,He)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ye.depth,Pe,Ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Be,Ce.width,Ce.height,ye.depth,0,Ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Ce.width,Ce.height,ye.depth,Pe,Ge,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Be,Ce.width,Ce.height,ye.depth,0,Pe,Ge,Ce.data)}else{W&&Se&&t.texStorage2D(n.TEXTURE_2D,Ne,Be,We[0].width,We[0].height);for(let Me=0,xe=We.length;Me<xe;Me++)Ce=We[Me],A.format!==Wn?Pe!==null?W?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Be,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ae&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ce.width,Ce.height,Pe,Ge,Ce.data):t.texImage2D(n.TEXTURE_2D,Me,Be,Ce.width,Ce.height,0,Pe,Ge,Ce.data)}else if(A.isDataArrayTexture)if(W){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Be,ye.width,ye.height,ye.depth),Ae)if(A.layerUpdates.size>0){let Me=hu(ye.width,ye.height,A.format,A.type);for(let xe of A.layerUpdates){let ke=ye.data.subarray(xe*Me/ye.data.BYTES_PER_ELEMENT,(xe+1)*Me/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,ye.width,ye.height,1,Pe,Ge,ke)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Pe,Ge,ye.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,ye.width,ye.height,ye.depth,0,Pe,Ge,ye.data);else if(A.isData3DTexture)W?(Se&&t.texStorage3D(n.TEXTURE_3D,Ne,Be,ye.width,ye.height,ye.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Pe,Ge,ye.data)):t.texImage3D(n.TEXTURE_3D,0,Be,ye.width,ye.height,ye.depth,0,Pe,Ge,ye.data);else if(A.isFramebufferTexture){if(Se)if(W)t.texStorage2D(n.TEXTURE_2D,Ne,Be,ye.width,ye.height);else{let Me=ye.width,xe=ye.height;for(let ke=0;ke<Ne;ke++)t.texImage2D(n.TEXTURE_2D,ke,Be,Me,xe,0,Pe,Ge,null),Me>>=1,xe>>=1}}else if(We.length>0){if(W&&Se){let Me=be(We[0]);t.texStorage2D(n.TEXTURE_2D,Ne,Be,Me.width,Me.height)}for(let Me=0,xe=We.length;Me<xe;Me++)Ce=We[Me],W?Ae&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Pe,Ge,Ce):t.texImage2D(n.TEXTURE_2D,Me,Be,Pe,Ge,Ce);A.generateMipmaps=!1}else if(W){if(Se){let Me=be(ye);t.texStorage2D(n.TEXTURE_2D,Ne,Be,Me.width,Me.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ge,ye)}else t.texImage2D(n.TEXTURE_2D,0,Be,Pe,Ge,ye);g(A)&&m(ee),Le.__version=ie.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function se(F,A,q){if(A.image.length!==6)return;let ee=ue(F,A),fe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+q);let ie=i.get(fe);if(fe.version!==ie.__version||ee===!0){t.activeTexture(n.TEXTURE0+q);let Le=ft.getPrimaries(ft.workingColorSpace),me=A.colorSpace===ls?null:ft.getPrimaries(A.colorSpace),Te=A.colorSpace===ls||Le===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ie=A.isCompressedTexture||A.image[0].isCompressedTexture,ye=A.image[0]&&A.image[0].isDataTexture,Pe=[];for(let xe=0;xe<6;xe++)!Ie&&!ye?Pe[xe]=x(A.image[xe],!0,s.maxCubemapSize):Pe[xe]=ye?A.image[xe].image:A.image[xe],Pe[xe]=ge(A,Pe[xe]);let Ge=Pe[0],Be=r.convert(A.format,A.colorSpace),Ce=r.convert(A.type),We=_(A.internalFormat,Be,Ce,A.colorSpace),W=A.isVideoTexture!==!0,Se=ie.__version===void 0||ee===!0,Ae=fe.dataReady,Ne=b(A,Ge);K(n.TEXTURE_CUBE_MAP,A);let Me;if(Ie){W&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,We,Ge.width,Ge.height);for(let xe=0;xe<6;xe++){Me=Pe[xe].mipmaps;for(let ke=0;ke<Me.length;ke++){let Ye=Me[ke];A.format!==Wn?Be!==null?W?Ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,0,0,Ye.width,Ye.height,Be,Ye.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,We,Ye.width,Ye.height,0,Ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,0,0,Ye.width,Ye.height,Be,Ce,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke,We,Ye.width,Ye.height,0,Be,Ce,Ye.data)}}}else{if(Me=A.mipmaps,W&&Se){Me.length>0&&Ne++;let xe=be(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,We,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(ye){W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Pe[xe].width,Pe[xe].height,Be,Ce,Pe[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,We,Pe[xe].width,Pe[xe].height,0,Be,Ce,Pe[xe].data);for(let ke=0;ke<Me.length;ke++){let He=Me[ke].image[xe].image;W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,0,0,He.width,He.height,Be,Ce,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,We,He.width,He.height,0,Be,Ce,He.data)}}else{W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Be,Ce,Pe[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,We,Be,Ce,Pe[xe]);for(let ke=0;ke<Me.length;ke++){let Ye=Me[ke];W?Ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,0,0,Be,Ce,Ye.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ke+1,We,Be,Ce,Ye.image[xe])}}}g(A)&&m(n.TEXTURE_CUBE_MAP),ie.__version=fe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function G(F,A,q,ee,fe,ie){let Le=r.convert(q.format,q.colorSpace),me=r.convert(q.type),Te=_(q.internalFormat,Le,me,q.colorSpace),Ie=i.get(A),ye=i.get(q);if(ye.__renderTarget=A,!Ie.__hasExternalTextures){let Pe=Math.max(1,A.width>>ie),Ge=Math.max(1,A.height>>ie);fe===n.TEXTURE_3D||fe===n.TEXTURE_2D_ARRAY?t.texImage3D(fe,ie,Te,Pe,Ge,A.depth,0,Le,me,null):t.texImage2D(fe,ie,Te,Pe,Ge,0,Le,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),te(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,fe,ye.__webglTexture,0,he(A)):(fe===n.TEXTURE_2D||fe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,fe,ye.__webglTexture,ie),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(F,A,q){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){let ee=A.depthTexture,fe=ee&&ee.isDepthTexture?ee.type:null,ie=y(A.stencilBuffer,fe),Le=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=he(A);te(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,ie,A.width,A.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,ie,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ie,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,F)}else{let ee=A.textures;for(let fe=0;fe<ee.length;fe++){let ie=ee[fe],Le=r.convert(ie.format,ie.colorSpace),me=r.convert(ie.type),Te=_(ie.internalFormat,Le,me,ie.colorSpace),Ie=he(A);q&&te(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,Te,A.width,A.height):te(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie,Te,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Te,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ce(F,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),L(A.depthTexture,0);let fe=ee.__webglTexture,ie=he(A);if(A.depthTexture.format===qr)te(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,fe,0);else if(A.depthTexture.format===lo)te(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function _e(F){let A=i.get(F),q=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let ee=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){let fe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",fe)};ee.addEventListener("dispose",fe),A.__depthDisposeCallback=fe}A.__boundDepthTexture=ee}if(F.depthTexture&&!A.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ee=F.texture.mipmaps;ee&&ee.length>0?ce(A.__webglFramebuffer[0],F):ce(A.__webglFramebuffer,F)}else if(q){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=n.createRenderbuffer(),ne(A.__webglDepthbuffer[ee],F,!1);else{let fe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ie)}}else{let ee=F.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ne(A.__webglDepthbuffer,F,!1);else{let fe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ie),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,ie)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(F,A,q){let ee=i.get(F);A!==void 0&&G(ee.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&_e(F)}function N(F){let A=F.texture,q=i.get(F),ee=i.get(A);F.addEventListener("dispose",I);let fe=F.textures,ie=F.isWebGLCubeRenderTarget===!0,Le=fe.length>1;if(Le||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=A.version,a.memory.textures++),ie){q.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer[me]=[];for(let Te=0;Te<A.mipmaps.length;Te++)q.__webglFramebuffer[me][Te]=n.createFramebuffer()}else q.__webglFramebuffer[me]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){q.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)q.__webglFramebuffer[me]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Le)for(let me=0,Te=fe.length;me<Te;me++){let Ie=i.get(fe[me]);Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&te(F)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let me=0;me<fe.length;me++){let Te=fe[me];q.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[me]);let Ie=r.convert(Te.format,Te.colorSpace),ye=r.convert(Te.type),Pe=_(Te.internalFormat,Ie,ye,Te.colorSpace,F.isXRRenderTarget===!0),Ge=he(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ge,Pe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,q.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),K(n.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)G(q.__webglFramebuffer[me][Te],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Te);else G(q.__webglFramebuffer[me],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(A)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let me=0,Te=fe.length;me<Te;me++){let Ie=fe[me],ye=i.get(Ie),Pe=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Pe=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ye.__webglTexture),K(Pe,Ie),G(q.__webglFramebuffer,F,Ie,n.COLOR_ATTACHMENT0+me,Pe,0),g(Ie)&&m(Pe)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,ee.__webglTexture),K(me,A),A.mipmaps&&A.mipmaps.length>0)for(let Te=0;Te<A.mipmaps.length;Te++)G(q.__webglFramebuffer[Te],F,A,n.COLOR_ATTACHMENT0,me,Te);else G(q.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,me,0);g(A)&&m(me),t.unbindTexture()}F.depthBuffer&&_e(F)}function j(F){let A=F.textures;for(let q=0,ee=A.length;q<ee;q++){let fe=A[q];if(g(fe)){let ie=v(F),Le=i.get(fe).__webglTexture;t.bindTexture(ie,Le),m(ie),t.unbindTexture()}}}let X=[],H=[];function Y(F){if(F.samples>0){if(te(F)===!1){let A=F.textures,q=F.width,ee=F.height,fe=n.COLOR_BUFFER_BIT,ie=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(F),me=A.length>1;if(me)for(let Ie=0;Ie<A.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Te=F.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ie=0;Ie<A.length;Ie++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let ye=i.get(A[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ye,0)}n.blitFramebuffer(0,0,q,ee,0,0,q,ee,fe,n.NEAREST),c===!0&&(X.length=0,H.length=0,X.push(n.COLOR_ATTACHMENT0+Ie),F.depthBuffer&&F.resolveDepthBuffer===!1&&(X.push(ie),H.push(ie),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Ie=0;Ie<A.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Ie]);let ye=i.get(A[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function he(F){return Math.min(s.maxSamples,F.samples)}function te(F){let A=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function oe(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function ge(F,A){let q=F.colorSpace,ee=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||q!==Ys&&q!==ls&&(ft.getTransfer(q)===vt?(ee!==Wn||fe!==Hn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),A}function be(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=T,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=U,this.rebindTextures=le,this.setupRenderTarget=N,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=G,this.useMultisampledRTT=te}function D_(n,e){function t(i,s=ls){let r,a=ft.getTransfer(s);if(i===Hn)return n.UNSIGNED_BYTE;if(i===Zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Jc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===jh)return n.SHORT;if(i===ao)return n.UNSIGNED_SHORT;if(i===Yc)return n.INT;if(i===As)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===Qh)return n.ALPHA;if(i===eu)return n.RGB;if(i===Wn)return n.RGBA;if(i===qr)return n.DEPTH_COMPONENT;if(i===lo)return n.DEPTH_STENCIL;if(i===jc)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===tu)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===fa||i===da||i===pa||i===ma)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===el||i===tl||i===nl||i===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===sl||i===rl||i===ol)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===sl||i===rl)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ol)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===al||i===cl||i===ll||i===hl||i===ul||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===_l||i===vl||i===yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===al)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ll)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ul)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===dl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ml)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yl)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Ml||i===Sl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===bl)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===Tl||i===El||i===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===El)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $t({vertexShader:U_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends is{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new Su,m={},v=t.getContextAttributes(),_=null,y=null,b=[],M=[],I=new pe,C=null,w=new jt;w.viewport=new nt;let S=new jt;S.viewport=new nt;let O=[w,S],R=new Fc,T=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let se=b[Q];return se===void 0&&(se=new $r,b[Q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Q){let se=b[Q];return se===void 0&&(se=new $r,b[Q]=se),se.getGripSpace()},this.getHand=function(Q){let se=b[Q];return se===void 0&&(se=new $r,b[Q]=se),se.getHandSpace()};function L(Q){let se=M.indexOf(Q.inputSource);if(se===-1)return;let G=b[se];G!==void 0&&(G.update(Q.inputSource,Q.frame,l||a),G.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let Q=0;Q<b.length;Q++){let se=M[Q];se!==null&&(M[Q]=null,b[Q].disconnect(se))}T=null,E=null,g.reset();for(let Q in m)delete m[Q];e.setRenderTarget(_),u=null,d=null,f=null,s=null,y=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let G=null,ne=null,ce=null;v.depth&&(ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,G=v.stencil?lo:qr,ne=v.stencil?co:As);let _e={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(_e),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new An(d.textureWidth,d.textureHeight,{format:Wn,type:Hn,depthTexture:new tr(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let G={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,G),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new An(u.framebufferWidth,u.framebufferHeight,{format:Wn,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Q){for(let se=0;se<Q.removed.length;se++){let G=Q.removed[se],ne=M.indexOf(G);ne>=0&&(M[ne]=null,b[ne].disconnect(G))}for(let se=0;se<Q.added.length;se++){let G=Q.added[se],ne=M.indexOf(G);if(ne===-1){for(let _e=0;_e<b.length;_e++)if(_e>=M.length){M.push(G),ne=_e;break}else if(M[_e]===null){M[_e]=G,ne=_e;break}if(ne===-1)break}let ce=b[ne];ce&&ce.connect(G)}}let U=new k,z=new k;function V(Q,se,G){U.setFromMatrixPosition(se.matrixWorld),z.setFromMatrixPosition(G.matrixWorld);let ne=U.distanceTo(z),ce=se.projectionMatrix.elements,_e=G.projectionMatrix.elements,le=ce[14]/(ce[10]-1),N=ce[14]/(ce[10]+1),j=(ce[9]+1)/ce[5],X=(ce[9]-1)/ce[5],H=(ce[8]-1)/ce[0],Y=(_e[8]+1)/_e[0],he=le*H,te=le*Y,oe=ne/(-H+Y),ge=oe*-H;if(se.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ge),Q.translateZ(oe),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),ce[10]===-1)Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let be=le+oe,F=N+oe,A=he-ge,q=te+(ne-ge),ee=j*N/F*be,fe=X*N/F*be;Q.projectionMatrix.makePerspective(A,q,ee,fe,be,F),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function J(Q,se){se===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(se.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let se=Q.near,G=Q.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(G=g.depthFar)),R.near=S.near=w.near=se,R.far=S.far=w.far=G,(T!==R.near||E!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),T=R.near,E=R.far),R.layers.mask=Q.layers.mask|6,w.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let ne=Q.parent,ce=R.cameras;J(R,ne);for(let _e=0;_e<ce.length;_e++)J(ce[_e],ne);ce.length===2?V(R,w,S):R.projectionMatrix.copy(w.projectionMatrix),K(Q,R,ne)};function K(Q,se,G){G===null?Q.matrix.copy(se.matrixWorld):(Q.matrix.copy(G.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(se.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Yr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(Q){c=Q,d!==null&&(d.fixedFoveation=Q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Q){return m[Q]};let ue=null;function Ee(Q,se){if(h=se.getViewerPose(l||a),p=se,h!==null){let G=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let ne=!1;G.length!==R.cameras.length&&(R.cameras.length=0,ne=!0);for(let N=0;N<G.length;N++){let j=G[N],X=null;if(u!==null)X=u.getViewport(j);else{let Y=f.getViewSubImage(d,j);X=Y.viewport,N===0&&(e.setRenderTargetTextures(y,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(y))}let H=O[N];H===void 0&&(H=new jt,H.layers.enable(N),H.viewport=new nt,O[N]=H),H.matrix.fromArray(j.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(j.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(X.x,X.y,X.width,X.height),N===0&&(R.matrix.copy(H.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ne===!0&&R.cameras.push(H)}let ce=s.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let N=f.getDepthInformation(G[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(ce&&ce.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<G.length;N++){let j=G[N].camera;if(j){let X=m[j];X||(X=new jo,m[j]=X);let H=f.getCameraImage(j);X.sourceTexture=H}}}}for(let G=0;G<b.length;G++){let ne=M[G],ce=b[G];ne!==null&&ce!==void 0&&ce.update(ne,se,l||a)}ue&&ue(Q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),p=null}let Re=new sp;Re.setAnimationLoop(Ee),this.setAnimationLoop=function(Q){ue=Q},this.dispose=function(){}}},dr=new Cn,F_=new Ke;function B_(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ou(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,v,_):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ln&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ln&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=e.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,dr.copy(y),dr.x*=-1,dr.y*=-1,dr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),g.envMapRotation.value.setFromMatrix4(F_.makeRotationFromEuler(dr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ln&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function O_(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function l(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let b=_.program;i.updateUBOMapping(v,b);let M=e.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let _=f();v.__bindingPointIndex=_;let y=n.createBuffer(),b=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,I=y.length;M<I;M++){let C=Array.isArray(y[M])?y[M]:[y[M]];for(let w=0,S=C.length;w<S;w++){let O=C[w];if(u(O,M,w,b)===!0){let R=O.__offset,T=Array.isArray(O.value)?O.value:[O.value],E=0;for(let L=0;L<T.length;L++){let P=T[L],B=x(P);typeof P=="number"||typeof P=="boolean"?(O.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,R+E,O.__data)):P.isMatrix3?(O.__data[0]=P.elements[0],O.__data[1]=P.elements[1],O.__data[2]=P.elements[2],O.__data[3]=0,O.__data[4]=P.elements[3],O.__data[5]=P.elements[4],O.__data[6]=P.elements[5],O.__data[7]=0,O.__data[8]=P.elements[6],O.__data[9]=P.elements[7],O.__data[10]=P.elements[8],O.__data[11]=0):(P.toArray(O.__data,E),E+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,y,b){let M=v.value,I=_+"_"+y;if(b[I]===void 0)return typeof M=="number"||typeof M=="boolean"?b[I]=M:b[I]=M.clone(),!0;{let C=b[I];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return b[I]=M,!0}else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function p(v){let _=v.uniforms,y=0,b=16;for(let I=0,C=_.length;I<C;I++){let w=Array.isArray(_[I])?_[I]:[_[I]];for(let S=0,O=w.length;S<O;S++){let R=w[S],T=Array.isArray(R.value)?R.value:[R.value];for(let E=0,L=T.length;E<L;E++){let P=T[E],B=x(P),U=y%b,z=U%B.boundary,V=U+z;y+=z,V!==0&&b-V<B.storage&&(y+=b-V),R.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=B.storage}}}let M=y%b;return M>0&&(y+=b-M),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var Nl=class{constructor(e={}){let{canvas:t=Ed(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=on;let M=0,I=0,C=null,w=-1,S=null,O=new nt,R=new nt,T=null,E=new Fe(0),L=0,P=t.width,B=t.height,U=1,z=null,V=null,J=new nt(0,0,P,B),K=new nt(0,0,P,B),ue=!1,Ee=new eo,Re=!1,Q=!1,se=new Ke,G=new k,ne=new nt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function le(){return C===null?U:1}let N=i;function j(D,Z){return t.getContext(D,Z)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Me,!1),N===null){let Z="webgl2";if(N=j(Z,D),N===null)throw j(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let X,H,Y,he,te,oe,ge,be,F,A,q,ee,fe,ie,Le,me,Te,Ie,ye,Pe,Ge,Be,Ce,We;function W(){X=new n2(N),X.init(),Be=new D_(N,X),H=new Jx(N,X,e,Be),Y=new P_(N,X),H.reversedDepthBuffer&&d&&Y.buffers.depth.setReversed(!0),he=new r2(N),te=new __,oe=new L_(N,X,Y,te,H,Be,he),ge=new $x(y),be=new t2(y),F=new u1(N),Ce=new Yx(N,F),A=new i2(N,F,he,Ce),q=new a2(N,A,F,he),ye=new o2(N,H,oe),me=new jx(te),ee=new x_(y,ge,be,X,H,Ce,me),fe=new B_(y,te),ie=new y_,Le=new E_(X),Ie=new qx(y,ge,be,Y,q,u,c),Te=new R_(y,q,H),We=new O_(N,he,H,Y),Pe=new Zx(N,X,he),Ge=new s2(N,X,he),he.programs=ee.programs,y.capabilities=H,y.extensions=X,y.properties=te,y.renderLists=ie,y.shadowMap=Te,y.state=Y,y.info=he}W();let Se=new wu(y,N);this.xr=Se,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=X.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=X.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(D){D!==void 0&&(U=D,this.setSize(P,B,!1))},this.getSize=function(D){return D.set(P,B)},this.setSize=function(D,Z,re=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,B=Z,t.width=Math.floor(D*U),t.height=Math.floor(Z*U),re===!0&&(t.style.width=D+"px",t.style.height=Z+"px"),this.setViewport(0,0,D,Z)},this.getDrawingBufferSize=function(D){return D.set(P*U,B*U).floor()},this.setDrawingBufferSize=function(D,Z,re){P=D,B=Z,U=re,t.width=Math.floor(D*re),t.height=Math.floor(Z*re),this.setViewport(0,0,D,Z)},this.getCurrentViewport=function(D){return D.copy(O)},this.getViewport=function(D){return D.copy(J)},this.setViewport=function(D,Z,re,ae){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,Z,re,ae),Y.viewport(O.copy(J).multiplyScalar(U).round())},this.getScissor=function(D){return D.copy(K)},this.setScissor=function(D,Z,re,ae){D.isVector4?K.set(D.x,D.y,D.z,D.w):K.set(D,Z,re,ae),Y.scissor(R.copy(K).multiplyScalar(U).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(D){Y.setScissorTest(ue=D)},this.setOpaqueSort=function(D){z=D},this.setTransparentSort=function(D){V=D},this.getClearColor=function(D){return D.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(D=!0,Z=!0,re=!0){let ae=0;if(D){let $=!1;if(C!==null){let we=C.texture.format;$=we===Qc||we===Kc||we===$c}if($){let we=C.texture.type,Ue=we===Hn||we===As||we===ao||we===co||we===Zc||we===Jc,ze=Ie.getClearColor(),Oe=Ie.getClearAlpha(),Je=ze.r,$e=ze.g,Xe=ze.b;Ue?(p[0]=Je,p[1]=$e,p[2]=Xe,p[3]=Oe,N.clearBufferuiv(N.COLOR,0,p)):(x[0]=Je,x[1]=$e,x[2]=Xe,x[3]=Oe,N.clearBufferiv(N.COLOR,0,x))}else ae|=N.COLOR_BUFFER_BIT}Z&&(ae|=N.DEPTH_BUFFER_BIT),re&&(ae|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ie.dispose(),ie.dispose(),Le.dispose(),te.dispose(),ge.dispose(),be.dispose(),q.dispose(),Ce.dispose(),We.dispose(),ee.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Jt),Se.removeEventListener("sessionend",Xi),ci.stop()};function Ae(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=he.autoReset,Z=Te.enabled,re=Te.autoUpdate,ae=Te.needsUpdate,$=Te.type;W(),he.autoReset=D,Te.enabled=Z,Te.autoUpdate=re,Te.needsUpdate=ae,Te.type=$}function Me(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function xe(D){let Z=D.target;Z.removeEventListener("dispose",xe),ke(Z)}function ke(D){Ye(D),te.remove(D)}function Ye(D){let Z=te.get(D).programs;Z!==void 0&&(Z.forEach(function(re){ee.releaseProgram(re)}),D.isShaderMaterial&&ee.releaseShaderCache(D))}this.renderBufferDirect=function(D,Z,re,ae,$,we){Z===null&&(Z=ce);let Ue=$.isMesh&&$.matrixWorld.determinant()<0,ze=Bs(D,Z,re,ae,$);Y.setMaterial(ae,Ue);let Oe=re.index,Je=1;if(ae.wireframe===!0){if(Oe=A.getWireframeAttribute(re),Oe===void 0)return;Je=2}let $e=re.drawRange,Xe=re.attributes.position,at=$e.start*Je,St=($e.start+$e.count)*Je;we!==null&&(at=Math.max(at,we.start*Je),St=Math.min(St,(we.start+we.count)*Je)),Oe!==null?(at=Math.max(at,0),St=Math.min(St,Oe.count)):Xe!=null&&(at=Math.max(at,0),St=Math.min(St,Xe.count));let kt=St-at;if(kt<0||kt===1/0)return;Ce.setup($,ae,ze,re,Oe);let It,wt=Pe;if(Oe!==null&&(It=F.get(Oe),wt=Ge,wt.setIndex(It)),$.isMesh)ae.wireframe===!0?(Y.setLineWidth(ae.wireframeLinewidth*le()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if($.isLine){let qe=ae.linewidth;qe===void 0&&(qe=1),Y.setLineWidth(qe*le()),$.isLineSegments?wt.setMode(N.LINES):$.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else $.isPoints?wt.setMode(N.POINTS):$.isSprite&&wt.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(X.get("WEBGL_multi_draw"))wt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let qe=$._multiDrawStarts,Nt=$._multiDrawCounts,dt=$._multiDrawCount,Nn=Oe?F.get(Oe).bytesPerElement:1,Er=te.get(ae).currentProgram.getUniforms();for(let Fn=0;Fn<dt;Fn++)Er.setValue(N,"_gl_DrawID",Fn),wt.render(qe[Fn]/Nn,Nt[Fn])}else if($.isInstancedMesh)wt.renderInstances(at,kt,$.count);else if(re.isInstancedBufferGeometry){let qe=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Nt=Math.min(re.instanceCount,qe);wt.renderInstances(at,kt,Nt)}else wt.render(at,kt)};function He(D,Z,re){D.transparent===!0&&D.side===Zt&&D.forceSinglePass===!1?(D.side=ln,D.needsUpdate=!0,hi(D,Z,re),D.side=zn,D.needsUpdate=!0,hi(D,Z,re),D.side=Zt):hi(D,Z,re)}this.compile=function(D,Z,re=null){re===null&&(re=D),m=Le.get(re),m.init(Z),_.push(m),re.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),D!==re&&D.traverseVisible(function($){$.isLight&&$.layers.test(Z.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let ae=new Set;return D.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let we=$.material;if(we)if(Array.isArray(we))for(let Ue=0;Ue<we.length;Ue++){let ze=we[Ue];He(ze,re,$),ae.add(ze)}else He(we,re,$),ae.add(we)}),m=_.pop(),ae},this.compileAsync=function(D,Z,re=null){let ae=this.compile(D,Z,re);return new Promise($=>{function we(){if(ae.forEach(function(Ue){te.get(Ue).currentProgram.isReady()&&ae.delete(Ue)}),ae.size===0){$(D);return}setTimeout(we,10)}X.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let et=null;function dn(D){et&&et(D)}function Jt(){ci.stop()}function Xi(){ci.start()}let ci=new sp;ci.setAnimationLoop(dn),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(D){et=D,Se.setAnimationLoop(D),D===null?ci.stop():ci.start()},Se.addEventListener("sessionstart",Jt),Se.addEventListener("sessionend",Xi),this.render=function(D,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Z),Z=Se.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,Z,C),m=Le.get(D,_.length),m.init(Z),_.push(m),se.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Ee.setFromProjectionMatrix(se,gi,Z.reversedDepth),Q=this.localClippingEnabled,Re=me.init(this.clippingPlanes,Q),g=ie.get(D,v.length),g.init(),v.push(g),Se.enabled===!0&&Se.isPresenting===!0){let we=y.xr.getDepthSensingMesh();we!==null&&qi(we,Z,-1/0,y.sortObjects)}qi(D,Z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(z,V),_e=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,_e&&Ie.addToRenderList(g,D),this.info.render.frame++,Re===!0&&me.beginShadows();let re=m.state.shadowsArray;Te.render(re,D,Z),Re===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ae=g.opaque,$=g.transmissive;if(m.setupLights(),Z.isArrayCamera){let we=Z.cameras;if($.length>0)for(let Ue=0,ze=we.length;Ue<ze;Ue++){let Oe=we[Ue];Zi(ae,$,D,Oe)}_e&&Ie.render(D);for(let Ue=0,ze=we.length;Ue<ze;Ue++){let Oe=we[Ue];Yi(g,D,Oe,Oe.viewport)}}else $.length>0&&Zi(ae,$,D,Z),_e&&Ie.render(D),Yi(g,D,Z);C!==null&&I===0&&(oe.updateMultisampleRenderTarget(C),oe.updateRenderTargetMipmap(C)),D.isScene===!0&&D.onAfterRender(y,D,Z),Ce.resetDefaultState(),w=-1,S=null,_.pop(),_.length>0?(m=_[_.length-1],Re===!0&&me.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function qi(D,Z,re,ae){if(D.visible===!1)return;if(D.layers.test(Z.layers)){if(D.isGroup)re=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(Z);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Ee.intersectsSprite(D)){ae&&ne.setFromMatrixPosition(D.matrixWorld).applyMatrix4(se);let Ue=q.update(D),ze=D.material;ze.visible&&g.push(D,Ue,ze,re,ne.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Ee.intersectsObject(D))){let Ue=q.update(D),ze=D.material;if(ae&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ne.copy(D.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ne.copy(Ue.boundingSphere.center)),ne.applyMatrix4(D.matrixWorld).applyMatrix4(se)),Array.isArray(ze)){let Oe=Ue.groups;for(let Je=0,$e=Oe.length;Je<$e;Je++){let Xe=Oe[Je],at=ze[Xe.materialIndex];at&&at.visible&&g.push(D,Ue,at,re,ne.z,Xe)}}else ze.visible&&g.push(D,Ue,ze,re,ne.z,null)}}let we=D.children;for(let Ue=0,ze=we.length;Ue<ze;Ue++)qi(we[Ue],Z,re,ae)}function Yi(D,Z,re,ae){let $=D.opaque,we=D.transmissive,Ue=D.transparent;m.setupLightsView(re),Re===!0&&me.setGlobalState(y.clippingPlanes,re),ae&&Y.viewport(O.copy(ae)),$.length>0&&li($,Z,re),we.length>0&&li(we,Z,re),Ue.length>0&&li(Ue,Z,re),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Zi(D,Z,re,ae){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ae.id]===void 0&&(m.state.transmissionRenderTarget[ae.id]=new An(1,1,{generateMipmaps:!0,type:X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float")?Ui:Hn,minFilter:Es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));let we=m.state.transmissionRenderTarget[ae.id],Ue=ae.viewport||O;we.setSize(Ue.z*y.transmissionResolutionScale,Ue.w*y.transmissionResolutionScale);let ze=y.getRenderTarget(),Oe=y.getActiveCubeFace(),Je=y.getActiveMipmapLevel();y.setRenderTarget(we),y.getClearColor(E),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),_e&&Ie.render(re);let $e=y.toneMapping;y.toneMapping=cs;let Xe=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),m.setupLightsView(ae),Re===!0&&me.setGlobalState(y.clippingPlanes,ae),li(D,re,ae),oe.updateMultisampleRenderTarget(we),oe.updateRenderTargetMipmap(we),X.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let St=0,kt=Z.length;St<kt;St++){let It=Z[St],wt=It.object,qe=It.geometry,Nt=It.material,dt=It.group;if(Nt.side===Zt&&wt.layers.test(ae.layers)){let Nn=Nt.side;Nt.side=ln,Nt.needsUpdate=!0,Ai(wt,re,ae,qe,Nt,dt),Nt.side=Nn,Nt.needsUpdate=!0,at=!0}}at===!0&&(oe.updateMultisampleRenderTarget(we),oe.updateRenderTargetMipmap(we))}y.setRenderTarget(ze,Oe,Je),y.setClearColor(E,L),Xe!==void 0&&(ae.viewport=Xe),y.toneMapping=$e}function li(D,Z,re){let ae=Z.isScene===!0?Z.overrideMaterial:null;for(let $=0,we=D.length;$<we;$++){let Ue=D[$],ze=Ue.object,Oe=Ue.geometry,Je=Ue.group,$e=Ue.material;$e.allowOverride===!0&&ae!==null&&($e=ae),ze.layers.test(re.layers)&&Ai(ze,Z,re,Oe,$e,Je)}}function Ai(D,Z,re,ae,$,we){D.onBeforeRender(y,Z,re,ae,$,we),D.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),$.onBeforeRender(y,Z,re,ae,D,we),$.transparent===!0&&$.side===Zt&&$.forceSinglePass===!1?($.side=ln,$.needsUpdate=!0,y.renderBufferDirect(re,Z,ae,$,D,we),$.side=zn,$.needsUpdate=!0,y.renderBufferDirect(re,Z,ae,$,D,we),$.side=Zt):y.renderBufferDirect(re,Z,ae,$,D,we),D.onAfterRender(y,Z,re,ae,$,we)}function hi(D,Z,re){Z.isScene!==!0&&(Z=ce);let ae=te.get(D),$=m.state.lights,we=m.state.shadowsArray,Ue=$.state.version,ze=ee.getParameters(D,$.state,we,Z,re),Oe=ee.getProgramCacheKey(ze),Je=ae.programs;ae.environment=D.isMeshStandardMaterial?Z.environment:null,ae.fog=Z.fog,ae.envMap=(D.isMeshStandardMaterial?be:ge).get(D.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&D.envMap===null?Z.environmentRotation:D.envMapRotation,Je===void 0&&(D.addEventListener("dispose",xe),Je=new Map,ae.programs=Je);let $e=Je.get(Oe);if($e!==void 0){if(ae.currentProgram===$e&&ae.lightsStateVersion===Ue)return ui(D,ze),$e}else ze.uniforms=ee.getUniforms(D),D.onBeforeCompile(ze,y),$e=ee.acquireProgram(ze,Oe),Je.set(Oe,$e),ae.uniforms=ze.uniforms;let Xe=ae.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xe.clippingPlanes=me.uniform),ui(D,ze),ae.needsLights=So(D),ae.lightsStateVersion=Ue,ae.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),ae.currentProgram=$e,ae.uniformsList=null,$e}function Ji(D){if(D.uniformsList===null){let Z=D.currentProgram.getUniforms();D.uniformsList=fo.seqWithValue(Z.seq,D.uniforms)}return D.uniformsList}function ui(D,Z){let re=te.get(D);re.outputColorSpace=Z.outputColorSpace,re.batching=Z.batching,re.batchingColor=Z.batchingColor,re.instancing=Z.instancing,re.instancingColor=Z.instancingColor,re.instancingMorph=Z.instancingMorph,re.skinning=Z.skinning,re.morphTargets=Z.morphTargets,re.morphNormals=Z.morphNormals,re.morphColors=Z.morphColors,re.morphTargetsCount=Z.morphTargetsCount,re.numClippingPlanes=Z.numClippingPlanes,re.numIntersection=Z.numClipIntersection,re.vertexAlphas=Z.vertexAlphas,re.vertexTangents=Z.vertexTangents,re.toneMapping=Z.toneMapping}function Bs(D,Z,re,ae,$){Z.isScene!==!0&&(Z=ce),oe.resetTextureUnits();let we=Z.fog,Ue=ae.isMeshStandardMaterial?Z.environment:null,ze=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ys,Oe=(ae.isMeshStandardMaterial?be:ge).get(ae.envMap||Ue),Je=ae.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,$e=!!re.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Xe=!!re.morphAttributes.position,at=!!re.morphAttributes.normal,St=!!re.morphAttributes.color,kt=cs;ae.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(kt=y.toneMapping);let It=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,wt=It!==void 0?It.length:0,qe=te.get(ae),Nt=m.state.lights;if(Re===!0&&(Q===!0||D!==S)){let bn=D===S&&ae.id===w;me.setState(ae,D,bn)}let dt=!1;ae.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Nt.state.version||qe.outputColorSpace!==ze||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==Oe||ae.fog===!0&&qe.fog!==we||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==me.numPlanes||qe.numIntersection!==me.numIntersection)||qe.vertexAlphas!==Je||qe.vertexTangents!==$e||qe.morphTargets!==Xe||qe.morphNormals!==at||qe.morphColors!==St||qe.toneMapping!==kt||qe.morphTargetsCount!==wt)&&(dt=!0):(dt=!0,qe.__version=ae.version);let Nn=qe.currentProgram;dt===!0&&(Nn=hi(ae,Z,$));let Er=!1,Fn=!1,wo=!1,Ft=Nn.getUniforms(),jn=qe.uniforms;if(Y.useProgram(Nn.program)&&(Er=!0,Fn=!0,wo=!0),ae.id!==w&&(w=ae.id,Fn=!0),Er||S!==D){Y.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ft.setValue(N,"projectionMatrix",D.projectionMatrix),Ft.setValue(N,"viewMatrix",D.matrixWorldInverse);let En=Ft.map.cameraPosition;En!==void 0&&En.setValue(N,G.setFromMatrixPosition(D.matrixWorld)),H.logarithmicDepthBuffer&&Ft.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ft.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Fn=!0,wo=!0)}if($.isSkinnedMesh){Ft.setOptional(N,$,"bindMatrix"),Ft.setOptional(N,$,"bindMatrixInverse");let bn=$.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ft.setValue(N,"boneTexture",bn.boneTexture,oe))}$.isBatchedMesh&&(Ft.setOptional(N,$,"batchingTexture"),Ft.setValue(N,"batchingTexture",$._matricesTexture,oe),Ft.setOptional(N,$,"batchingIdTexture"),Ft.setValue(N,"batchingIdTexture",$._indirectTexture,oe),Ft.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&Ft.setValue(N,"batchingColorTexture",$._colorsTexture,oe));let $n=re.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&ye.update($,re,Nn),(Fn||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Ft.setValue(N,"receiveShadow",$.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(jn.envMap.value=Oe,jn.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Z.environment!==null&&(jn.envMapIntensity.value=Z.environmentIntensity),Fn&&(Ft.setValue(N,"toneMappingExposure",y.toneMappingExposure),qe.needsLights&&Os(jn,wo),we&&ae.fog===!0&&fe.refreshFogUniforms(jn,we),fe.refreshMaterialUniforms(jn,ae,U,B,m.state.transmissionRenderTarget[D.id]),fo.upload(N,Ji(qe),jn,oe)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(fo.upload(N,Ji(qe),jn,oe),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ft.setValue(N,"center",$.center),Ft.setValue(N,"modelViewMatrix",$.modelViewMatrix),Ft.setValue(N,"normalMatrix",$.normalMatrix),Ft.setValue(N,"modelMatrix",$.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){let bn=ae.uniformsGroups;for(let En=0,eh=bn.length;En<eh;En++){let ks=bn[En];We.update(ks,Nn),We.bind(ks,Nn)}}return Nn}function Os(D,Z){D.ambientLightColor.needsUpdate=Z,D.lightProbe.needsUpdate=Z,D.directionalLights.needsUpdate=Z,D.directionalLightShadows.needsUpdate=Z,D.pointLights.needsUpdate=Z,D.pointLightShadows.needsUpdate=Z,D.spotLights.needsUpdate=Z,D.spotLightShadows.needsUpdate=Z,D.rectAreaLights.needsUpdate=Z,D.hemisphereLights.needsUpdate=Z}function So(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(D,Z,re){let ae=te.get(D);ae.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),te.get(D.texture).__webglTexture=Z,te.get(D.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:re,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,Z){let re=te.get(D);re.__webglFramebuffer=Z,re.__useDefaultFramebuffer=Z===void 0};let Ql=N.createFramebuffer();this.setRenderTarget=function(D,Z=0,re=0){C=D,M=Z,I=re;let ae=!0,$=null,we=!1,Ue=!1;if(D){let Oe=te.get(D);if(Oe.__useDefaultFramebuffer!==void 0)Y.bindFramebuffer(N.FRAMEBUFFER,null),ae=!1;else if(Oe.__webglFramebuffer===void 0)oe.setupRenderTarget(D);else if(Oe.__hasExternalTextures)oe.rebindTextures(D,te.get(D.texture).__webglTexture,te.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Xe=D.depthTexture;if(Oe.__boundDepthTexture!==Xe){if(Xe!==null&&te.has(Xe)&&(D.width!==Xe.image.width||D.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(D)}}let Je=D.texture;(Je.isData3DTexture||Je.isDataArrayTexture||Je.isCompressedArrayTexture)&&(Ue=!0);let $e=te.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray($e[Z])?$=$e[Z][re]:$=$e[Z],we=!0):D.samples>0&&oe.useMultisampledRTT(D)===!1?$=te.get(D).__webglMultisampledFramebuffer:Array.isArray($e)?$=$e[re]:$=$e,O.copy(D.viewport),R.copy(D.scissor),T=D.scissorTest}else O.copy(J).multiplyScalar(U).floor(),R.copy(K).multiplyScalar(U).floor(),T=ue;if(re!==0&&($=Ql),Y.bindFramebuffer(N.FRAMEBUFFER,$)&&ae&&Y.drawBuffers(D,$),Y.viewport(O),Y.scissor(R),Y.setScissorTest(T),we){let Oe=te.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Oe.__webglTexture,re)}else if(Ue){let Oe=Z;for(let Je=0;Je<D.textures.length;Je++){let $e=te.get(D.textures[Je]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Je,$e.__webglTexture,re,Oe)}}else if(D!==null&&re!==0){let Oe=te.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Oe.__webglTexture,re)}w=-1},this.readRenderTargetPixels=function(D,Z,re,ae,$,we,Ue,ze=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe){Y.bindFramebuffer(N.FRAMEBUFFER,Oe);try{let Je=D.textures[ze],$e=Je.format,Xe=Je.type;if(!H.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!H.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=D.width-ae&&re>=0&&re<=D.height-$&&(D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels(Z,re,ae,$,Be.convert($e),Be.convert(Xe),we))}finally{let Je=C!==null?te.get(C).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(D,Z,re,ae,$,we,Ue,ze=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=te.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ue!==void 0&&(Oe=Oe[Ue]),Oe)if(Z>=0&&Z<=D.width-ae&&re>=0&&re<=D.height-$){Y.bindFramebuffer(N.FRAMEBUFFER,Oe);let Je=D.textures[ze],$e=Je.format,Xe=Je.type;if(!H.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!H.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,we.byteLength,N.STREAM_READ),D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ze),N.readPixels(Z,re,ae,$,Be.convert($e),Be.convert(Xe),0);let St=C!==null?te.get(C).__webglFramebuffer:null;Y.bindFramebuffer(N.FRAMEBUFFER,St);let kt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Ad(N,kt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,we),N.deleteBuffer(at),N.deleteSync(kt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,Z=null,re=0){let ae=Math.pow(2,-re),$=Math.floor(D.image.width*ae),we=Math.floor(D.image.height*ae),Ue=Z!==null?Z.x:0,ze=Z!==null?Z.y:0;oe.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,re,0,0,Ue,ze,$,we),Y.unbindTexture()};let Pa=N.createFramebuffer(),La=N.createFramebuffer();this.copyTextureToTexture=function(D,Z,re=null,ae=null,$=0,we=null){we===null&&($!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=$,$=0):we=0);let Ue,ze,Oe,Je,$e,Xe,at,St,kt,It=D.isCompressedTexture?D.mipmaps[we]:D.image;if(re!==null)Ue=re.max.x-re.min.x,ze=re.max.y-re.min.y,Oe=re.isBox3?re.max.z-re.min.z:1,Je=re.min.x,$e=re.min.y,Xe=re.isBox3?re.min.z:0;else{let $n=Math.pow(2,-$);Ue=Math.floor(It.width*$n),ze=Math.floor(It.height*$n),D.isDataArrayTexture?Oe=It.depth:D.isData3DTexture?Oe=Math.floor(It.depth*$n):Oe=1,Je=0,$e=0,Xe=0}ae!==null?(at=ae.x,St=ae.y,kt=ae.z):(at=0,St=0,kt=0);let wt=Be.convert(Z.format),qe=Be.convert(Z.type),Nt;Z.isData3DTexture?(oe.setTexture3D(Z,0),Nt=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(oe.setTexture2DArray(Z,0),Nt=N.TEXTURE_2D_ARRAY):(oe.setTexture2D(Z,0),Nt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);let dt=N.getParameter(N.UNPACK_ROW_LENGTH),Nn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Er=N.getParameter(N.UNPACK_SKIP_PIXELS),Fn=N.getParameter(N.UNPACK_SKIP_ROWS),wo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Je),N.pixelStorei(N.UNPACK_SKIP_ROWS,$e),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xe);let Ft=D.isDataArrayTexture||D.isData3DTexture,jn=Z.isDataArrayTexture||Z.isData3DTexture;if(D.isDepthTexture){let $n=te.get(D),bn=te.get(Z),En=te.get($n.__renderTarget),eh=te.get(bn.__renderTarget);Y.bindFramebuffer(N.READ_FRAMEBUFFER,En.__webglFramebuffer),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,eh.__webglFramebuffer);for(let ks=0;ks<Oe;ks++)Ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.get(D).__webglTexture,$,Xe+ks),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.get(Z).__webglTexture,we,kt+ks)),N.blitFramebuffer(Je,$e,Ue,ze,at,St,Ue,ze,N.DEPTH_BUFFER_BIT,N.NEAREST);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||D.isRenderTargetTexture||te.has(D)){let $n=te.get(D),bn=te.get(Z);Y.bindFramebuffer(N.READ_FRAMEBUFFER,Pa),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,La);for(let En=0;En<Oe;En++)Ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$n.__webglTexture,$,Xe+En):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$n.__webglTexture,$),jn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,bn.__webglTexture,we,kt+En):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bn.__webglTexture,we),$!==0?N.blitFramebuffer(Je,$e,Ue,ze,at,St,Ue,ze,N.COLOR_BUFFER_BIT,N.NEAREST):jn?N.copyTexSubImage3D(Nt,we,at,St,kt+En,Je,$e,Ue,ze):N.copyTexSubImage2D(Nt,we,at,St,Je,$e,Ue,ze);Y.bindFramebuffer(N.READ_FRAMEBUFFER,null),Y.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else jn?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(Nt,we,at,St,kt,Ue,ze,Oe,wt,qe,It.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(Nt,we,at,St,kt,Ue,ze,Oe,wt,It.data):N.texSubImage3D(Nt,we,at,St,kt,Ue,ze,Oe,wt,qe,It):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,we,at,St,Ue,ze,wt,qe,It.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,we,at,St,It.width,It.height,wt,It.data):N.texSubImage2D(N.TEXTURE_2D,we,at,St,Ue,ze,wt,qe,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Er),N.pixelStorei(N.UNPACK_SKIP_ROWS,Fn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,wo),we===0&&Z.generateMipmaps&&N.generateMipmap(Nt),Y.unbindTexture()},this.initRenderTarget=function(D){te.get(D).__webglFramebuffer===void 0&&oe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?oe.setTextureCube(D,0):D.isData3DTexture?oe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?oe.setTexture2DArray(D,0):oe.setTexture2D(D,0),Y.unbindTexture()},this.resetState=function(){M=0,I=0,C=null,Y.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}};function mo(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new ut,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=lp(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let p=lp(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function lp(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new Tt(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+f,p,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var zt=n=>(n-800)/90,Wt=n=>(n-530)/49,Cs=(n,e)=>({x:n*90+800,y:e*49+530}),Qe=(n,e,t,i,s=0,r="stone",a=s)=>({l:n,n:e,r:t,b:i,h:s,mat:r,end:a}),Ut=(n,e,t,i,s,r=0,a="brick")=>Qe(n,e,t,i,s,a,r),hp=n=>({tiles:[Qe(-6,-6,6,3,0,n?"walnut":"indigo"),Ut(-1.65,3,1.65,5,0,-.9,"wood"),Qe(-4,5,4,8,-.9,"wood")],blocks:[...n?[[-.73,-4.55,.73,-3.12]]:[[-1.2,.42,-.71,1.86],[.71,.42,1.2,1.86]],[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),hn={quay:{tiles:[Qe(-13,-3,13,5,0,"stone"),Qe(-2,5,2,10.6,0,"wood"),Qe(2,7.4,7.6,10.6,0,"wood"),Qe(-7.6,7.4,-2,10.6,0,"wood"),Qe(-6.1,5,-3.85,7.4,0,"wood"),Qe(3.85,5,6.1,7.4,0,"wood"),Qe(-13,-5,-9,-3),Qe(9,-5,13,-3),Ut(-2.22,-8,2.22,-3,2.4),Ut(-12.7,-8,-9.25,-5,2.4),Ut(9.25,-8,12.7,-5,2.4),Qe(-13,-14,13,-8,2.4,"cobble"),Ut(-5.6,-17,-2.35,-14,3.9,2.4),Qe(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-7.55,9.62,-5.88,10.6],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[Qe(-9.27,-4,9.27,4,0,"walnut"),Ut(-1.3,4,1.3,6.75,0,-1.4,"wood"),Qe(-9,6.75,8.75,11,-1.4,"walnut"),Ut(-4.55,4,-2.38,6.75,0,-1.4,"wood")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[.17,1.55,2.21,2.31],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[Qe(-10,-3.38,10,3.38,0,"slate"),Ut(-10,3.38,-7.9,6.1,0,-1.5,"brass"),Ut(7.9,3.38,10,6.1,0,-1.5,"brass"),Qe(-10,6.1,10,9.4,-1.5,"wood"),Qe(-1.55,3.38,1.55,6.1,0,"slate",-1.5),Qe(-2,9.4,2,11.5,-1.5,"indigo")],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[Qe(-12,-2,-5,8,0,"moss"),Qe(5,-2,12,8,0,"moss"),Qe(-5,4.55,5,7.22,0,"wood"),Qe(-1.82,1.04,1.82,4.55,0,"indigo"),Ut(-10.8,-6,-7.5,-2,2.1,0,"moss"),Ut(6.72,-6,9.93,-2,2.1,0,"moss"),Qe(-12,-11,-4,-6,2.1,"moss"),Qe(4,-11.5,12,-6,2.1,"moss"),Qe(-4,-9.59,4,-6.44,2.1,"wood"),Ut(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),Qe(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-.78,1,.78,1.89],[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[Qe(-9.7,0,9.7,8,0,"slate"),Ut(-2.95,-4,2.95,0,1.8,0),Qe(-8,-8,8,-4,1.8,"slate"),Ut(-5.96,-11,-3,-8,3.4,1.8),Ut(3,-11,5.96,-8,3.4,1.8),Qe(-7.2,-15.6,7.2,-11,3.4,"slate"),Ut(-1.59,-11,1.59,-8,3.4,1.8,"indigo")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-2,-15.6,2,-14.5]]},bay:{tiles:[Qe(-10,6,10,11,0,"stone"),Qe(-2,11,2,13.5,0,"wood"),...[-1,1].flatMap(n=>[Ut(n*6-1.46,2,n*6+1.46,6,1.6,0,"moss"),Qe(n*6-4,-3,n*6+4,2,1.6,"mosaic"),Ut(n*5-1.38,-7,n*5+1.38,-3,3.35,1.6,"moss")]),Qe(-2,-.92,2,1.52,1.6,"wood"),Qe(-9.5,-12,9.5,-7,3.35,"stone")],blocks:[[-9.95,6,-7.6,7.1],[7.6,6,9.95,7.1],[-9.9,-3,-7.02,-1.65],[7.02,-3,9.9,-1.65],[-9.5,-12,9.5,-11.23],[-7.82,-11.24,-5.56,-10.31],[-1.65,-11.25,1.65,-10.04],[-9.85,10,-6.6,11],[6.6,10,9.85,11]]},lane:{tiles:[Qe(-10,7,10,12,0,"indigo"),Ut(5.32,3,8.35,7,1.75,0,"brass"),Qe(-10,-2,10,3,1.75,"slate"),Ut(-8.35,-6,-5.32,-2,3.5,1.75,"brass"),Qe(-10,-11,10,-6,3.5,"indigo")],blocks:[[-10,7,4.55,7.93],[-10,10.99,-8.2,12],[8.2,10.99,10,12],[-4.55,-2,10,-1.07],[-10,-11,10,-10.12],[-7.82,-10.12,-5.56,-9.45],[-1.42,-10.12,1.42,-9.32]]},hall:{tiles:[Qe(-7,-5.4,7,1.4,0,"walnut"),Ut(-2,1.4,2,3.6,0,-1.08,"wood"),Qe(-6,3.6,6,7.2,-1.08,"indigo")],blocks:[[-7,-5.4,7,-3.58],[-6.73,-2.3,-3.12,-.62],[3.12,-2.3,6.73,-.62],[-6,3.6,-4.4,5],[4.4,3.6,6,5]]},model:{tiles:[Qe(-7.8,-5,7.8,-.6,1.65,"indigo"),Ut(-5.6,-.6,-3,2.6,1.65,0,"brass"),Ut(3,-.6,5.6,2.6,1.65,0,"brass"),Qe(-8,2.6,8,6.8,0,"slate"),Ut(-1.8,6.8,1.8,10,0,-1.65,"brass"),Qe(-7,10,7,14.5,-1.65,"walnut")],blocks:[[-7.8,-5,7.8,-4.48],[-2.36,-4.5,2.36,-2.72],[-2.34,2.6,2.34,4.19],[-7,10,-3.22,11.48],[3.22,10,7,11.48]]},clock:hp(!0),customs:hp(!1)},up=hn.pass.tiles,fp=up.concat([{...Qe(12,2.63,15.6,4.83,0,"indigo"),moving:!0},{...Qe(15.6,1.95,18.3,5.36,0,"moss"),moving:!0}]);hn.pass.tiles=fp;function dp(n){let e=n?fp:up;hn.pass.tiles!==e&&(hn.pass.tiles=e,Bl.delete("pass"))}var pp=({l:n,n:e,r:t,b:i},s,r)=>s>=n-1e-7&&s<=t+1e-7&&r>=e-1e-7&&r<=i+1e-7,Ol=(n,e)=>n.h+(n.end-n.h)*(e-n.n)/(n.b-n.n);function _a(n,e,t,i,s){let r=1.38+.5*s,a=r;for(let o of hn[n].tiles){if(o.h===o.end||e<o.l||e>o.r)continue;let c=Math.max(0,1-Math.max(0,o.n-t,t-o.b)/.67),l=(o.b-o.n)/Math.ceil(Math.abs(o.h-o.end)/.158),h=Math.min(r,l*2*(1+s)/Math.max(.01,Math.abs(i)));a=Math.min(a,r+(h-r)*c*c*(3-2*c))}return a}function In(n,e,t){let i=hn[n]?.tiles.find(s=>pp(s,e,t));return i?Ol(i,t):0}function go(n,e,t){let i=hn[n];if(i.blocks.some(([s,r,a,o])=>e>=s-.21&&e<=a+.21&&t>=r-.21&&t<=o+.21))return!1;for(let[s,r]of k_)if(!i.tiles.some(a=>pp(a,e+s,t+r)))return!1;return!0}var k_=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],mp={};for(let[n,e]of Object.entries(hn)){let t=new Set,i=new Set;for(let{l:s,n:r,r:a,b:o}of e.tiles)for(let c of[-.25,0,.25])t.add(s+c),t.add(a+c),i.add(r+c),i.add(o+c);for(let[s,r,a,o]of e.blocks)t.add(s-.21),t.add(a+.21),i.add(r-.21),i.add(o+.21);mp[n]=[[...t],[...i]]}function wn(n,e,t,i,s){if(!go(n,i,s))return!1;let r=i-e,a=s-t,[o,c]=mp[n],l=[0,1];if(r)for(let h of o){let f=(h-e)/r;f>0&&f<1&&l.push(f)}if(a)for(let h of c){let f=(h-t)/a;f>0&&f<1&&l.push(f)}l.sort((h,f)=>h-f);for(let h=1;h<l.length;h++){let f=(l[h-1]+l[h])*.5;if(!go(n,e+r*f,t+a*f))return!1}return!0}var Bl=new Map,z_=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function gp(n){if(Bl.has(n))return Bl.get(n);let e=[],t=new Map,i=(r,a)=>a*512+r,s=hn[n].tiles;for(let r=Math.floor(Math.min(...s.map(a=>a.l))*4);r<=Math.max(...s.map(a=>a.r))*4;r++)for(let a=Math.floor(Math.min(...s.map(o=>o.n))*4);a<=Math.max(...s.map(o=>o.b))*4;a++)go(n,r/4,a/4)&&(t.set(i(r,a),e.length),e.push({x:r/4,z:a/4,edges:[]}));for(let r of e)for(let[a,o]of z_){let c=t.get(i(4*r.x+a,4*r.z+o));c!==void 0&&wn(n,r.x,r.z,e[c].x,e[c].z)&&r.edges.push([c,a*o?Math.SQRT2:1])}return Bl.set(n,e),e}function Eu(n,e,t){let i=1/0,s=0;for(let r=0;r<n.length;r++){let a=(n[r].x-e)**2+(n[r].z-t)**2;a<i&&(i=a,s=r)}return s}function xp(n,e,t){if(go(n,e,t))return Cs(e,t);let i=gp(n),s=i[Eu(i,e,t)];return Cs(s.x,s.z)}function _p(n,e,t){let i=zt(e.x),s=Wt(e.y),r=zt(t.x),a=Wt(t.y);if(wn(n,i,s,r,a))return[Cs(r,a)];let o=gp(n),c=Eu(o,i,s),l=Eu(o,r,a),h=new Int32Array(o.length).fill(-1),f=new Float64Array(o.length).fill(1/0),d=new Uint8Array(o.length),u=new Map([[c,0]]);for(f[c]=0;u.size;){let m,v=1/0;for(let[_,y]of u)y<v&&(m=_,v=y);if(m===l)break;u.delete(m),d[m]=1;for(let[_,y]of o[m].edges){let b=f[m]+y;d[_]||b>=f[_]||(f[_]=b,h[_]=m,u.set(_,b+Math.hypot(o[_].x-o[l].x,o[_].z-o[l].z)*4))}}if(!Number.isFinite(f[l]))return[];let p=[{x:r,z:a}];for(let m=l;m!==-1;m=h[m])p.push(o[m]);let x=[],g={x:i,z:s};for(;p.length;){let m=p.findIndex(v=>wn(n,g.x,g.z,v.x,v.z));if(m<0)return[];g=p[m],x.push(Cs(g.x,g.z)),p.length=m}return x}var ve=Math.PI,ot=ve*2,vp=ve/180;function yp(n=351){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}var Tb=yp();function Au(n,e=!1){let t=new an(n);return t.colorSpace=on,t.wrapS=t.wrapT=Xr,t.magFilter=e?gn:Sn,t.anisotropy=e?1:4,t.needsUpdate=!0,t}function V_(){let n=document.createElement("canvas");n.width=n.height=128;let e=n.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])t.addColorStop(i,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),new Jo(n)}var bp=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic","indigo","bond","ivory","via","die","chrono","cell","register"],Mp=bp,kl=class{constructor(e,t,i){this.scene=e,this.images=t,this.key=i,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=V_(),this.r=yp(i.charCodeAt(0)*17+i.length),this.cube=new rt,this.bill=new nn}tex(e){return this.maps[e]||(this.maps[e]=Au(this.images[e])),this.maps[e]}surface(e){let t=String(e);if(this.mats[t])return this.mats[t];let i=bp.indexOf(t),s;if(i<0)s=new sn({vertexColors:!0});else{let r=i>=18&&i<27,a={vertexColors:!0,map:this.tex(e),side:r?Zt:zn,alphaTest:r?.45:0};["brass","slate","greenroof","walnut","indigo","bond","ivory","via","die","chrono"].includes(e)?s=new ct({...a,specular:e==="brass"?9793084:4602939,shininess:26}):s=new sn(a),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial","cell","die","chrono"].includes(e)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(e)?.65:.33))}return this.mats[t]=s}put(e,t,i,s,r,a=1,o=1,c=1,l=[0,0,0],h=[1,1],f=16777215,d=!0){let u=typeof t=="number"?"flat":t;u==="flat"&&(f=t);let p=u+Number(d);this.groups.has(p)||this.groups.set(p,{type:u,casts:d,geos:[]});let x=e.index?e.toNonIndexed():e.clone(),{uv:g,position:m}=x.attributes,v=new Float32Array(m.count*3),_=new Fe(f);for(let y=0;y<m.count;y++)v[y*3]=_.r,v[y*3+1]=_.g,v[y*3+2]=_.b,g.setXY(y,g.getX(y)*h[0],g.getY(y)*h[1]);x.setAttribute("color",new Tt(v,3)),x.scale(a,o,c),x.applyMatrix4(new Ke().makeRotationFromEuler(new Cn(...l,"YXZ"))),x.translate(i,s,r),this.groups.get(p).geos.push(x)}box(e,t,i,s,r,a,o,c=[0,0,0],l=[1,1],h=16777215,f=!0){this.put(this.cube,o,e,t,i,s,r,a,c,l,h,f)}panel(e,t,i,s,r,a,o=[0,0,0],c=[1,1],l=16777215,h=!1){this.put(this.bill,a,e,t,i,s,r,1,o,c,l,h)}floor(e,t,i,s,r,a=1,o=1,c=0,l=16777215){this.panel(e,c,t,i,s,r,[-ve/2,0,0],[a,o],l)}cyl(e,t,i,s,r,a,o=s,c=12,l=[0,0,0],h=!0){this.put(new cn(o,s,r,c),a,e,t,i,1,1,1,l,[1,1],16777215,h)}hoop(e,t,i,s,r,a,o=0,c=0,l=ot){this.put(new Rn(s,r,6,Math.max(16,Math.ceil(l*6)),l),a,e,t,i,1,1,1,[o,c,0])}beam(e,t,i,s){let r=new k(...e),a=new k(...t),o=a.clone().sub(r),c=new cn(i,i*1.1,o.length(),7);c.applyQuaternion(new _i().setFromUnitVectors(new k(0,1,0),o.normalize()));let l=r.lerp(a,.5);this.put(c,s,l.x,l.y,l.z)}mesh(e,t,i,s,r,a=!1){let o=new yt(e,t);return o.position.set(i,s,r),o.castShadow=a,o.receiveShadow=a,this.scene.add(o),o}glow(e,t,i,s,r,a=.6){let o=new Ks(new Ms({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:ti,opacity:a,fog:!1}));return o.position.set(e,t,i),o.scale.set(r,r,1),this.scene.add(o),this.effects.push(c=>o.material.opacity=a*(.94+.06*Math.sin(4*c+e*9))),o}contact(e,t,i,s,r,a=.64){let o=this.mesh(this.bill,new Dt({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:a}),e,t+.018,i);return o.scale.set(s,r,1),o.rotation.x=-ve/2,o}lamp(e,t,i,s,r,a,o=.07){let c=new aa(s,r,a,1.65);return c.position.set(e,t,i),this.scene.add(c),this.effects.push(l=>c.intensity=r*(1+o*Math.sin(2*l+e*8)+o*.38*Math.cos(6*l))),c}luminous(e,t,i,s,r,a=1.4){return this.mesh(e,new Dt({color:new Fe(r).multiplyScalar(a)}),t,i,s)}finish(){for(let{type:e,geos:t,casts:i}of this.groups.values()){let s=this.mesh(mo(t,!1),this.surface(e),0,0,0,i);s.receiveShadow=!0,s.name=e;for(let r of t)r.dispose()}return this.groups.clear(),this}dispose(){let e=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(t=>{t.geometry&&e.add(t.geometry),t.material&&e.add(t.material),t.shadow&&t.shadow.dispose()}),e.forEach(t=>t.dispose())}};var xo=12814921,Cu=8669232,va=1651e3,Sp=3700332,ya=15251820,G_=[-ve/2,0,0],Fi=[0,0,0];function wp(n){let e=new ct({vertexColors:!0,specular:6308140,shininess:28});e.customProgramCacheKey=()=>"chased-metal",n.mats.inlay=e;let t={value:new k};n.signal=t;let i={bay:r=>!!r.receiver?.twin?.done.power,lane:r=>!!r.receiver?.twin?.done.hold,hall:r=>!!r.receiver?.lit,model:r=>!!r.receiver?.runs?.length,quay:r=>r.stage>=2,clock:r=>r.finds.includes("divider"),customs:r=>r.finds.includes("tickets"),vault:r=>r.pump>=2,lab:r=>r.stage>=5,pass:r=>r.relay.length===3,spire:r=>r.checked}[n.key],s;return n.effects.push((r,a,o,c)=>{let l=i(a)?1:0;s=s==null||!r?l:gt.damp(s,l,4.5,c),t.value.set(r,s,r?1:0)}),(r,a,o=xo,c=.075)=>{let l=[],h=[],f=[],d=[],u=a.map(([m,v])=>new pe(m,v));l.push(u[0]);for(let m=1;m<u.length-1;m++){let v=u[m],_=u[m-1],y=u[m+1],b=Math.min(.235,_.distanceTo(v)*.38,y.distanceTo(v)*.38);if(b<.001)continue;let M=C=>C.clone().sub(v).setLength(b).add(v),I=new nr(M(_),v,M(y));l.push(...I.getPoints(5))}l.push(u.at(-1));let p=0,x=Math.max(.07,c*1.44);for(let m=0;m<l.length;m++){let v=l[m],_=l[m-1],y=l[m+1],b=C=>C.clone().sub(v).normalize(),M=(y?b(y):new pe).sub(_?b(_):new pe).normalize();_&&(p+=_.distanceTo(v));for(let C of[-1,1])h.push(v.x-M.y*x*C,r,v.y+M.x*x*C),f.push(p,C);let I=2*m;m&&d.push(I-2,I-1,I,I,I-1,I+1)}let g=new ut;g.setAttribute("position",new Ze(h,3)),g.setAttribute("uv",new Ze(f,2)),g.setIndex(d),g.computeVertexNormals(),n.put(g,"inlay",0,0,0,1,1,1,Fi,[1,1],o,!1),g.dispose()}}function Tp(n,e){n.uniforms.signal=e.signal,n.vertexShader=`varying vec2 channel;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 channel=uv;`),n.fragmentShader=`varying vec2 channel; uniform vec3 signal;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
    float across=abs(channel.y);
    float aa=clamp(fwidth(channel.y)*.58,.027,.43);
    float metal=1.-smoothstep(.37-aa,.37+aa,across);
    float rim=1.-smoothstep(.03,.1+aa,abs(across-.75));
    float nick=sin(19.*townPos.x+32.*townPos.z)*sin(61.*townPos.x-14.*townPos.z);
    float flint=1.-smoothstep(.05,.14+aa,abs(channel.y+.23));
    vec3 copper=outgoingLight*(.44+.18*nick+.5*flint);
    vec3 enamel=vec3(.015,.037,.038)+.047*outgoingLight;
    outgoingLight=mix(enamel,copper,metal+.53*rim)+vec3(.032,.016,.004)*rim;
    float front=cos(1.49*channel.x-signal.x*2.34);
    float wave=pow(max(0.,front),12.)*signal.z;
    vec3 pulse=mix(vec3(.81,.35,.08),vec3(.08,.78,.64),signal.y);
    outgoingLight+=pulse*(.042+.49*wave)*metal;
    #include <opaque_fragment>`)}function Ep(n,e,t,i,s=.56){let r=s*.425;n.cyl(e,t+.001,i,r,.012,Cu,r*.91,8,Fi,!1),n.cyl(e,t+.012,i,r*.9,.011,va,r*.83,8,Fi,!1),n.cyl(e,t+.021,i,r*.63,.011,xo,r*.55,8,Fi,!1),n.cyl(e,t+.03,i,r*.34,.009,Sp,r*.27,6,Fi,!1);for(let a of[-1,1])n.box(e+a*r*.71,t+.021,i,r*.17,.012,r*.2,ya,Fi,[1,1],16777215,!1)}function hs(n,e,t,i,s,r="chrono",a=Sp){let o=s/2,c=(l,h,f,d=48)=>n.cyl(e,t+h,i,s*l,.008,f,s*l-.008,d,Fi,!1);c(1,.001,Cu,24),c(.969,.009,"brass",24),c(.942,.017,va,48),c(.843,.025,a,48),c(.809,.033,Cu,48),c(.776,.041,va,48),n.put(new Yt(.743*s,64),r,e,t+.047,i,1,1,1,G_,[1,1],14868178,!1),n.hoop(e,t+.05,i,.744*s,.026*o,ya,ve/2);for(let l=0;l<64;l++){let h=ot*l/64,f=Math.cos(h),d=Math.sin(h),u=l%8===0,p=(x,g,m,v,_,y=0)=>n.box(e+s*f*x,t+g,i+s*d*x,m*o,.012,v*o,_,[0,-h+y,0],[1,1],16777215,!1);if(p(.894,.03,u?.22:l%2?.056:.105,u?.061:.026,l%2?xo:ya),!!u){p(.804,.053,.186,.186,xo,ve/4),p(.804,.062,.128,.128,va,ve/4),p(.804,.072,.076,.076,l%16===0?8443834:ya,ve/4);for(let x of[-1,1]){let g=h+x*.118;n.cyl(e+s*.911*Math.cos(g),t+.037,i+s*.911*Math.sin(g),.031*o,.014,xo,.018*o,6,Fi,!1)}}}if(r!=="chrono"){for(let l=0;l<4;l++){let h=l*ve/2,f=Math.sin(h),d=Math.cos(h);for(let u=-3;u<=3;u++){let p=u*.093*o;n.box(e+d*s*.24-f*p,t+.059,i+f*s*.24+d*p,.194*o,.015,.041*o,ya,[0,-h,0],[1,1],16777215,!1)}}n.box(e,t+.067,i,s*.433,.023,s*.433,xo,Fi,[1,1],16777215,!1),n.box(e,t+.083,i,s*.39,.014,s*.39,va,Fi,[1,1],16777215,!1),n.floor(e,i,s*.35,s*.35,"chip",1,1,t+.093,12705754)}}var ba=class n extends yt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new jt;let i=this,s=t.color!==void 0?new Fe(t.color):new Fe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Qn,f=new k,d=new k,u=new k,p=new Ke,x=new k(0,0,-1),g=new nt,m=new k,v=new k,_=new nt,y=new Ke,b=this.camera,M=new An(r,a,{samples:l,type:Ui}),I=new $t({name:c.name!==void 0?c.name:"unspecified",uniforms:Il.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=M.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(C,w,S){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),p.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(u),v.subVectors(d,x),v.reflect(f).negate(),v.add(d),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(f),b.lookAt(v),b.far=S.far,b.updateMatrixWorld(),b.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(b.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;_.x=(Math.sign(g.x)+R.elements[8])/R.elements[0],_.y=(Math.sign(g.y)+R.elements[9])/R.elements[5],_.z=-1,_.w=(1+R.elements[10])/R.elements[14],g.multiplyScalar(2/g.dot(_)),R.elements[2]=g.x,R.elements[6]=g.y,R.elements[10]=g.z+1-o,R.elements[14]=g.w,i.visible=!1;let T=C.getRenderTarget(),E=C.xr.enabled,L=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(M),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(w,b),C.xr.enabled=E,C.shadowMap.autoUpdate=L,C.setRenderTarget(T);let P=S.viewport;P!==void 0&&C.state.viewport(P),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};ba.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var gr=14788180,Ma=2636100,xr=9658415;function Ru(n,e,t,i){let s,r,a=0;n.effects.push((o,c)=>{let l=t(c);if(!o||!s)r=l,a=o?a:0;else{let h=Math.min(.12,Math.max(0,o-s)),f=gt.damp(r,l,4.7,h);if(a+=h*(f+r)*.5,r=f,i){let d=i(c);if(d!=null){let u=d-a;a+=Math.atan2(Math.sin(u),Math.cos(u))*(1-Math.exp(-4.8*h))}}}s=o,e.rotation.z=a})}var zl=class extends kl{plant(e,t,i,s,r="leaves",a=!0){let o=a?3:1;for(let c=0;c<o;c++)this.panel(e,t+c*s*.045,i+c*.035,s,s*.94,r,[-.18-c*.22,(c===1?-1:c===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(e,t,i,s="leaves",r=0){this.cyl(e,r+i*.29,t,i*.067,i*.6,"wood",i*.035,9);for(let a=0;a<8;a++){let o=a*2.4,c=a/8,l=Math.cos(o)*i*c*.42,h=Math.sin(o)*i*c*.39,f=r+i*(.93-c*.38);this.beam([e,r+i*.31,t],[e+l,f,t+h],i*.03,5453611),this.plant(e+l,f,t+h,i*(.54+this.r()*.25),s)}r>=0&&this.contact(e,r,t,i*.88,i*.74)}pot(e,t,i=.8,s="pink",r=0){this.cyl(e,r+i*.26,t,i*.22,i*.52,11031089,i*.35),this.cyl(e,r+i*.49,t,i*.37,i*.1,16759153),this.plant(e,r+i*.78,t,i*1.22,s),r<.1&&this.contact(e,r,t,i*1.7,i)}lantern(e,t,i,s=1,r=0,a=!1){if(r){this.cyl(e,t+r*.5,i,.056*s,r,Ma);for(let[o,c]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(e,t+o,i,c*s,.13,xr);t+=r}this.cyl(e,t,i,.23*s,.11*s,Ma,.17*s,6),this.cyl(e,t+.51*s,i,.33*s,.25*s,Ma,.07*s,6),this.cyl(e,t+.66*s,i,.065*s,.18*s,gr,.025*s),this.luminous(new cn(.18*s,.125*s,.38*s,6),e,t+.22*s,i,16759880,3.6);for(let o=0;o<6;o++){let c=o*ve/3;this.cyl(e+Math.cos(c)*.17*s,t+.22*s,i+Math.sin(c)*.17*s,.017*s,.39*s,xr,.017*s,5)}this.glow(e,t+.2*s,i+.21*s,16755506,2.25*s,.88),a&&this.lamp(e,t+.18*s,i+.4*s,16750656,5.9*s,4.3*s)}column(e,t,i=5,s=.42,r="brick",a=0){this.cyl(e,a+i/2,t,s,i,r,s*.89,12);for(let[o,c,l,h]of[[.17,1.55,.34,r],[.38,1.37,.1,gr],[.51,1.17,.13,r],[i-.41,1.23,.13,gr],[i-.18,1.57,.31,r]])this.cyl(e,a+o,t,s*c,l,h,s*c,12)}rail(e,t,i,s=0,r=!1,a=.78){let o=Math.max(1,Math.round((t-e)/1.8)),c=(t-e)/o,l=r?"wood":"brick";for(let h=0;h<=o;h++){let f=e+h*c;if(this.box(f,s+a*.55,i,.27,1.1*a,.26,l),this.box(f,s+a*1.16,i,.35,.087,.34,gr),h===o)break;if(r)this.beam([f,s+.08,i],[f+c,s+a*.77,i],.044,xr),this.beam([f,s+a*.77,i],[f+c,s+.08,i],.044,xr);else for(let d=1;d<5;d++)this.cyl(f+c*d/5,s+a*.5,i,.068,a*.86,l,.052,7)}this.box((e+t)*.5,s+a*.88,i,t-e,.13,.18,l,[0,0,0],[o,1]),this.box((e+t)*.5,s+.07,i,t-e,.15,.24,l,[0,0,0],[o,1])}barrel(e,t,i=1,s=0){this.cyl(e,s+.43*i,t,.38*i,.86*i,"wood",.38*i);for(let r of[.1,.67,.84])this.cyl(e,s+r*i,t,.393*i,.054*i,Ma);this.cyl(e,s+.878*i,t,.334*i,.025,"wood"),this.contact(e,s,t,1.6*i,1.1*i)}stalls(e,t,i=!0){let s=i?1342849:12535848;this.box(e,.45,t,2.65,.9,1,"wood"),this.box(e,.937,t,2.82,.11,1.14,xr);for(let r of[-1,1])this.cyl(e+r*1.21,1.57,t-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let a=e+(r-4)*.348,o=r%2?16771496:s;this.box(a,2.68,t,.35,.072,1.92,o,[.43,0,0]),this.box(a,2.17,t+.87,.35,.31,.062,o),this.cyl(a,2.024,t+.87,.177,.064,o,.177,12,[ve*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(e+r*.72,1.24,t+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(e-1.22,1.31,t+.36,.72)}arch(e,t,i,s,r="brick"){for(let a=0;a<19;a++){let o=(a+.5)*ve/19;this.box(e+Math.cos(o)*s,t+Math.sin(o)*s,i,a===9?.4:.28,s*.163,.36,r,[0,0,o])}this.hoop(e,t,i+.19,s-.13,.037,gr,0,0,ve)}cog(e,t,i,s,r=.26,a=12683066){let o=new kn;o.position.set(e,t,i),this.scene.add(o);let c=new ct({vertexColors:!0,specular:15184744,shininess:33}),l=[];function h(u,p=0,x=0,g=0,m=a){u.rotateZ(p),u.translate(Math.cos(p)*x,Math.sin(p)*x,g);let{count:v}=u.attributes.position,_=new Float32Array(v*3),y=new Fe(m);for(let b=0;b<v;b++)y.toArray(_,b*3);u.setAttribute("color",new Tt(_,3)),l.push(u.index?u.toNonIndexed():u)}let f=(u,p,x,g)=>h(new cn(u*s,u*s,p*s,12).rotateX(ve/2),0,0,x*s,g);h(new Rn(s*.86,s*.116,6,40)),h(new Rn(s*.78,s*.026,5,40),0,0,s*.087,16764795),f(.234,.26,0,a),f(.183,.044,.141,16764803),f(.147,.038,.169,1389636),f(.066,.044,.194,5611417);for(let u=0;u<20;u++)h(new rt(.18*s,.125*s,.16*s),ot*u/20,.982*s);for(let u=0;u<8;u++){let p=ve*u/4;h(new rt(s*.67,.09*s,.132*s),p,s*.49),h(new rt(s*.493,.03*s,.024*s),p,s*.504,s*.072,16764279),h(new rt(.117*s,.125*s,.039*s),p,s*.875,s*.119,6897973),h(new cn(.037*s,.04*s,.035*s,6).rotateX(ve/2),p,s*.875,s*.146,16767626)}let d=new yt(mo(l),c);return d.castShadow=d.receiveShadow=!0,o.add(d),typeof r=="function"?Ru(this,o,r):this.effects.push(u=>o.rotation.z=u*r),o}gem(e,t,i,s,r=5435903){let a,o;if(this.key==="arena")a=this.luminous(new ei(s),e,t,i,r,1.65),a.scale.y=1.76,o=this.mesh(new ei(s*1.04),new Dt({color:16772540,wireframe:!0}),e,t,i),o.scale.y=a.scale.y;else{let l=[[0,-1.63],[.76,-.53],[.93,0],[.87,.42],[.44,1.25],[.22,1.48],[0,1.48]],h=new rr(l.map(([p,x])=>new pe(s*p,s*x)),8),f=h.attributes.position,d=[];for(let p=0;p<f.count;p++){let x=p%l.length,g=[.068,.132,.47,.215,.62,.8,.85][x]*(Math.floor(p/l.length)%2?.64:1);d.push(g*.69,g,g*.96)}h.setAttribute("color",new Ze(d,3));let u=new ct({color:r,vertexColors:!0,flatShading:!0,shininess:47,specular:13762549,emissive:795440});a=this.mesh(h,u,e,t,i),o=this.mesh(new Rn(s*.947,s*.047,5,8).rotateX(ve/2),new ct({color:gr}),e,t,i)}let c=this.glow(e,t,i+.08,r,6*s,this.key==="arena"?.6:.43);return this.effects.push(l=>{a.position.y=o.position.y=t+.08*Math.sin(l*2.35+e),a.rotation.y=o.rotation.y=l*1.6}),this.hoop(e,t-.19,i,s*1.42,.028,gr,1.34),{core:a,halo:c}}wheel(e,t,i,s,r){let a=this.cog(e,t,i,s,r,9986866);for(let o=0;o<14;o++){let c=ot*o/14,l=this.mesh(new rt(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);l.material.vertexColors=!1,l.rotation.z=c,l.position.set(s*Math.cos(c),s*Math.sin(c),0),a.add(l)}return this.hoop(e,t,i+s*.2,s*.88,.074,xr),a}water(e,t,i,s,r,a=!1,o=!1){if(!a&&this.reflect&&(["quay","pass","vault","bay"].includes(this.key)||this.battlefield?.mirror)){let h=new ba(new nn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:o?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
            varying vec4 mirror; varying vec3 pos;
            void main(){mirror=textureMatrix*vec4(position,1.);pos=(modelMatrix*vec4(position,1.)).xyz;
              gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;
            varying vec4 mirror;varying vec3 pos;uniform float clock,dim,sunset;
            float noise(vec2 uv){
              vec2 p=floor(uv),f=fract(uv);f=f*f*(3.-2.*f);
              vec4 n=fract(sin(dot(p,vec2(21.15,73.23))+vec4(0.,21.15,73.23,94.38))*444.19);
              return mix(mix(n.x,n.y,f.x),mix(n.z,n.w,f.x),f.y);
            }
            void main(){
              vec2 q=pos.xz;float t=clock;
              float a=noise(q*vec2(1.52,9.9)+vec2(t*.63,-t*.83));
              float b=noise(q*vec2(4.1,21.)+vec2(-t,.31*t+a));
              float c=noise(q*.62+vec2(.13*t,.32*t));
              vec2 uv=mirror.xy/mirror.w+(vec2(a,b)-.5)*vec2(.017,.055)+vec2(0.,.01*sin(3.*q.x+q.y+t));
              vec3 image=texture2D(tDiffuse,clamp(uv,.002,.998)).rgb;
              vec3 sea=mix(vec3(.005,.077,.143),vec3(.026,.39,.38),c*.87+a*.17);
              vec3 col=sea*.62+min(image,vec3(2.6))*vec3(.32,.46,.51);
              col+=vec3(1.4,1.3,.92)*smoothstep(1.44,1.69,a+.68*b+.14*c);
              col+=vec3(2.,1.44,.69)*pow(max(0.,1.-abs(q.x-2.+.68*q.y)*.14),3.)*smoothstep(1.,1.67,a+.7*b);
              if(sunset>.5){
                float gleam=pow(max(0.,1.-abs(q.x-1.57+.064*q.y+.66*a-.17*b)*.24),2.);
                col=mix(col,vec3(1.12,.479,.264),smoothstep(14.,62.,-q.y));
                col+=vec3(1.7,.807,.331)*gleam*smoothstep(.57,1.62,a+.58*b+.21*c);
              }
              gl_FragColor=vec4(dim*col,1.);
            }`}});h.position.set(e,t,i),h.rotation.x=-ve/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(f=>h.material.uniforms.clock.value=f);return}let c=new $t({side:Zt,uniforms:{clock:{value:0},dim:{value:o?.36:1},vertical:{value:a?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
      float hash(vec2 q){return fract(sin(dot(q,vec2(17.3,67.3)))*2983.51);}
      void main(){
        float t=clock;vec2 q=vertical>.5?vec2(p.x*23.,(p.y+t*4.)*1.5):vec2(p.x*4.+t,p.z*19.+sin(4.*p.x+t)*.51);
        float a=sin(.9*q.x+.4*sin(q.y+t)+t)+sin(q.y+q.x*.43-t)+sin(q.x*.27-q.y*2.1+t*.6);
        float w=hash(floor(q*.53+a*.24));float s=smoothstep(1.65,2.83,a+w);
        vec3 col=mix(vec3(.007,.095,.14),vec3(.016,.55,.57),.49+.22*sin(p.z*.4+sin(p.x)+t*.52)+a*.06);
        if(vertical>.5)col+=vec3(.23,.46,.55)*(.25+.75*w);
        col+=vec3(.48,.92,1.)*s*(.15+w*.5);
        col+=vec3(2.5,1.4,.52)*s*pow(max(0.,1.-abs(p.x-1.65)*.18),4.);
        gl_FragColor=vec4(col*dim,1.);
      }`}),l=this.mesh(new nn(s,r),c,e,t,i);l.rotation.x=a?0:-ve/2,this.effects.push(h=>c.uniforms.clock.value=h)}};function Mi(n,e,t,i,s,r,a,o){n.cyl(e,t+r*.5,i,s,r,a,s,12,[0,0,0],!1),n.cyl(e,t+r-.172,i,s*1.08,.22,3158854,s*1.14),n.cyl(e,t+r,i,s*1.13,.2,15182930,s*1.13),n.cyl(e,t+r-1.53,i,s*1.054,.127,9788985,s*1.066),n.cyl(e,t+r-1.62,i,s*1.017,.061,14988400,s*1.018),n.cyl(e,t+r+s*.8,i,s*1.24,s*1.65,o,s*.05,10,[0,0,0],!1),n.cyl(e,t+r+s*1.8,i,.08,.65,15182930,.022);for(let c=-1;c<=1;c++){let l=c*.82,h=e+Math.sin(l)*s,f=i+Math.cos(l)*s;n.box(h,t+r-.921,f,.551*s,1.123,.087,Ma,[0,l,0]),n.panel(h+Math.sin(l)*.052,t+r-.941,f+Math.cos(l)*.052,.47*s,.99,"window",[0,l,0]),n.box(h,t+r-1.435,f,.67*s,.11,.268,xr,[0,l,0])}}function Vl(n,e,t,i,s){let r=n.mesh(new Yt(s,48),new Dt({map:n.tex("rose")}),e,t,i);n.hoop(e,t,i,s,.094,15182930);for(let a=0;a<3;a++){let o=n.mesh(new Rn(s*(1.24+a*.13),.04,7,76),new ct({color:15182930,emissive:10440469}),e,t,i,!0);n.effects.push(c=>o.rotation.set(.84+a*.81,c*.27+a*1.39,c*.45,"ZXY"))}n.effects.push((a,o)=>r.rotation.z=a*(o.stage>=8?.36:.083)),n.glow(e,t,i+.2,4127487,s*2.69,.58)}var Ap=4728882,Oi=1386808,ii=10640689,Ot=15183456,Rs=16768923,Cp={watch:8601132,custom:1201001,pump:2516316,lab:2380410,side:6897994},Xn=n=>[0,0,n],Bi=[ve/2,0,0];function _o(n,e,t,i,s,r,a=0){let o=t-a;for(let l of[-1,1]){let h=e+l*s;n.box(h,a+o*.5,i,.211,o,.24,Oi),n.box(h,a+o*.5,i+.111,.128,o,.082,r),n.box(h-l*.051,a+o*.5,i+.16,.026,o,.035,Ot);for(let[f,d,u,p]of[[a+.17,.34,.34,"quaywall"],[a+.38,.29,.075,ii],[t-.16,.25,.09,Ot],[t-.05,.34,.11,"brass"]])n.box(h,f,i+.052,d,u,.32,p)}let c=11;for(let l=0;l<c;l++){let h=(l+.5)*ve/c,f=s+.029,d=Math.cos(h),u=Math.sin(h),p=l%5===0;n.box(e+f*d,t+f*u,i+.122,p?.248:.166,s*.264,.173,p?"brass":r,Xn(h)),l%2===1&&n.box(e+f*d,t+f*u,i+.218,.071,.071,.046,Rs,Xn(h+ve*.25))}n.hoop(e,t,i+.217,s-.061,.026,Ot,0,0,ve),n.box(e,t+s,i+.218,.194,.194,.109,Oi,Xn(ve*.25)),n.box(e,t+s,i+.281,.112,.112,.051,7331020,Xn(ve*.25))}function H_(n,e,t,i,s,r,a){let o=r==="lab"||r==="pump",c=Math.min(.478,s*.265);n.box(e,t+1.47,i+.27,.051,1.66,.043,a);for(let f of[1.08,2.14])n.box(e,t+f,i+.269,s,.046,.045,ii);for(let f of[-1,1]){let d=e+f*s*.311;n.box(d,t+1.56,i+.267,.037,1.68,.035,Ot),n.box(d,t+2.14,i+.303,.107,.107,.056,Rs,Xn(ve/4)),n.beam([d,t+2.14,i+.288],[e+f*.067,t+2.51,i+.288],.024,ii)}if(!o)return;let l=t+1.65;if(n.cyl(e,l,i+.312,c+.059,.101,a,c+.03,24,Bi),n.hoop(e,l,i+.388,c,.041,Ot),r==="pump"){n.cyl(e,l,i+.384,c*.86,.03,Oi,c*.86,24,Bi);for(let d=0;d<9;d++){let u=ve*(d-1)/6;n.box(e+Math.cos(u)*c*.71,l+Math.sin(u)*c*.71,i+.418,c*.19,.034,.032,d===0?16091223:Rs,Xn(u))}let f=n.luminous(new rt(.032,c*.64,.03).translate(0,c*.32,0),e,l,i+.434,16763766);n.effects.push((d,u,p,x)=>{let g=(u.pump>=2?-.67:.71)+.075*Math.sin(d*1.34+e);f.rotation.z=d?f.rotation.z+(g-f.rotation.z)*(1-Math.exp(-x*5)):g})}else{n.cyl(e,l,i+.387,c*.9,.034,Oi,c*.9,20,Bi),n.hoop(e,l,i+.415,c*.69,.024,8437682);for(let f=0;f<8;f++){let d=f*ve/4;n.box(e+Math.cos(d)*c*.6,l+Math.sin(d)*c*.6,i+.437,c*.57,.043,.05,f%2?ii:Ot,Xn(d))}n.cyl(e,l,i+.431,c*.43,.089,"brass",c*.31,8,Bi),n.cyl(e,l,i+.489,c*.29,.043,6874582,c*.18,8,Bi)}n.cyl(e,l,i+.476,.055,.075,Ot,.044,8,Bi)}function W_(n,e,t,i,s,r){let a=t+2.07,o=i+1.023;n.box(e,t+2.96,i+.6,.112,.105,1.24,Oi),n.beam([e,t+2.48,i+.16],[e,t+2.94,i+.91],.041,ii),n.cyl(e,t+2.96,i+1.205,.089,.111,Ot,.051,8,Bi);for(let l of[-1,1])n.beam([e,t+2.94,i+.93],[e+l*.186,a+.415,i+.957],.022,Ot),n.hoop(e+l*.186,a+.451,i+.973,.052,.02,ii);n.cyl(e,a,o-.093,.49,.142,Oi,.486,12,Bi),n.cyl(e,a,o-.01,.443,.046,r,.446,12,Bi),n.hoop(e,a,o+.027,.439,.038,Ot),n.hoop(e,a,o+.045,.348,.016,ii);let c=(l,h,f,d,u=Rs)=>n.beam([e+l,a+h,o+.073],[e+f,a+d,o+.073],.026,u);if(s==="watch"){c(0,0,-.112,.141),c(0,0,.163,.094);for(let l=0;l<12;l++){let h=l*ve/6;n.box(e+.264*Math.cos(h),a+.264*Math.sin(h),o+.064,l%3?.042:.09,.034,.051,Ot,Xn(h))}}else if(s==="custom")for(let l=-1;l<=1;l++)c(-.185,.159*l,.185,.159*l),n.box(e+.083*l,a+.159*l,o+.102,.098,.097,.055,8705998,Xn(ve/4));else if(s==="lab")for(let l of[-1,1])for(let h=0;h<12;h++){let f=d=>l*.166*Math.sin(d*ve/6);c((h-6)*.046,f(h),(h-5)*.046,f(h+1),l>0?9437170:Rs)}else c(.064,.258,-.144,-.022),c(-.144,-.022,.138,.022),c(.138,.022,-.068,-.251);n.box(e,a-.546,o-.08,.121,.121,.102,Ot,Xn(ve/4))}function Rp(n,e,t,i,s,r,a,o){let c=Cp[a]||Cp.watch,l=e-s*.5,h=e+s*.5,f=s*.5,d=t===0&&n.key==="quay";for(let u of[-1,1]){let p=e+u*(f+1)*.49,x=f-1.21;n.key==="quay"&&a!=="side"&&H_(n,p,t,i,x,a,c);for(let m of[-1,1]){let v=p+m*x*.5;n.box(v,t+1.62,i+.247,.106,2.19,.102,c),n.box(v,t+1.63,i+.309,.03,2.15,.033,Ot),n.beam([v,t+2,i+.25],[v,t+2.54,i+.783],.054,Ap),n.box(v,t+2.01,i+.335,.166,.155,.102,"brass"),x>1&&n.box(v-m*.16,t+.467,i+.436,.11,.31,.21,Ap,[.5,0,0])}n.box(p,t+.613,i+.626,x+.272,.213,.14,c),n.box(p,t+.725,i+.682,x+.32,.052,.072,ii),n.box(p,t+2.53,i+.889,x+.55,.156,.105,c),n.box(p,t+2.625,i+.915,x+.61,.062,.083,Ot);for(let m=-2;m<=2;m++)n.box(p+m*(x+.32)*.208,t+2.478,i+.949,.089,.089,.038,m?Ot:Rs,Xn(ve/4));let g=e+u*(f-.08);n.box(g,t+1.53,i+.153,.22,2.88,.216,"wood");for(let m of[.44,2.39,2.91])n.box(g,t+m,i+.178,.28,.109,.26,"brass");if(o>4){n.box(p,t+3.154,i+.361,x+.27,.17,.612,"wood"),n.box(p,t+3.206,i+.682,x+.32,.079,.08,Ot);for(let m of[-1,1])n.box(p+m*x*.417,t+3.4,i+.638,.057,.426,.061,Oi);n.box(p,t+3.58,i+.65,x+.16,.063,.068,c)}}if(d){let u=i-r*.5;n.floor(e,u,s,r,a==="custom"?"greenroof":"clay",2.7,2,3.095,12038829);for(let p of[l,h])n.box(p,3.08,u,.18,.116,r,"wood");for(let p of[i,i-r])n.box(e,3.08,p,s,.116,.164,"wood"),n.box(e,3.144,p,s,.02,.055,ii);for(let p=-2;p<=2;p++){let x=e+p*s*.186;n.box(x,3.097,u,.07,.046,r-.16,Oi),n.box(x,3.124,u,.038,.021,r-.18,ii)}n.box(e,3.104,u,s,.035,.14,"wood"),n.floor(e,u,1.27,1.27,"bond",1,1,3.126),n.hoop(e,3.126,u,.647,.022,Ot,ve*.5)}if(_o(n,e,t+1.68,i+.31,1.01,c,t),a!=="side"){if(n.key==="quay"){let u=d?-Math.sign(e):Math.sign(e);W_(n,e+u*(f-.11),t,i,a,c)}n.box(e,t+o-.21,i+.26,s+.52,.209,.353,"wood"),n.box(e,t+o-.316,i+.371,s+.61,.062,.147,ii);for(let u of[l+.26,h-.26])n.box(u,t+o-.48,i+.236,.202,.42,.24,c),n.box(u,t+o-.636,i+.294,.24,.081,.28,Ot)}}function si(n,e,t,i,s,r,a=Oi){for(let o of[-1,1]){n.box(e+o*s*.5,t,i,.109,r+.122,.143,a),n.box(e+o*(s*.5-.055),t,i+.075,.033,r,.047,Ot),n.box(e,t+o*r*.5,i,s+.174,.107,.135,a),n.box(e,t+o*(r*.5-.055),i+.074,s,.033,.055,Ot);for(let c of[-1,1]){let l=e+c*s*.5,h=t+o*r*.5;n.box(l,h,i+.084,.152,.152,.108,"brass",Xn(ve*.25)),n.cyl(l,h,i+.147,.045,.039,Rs,.045,8,Bi,!1)}}}function Iu(n,e,t,i,s,r){let a=t+r*.5;for(let o of[-1,1])n.box(e+o*s*.45,t,i,.093,r,.113,Oi),n.box(e+o*s*.45,t,i+.063,.031,r,.027,Ot),n.box(e+o*s*.4,a+.108,i-.078,.094,.381,.153,ii),n.box(e+o*s*.4,a+.301,i-.078,.103,.103,.105,Rs,Xn(ve/4));for(let o of[-1,1]){let c=t+o*(r*.5-.078);n.box(e,c,i-.218,s+.122,.143,.554,"brass"),n.box(e,c-o*.112,i,s+.018,.045,.116,Ot)}n.cyl(e,a+.26,i-.24,.41,.48,"indigo",.07,8),n.cyl(e,a+.51,i-.24,.103,.135,Ot,.062,8)}var ki=14459988,qn=9918253,Tn=5715501,Ip=2437950,wa=1533817,xt=[0,0,0];function Pu(n,e,t,i,s=.76){n.cyl(e,t+s*.5,i,.086,s,"wood"),n.cyl(e,t+s,i,.123,.104,ki)}function Xt(n,e,t,i,s=0,r=.65){let a=Math.ceil(Math.abs(i-t)/1.6);for(let o=0;o<=a;o++)Pu(n,e,s,t+o*(i-t)/a,r);for(let o of[.28,.91])n.beam([e,s+r*o,t],[e,s+r*o,i],.053,Tn)}function Yn(n,e=0){for(let t of hn[n.key].tiles.slice(e)){if(t.moving)continue;let{l:i,n:s,r,b:a,h:o,end:c,mat:l}=t,h=r-i,f=a-s,d=(r+i)/2,u=(a+s)/2,p=l==="wood"||l==="walnut",x=l==="moss"?"moss":n.key==="quay"?"quaywall":"brick";if(o===c){let v=p?.28:n.key==="spire"?o+5.65:n.key==="quay"?o+1.65:2.72;if(n.box(d,o-v/2-.019,u,h,v,f,p?"wood":x,xt,[Math.ceil(h/3),Math.ceil(v/3)]),n.floor(d,u,h,f,l,l==="indigo"?Math.ceil(h/2.6):h/(p?3:3.6),l==="indigo"?Math.ceil(f/2.6):f/(p?2.8:3.6),o),n.box(d,o-.12,a-.01,h,.21,.14,p?"wood":x,xt,[h/2,1]),p)for(let _ of[i+.18,r-.18]){n.box(_,o-.19,u,.17,.33,f+.12,"wood",xt,[1,f/2.5]);for(let y=s+.2;y<a;y+=2.73)n.cyl(_,o-2.1,y,.128,4.2,"wood")}continue}let g=Math.ceil(Math.abs(o-c)/.158),m=f/g;for(let v=0;v<g;v++){let _=s+(v+.5)*m,y=Ol(t,_)+.019,b=p?.29:y-c+.31;if(n.box(d,y-b/2,_,h,b,m+.002,l,xt,[Math.round(h/1.55),1]),n.box(d,y-.017,_+m*.5,h,.039,.037,v%4===0?ki:p?qn:12558965),v%4===0)for(let M of[i+.19,r-.19])n.box(M,y+.008,_,.14,.011,m*.68,"brass")}for(let v of[i+.02,r-.02]){let _=Math.ceil(f/1.77);for(let y=0;y<=_;y++){let b=s+y*f/_;Pu(n,v,Ol(t,b),b,.68)}for(let y of[.12,.62])n.beam([v,o+y,s],[v,c+y,a],y>.2?.064:.092,y>.2?ki:Tn)}}}function Pn(n,e,t,i,s,r,a,o=2){let c=a==="watch",l=a==="custom",h=l||a==="lab",f=c||a==="lab",d=s/2,u=o*2.62+.52,p=h?"greenroof":"clay",x=i-r/2,g=l?16698017:c?16768956:h?11062466:16769976;n.box(e,(t-1.92)*.5,x,s+.68,t+1.95,r+.46,"quaywall",xt,[2,2]),n.box(e,t-.27,i+.55,s+.63,.51,1.01,"quaywall",xt,[3,1]),n.box(e,t+u*.5-.07,x,s,u+.14,r,"lime",xt,[2,2],g),n.box(e,t+.33,x,s+.15,.66,r+.15,"quaywall",xt,[3,1]);for(let v=0;v<=o;v++){let _=t+(v?v*2.62+.4:.61);if(n.box(e,_,x,s+.25,.145,r+.26,"wood",xt,[3,1]),v>0&&v<o){n.panel(e,_+1.3,i+.097,s-.14,2.56,"bay",xt,[2,1]);for(let y of[-1,1])n.panel(e+y*(d+.02),_+1.31,x,r-.1,2.6,"bay",[0,y*ve/2,0],[2,1])}}for(let v of[-1,1]){let _=e+v*(d-.09);for(let b of[i,x,i-r])n.box(_+v*.07,t+u*.5,b,.19,u,.19,"wood",xt,[1,3]);for(let b=0;b<3;b++){let M=i-r*(b+.5)/3;n.panel(_+v*.126,t+1.6,M,1.21,1.76,a==="pump"?"cell":"window",[0,v*ve/2,0])}let y=e+v*(d+1)*.49;n.box(y,t+1.56,i+.14,d-1.1,2.4,.16,"wood"),n.panel(y,t+1.6,i+.231,d-1.27,2.2,c?"horology":"window",xt,[1,1],l?10012111:a==="lab"?7853516:a==="pump"?16762237:16772571),n.box(y,t+.57,i+.34,d-1.06,.19,.56,"wood");for(let b=-1;b<=1;b++)n.plant(y+b*.52,t+.75,i+.61,.74,b===0||!f?"pink":"ivy",!1);n.box(y,t+2.82,i+.4,d-.69,.14,1.06,p,[.45,0,0],[1.8,1]),n.lantern(e+v*1.08,t+1.72,i+.48,.79);for(let b of[i+.17,i-r-.13])n.beam([_,t+2.19,b],[_-v*.88,t+2.99,b],.082,Tn);if(o>1)for(let b=0;b<3;b++)n.plant(y+(b-1)*.55,t+3.28,i+.34,1.15+b*.15,b===1?"pink":"ivy",!1)}n.panel(e,t+1.33,i+.14,2.05,2.6,a==="pump"||l?"lift":"portal"),n.arch(e,t+1.68,i+.19,1.01),o>1&&Rp(n,e,t,i,s,r,a,u);for(let v=0;v<3;v++)n.box(e,t+.03+v*.073,i+.73-v*.22,2.34-.13*v,.092,.25,"brick",xt,[2,1]);let m=r*.37;for(let v of[-1,1]){n.box(e,t+u+m/2-.06,x+v*r*.25,s+.74,.19,r*.68+.64,p,[v*.64,0,0],[s/2.23,1.64]);for(let y of[-1,1])n.beam([e+v*d,t+u+m,x],[e+v*d,t+u-.03,x+y*r*.5],.11,Tn);let _=new ut;_.setAttribute("position",new Ze([0,0,v*r/2,0,0,-v*r/2,0,m,0],3)),_.setAttribute("uv",new Ze([0,0,1,0,.5,1],2)),_.computeVertexNormals(),n.put(_,"lime",e+v*d,t+u,x,1,1,1,xt,[1,1],g)}if(n.box(e,t+u+m,x,s+.68,.22,.26,qn),n.box(e+d*.62,t+u+m,x-.57,.68,1.97,.71,"quaywall"),n.box(e+d*.62,t+u+m+1,x-.57,.88,.24,.88,"brick"),(c||a==="lab")&&!(n.key==="quay"&&t===0)){let v=c?.92:1.35,_=t+u-.63;n.cyl(e,_,i+.34,v+.09,.26,qn,v+.09,32,[ve/2,0,0]),n.put(new Yt(v,48),c?"dial":"rose",e,_,i+.48),n.hoop(e,_,i+.51,v,.062,ki),c||n.cog(e,_,i+.54,v*1.22,.08)}if(l||a==="pump"){let v=t+u-.98;n.box(e,v,i+.236,2.07,2.18,.314,"walnut"),n.panel(e,v,i+.413,1.91,2.08,l?"register":"cell"),si(n,e,v,i+.43,1.95,2.09,l?wa:Tn),n.box(e,v+1.162,i+.33,2.42,.166,.71,p,[.33,0,0])}n.glow(e,t+1.1,i+.68,l?6149101:16752953,2.4,.52),(f||l)&&n.lamp(e,t+1.67,i+.86,l?8707305:16751666,l?5.4:5.9,4.3)}function X_(n,e,t,i){for(let[s,r,a,o]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])n.cyl(e,t+r,i,s,a,o,s,14);for(let s of[1.14,.77]){let r=t+(s>1?.429:1.19);n.hoop(e,r,i,s,.069,ki,ve/2);let a=new ct({color:2254942,shininess:49,specular:10077861});a.customProgramCacheKey=()=>"basin-ripples";let o=n.mesh(new Yt(s,32),a,e,r+.031,i);o.name="basin",o.rotation.x=-ve/2;for(let c=0;c<12;c++){let l=ot*c/12;n.box(e+Math.cos(l)*s,r,i+Math.sin(l)*s,.184,.186,.089,c%3?qn:wa,[0,-l,0])}}for(let s=0;s<9;s++){let r=ot*s/9,a=c=>new k(e+Math.cos(r)*c,t,i+Math.sin(r)*c),o=new os(a(.61).setY(t+1.19),a(1.05).setY(t+1.38),a(1.06).setY(t+.44));n.luminous(new or(o,7,.024,5),0,0,0,10616319,.85)}n.gem(e,t+1.79,i,.254),n.lamp(e,t+1.22,i,5171702,4.9,3.8)}function Sa(n,e,t,i,s){let r=o=>[e+o*(t-e),i-.88*Math.sin(o*ve),s+.45*o],a=Math.floor((t-e)/.55);for(let o=0;o<a;o++){let c=r(o/a),l=r((o+1)/a);n.beam(c,l,.017,Tn);let[h,f,d]=r((o+.5)/a);o%4===0?n.lantern(h,f-.34,d,.43):n.cyl(h,f-.29,d,.007,.55,[10238248,16636313,1214863][o%3],.26,3,[.23,.34,.05])}}function Is(n,e,t,i=!0){let s=(r,a,o)=>{let c=r/10,l=.29*Math.pow(Math.abs(2*c-1),3);return[e-1.97+3.91*c,o+l,t+a*(.22+.62*Math.sin(.37+c*2.78)-.21*c)*(.98+.44*(o+.6))]};for(let r of[-1,1]){for(let a=0;a<10;a++){for(let o=0;o<6;o++){let c=-1.31+.133*o;n.beam(s(a,r,c),s(a+1,r,c),o===5?.074:.094,[Tn,3236964,wa,8798500,Tn,14196307][o])}a%2===0&&n.beam(s(a,r,-1.21),s(a,r,-.54),.047,qn),n.beam(s(a,r,-1.15),s(a,0,-1.15),.19,Tn)}for(let a of[0,10])n.beam(s(a,r,-.61),s(a,0,-.61),.079,qn)}for(let r of[0,10])for(let a=0;a<5;a++)n.beam(s(r,-1,-1.25+a*.136),s(r,1,-1.25+a*.136),.095,Tn);for(let r of[1,3,7,9])n.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(n.barrel(e-.71,t,.51,-1.07),n.box(e-1.24,-.73,t,.49,.44,.41,"brass"),n.lantern(e+1.51,-.53,t-.14,.51),n.cyl(e+1.87,-.56,t,.073,.79,qn),n.beam([e-1.77,-.64,t+.19],[e-1.77,-.05,t+.19],.041,qn),i){n.cyl(e,.68,t,.061,3.47,"wood",.039),n.beam([e-1.43,.11,t],[e+1.47,.11,t],.039,ki),n.panel(e-.39,2.41,t,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){n.beam([e,2.21,t],[e+1.82*r,-.38,t],.014,Tn);let a=(o,c)=>[e+r*(.066+1.29*(1-c)*o),.13+2.1*c+.067*o,t+.28*Math.sin(o*ve)*(1-c)+.06*r*o];for(let o=0;o<7;o++){let c=o/7,l=(o+1)/7,h=[],f=[];for(let u=0;u<6;u++){let p=u/6,x=(u+1)/6;for(let[g,m]of[[p,c],[x,c],[x,l],[p,c],[x,l],[p,l]])h.push(...a(g,m)),f.push(g,m)}let d=new ut;d.setAttribute("position",new Ze(h,3)),d.setAttribute("uv",new Ze(f,2)),r<0&&d.setIndex(Array.from({length:h.length/3},(u,p)=>h.length/3-1-p)),d.computeVertexNormals(),n.put(d,o===1||o===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),n.beam(a(0,c),a(1,c),.009,qn)}}}}function Pp(n){let t=new ei(1,0),i=new Dt,s=new Lt,r=new rs(t,i,52);r.frustumCulled=!1,n.scene.add(r);let a=Array.from({length:52},(o,c)=>(r.setColorAt(c,new Fe([16762717,15164973,16572315,14129207][c%4])),[n.r()*26-13,n.r()*25-17,n.r()*6,.58+n.r()*.64]));n.effects.push(o=>{for(let c=0;c<52;c++){let[l,h,f,d]=a[c],u=(o*d+f)%6;s.position.set(l+.83*Math.sin(o*d+c)+u*.2,6.5-u,h+.44*Math.cos(o+c)),s.rotation.set(o*d*1.5,c+o*1.74,c+Math.cos(o*d)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-u)*2.1,u*3)),s.updateMatrix(),r.setMatrixAt(c,s.matrix)}r.instanceMatrix.needsUpdate=!0}),n.track.push(r)}function Lp(n){n.water(0,-1.29,-6,97,86),Yn(n);for(let[e,t,i,s]of[[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])n.floor(e,t,i,s,"cobble",i/3,s/3,.009);for(let e of[-1,1]){for(let t of[-2.54,4.54])for(let i=0;i<6;i++)n.floor(e*(2.78+i*1.65),t,1.65,.47,"mosaic",4,1,.019);for(let[t,i]of[[2.03,3.85],[6.1,13]])n.rail(e<0?-i:t,e<0?-t:i,4.99,0,!1,.61);n.lantern(e*2.37,0,4.84,1,1.65,!0),n.pot(e*3.08,4.7,.92,e<0?"pink":"daisy"),n.lantern(e*2.4,0,-2.64,1,2.16,!0),n.lantern(e*2.49,2.4,-8.81,.97,1.64),n.pot(e*2.79,-8.4,1.02,"daisy",2.4),n.pot(e*8.59,-1.99,1.13,"leaves"),n.lantern(e*9.1,.09,-4.78,.87,1.76),n.tree(e*13.38,-6.26,5.6,e>0?"leaves":"autumn",-.25),n.tree(e*13.62,-12.69,6.89,"leaves",1.45),n.tree(e*11.73,4.21,4.42,e<0?"leaves":"autumn"),n.tree(e*7.21,1.23+(e<0?1.32:0),3.34,e<0?"autumn":"leaves"),n.cyl(e*7.21,.195,1.23+(e<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let t=0;t<11;t++){let i=t*2.39,s=Math.cos(i),r=Math.sin(i);n.plant(e*7.21+s*.81,.52,1.23+(e<0?1.32:0)+r*.81,.76,t%3?"pink":"leaves",!1),(t<2||t>3)&&n.plant(e*(2.49+.98*t),-.12,5.21,1.14+n.r()*.75,t%4?"ivy":"daisy",!1)}Xt(n,e*13,-3,4.69),Xt(n,e*13,-13.9,-8.1,2.4),n.rail(e<0?-8.9:2.29,e<0?-2.29:8.94,-8.1,2.4,!0,.56)}Pn(n,-5.57,0,-3,6.22,4.93,"watch"),Pn(n,5.57,0,-3,6.22,4.93,"custom"),Pn(n,-10.84,2.4,-14,5.76,4.67,"pump"),Pn(n,5.92,2.4,-14,6.8,5.61,"lab",3),Pn(n,12.33,2.4,-15.36,5.73,4.33,"watch"),Pn(n,-14.97,-.52,-.51,4,5.4,"side",3),Pn(n,15.62,-.72,1.11,5.09,6.71,"side",2),Pp(n),n.stalls(-10.5,-.29),n.barrel(-9.18,-.49),n.barrel(10.94,3.25),n.barrel(6.88,10.04),n.barrel(6.21,10,.91);for(let e of[-1.9,1.9])for(let t of[5.31,7.49,10.37])Pu(n,e,0,t,.81);n.lantern(-1.84,0,10.22,.94,1.18,!0);for(let e of[-1,1])Xt(n,e*7.54,7.45,10.56,0,.45);for(let[e,t,i]of[[-5.61,12.61,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])Is(n,e,t,i);Sa(n,-2.78,2.78,4.73,-5.95),Sa(n,8.11,13.42,3.81,-2.81),Sa(n,-13.27,-8.47,4.42,-2.21),X_(n,0,2.4,-11.04);for(let e of[-1,1])n.floor(e*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);n.rail(-8.06,-5.72,-13.93,2.4),n.rail(-2.22,2.47,-13.93,2.4),n.box(1.76,.65,-16.14,1.76,3.46,4.31,"quaywall",xt,[1,2]),n.floor(1.76,-16.14,1.76,4.31,"moss",1,2,2.388);for(let e=0;e<4;e++)n.panel(1.78,2.605,-14.46-e*.73,1.62,1.18,e%2?"ivy":"daisy",[-.61,-.13,0]);n.rail(-8.96,.96,-20.86,3.9),n.rail(-8.98,-5.78,-17.12,3.9,!0,.54),n.rail(-2.21,.93,-17.12,3.9,!0,.54),Xt(n,-8.91,-20.95,-17,3.9),Xt(n,.93,-21,-17,3.9),n.tree(-7.9,-20.17,4.76,"autumn",3.9),n.lantern(-.06,3.9,-20.77,.89,1.34,!0),n.pot(-1.07,-20.45,.88,"pink",3.9),n.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let e=-5;e<6;e++){let t=e*3.42;n.column(t,-25.33,6.72,.41,"quaywall",-1.6),n.arch(t+1.71,3.27,-25.33,1.69),e%3===0&&n.water(t+1.71,1.34,-25.85,1.19,5.54,!0)}n.rail(-18,18,-25.33,5.09),n.box(0,4.99,-25.33,37,.31,1.42,"brick",xt,[11,1]);for(let e=-6;e<=6;e++){let t=e*3.46,i=-31-n.r()*6,s=5+n.r()*8;n.box(t,s/2-2,i,3.63,s,4,"bay",xt,[1,4],16765621,!1),n.cyl(t,s-.6,i,2.94,3.22,e%2?"greenroof":"clay",.26,4,[0,ve*.25,0],!1)}}function Dp(n){n.water(0,-2.34,-6,83,72),Yn(n);for(let e=-8;e<=8;e++){let t=e*2.12,i=-20.33-n.r()*3,s=7.3+n.r()*6;n.box(t,s/2-3,i,2.78,s,4.38,"moss",xt,[1,3],8763526,!1),n.tree(t,i,s*.62,"leaves",s-3),e%3===0&&n.water(t,s/2-3,i+2.23,1.57,s,!0),n.plant(t,s-3,i+2.25,2.67,"ivy")}for(let e of[-1,1]){n.rail(e<0?-11.98:5.14,e<0?-5.14:11.98,7.93,0,!0,.6),n.rail(e<0?-12:4.1,e<0?-11.01:6.55,-6,2.1,!0,.52),n.rail(e<0?-7.29:10.11,e<0?-4.1:12,-6,2.1,!0,.52),e===1?(Xt(n,11.91,-1.95,2.55),Xt(n,11.91,4.91,7.8)):Xt(n,e*11.91,-1.95,7.8),Xt(n,e*5.12,-1.91,4.47),n.tree(e*11.21,e>0?7.65:6.57,e>0?2.41:4.86,e>0?"autumn":"pine"),n.tree(e*11.62,-1.47,5.29,e<0?"autumn":"leaves"),n.tree(e*11.84,-10.44,6.39,e<0?"leaves":"autumn",2.1),n.tree(e*3.29,-15.6,4.91,"leaves",3.55),n.rail(e<0?-4:1.64,e<0?-1.64:4,-9.5,2.1,!0,.58),n.lantern(e*4.07,2.1,-6.42,.85,1.61,!0),n.lantern(e*4.83,0,7.08,.9,1.7,!0),n.wheel(e*4.79,.39,-3.31,1.84,.26*e),n.water(e*4.59,.08,-5.74,1.81,4.97,!0),n.water(e*5.32,1.22,-12.65,1.68,7.82,!0),n.box(e*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",xt,[1,3]),n.tree(e*5.42,-13.71,4.44,"autumn",5.03);for(let t=0;t<12;t++){let i=e*(5.28+t*.57);n.plant(i,.18,8.08,.82+n.r()*.87,t%3?"leaves":"fungi",!1),n.plant(i,2.11,-5.88,.97+n.r()*.67,t%4?"ivy":"pink",!1),(e<0||t<6||t>8)&&n.plant(e*12.14,.48,-1.81+t*.77,1.39,t%3?"grass":"fungi")}for(let t=0;t<5;t++){let i=e*((e===1&&t>=3?22.85:13.36)+n.r()*2),s=-10+t*4.5;n.tree(i,s,5+n.r()*4,t%2?"leaves":"pine",-1),n.cyl(i,-2,s,1.94,3.24,"moss",1.25,9),n.cyl(i+.86,-2.06,s+.67,1.26,1.95,"moss",.72,7)}n.column(e*1.93,-15.19,3.13,.31,"moss",3.55)}for(let e of[-1,1]){n.box(e*8,-1.87,-8.51,7.94,3.37,4.89,"moss",xt,[2,1]),n.box(e*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),n.column(e*3.79,-7.87,4.96,.42,"moss",-3),n.column(e*3.79,6.16,2.77,.36,"moss",-3),n.beam([e*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,Tn),n.beam([e*3.79,-1.95,6.16],[0,-.19,6.16],.12,Tn),n.beam([e*4.86,-.21,-3.31],[e*4.86,-.21,-6.09],.21,qn),n.column(e*4.81,-3.32,2.91,.24,"moss",-3.1);for(let t=0;t<8;t++)n.plant(e*4.91,.06,1.76+t*.37,.68,t%2?"grass":"ivy",!1),n.plant(e*(4.27+t*.38),2.21,-5.81,.89,t%3?"ivy":"daisy",!1)}n.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",xt,[2,2]),Pp(n);for(let e of[-1,1]){for(let t=0;t<6;t++){let i=e*(4.84+t*.96),s=-10.91+.13*Math.sin(t);n.plant(i,2.46,s,1.13+n.r()*.32,t%2?"pine":"grass"),n.plant(i,2.38,s+.36,.69,t%2?"daisy":"fungi",!1),n.plant(e*(5.53+t*.75),.27,7.84,.93,t%3?"pink":"grass",!1),n.plant(e*(1.64+t*.36),3.81,-15.72,1.08,t%3?"ivy":"pink",!1)}for(let t=0;t<9;t++){let i=ve*t/8;n.cyl(e*(4.61+1.22*Math.cos(i)),-2.21,-5.72+1.51*Math.sin(i),.37+n.r()*.32,.48+n.r()*.51,"moss",.26+n.r()*.18,7)}for(let t=0;t<4;t++){let i=n.glow(e*(4.63+.85*Math.cos(t*2.4)),-1.91,-5.49+.66*Math.sin(t*2.4),12320765,3.47,.31);n.effects.push(s=>{i.position.y=-1.88+.29*Math.sin(1.8*s+t),i.material.opacity=.21+.13*Math.cos(s*1.87+t)})}}n.arch(0,6.57,-15.19,1.92,"moss");for(let e=-4;e<5;e++)n.plant(e*.42,6.54+Math.sqrt(3.6-e*e*.175),-14.92,1.33+n.r(),"ivy",!1);n.rail(-5,-1.85,4.58,0,!0,.57),n.rail(1.85,5,4.58,0,!0,.57),n.rail(-5,5,7.14,0,!0,.52),n.rail(-4,4,-6.51,2.1,!0,.53);for(let[e,[t,i,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){n.column(t,i,1.13,.29,"brick",s);let r=n.gem(t,s+1.94,i,.344),a=n.lamp(t,s+1.52,i+.17,4061951,5,3);n.effects.push((o,c)=>{let l=c.relay.includes(e)?16756515:5042175;r.core.material.color.setHex(l).multiplyScalar(2.55),r.halo.material.color.setHex(l),a.color.setHex(l)}),n.hoop(t,s+.03,i,.63,.031,ki,ve/2)}for(let e of[-1,1])n.column(11.07*e,2.32,3.73,.41,"moss"),n.panel(11.07*e,2.74,2.79,.87,1.46,"banner"),n.lantern(11.07*e,1.13,2.93,.7)}function Lu(n){let e=n.key==="clock";n.scene.background.setHex(1446427),Yn(n),n.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",xt,[5,1]),n.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",xt,[3,1]);for(let t of[-1,1]){n.box(t*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",xt,[2,1]),n.panel(t*3.91,-.47,4.91,4.41,1.05,"shelf",xt,[3,1]),n.box(t*3.91,-.05,3.99,4.49,.11,1.89,"wood",xt,[2,1]);for(let i=0;i<4;i++)n.box(t*2.87,.065+.14*i,3.99,1.12,.135,.87,[Tn,ki,Ip,qn][i],[0,.16*i,0]);n.pot(t*4.79,4.08,1.16,"leaves")}n.box(0,2.25,-6.1,13,6.92,.41,"lime",xt,[3,2],e?9721661:7638407),n.box(0,4.76,-5.73,12.68,.28,.57,"wood",xt,[4,1]);for(let t=-2;t<=2;t++){let i=t*2.35;n.panel(i,2.42,-5.81,2.31,4.52,Math.abs(t)===1?"window":e?"horology":"register",xt,[1,2]),n.column(i-1.14,-5.68,5,.128,"wood"),si(n,i,2.699,-5.718,2.15,3.48,e?Tn:wa),n.box(i,2.436,-5.692,2.14,.11,.139,"wood"),n.box(i,.44,-5.29,2.33,.89,1.14,"walnut"),t%2&&n.lantern(i,1.18,-4.97,.91,0,!0)}n.put(new Yt(1.65,40),e?"chrono":"die",0,3.39,-5.44),n.hoop(0,3.39,-5.39,1.68,.11,ki),n.glow(0,3.39,-5.3,16758329,4,.42),e||n.floor(0,.89,3.16,4.19,"indigo",1,2,.021),n.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let t of[-1,1]){n.box(t*6.27,2.08,-1.57,.58,5.33,9.45,"wood",xt,[3,2]);for(let i=0;i<4;i++)n.panel(t*5.97,1.88,-4.73+i*2.15,2.19,3.71,i%2?e?"horology":"register":"bay",[0,-t*ve/2,0]);n.column(t*5.83,2.64,4.77,.27,"wood"),n.lantern(t*1.82,.06,2.94,1,1.37,!0),n.rail(t<0?-6:1.71,t<0?-1.71:6,3,0,!0,.61),n.pot(t*5.21,2.22,1.42,"leaves"),n.pot(t*4.5,2.38,.91,"pink"),n.box(t*4.08,.57,t<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),n.box(t*4.08,1.21,t<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),n.lantern(t*5.34,1.29,t<0?-1.84:-2.56,.77),n.rail(t<0?-4:1.31,t<0?-1.31:4,7.87,-.9,!0,.77),Xt(n,t*3.91,5,7.94,-.9),n.pot(t*3.05,5.58,.92,e?"pink":"leaves",-.9),e?n.cog(t*2.09,1.71,-4.84,.91,t*.37):n.panel(t*3.74,3.55,-5.28,1.11,2.36,"banner")}n.box(-3.72,1.42,-1.61,1.56,.16,.94,qn,[.21,0,0]),n.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),n.glow(-3.76,1.56,-1.46,4653038,1.76,.77),n.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let t=0;t<6;t++)n.box(4.42,1.327+t*.128,-2.38,.92,.119,.57,[qn,Ip,ki,wa][t%4],[0,n.r()*.6,0]);e?(n.cog(3.36,1.95,-2.39,.65,.54),n.cog(4.12,2.53,-2.44,.36,-.91)):(n.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),n.gem(3.31,2.61,-2.46,.28))}function Up(n,e,t){let i=new k(12.4,16.22,-6.7),s=i.clone().normalize(),r=s.clone().cross(new k(0,1,0)).normalize(),a=r.clone().cross(s),o=28/e.shadow.mapSize.x,c=26/e.shadow.mapSize.y;n.effects.push(()=>{let l=t.dot(r),h=t.dot(a),f=e.target.position.copy(t);f.addScaledVector(r,Math.round(l/o)*o-l).addScaledVector(a,Math.round(h/c)*c-h),e.position.copy(f).add(i)})}function Np(n){let e=new Set,t=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let i of n.scene.children){if(!t.has(i.name))continue;let s=["grass","pink","ivy","daisy"].includes(i.name)?.029:.063,r=a=>{a.uniforms.gustTime=n.sunTime,a.vertexShader=`uniform float gustTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${s.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)};if(!e.has(i.material)){e.add(i.material);let a=i.material.onBeforeCompile;i.material.onBeforeCompile=o=>{a(o),r(o)},i.material.customProgramCacheKey=()=>i.name+"-leaves"}if(i.castShadow){let a=new io({depthPacking:Cl,map:i.material.map,alphaTest:i.material.alphaTest,side:Zt});a.onBeforeCompile=r,a.customProgramCacheKey=()=>i.name+"-wind-depth",i.customDepthMaterial=a,n.track.push(a)}}}function Du(n,e,t,i,s){let r=e.map(([c,l])=>new k(c,t,l)),a=[0];for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c];n.beam(l.toArray(),h.toArray(),.018,"brass"),a.push(a.at(-1)+l.distanceTo(h))}for(let c of[r[0],r.at(-1)])n.cyl(c.x,c.y,c.z,.092,.026,13933378,.092,10,[0,0,0],!1),n.cyl(c.x,c.y+.015,c.z,.053,.02,1393746,.053,10,[0,0,0],!1);let o=n.glow(0,0,0,s,.38,.88);n.effects.push(c=>{let l=(.22*c+i)%1,h=l*a.at(-1),f=1;for(;f<a.length-1&&h>a[f];)f++;o.position.lerpVectors(r[f-1],r[f],(h-a[f-1])/(a[f]-a[f-1])),o.position.y+=.041,o.material.opacity*=Math.min(l*10,1,(1-l)*10)})}function q_(n){for(let e of[-1,1])for(let t=0;t<3;t++){let i=t*.149;if(n.key==="lab"){let s=1.2+e*(.95+i);Du(n,[[s,-1.64],[s,-1.33+i],[s+e*.62,-.71+i],[s+e*(1.4+t*.71),-.71+i]],.024,.061*t,5110766)}if(n.key==="spire"){let s=e*(2.32+i);Du(n,[[s,-13.86],[s,-12.37+i],[s+e*.84,-11.53+i],[e*(4.6+t*.69),-11.53+i]],3.426,.1*t,8911615)}if(n.key==="vault"){let s=e*(1.02+i);Du(n,[[s,-2.06],[s,-1.52+i],[s+e*.91,-.61+i],[e*(3.7+t*.31),-.61+i]],.027,.062*t,16698239)}}}function Uu(n,e,t,i,s){for(let r=0;r<48;r++){let a=ot*r/48,o=Math.cos(a),c=Math.sin(a),l=r%4===0;n.box(e+s*o,t,i+s*c,l?.19:.089,.019,l?.039:.022,l?"brass":16108934,[0,-a,0],[1,1],16777215,!1),l&&n.cyl(e+(s-.165)*o,t,i+(s-.165)*c,.04,.023,5357758,.04,6,[0,0,0],!1)}}function vo(n,e,t,i,s){let r=new ei(1,0);for(let a=0;a<i;a++){let o=a*2.399,c=.77+2.27*n.r()**2,l=e+Math.cos(o)*c,h=t+Math.sin(o)*c*.68;if(h>4.9||Math.abs(l)>12.84||h<-2.43)continue;let f=.034+.058*n.r(),d=.029+.009*n.r();n.put(r,s[a%s.length],l,d,h,f,.012,f*.45,[.12,n.r()*ve,.19],[1,1],16777215,!1)}r.dispose()}function Ps(n,e,t,i,s,r){let a=new ut,o=new Float32Array(r*3),c=new Float32Array(r*4);for(let f=0;f<r*4;f++)c[f]=n.r();let l=new Tt(o,3).setUsage(ga);a.setAttribute("position",l);let h=new er(a,new Ss({map:n.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:ti}));h.frustumCulled=!1,n.scene.add(h),n.effects.push(f=>{for(let d=0;d<r;d++){let u=d*4,p=(c[u]+f*(.73+.34*c[u+1]))%1,x=c[u+2]-.5;l.setXYZ(d,e+x*s*(1+.5*p),t+(.34+c[u+1]*.84)*4*p*(1-p),i+p*c[u+3]*1.04)}l.needsUpdate=!0})}function Fp(n){if(n.key==="quay"){Uu(n,0,.046,.95,1.933);for(let e of[-1,1]){vo(n,e*7.21,e<0?2.55:1.23,77,e<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),vo(n,e*2.8,-2.45,36,[16631680,16287883,16759505]);for(let t=0;t<3;t++){let i=e*1.91,s=5.31+[0,2.18,5.06][t];for(let r of[.58,.638,.696])n.hoop(i,r,s,.107,.022,13149291,ve/2)}}Ps(n,0,2.836,-10.88,1.68,68)}if(n.key==="pass")for(let e of[-1,1]){Ps(n,e*4.55,-2.25,-5.67,1.91,123),Ps(n,e*5.32,2.13,-12.52,1.64,65);let t=n.glow(e*5.32,2.22,-12.37,8847359,3.03,.42);n.effects.push(i=>t.scale.x=3.03+.31*Math.sin(i*1.17));for(let i=0;i<6;i++){let r=e*(1.53+i*.41);n.plant(r,2.12,-6.56,.62+n.r()*.4,i%2?"ivy":"leaves",!1)}}n.key==="spire"&&(Uu(n,0,3.442,-13.45,1.97),Uu(n,0,.042,4,2.084)),["lab","spire","vault"].includes(n.key)&&q_(n)}var Si=13999448,Ta=8736820,Nu=2306372;function Bp(n,e){let t={time:{value:0},charge:{value:0},tide:{value:new Fe(2809855)}};e.material.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=`varying vec3 floorPoint;
`+s.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 floorPoint=(modelMatrix*vec4(transformed,1.)).xyz;`),s.fragmentShader=`varying vec3 floorPoint; uniform float charge,time; uniform vec3 tide;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 q=floorPoint.xz;
      float r=length(q);
      float a=atan(q.y,q.x);
      float s=sin(q.x*3.4+cos(q.y*1.7+time*.68)+time*.72);
      float c=cos(q.y*3.8+sin(q.x*1.2-time*.75));
      float ray=pow(max(.0,1.-abs(s+c*.77)),3.);
      float ripple=smoothstep(.68,1.,cos(r*4.9-time*1.57+.15*s));
      float mask=smoothstep(1.6,3.2,r);
      float spokes=pow(max(cos(a*16.),0.),18.);
      float line=1.-smoothstep(.017,.044,min(abs(r-2.08),abs(r-4.82)));
      float ticks=smoothstep(.53,.73,cos(64.*a));
      float trace=(line*(.24+ticks*.63)+spokes*.22*mask)*(.26+.74*pow(.5+.5*cos(a*4.-time*1.32),8.));
      float gloss=pow(max(0.,-q.y*.09+.68),4.)*.13;
      outgoingLight=outgoingLight*(.68+.13*ray)+tide*(trace*(.62+.84*charge)+.019*ray+.033*ripple*mask+gloss*ray);
      #include <opaque_fragment>`)},n.tide=t;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])n.hoop(0,.018,0,s,.022,s===1.89||s===4.49?Ta:Si,ve/2);let i=(s,r,a,o,c,l)=>n.box(Math.cos(r)*s,.023,Math.sin(r)*s,a,o,c,l,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=ot*s/128,a=s%8===0;if(i(4.57,r,a?.32:.145,.018,a?.052:.022,Si),s%2===0&&i(2.18,r,a?.19:.087,.022,.025,a?Si:Ta),!!a){i(5.62,r,6.52,.018,.028,Ta),i(3.05,r+.049,1.12,.017,.016,Si),i(3.05,r-.049,1.12,.017,.016,Si);for(let o of[2.4,4.57,6.73]){let c=Math.cos(r)*o,l=Math.sin(r)*o,h=o===4.57?.139:.091;n.cyl(c,.039,l,h,.024,Ta,h*1.15,8),n.cyl(c,.054,l,h*.65,.024,Si,h*.51,6)}}}n.cyl(0,.014,0,1.63,.044,Nu,1.63,64),n.cyl(0,.039,0,1.58,.023,Ta,1.58,64),n.cyl(0,.051,0,1.545,.025,1255482,1.545,64),n.hoop(0,.071,0,1.36,.017,Si,ve/2);for(let s=0;s<4;s++){let r=ve*(.25+s*.5);for(let a=-4;a<=4;a++){let o=.85*Math.cos(r)+a*.117*Math.sin(r),c=.85*Math.sin(r)-a*.117*Math.cos(r);n.box(o,.072,c,.38+.05*(a%2),.017,.041,Si,[0,-r,0])}}n.box(0,.077,0,1.94,.028,1.94,Si),n.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let a=s*(.064+.197*r),o=Math.sin(a)*9.39,c=-Math.cos(a)*9.39;if(n.cyl(o,.42,c,.105,.82,"brass",.085,8),n.cyl(o,.82,c,.137,.108,Si,.068,8),n.cyl(o,.053,c,.16,.19,Nu,.12,8),r===7)break;let l=a+s*.197,h=Math.sin(l)*9.39,f=-Math.cos(l)*9.39;for(let d of[.28,.7])n.beam([o,d,c],[h,d,f],.035,d>.5?Si:Nu)}}var Y_=14986585,Ea=10311213,_r=2437439,Ou=13937258;var Zn=[0,0,0],Fu=[0,0,ve/2],Z_=[ve/2,0,0],{sin:us,cos:Bu}=Math,kp={jelly:{map:"quay",build:J_,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:j_,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:$_,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:K_,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function zp(n){let e=n.battlefield;n.scene.fog=new js(e.fog,20.5,e.far),n.scene.background.setHex(e.fog);let t=n.scene.children.find(i=>i.isHemisphereLight);t.color.setHex(e.sky),t.groundColor.setHex(e.base),n.clock={value:0},n.energy={value:0},n.crystals=[],n.effects.push(i=>n.clock.value=i),e.build(n),n.bossLamp=n.lamp(-3.81,2.98,1.89,4056570,5,6),n.battleLight=n.lamp(3.3,2.55,1,16756037,9,5),n.hit=n.lamp(0,1.56,1.5,8912895,0,5.88)}function Vp(n,e){let t=new $t({side:ln,depthWrite:!1,uniforms:{t:n.clock,power:n.energy},vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;uniform float t,power;
      float hash(vec2 p){return fract(sin(dot(p,vec2(141.47,369.21)))*43214.73);}
      float grain(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);vec2 p=d.xy;
        ${e?`
          float x=p.x+.035*sin(18.*p.x+t*.2)+.06*p.y;
          float v=p.y+.024*sin(16.*x+t*.33)+.025;
          float band=exp(-17.*abs(v))*(.54+.46*grain(vec2(x*152.,t*.26)));
          vec3 col=mix(vec3(.081,.105,.274),vec3(.002,.004,.04),smoothstep(-.25,.05,p.y));
          col+=mix(vec3(.016,.41,.67),vec3(.286,.075,.56),.5+.5*sin(x*10.+t*.38))*band*(1.+power);
          vec2 star=p*134.;vec2 suv=fract(star)-.5;
          col+=vec3(1.1,1.45,1.8)*step(.948,hash(floor(star)))*(1.-smoothstep(.024,.28,length(suv)));
        `:`
          vec3 col=mix(vec3(2.,.815,.337),vec3(.21,.59,.89),smoothstep(-.14,.085,p.y));
          float h=grain(vec2(13.*p.x+t*.038,p.y*61.))+.46*grain(vec2(49.*p.x,p.y*178.));
          col=mix(col,vec3(1.69,.811,.491),.65*smoothstep(.57,1.26,h));
          float r=length(p-vec2(.15,-.022));
          col+=vec3(3.,1.63,.401)*(exp(-15.*r)+1.-smoothstep(.032,.034,r));
        `}
        gl_FragColor=vec4(col,1.);
      }`}),i=n.mesh(new Li(69,48,24),t,0,4.7,16);i.renderOrder=-10,i.name=e?"aurora":"evening"}function Gl(n,e,t,i,s=.028,r=Ou){let a=e;for(let o=1;o<=12;o++){let c=o/12,l=e.map((h,f)=>h+(t[f]-h)*c-(f===1?i*4*c*(1-c):0));n.beam(a,l,s,r),a=l}}function Op(n,e,t,i){n.cyl(e,i*.5-.47,t,.17,i+.94,"wood",.158,10),n.cyl(e,i+.033,t,.184,.089,Ea,.18,10);for(let s of[.12,.184,.248,.312])n.hoop(e,i-s,t,.172,.036,Ou,ve/2)}function J_(n){Vp(n,!1),n.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,a=-27-n.r()*4.88;if(Math.abs(r-2.3)<5)continue;let o=1.44+2.74*n.r();n.cyl(r,-1.82,a,4.06,o,6895662,.02,9,Zn,!1)}n.box(0,-.37,1.48,23,.51,7.61,"wood",Zn,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,a=-11.5;for(;a<11.49;){let o=Math.min(3.34+n.r()*3.99,11.5-a);n.box(a+o*.5,-.091-n.r()*.007,r,o-.018,.18,.467,"wood",Zn,[o/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let c of[a+.129,a+o-.13])if(o>.45)for(let l of[-.132,.132])n.cyl(c,.002,r+l,.022,.008,_r,.025,6,Zn,!1);a+=o}}n.box(0,.018,-2.41,22.94,.203,.156,"walnut",Zn,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;Op(n,r,-2.25,.85),s<3&&Gl(n,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&n.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){n.barrel(s*7.69,-1.38,1.28),n.barrel(s*8.57,-.93,.93),n.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),n.pot(s*7.095,-1.38,.6,"pink"),n.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),n.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),Gl(n,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),Sa(n,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),Op(n,s*6.11,4.3,1.09),n.barrel(s*6.55,4.28,1.33),n.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)n.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,Ou,ve/2);n.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",Zn,[4,2]);for(let r=0;r<2;r++)Pn(n,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);n.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),n.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let a=s*(6+r*3.95),o=-21-r*1.68;Mi(n,a,-1.58,o,1.73,2.7+n.r()*3.01,13074784,r%2?"greenroof":"clay")}}Is(n,-3.22,-8.36),Is(n,4.72,-9.41),Is(n,10.54,-19.2,!1);let e=-2.12,t=-17.59;n.cyl(e,-1.23,t,3.56,1.42,"quaywall",2.44,10),Mi(n,e,-.94,t,.72,4.67,16310200,"clay"),n.cyl(e,3.029,t,.751,.97,7287591);for(let s=0;s<9;s++){let r=ot*s/9;n.panel(e+.76*us(r),3.035,t+.76*Bu(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])n.cyl(e,s,t,.739,.27,9644837);n.cyl(e,2.43,t,1.112,.156,"wood"),n.glow(e,2.97,t+.91,16759883,3.44,1.8);let i=n.luminous(new Li(.128),e,3.105,t+.85,16766813,3.8);n.effects.push(s=>i.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,Bu(s*1.7))**9)),n.glow(4.37,3.93,-25,16758370,9.54,.96),n.glow(4.38,3.92,-25,16769447,3.38,1.86),n.lamp(1.7,3.7,-2.5,16745524,14,8),n.lamp(-6.24,2,-.33,16755802,6,4.1)}function j_(n){n.water(0,-1.09,-7.2,47,42,!1,!0),n.box(0,-.397,.91,22.5,.7,6.94,"brass",Zn,[6,2]);for(let t=-5;t<=5;t++){let i=t*2.04;n.box(i,-.074,.94,2.012,.148,6.86,"slate",Zn,[.76,2.47],8753305);for(let s of[-2.35,4.16]){n.box(i,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])n.cyl(i+r,.046,s,.056,.034,Ea,.058,6)}for(let s=0;s<5;s++)n.box(i,.012,-1.79+s*.129,1.23,.028,.081,_r)}for(let t of[-.99,2.3]){for(let i of[-.115,.115])n.box(0,.018,t+i,22.45,.042,.054,Ea);for(let i=-8;i<=8;i++){let s=n.luminous(new rt(1.21,.028,.055),1.32*i,.03,t,445406);n.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,Bu(r*3.46-i*.51*Math.sign(t)))**7+n.energy.value*.55))}}n.box(0,2.44,-10,30,13,1.06,"brick",Zn,[6,4],3293519);for(let t of[-1,1]){let i=t*5.54;n.arch(i,1.91,-8.13,3.14,"slate"),n.water(i,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])n.column(i+r,-8.18,11,.46,"slate",-3);n.wheel(i,1.38,-6.81,2.674,.362*t),n.cog(i,1.38,-6.47,1.04,-.558*t,8607041),n.hoop(i,1.38,-6.21,.42,.064,Y_),n.glow(i,1.38,-6.03,1502975,2.4,.79),Ps(n,i,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let a=t*(8.03+.74*r),o=-3.9+r*.8;n.cyl(a,2,o,.291,10,"brass");for(let c of[-.27,.47,2.98,3.36,5.37])n.cyl(a,c,o,.387,.165,_r);t===1&&n.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,Fu)}let s=t*1.89;n.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)n.cyl(s,r+.27,-6.53,.377,.121,_r);n.lantern(s,2.67,-6.113,.82),Gl(n,[t*10.21,5.79,-4.23],[t*.49,4.46,-6.13],1.32,.068,_r),Gl(n,[t*10.3,6.55,-4.22],[t*.48,4.81,-6.12],1.11,.034,Ea),n.rail(t<0?-11:6.37,t<0?-6.37:11,-2.24,0,!0,.89),n.lamp(t*5.2,2.05,-4.71,t<0?3312639:16738343,17,6.2),n.lantern(t*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){n.cyl(t*7.85,r,3.21,.165,4.24,"brass",.165,14,Fu);for(let a=0;a<3;a++)n.cyl(t*(6.11+a*1.21),r,3.21,.219,.102,_r,.224,12,Fu)}}n.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",Zn,[3,1]),n.panel(0,1.095,-6.59,3.47,4.51,"lift"),n.cyl(0,2.21,-6.27,1.31,.39,_r,1.31,36,Z_),n.put(new Yt(1.145,56),"dial",0,2.21,-6.054),n.hoop(0,2.21,-6.017,1.134,.064,Ea);let e=n.luminous(new rt(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);n.effects.push(t=>e.rotation.z=.69*us(t*1.81)-n.energy.value*.64),n.lamp(0,2.89,-4.47,16741934,7.33,4.5),n.lamp(0,.39,-1.35,1223386,3.3,3.14)}function $_(n){n.water(0,-1.25,-14,64,57);for(let o=-8;o<=8;o++){let c=o*2.38,l=-16-n.r()*3.4,h=5.43+3.27*n.r();n.box(c,h/2-2.71,l,2.89,h,3.82,"moss",Zn,[1.4,3],9945508,!1),n.tree(c,l,h*.78,o%4?"pine":"autumn",h-2.71),(Math.abs(o)<2||o===4||o===-4)&&n.water(c,h*.5-2.75,l+1.97,2.34,h,!0,!0),n.plant(c,h-2.79,l+1.92,2.26,"ivy",!1)}for(let o=-2;o<=2;o++){let c=o*5.6;n.column(c-2.8,-11,5.43,.54,"moss",-2.16),n.arch(c,1.19,-11,2.79,"moss"),n.box(c,3.99,-11,5.61,.66,1.21,"moss",Zn,[3,1]),n.rail(c-2.8,c+2.8,-10.58,4.32,!0,.42);for(let l=0;l<7;l++)n.plant(c-2.62+l*.84,3.72+n.r()*.45,-10.29,1.05+n.r(),l%3?"ivy":"leaves",!1)}n.box(0,-.74,1.16,21,1.38,6.42,"moss",Zn,[7.7,2.4]),n.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let o=0;o<14;o++){let c=(o-6.5)*1.5;n.box(c,.056,-1.768,1.462,.207,.455,"cobble"),o%3!==0&&n.plant(c,.188,-1.74,.61+n.r()*.42,"grass",!1),o%4===0&&n.plant(c-.27,.187,-1.48,.62,"daisy",!1)}for(let o of[-1,1]){for(let c=0;c<4;c++){let l=o*(3.82+c*2.01),h=-7.5+n.r()*1.7,f=n.r()*2.17+1.93;n.box(l,f*.5-1.75,h,2.48,f,3.4,"moss"),n.tree(l,h,4.54+n.r()*1.93,c===1&&o<0||c===2?"autumn":"leaves",f-1.76);for(let d=0;d<4;d++)n.plant(l-.93+d*.57,f-1.68,h+1.71,.87+n.r()*.91,"ivy",!1)}for(let c=0;c<2;c++){let l=o*(1.85+c*1.17),h=1.98-c*.54,f=-7.54-c*.71;n.box(l,h*.5-1.01,f-.51,1.44,h+2.12,1.11,"moss"),n.water(l,h*.5-.67,f+.096,1.24,h+1.34,!0,!0),Ps(n,l,-1.17,f+.24,1.46,102),n.glow(l,-.73,f+.29,9107963,3.58,.63)}n.tree(o*8.47,-1.23,5.85,o<0?"autumn":"leaves",0),n.rail(o<0?-8.3:5.42,o<0?-5.42:8.3,-1.67,.08,!0,.69),n.column(o*7.17,-1.47,2.32,.264,"moss"),n.lantern(o*7.17,2.33,-1.47,.87);for(let c=0;c<14;c++){let l=(4.25+n.r()*4.16)*o,h=2.96+n.r()*.82;n.plant(l,.28,h,.63+n.r()*.746,c%4===1?"daisy":c%3?"grass":"ivy",!1)}n.tree(o*8.91,3.74,5.44,o>0?"autumn":"leaves",-.87);for(let c=0;c<6;c++)n.plant(o*(6.77+.3*us(c)),.88+c*.27,4.02,.83+n.r(),c%3?"leaves":"pink",!1);vo(n,4.71*o,.81,83,[16772471,16744769,16761672,11747607]),n.lamp(o*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let o of[-1,1])for(let c=0;c<5;c++){let l=o*(1.47+.28*c),h=-7.27-c*.14;n.plant(l,1.88-.118*c,h,.55+n.r()*.71,"ivy",!1),n.plant(o*(3.29+n.r()*1.47),.26+n.r()*1.6,-4.86,1.24+c*.23,"leaves")}n.wheel(-6.83,.223,-5.68,1.412,.267);for(let o of[-1,1]){let c=n.glow(1.27*o,-.54,-6.54,10350330,4.27,.76);n.effects.push(l=>{c.position.y=-.5+.116*us(1.87*l+o),c.scale.x=6.32+.49*us(l+1.25*o)});for(let l=0;l<14;l++){let h=o*(1.71+l*.287),f=.184+n.r()*.14;n.plant(h,f,-1.9,.56+.51*n.r(),l%4?"grass":"daisy",!1)}}n.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let e=49,t=new ei(1,0),i=new sn,s=new rs(t,i,e),r=new Lt;s.frustumCulled=!1,n.scene.add(s);let a=Array.from({length:e},(o,c)=>(s.setColorAt(c,new Fe([16757010,15881245,16507487,10467873][c%4])),[n.r(),n.r(),n.r(),n.r()]));n.effects.push(o=>{for(let[c,[l,h,f,d]]of a.entries()){let u=(l+o*(.099+.062*h))%1,p=h*24-12+u*3.4+.61*us(o*1.5+c),x=3.62+7.38*gt.smoothstep(Math.abs(p),7.6,9.75);r.position.set(p,6.45-7.17*u,f*x-7.02+us(o+c)*.35),r.rotation.set(o*3+c*.47,1.46*c+o*.96,us(c+o*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*d),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function K_(n){Vp(n,!0),n.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let e=n.mesh(new Yt(9.69,64),new ct({map:n.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);e.material.map.repeat.set(4,4),e.rotation.x=-ve/2,e.receiveShadow=!0,Bp(n,e);for(let t=-9;t<=9;t++){let i=t*2.31,s=-21-n.r()*6,r=6+n.r()*4.14;Mi(n,i,-8,s,.92+.63*n.r(),r,4279928,t%3?"greenroof":"redroof"),n.glow(i,r-8.91,s+1.42,16760153,2.07,.89)}for(let t of[-1,1]){n.column(t*8.77,-5.66,13,.538,"slate",-4.36),n.panel(t*8.75,3.71,-5.03,1.09,3.72,"banner"),n.cog(t*8.76,2.13,-4.85,1.3,.19*t);for(let i=0;i<3;i++){let s=t*(3.74+i*1.59),r=-8.23+i*1.18,a=.91+.52*i;n.column(s,r,a,.171,"brass"),n.crystals.push(n.gem(s,a+.66,r,.226+i*.027,9437183))}n.column(t*6.34,4.31,1.65,.284,"slate"),n.lantern(t*6.34,1.67,4.31,1.02),n.lamp(t*6.12,.86,-4.15,2252799,9,6.8)}Vl(n,0,2.74,-11.37,2.57);for(let t=0;t<3;t++){let i=n.luminous(new Rn(3.81+t*.59,.018,6,112,5.45),0,2.74,-11.38,t===1?4713724:16757856,1.99);n.effects.push(s=>i.rotation.set(.38+t*.81,1.09*t-.42,s*(t===1?.27:-.16),"ZYX"))}for(let t of[-1,1])for(let i=0;i<6;i++){let s=a=>[t*(3.24+a*1.33),3.77+.76*us(a*2.58+t),-13.98-a*.32],r=s(i);n.glow(...r,16768906,.71,1.26),i&&n.beam(s(i-1),r,.021,14596476)}n.lamp(0,2.76,-7.86,3395327,16,7.9)}function Gp(n){for(let e of n.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(e.name))continue;let t=e.material;t.customProgramCacheKey=()=>n.pic+"-etched-"+e.name,t.onBeforeCompile=i=>{i.uniforms.t=n.clock,i.vertexShader=`varying vec3 wp;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wp=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=`varying vec3 wp; uniform float t;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
        float grain=dot(diffuseColor.rgb,vec3(.25,.6,.15));
        float groove=clamp(2.5*dFdx(grain)-3.*dFdy(grain),-.26,.26);
        vec2 p=wp.xz-wp.y*vec2(.7645,-.413);
        outgoingLight*=1.+groove*.64;
        ${n.pic==="bug"?`
          float s=.39*sin(p.y*5.9+t*.72)+.24*sin(p.x*3.75-p.y*3.6);
          float grainShade=sin(p.y*7.8+2.1*s)*cos(p.x*6.4-3.4*s);
          float shade=smoothstep(-.35,.73,cos(p.x*1.39-.91*p.y)+s+.49*grainShade);
          outgoingLight*=mix(vec3(.53,.72,.78),vec3(1.27,1.17,.86),shade);
        `:n.pic==="jelly"?`
          float glitter=sin(p.y*23.+1.1*cos(p.x*4.6+t)+t)*.16;
          float ray=pow(max(0.,cos(p.x*.632+.15*p.y+glitter-.83)),7.);
          outgoingLight=outgoingLight*vec3(.81,.74,.84)+vec3(.123,.054,.012)*ray;
        `:`
          float wet=pow(max(.0,cos(3.82*p.x+1.83*sin(p.y*3.61+t*.86)+.53*t)),4.);
          outgoingLight=outgoingLight*.88+vec3(.006,.027,.053)*wet;
        `}
        #include <opaque_fragment>`)}}}var wi=15117655,ku=10048045,Aa=1518401,Hp=3640976,zu=16770741,Wl=6684642,yo=16756281,Xl=[0,0,0],Xp=[Math.PI/2,0,0],fs=(n,e)=>!!n.receiver?.twin?.done[e];function Wp(n,e,t,i,s){let r=[[.63,0],[1,.4],[1,1.98],[1.02,2.2],[.97,2.3],[.92,2.4],[.89,2.51],[.84,2.67],[.75,2.83],[.62,2.96],[.46,3.07],[.2,3.15],[0,3.2]],a=new rr(r.map(([o,c])=>new pe(o*s,c)),28);n.put(a,"greenroof",e,t,i,1,1,1,Xl,[4,1],12516060),n.cyl(e,t+.94,i,s,2.1,"lime",s,28);for(let[o,c]of[[.1,1.07],[.35,1.06],[1.95,1.07],[2.12,1.08],[2.32,.99],[3.04,.55]])n.cyl(e,t+o,i,s*c,.103,"brass",s*c,28);for(let o=0;o<12;o++){let c=o*Math.PI/6,l=Math.sin(c),h=Math.cos(c);n.cyl(e+l*s,t+1.12,i+h*s,.069,1.74,Hp);for(let[f,d,u,p]of[[1.02,.84,2.21,2.67],[.84,.46,2.67,3.07],[.46,.13,3.07,3.2]])n.beam([e+f*s*l,t+u,i+f*s*h],[e+d*s*l,t+p,i+d*s*h],.029,wi)}n.cyl(e,t+3.28,i,.24,.33,"brass",.13),n.gem(e,t+3.64,i,.182),n.cyl(e,t+1.18,i+s,.84,.28,Hp,.84,32,Xp),n.put(new Yt(.684,28),"rose",e,t+1.18,i+s+.15),n.hoop(e,t+1.18,i+s+.15,.726,.061,"brass"),n.hoop(e,t+1.18,i+s+.165,.576,.019,zu),n.glow(e,t+1.18,i+s+.26,6485737,2.4,.47)}function ql(n,e,t,i,s,r="cell"){n.box(e,t+.48,i,s,.96,.93,"walnut"),n.panel(e,t+.5,i+.48,s-.12,.74,r);for(let a of[.06,.92,1.06])n.box(e,t+a,i,s+.13,.083,1.05,"brass");n.floor(e,i,s,.9,"slate",1,1,t+1.106);for(let a of[-1,1])n.cyl(e+a*(s*.5-.04),t+.56,i+.47,.079,1.13,wi),n.cyl(e+a*(s*.5-.18),t+1.19,i-.14,.092,.19,zu),n.hoop(e+a*(s*.5-.18),t+1.28,i-.14,.082,.026,ku,Math.PI/2)}function qp(n,e,t){ql(n,-6.69,e,t,2.14,"shelf"),n.floor(-6.69,t,1.11,.76,"ivory",1,1,e+1.127);for(let s=0;s<4;s++)n.box(-6.69-.04,e+1.136,t-.26+s*.12,.74-.07*s,.01,.025,Aa);n.cyl(-6.69+.36,e+1.18,t+.19,.121,.075,13121577),n.lantern(-6.69-.78,e+1.13,t,.72)}function Q_(n,e,t,i){n.box(e,t+.19,i,3,.36,.83,"quaywall");for(let s=-2;s<=2;s++)n.plant(e+s*.55,t+.68,i,.94,s%2?"leaves":"pink",!1);n.lantern(e+1.26,t+.34,i,.89,1.33)}function Yp(n,e,t,i){for(let s of[-1,1])n.column(e+s*1.28,i,2.04,.19,"slate",t),n.lantern(e+s*1.28,t+1.89,i,.85),n.panel(e+s*1.75,t+1.56,i,.65,1.72,"banner");n.hoop(e,t+1.98,i,1.29,.119,"brass",0,0,Math.PI),n.hoop(e,t+1.98,i,1.14,.035,zu,0,0,Math.PI),n.gem(e,t+3.32,i,.21),n.panel(e,t+1.26,i-.06,2.35,2.61,"portal")}function Zp(n){Yn(n),n.water(0,-.72,0,88,88);for(let e of[-1,1]){let t=e*8.6;for(let[i,s]of[[6.55,0],[-2.42,1.6]])Wp(n,t,s-.25,i-2.04,1.84),ql(n,t,s,i,2.24,"scope"),n.lantern(t+e*1.17,s,i+.25,.8,1.21,!0),n.pot(t-e*1.03,i-.7,1.03,"daisy",s);for(let[i,s]of[[5.6,0],[-3,1.6],[-12,3.35]])n.tree(e*11.15,i,4.6,i===-3?"autumn":"leaves",s-.7),n.box(e*12,s-1.68,i,3.9,3.14,4.1,"moss"),n.plant(e*10.8,s+.08,i+1.65,1.58,"ivy");for(let i=0;i<4;i++){let s=e*(14.6+i*3.6);Mi(n,s,-1,-9+i*4,1.49,6+i%3,15191957,"greenroof"),n.box(s,-.55,-9+i*4,4.44,1.46,5.1,"quaywall")}Pn(n,e*5.12,3.35,-12.29,7.44,4.57,"lab",2),n.rail(e<0?-9.45:6.46,e<0?-6.46:9.45,-7.05,3.35,!0),n.rail(e<0?-3.56:.03,e<0?-.03:3.56,-7.05,3.35,!0,.46);for(let[i,s]of[[2,1.6],[6,0]])n.rail(e<0?-4.45:.04,e<0?-.04:4.45,i,s,!0,.5);n.rail(e<0?-10:2.05,e<0?-2.05:10,10.96,0,!0);for(let i of[e*2.14,e*4.37,e*7.63])n.lantern(i,1.6,1.98,.76,.92),Math.abs(i)!==7.63&&n.pot(i,5.64,.91,"pink",0);Xt(n,e*9.94,7.26,10.88),Xt(n,e*9.94,-1.58,1.91,1.6),Xt(n,e*1.95,11.1,13.45),Q_(n,e*8.19,0,10.48);for(let i=0;i<3;i++)n.box(e*(3.34+i*.17),.74,-4.95,.11,3.5,.16,"brass",[.4,0,0]);for(let i=0;i<12;i++){let s=-15+i*2.25;n.cyl(e*12.61,-.76,s,.14,2.65,"wood"),n.cyl(e*12.61,.56,s,.169,.142,wi)}n.hoop(e*1.38,2.77,-6.41,.36,.072,"brass"),n.water(e*1.38,1.05,-6.44,1.03,3.42,!0),Ps(n,e*1.39,-.62,-6.28,1,49),vo(n,e*7.9,1.1,-.1,49,[15842646,16768400,16747127]);for(let i of[0,1])Mi(n,e*(2.9+7*i),3.26,-16,1.59,7.5-i,10014407,"greenroof")}for(let e of[-.89,1.48])n.rail(-1.95,1.95,e,1.6,!0,.5);n.box(0,1.16,-6.95,6.99,4.05,.55,"quaywall",Xl,[3,2]),n.box(0,3.19,-6.83,6.99,.17,.56,"brass");for(let e of[-1,1])n.box(e*1.38,2.8,-6.61,1.36,.82,.19,"slate"),n.box(e*1.38,2.78,-6.44,1.16,.2,.4,"brass"),n.cyl(e*.58,.68,-5.6,.13,3.22,"walnut"),n.beam([e*.58,1.17,-5.63],[e*1.12,2.78,-6.66],.11,"brass");n.cyl(0,1.16,-5.91,.32,2.19,"brass",.32,20,Xp),n.wheel(0,1.16,-5.27,1.48,-.32),qp(n,3.35,-10.86),n.glow(0,1.06,-4.99,Wl,5,.43),Wp(n,0,3.25,-13.87,2.1),ql(n,0,3.35,-10.67,3.04,"scope"),Yp(n,7.79,3.35,-11.43),n.lantern(-7.6,3.35,-11.38,1,1.45,!0);for(let e=0;e<3;e++)Pn(n,(e-1)*8.5,2.75,-20.6,7.86,5,"custom",2);Is(n,-5,15,!1),Is(n,5,15),n.lamp(0,6.25,-9.53,8323063,6,6)}function Jp(n,e,t,i){let s=n.luminous(new Li(.158,12,8),e,t+.53,i,yo,2),r=n.glow(e,t+.53,i+.1,yo,1.35,.6);n.cyl(e,t+.26,i,.11,.47,"brass"),n.cyl(e,t+.78,i,.29,.22,Aa,.024),n.effects.push((a,o)=>{let c=o.receiver?.first==="digital",l=c||!a||Math.sin(3*a)>.05;s.scale.y=c?1:1.42,s.material.color.setHex(l?yo:6570803).multiplyScalar(1.84),r.visible=l})}function jp({a:n,trace:e,via:t,chrono:i,tank:s,light:r,wire:a}){for(let c of[-1,1]){let l=c*8.6;s(l,1.12,6.58,.41,1.23,(h,f)=>fs(f,"power")?9:4+Math.sin(3*h)),i(l,3.19,-2.48,.53,.78*c);for(let h=0;h<2;h++){let f=9.35+h*.25;e(.033,[[c*.4,f],[l,f],[l,7.4]],wi,h?.085:.129),e(1.634,[[0,.24+h*.3],[l,.24+h*.3],[l,-1.44]],wi,.068),e(3.384,[[c*.44,-9.89],[c*.44,-8.34+h*.23],[c*6.84,-8.34+h*.23]],wi,.078)}t(c*6,.04,8.47),t(c*5,1.641,-1.04);for(let[h,f]of[[.03,5.93],[1.63,-3.06]])for(let d=0;d<2;d++){let u=c*((h>1?5:6)+1.16+d*.13);n.beam([u,h,f],[u,h+1.57,f-3.88],.044,d?"brass":Aa)}for(let h=0;h<3;h++){let f=c*(.47+h*.36);a([f,4.54,-10.84],[f,5.23,-11.83],.52,.033),r(f,4.52,-10.27,.22,.069,.07,(d,u)=>[fs(u,"match")?Wl:yo,1+.33*Math.sin(3*d+h)])}}hs(n,0,.07,8.28,1.43,"compass");let o=i(0,5.27,-10.51,.85,0);n.effects.push((c,l)=>o.rotation.z=fs(l,"match")?0:.38+Math.sin(c*3.7)*.53),Jp(n,1.22,4.46,-10.65)}function Hl(n,e,t,i,s){n.box(e,t+.67,i-1.56,2.84,3.82,3.24,"indigo",Xl,[1,2],9873122),n.box(e,t+.2,i,2.83,.59,.37,"quaywall"),n.panel(e,t+1.46,i+.073,2.58,1.98,s%3?"bay":"lift",Xl,[1,1],16765091),n.panel(e,t+2.45,i+.099,2.38,.38,"register");for(let r of[-1,1]){let a=e+1.327*r;n.box(a,t+1.2,i+.113,.147,2.68,.254,"walnut"),n.box(a,t+1.09,i+.26,.073,1.89,.07,wi);for(let o of[.48,1.95,2.34])n.box(a,t+o,i+.17,.28,.092,.32,"brass");n.box(e,t+2.97,i-1.52+r*.85,2.92,.174,2.09,"greenroof",[r*.44,0,0],[1.67,1],6584509)}n.box(e,t+3.45,i-1.52,2.93,.098,.19,"brass"),n.box(e,t+2.58,i+.236,2.95,.138,.37,wi),n.box(e,t+2.77,i-.26,2.61,.14,.36,"brass"),s%2===0?n.lantern(e-1.14,t+1.47,i+.43,.72):n.panel(e-1.01,t+1.56,i+.25,.51,1.82,"banner"),s%3&&n.plant(e+.87,t+.58,i+.42,.93,s%2?"ivy":"pink",!1)}function $p(n){Yn(n),n.water(0,-.82,0,90,90,!1,!0);for(let e of[-1,1]){for(let t=0;t<7;t++){let i=-17+t*5,s=e*(13.1+t%2*1.65);Mi(n,s,-2,i,1.74,6+t%3*1.56,"indigo","slate");for(let r of[-.49,.06,1.31])n.cyl(s,r,i,1.82,.137,"brass",1.82,12);for(let r=0;r<8;r++){let a=r*Math.PI/4;n.cyl(s+Math.sin(a)*1.72,1.21,i+1.72*Math.cos(a),.087,3.95,"walnut")}Pn(n,e*19,-.6,i,5.42,4.31,"watch",2)}for(let t of[-10.1,-1.32,7.6]){let i=t<-5?3.5:t<4?1.75:0;Xt(n,e*9.87,t+.34,t+4.08,i),n.lantern(e*9.87,i,t+4.08,.9,1.3,!0)}n.barrel(9.24*e,11.46,1.03),n.barrel(8.53*e,11.58,.72),n.rail(e<0?-10:2,e<0?-2:10,11.93,0,!0,.61),Mi(n,e*5.41,3.38,-15.82,1.62,6.65,7890815,"slate")}for(let e=0;e<5;e++)Hl(n,-8.59+e*2.86,0,7.11,e),Hl(n,8.59-e*2.86,1.75,-1.86,e+1);for(let e=-3;e<=3;e++)Hl(n,e*2.86,3.5,-10.84,e+3);for(let e=-3;e<=3;e++)Hl(n,e*2.86,6.98,-13.53,e);for(let e=-2;e<=2;e++)Pn(n,e*6.16,4.23,-18,5.84,4.71,"watch",2);for(let[e,t,i]of[[-5.72,0,7.44],[2.86,0,7.44],[5.72,1.75,-1.47],[-2.86,1.75,-1.47],[0,3.5,-9.87]])ql(n,e,t,i,2.12,"register"),n.box(e,t+1.3,i,.78,.39,.38,"brass"),n.panel(e,t+1.31,i+.197,.63,.29,"ivory"),n.lantern(e+.82,t+1.1,i,.68);Yp(n,7.84,3.5,-10.15),qp(n,3.5,-9.99);for(let e of[-1,1])n.box(e*2.22,4.24,-10.43,.39,7.49,.48,"walnut"),n.box(e*2.25,7.65,-10.41,.57,.41,.6,"brass"),n.panel(e*2.26,6.35,-10.13,.76,2.17,"banner"),n.cog(e*1.45,6.58,-10.04,.63,.22*e);n.box(0,7.34,-10.51,5.1,.33,.57,"brass"),n.lamp(0,6.76,-9.21,8375039,8,6),n.lamp(-2.54,3.94,-.42,16751935,6,6)}function Kp({a:n,trace:e,via:t,light:i,chrono:s,wire:r}){let a=[[0,9.53,-7,6.82],[1.75,.58,6.82,-6.82],[3.5,-8.08,-6.82,7.45]];for(let[x,g,m,v]of a){for(let _ of[-1,1]){e(x+.037,[[m,g+_*.32],[v,g+_*.32]],_<0?wi:ku,.117);for(let y=0;y<16;y++)n.box((y+.5)*(v-m)/16+m,x+.024,g+_*.57,.059,.024,.28,"brass")}for(let _ of[m,v])t(_,x+.036,g,.58);for(let _=0;_<=9;_++)i(m+(v-m)*_/9,x+.023,g,.26,.038,.105,(y,b)=>[fs(b,"hold")?Wl:yo,y?.36+1.68*Math.pow(Math.max(0,Math.cos(y*3-_*.52)),6):.87]);for(let _=0;_<2;_++)r([-10,x+4.17+_*.22,g-2.19],[10,x+4.17+_*.22,g-2.19],-1.91,.018,ku);for(let _ of[-1,1])n.cyl(_*10,x+1.53,g-2.19,.083,5.82,"brass");for(let _=-4;_<=4;_++){let y=_*1.89;n.lantern(y,x+2.64+.012*y*y,g-2.19,.8),n.cyl(y,x+3.12+.012*y*y,g-2.19,.025,.44,Aa)}}for(let[x,[g,m,v]]of[[-5.72,0,7.44],[2.86,0,7.44],[5.72,1.75,-1.47],[-2.86,1.75,-1.47]].entries()){let _=["idle","collect","hold","release"][x];for(let y=0;y<4;y++)i(g-.21+y*.14,m+1.32,v+.205,.063,.19,.027,(b,M)=>y<=x?fs(M,_)?Wl:yo:Aa);e(m+.035,[[g,v+.59],[g,v+1.62]],wi,.08)}s(0,6.41,-10.02,1.28,.36),Jp(n,.91,4.61,-9.86);let o=n.mesh(new rt(.72,.13,.47),new ct({color:wi,emissive:7947537}),0,0,0,!0),c=n.mesh(new nn(.59,.375),new Dt({color:16766857}),0,.069,0);c.rotation.x=-Math.PI/2,o.add(c);let l=new Pi;l.moveTo(-.207,-.132),l.lineTo(-.207,.132),l.lineTo(-.045,.132),l.lineTo(-.045,-.132),l.closePath();let h=new ir;h.moveTo(-.16,-.085),h.lineTo(-.091,-.085),h.lineTo(-.091,.085),h.lineTo(-.16,.085),h.closePath(),l.holes.push(h);let f=new Pi;f.moveTo(.026,.132),f.lineTo(.207,.132),f.lineTo(.112,-.132),f.lineTo(.058,-.132),f.lineTo(.139,.084),f.lineTo(.026,.084),f.closePath();let d=n.mesh(new sa([l,f]),new Dt({color:4599066,side:Zt}),0,0,.004);c.add(d);let u=[[-5.72,.17,9.53],[2.86,.17,9.53],[6.82,.17,9.53],[6.82,.17,7],[6.82,1.92,3],[6.82,1.92,.58],[5.72,1.92,.58],[-2.86,1.92,.58],[-6.82,1.92,.58]],p;n.effects.push((x,g,m,v)=>{let _=fs(g,"release")?8:fs(g,"hold")?7:fs(g,"collect")?6:fs(g,"idle")?1:0;p=x&&p!=null&&p<=_?Math.min(_,p+v*2.65):_;let y=Math.floor(p),b=p-y,M=u[y],I=u[y+1]||M;o.position.set(...M.map((C,w)=>C+(I[w]-C)*b)),o.rotation.x=y===3?-.41:0})}var vn="brass",rn=14590809,yr=1124663,Yl=11941674,vr=6553566,Ls=16756028,Ti=[0,0,0];function Qp(n){let e=new kn;e.position.set(-3.22,2.24,-1.98),n.scene.add(e);let t=(r,a,o,c=0)=>{let l=new yt(r,new ct({color:a,shininess:38}));return l.position.set(0,c,o),e.add(l),l};t(new rt(1.05,1.47,.18),yr,0);for(let r of[-.7,.7])t(new rt(1.21,.104,.43),rn,.11,r);for(let r of[.53,.44])t(new Rn(r,.044,8,24),rn,.19);let i=t(new Li(.4,24,12),Ls,.19),s=n.glow(-3.22,2.24,-1.35,Ls,3,.72);n.effects.push((r,a)=>{e.visible=!!a.receiver?.signed;let o=e.visible&&a.receiver.signal==="wait";s.visible=o,i.material.color.setHex(o?Ls:1323578),i.material.emissive.setHex(o?Ls:0).multiplyScalar(1.5+.5*Math.cos(4*r))})}function Vu(n,e,t,i,s,r=!1){n.box(e,t+.52,i,s-.2,1.04,1.38,r?"slate":"walnut"),n.panel(e,t+.51,i+.696,s-.26,.86,r?"cell":"shelf",Ti,[2,1]);for(let a of[.09,.98,1.13])n.box(e,t+a,i,s,.08,1.52,vn);n.box(e,t+1.07,i,s+.12,.12,1.67,"wood");for(let a of[-1,1])n.box(e+a*(s/2-.17),t+.52,i+.73,.132,1,.11,vn)}function em(n){Yn(n),n.box(0,-1.62,-1.98,14,2.97,6.78,"wood",Ti,[5,1]),n.box(0,2.69,-5.58,15,6.21,.4,"wood",Ti,[4,2]),n.floor(0,-1.38,3.69,5.37,"rug",1,1,.019),n.floor(0,5.32,3.63,3.39,"rug",1,1,-1.061);for(let e=-3;e<=3;e++){let t=e*1.96;n.panel(t,3.55,-5.36,1.94,4.34,"window"),n.column(t-.97,-5.04,5.82,.145,"walnut"),n.hoop(t,4.67,-5.04,.85,.061,vn,0,0,Math.PI),n.box(t,4.36,-5.14,.059,2.27,.11,rn),n.box(t,.51,-4.59,1.96,1.04,1.15,"walnut"),n.panel(t,.5,-4,1.83,.89,"shelf"),Math.abs(e)===3&&(n.panel(t,2.98,-4.77,1.53,3.35,"banner"),n.lantern(t,1.04,-4.18,1,1.2,!0))}for(let e of[-1,1]){n.box(e*7.18,1.91,-2,.4,4.34,7,"walnut",Ti,[3,2]);for(let t=0;t<3;t++)n.panel(e*6.96,2.11,-4.21+2.23*t,2.18,3.88,t===2?"bay":"shelf",[0,-e*Math.PI/2,0],[1,2]);n.column(e*6.83,1.19,4.3,.17,"walnut"),n.rail(e<0?-7:2,e<0?-2:7,1.37,0,!0,.62),Xt(n,e*5.91,3.66,7.15,-1.08),n.rail(e<0?-6:1.64,e<0?-1.64:6,7.1,-1.08,!0,.7),n.pot(e*5.22,4.23,1.55,"leaves",-1.08),n.pot(e*4.72,4.41,.94,"pink",-1.08),n.lantern(e*2.14,.04,1.35,.86,1.04,!0),Vu(n,e*4.94,0,-1.47,3.38),n.lantern(e*6.1,1.16,-1.6,.83,0,!0);for(let t=0;t<4;t++)n.box(e*5.52,1.21+t*.108,-1.73,.68,.105,.8,[yr,Yl,rn,yr][t],[0,e*t*.07,0])}for(let e of[-1,1]){for(let t=0;t<2;t++){let i=e*(3.26+t*2.46);n.panel(i,-.57,1.433,2.38,.83,"shelf"),n.box(i-1.21,-.57,1.47,.11,.96,.15,vn),n.box(i,-.98,1.49,2.45,.08,.18,rn)}n.box(e*6.98,-2.07,-1.96,.38,4.07,6.81,"walnut");for(let t=0;t<6;t++){let i=e*(7.44+t*.93);n.box(i,-1.81,1.82,.93,.35,12.33,"walnut",Ti,[1,4]);for(let s of[-2.55,3.46])n.box(i,-.88,s,.92,1.55,.73,"wood"),n.panel(i,-.85,s+.38,.92,1.42,"shelf"),n.box(i,-.06,s,.92,.13,.88,vn),t%2&&n.pot(i,s,.97,t===3?"pink":"leaves",0)}n.box(e*5.14,-2.11,7.07,7.1,1.72,.12,"wood");for(let t of[2.18,3.87,5.56])n.cyl(e*t,-2.55,6.93,.15,2.92,vn)}n.scene.background.setHex(1052182),n.box(-4.28,1.32,-1.44,1.76,.24,1.25,vn,[.22,0,0]);for(let e of[-1.68,-1.18])n.panel(-4.28,1.477-(e+1.44)*.22,e,1.66,.39,"ivory",[-1.35,0,0]);for(let e=0;e<2;e++)n.cyl(-5.15+e*1.74,1.53,-1.44,.106,1.12,"wood",.106,12,[1.79,0,0]);n.glow(-4.32,1.58,-1.3,16768407,2.4,.45),n.floor(4.25,-1.37,1.81,1.13,"ivory",1,1,1.18),n.cyl(4.71,1.33,-1.34,.13,.32,Yl,.092),n.cyl(4.71,1.56,-1.34,.14,.16,vn)}function tm({a:n,light:e,trace:t,via:i}){for(let s=0;s<5;s++){let r=(s-2)*1.96;n.box(r,2.33,-4.77,1.86,2.72,.38,"walnut"),n.box(r,2.33,-4.55,1.61,2.44,.11,yr),si(n,r,2.33,-4.45,1.58,2.48,9918770);for(let d=0;d<=s;d++)n.box(r+(d-s/2)*.144,3.39,-4.334,.062,.19,.05,rn);let a=n.mesh(new nn(1.24,1.67),new sn({map:n.tex("ivory")}),r,2.36,-4.374),o=n.mesh(new cn(.163,.168,.085,14),new ct({color:Yl}),r+.34,1.74,-4.27);o.rotation.x=Math.PI/2;let c=new kn,l=new Dt({color:7950389});for(let d=0;d<6;d++){let u=new yt(new rt(d===0?.53:d===5?.57:.88-.08*((s+d)%3),d===0?.066:.024,.013),l);u.position.set(r+(d===0?0:-.056),2.96-.168*d,-4.349),c.add(u)}n.scene.add(c);let h=d=>!!d.receiver?.evidence?.includes(["bells","pump","ticket","case","quiet"][s]);n.effects.push((d,u)=>{c.visible=a.visible=h(u),o.visible=a.visible&&!!u.receiver.signed}),e(r,1.277,-4.27,.86,.078,.054,(d,u)=>h(u)?[u.receiver.signed?vr:Ls,1.5]:3422004);let f=(s-2)*1.24;t(.042,[[r,-3.93],[r,-3.14],[f,-2.52],[f,-1.76]],rn,.059),i(f,.04,-1.76,.39)}for(let s of[-1,1])t(-1.039,[[s*1.91,3.8],[s*1.91,5.43],[s*2.7,6.26],[s*5.5,6.26]],rn,.07)}var nm=[[0,1.65,-3.57],[0,0,3.38],[-5,-1.65,10.76]];function im(n){Yn(n),n.box(0,2.55,-5.36,16.1,8,.64,"slate",Ti,[6,3]);for(let e=-3;e<=3;e++){let t=e*2.19;n.panel(t,3.71,-5.02,2.16,4.23,e%2?"bay":"cell",Ti,[1,e%2?1:2]),n.box(t-1.09,4.02,-4.88,.13,5,.18,vn),n.box(t,5.87,-4.88,2.2,.14,.24,vn),e||n.cog(0,4.27,-4.62,1.36,.21)}for(let e of[-1,1]){for(let[t,i]of[[-.7,1.65],[6.68,0]]){let s=t>0?1.82:5.68;n.rail(e<0?-7.74:s,e<0?-s:7.74,t,i,!0,.64),n.lantern(e*(s+.27),i,t,.75,.95,!0)}n.rail(e<0?-3:0,e<0?0:3,-.69,1.65,!0,.65);for(let[t,i,s,r]of[[7.67,-4.54,-.74,1.65],[7.88,2.63,6.76,0],[6.9,10.04,14.35,-1.65]])Xt(n,e*t,i,s,r);n.rail(e<0?-6.87:0,e<0?0:6.87,14.4,-1.65,!0,.5);for(let t=0;t<6;t++){let i=-4+t*3.16,s=e*(9.4+.71*Math.cos(t));n.cyl(s,-1.22,i,1.16,10,"slate",1.08,16);for(let r=0;r<4;r++)n.cyl(s,3.65-2*r,i,1.21,.19,vn);n.cyl(s,3.91,i,1,.44,"die",.83),n.glow(s,4.14,i,vr,2.43,.47)}for(let t of[1,8.4]){n.box(e*5.1,-3.52,t,6.6,2.1,3.2,"indigo",Ti,[3,1]);for(let i=0;i<5;i++)n.beam([e*(6.18+i*.32),t<3?.96:-.81,t-1.69],[e*(6.18+i*.32),t<3?-.57:-2.43,t+1.69],.124,i===1?"brass":"wood")}}for(let[e,t,i]of nm)Vu(n,e,t,i,e?3.4:4.5,!0);Vu(n,5,-1.65,10.76,3.4,!0),n.floor(5,10.76,2.76,1.36,"die",1,1,-.479),n.hoop(5,-.46,10.76,.69,.039,rn,Math.PI/2),n.panel(-6.44,3,-4.66,1.9,2.7,"portal"),si(n,-6.44,3,-4.59,1.92,2.71,11105334);for(let e of[-1,1]){let t=.46*e;n.box(t,-.78,14.58,.83,1.99,.47,"walnut"),n.box(t,-.27,14.58,.917,.11,.58,vn),n.box(t,-.39,14.831,.74,.42,.032,e===1?7811882:1594970),n.box(t,-.39,14.856,.55,.094,.03,yr),n.box(t,.07,14.58,.93,.12,.58,vn),n.cyl(t,.175,14.58,.087,.17,rn,.062)}for(let[e,t]of[[-.59,1.65],[6.81,0]]){let i=t?[0]:[-4.78,4.78];for(let s of i){n.box(s,t-.89,e,5.96,1.55,.1,"slate",Ti,[3,1]);for(let r of[.24,1.48])n.box(s,t-r,e+.05,5.95,.1,.13,vn);for(let r of[-1,1])n.panel(s+r*1.79,t-.861,e+.07,2.24,1.06,"cell"),n.box(s+r*.805,t-.861,e+.13,.1,1.27,.18,rn);n.put(new Yt(.58,24),"dial",s,t-.854,e+.09),n.hoop(s,t-.854,e+.123,.58,.066,rn),n.glow(s,t-.854,e+.21,vr,1.6,.27)}}for(let e of[-1,1])for(let t=0;t<5;t++){let i=e*(2.18+.27*t);n.beam([i,-.37,6.82],[i,-1.99,10.24],.092,t%2?vn:7816496)}n.box(0,-2.994,12.26,13.96,2.24,4.47,"slate",Ti,[6,1]),n.panel(0,-2.712,14.517,13.93,1.44,"cell",Ti,[6,1]),n.floor(0,12.26,3.37,3.37,"compass",1,1,-1.619)}function sm({a:n,light:e,trace:t,via:i,chrono:s}){for(let r of[-1,1])e(r*.46,-.399,14.877,.42,.033,.02,(a,o)=>o.receiver?.branch?[o.receiver.first?vr:Ls,1.38]:yr);s(0,4.27,-4.36,.94,.52),nm.forEach(([r,a,o],c)=>{let l=[Ls,16737366,vr][c],h=r?2.83:3.89;n.floor(r,o,h,1.28,"chip",2,1,a+1.19),n.mesh(new rt(h,1.1,1.23),new ct({transparent:!0,opacity:.14,color:8969957,depthWrite:!1,shininess:100,specular:13107199}),r,a+1.78,o);for(let g of[-1,1]){for(let m of[-1,1])n.cyl(r+g*h*.5,a+1.78,o+m*.61,.051,1.22,vn);n.box(r,a+2.345,o+g*.61,h,.042,.046,rn),n.box(r+g*h*.5,a+2.345,o,.05,.052,1.23,rn),n.cyl(r+g*(h*.5-.31),a+1.54,o,.19,.71,"die"),n.hoop(r+g*(h*.5-.31),a+1.88,o,.2,.045,rn,Math.PI/2)}let f=r+h*.31;n.cyl(f,a+1.64,o+.22,.19,.74,"ivory",.113);for(let g of[1.46,1.77])n.cyl(f,a+g,o+.22,g===1.46?.188:.16,.087,Yl);n.cyl(f,a+2,o+.22,.206,.07,rn),n.cyl(f,a+2.25,o+.22,.19,.165,10634030,.012);let d=n.luminous(new cn(.119,.125,.166,8),f,a+2.116,o+.22,l),u=new kn;function p(g,m,v){let _=new Pi(g.map(([b,M])=>new pe(b,M))),y=new yt(new ia(_,{depth:v,bevelEnabled:!1}),new ct({color:m}));y.position.z=-v/2,u.add(y)}p([[-.51,.15],[-.35,0],[.34,0],[.54,.19],[.14,.14]],11747366,.28),p([[-.09,.12],[-.09,.94],[-.054,.94],[-.054,.12]],6634273,.05),p([[-.04,.82],[.35,.33],[.28,.25],[-.04,.19]],16772013,.047),p([[-.14,.71],[-.41,.218],[-.14,.246]],16775129,.04),p([[-.08,.91],[.18,.845],[-.08,.78]],14759721,.037),n.scene.add(u);let x=n.glow(f,a+2.11,o+.4,l,1.64,.68);n.effects.push((g,m)=>{let v=m.receiver?.runs?.includes(c);u.position.set(r-.38+(v?c===1?-.3:.27:0),a+1.255+.039*Math.sin(g*2.4+c),o+.26),u.rotation.set(Math.sin(g*1.57)*.047,c===1&&v?Math.PI-.18:-.19,.051*Math.sin(g*1.82+c)),d.material.color.setHex(v?l:7443606),x.visible=!!v});for(let g=0;g<9;g++)e(r+h*.092*(g-4),a+1.21,o+.714,.174,.068,.051,(m,v)=>v.receiver?.runs?.includes(c)?[l,1.2]:[vr,.11+.62*Math.max(0,Math.cos(m*2-g*.57))**4]);t(a+.042,[[r,o+.65],[r,o+1.48],[r+.66,o+2.14],[r+1.38,o+2.14]],rn,.062),i(r+1.38,a+.042,o+2.14,.48)});for(let r of[-1,1]){t(1.69,[[r*1.81,-3.08],[r*2.86,-2.03],[r*4.3,-2.03],[r*4.3,-.82]]),t(.043,[[r*4.3,2.77],[r*4.3,4.27],[r*2.66,5.91],[r*1.11,5.91],[r*1.11,6.55]]),t(-1.597,[[r*.93,10.24],[r*.93,11.05],[r*2.74,12.86],[r*3.89,12.86],[r*5.37,11.38]],rn,.12);for(let a=0;a<=11;a++)e(r*(1.14+.129*a),-1.576,11.26+.129*a,.092,.027,.092,(o,c)=>c.receiver?.plan?.length===5?[r<0?vr:Ls,1.05+.81*Math.cos(o*4-a*.6)]:yr,0)}}var Ve=15383142,Ct=12018233,je="brass",en=1123636,Ln=16772540,pt=4718559,Zl=7453439,Dn=16759880,br=16731974,Vi=[ve/2,0,0],bo=[0,0,0],{cos:zi,sin:ri}=Math,Vt=(n,e=0)=>.23+.76*(.5+.5*zi(n-e))**6,Gu=n=>{let e=n%3.2;return e<.72?e%.24<.12:e>.88&&e<1.45};function ev(n){let e=[],t=(l,h,f,d,u,p,x,g=0)=>e.push({x:l,y:h,z:f,w:d,h:u,d:p,value:x,rz:g});function i(){if(!e.length)return;let l=new rs(new rt,new Dt,e.length),h=new Lt,f=new Fe;e.forEach(({x:u,y:p,z:x,w:g,h:m,d:v,rz:_},y)=>{h.position.set(u,p,x),h.scale.set(g,m,v),h.rotation.z=_,h.updateMatrix(),l.setMatrixAt(y,h.matrix)}),n.scene.add(l),n.track.push(l);let d=new Fe;n.effects.push((u,p,x,g)=>{let m=u&&n.key!=="arena"&&l.instanceColor?Math.exp(-23*g):0;e.forEach(({value:v},_)=>{let y=v(u,p,x);Array.isArray(y)?f.setHex(y[0]).multiplyScalar(y[1]):f.setHex(y),m&&(l.getColorAt(_,d),f.lerp(d,m)),l.setColorAt(_,f)}),l.instanceColor.needsUpdate=!0})}function s(l,h,f,d=.04,u=Ve){let p=new k(...l),x=new k(...h),g=p.clone().lerp(x,.54);g.y+=f;let m=new os(p,g,x);n.put(new or(m,16,d,6,!1),u,0,0,0)}function r(l,h,f=Ve,d=.075){for(let u=1;u<h.length;u++){let[p,x]=h[u-1],[g,m]=h[u],v=Math.atan2(m-x,g-p);n.box((p+g)/2,l,(x+m)/2,Math.hypot(g-p,m-x)+d*.33,.016,d,f,[0,-v,0],[1,1],16777215,!1)}}function a(l,h,f,d=.56){n.floor(l,f,d,d,"via",1,1,h+.02),n.cyl(l,h+.034,f,d*.114,.03,Ve,d*.086,8,bo,!1)}function o(l,h,f,d,u=1,p){n.cyl(l,h,f-.12,d*1.08,.22,je,d*1.08,36,Vi),n.put(new Yt(d,48),"chrono",l,h,f+.015),n.hoop(l,h,f+.07,d,.038,Ln),n.hoop(l,h,f+.08,d*1.055,.04,Ct);let x=n.luminous(new rt(.04,.78*d,.037).translate(0,.34*d,0),l,h,f+.092,pt);return typeof u=="function"?Ru(n,x,g=>-u(g),p):n.effects.push(g=>x.rotation.z=-g*u),n.cyl(l,h,f+.13,.085,.095,Ve,.085,12,Vi),x}function c(l,h,f,d,u,p){n.cyl(l,h+u*.5,f,d*.88,u*.89,en,d*.88,20);for(let x of[-1,1])n.cyl(l,h+u*(.5+x*.415),f,d,.16,je,d,24),n.hoop(l,h+u*(.5+x*.35),f,d*.93,.032,Ln,ve/2);for(let x=0;x<8;x++){let g=x*ot/8;n.cyl(l+d*.91*zi(g),h+u*.5,f+d*.91*ri(g),.041,u*.84,Ve)}for(let x=0;x<9;x++){let g=h+u*(.2+x*.073);t(l,g,f+.904*d,d*.77,u*.045,.052,(m,v,_)=>{let y=p(m,v,_);return y>x?[y<5?br:pt,1.1+.35*ri(m*2+x*.2)]:2110268})}n.cyl(l,h+u*.94,f,d*.95,u*.13,je,d*.48,20),n.cyl(l,h+u*1.025,f,d*.36,u*.13,en,d*.27,12),n.glow(l,h+u*.54,f+d,pt,d*2.6,.26)}return n.key==="arena"?{a:n,light:t,wire:s,trace:r,via:a,chrono:o,tank:c,finish:i}:{a:n,light:t,wire:s,trace:wp(n),via:(...l)=>Ep(n,...l),chrono:o,tank:c,finish:i}}function Jl(n,e,t){let i;n.effects.push((s,r,a,o)=>{let c=Number(e(r));i=s&&i!=null?gt.damp(i,c,5.6,o):c,t(i)})}function tv({a:n,trace:e,light:t,wire:i,via:s,chrono:r}){Qp(n),hs(n,0,.025,.95,2.07,"compass");for(let a of[-1,1]){let o=(d,u)=>[a*d,u];for(let d of[0,1]){let u=.61+d*.34;e(.035+d*.002,[o(u,2.65),o(u,7.79-d*.19),o(u+.44,8.23-d*.19),o(6.48,8.23-d*.19)],d?Ct:Ve,.067),s(a*u,.038,4.89,.37)}for(let d=0;d<4;d++){let u=a*(1.26+d*1.71);n.floor(u,9.1,1.58,1.58,"walnut",1,1,.009,12758676);for(let x of[-1,1])n.box(u+x*.74,.018,9.11,.054,.027,1.54,je);n.cyl(u,.032,9.96,.523,.067,en,.49,8),n.cyl(u,.079,9.96,.46,.046,je,.407,8),n.floor(u,9.96,.56,.56,"bond",1,1,.108,14399096);let p=[u*1.15,-.18,12.04];i([u,.163,9.96],p,1.47+.16*d,.049,je),n.box(p[0],-.51,p[2],1.02,.6,1,je),n.floor(p[0],p[2],.94,.94,"bond",1,1,-.198);for(let x of[[u,0,9.96],[p[0],-.31,p[2]]])n.cyl(x[0],x[1]+.132,x[2],.164,.14,Ct,.133,10),n.hoop(x[0],x[1]+.193,x[2],.131,.025,Ve,ve/2);e(.04,[[u,9.56],[u,8.68],[u-a*.32,8.36],[u-a*.32,8.23]],Ve,.062),s(u-a*.32,.04,8.23,.335)}e(.038,[o(4.93,8.04),o(4.93,5.79),o(4.52,5.38),o(4.52,5.03)],Ct,.066),s(4.93*a,.042,5.89,.52),s(6.48*a,.041,8.12,.48);for(let d of[0,1]){let u=2.54+d*.254,p=5.57+2.94*(d?1:-1),x=.58+d*.69;e(.032,[o(1.78,x),...d?[o(u,x),o(u+.24,x-.24),o(p-.57,x-.24),o(p,x-.81)]:[o(p-.31,x),o(p,x-.31)],o(p,-2.6)],d?Ct:Ve,.064),s(p*a,.033,-1.68,.42)}for(let d of[-1,1]){let u=5.57*a+d*2.94;n.box(u,1.48,-2.645,.135,2.89,.116,je),n.box(u,1.48,-2.566,.064,2.81,.04,en);for(let p of[.16,.64,1.89,2.61])n.box(u,p,-2.612,.214,.118,.194,je),n.box(u,p,-2.493,.083,.083,.048,Ln,[0,0,ve*.25]);for(let p=0;p<5;p++)t(u,.82+p*.193,-2.539,.04,.136,.027,(x,g)=>[g.stage<2?Dn:pt,.17+Vt(x*2.5,p*.71)*.83])}let c=a<0?10.84:5.92;for(let d=0;d<2;d++){let u=-10.52-d*.86,p=c+(d?-.64:.64);e(2.434,[o(1.28,u),o(p-.58,u),o(p,u-.58),o(p,-13.39)],d?Ct:Ve,.075),s(a*p,2.438,-12.67,.46),s(a*2.33,2.438,u,.38)}let l=a*.79;n.cyl(l,3.85,-10.65,.061,2.27,Ve);let h=n.mesh(new cn(.21,.19,.24,14),new ct({color:Ve,emissive:9258513}),l,4,-10.65,!0);for(let d of[3.52,4.97])n.cyl(l,d,-10.65,.123,.112,Ct,.136,10),n.cyl(l,d+.074,-10.65,.088,.063,Ln,.076,10);let f=new yt(new cn(.218,.218,.082,14),new ct({color:en}));h.add(f),Jl(n,d=>a>0&&d.stage>=1,d=>{h.userData.offset=d}),n.effects.push(d=>{h.position.y=4.012+.225*ri(d*2)+h.userData.offset*.358});for(let d=0;d<8;d++)n.box(l+a*.16,3.28+d*.22,-10.61,d%2?.13:.27,.035,.05,Ln)}for(let a=0;a<7;a++){let o=-8.12+a*.85;for(let c of[-1,1])n.box(o*c,3.19,-2.283,.617,.126,.082,Ct),n.box(o*c,3.19,-2.23,.5,.093,.032,en);t(o,3.19,-2.2,.389,.061,.035,(c,l)=>[Ve,l.reserve==="shore"?c===0?1.7:1.15+Vt(c*2.1,a*.75):.08]),t(-o,3.19,-2.2,.389,.061,.035,(c,l)=>[pt,l.reserve==="signal"?Gu(c)||!c?2.2:.32:.08])}n.box(-10.84,5.42,-13.44,1.37,.172,.11,en);for(let a=0;a<5;a++)t(-10.84+(a-2)*.26,5.42,-13.38,.162,.088,.047,(o,c)=>[c.pump>=2?pt:br,c.pump>=2?1.3:Vt(4*o,a*.52)+.33]);r(-5.57,4.65,-2.34,1.12,a=>a.stage>=4?2.3:1.15),n.hoop(0,2.447,-11.04,1.49,.042,je,ve/2);for(let a=0;a<16;a++){let o=a*ot/16;n.box(1.49*zi(o),2.457,-11.04+1.49*ri(o),.17,.037,.079,Ve,[0,-o,0])}for(let a=0;a<16;a++){let o=-3-(a+.5)*5/16;for(let c of[-1,1]){let l=.029+2.4*(a+.5)/16;n.box(c*1.77,l,o,.173,.021,.258,je,bo,[1,1],16777215,!1),n.box(c*1.77,l+.014,o,.128,.013,.215,en,bo,[1,1],16777215,!1),t(c*1.77,l+.024,o,.063,.011,.149,(h,f)=>[f.pump>=2?pt:Dn,Vt(h*4,a*.5)+.21])}}}function nv({a:n,light:e,chrono:t,trace:i,via:s}){hs(n,0,.026,.92,1.71,"chrono",8933936);for(let o of[-1,1])i(.029,[[o*.66,-.46],[o*.66,-2.52],[o*.36,-2.82],[o*.36,-3.31]],Ct,.055),s(o*.66,.032,-2.51,.36);for(let o of[-1,1])t(3.75*o,3.31,-5.06,1.02,o<0?1.65:.825),n.cog(o*1.85,3.36,-5,.64,o*.42),i(.05,[[1.58*o,1],[2.15*o,1],[2.82*o,.33],[3.47*o,.33],[3.47*o,-.82]],Ve,.084),s(o*2.82,.05,.33,.5),n.cyl(o*2.09,1.71,-5.24,.238,.799,je,.157,12,Vi),n.cyl(o*1.85,3.36,-5.36,.162,.61,Ct,.141,10,Vi);let r=n.mesh(new rt(.075,2.21,.085).translate(0,-1.08,0),new ct({color:Ve}),0,3.42,-4.19,!0),a=n.mesh(new cn(.31,.31,.19,20),new ct({color:Ve,emissive:6305032}),0,0,0,!0);a.rotation.x=ve/2,a.position.set(0,-2.19,0),r.add(a),n.effects.push(o=>r.rotation.z=.24*ri(o*3.3)),n.cyl(0,.33,-3.82,.73,.64,"walnut",.84,20);for(let o=0;o<3;o++){let c=[0,-3.75,3.75][o],l=4/2**o;n.box(c,2.02,-4.57,1.81,.26,.289,"walnut");for(let h of[-1,1])n.box(c,2.02+h*.104,-4.399,1.81,.035,.093,je),n.beam([c+.84*h,2.02,-4.53],[c+.84*h,1.74,-5.67],.051,Ct);for(let h=0;h<8;h++)e(c+(h-3.5)*.2,2.02,-4.38,.147,.12,.05,(f,d)=>[o===0?Dn:pt,Math.floor(f*l)%8===h?2:d.finds.includes("divider")&&h%(1<<o)===0?.68:.07])}}function iv({a:n,light:e,trace:t,via:i}){for(let s=-1;s<=1;s++){let r=s*3.56;n.box(r,2.99,-4.94,3.37,3.72,.28,"walnut"),n.panel(r,2.98,-4.784,3.22,3.55,"register"),si(n,r,2.98,-4.737,3.22,3.55,2443603);for(let a=-1;a<=1;a++)n.box(r+a*.805,2.98,-4.73,.036,3.47,.091,je);n.box(r,1.047,-4.813,3.59,.17,.441,"walnut");for(let a=0;a<4;a++)e(r+(a-1.5)*.802,2.62,-4.74,.34,.065,.042,(o,c)=>c.finds.includes("tickets")&&s===1&&a>=2?[br,1.4]:[Dn,Math.floor(o*2)%4===a?1.5:.14]);n.box(r,4.88,-4.82,3.48,.15,.47,je)}for(let s of[-1,1]){let r=s*.96;n.box(r,.46,1.14,.47,.93,1.44,je),n.box(r,.97,1.14,.49,.14,1.47,"walnut"),n.floor(r,1.14,.45,1.36,"bond",1,3,1.055);for(let a of[-1,1]){n.box(r+.239*a,.529,1.14,.039,.72,1.232,en),n.box(r,.54+a*.393,1.14,.521,.079,1.527,"brass");for(let o of[-.48,0,.48])n.box(r+.264*a,.524,1.14+o,.032,.66,.052,Ve)}n.box(r,.71,1.87,.433,.238,.068,en),n.cyl(r,.371,1.938,.096,.091,Ct,.134,8,Vi),n.cyl(r,.371,1.992,.079,.039,Ln,.062,8,Vi),e(r,.72,1.923,.325,.12,.04,a=>[s<0?Dn:pt,Gu(a+s*.18)?1.22:.11]);for(let a=0;a<6;a++){let o=-3.65+a*.58;t(.047,[[.38*s,o],[.96*s,o],[1.79*s,o],[1.96*s,o-.17]],a%2?Ve:Ct,.054),i(.39*s,.051,o,.39),i(1.96*s,.051,o-.17,.31),i(.96*s,.058,o,.258)}t(.062,[[.96*s,-4.38],[.96*s,.4]],Ve,.06)}n.floor(0,6.46,3.62,2.55,"indigo",2,1,-.86)}function sv({a:n,light:e,tank:t,trace:i,wire:s,via:r}){let a=n.mesh(new rt(1.85,2.83,.36),new ct({map:n.tex("lift")}),9.02,-3.06,6.3,!0);Jl(n,o=>o.pump>=4,o=>{a.position.y=-3.03+2.96*o});for(let o of[-1,1])n.cyl(9.02+o*.96,-.38,6.31,.087,3.16,je),e(9.02+o*.96,1.24,6.31,.2,.15,.2,(c,l)=>l.pump>=4?pt:Dn);for(let o of[-1,1]){for(let l=0;l<3;l++){let h=o*(7.59+l*1.09);t(h,-.27,-3.81,.49,3.66+l*.83,(f,d)=>d.pump>=2?8+ri(f*2):5+3.6*zi(f*2-l*.6)),s([h,3.43+l*.86,-3.81],[o*5.37,2.6,-4.44],2.1+l*.11,.068)}let c=o*4.87;si(n,c,.677,-2.062,2.03,1.12,2442052),n.panel(c,.69,-2.084,1.86,1.12,"cell");for(let l of[-1,1]){let h=c+l*.915;n.cyl(h,.754,-1.94,.09,1.409,je,.084,8),n.cyl(h,1.469,-1.94,.139,.088,Ct,.093,8),i(.043,[[h,-1.9],[h,-1.17],[h+l*.38,-.79],[h+l*.38,-.54]],Ct,.064),r(h+l*.38,.057,-.54,.362)}for(let l=0;l<4;l++){let h=o*(2.37+l*1.34);r(h,.027,1.82,.88),i(.043,[[h,1.41],[h,.62],[h+.29*o,.33],[h+.29*o,-.4]],Ve,.078)}for(let l=0;l<10;l++){let h=3.38+2.72*(l+.5)/10,f=.069-1.5*(l+.5)/10;e(o*.91,f,h,.16,.026,.21,(d,u)=>[u.pump>=2?pt:br,Vt(d*(u.pump>=2?4:2),l*.78)+.17])}}for(let[o,c]of[-.52,.53].entries()){n.floor(0,c,19.68,.74,"indigo",18,1,.022),i(.047,[[-9.82,c],[9.82,c]],o?4351082:Ct,.26);for(let l of[-1,1])i(.043,[[-9.6,c+.241*l],[9.6,c+.241*l]],Ve,.042);for(let l=-8;l<=8;l+=2)for(let h of[-1,1])n.box(l,.066,c+.217*h,.121,.046,.231,je),n.cyl(l,.099,c+.217*h,.041,.029,Ln,.034,6,bo,!1);for(let l=0;l<36;l++)e(-9.29+.53*l,.067,c,.44,.022,.084,(h,f)=>{let d=f.pump>=2,u=!d&&l>18?Math.max(.14,.8+.65*ri(2*h)):.94;return[d?o?Zl:pt:o?9466752:br,u*(.25+Vt(h*(d?5:2),(o?-l:l)*.47)*1.3)]})}for(let o=0;o<9;o++){let c=(o-4)*2.06;n.floor(c,7.65,2,2.09,"indigo",1,1,-1.458),e(c,-1.429,7.65,1.8,.015,.11,(l,h)=>[h.reserve==="shore"?Ve:pt,h.pump>=4?Vt(l*4*(h.reserve==="shore"?-1:1),o)+.3:.12])}n.floor(0,10.34,1.61,1.61,"via",1,1,-1.465);for(let o=0;o<5;o++)n.box(.21*o-1.96,-1.29+o*.055,11.34,.09,.36+o*.11,.19,Ve)}function rv({a:n,light:e,trace:t,via:i,wire:s}){n.box(1.2,.021,-.62,3.52,.038,1.67,"walnut"),n.floor(1.2,-.62,3.29,1.43,"ivory",2,1,.042,13022600);for(let a of[-1,1]){n.box(1.2,.052,-.62+a*.776,3.49,.023,.043,je),n.box(1.2+a*1.704,.052,-.62,.045,.023,1.57,je);let o=1.2+a*.816;n.cyl(o,.057,-.62,.646,.021,je,.625,24,bo,!1),n.cyl(o,.071,-.62,.58,.015,en,.56,24,bo,!1),n.hoop(o,.091,-.62,.483,.023,7318692,ve/2);for(let c of[-1,1])n.box(o+c*.095,.092,-.62,.076,.033,.653,Ve),n.box(o+c*.294,.092,-.62,.348,.031,.049,Ve),e(o+c*.094,.117,-.62,.031,.022,.538,(l,h)=>[h.stage>=4?pt:Dn,.41+Vt(2*l,h.stage>=4?0:a)])}for(let a of[-1,1]){let o=n.mesh(new rt(1.07,.14,.17).translate(-a*.535,0,0),new ct({color:Ve}),7.49+a*1.08,1.52,-1.16,!0);n.cyl(7.49+a*1.08,1.52,-1.06,.18,.19,je,.18,10,Vi),Jl(n,c=>c.stage>=5,c=>{o.rotation.z=-a*c*1.45}),e(7.49+a*.27,3.17,-1.18,.42,.144,.065,(c,l)=>l.stage>=5?pt:Dn)}n.box(1.19,.216,1.93,2.09,.433,.87,"walnut"),n.box(1.19,.46,1.93,2.16,.06,.92,je);let r=[.25,1.25,1.77,2.08];for(let a=0;a<4;a++){let o=8>>a;for(let c=0;c<o;c++){let l=r[a]+.113*c;n.floor(l,1.93,.106,.7,"bond",1,1,.494),e(l,.51,1.93,.069,.022,.43,(h,f)=>[a%2===0?pt:Ve,f.stage>=5?a%2?.035:1.46:Vt(h*3,a*1.45)+.08])}}for(let a=0;a<4;a++){let o=3.09+a*.678;for(let l=0;l<8>>a;l++){let h=1.12+l*.437;n.box(o,h,-3.86,.56,.405,.23,je),n.box(o-.24,h,-3.689,.034,.312,.072,en),n.box(o+.24,h,-3.689,.034,.312,.072,en),n.panel(o,h,-3.73,.51,.35,"bond"),e(o,h,-3.71,.36,.184,.022,(f,d)=>[a%2?Ve:pt,d.stage>=5?a%2?.025:1.55:.11+Vt(f*3,a*1.4)])}let c=1.42+((8>>a)-1)*.437;n.box(o,(c+.2)*.5,-4.013,.661,c-.2,.143,"walnut"),n.box(o,c,-3.898,.68,.093,.422,je),n.box(o,.516,-3.886,.137,.856,.13,je),t(.048,[[o,-3.88],[o,.79-a*.186],[o-.49,1.28-a*.186],[1.48+a*.13,1.28-a*.186],[1.48+a*.13,1.51]],Ve,.049),i(o,.035,-2.96,.38)}for(let a of[-1,1]){s([1.2+a*1.04,.87,-2.82],[1.2+a*1.96,2.25,-3.85],.86,.044),t(.052,[[-5.32+a*.21,-1.28],[-5.32+a*.21,.7],[-4.39+a*.21,1.63],[-1.24+a*.21,1.63],[-.6+a*.21,1.03],[-.6+a*.21,-.41],[.17+a*.21,-1.18]],Ve,.062);for(let o=0;o<6;o++){let c=a*(1.21+o*1.24);o||t(-1.361,[[.81*a,7.34],[.81*a,7.71],[1.21*a,8.056],[7.41*a,8.056]],Ct,.072),i(c,-1.361,8.056,o%2?.713:.466)}}for(let a=0;a<48;a++){let o=-7.58+a*.145;for(let c=0;c<2;c++){let l=2.74+c*.57+ri(a*ot*(c?3:1)/47)*.19;e(o,.057,l,.107,.022,.06,(h,f)=>[c?pt:Dn,(f.stage>=4?c:!c)?1.15:.13])}}}function ov({a:n,light:e,trace:t,via:i,chrono:s,wire:r}){let a=n.mesh(new rt(3.6,.18,2.2).translate(1.8,-.09,0),new ct({map:n.tex("indigo")}),12,.02,3.73,!0);Jl(n,h=>h.stage>=6,h=>{a.rotation.z=(1-h)*1.38});let o=new nn(3.53,1.89);for(let[h,f]of o.attributes.uv.array.entries())o.attributes.uv.array[h]=f*(h%2?2:4);let c=n.mesh(o,new ct({map:n.tex("walnut"),shininess:19}),1.8,.014,0);c.rotation.x=-ve/2,a.add(c),n.cyl(12,0,3.73,.117,2.54,je,.117,12,Vi);for(let h of[-1,1]){n.cyl(12,0,3.73+h*1.28,.21,.2,Ve,.21,10,Vi),n.hoop(12,0,3.73+h*1.386,.156,.031,en);let f=n.mesh(new rt(3.54,.027,.16),new ct({color:en}),1.8,.018,h*.78);a.add(f);let d=n.mesh(new rt(3.49,.024,.058),new Dt({color:Ve}),1.8,.028,h*.78);a.add(d),n.effects.push((u,p)=>d.material.color.setHex(p.stage>=7?pt:Ve).multiplyScalar(.44+Vt(u*3,0)))}for(let h of[-1,1]){let f=n.mesh(new rt(3.6,.12,.091),new ct({color:Ve}),1.8,.03,h*1.012,!0);a.add(f);for(let d of[11.94,15.62])n.cyl(d,-.73,3.73+h*1.15,.14,4.3,je),n.cyl(d,1.51,3.73+h*1.15,.22,.17,Ve),e(d,1.71,3.73+h*1.15,.19,.22,.19,(u,p)=>p.stage>=6?pt:Dn);r([11.94,1.49,3.73+h*1.15],[15.62,1.49,3.73+h*1.15],-1.67,.047,je)}n.box(16.95,-1.6,3.655,2.7,3.18,3.41,"moss"),n.floor(16.95,3.655,2.7,3.41,"via",1,1,.012),n.box(16.95,2.6,1.52,2.91,6.54,.85,"indigo"),n.panel(16.95,1.82,1.97,2.44,3.6,"lift"),n.arch(16.95,2.39,2.03,1.21,"brass"),_o(n,16.95,2.39,2.14,1.21,2316116);for(let h of[-1,1]){n.box(16.95+h*1.35,2.94,1.95,.157,5.85,.232,"wood");for(let f of[.38,2.41,3.82,5.68])n.box(16.95+h*1.35,f,1.98,.29,.145,.33,je)}n.box(16.95,5.96,1.51,3.28,.19,1.41,"greenroof",[.22,0,0],[2,1]),s(16.95,4.66,2.14,.91,h=>h.stage>=7?2.5:0);for(let h of[-1,1])n.plant(16.86+h*.98,-.46,5.43,1.7,"ivy",!1),n.plant(17.07+h*.57,.22,5.22,.91,h<0?"pink":"grass",!1);n.lantern(18.09,.03,5.16,1,1.53,!0),n.rail(15.7,18.2,5.32,0,!0,.48),n.cyl(0,-.06,1.48,.73,1.78,je,.6,16),n.cyl(0,1.14,1.48,.35,1.27,"slate");let l=s(0,1.77,1.94,.99,h=>h.relay.length===3?2.5:.72+h.relay.length*.52);n.cog(0,1.76,1.35,1.31,.28);for(let h of[-1,1]){for(let f of[1.34,2.32,2.84])n.cyl(f*h,1.7,1.43,.154,.132,Ct,.163,10,[0,0,ve/2]),n.cyl((f+.069)*h,1.7,1.43,.139,.044,Ln,.122,10,[0,0,ve/2]);n.cyl(2.84*h,1.7,1.43,.204,.379,je,.196,8),n.beam([0,1.7,1.43],[h*2.84,1.7,1.43],.105,je);for(let f of[-3.44,3.72]){n.beam([h*2.84,1.7,1.43],[h*2.84,1.7,f],.092,je),n.beam([h*2.84,1.7,f],[h*4.66,1.7,f],.074,Ve),n.cyl(h*2.84,-.12,f,.22,3.74,"slate");let d=h*4.66;n.cyl(d,.729,f,.12,2.03,je,.122,10),f>0&&n.cyl(d,-1.16,f,.212,2.41,"moss",.18,8);for(let u of[.063,1.56,1.72])n.cyl(d,u,f,.182,.086,Ct,.17,10);n.beam([d,.85,f],[d-h*.77,1.7,f],.064,Ct),n.cyl(h*2.84,1.7,f,.36,.27,je);for(let u of[.34,1.38,1.826])n.cyl(h*2.84,u,f,.281,.078,Ve,.284,10);n.hoop(h*2.84,1.98,f,.214,.032,je,ve/2);for(let u of[-1,1])n.cyl(h*2.84+.167*u,1.988,f,.03,.31,je,.028,6);n.cyl(h*2.84,2.174,f,.213,.153,je,.065,8),e(h*2.84,1.96,f,.213,.262,.215,(u,p)=>[p.relay.length===3?pt:Dn,Vt(u*4,f<0?0:1.9)+.3])}for(let[f,d,u,p]of h===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]]){s(f,u+3.14,d-.27,.88,x=>x.relay.length===3?2.5:x.relay.includes(p)?1.87:.27,x=>x.relay.length===3?l.rotation.z:null);for(let x of[-1,1])n.beam([f+x*.61,u,d-.23],[f+x*.61,u+2.74,d-.23],.057,Ve),e(f+x*.61,u+1.58,d-.14,.067,1.75,.066,(g,m)=>[m.relay.length===3?Zl:m.relay.includes(p)?Ve:pt,.4+Vt(g*4,m.relay.length===3?0:p)*1.36])}r([0,2.31,1.39],[h*4.11,3.28,-6.38],2.48,.044);for(let[f,d,u]of[[5.91,0,5],[-8,2.1,4]]){h===1&&n.floor(0,f,u*2,1.52,"indigo",u*2,1,d+.027),t(d+.05,[[-u,f+h*.49],[u,f+h*.49]],Ve,.085);for(let p=0;p<u*2;p++){let x=p-u+.5;h===1&&i(x,d+.046,f,.68),e(x,d+.064,f+h*.49,.48,.015,.047,(g,m)=>[m.stage>=6?pt:Dn,.13+Vt(g*4,h*(p-u)*.95+(d?1.2:0))])}}hs(n,8*h,.015,3.04,1.763,"chrono",3106655);for(let f of[-.49,.49]){let d=5.91+f;t(.051,[[5*h,d],[6.83*h,d],[(7.66+f*.51)*h,d-.58],[(7.66+f*.51)*h,4.62]],Ve,.056),i(h*5.11,.052,d,.366)}for(let f of[-8.49,-7.51])t(2.144,[[3.88*h,f],[5.93*h,f],[6.46*h,f-.53],[7.69*h,f-.53]],Ct,.063),i(h*7.69,2.146,f-.53,.548)}for(let h of[-1,1])t(.034,[[h*.295,1.94],[h*.295,4.42],[h*.56,4.685],[h*.56,5.42]],Ve,.063);for(let h=0;h<3;h++)i(0,.034,2.56+h*.77,.508)}function av({a:n,light:e,wire:t,trace:i,via:s}){hs(n,0,.021,4,2.057,"rose",3295609),hs(n,0,1.83,-6,1.592,"compass",2443620);for(let r=0;r<8;r++){let a=ot*r/8,o=3.1*zi(a),c=4+3.1*ri(a);i(.023,[[2.02*zi(a),4+2.02*ri(a)],[o,c]],Ve,.056),n.cyl(o,.036,c,.365,.051,je,.332,8),n.cyl(o,.074,c,.291,.054,en,.254,8),e(o,.112,c,.273,.026,.273,(l,h)=>[h.checked?pt:Ve,h.checked?1.5:.12+Vt(l*3,r*.78)])}for(let r of[-1,1]){for(let a=0;a<4;a++){let o=r*(2.45+a*1.28),c=6.73-.49*a;n.box(o,c,-16.41,1.16,3.94,.38,"brass"),n.panel(o,c,-16.193,.99,3.52,"indigo"),Iu(n,o,c,-16.164,1.14,3.93);let l=r<0?4-a:5+a,h=["","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg"][l];for(let[d,[u,p]]of[[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]].entries())h.includes("abcdefg"[d])&&n.box(o+u*.15,c+1.27+p*.263,-16.107,u?.054:.3,u?.233:.05,.05,Ln);for(let d=0;d<4;d++){let u=c-1.28+d*.58;n.box(o,u,-16.142,.764,.474,.081,je),n.box(o,u,-16.087,.684,.415,.044,en),e(o,u,-16.044,.547,.298,.04,(p,x)=>x.checked?[pt,!p||Gu(p)?1.53:.57]:x.stage===8?[Dn,.25+.58*Vt(p*2,d*.67)]:[d===3?Zl:br,d===3?.17:.47+Vt(p*2,l*.59)]);for(let p of[-1,1])n.box(o+p*.272,u,-16,.125,.125,.045,Ve,[0,0,ve/4]);n.box(o,u,-16.011,.029,.338,.034,Ct)}n.cyl(o,3.846,-15.383,.188,.838,"slate",.145,8),n.cyl(o,3.522,-15.383,.278,.184,je,.225,8),n.beam([o,4.192,-15.38],[o,c-1.77,-16.33],.081,je),t([o,c+1.98,-16.4],[.35*r,7.17,-16.33],2.11+.36*a,.047,Ve);let f=-14.517+a*.72;i(3.437+a*.002,[[o,-15.32],[o,f-.44],[o-.44*r,f],[1.1*r,f]],a%2?Ve:Ct,.053),s(o-.44*r,3.448,f,.319)}i(1.842,[[1.24*r,-5.35],[1.9*r,-5],[5.89*r,-5]],Ve,.071);for(let a=0;a<4;a++)s(r*(2.2+a*1.23),1.843,-5,.75);for(let a of[-1,0,1]){let o=4+a*.294,c=r*(7.4+a*.37);i(.04,[[1.92*r,o],[4.27*r,o],[(4.91+a*.04)*r,o-.64],[c-.43*r,o-.64],[c,o-1.07],[c,.98]],Ve,.066)}}for(let r=0;r<8;r++){let a=4.69+r%4*.54,o=-6.27+.52*Math.floor(r/4);n.floor(a,o,.51,.5,r%4===0||r%4===3?"via":"bond",1,1,1.842),e(a,1.86,o,.153,.018,.153,(c,l)=>[l.trim?pt:Ve,l.trim?1.38:.21])}hs(n,0,3.451,-13.45,1.925,"chrono",2703979);for(let r=0;r<11;r++)e(0,1.88+1.6*(r+.5)/11,-8-3*(r+.5)/11,.87,.03,.09,(a,o)=>[o.checked?pt:Ve,.23+Vt(a*3,r*.56)])}function cv({a:n,light:e,wire:t,tank:i,chrono:s,via:r,trace:a}){let o=c=>c?.foes?.find(l=>l.pic===n.pic);for(let c of[-1,1])if(n.pic==="jelly"){for(let l=0;l<4;l++){let h=c*(2.24+l*1.34),f=h*1.3;n.floor(h,-1.49,1.15,1.34,"bond",1,1,.012),n.cyl(f,.18,-5.7,.53,3.31,"indigo",.41,8),n.cyl(f,1.87,-5.7,.52,.32,je,.53,8);for(let d of[-1,1])n.hoop(f,1.86+d*.18,-5.7,.511,.034,Ln,ve/2),n.cyl(f,1.08+d*.19,-5.7,.504,.077,Ct,.5,12);n.cyl(f,2.065,-5.7,.34,.113,en,.39,12),n.cyl(f,2.12,-5.7,.26,.067,Ve,.31,12),t([h,.05,-1.73],[f,2.09,-5.7],1.76+l*.5,.066),e(f,2.09,-5.7,.43,.17,.43,(d,u,p)=>[o(p)?.stun?pt:Dn,.29+Vt(d*4,l)*1.3])}a(.018,[[c*1.41,-1.81],[c*1.41,1.44],[c*2.5,2.53],[c*7,2.53]],Ve,.048)}else if(n.pic==="ray"){for(let l=0;l<3;l++){let h=c*(2.26+l*.94);i(h,-.56,-4.58,.44,2.64+l*.89,(f,d,u)=>o(u)?.stun?9:o(u)?.phase?6.7+1.8*zi(1.42*f+l*.8):4+4*zi(3*f+l*.73));for(let f of[-1,1]){n.cyl(h+f*.245,.77+l*.445,-4.19,.037,1.31+l*.5,Ct,.036,6);for(let d=0;d<5;d++)n.box(h+f*.219,(2.64+l*.89)*(.18+d*.157)-.56,-4.141,.108,.033,.077,Ve)}n.cyl(h,2.11+l*.89,-4.58,.232,.083,Ln,.193,10),t([h,2.12+l*.89,-4.58],[c*1.16,3.5,-6],1.42+l*.51,.052)}for(let l=0;l<5;l++)r(c*(1.47+l*.97),0,-1.67,.68)}else if(n.pic==="bug"){let l=4.88*c;n.cyl(l,1.88,-5.24,.19,6,"indigo"),s(l,3.8,-5,1.26,c>0?1.65:3.3);for(let h=0;h<12;h++){let f=h*ve/6;n.box(l+1.34*zi(f),3.8+1.34*ri(f),-4.94,.184,.087,.103,h%3?Ve:Ln,[0,0,f])}n.cyl(l,3.8,-4.85,.16,.12,je,.139,10,Vi),e(l,3.8,-4.767,.147,.147,.058,()=>[pt,1.42],ve/4),t([l,4.83,-5.22],[1.38*c,1.32,-5.28],2.88,.055);for(let h=0;h<9;h++){let f=c*(1.38+h*.39),d=1.33+h*.32;n.box(f,d,-5.26,.39,.16,.6,je),e(f,d+.11,-4.96,.23,.08,.1,(u,p,x)=>[pt,Vt(u*5,h*.74+(c<0&&!o(x)?.stun?2:0))*1.8])}}else if(n.pic==="dragon"){for(let l=0;l<4;l++){let h=c*(2.26+l*1.28),f=4.97-l*.72,d=-7.03+l*.48;n.box(h,f*.5,d,1.11,f,.52,je),n.panel(h,f*.5,d+.283,.96,f-.23,"indigo"),Iu(n,h,f*.5,d+.295,1.09,f),t([h,f+.48,d],[c*.34,6.4,-9.66],3+l*.46,.047);for(let u of[-1,1]){n.box(h+u*.345,f*.5,d+.324,.034,f*.72,.062,Ve);for(let p of[.14,.86])n.box(h+u*.345,f*p,d+.363,.092,.092,.062,Ln,[0,0,ve/4])}for(let u=0;u<5;u++){let p=f*(.2+u*.15);n.box(h,p,d+.324,.68,.255,.089,Ct),n.box(h,p,d+.376,.632,.214,.061,en);for(let x of[-1,1])n.box(h+x*.31,p,d+.416,.09,.09,.052,Ve,[0,0,ve/4]),n.box(h+x*.133,p,d+.427,.224,.154,.046,je);e(h,p,d+.467,.46,.113,.052,(x,g,m)=>{let v=o(m);return[v?.stun?pt:v?.phase===2?br:v?.phase===1?Ve:Zl,.17+(v?.phase===1&&u===2?.015:Vt(x*3,v?.phase===2?l*1.51+c*1.18:l*.79+u*.4))*1.8]}),n.box(h,p,d+.51,.153,.153,.046,Ve,[0,0,ve/4]),e(h,p,d+.55,.103,.103,.046,(x,g,m)=>[o(m)?.stun?pt:Ln,.48+Vt(x*3,l*.79+u*.4)],ve/4)}}for(let l=0;l<6;l++){let h=l*.41+.6;r(c*6.17*ri(h),-.004,6.17*zi(h),.98)}}}var lv={bay:jp,lane:Kp,hall:tm,model:sm,quay:tv,clock:nv,customs:iv,vault:sv,lab:rv,pass:ov,spire:av,arena:cv};function rm(n){let e=ev(n);lv[n.key](e),e.finish()}var Mr=15182930;var jl=2306881,Hu=10047528;var bM=[-ve/2,0,0];function Wu(n,e,t,i,s,r,a="brick",o=0,c=4){n.box(e,o-.95,t,i,1.88,s,a,[0,0,0],[Math.ceil(i/2.8),1]),n.floor(e,t,i,s,r,Math.ceil(i/c),Math.ceil(s/c),o);for(let l of[-1,1])n.box(e,o-.09,t+s*l/2,i+.07,.17,.17,a,[0,0,0],[i*.42,1])}function hv(n){Yn(n,1);let e=-1.84,t=Math.atan2(1.4,2.75);n.box(e,-1.62,5.375,1.08,1.03,2.75,"walnut"),n.box(e,-.797,5.375,1.08,.238,3.06,"wood",[t,0,0]),n.box(e,-.689,5.375,.762,.059,3.04,"brass",[t,0,0]),n.box(e,-.658,5.375,.599,.045,3.016,jl,[t,0,0]);for(let s=0;s<12;s++){let r=(s+.5)/12;n.box(e,.07-1.4*r,4+2.75*r,.596,.046,.097,s%3?Hu:Mr,[t,0,0])}n.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let s of[-1,1])n.box(s<0?-6.94:s*5.29,-1.24,5.32,s<0?4.46:7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),n.panel(s<0?-6.94:s*5.29,-.78,6.69,s<0?4.45:7.82,1.35,"shelf",[0,0,0],[5,1]),n.box(s<0?-6.94:s*5.29,-.04,5.32,s<0?4.44:7.81,.08,2.61,"wood",[0,0,0],[3,1]),n.rail(s<0?-9:1.42,s<0?-4.63:9,3.97,0,!0,.56),n.box(s*6.81,-.39,6.98,4.03,2.1,.74,"wood"),n.panel(s*6.81,-.39,7.371,3.98,2.07,s<0?"horology":"shelf",[0,0,0],[2,1]),n.lantern(s*4.67,-1.4,7.01,1,1.53,!0),n.column(s*8.91,9,6.75,.29,"wood",-1.41),n.box(s*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),n.lantern(s*3.78,-.33,10.5,.83),n.box(s*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),n.box(s*5.41,1.17,-5.1,9.47,10,1.94,"brick");n.floor(0,9,14,1.43,"rug",5,1,-1.38),n.rail(-8.81,8.72,10.96,-1.4,!0,.6),n.scene.background.setHex(1248794),Wu(n,0,-.19,20.6,8.36,"walnut","wood",0,3.82),n.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),n.floor(0,.48,17.94,1.82,"indigo",9,1,.016);for(let s=-4;s<=4;s++){let r=s*2.23;n.column(r-1.12,-4.03,6.8,.142,"wood"),n.panel(r,2.46,-4.19,2.17,4.86,s===0||s===-2?"window":"shelf",[0,0,0],[1,2]),s%2&&n.lantern(r-1.04,3.7,-3.7,.89,0,s===-1||s===3)}n.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),n.panel(1.2,3.57,-3.89,3,3,"rose"),n.hoop(1.2,3.57,-3.81,1.51,.065,Mr),n.glow(1.2,3.57,-3.38,4259812,3,.59);for(let s of[-7.6,7.5])n.box(s,1.82,-2.69,2.76,3.64,2.71,"brass"),n.panel(s,1.74,-1.3,2.34,3.42,s<0?"portal":"lift"),n.arch(s,2.43,-1.28,1.21,"brass"),_o(n,s,2.43,-1.18,1.21,s<0?9982263:1270646),n.pot(s-Math.sign(s)*1.72,-1.22,.73,"daisy");n.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),n.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),n.box(-5.27,2.11,-2.46,2.22,1.59,.64,jl),n.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),si(n,-5.27,2.11,-2.088,2.18,1.56),si(n,-4.88,.647,-1.215,3.39,.925,6764331);for(let s=-1;s<=1;s++){let r=-4.88+s*1.064;n.box(r,.66,-1.122,.994,.734,.127,"walnut"),n.box(r,.66,-1.04,.283,.076,.082,Mr)}n.glow(-5.24,2.09,-1.95,3604402,2.28,.45),n.lantern(-3.47,1.38,-1.64,.76,0,!0),n.cog(-2.32,1.82,-3.56,1.29,.31),n.cog(-1.26,.43,-3.53,.56,-.69);for(let[s,r,a]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,jl]])n.cyl(1.2,r,-2.82,s,.25,a,s,24);let i=n.mesh(new rt(1.56,.21,1.56),new ct({map:n.tex("chip"),emissive:55807,emissiveMap:n.tex("chip")}),1.2,1.93,-2.65,!0);n.effects.push(s=>{i.rotation.set(.61,s*.64,.39),i.position.y=1.88+.13*Math.sin(2.2*s)}),n.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),n.glow(1.2,1.61,-2.34,2150143,3,.64);for(let s=0;s<2;s++)n.hoop(1.2,1.14+s*.34,-2.82,1.07+s*.19,.023,Mr,ve/2+.19*s);for(let s=0;s<2;s++){let r=s?4.42:-6.42,a=s?6.41:3.36;n.box(r,.57,4.72,a,1.12,1.26,"wood",[0,0,0],[3,1]),n.box(r,1.17,4.72,a+.08,.17,1.4,"walnut"),n.lantern(r-.67,1.24,4.78,.99,0,!0);for(let o=0;o<10;o++)n.box(r+1.23,1.28+o*.081,4.6,.91,.077,.58,[Hu,jl,Mr][o%3],[0,n.r()*.3,0]);n.pot(r+(s?2.24:-1.35),4.56,1.37,"leaves",1.21)}for(let s of[-9.34,9.34]){for(let a=-1;a<3;a++)n.column(s,a*1.8,6.6,.24,"wood");let r=Math.sign(s);n.box(s+r*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let a=0;a<5;a++)n.panel(s+r*.26,1.55,-3.22+a*1.82,1.74,3.1,"shelf",[0,-ve/2*r,0]);n.plant(s,1.49,3.65,3.01,"pine")}}function uv(n){Yn(n,1),n.water(0,-2.44,0,80,80,!1,!0),n.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]);for(let[i,s]of[[-10,-2],[2,10],[-2,2]])n.rail(i,s,i===-2?11.44:9.33,-1.5,!0,.56);for(let i of[-1,1])n.rail(i<0?-7.87:1.65,i<0?-1.65:7.87,6.15,-1.5,!0,.53),n.lantern(i*6,-1.5,9.13,.86,1.57,!0),n.cyl(i*7,.02,3.82,.71,1.31,"brass",.75,18,[ve*.5,0,0]),n.cyl(i*11,1,8,.51,8,"brass"),n.cog(i*11,1.5,8,1.27,.27*i),n.water(i*7,-.91,4.23,1.16,3.21,!0,!0);n.box(0,-.99,8.88,1.88,1.05,.9,"brass"),n.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),Wu(n,0,0,20,6.75,"slate");for(let i of[-1,1]){Wu(n,i*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let s of[-.79,1.52])n.rail(i<0?-14.61:9.86,i<0?-9.86:14.61,s,0,!0),n.column(i*8.96,s,3.45,.15,"brass");n.lantern(i*8.96,2.18,1.49,.92);for(let s=0;s<3;s++)for(let r of[-3.13,2.86])n.box(i*4.51,.02,r+s*.052,8.97,.03,.021,Mr),n.cyl(i*(.6+s*.18),.035,r+s*.052,.092,.04,Hu)}n.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let i=-3;i<=3;i++){let s=i*3.78;n.column(s,-6.4,9,.52,"slate",-2),n.arch(s+1.89,2.53,-6.41,1.84),n.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),n.cyl(s,2.4,-5.67,.21,9,"brass"),n.lantern(s,1.36,-5.29,.9)}for(let i of[-4.87,4.87])n.wheel(i,1.56,-4.97,2.28,s=>Math.sign(i)*(s.pump>=2?.55:.074)),n.lamp(i,1.88,-3.1,i>0?16740659:2752511,12,5.54),n.box(i,.66,-2.7,2.22,1.29,1.21,"brass"),n.panel(i,1.15,-2,1.52,1.24,i>0?"cell":"scope",[-.28,0,0]),n.rail(i-2.91,i+2.91,3.37,0,!0),n.lantern(i,.01,3.14,.93,1.64,!0),n.barrel(i*1.29,3.21);for(let i of[-1.74,1.74])n.column(i,-4.19,6.15,.31,"brass",-1.36),n.cyl(i,1.51,-3.61,.153,6,"brass"),n.cog(i,3.31,-3.51,.78,i*.22);let e=n.mesh(new rt(2.96,4.49,.44),new sn({map:n.tex("lift")}),0,1.26,-4.48,!0),t=n.gem(0,1.94,-3.3,.37,16663723);n.lamp(0,2.4,-2.61,16333471,9,4.31),n.effects.push((i,s,r,a)=>{let o=s.pump>=3?5.04:1.26;e.position.y=i?gt.damp(e.position.y,o,5.8,a):o;let c=s.pump>=2?6291455:16729755;t.core.material.color.setHex(c).multiplyScalar(3),t.halo.material.color.setHex(c)});for(let i of[-1,1])for(let s=0;s<3;s++)n.cyl(i*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,ve/2])}function fv(n){n.water(0,-4.7,-16,100,80,!1,!0),Yn(n);for(let e=-7;e<=7;e++){let t=e*3.42,i=-25-n.r()*4,s=4+n.r()*6;Mi(n,t,-3,i,1.41,s,3360375,e%3?"greenroof":"redroof"),n.glow(t,s-3,i+1.6,16758856,2.22,.82)}for(let e of[-1,1]){n.rail(e<0?-9.65:3.17,e<0?-3.17:9.65,.11),n.rail(e<0?-9.65:.26,e<0?-.26:9.65,7.89),n.rail(e<0?-8:3.1,e<0?-3.1:8,-4.07,1.8),n.rail(e<0?-7.18:2,e<0?-2:7.18,-15.49,3.4),Xt(n,e*9.62,.5,7.95),Xt(n,e*7.86,-8,-4,1.8);for(let[t,i,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])n.lantern(e*t,s,i,.96,1.59,t<3.5);for(let[t,i,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])n.column(e*t,i,2.29,.5,"slate",s),n.gem(e*t,s+3.33,i,.65);n.box(e*7.4,1.76,.06,2.83,4.65,1.3,"brick"),n.panel(e*7.4,1.57,.73,2.1,3.14,"lift"),n.arch(e*7.4,2.33,.78,1.07,"brass"),_o(n,e*7.4,2.33,.871,1.07,3159909),n.lantern(e*7.36,.12,7.78,1,1.94),n.tree(e*8.92,8.46,4.54,"autumn",-1),n.column(e*8.49,-7.62,9,.51,"brass",-1.51),n.panel(e*8.49,5.27,-6.99,1.03,2.91,"banner"),n.column(e*7.45,-14,13,.61,"slate",-1.84),n.cog(e*7.42,4.13,-13.39,1.42,e*.26),n.water(e*6.27,-.19,-16,1.21,7.76,!0,!0),n.lamp(e*4.16,5.23,-15.53,3334143,11,6)}n.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),n.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]),n.floor(0,-6,3.48,3.48,"mosaic",2,2,1.822),n.hoop(0,3.43,-13.45,2.04,.037,Mr,ve/2),n.lamp(0,5.36,-14.68,3267071,21,7.8),Vl(n,0,6.78,-16.04,2.38)}var om={bay:Zp,lane:$p,hall:em,model:im,quay:Lp,lab:hv,pass:Dp,vault:uv,spire:fv,arena:zp,clock:Lu,customs:Lu};function Xu(n,e){let t=e?1600:1152,i=t*9/16;n.setSize(t,i,!1);let s=new $s,r=new cr(-1,1,1,-1,.1,10);r.position.z=1;let a=n.extensions.has("EXT_color_buffer_float")?Ui:Hn,o=new An(t,i,{type:a,depthTexture:new tr(t,i),samples:e?4:0}),c={pic:{value:o.texture},depthMap:{value:o.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new pe(t,i)},nearFar:{value:new pe(.3,120)},phase:{value:0}},l={bay:[.78,.94,.79],lane:[.59,.57,.92],hall:[.89,.614,.36],model:[.29,.674,.76],quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(c,{sunDepth:{value:null},worldFromEye:{value:new Ke},lightFromWorld:{value:new Ke},haze:{value:new k},viewAngle:{value:new pe}});let h=new $t({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
    void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`
    varying vec2 vUv;uniform vec2 res,nearFar;
    uniform sampler2D pic,depthMap;uniform float focus,aperture,phase;
    #include <packing>
    uniform sampler2D sunDepth;
    uniform mat4 lightFromWorld,worldFromEye;
    uniform vec2 viewAngle;
    uniform vec3 haze;
    // Integrate in-scattered light along the visible part of the ray. Coordinates are in
    // scene units, not screen pixels. Walls, moving branches and rooflines block the shaft.
    float scattering(vec2 uv,float depthAtPixel){
      vec3 dir=vec3((uv*2.-1.)*viewAngle,-1.);
      vec3 wp=(worldFromEye*vec4(dir*depthAtPixel,1.)).xyz;
      vec3 stepV=mat3(worldFromEye)*dir*(min(8.5,depthAtPixel)*.125);
      vec3 sc=(lightFromWorld*vec4(wp,1.)).xyz;
      vec3 delta=mat3(lightFromWorld)*stepV;
      float energy=0.;
      for(int j=0;j<8;j++){
        float u=float(j)+.48;
        vec3 sun=sc-delta*u;
        vec3 w=wp-stepV*u;
        vec2 q=w.xz-vec2(.7645,-.413)*w.y;
        float stripe=q.x+.51*q.y+.12*sin(q.y*.84+phase*.48);
        float broad=smoothstep(.09,1.,sin(.88*stripe+.31*sin(.71*q.y)));
        float narrow=pow(max(0.,cos(stripe*2.33+.26)),8.);
        float openSky=step(sun.z-.0008,unpackRGBAToDepth(texture2D(sunDepth,sun.xy)));
        float span=1.-smoothstep(.435,.499,max(abs(sun.x-.5),abs(sun.y-.5)));
        energy+=openSky*span*(.043+.67*broad+.52*narrow)*(.72+.067*float(j));
      }
      return energy*.125;
    }
    float depth(vec2 uv){
      float d=texture2D(depthMap,uv).x;
      return nearFar.x*nearFar.y/(nearFar.y-d*(nearFar.y-nearFar.x));
    }
    float coc(float d){
      float diff=abs(d-focus);
      float gap=mix(1.65,2.25,step(focus,d));
      return clamp((diff-gap)*1.34*focus/max(d,10.),0.,9.)*aperture;
    }
    void main(){
      vec2 uv=vUv;
      vec2 px=1./res;
      float d=depth(uv),radius=coc(d)*res.y/900.;
      vec3 rgb=texture2D(pic,uv).rgb;
      vec3 sum=rgb;float count=1.;
      vec2 disc=vec2(1.,0.);float ao=0.;
      vec3 bloom=vec3(0.);
      int N=${e?"20":"10"};
      for(int i=0;i<${e?"20":"10"};i++){
        disc=mat2(-.7374,.6755,-.6755,-.7374)*disc;
        float fraction=(float(i)+.5)/float(N);
        vec2 dp=disc*px;
        if(radius>.28){
          vec2 q=uv+dp*sqrt(fraction)*radius;
          float sd=depth(q);
          float weight=1.-smoothstep(.6,2.5,d-sd);
          sum+=texture2D(pic,q).rgb*weight;
          count+=weight;
        }
        if(i<7){
          float dz=d-depth(uv+dp*vec2(6.,8.));
          ao+=smoothstep(.068,.15,dz)*(1.-smoothstep(.18,.85,dz));
        }
        vec3 sampleC=texture2D(pic,uv+dp*(1.+fraction*fraction*23.)).rgb;
        bloom+=max(vec3(0.),sampleC-.94)*(.98-.58*fraction);
      }
      rgb=sum/count*(1.-.052*ao)+bloom*.51/float(N);
      ${e?`if(d<47.&&haze.x>0.){
        float sun=scattering(uv,d);
        float nearFade=mix(.45,1.,smoothstep(focus-.6,focus+4.,d));
        nearFade*=.28+.72*smoothstep(.45,2.16,abs(d-focus));
        rgb+=haze*sun*nearFade*.096;
      }`:""}
      float vignette=smoothstep(.3,.77,length(uv-.5));
      rgb*=1.-.41*vignette;
      rgb=max(rgb-.006,vec3(.0));
      vec3 soft=rgb/(.89+rgb*.64);
      rgb=mix(soft,1.-exp(-rgb*1.33),.52);
      float luma=dot(rgb,vec3(.2126,.7152,.0722));
      rgb=mix(vec3(luma),rgb,1.135);
      float dark=1.-smoothstep(.035,.34,luma);
      rgb=rgb*mix(vec3(.94,1.01,1.095),vec3(1.025,1.008,.97),smoothstep(.0,.6,luma))
          +vec3(.002,.004,.01)*dark;
      rgb=pow(max(vec3(.0),rgb),vec3(1.03,1.02,1.0));
      gl_FragColor=vec4(rgb,1.);
      #include <colorspace_fragment>
    }`}),f=new yt(new nn(2,2),h);return s.add(f),{render(d,u,p,x,g,m,v,_){c.focus.value=p,c.aperture.value=x*(m==="arena"?.67:m==="quay"?.7:.82),n.setRenderTarget(o),n.render(d,u),c.sunDepth.value=g.shadow.map.texture,c.lightFromWorld.value.copy(g.shadow.matrix),c.worldFromEye.value.copy(u.matrixWorld),c.viewAngle.value.set(1/u.projectionMatrix.elements[0],1/u.projectionMatrix.elements[5]),c.phase.value=v,c.haze.value.fromArray(_||l[m]),n.setRenderTarget(null),n.render(s,r)},present(){n.setRenderTarget(null),n.render(s,r)},dispose(){h.dispose(),f.geometry.dispose(),o.dispose()}}}var am=gt.smoothstep;function qu(n,e,t=.54){return n+t*e*am(n,0,.15)}function Gi(n,e){let t=document.createElement("canvas");t.width=n.width,t.height=n.height;let i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,t.width,t.height).data,r=Au(t,!0);return r.wrapS=r.wrapT=Ci,{map:r,data:s,slope:e}}function Ca(n){n.vertexShader=`attribute float cheekDepth;
`+n.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    if(cheekDepth!=0.){
      mat4 joint=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
      vec4 axis=bindMatrix*vec4(0.,.54,1.,0.);
      vec3 relief=(modelViewMatrix*(bindMatrixInverse*(joint*axis))).xyz*cheekDepth;
      vec3 mid=mvPosition.xyz-relief;
      mvPosition.xy=mix(mvPosition.xy,mid.xy*(mvPosition.z/mid.z),.87);
      gl_Position=projectionMatrix*mvPosition;
    }`)}function Ei(n,e,t,i,s,r=null,{size:a=112,height:o=96,base:c=104}={}){let l=[],h=[],f=[],d=[],u=[],p=[],x=[],g=new Int32Array((a+1)*(a+1)).fill(-1),m=(M,I)=>M>=0&&M<a&&I>=0&&I<a&&t.data[((n*a+I)*t.map.image.width+e*a+M)*4+3]>120,v=new Float32Array(a*a);for(let M=1;M<a-1;M++)for(let I=1;I<a-1;I++){let C=M*a+I;m(I,M)&&(v[C]=Math.min(8,v[C-1]+1,v[C-a]+1,v[C-a-1]+1.41,v[C-a+1]+1.41))}for(let M=a-2;M>0;M--)for(let I=a-2;I>0;I--){let C=M*a+I;v[C]=Math.min(v[C],v[C+1]+1,v[C+a]+1,v[C+a+1]+1.41,v[C+a-1]+1.41)}function _(M,I){let C=M+I*(a+1);if(g[C]>=0)return g[C];let w=(M-a/2)/o,S=(c-I)/o,O=.023,R=I*a+M,T=Math.min(v[R],v[R-a],v[R-1],v[R-a-1]),E=.001+(.004+i(w,S))*Math.min(1,T/6),L=(i(w-O,S)-i(w+O,S))/(2*O),P=(i(w,S-O)-i(w,S+O))/(2*O),B=Math.hypot(L,P,1),[U,z]=s(w,S),V=l.length/3;g[C]=V;for(let J of[1,-1])r?r(l,w,S,E,J,M,I):l.push(w,qu(S,J*E,t.slope),J*E-S*.086),h.push(L/B,(P+.12)/B,J/B),f.push((e*a+M)/t.map.image.width,1-(n*a+I)/t.map.image.height),u.push(...U),p.push(...z);if(a===112){let J=(l[3*V+2]-l[3*V+5])*.5*am(S,.49,.677);x.push(J,-J)}return V}function y(M,I){d.push(M,I+1,I,M,M+1,I+1)}for(let M=0;M<a;M++)for(let I=0;I<a;I++)if(m(I,M)){let C=_(I,M),w=_(I+1,M),S=_(I+1,M+1),O=_(I,M+1);d.push(C,O,S,C,S,w,C+1,w+1,S+1,C+1,S+1,O+1),m(I-1,M)||y(C,O),m(I,M+1)||y(O,S),m(I+1,M)||y(S,w),m(I,M-1)||y(w,C)}let b=new ut;for(let[M,I,C]of[["position",l,3],["normal",h,3],["uv",f,2],["skinWeight",p,4]])b.setAttribute(M,new Ze(I,C));return a===112&&b.setAttribute("cheekDepth",new Ze(x,1)),b.setAttribute("skinIndex",new Js(u,4)),b.setIndex(d),b.computeBoundingBox(),b.computeBoundingSphere(),b.boundingSphere.radius+=.23,b}var hm=["captain","qi","kid","merchant","owl","navigator"],Yu=[-1,1,1,1,-1,-1],cm=112,Hi=Math.PI/4,Zu=gt.clamp,un=gt.smoothstep,Ra=n=>Math.atan2(Math.sin(n),Math.cos(n)),dv=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function lm(n,e,t){let i=n===4,s=e===2||e===3,r=n===0||n===3,a=(c,l)=>{let h=(x,g,m,v,_)=>_*Math.sqrt(Math.max(0,1-((c-x)/m)**2-((l-g)/v)**2));if(i)return .01+Math.max(h(.031,.51,.26,.34,.109),h(e===1?.144:e===2?.207:0,.553,.2,.196,.106));let f=h(s?.015:0,n===0?.774:.805,n===0?.25:.213,.227,.148),d=h(0,.504,s?.176:.233,.294,.132),u=h(0,.314,s?.19:r||n===2?.285:.19,.233,r?.112:.09),p=h(Math.sign(c)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(f,d,u,p)*un(l,0,.095)};function o(c,l){if(i){let g=e===2?.133:e===1?.074:0,m=Math.max(un(-c+g,.132,.257),un(c-g,.162,.245))*un(l,.239,.475),v=(1-m)*(1-un(l,.17,.41)),_=(1-m-v)*un(l,.44,.55);return[[0,c<0?3:4,5,2],[1-m-v-_,m,v,_]]}let h=Math.abs(c),f=un(l,.22,.54),d=un(l,.572,.677),u=f*(1-d)*un(h,s?.035:.112,s?.107:.205)*(1-un(l,.557,.636)),p=n===0||n===2?un(h,.126,.253)*un(l,.428,.676)*(1-un(l,.76,.87)):0,x=(1-f)*un(h,.113,.22)*un(l,.036,.178)*(r||n===2?1:.28);return p>.001?[[0,1,2,6],[1-f,f*(1-d)*(1-p),f*d*(1-p),f*p]]:[[0,1,2,u>x?c<0?3:4:5],[1-f-x,f*(1-d)-u,f*d,u+x]]}return Ei(n,e,t,a,o)}function pv(n,e,t){let i=U=>{let z=e.get(t,U);return n.track.includes(z)||n.track.push(z),z},s={value:new nt},r={value:new k},a={value:new pe(e.map.image.width,e.map.image.height)},o={value:0},c=new sn({map:e.map,side:zn});c.onBeforeCompile=U=>{Ca(U),Object.assign(U.uniforms,{gleam:o,atlasPixels:a,poseInfo:s,lid:r}),U.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
`+U.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if(poseInfo.z>.0){
          vec2 px=floor(vec2(vMapUv.x,1.-vMapUv.y)*atlasPixels)-poseInfo.xy;
          float dx=min(abs(px.x-lid.x),abs(px.x-lid.y)),dy=px.y-lid.z;
          if(dx<2.88&&abs(dy)<2.85){
            float edge=step(abs(dy-.7+.18*dx),.61);
            vec3 closed=mix(vec3(.98,.62,.43),vec3(.079,.035,.036),edge);
            diffuseColor.rgb=mix(diffuseColor.rgb,closed,poseInfo.z);
          }
        }`).replace("#include <opaque_fragment>",`
        float wrapLight=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);
        outgoingLight=outgoingLight*.64+diffuseColor.rgb*(.68+poseInfo.w*.13)
          +vec3(.17,.116,.055)*wrapLight*smoothstep(.05,.8,normal.y+.26*normal.x);
        vec3 ink=diffuseColor.rgb;
        float gem=smoothstep(.10,.52,ink.b-ink.r)*smoothstep(.12,.46,ink.g);
        float brass=smoothstep(.23,.74,ink.r)*smoothstep(.04,.19,ink.g-ink.b);
        vec2 detail=vec2(vMapUv.x,1.-vMapUv.y)*atlasPixels-poseInfo.xy;
        float sheen=smoothstep(.925,.9999,cos(.051*detail.x+.033*detail.y+gleam));
        outgoingLight+=sheen*(brass*vec3(.43,.28,.08)+gem*vec3(.12,.33,.56));
        #include <opaque_fragment>`)};let l=new Ii(i(0),c);l.castShadow=l.receiveShadow=!0,l.name=hm[t]+"-volume",l.renderOrder=2;let h=new xn,f=new xn,d=new xn,u=new xn,p=new xn,x=new xn,g=new xn;h.add(f,x),f.add(d,u,p),d.add(g),f.position.y=.36,d.position.y=.255,u.position.set(-.13,.212,0),p.position.set(.13,.212,0),x.position.y=.42,g.position.y=.12;let m=new ss([h,f,d,u,p,x,g]);l.add(h),l.bind(m),n.track.push(m),n.scene.add(l);let v=n.contact(0,0,0,1,1,.83),_=t===4?[]:[-1,1].map(()=>n.contact(0,0,0,1,1,.98)),y=Yu[t]*Hi,b=Yu[t],M=!1,I=0,C=0,w=0,S=!1,O=0,R=0,T=0,E=0;function L(U,z){let V=Ra(U-y);y+=Zu(V,-z*7.45,z*7.45);let J=Ra(y-b*Hi);O=Math.max(0,O-z),Math.abs(J)>.49&&O===0&&(b+=Math.sign(J),b>4&&(b-=8),b<-4&&(b+=8),E=1,O=.081),E=Math.max(0,E-z*6.2)}let P=U=>{l.visible=v.visible=U;for(let z of _)z.visible=U};function B(U,z,V,J,K,ue){P(!0);let Ee=zt(U.x),Re=Wt(U.y),Q=In(n.key,Ee,Re),se=zt(z.x)-Ee,G=Wt(z.y)-Re,ne=Math.hypot(se,G),ce=U.height/90,_e=t===4,le=z.speaker===U.id,j=z.partner===U.id||ne<(M?4.7:3.67)&&wn(n.key,Ee,Re,zt(z.x),Wt(z.y)),X=J*(1+t*.072)+t*1.73;o.value=X*1.46;let H=(X+t*2.5)%13.4,Y=ue&&!M&&!j&&H>6&&H<10;w=Math.max(0,w-K),j?(I=0,!M&&w<=0&&(C=.98,w=6.4),M=!0):(I+=K)>.84&&(M=!1),le&&!S&&(C=.84),S=le,C=Math.max(0,C-K);let he=Y?[0,-2,0,0,-1,-1][t]*Hi:Yu[t]*Hi;M&&(he=j&&ne>.12?Ra(Math.atan2(se,G)-V):y),t===5&&(he=se>.26?Hi:se<-.26?-Hi:y>=0?Hi:-Hi),ue?L(he,K):(y=he,b=Math.round(he/Hi),E=0);let te=Ra(y-b*Hi),oe=Math.abs(b),ge=ue&&Y?un(H,6.64,7.16)*(1-un(H,8.1,8.56)):0,be=ue?Math.max(Math.sin(Math.PI*C),ge):0,F=ue?Math.sin(X*2.52):0,A=ue?Math.sin(X*2.17+Math.sin(X*.87)):0;T+=(Number(le)-T)*(1-Math.exp(-10*K)),R=_e&&oe===0&&ue&&X%4.6<.146?5:oe,!_e&&oe===0&&be>.15&&!E&&((t===0||t===2)&&(R=be>.59?6:5),t===1&&(R=be>.58?7:5),t===3&&(R=be>.8?7:be>.47?6:5)),ge>.48&&oe===0&&(t===0||t===2)?R=7:ge&&t!==3&&(R=oe),t===5&&(R=0),l.geometry=i(R);let q=_e?b<0&&oe!==4?-1:1:b>0&&oe!==4?-1:1;l.scale.set(q*ce,ce,ce);let ee=_e?.43+.056*F+.034*Math.sin(X*10.6):0;l.position.set(Ee,Q+.004+ee,Re),l.rotation.y=V+Zu(te,-.47,.47)*.36;let fe=dv[t]?.[R],ie=ue&&fe?Math.max(0,Math.min(1,(.092-Math.abs((X+2.93)%4.11-2.01))/.028)):0;s.value.set(R*cm,t*cm,ie,T),fe&&r.value.set(...fe);let Le=ue?.032*Math.sin(X*3.12)+.143*be+T*.078*Math.sin(X*7.84):0;if(f.position.y=.36+.008*F-.009*E+.006*T,f.rotation.set(.033*be,q*te*.074,.014*A),d.rotation.set(Le,q*Zu(Ra(he-y)*.24+te*.24,-.23,.23),.024*A-.043*be),g.rotation.set(.039*A,.053*F,.061*A),x.rotation.set(.053*A,A*.075,.037*F),_e){let me=ue?Math.sin(X*10.6):.15;u.rotation.set(0,me*.48,-me*.38),p.rotation.set(0,-me*.47,me*.38),d.rotation.z+=A*.108}else{let me=R===7&&t===2?.17*Math.sin(X*12):0,Te=t===0?.16:t===1?.26:t===2?.31:.154;u.rotation.set(.061*F-Te*be,0,-.052*A-.131*be+me),p.rotation.set(-.051*F+Te*be,0,.046*A+.11*be)}v.position.set(Ee,Q+.018,Re+.026),v.scale.set(ce*(_e?.96:1.29),ce*(_e?.45:.59),1),v.material.opacity=_e?.47:.92;for(let me=0;me<_.length;me++){let Te=(me?1:-1)*(oe===2?.033:t===3?.117:.09)*ce;_[me].position.set(Ee+Te,Q+.026,Re+.032),_[me].scale.set(.36*ce,.205*ce,1)}}return{display:P,update:B,stats:()=>({pose:R,position:l.position.toArray(),facing:b,attention:T,blink:s.value.z,faces:l.geometry.index.count/3,depth:l.geometry.boundingBox.max.z-l.geometry.boundingBox.min.z,visible:l.visible})}}function um(n){let e=Gi(n.pilotField),t;e.get=()=>t??=lm(0,0,e);let i=Gi(n.residents),s=new Map;i.get=(o,c)=>{let l=o*8+c;return s.has(l)||s.set(l,lm(o,c,i)),s.get(l)};let r=[];for(let o of[1,0,2,3,4,5,6,7])for(let c of[0,2,3,1,4])c===4&&o>5||c===1&&o===6||r.push([c,o]);let a=()=>{if(!r.length)return;let o=r.shift();s.has(o[0]*8+o[1])||i.get(...o),window.requestIdleCallback?requestIdleCallback(a,{timeout:340}):setTimeout(a,60)};return setTimeout(a,80),o=>{let c=new Map;return{hide(){for(let l of c.values())l.display(!1)},draw(l,h,f,d,u,p){let x=hm.indexOf(l.actor);return x===-1?!1:(c.has(l.id)||c.set(l.id,pv(o,x===5?e:i,x)),c.get(l.id).update(l,h,f,d,u,p),!0)},stats:()=>Object.fromEntries([...c].map(([l,h])=>[l,h.stats()]))}}}var mv=n=>Math.max(0,Math.min(1,n));function de(n,e,t){let i=mv((n-e)/(t-e));return i*i*(3-2*i)}function fm(n,e=1,t=!1){let i=n==="assist",s=n==="surge",r=i||n==="strike"||s,a=n==="duet",o=n==="spread",c=["guard","heal","rescue"].includes(n),l=a||n==="sync",h=i?.347:a?.666:o?.584:s?.695:l?.59:r?.48:c?.355:.515,f=Array.from({length:e},(u,p)=>h+p*(a?.213:l?.205:.165)),d=f.at(-1)+(i?.282:s||l?.485:c?.36:.41);return{kind:n,counter:r,heavy:s,support:c,sync:l,duet:a,spread:o,protectedHit:t,contact:h,hits:f,end:d}}function dm(n,e,t=!0){let{kind:i,counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:f,contact:d,end:u}=n||{},p=n?Math.min(e,u):0,x=f?.at(-1)||0;if(t&&!a&&n){let R=r||o?.057:.041,T=p-f.findLast(E=>E<=p);T<.155&&(p-=Math.min(T,R)*.88*(1-de(T,R,.155)))}let g=f?.map(R=>p-R)||[],m=Math.max(0,...g.map(R=>R<0?0:1-de(R,0,.175))),v=Math.max(0,...g.map(R=>de(R,-.005,.055)*(1-de(R,.078,.329)))),_=d-(a?.11:r?.315:.248),y=n?de(p,0,_-.025)*(1-de(p,_-.028,_+.09)):0,b=n?de(p,_-.062,_+.028)*(1-de(p,x+.025,u-.038)):0,M=n?de(p,_-.052,_+.122)*(1-de(p,x+.046,u)):0,I=n?de(p,0,_+.013)*(1-de(p,x-.08,u-.085)):0,C=i==="guard"?de(p,0,.205):h?1-de(p,x+.11,u):o?de(p,x-.03,u-.02):0,w=g.map(R=>R+(r?.315:.248)),S=Math.max(0,...w.map(R=>de(R,-.055,.032)*(1-de(R,.04,.14)))),O=Math.max(0,...w.map(R=>de(R,.016,.094)*(1-de(R,.112,.214))));return{kind:i||"idle",counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:f,contact:d,end:u,age:g,u:p,last:x,rise:_,ready:y,act:b,drive:M,charge:I,cover:C,peak:m,kick:v,impulse:S,follow:O,motion:t}}function pm(n,e,t){let i={x:0,y:1.165,distance:t.distance,yaw:t.yaw,angle:t.angle,focus:.42,roll:0};if(!n.motion)return i;let s=1-de(n.intro??1,.04,.94);if(i.yaw+=.029*Math.sin(e*.465)-s*.085,i.distance+=.132*Math.cos(e*.639)+1.68*s,i.angle+=.43*Math.sin(e*.52)+s*2.8,n.kind==="idle")return i;let r=n.tech==="gate",a=n.support&&!r,o=n.counter?-1:1,c=n.heavy||n.sync,l=n.units?.length??1,h=C=>Math.max(0,n.units?.findIndex(w=>w.id===C)??0),f=n.targets.length>1,d=n.foes.find(C=>C.id===(n.counter?n.source:n.targets[0])),u=d?.slot>0,p=n.counter?u?-.42:-.82:n.duet?.73:.58+.28*h(n.actor),x=n.counter||a?n.targets?.length>1?.82:.57+.37*h(n.targets?.[0]):f?-.62:u?-.38:-.91,g=1-de(n.u,n.last+.083,n.end),m=de(n.u,0,n.rise+.028)*g,v=de(n.u,n.rise-(n.support?.098:.033),n.contact-.012),_=de(n.u,n.contact-.109,n.contact+.012)*(1-de(n.u,n.last+.03,n.end-.055)),y=n.duet?Math.sin(Math.PI*de(n.u,.082,n.last+.178))*g:0,b=a?0:n.age.reduce((C,w)=>w<0?C:C+Math.sin(w*83)*Math.exp(-w*18),0)*g,M={edges:2.27,reserve:-1.35,dedup:2.88,bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[n.tech]??.68,I=p+(x-p)*v;return i.x+=.115*y+m*(I>0?I*.65:I*.93)+b*o*(c?.146:.083),i.y+=m*(n.pic==="jelly"?.056:.066)+b*.067,i.distance-=m*(f?.62:1.04)+_*(n.duet?.69:.39)+.14*+(l===1)*m,i.distance+=.77*y+m*(n.pic==="bug"?.71:n.pic==="ray"?.33:0),i.angle+=y*2.54+Number(n.spread)*m*2.35,n.pic==="jelly"&&n.counter&&(i.y+=m*.05,i.distance+=m*.91),i.yaw+=.051*y+o*m*(.087-.132*v)+b*.003,i.angle+=m*(M*(1-.61*v)+.56*v),i.focus+=m*(n.counter||a?(1-h(n.targets?.[0]))*.59:f?-.18:d?.slot===2?-1.52:u?.83:-.17),i.roll=o*(.012*b+(a?0:.012*m*(1-1.61*v))),i}var gv={k:2234147,d:4531762,n:1647426,b:2380434,c:4887518,t:8895981,a:6762531,r:11424807,g:15047243,w:16774632,h:16777214,p:16768185,s:15973526,v:13732462,m:9191738,l:11886673},Ju=[{x:72,y:44,parts:[[82,48,["...dkkkkd","dkkkkkwwd",".wnnhbww.",".wnnbbww.",".wnnbcww.",".wwbccw..","..wtct..."],["...vsssss","vssssssss",".sspppps.",".pppppps.",".dpppdkd.",".pkkkdv..","..spps..."]],[74,52,["kkd","nnw","nbw",".ct",".tw"],["dvs","ssp","spd",".kk",".sp"]],[79,59,["ppppppp","psvsvlp","plmmvsp","ppssppp",".pppp.."]]]},{x:76,y:226,parts:[[87,233,[".dkkkkkd",".kkkdww.",".wdahww.",".wdarww.",".wargww.","..sgs..."],[".vsssssv",".ssssss.",".spppps.",".dppdkd.",".pkkds..","..sss..."]],[79,234,["kkd","daw","arw",".gs"],["dvs","spp","sdk",".ks"]],[84,242,["....vl","sllml.","..ss.."]]]},{x:73,y:398,parts:[[87,404,["..dkkkkd.","dkkknnwkd",".wnnhbw..",".wnnbbw..",".wbcccw..","..tct....","..st....."],["..vsssss.","vsssssssv",".spppps..",".dppdkd..",".pkkds...","..sss....","..pp....."]],[79,406,["kkd","nnw","nbw",".ct",".tw"],["vss","ssp","dkd",".ks",".sp"]],[83,413,["....sv.","svlmv..",".sspp.."]]]}];function mm(){let e=24*Ju.length,t=new Uint8Array(64*e*4);for(let[s,r]of Ju.entries())for(let[a,o,c,l=c]of r.parts)for(let[h,f]of[c,l].entries())for(let[d,u]of f.entries())for(let p=0;p<u.length;p++){if(u[p]===".")continue;let x=gv[u[p]],g=h*32+a-r.x+p,m=s*24+o-r.y+d;t.set([x>>16,x>>8&255,x&255,255],4*(m*64+g))}let i=new Qs(t,64,e);return i.colorSpace=on,i.minFilter=i.magFilter=Sn,i.needsUpdate=!0,i}function gm(n,e,t){let i=Ju[e];i?n.set(i.x,i.y,t,e*24):n.set(0,0,0,0)}var $l=(...n)=>new k(...n),fn=Math.sin,xm=Math.cos,Mo={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357},xv=["jelly","bug","dragon","ray"],_v={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},vv=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],yv={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},Ds=(n,e,t,i,s)=>s*Math.exp(-1.5*((n/t)**2+(e/i)**2));function $u(n,e,t,i,s){let r={value:new nt},a={value:new pe},o={value:0},c={value:e.faces?0:s===7?.78:.39},l={value:new Fe},h={value:0},f={value:0},d={value:0},u=new sn({map:e.map});u.onBeforeCompile=C=>{Object.assign(C.uniforms,{glow:l,flash:h,fade:f,tint:d,portrait:a,enamel:c,phase:o,expression:r,expressionKeys:{value:e.faces||e.map}}),C.fragmentShader=`uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow; uniform vec4 expression; uniform vec2 portrait; uniform float enamel,phase;
`+C.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        vec2 pixel=vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0));
        float cheek=0.;
        if(enamel>0.){
          // Give the smaller, highly saturated escorts the same blue-black
          // shadow, copper mounts and jewel highlights as the large machines.
          vec3 paint=diffuseColor.rgb;
          float value=dot(paint,vec3(.24,.63,.13));
          float brass=smoothstep(.12,.48,paint.r-paint.b)*smoothstep(.05,.29,paint.g);
          vec3 patina=mix(paint,vec3(.84,.95,1.11)*value,.31*enamel);
          patina=mix(patina,vec3(1.18,.704,.272)*value,brass*.56);
          diffuseColor.rgb=mix(vec3(.007,.011,.026),patina*(1.-.09*enamel),.87+.13*smoothstep(.01,.12,value));
        }else{
          // Only soften subpixel transitions inside the moving facial oval.
          // Keep the nearest-neighbour hair, scarf and costume silhouette.
          cheek=1.-smoothstep(.74,1.16,length((pixel-portrait)/vec2(15.,13.)));
          if(cheek>0.){
            vec2 p=vMapUv*vec2(textureSize(map,0))-.5;
            ivec2 q=ivec2(floor(p));
            vec2 u=smoothstep(.11,.89,fract(p));
            vec3 top=mix(texelFetch(map,q,0).rgb,texelFetch(map,q+ivec2(1,0),0).rgb,u.x);
            vec3 low=mix(texelFetch(map,q+ivec2(0,1),0).rgb,texelFetch(map,q+ivec2(1,1),0).rgb,u.x);
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(top,low,u.y),cheek*.68);
          }
        }
        if(expression.x>.5){
          vec2 q=pixel-expression.xy;
          if(q.x>0.&&q.x<32.&&q.y>0.&&q.y<24.){
            q.y+=expression.w;
            vec2 uv=q/vec2(textureSize(expressionKeys,0));
            vec4 face=mix(texture(expressionKeys,uv),texture(expressionKeys,uv+vec2(.5,0.)),expression.z);
            diffuseColor.rgb=face.rgb+(1.-face.a)*diffuseColor.rgb;
          }
        }`).replace("#include <opaque_fragment>",`
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.4);
        float edge=rim*(.27+.73*smoothstep(-.6,.75,normal.y));
        outgoingLight=outgoingLight*.57+diffuseColor.rgb*.77;
        if(tint<0.)outgoingLight*=vec3(.35,.41,.51);
        vec3 ink=diffuseColor.rgb;
        float gold=smoothstep(.12,.47,ink.r-ink.b)*smoothstep(.055,.285,ink.g);
        float sheen=pow(max(0.,cos(dot(pixel,vec2(.066,.059))+phase*1.63)),19.);
        float key=smoothstep(-.27,.64,normal.y-.46*normal.x);
        // Local reflections travel over gold and enamel, never over the face.
        outgoingLight+=gold*(1.-cheek)*key*(.077+sheen*.39)*vec3(1.,.68,.28);
        outgoingLight+=glow*(edge*(.31+tint)+ink*tint*.38)*(1.-.73*cheek)
          +flash*vec3(.8,.64,.44)*(1.-.62*cheek);
        if(enamel>0.){
          float rimLight=key*(.16+edge)*smoothstep(.032,.26,ink.g+ink.b);
          outgoingLight+=rimLight*vec3(.057,.18,.239);
        }
        if(fade>.0){
          vec2 cell=floor(vMapUv*vec2(textureSize(map,0))*.33);
          float grain=fract(sin(dot(cell,vec2(31.18,71.17)))*43758.54);
          if(grain<fade)discard;
          outgoingLight+=glow*(1.-smoothstep(0.,.19,grain-fade))*2.;
        }
        #include <opaque_fragment>`)};let p=new Ii(i,u);p.name="duel-"+t,p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let x=Array.from({length:s},()=>new xn),g=$l();p.add(...x);let m=new ss(x);p.bind(m),n.track.push(m),n.scene.add(p);let v=n.contact(0,.035,0,1,1,.97),_=$l(),y=$l(),b=(C,w,S,O=0,R=0,T=0,E=0,L=0,P=0)=>{let B=x[C];B.rotation.set(R,T,O,"YXZ"),B.position.set(w+E,S+L,P).sub(g.set(w,S,0).applyQuaternion(B.quaternion))};function M(C,w,S,O,R,T,E,L,P,B,U,z=0){p.geometry=C,p.scale.setScalar(T),p.position.set(S,O,R),p.rotation.set(0,E,L,"YXZ"),p.updateMatrixWorld(!0),p.getVertexPosition(C.userData.anchor,_).applyMatrix4(p.matrixWorld),y.set(S,O+.51*T,R+.14*T),v.position.set(S,.058,R),v.scale.set(T*1.51,T*.76,1),v.material.opacity=.91*(1-z),l.value.setHex(P),h.value=U,d.value=B,f.value=z,p.castShadow=z<.35,p.userData.pose=w}function I(){let C=p.geometry;return{id:t,form:p.userData.form,pose:p.userData.pose,triangles:C.index.count/3,depth:C.boundingBox.max.z-C.boundingBox.min.z,bones:x.length,angles:x.map(w=>w.rotation.z),socket:_.toArray(),position:p.position.toArray(),flash:h.value}}return{body:p,shadow:v,face:r,portrait:a,clock:o,bend:b,place:M,socket:_,center:y,stats:I}}function ju(n,[e,t]){let i=0,s=1/0,r=n.attributes.position;for(let a=0;a<r.count;a+=2){let o=(r.getX(a)-e)**2+(r.getY(a)-t)**2;o<s&&(s=o,i=a)}return i}var bv={jelly:[153,8],bug:[164,87],dragon:[177,25],ray:[164,126],crab:[131,92],fish:[150,94],cicada:[141,115],shell:[116,96]};function Ku(n,e,t,i,s){let r=bv[i];return e.userData.crown=ju(e,r?[(r[0]-120)/s,(232-r[1])/s]:[0,1.09]),e.userData.anchor=ju(e,t),n.track.push(e),e}var _m=[[[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],[[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],[[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]];function Mv(n,e,t){let i=vv[t].map((o,c)=>{let l=c===5?.17:c===2?-.054:0,h=(p,x)=>.016+Math.max(Ds(p-l,x-.795,.208,.23,.145),Ds(p-l*.45,x-.463,.175,.258,.117),Ds(Math.abs(p)-.19,x-.166,.085,.22,.066),Ds(p-o[0],x-o[1],.118,.09,.068))*de(x,0,.1),[f,d]=_m[t][c];return Ku(n,Ei(t,c,e,h,(p,x)=>{if(x<.233&&Math.abs(p)>.073){let w=(1-de(x,.096,.233))*de(Math.abs(p),.073,.121);return[[0,p<0?7:8,0,0],[1-w,w,0,0]]}let g=1-de(Math.hypot((88+p*136-f)/17,(158-x*136-d)/(c===4?9:14)),.94,1.44),m=de(x,.06,.43),v=Math.max(g,de(x,.58,.71)),_=t?0:de(p,.12,.285)*de(x,.438,.571)*(1-de(x,.647,.782)),y=de(-p,.036,.165)*de(x,.31,.49)*(1-de(x,c===3?.714:.575,c===3?.82:.72)),b=de(Math.abs(p),.103,.258)*de(x,.06,.185)*(1-de(x,.322,.45)),M=Math.max(y,_,b),I=M*(1-g);return[[0,1,2,M===y?3:M===_?4:p<0?5:6],[(1-m)*(1-I),m*(1-v)*(1-I),m*v*(1-I),I]]},null,{size:176,height:136,base:158}),o)}),s=["lu","qi","captain"][t],r=$u(n,e,s,i[0],9),a=[-1,1].map(o=>n.contact(0,.044,0,.74,.43,.91));return r.show=o=>{r.body.visible=r.shadow.visible=o;for(let c of a)c.visible=o},r.draw=(o,c,l,h,f)=>{let d=fn(3.14*c+t*1.89),u=fn(4.8*c+t*2),p=h.hp<=0,x=o.counter&&o.targets.includes(s),g=o.sync&&s===(o.partner||"qi"),m=o.actor===s||g,v=!p&&m&&!o.counter&&o.kind!=="idle",_=h.guard||v&&o.kind==="guard"&&o.tech!=="gate",y=x?o.kick*(_?.29:1):0,b=x&&!_&&o.u>=o.contact&&o.u<o.contact+.232,M=o.rise+(g?o.duet?.174:.205:0),I=v?g?de(o.u,.09,M-.066)*(1-de(o.u,M-.06,M+.034)):o.ready:0,C=v?g?de(o.u,M-.095,M+.026)*(1-de(o.u,o.last+.025,o.end-.038)):o.act:0,w=v?g?de(o.u,M-.101,M+.095)*(1-de(o.u,o.last+.046,o.end)):o.drive:0,S=v&&!o.support?o.sync?de(o.u,M-.062,M+.041)*(1-de(o.u,M+.041,M+.139)):o.impulse:0,O=v&&!o.support?o.follow:0,R=x?y:0,T=x?de(o.u,.045,o.contact-.072)*(1-de(o.u,o.contact-.042,o.contact+.036)):0,E=x&&!_&&o.u>=o.contact+.232&&o.u<o.contact+.349,L=0;if(b)L=5;else if(_||p)L=4;else if(E)L=1;else if(v&&o.u>.036&&o.u<o.end-.054){let H=o.u<M-.036,Y=o.u>o.last+.19;if(t!==2&&(!o.support||o.tech==="gate")){let he=o.tech==="bridge"||o.tech==="edge"||o.sync||o.spread;L=Y?6:H?o.u<M*.52?6:7:he?8:t===1?7:6}else t===2?L=Y?1:H?o.u<.14?1:3:o.support?3:o.tech==="pump"||o.duet||o.spread?2:4:L=Y||H?1:3}r.clock.value=c;let[P,B]=_m[t][L];r.portrait.value.set(176*L+P,176*t+B);let U=(c+t*1.37)%(t?3.71:4.07);gm(r.face.value,L===0?t:-1,de(U,1.38,1.414)*(1-de(U,1.472,1.498)));let z=(o.spread||o.duet)&&v?fn(Math.PI*w)*.12:0,V=z+.011*d-.052*I+.058*C-.087*R+.052*S-.031*O+.028*T,J=.009*d-.026*I-.012*C+.011*R-.021*T+.01*S,K=(t?.84:1)*(S-.59*O),ue=v&&!o.support?(t?.29:.67)+(o.duet?.18:0):0,Ee=fn(Math.PI*w),Re=o.u>o.last,Q=.039*R;r.bend(1,0,.27,V,.015*u,.05*C,0,J),r.bend(2,0,.57,V*.56+.016*u+.031*T,.034*I,-.061*I,-V*.35,J*1.21),r.bend(3,-.06,.55,L===8?0:V+.061*d+.196*I-.061*C-.097*K+.092*T,.044*K,.122*C,-.021*C-.043*K,J+.006*u),r.bend(4,.079,.619,.12*u+.21*I-.167*C+.154*O-.203*R+.117*Ee,.055*d,.25*u,-V*.37,J,.023*u),r.bend(5,-.1,.423,.077*u-.108*C,.09*u,0,0,J*.5),r.bend(6,.104,.417,.113*fn(4.8*c-1.24)+.17*C,-.082*u,0,0,J*.5);let se=o.units.length,G=(se===1?3:se===2?2.23+2.67*f:1.38+2.39*f)-ue*w+.04*I+.35*y,ne=z*2+(se===1?1.03:1.04-f*(se===2?1.58:1.07))+.21*w,ce=(t===2?2.15:2.08)*(p&&!b?.78:1),_e=ue/ce*(w-de(w,0,.71)),le=ue/ce*(w-de(w,.29,1)),N=ue*.066*fn(Math.PI*de(w,0,.71)),j=ue*.061*fn(Math.PI*de(w,.29,1));r.bend(7,-.219,.13,(Re?-.096:.126)*N*16,0,0,_e,N+Q),r.bend(8,.219,.13,(Re?.112:-.11)*j*16,0,0,le,j);let X=Math.atan2(l.position.x-G,l.position.z-ne);r.place(i[L],p&&!b?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][L],G,.015,ne,ce,X+.04*I-.045*C,p?-.23:0,[7012335,16758080,7798669][t],p?-.46:C+I*.51,x&&!_&&o.motion?.219*o.peak:0),r.body.userData.form=L;for(let[H,Y]of a.entries())Y.position.set(G+(H?1:-1)*.435+ce*(H?le:_e),.069,ne+.023),Y.material.opacity=.91-8*(H?j:N+Q)},r}function vm(n,e,t){let[i,s,r,a]=_v[t],o=xv.indexOf(t),c=(u,p)=>.014+Math.max(Ds(u,p-.52,.344,.345,.149),Ds(u-r*.74,p-a,.201,.15,.104),Ds(u+.25,p-.36,.237,.25,.085));function l(u,p){let x=(_,y,b=0,M=0)=>[[0,_,b,0],[(1-M)*(1-y),(1-M)*y,M,0]];if(t==="jelly"){let _=gt.clamp((u+.442)*5.4,0,4.99),y=Math.floor(_),b=de(_-y,.23,.85),M=1-de(p,.238,.674);return[[1,2+y,3+y,0],[1-M,M*(1-b),M*b,0]]}if(t==="bug"){let _=de(u,.027,.229)*de(p,.215,.448),y=de(-u,.027,.31)*de(p,.34,.6),b=1-de(p,.093,.416),M=de(u,.29,.473)*de(p,.457,.65),I=de(p,.54,.82),C=de(u,-.205,-.097),w=de(u,.096,.215),S=(1-_-y)*b;return M>0?x(1,_,2,_*M):y>0?[[0,3,4,5],[(1-y)*(1-b),y*(1-I),y*I,S]]:[[0,1,u<0?5:7,6],[1-_-S,_,S*(u<0?1-C:w),S*(u<0?C:1-w)]]}if(t==="dragon"){let _=de(p,.49,.762)*de(u,-.25,.026),y=de(p,.61,.85)*de(-u,.03,.31),b=de(u,-.085,.263)*(1-de(p,.37,.49));if(b>0)return x(4,b,5,b*(1-de(p,.08,.236)));let M=_*de(u,.134,.33),I=y*(1-_);return[[0,1,2,3],[1-_-I,_-M,M,I]]}let g=de(p,.437,.69)*de(-u,-.084,.319),m=g*de(p,.723,.93),v=de(Math.abs(u),.112,.621)*(1-g);return[[0,1,2,u<0?3:4],[1-g-v,g-m,m,v]]}let h=Ku(n,Ei(0,o,e,c,l,null,{size:240,height:i,base:232}),[r,a],t,i),f=$u(n,e,t,h,8),d=yv[t].map(u=>ju(h,u));return f.pads=d.map(()=>$l()),f.draw=(u,p,x,g,m)=>{f.clock.value=p;let v=u.counter?u.ready:0,_=u.counter?u.act:0,y=u.counter?u.drive:0,b=!u.counter&&!u.support?u.kick:0,M=u.life<=0?de(u.u,u.last+.046,u.end-.016):0,I=u.stun?.8:0,C=1+.96*v+.75*_-I*.65,w=fn(p*2.7)*C,S=fn(p*4.1+.82)*C,O=u.counter?de(u.u,u.contact-.135,u.contact+.012)*(1-de(u.u,u.contact+.084,u.end)):0,R=u.counter?u.impulse:0,T=u.counter?u.follow:0,E=.124*v-.119*_+.15*b-.101*I+.07*T-.048*R;if(t==="jelly"){f.bend(1,.1,.57,.038*w+E*.4,.073*S,.08*w,.016*S,.025*w+.046*v-.077*O+.064*R);for(let V=0;V<6;V++){let J=fn(3.82*p+V*1.23)*C,K=(V-2.5)*.146;f.bend(V+2,K,.58,.169*J+-.53*K*v+K*(.72*_+.36*O)-.21*b-.131*T,.23*xm(3.82*p+V),.147*J,.018*S,.035*xm(p*3.8+V),.045*J)}}else if(t==="bug"){let V=fn(p*13.7)*C;f.bend(1,.07,.49,E+.044*S,.12*w,.071*S),f.bend(2,.21,.52,E+.1*S+.32*v-.44*O,.125*S,0,0,.114*E-.071*O),f.bend(3,-.035,.535,.082*V+.48*v-.17*_,.48*V,.22*S),f.bend(4,.013,.488,.057*V+.13*S+.12*v,.32*V,.25*w);for(let J=5;J<=7;J++)f.bend(J,(J-6)*.24,.375,.1*fn(p*6+J*4)+.21*_-.32*v+.24*O,.14*w,.097*S)}else if(t==="dragon")f.bend(1,-.066,.498,.06*w+E+.14*v-.18*O,.067*S,.115*w),f.bend(2,.136,.715,.074*w+E*1.25,.12*S,.094*w,-.21*E,.2*E+.027*w),f.bend(3,-.08,.724,.111*S-.14*_,.15*S,.22*w,0,.036*w),f.bend(4,.065,.302,.16*S-.46*_+.36*v,.1*S,.23*w),f.bend(5,.303,.184,.21*fn(p*4.1+.1)-.3*_,.21*S,-.35*w,0,.027*S);else{f.bend(1,-.21,.58,.106*w-.157*v,.135*w,.15*S),f.bend(2,-.356,.735,.137*fn(p*3.66)+.325*v-.29*_-.19*O,.19*S,.19*w,.021*w,.031*S);for(let V=0;V<2;V++){let J=V?1:-1;f.bend(3+V,.07*J,.37,J*(.119*w+.33*v-.194*_-.22*O),.16*S,.197*S*J)}}if(m){let{x:V,y:J,z:K,h:ue,flip:Ee}=m;f.place(h,"idle",V,J+.256+ue*(.034*w+.014*S),K,ue,x,.021*w,g,0,0),Ee&&(f.body.scale.x=-ue),f.shadow.position.y=J+.046;return}let L=[.15*R-.069*T+.21*v,.279*v+.195*R-.12*O,.11*v-.033*y,.41*v-.24*O+.136*T][o],P=[.236,.268,.178,.476][o]+.041*w+.017*S+.028*v+.021*y-.063*I+L,B=[.25,.74,.48,.83][o]*(u.heavy?.93:1.29)*y+.098*R,U=[.025*S,.093*v-.068*_,-.033*v+.027*_,-.24*v+.15*_-.046*T][o],z=M?"fade":b>.05?"hurt":I?"stun":v>.06?"cast":_>.03?"attack":"idle";f.place(h,z,-4.66+.75*B-.234*v-.268*b,P,.55+.28*y,s*.86,x+.08+.056*S-.104*_,.021*w+E*.62+U,g,1.3*v+.52*_,u.motion&&!u.counter&&!u.support?u.peak*.271:0,M),u.counter&&d.forEach((V,J)=>{let K=f.pads[J];f.body.getVertexPosition(V,K).applyMatrix4(f.body.matrixWorld),K.z+=.153})},f}var Sv=["crab","fish","cicada","shell"];function wv(n,e,t){let i=Sv.indexOf(t),s=[143,141,143,134][i],r=[1.47,1.44,1.48,1.55][i],a=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][i],o=(h,f)=>{let d=0,u=0;return i===0?h>.22&&f>.32?(d=1,u=de(h,.237,.382)):(d=h<0?2:3,u=1-de(f,.1,.37)):i===1?(d=h<-.12?1:f>.48?2:3,u=d===1?de(-h,.145,.361):de(Math.abs(f-.48),.24,.421)):i===2?(d=f>.41?1:2+(h>0?1:0),u=d===1?de(f,.412,.73)*(1-de(h,.018,.288)):1-de(f,.13,.36)):(d=1+Math.min(4,Math.max(0,Math.floor((f+.13*h)*6))),u=Math.max(de(h,.18,.426),1-de(f,.069,.36))),[[0,d,0,0],[1-u,u,0,0]]},c=Ku(n,Ei(0,4+i,e,(h,f)=>.018+Ds(h,f-.52,.43,.4,.17),o,null,{size:240,height:s,base:232}),a,t,s),l=$u(n,e,t,c,7);return l.pads=[l.socket],l.draw=(h,f,d,u,p)=>{l.clock.value=f;let x=i!==0,g=fn(f*(3.1+i*.28)+p*1.85),m=h.counter?h.ready:0,v=h.counter?h.drive:0,_=h.counter?h.impulse:0,y=!h.counter&&!h.support?h.kick:0,b=h.life?0:de(h.u,h.last+.013,h.end-.015),M=h.stun?.76:1,I=g*M;for(let R=1;R<=5;R++){let T=fn(f*5.67+R*1.25),E=.093*T,L=0;i===0&&(E=R===1?.125*g+.76*m-.47*v:(R===2?1:-1)*(.099*T+.24*v)),i===1&&(E=R===1?.18*T-.43*v:.063*I,L=.29*g),i===2&&(E=R===1?.139*T+.267*m-.148*_:.116*g,L=R===1?.69*fn(f*22):0),i===3&&(E=.14*T+.2*m-.35*v+.082*R*_,L=.22*I),l.bend(R,i===1?-.187:.101,i===0?.39:.47,E*M,.05*g,L)}let C=p===1?-1.88:-1.02,w=p===1?i===0?1.01:1.59:-2.35,S=x?(p===2?1.24:.32)+.087*I:.052+.027*I,O=b?"fade":y>.02?"hurt":h.stun?"stun":m>.04?"cast":v>.04?"attack":"idle";l.place(c,O,C+.596*v-.202*m-.256*y,S+.167*m+.105*_-(x?.17:0)*Number(h.stun),w+.115*v,r*.92,d+.13*m-.17*v,.048*I+.16*m-.189*v+.171*y-(1-M)*.69,u,m+.83*v,h.motion&&!h.counter&&!h.support?h.peak*.25:0,b)},l}function ym(n,e){n.fieldSheet||(n.fieldSheet=Gi(n.images.guardians,.57),n.track.push(n.fieldSheet.map));let t=vm(n,n.fieldSheet,e),i={counter:!1,support:!0,life:1,stun:!1};return t.show=(s,r,a)=>{t.body.visible=t.shadow.visible=!0,t.draw(i,s,r,Mo[e],a)},t}function bm(n){let e=Math.tan(n.battlefield.angle*Math.PI/180),t=Gi(n.images.duellists,e),i=Gi(n.images.guardians,e);t.faces=mm(),n.track.push(t.map,i.map,t.faces);let s={},r={};function a(o,c,l,h,f){let d={};for(let u of Object.values(s))u.show(!1);o.units.forEach((u,p)=>{let x=["lu","qi","captain"].indexOf(u.id),g=s[u.id]??=Mv(n,t,x);d[u.id]=g,g.show(!0),g.draw(o,c,f,u,p)});for(let u of Object.values(r))u.body.visible=u.shadow.visible=!1;for(let u of o.foes){let{id:p,pic:x,life:g,stun:m,slot:v}=u,_=r[p]??=v?wv(n,i,x):vm(n,i,x),y=o.counter&&p===o.source,b=!o.counter&&o.targets.includes(p);if(_.body.visible=_.shadow.visible=g>0||!!o.fallen?.includes(p),!_.body.visible)continue;let M={...o,life:g,stun:m,counter:y,support:!b||o.support};_.draw(M,c,l,h[x],v),d[p]=_}return d}return{update:a,stats:()=>[...Object.values(s),...Object.values(r)].filter(o=>o.body.visible).map(o=>o.stats())}}var bt=2225919,Sr=16730408,Mt=16757039,lt=16775372,yn=5111696,Qu=16728522,Mm=6455295,Rt=Math.PI*2,{sin:Et,cos:Un}=Math,Sm={edges:6479359,reserve:6553511,dedup:12625407,latch:8575231,limit:8126350,compensate:60587,handshake:12297215,assertion:16742828,centroid:16761447,route:6665471,zero:5504985,fsm:12948735,proof:16749519,spectrum:bt,clamp:yn,fanout:Mt,interleave:7001343,chop:7667665,buck:16763225,bridge:bt,sar:Mt,sync:11860735,pump:yn,switch:10944324,supply:yn,phase:6925567,edge:Mt,gate:Sr};function wm({line:n,path:e,star:t,glow:i,ring:s}){return function(a,o,c,l,h,f,d){let u=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(c<-u||c>.32)return;let p=de(c,-u,-u+.122)*(1-de(c,.018,.3))*d;if(p<.005)return;let x=de(c,-.149,.009),g=de(c,-u,-.147),m=de(c,.017,.28),v=(h.minor?.656:h.counter||o==="supply"?.79:1.11)*(h.heavy?1.05:1),_=(T,E,L=0)=>new k(a.x+T*v,.13+E*v+(h.rear?1.13:0),a.z+L*v-.27),y=(T,E)=>_(T,0,E),b=(T,E)=>_(T,E,.58),M=(T,E=l,L=.035,P=1,B=!1)=>{for(let U=1;U<T.length;U++)n(T[U-1],T[U],E,L*v,p*P,B)},I=(T,E=l,L=.061)=>{s(T,L*v,E,.03,p*1.6,!0,0,Rt,8),i(T,E,.49,p*.84)},C=(T,E,L,P=.085)=>{n(T,E,L,P*v*2.4,p*.19),n(T,E,L,P*v,p*1.06),n(T,E,lt,.016,p*1.15)},w=(T,E,L,P,B=.62,U=.112)=>{M([_(T-U,E,B),_(T+U,E,B)],P,.048,1.6),L&&M([_(T,E-U,B),_(T,E+U,B)],P,.048,1.6)},S=(T,E,L,P,B)=>{let U=y(L,P),z=y(T,P);M([y(T,E),z,U],B,.039,1.2,!0),I(U,B)},O=[-1,1],R=(T,E,L,P)=>{for(let B of O)for(let U=0;U<L;U++){let z=T*1.7*(U/(L-1)-.5);M([y(z,B*E),y(z,B*(E+.18))],U===f%L?lt:P,.093,1.36,!0)}M([y(-T,-E),y(T,-E),y(T,E),y(-T,E),y(-T,-E)],P,.04,1.14,!0)};if(o==="edges"){let T=f%2?-1:1,E=-T*.63,L=.68*g,P=U=>1.39+.54*Et(Math.PI*(U+L));e(46,U=>b(U*3.4-1.7,P(U*3.4-1.7)),l,.031,p*1.38),M([b(-1.68,.42),b(-.63,.42),b(-.63,.91),b(.63,.91),b(.63,.42),b(1.68,.42)],Mt,.041,1.4);for(let U of O){let z=E+U*(.54*(1-x)+.058+m*.68);C(_(z,.23,.67),_(z,2.5,.67),U===T?bt:Mt,.04),I(y(z,.67),l)}let B=b(E,P(E));s(B,v*(.36-.23*x+.42*m),lt,.034,p*1.4),t(B,v*(.08+.21*x),l,p*1.6)}else if(o==="reserve"){for(let T of O){let E=T*(.79-.51*x),L=T*.09;S(T*1.45,-.45,E,.59+L,l),C(_(E,.32,.59+L),_(E,2.24,.59+L),T===1?Mt:yn);for(let P=0;P<5;P++){let B=.59+P*.343;g>P*.18&&w(E+T*.21,B,T===1,lt,.65+L,.073)}e(32,P=>_(T*(E*T+.26*Et(P*Math.PI)),.31+2.12*P,-.72+.74*Un(P*Rt)),l,.03,p*.9)}for(let T=0;T<3;T++)s(_(0,.13+T*.27),v*(.44+T*.3+m*1.1),T===1?Mt:l,.043,p,!0,.26*T,Rt,24);i(b(0,1.25),yn,1.18,p*x)}else if(o==="dedup"){R(1.25,.67,4,l);for(let L of O){let P=1.25+L*(.81-.56*x);for(let B=0;B<4;B++){let U=(B-1.5)*.53+L*(1-g)*.48,z=(J,K)=>b(U+J,P+K),V=L<0?Mt:B?l:lt;M([z(-.2,-.2),z(-.2,.2),z(.2,.2),z(.2,-.2),z(-.2,-.2)],V,.028,1.27),B?C(z(0,-.094),z(0,.094),V,.037):s(z(0,0),.086*v,V,.03,p,!1,0,Rt,10)}}let T=-1.27+2.54*g,E=b(T,1.25);M([b(T,.22),b(T,2.28)],lt,.025),t(E,.11,lt,p),x>.41&&M([b(-1.18,.76),b(1.18,1.24)],Sr,.083,1.5)}else if(o==="latch"){R(1,.64,4,bt);for(let T of O){let E=T*(.93-.37*x),L=T===1?Mt:bt,P=b(E,1.85),B=b(-E,1.03);C(b(E,.36),P,L,.042),M([P,b(E*.59,1.85),b(-E*.57,1.03),B],L,.046,1.48);let U=1.84+T*(.1+.5*g);M([b(E,.45),b(E*1.39,.45),b(E*1.39,U),b(E,U)],L,.046,1.7),s(P,.12*v,lt,.031,p*1.5),w(E,U+.16,T===1,L),i(P,L,.46+.8*x,p*1.13)}}else if(o==="limit"){for(let T of O){let E=T*(1.28-.62*x);S(E,-.52,E*.5,.72,yn),C(b(E,.28),b(E,2.27),l,.046),M([b(E,2.27),b(E-T*.34,1.96),b(E+T*.34,1.96),b(E,2.27)],lt,.04,1.54)}for(let T=0;T<3;T++)e(44,E=>{let L=E*Rt,P=1.35-.14*T-.51*x;return _(Un(L)*P,.52+T*.51+.21*Et(L*3+c*9)*(1-g),Et(L)*P)},T===1?Mt:l,.034,p*1.42)}else if(o==="compensate"){R(1.21,.71,5,l);for(let T of O){let E=T*(.41-.23*x);C(b(E,.68),b(E,2.03),T===1?l:Mt,.05),M([b(E,1.355),b(T*1.21,1.355),b(T*1.21,.15),y(0,.58)],l,.037,1.44)}e(80,T=>b(2.78*T-1.39,1.355+.78*Et(Rt*3*T-c*8)*Math.exp(-T*(.45+g*3.6+x*6))),lt,.043,p*1.65),s(_(0,.14),1.33*v,l,.046,p*1.6,!0,c*7,Rt,16)}else if(o==="handshake"){for(let T of O){let E=T===1?l:Mt,L=T===1?1.81:.71,P=U=>b(T*(U*2.28-1.14),L);M([P(0),P(1)],E,.038,1.3),M([b(T*.91,L+.18),P(1),b(T*.91,L-.18)],lt,.042,1.52);let B=P(de(c,T===1?-.4:-.21,T===1?-.19:.005));t(B,.171,E,1.92*p),i(B,E,.86,p),C(b(T*1.15,.33),b(T*1.15,2.18),E,.037)}s(b(0,1.26),(.33+.28*x)*v,lt,.029,p*1.61,!1,c*7,Rt,4)}else if(o==="assertion"){let T=-1.25+1.78*g-.53*x;for(let E of O){let L=1.32+E*.54;M([b(-1.35,L),b(-.74,L),b(-.74,L+.36),b(-.23,L+.36),b(-.23,L),b(.21,L),b(.21,L+(E>0?.39:0)),b(.68,L+(E>0?.39:0)),b(.68,L),b(1.34,L)],E>0?l:bt,.044,1.42);let P=T+E*(.67-.56*x);M([b(P-E*.27,.31),b(P,.31),b(P,2.6),b(P-E*.27,2.6)],lt,.04,1.35)}C(b(T,.55),b(T,2.36),l,.059),t(b(T,1.36),.32,l,1.7*p)}else if(o==="centroid"){for(let T=0;T<4;T++)for(let E of O){let L=(T-1.5)*(.85-.43*x),P=E*(.64-.37*x),B=(T===0||T===3)==E>0?Mt:bt,U=(z,V)=>_(L+z,.16+(.27+.13*E)*(1-g),P+V);M([U(-.18,-.19),U(.18,-.19),U(.18,.19),U(-.18,.19),U(-.18,-.19)],B,.046,1.9,!0),C(U(-.11,0),U(.11,0),B,.073),I(U(0,.18*E),lt,.047)}s(_(0,.23),v*(1.56-.61*x),Mt,.036,p*1.75,!0);for(let T of O)M([_(0,.23),_(0,1.59),_(.73*T,1.59+.71*(1-x))],T<0?bt:Mt,.048,1.36)}else if(o==="route")for(let T of[-1,0,1]){let E=T*(.91-.49*x),L=T?l:lt,P=[[-1.26,-.37],[-.69,-.37],[-.26,.06],[.51,.06],[.94,.49],[1.32,.49]],B=P.map(([U,z])=>_(U,.19,z+E));M(B,L,.062,1.65,!0);for(let U of[0,2,3,5]){let[z,V]=P[U];I(B[U],L,.085),T&&C(B[U],_(z,.26+g*(1-x)*(1.32+.23*Et(U*2)),V+E),L,.037)}}else if(o==="zero"){for(let T of O){let E=T===1?l:Mt;for(let L=0;L<4;L++){let P=(L-2)*.63,B=T*(L%2?1:-1)*(.72-.69*x);M([b(P,1.29-B),b(P,1.29+B),b(P+.63,1.29+B)],E,.047,1.35)}C(b(-1.24,1.29+T*(1-x)),b(1.24,1.29-T*(1-x)),E,.041)}s(_(0,.17),v*(1.31-.81*x),l,.046,p*1.47,!0,c*6,Rt,8)}else if(o==="fsm"){let T=[];for(let E=0;E<4;E++){let L=E*Rt/4+c*.92,P=1.14-.85*x,B=b(P*Un(L),1.32+P*Et(L));T.push(B),s(B,.23*v,E===f%4?lt:l,.046,p*1.91,!1),t(B,.13,l,p*1.6)}for(let E=0;E<4;E++){let L=T[E],P=T[(E+1)%4];M([L,P],E===f%4?lt:l,.034,1.55),i(L.clone().lerp(P,g),lt,.48,p)}S(-1.12,.71,0,0,l),S(1.12,-.71,0,0,l)}else if(o==="proof"){for(let T of O){let E=T>0?l:bt,L=T*(1.22-.65*x);for(let P=0;P<4;P++){let B=.49+P*.56,U=P<2?.78:1.88;M([b(L,B),b(L*.81,B),b(L*.81,U),b(L*.48,U),b(0,1.33)],E,.037,1.45),i(b(L,B),E,.36,p*1.47)}M([b(-.45,1.33),b(0,1.33+T*.46),b(.45,1.33)],lt,.048,1.7)}t(b(0,1.33),.16+.34*x,l,p*1.9)}else if(o==="spectrum"||o==="interleave"){let T=o==="interleave",E=T?10:15;R(1.04,.77,6,bt);for(let P=0;P<E;P++){let B=P/(E-1),U=(B-.5)*2.48,z=(P+f)%2,V=T?z?Mt:bt:P===7?lt:P%3?bt:Mm,K=.17+(T?z?1.17:2.25:.42+1.76*(.58+.42*Et(B*19+c*8))*(.32+.75*Et(Math.PI*B)))*de(c,-.42+.119*B,-.19+.11*B)*(1-.68*x),ue=b(U,K);n(b(U,.12),ue,V,v*(T?.067:.043),p*1.37),M([b(U-.052,K+.09),b(U+.052,K+.09)],lt,.044,1.7),P%4===1&&i(ue,V,.78,p*.79)}let L=2.68*de(c,-.356,.024)-1.34;C(b(L,.12),b(L,2.65),lt,.041),e(52,P=>_(2.55*P-1.275,1.48+.47*Et(P*Rt*1.6-c*11),.58),bt,.024,p*1.2)}else if(o==="clamp"||o==="crab"){let T=1.21-.14*g-.88*x+.47*m;for(let E of O){let L=E===1?yn:bt,P=T*E;S(P,.54,1.42*E,.94,L);let B=b(P,.23),U=b(P,2.34);C(B,U,L,.057);for(let z=0;z<3;z++){let V=.57+z*.69,J=b(P-.26*E,V);M([b(P+.168*E,V-.19),J,b(P+.168*E,V+.19),b(P+.168*E,V-.19)],L,.053,1.58),C(b(P-.28*E,V-.205),b(P-.28*E,V+.205),Mt,.037)}i(b(P,1.23),L,1.9,p*.55)}s(_(0,.14),v*T,yn,.059,p*1.26,!0,0,Rt,8)}else if(o==="fanout"||o==="cicada"){let T=b(0,2.62);for(let E=0;E<4;E++){let L=(E-1.5)*.74,P=E%2?Mt:yn,B=1.84-.26*(E%2),U=.185+(.82+.23*Et(20*c+E))*(1-x);M([T,b(0,2.16),b(L,2.16),b(L,B)],P,.043,1.05);let z=b(L,U);C(b(L,B),z,P,.046),M([b(L-.22,U-.21),b(L-.22,U+.21),b(L+.22,U),b(L-.22,U-.21)],lt,.029,1.6),t(z,.153,P,p*1.66),S(L,.58,L+.18,.91,P)}s(T,.14,lt,.046,p*1.6,!1,Math.PI/4,Rt,4)}else if(o==="chop")for(let T of O){let E=T>0?yn:bt,L=1.31-.25*g-.72*x,P=z=>_(L*Un(Rt*z+T*c*4),1.29+T*L*Et(Rt*z),.46);e(40,P,E,.04,p*1.7);let B=b(T*L,.4),U=b(-T*L,2.18);C(B,U,E,.072),t(U,.26,lt,p),w(T*1.09,1.26,T===1,E);for(let z=0;z<6;z++)t(P(z/6),.121,E,p*1.35)}else if(o==="buck"||o==="fish"){for(let T=0;T<3;T++){let E=1.16-.36*x,L=(2.39-T*.74)*(1-.83*x),P=T*Rt/3+c*6,B=[Mt,yn,Qu][T];e(80,z=>_(E*Un(P+z*Rt),L+Et(z*12*Math.PI)*.129,E*Et(P+z*Rt)),B,.063,p*1.42);let U=_(E*Un(P),L,E*Et(P));t(U,.286,lt,p*1.63),M([U,y(E*Un(P),E*Et(P))],B,.039,1.13)}R(.94,.64,5,Mt)}else if(o==="shell"){for(let T=0;T<3;T++){let E=T*Rt/3+c*4;e(54,L=>{let P=(.19+1.12*L)*(1-.7*x);return b(P*Un(E+L*6),1.35+P*Et(E+L*6))},T===1?bt:l,.058,p*1.72)}s(b(0,1.35),.29,lt,.056,p*1.72,!1,c,Rt,4)}else if(o==="bridge"){let T=1.23+.24*g;M([y(-1.24,-.88),y(1.24,-.88),y(0,1.17),y(-1.24,-.88)],bt,.05,1.45,!0),I(y(0,1.17),lt,.094);for(let E of O){let L=E*(1.44-.24*g-1.04*x+.71*m),P=E<0?bt:16756811;S(E*.9,-.88,E*1.52,.03,P),C(_(L,.21,-.17),_(L,2.18,.24),P),w(L,2.47,E<0,P,.21,.149);for(let B=0;B<3;B++){let U=B*.081;e(38,z=>_(L*(1-z*.93),T+E*(.23*Et(z*Rt*1.58+c*14)+U)*(1-x),.48),P,.022,p*(B?.47:1.67))}i(_(L,T,.19),P,1.72,p*.62)}}else if(o==="sar"){R(1.16,.82,8,Mt);for(let T=0;T<4;T++){let E=(T-1.5)*.672,L=T%2===0,P=L?Mt:bt,B=de(c,-.35+T*.064,-.24+T*.064),U=2.63-.34*B-(L?1.96:.92)*x+.33*m,z=.12+.202*2**-T;for(let V of O)C(b(E-z,U+V*.101),b(E+z,U+V*.101),P,.064);M([b(E,U-.12),b(E,.087)],P,.021,.61),L?M([b(E,2.58),b(E,2.84)],lt,.066,B*1.6):M([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([V,J])=>b(E+.083*V,2.71+.123*J)),P,.034,B*1.32),I(y(E,.58),P,.086),i(b(E,U),P,.9,p*.56)}}else if(o==="pump"||o==="supply"){let T=o==="supply";for(let E of O){let L=E*(T?.9:1.09),P=E<0||T?yn:Mt;S(L,-.64,0,.79,P);let B=T?.48+1.76*g:1.32+.67*E*Et(c*17+f*3)*(1-x);for(let U of O)C(_(L-.31,B+.124*U,.23),_(L+.31,B+.124*U,.23),P);M([_(L,.06,.23),_(L,B-.13,.23)],P),w(L,B+.412,E<0||T,P);for(let U=0;U<4;U++){let z=(c*3+3+U/4)%1,V=z*(B-.14);n(_(L-.091,V,.23),_(L+.091,V,.23),P,.078,p*1.5)}i(_(L,B,.22),P,1.2,p*.73)}for(let E=0;E<3;E++){let L=(.29+E*.29)*(T?1:.31+x);s(_(0,.08+(T?g:1-x)*E*.74),L*v,yn,.055,p*1.38,!0,c*4+E,5.36,32)}}else if(o==="switch"){R(1.06,.88,7,yn);for(let T of O){let E=T*1.17,L=T<0?1.88:1,P=b(E,L),B=b(T*.17,L),U=(1-de(c,-.26+.08*T,-.035+.045*T))*1.07,z=b(E-T*Un(U),L+Et(U));M([y(E,.58),P],yn,.043),M([B,b(T*.17,.34),b(T*.64,.34)],Mt),C(P,z,yn,.083);for(let V of[P,B])s(V,.118,Mt,.046,p*1.42);t(z,.216,lt,p*1.2)}}else if(o==="phase"||o==="sync"||o==="gate"){let T=o==="gate",E=o==="sync",L=_(0,1.35,.12),P=v*(1.06+.22*g-.46*x+.45*m);for(let B of O){let U=B<0?E?bt:Mm:T?Sr:Mt,z=Math.PI*.5+B*(1-x)*(2.7+c*5.3)+f*Math.PI,V=(J,K)=>L.clone().add(new k(Un(J)*P*K,Et(J)*P*K,.33));s(L,P*(B<0?1:.86),U,.033,p*1.22,!1,z,5.98);for(let J=0;J<16;J++){let K=z+Rt*J/16;M([V(K,1),V(K,J%4?1.09:1.19)],U,J%4?.021:.06,1.64)}T?C(b(.29*B,.66),b(.29*B,2.09),Sr,.205):C(V(z,.08),V(z,1),U,.043),t(V(z,1),.219,U,1.55*p)}s(L,.24,lt,.05,p*1.61,!1,Math.PI/2,Rt,4),i(L,l,2.62,p*.38)}else if(o==="edge"||o==="bug"){let T=o==="bug",E=T?Sr:Mt,L=T?.85-.78*x:-.82+.83*x;for(let P=-1;P<=1;P++){let B=(T?2.49:1.83)+.25*P,U=L+.185*P,z=[b(-1.56,.44+.16*P),b(U,.44+.16*P),b(U,B),b(1.55,B)];M(z,E,P?.043:.094,P?.67:1.24),P||M(z,lt,.019,1.7)}for(let P of O){let B=P*(1.32-g*.26-.88*x);M([_(B,-.02,.19),_(B,2.71,.19),_(B-P*.22,2.71,.19)],T?Mt:bt,.046,1.53),S(B,.19,1.55*P,.82,E),T&&C(b(B-P*.24,2.21),b(B,1.38*(1-x)+.29),Sr,.13)}for(let P=-6;P<=6;P++)M([y(P*.23,1),y(P*.23,P%3?.85:.66)],E,.044,1.48,!0);T&&M([b(-1.24,.89),b(-.54,.89),b(-.54,2.77),b(-.35,2.77),b(-.35,.89),b(.87,.89)],Sr,.045,1.25),t(b(L,T?.41:1.89),.34,lt,1.48*p)}else if(o==="jelly"){let T=1.43-.32*g-.84*x+.44*m;for(let E of O){let L=E*T;for(let P=0;P<3;P++)C(_(L,.16,.46*P-.39),_(L,2.64,.46*P-.39),bt,.05);w(L,2.94,E===1,bt,.13,.146),i(_(L,1.26,.42),bt,1.81,p*.59)}for(let E=0;E<(h.heavy?5:3);E++)e(22,L=>_((2*L-1)*T,.51+E*(h.heavy?.45:.76)+Et(L*42+E+c*37)*.133*Et(Math.PI*L),.38),E%2?lt:bt,.027,p*1.23)}else if(o==="ray"){for(let E=0;E<6;E++){let L=.09+(1-x)*(.46+E*.48),P=v*(.33+E*.231+.13*m);s(_(0,L),P,Qu,.063,p*1.05,!0,c*6+E*2,4.9,26);let B=c*6+E*2;t(_(Un(B)*P/v,L,Et(B)*P/v),.195,bt,1.5*p)}let T=[b(-1.5,2.63)];for(let E=1;E<=5;E++){let L=E*.53-1.52;T.push(b(L,T.at(-1).y/v-.13/v),b(L,(2.61-E*.47)*(1-x)+.05))}M(T,bt,.048,1.57),i(_(0,.32),Qu,2.98,p*.93)}else if(o==="dragon"){let T=h.heavy?5:3,E=1.36-.53*x+.32*m,L=(P,B)=>_(E*Un(P),1.51+E*Et(P),B);for(let P=0;P<T;P++){let B=Rt*P/T+c*3.87,U=P===Math.floor((c+1)*16)%T?bt:11429119,z=(K,ue)=>_((E+ue)*Un(B)-K*Et(B),1.51+(E+ue)*Et(B)+K*Un(B),.41),V=[z(-.34,-.33),z(-.34,.33),z(.22,0),z(-.34,-.33)];M(V,U,.143,.37),M(V,lt,.034,1.5),s(z(.35,0),.093*v,U,.056,p*1.7),e(16,K=>L(B+.36+K*(Rt/T-.62),.41),U,.051,p*1.6),i(z(.35,0),U,1.1,p);let J=Rt*(c*1.68+P/T);t(L(J,.47),.178,bt,p*2)}}}}var mt=(...n)=>new k(...n),ht=Math.sin,Gt=Math.cos,Us=2423551,oi=16757557,Ns=4521901,Jn=16773581;function Tv(n){let t=new ut,i=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let _=0;_<10240*4;_+=4)r.push(_,_+1,_+2,_+2,_+1,_+3);t.setIndex(r);for(let[_,y]of[["position",i],["color",s]])t.setAttribute(_,new Tt(y,3).setUsage(ga));let a=new Dt({vertexColors:!0,blending:ti,depthWrite:!1,transparent:!0,side:Zt,fog:!1});a.forceSinglePass=!0;let o=n.mesh(t,a,0,0,0);o.frustumCulled=!1,o.renderOrder=7;let c=new Fe,l=[],h=0,f=0;function d(_,y,b,M){if(M<=.003||b<=0)return;let I=l[f++];I||(I=new Ks(new Ms({map:n.halo,transparent:!0,blending:ti,depthWrite:!1,fog:!1})),n.scene.add(I),I.renderOrder=6,l.push(I)),I.position.copy(_),I.visible=!0,I.material.color.setHex(y),I.scale.set(b,b,1),I.material.opacity=M}function u(_,y,b,M,I,C=!1){if(I<=.001||h>=10240)return;let w=y.x-_.x,S=C?y.z-_.z:y.y-_.y+.252*(y.z-_.z),O=M*.5/Math.max(1e-5,Math.hypot(w,S));c.setHex(b).multiplyScalar(I);let R=-S*O,T=C?0:w*O,E=C?w*O:0;for(let L=0;L<4;L++){let P=h*12+L*3,B=L%2?1:-1,U=L<2?_:y;i[P]=U.x+R*B,i[P+1]=U.y+T*B,i[P+2]=U.z+E*B,s[P]=c.r,s[P+1]=c.g,s[P+2]=c.b}h++}function p(_,y,b,M,I,C=!1){let w=y(0);for(let S=1;S<=_;S++){let O=S/_,R=y(O);u(w,R,b,typeof M=="number"?M:M(O),I,C),w=R}}function x(_,y,b,M,I,C=!1,w=0,S=ot,O=56){I<=.001||p(O,R=>{let T=w+S*R;return mt(_.x+y*Gt(T),_.y+(C?0:y*ht(T)),_.z+(C?y*ht(T):0))},b,M,I,C)}function g(_,y,b,M){for(let I=0;I<4;I++){let C=I*ve/4,w=(I%2?.37:I===2?.84:1)*y,S=mt(Gt(C)*w,ht(C)*w,0);u(_.clone().sub(S),_.clone().add(S),b,.024,M*(I%2?.7:1.25))}d(_,b,y*2.9,M)}function m(){h=f=0}function v(){for(let _=f;_<l.length;_++)l[_].visible=!1;t.setDrawRange(0,h*6);for(let _ of Object.values(t.attributes))_.clearUpdateRanges(),h&&_.addUpdateRange(0,h*12),_.needsUpdate=!0;return h}return{glow:d,line:u,path:p,ring:x,star:g,begin:m,finish:v}}function Tm(n){let e=bm(n),t=Tv(n),i=wm(t),{begin:s,finish:r,line:a,path:o,ring:c,star:l,glow:h}=t,f=new Fe,d=new Fe(n.battlefield.sun),u=n.sun,p=n.scene.children.find(R=>R.isHemisphereLight),x;function g(R,T,E,L,P,B=!1){if(P<.01)return;let U=(z,V)=>mt(R.x+Gt(V)*T*z,R.y+(B?0:ht(V)*T*z),R.z+(B?ht(V)*T*z:0));c(R,T,E,.016,P*1.22,B),c(R,T*.66,E,.011,P*.95,B),c(R,T*1.04,E,.08,P*.19,B);for(let z=0;z<4;z++){c(R,T*.87,Jn,.03,P*1.72,B,z*ve/2-L,1.05,12);let V=z*ve*.5+L*.53;a(U(.69,V),U(.69,V+ve*.5),E,.016,P,B),a(U(.69,V+ve*.25),U(.69,V+ve*.75),E,.016,P,B),l(U(1,V),.074,E,P)}for(let z=0;z<32;z++){let V=ot*z/32+L;a(U(z%4?.92:.81,V),U(1.01,V),E,.024,P*1.61,B)}}function m(R,T,E,L,P,B){if(E<0||E>.48)return;let U=P?1.33:1,z=1-de(E,.016,.398),V=1-(1-E/.48)**3,J=(.13+1.24*V)*U;B&&c(R,J,T,.043*(1-V)+.008,z*1.7),P&&c(R,J*.91,Jn,.016,z*.92,!1,E*8,2.13),c(mt(R.x,.15,R.z),J*1.21,T,.045,z*.89,!0),h(R,T,3.56*U,z*.41),l(R,U*.597,16774861,1-de(E,0,.185));for(let K=0;K<(P?41:26);K++){let ue=K*2.4+L,Ee=.51+.55*ht(53*K)**2,Re=J*Ee*(.8+K%7*.155),Q=mt(Gt(ue)*Re,ht(ue)*Re,Gt(K*2)*.67),se=R.clone().add(Q);se.y-=E*E*2;let G=K%3?T:Jn;a(se,se.clone().addScaledVector(Q,-.25*(1-V)-.09),G,(.019+.047*(K%4)/3)*(1-V*.62),2.25*z),K%5===0&&h(se,G,.52,z)}if(B)for(let K=0;K<15;K++){let ue=ot*K/15+L,Ee=Gt(ue),Re=ht(ue),Q=ue+E*(K%3-1)*9,se=R.clone().add(mt(Ee*J*1.21,Re*J*.92-E*E*1.7,.31)),G=ne=>se.clone().add(mt(Gt(Q+ne)*.134,ht(Q+ne)*.19,0));a(G(0),G(2.3),oi,.045,z*3),a(G(2.3),G(3.5),Jn,.019,z*2),a(G(3.5),G(0),oi,.024,z*2)}}function v(R,T,E,L,P){let B=de(E.u,.012,E.rise*.78)*(1-de(E.u,E.rise,E.rise+.084));if(!(B<=0))for(let U=0;U<12;U++){let z=U*2.4+L*2.8,V=P*(.82+.45*Gt(U*7)),J=K=>{let ue=(1-K)*.26+1-de(E.u,0,E.rise+.045),Ee=V*ue,Re=z+K*.62;return mt(R.x+Gt(Re)*Ee,R.y+ht(Re)*Ee*.91,R.z+ht(Re+U)*Ee*.612)};o(9,J,T,K=>.006+.019*K,B*1.16),U%3===0?l(J(1),.088,Jn,B):h(J(1),T,.36,B)}}function _(R,T,E){if(T.support||T.kind==="idle")return;let L=T.heavy?1.25:1,P=T.counter?-1:1,B={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[T.pic];for(let U of T.age){if(U<0||U>.413)continue;let z=1-de(U,.044,.403),V=de(U,0,.361),J=mt(R.x,.124,R.z-.48);for(let K=0;K<19;K++){let ue=K*2.4+1.5,Ee=.84+ht(K*21)*.26,Re=L*(.19+(1.12+.53*Ee)*V),Q=(T.pic==="ray"?1.12:.76)*Ee*4*V*(1-V),se=J.clone().add(mt(Gt(ue)*Re-.32*P*V,Q,ht(ue)*Re*.72));if(T.pic==="bug"){let G=ue+E*6,ne=mt(Gt(G)*.082,ht(G)*.102,0);a(se.clone().sub(ne),se.clone().add(ne),K%2?B:15619105,.048,z*1.36)}else T.pic==="ray"?a(se,se.clone().add(mt(Gt(ue)*.14,(1-2*V)*.24,0)),B,.021,z*2.14):T.pic==="dragon"?c(se,.083*(1-.3*V),K%2?7667711:B,.018,z*1.75,!1,ue+3*V,ot,4):h(se,B,.254,z*1.28);K%4===2&&l(se,.091,Jn,z)}if(T.pic==="jelly")for(let K of[-1,1])c(J,.58+V*1.25,B,.034,z,!0,E+K*1.53,2.33,23)}}function y(R,T,E){if(E<.01)return;let L=R.clone().add(mt(-.794,0,.14)),P=(B,U)=>mt(L.x+B*.54+.14*(B*B+U*U),L.y+U,L.z+B*.79);for(let B=-2;B<=2;B++)for(let U=-2;U<=2;U++){let z=B*.45,V=.52*U+Math.abs(B)%2*.26;Math.hypot(z,V)>1.055||o(6,J=>P(z+.3*Gt(J*ot),V+.3*ht(J*ot)),Us,.018,E*(.79+.29*ht(T*6+B+2*U)))}o(60,B=>P(Gt(B*ot)*1.22,ht(B*ot)*1.22),Jn,.027,E*1.42),h(L,Us,3.62,E*.61)}function b(R,T,E){for(let L=0;L<3;L++)o(56,P=>{let B=P*4.28+L*2.094+T*5;return mt(R.x+.913*Gt(B),.17+P*2.07,R.z+.97*ht(B))},Ns,P=>.028*ht(P*ve),E*1.33);for(let L=0;L<14;L++){let P=(L*.731+T*.95)%1,B=2.4*L,U=mt(R.x+Gt(B)*.91,.12+2.41*P,R.z+ht(B)*.93);l(U,.121,Ns,E*ht(ve*P))}h(R,Ns,3.28,E*.41)}function M(R,T,E,L,P){if(P<.005)return;let B=de(T.u,.01,T.contact-.082),U=R.pads;U.forEach((z,V)=>{let J=P*de(B,V*.49/U.length,.31+V*.55/U.length),K=V*1.5+E*4,ue=V%2?Jn:L,Ee=.084+J*.144+.019*ht(K);if(!(J<.01))if(h(z,L,Ee*5.17,J*.89),T.pic==="dragon")c(z,Ee*1.56,ue,.026,J*1.71,!1,K,ot,6),c(z,Ee*.97,Us,.04,J*1.84,!1,-K,ot,3);else if(T.pic==="jelly")c(z,Ee,Us,.023,J*1.44,!1,K,4.6,14),l(z,Ee*.84,Jn,J*1.67);else if(T.pic==="ray"){let Re=.18+.1*ht(K);for(let Q of[-1,1]){let se=z.clone().add(mt(-.11,Q*Re*.31,0));a(se,se.clone().add(mt(.22,0,0)),ue,.042,J*1.95)}}else{let Re=z.x-Ee,Q=z.y-Ee*.5,se=[mt(Re,Q,z.z),mt(z.x,Q,z.z),mt(z.x,Q+Ee,z.z),mt(z.x+Ee,Q+Ee,z.z)];for(let G=0;G<3;G++)a(se[G],se[G+1],ue,.041,J*1.9)}})}let I=5154303,C=10939135;function w(R,T,E,L,P){let B=mt(R.x,.119,R.z-.2),U=E.mp/E.maxMp;if(L){let J=L.after>L.before,K=de(T.u,0,T.contact+.15),ue=ht(ve*K);if(ue<.01)return;let Ee=J?1-K:K,Re=.61+.63*Ee,Q=J?5896428:I;h(B,Q,2.53,.48*ue);for(let se=0;se<8;se++){let G=ot*se/8+.46*Ee,ne=(le,N=0,j=0)=>mt(B.x+le*Gt(G+j),B.y+N,B.z+le*ht(G+j)),ce=le=>ne(Re-.31*le*(J?-1:1),.025+(.08+.69*Ee)*(1-.78*le),-.32*le);c(B,Re,Q,.046,1.05*ue,!0,G+.07,.64,11),a(ne(.69),ne(1.18),C,.029,.8*ue,!0);for(let le of[.86,.94])a(ne(le,0,-.094),ne(le,0,.094),oi,.057,ue,!0);o(8,ce,Q,le=>.04*(1-le)+.011,1.3*ue);let _e=ce(0);l(_e,.081*(1+.49*ue),se%2?C:Jn,ue),se%2===0&&h(_e,Q,.56,.53*ue)}return}for(let J=0;J<4;J++){let K=ve*(J*.5+.25),ue=Ee=>mt(B.x+Ee*Gt(K),B.y,B.z+Ee*ht(K));a(ue(.77),ue(.98),P,.034,.79,!0),c(ue(.97),.061,oi,.035,.96,!0,K,ot,4)}let z=.21*ve,V=.58*ve;c(B,1.01,I,.09,.21,!0,z,V,28),U>0&&c(B,1.01,I,.065,1.04,!0,z,U*V,28);for(let J=0;J<=8;J++){let K=z+V*J/8,ue=Ee=>mt(B.x+Ee*Gt(K),B.y,B.z+Ee*ht(K));a(ue(.95),ue(J%4?1.04:1.11),J/8<=U?C:I,.024,.95,!0)}}let S={};function O(R,T,E,L){s();let P=Mo[R.pic],B=R.motion?1:0,U=e.update(R,T,E,Mo,L),{lu:z}=U,V=U[R.counter?R.source:R.actor]||z,J=R.counter?Mo[R.tech]:Sm[R.tech]??(R.kind==="digital"?oi:R.support&&R.kind!=="guard"?Ns:Us),K=R.targets,ue={};for(let le of Object.keys(S))delete S[le];for(let[le,N]of Object.entries(U)){let j=N.center.clone(),X=R.units.find(Y=>Y.id===le)?.guard;j.z+=.165,j.x+=X&&R.counter?-.77:0,ue[le]=j;let H=j.clone().project(L);if(S[le]={x:(H.x+1)*800,y:(1-H.y)*450},R.aimedIds?.includes(le)){let Y=N.body;Y.getVertexPosition(Y.geometry.userData.crown,H).applyMatrix4(Y.matrixWorld).project(L),S[le].crown={x:(H.x+1)*800,y:(1-H.y)*450}}}let Ee=ue[K[0]]??ue[R.focusId]??V.center,Re=U[R.source]||U.enemy||U[R.focusId]||V,Q=R.charge*B,se=R.peak*B,G=R.heavy||R.sync,ne=n.bossLamp,ce=n.battleLight;f.setHex(P),n.energy.value=Q,u.color.copy(d).lerp(f,.038+Q*.092),u.intensity=n.battlefield.key*(1-Q*.29),p.intensity=n.battlefield.fill*(1-.27*Q),ne.color.copy(f),ne.position.set(Re.center.x,2.47,2.51),ne.intensity=R.foes.some(le=>le.life>0)?4.1+1.19*ht(T*2)+Q*(R.counter?4:0):0,ce.position.set(z.center.x+.51,2.71,2.76),ce.color.setHex(16759914),ce.intensity=5.74,n.tide&&(n.tide.tide.value.copy(f),n.tide.time.value=T,n.tide.charge.value=Q);for(let[le,{core:N,halo:j}]of n.crystals.entries()){let X=.71+.36*ht(T*3.35-le*.96)+Q*.54;N.material.color.copy(f).multiplyScalar(1.4*X),j.material.color.copy(f),j.material.opacity=X*.52}n.hit.position.copy(R.u>=R.contact-.133?Ee:V.socket),n.hit.position.z+=.69,n.hit.color.setHex(J),n.hit.intensity=5.2*Q+(G?14:9)*se;let _e=B?T:R.u;for(let le of R.foes){let N=U[le.id];if(!le.life||!N)continue;let j=N.center,X=Mo[le.pic];if(h(N.socket,X,.44,.42+.13*ht(T*4.6)),le.stun||le.gated)for(let H=0;H<3;H++){let Y=_e*4+ot*H/3;l(mt(j.x+.48*Gt(Y),j.y+(le.slot?.83:1.46)+.084*ht(Y),j.z+.45*ht(Y)),.122,oi,1.55)}if(R.kind==="idle"&&(R.aimedIds?R.aimedIds.includes(le.id):le.id===R.focusId)){let H=mt(j.x,.096,j.z-.18),Y=le.slot?1.02:1.56,he=R.aimedIds?.length>1?Us:oi;for(let te=0;te<4;te++){let oe=_e*.46+te*ve/2;c(H,Y,he,.057,1.18,!0,oe,1.22,18),c(H,Y*.92,Jn,.024,.88,!0,oe+.17,.83,12)}h(H,he,2.9,.35)}}for(let le of R.units){let N=U[le.id].center,j=le.id===R.actor;if((le.guard||R.wall)&&y(N,_e,(le.guard?.67:.27)*(B?1:.41)),R.kind!=="idle"){let Y=B&&R.mana?.find(he=>he.id===le.id);Y&&w(N,R,le,Y);continue}if(R.aimedIds?.includes(le.id)){let Y=mt(N.x,.105,N.z-.21);c(Y,.97,Ns,.06,1.25,!0),h(Y,Ns,2.35,.52)}if(!j||!le.hp)continue;let X=mt(N.x,.1,N.z-.21),H={lu:Us,qi:oi,captain:Ns}[le.id];for(let Y=0;Y<3;Y++)c(X,.84,H,.048,.77,!0,Y*ot/3+_e*.76,1.86,22);c(X,.75,H,.026,.62,!0),h(X,H,1.96,.24),le.maxMp&&w(N,R,le,null,H);for(let Y=0;Y<R.boost;Y++){let he=ot*Y/R.boost+_e*3;l(mt(N.x+.85*Gt(he),.59+.27*ht(he),N.z+.75*ht(he)),.136,oi,1.39)}}if(R.kind!=="idle"){let le=R.charge*(B?1:.36),N=(j,X,H)=>{let Y=j.socket.clone();Y.z+=.12,B&&v(Y,X,R,T,H),(R.kind!=="guard"||R.tech==="gate")&&(g(Y,H*(.112+.167*R.charge),X,_e*2.67,le*.78),h(Y,X,H*1.36,le*.82),l(Y,H*.139,Jn,le))};if(R.counter?(M(Re,{...R,pic:R.tech},_e,J,le),B&&v(Re.socket,J,R,T,R.heavy?1.26:.86)):N(V,J,1),R.partner&&N(U[R.partner],R.partner==="qi"?oi:R.partner==="captain"?Ns:Us,1),R.duet){let j=V.center,X=U[R.partner].center,H=(he,te,oe)=>mt(he.x+te,.115,he.z+oe),Y=1.13*le;for(let[he,te]of[j,X].entries()){let oe=he?oi:J;c(H(te,0,0),Y,oe,.054,le*1.6,!0,_e*.85+he*.32,ot,8);for(let ge=0;ge<8;ge++){let be=ge*ve/4+_e*.85+he*.32;l(H(te,Y*Gt(be),Y*ht(be)),.09,Jn,le)}}}if(R.tech==="chop")for(let j of R.units)j.hp&&b(U[j.id].center,_e,de(R.u,R.last-.09,R.last+.04)*(1-de(R.u,R.last+.11,R.end)));for(let j of K){let X=ue[j];if(!X)continue;R.support&&R.kind!=="guard"&&b(X,_e,le);let H=R.foes.find(he=>he.id===j),Y=!!H?.slot;B&&_(X,R,T),R.age.forEach((he,te)=>{let oe=R.sync&&te===1?oi:J;if(te===0||he>-.095){let ge=te===R.age.length-1?1:1-de(he,.025,.114);i(X,R.tech,he,oe,{...R,minor:Y,rear:H?.slot===2},te,ge*(B?1:.44))}B&&!R.support&&m(X,oe,he,te*1.17,!Y&&(G||H?.stun),H?.stun)})}}x={kind:R.kind,tech:R.tech,actor:R.actor,targets:K,aimedIds:R.aimedIds,u:R.u,segments:r(),power:n.hit.intensity,impact:Ee.toArray(),protectedHit:!!R.protectedHit}}return{draw:O,label:R=>S[R||"enemy"],stats:()=>({...x,label:S[x.targets[0]],labels:S,actors:e.stats()})}}var Cm=2*Math.PI,Tr=Cm/8,{clamp:ds,smoothstep:At,damp:Kl,lerp:Rm}=gt,wr=n=>Math.atan2(Math.sin(n),Math.cos(n)),Em=n=>(n%8+8)%8,Ev=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],Av=[[66,21],null,null,null,null,[45,21],[57,20],[62,22]],Cv=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var ai=(n,e,t)=>[[n,e,0,0],[1-t,t,0,0]],ps={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14},Fs={lu:{height:1.58,row:0,halfWidth:.053,offset:0},captain:{height:136/90,row:0,halfWidth:.078,offset:.33,shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],eyes:[[52,62,35],[50,58,33],[54,54,34]]},qi:{height:130/90,row:6,halfWidth:.088,offset:.76,shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],eyes:[[50,61,35],[49,57,34],[51,51,35]]}};function Im(n,e,t){if(n===Fs.lu)return Cv[e][t];let i=Math.min(e,8-e),s=e>0&&e<4,r=n.shoulders[i][i===0||i===4||s?t:1-t];return[s?112-r:r,48]}function Rv(n,e){if(n===Fs.lu)return Ev[e];let t=n.eyes[Math.min(e,8-e)];if(!t)return null;let[i,s,r]=t;return e>0&&e<4?[111-i,111-s,r]:t}function Iv(n,e,t){let{row:i,halfWidth:s}=t,r=t!==Fs.lu,a=t===Fs.captain,o=e*Tr,c=Math.abs(Math.sin(o)),l=e===2||e===6,h=[],f=(p,x)=>{let g=(m,v,_,y,b)=>b*Math.sqrt(Math.max(0,1-((p-m)/_)**2-((x-v)/y)**2));return r?.02+Math.max(g(0,.79,a?.253:.224,.23,.147),g(0,.51,.205-.05*c,.245,.13),g(0,.345,a?.24:.17,.22,.095)):.017+Math.max(g(0,.82,.192,.19,.141),g(0,.506,.174-.03*c,.245,.117),g(0,.321,.218-.04*c,.24,.107),g(-.142,.385,.078,.079,.104))},d=(p,x)=>{let g=Math.abs(p),m=e<5?-p:p;if(r){if(x>.64)return ai(2,3,.55*At(g,.12,.235)*(1-At(x,.66,.85)));if(a&&x>.36&&g>.134&&x<.62){let v=.45*At(g,.134,.245)*At(x,.36,.48)*(1-At(x,.53,.62));return[[1,2,4,0],[(1-v)*(1-At(x,.54,.64)),(1-v)*At(x,.54,.64),v,0]]}return x>.54?ai(1,2,At(x,.54,.64)):x>.38?ai(0,1,At(x,.38,.54)):ai(0,6+(p>0?1:0),a?.74*(1-At(x,.12,.38)):0)}if(x>.43&&x<.685&&m>.116){let v=At(m,.122,.243)*(1-At(x,.607,.68)),_=At(m,.205,.302);if(v>.001)return[[1,4,5,0],[1-v,v*(1-_),v*_,0]]}return x>.68?ai(2,3,At(g,.116,.223)*(1-At(x,.69,.86))):x>.544?ai(1,2,At(x,.591,.676)):x>.39?ai(0,1,At(x,.4,.54)):ai(0,6+(p>0?1:0),(1-At(x,.185,.395))*(.25+.75*At(g,.041,.127)))};h.push(Ei(i,e,n,f,d,r?(p,x,g,m,v)=>{let _=(a?.132:.085)*(1-At(g,.25,.47));p.push(x,qu(g,v*m)+_*.32,v*m-g*.086+_)}:null)),t!==Fs.qi&&(e===0||e===1||e===7||a&&l)&&h.push(Ei(i+4,e,n,()=>.008,(p,x)=>ai(0,6+(p>0?1:0),1-At(x,.18,.42)),(p,x,g,m,v)=>p.push(x,g-.092,-.198+m*v+.06*Math.abs(x))));for(let p=0;p<2;p++){let x=p?1:-1,g=e<4?p===0:p===1,m=r?i+1+p:g||l?1:2,v=l&&!g,_=r?e===0?.135:e===4?-.085:g?.166:-.126:v?-.142:g&&c>.6?.159:c>.6?.004:.085,y=Im(t,e,p)[0];h.push(Ei(m,e,n,(M,I)=>.022+.012*At(I,.37,.56),(M,I)=>ai(ps.arm+p,ps.hand+p,1-At(I,.433,.555)),(M,I,C,w,S)=>{v&&!r&&(I=(2*y-112)/96-I),M.push(I,C+.016+_*.28,_+w*S-C*.086)}));let b=(M,I,C)=>r?Rm(ds((M-I)/(C-I),0,1),At(M,I,C),.24):At(M,I,C);h.push(Ei(i+(r&&p===1?5:3),e,n,(M,I)=>.034+.018*At(I,.08,.237),(M,I)=>I>.203?ai(ps.knee+p,0,b(I,.203,.395)):ai(ps.boot+p,ps.knee+p,b(I,r?.071:.112,r?.203:.211)),(M,I,C,w,S)=>M.push(I+x*Math.cos(o)*s,C,-x*Math.sin(o)*.065-.014+w*S)))}let u=mo(h);for(let p of h)p.dispose();return u.computeBoundingSphere(),u.boundingSphere.radius+=.34,u.computeBoundingBox(),u}function Pv(n,e,t,i){let s=new sn({map:n.map});return s.onBeforeCompile=r=>{Ca(r),Object.assign(r.uniforms,{eyeInfo:e,walkLight:t,hairpin:i}),r.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;uniform vec2 hairpin;
`+r.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 cell=floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0)));
      if(hairpin.x>0.){
        vec2 local=cell-hairpin;
        // Two offset brass bars, with dark recesses and contrasting end pins.
        float track=local.y+floor((local.x+1.)*.375);
        if(abs(local.x)<=4.&&abs(track)<=2.){
          bool tip=abs(local.x)==4.;
          vec3 metal=mix(vec3(.37,.159,.031),vec3(1.,.688,.253),.5-.11*local.x);
          if(abs(track)==1.)diffuseColor.rgb=tip?vec3(1.,.817,.352):metal;
          else if(!tip)diffuseColor.rgb*=.42;
        }
        if(eyeInfo.x>0.){
          float dx=min(abs(cell.x-eyeInfo.x),abs(cell.x-eyeInfo.y));
          float dy=cell.y-eyeInfo.z;
          float iris=step(dx,1.5)*step(0.,dy)*step(dy,2.)*(1.-smoothstep(.06,.21,diffuseColor.r));
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.016,.23,.32)*(.16+.4*dy),iris*.86);
        }
      }
      if(eyeInfo.w>.01){
        float dx=min(abs(cell.x-eyeInfo.x),abs(cell.x-eyeInfo.y));
        float dy=cell.y-eyeInfo.z;
        if(dx<2.49&&abs(dy)<2.73){
          vec3 lid=mix(vec3(.96,.57,.41),vec3(.056,.028,.045),step(abs(dy-.7+.15*dx),.57));
          diffuseColor.rgb=mix(diffuseColor.rgb,lid,eyeInfo.w);
        }
      }`).replace("#include <opaque_fragment>",`
      float edge=pow(clamp(1.-dot(normal,normalize(vViewPosition)),0.,1.),2.);
      float key=smoothstep(-.2,.81,normal.y+.49*normal.x);
      vec3 ink=diffuseColor.rgb;
      float pins=smoothstep(.3,.65,ink.r)*smoothstep(.06,.19,ink.g-ink.b);
      float glint=smoothstep(.97,1.,cos(dot(cell,vec2(.054,.081))+walkLight*1.56));
      outgoingLight=outgoingLight*.62+ink*vec3(.78,.79,.86)
        +edge*key*vec3(.18,.115,.05)+glint*pins*vec3(.37,.24,.075);
      #include <opaque_fragment>`)},s}function Lv(n){let e=new Dt({map:n.map,depthWrite:!1,depthFunc:oo});return e.onBeforeCompile=t=>{Ca(t),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},e}function Am(n,e,t,i){let s=hn[n].tiles.find(o=>e>=o.l&&e<=o.r&&t>=o.n&&t<=o.b);if(!s)return i;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),a=ds(Math.floor((t-s.n)/(s.b-s.n)*r),0,r-1);return Rm(s.h,s.end,(a+.5)/r)+.02}function Pm(n){let e=Gi(n.traveller),t=Gi(n.companions),i=new Map;function s(o,c){i.has(o)||i.set(o,[]);let l=i.get(o);return l[c]??=Iv(o===Fs.lu?e:t,c,o)}let r=Object.values(Fs).flatMap(o=>[2,0,4,6,1,3,5,7].map(c=>[o,c])),a=()=>{s(...r.shift()),r.length&&(window.requestIdleCallback?requestIdleCallback(a,{timeout:190}):setTimeout(a,50))};return setTimeout(a,30),function(c,l){let h=Fs[l],f=h.height,d=l==="lu"?e:t,u={value:new nt},p={value:0},x={value:new pe},g=new Ii(s(h,2),Pv(d,u,p,x)),m=new Ii(g.geometry,Lv(d));g.name=l+"-volume",g.renderOrder=2,m.renderOrder=1,g.castShadow=g.receiveShadow=!0;let v=Array.from({length:16},()=>new xn);for(let K of v)g.add(K);let _=new ss(v);g.bind(_),m.bind(_,g.bindMatrix),c.track.push(_),g.frustumCulled=m.frustumCulled=!1,c.scene.add(g,m);let y=[0,1].map(()=>c.contact(0,0,0,.53,.37,.95)),b=c.contact(0,0,0,1.76,.9,.93),M=0,I=0,C=0,w=0,S=0,O=0,R=0,T=1/0,E=0,L=-1,P=1.38,B=[{},{}],U=new k,z=(K,ue,Ee,Re,Q,se,G,ne=0,ce=0,_e=0)=>{let le=v[K];le.rotation.set(Q,se,G,"YXZ"),le.position.set(ue+ne,Ee+ce,Re+_e).sub(U.set(ue,Ee,Re).applyQuaternion(le.quaternion))};function V(K,ue,Ee,Re,Q,se){let G=zt(K.x),ne=Wt(K.y),ce=In(c.key,G,ne),_e=Number.isFinite(K.heading)?K.heading:K.dir===3?(K.flip?-2:2)*Tr:K.dir===6?Math.PI:0,le=Math.hypot(G-T,ne-E),N=K.slot||0,j=se||Re>.4||le>1.2||L!==N;j&&(M=_e,I=Math.round(wr(M-ue)/Tr),R=((K.gait||0)+h.offset)%1,P=_a(c.key,G,ne,Math.cos(_e),K.runMix||0),S=O=C=w=0,L=N);let X=N?!j&&le>1e-5:K.walk;if(N){if(X){let He=Math.atan2(G-T,ne-E);_e+=ds(wr(He-_e),-.56,.56),P=_a(c.key,T,E,(ne-E)/le,K.runMix||0),R=(R+le/P)%1}}else{P=K.cycleLength??1.38+.5*(K.runMix||0);let He=K.gait??K.distance/1.38;Number.isFinite(He)&&(R=He%1)}T=G,E=ne;let H=wr(_e-M),Y=ds(H,-Re*16.9,Re*16.9);M=wr(M+Y);let he=wr(M-ue-I*Tr);Math.abs(he)>.454&&(I+=Math.sign(he));let te=Em(I);I=te;let oe=wr(M-ue-te*Tr);g.geometry=m.geometry=s(h,te),S=Kl(S,ds(Y/Math.max(1e-4,Re*13),-1,1),14,Re),C=Kl(C,X?1:0,X?22:19,Re),w=Kl(w,X&&K.runMix||0,16,Re),C<.002&&(C=0);let ge=R*Cm,be=Math.sin(ge),F=Math.cos(ge),A=Q?Ee+h.offset*3:0,q=Math.sin(A*2.73+.49*Math.sin(A*1.3));p.value=A;let ee=Rv(h,te),fe=Q&&ee?1-At(Math.abs((A+1.4)%4.3-2.95),.043,.084):0,ie=l==="lu"&&Av[te];ie?x.value.set(112*te+ie[0],ie[1]):x.value.x=0,ee?u.value.set(112*te+ee[0],112*te+ee[1],ee[2]+112*h.row,fe):u.value.set(0,0,0,0);let Le=ds(oe,-.43,.43)*.32,me=ue+Le;g.position.set(G,ce+.006,ne),g.rotation.y=me,g.scale.setScalar(f),m.position.copy(g.position),m.rotation.copy(g.rotation),m.scale.copy(g.scale);let Te=Math.sin(M-me),Ie=Math.cos(M-me),ye=Math.abs(S),Pe=.005*q*(1-.73*C),Ge=(be*be*(.027+.026*w)-.01)*C-.009*ye,Be=.021*be*C+.025*S,Ce=(.023+.088*w)*C,We=.012*C*be;z(0,0,.39,0,0,.098*F*C,-Be,We*Ie,Ge,-We*Te),z(1,0,.4,0,Ce*Ie,-.13*F*C,-Ce*Te+Be,We*Ie,Ge+Pe,-We*Te);let W=ds(wr(_e-M)+oe*.4,-.29,.29),Se=Te*Ce*.32+We*Ie,Ae=Ge+Pe,Ne=Ie*Ce*.32-We*Te,Me=(Q?.021*Math.sin(3.03*A):0)+C*.032*Math.sin(2*ge-.64)+(K.speaker===l?.056*Math.sin(A*7.5):0);z(2,0,.63,0,Me,W,-.32*Be,Se,Ae,Ne),z(3,0,.65,0,Me,W*.72,-.59*Be+.017*q,Se,Ae+.01*be*C,Ne);let xe=te<5?1:-1;O=Kl(O,C*(.18+.148*w+.06*Math.sin(2*ge-.88))+.067*q+.132*S*xe,10,Re);for(let He=0;He<2;He++){let et=O*(He?.97:.65);z(4+He,-xe*.088,.596,0,.03*q,-.27*S,-xe*et,Se*.64,Ae+et*.03,Ne*.74-.037*C)}for(let He=0;He<2;He++){let et=He?1:-1,dn=et*F*C,Jt=et*Math.sin(ge-.84)*C,Xi=te>=3&&te<=5?.165*C:te===2||te===6?.072*C:0;z(6+He,0,.39,0,(.119*C+.081*Jt)*Ie,.1*S,-et*(.036+.023*q+.05*C)-Te*(.21*C+.095*Jt),We*Ie,Ge+Xi*.55,-We*Te+Xi);let[ci,qi]=Im(h,te,He),Yi=(ci-56)/96,Zi=(104-qi)/96,li=(te<4?He===0:He===1)?.119:0,Ai=((l==="captain"?.42:.53)+.24*w)*dn+.027*w,hi=Ai+.073*C+.075*w,Ji=Se*.51,ui=Ge+Pe+.011*Jt,Bs=Ne*.52,Os=Ie*(te%2?.33:.52);z(ps.arm+He,Yi,Zi,li,-Ai*Os,0,Ai*Te+.04*et*Ie,Ji,ui,Bs),z(ps.hand+He,Yi,Zi,li,-hi*Os,0,hi*Te+.054*et*Ie,Ji,ui+.02*w,Bs)}let ke=P,Ye=.5-.12*(K.runMix||0);for(let He=0;He<2;He++){let et=He?1:-1,dn=(R+He*.5)%1,Jt=ds((dn-Ye)/(1-Ye),0,1),Xi=C*ke*(dn<Ye?Ye*.5-dn:-Ye*.5*Math.cos(Math.PI*Jt)),ci=(.112+.079*w)*C*Math.sin(Math.PI*Jt),qi=et*Math.cos(te*Tr)*h.halfWidth,Yi=-et*Math.sin(te*Tr)*.065,Zi=G+Math.sin(M)*Xi+f*(qi*Math.cos(me)+Yi*Math.sin(me)),li=ne+Math.cos(M)*Xi+f*(-qi*Math.sin(me)+Yi*Math.cos(me)),Ai=Am(c.key,Zi,li,ce),hi=ci+.024*ye*(et*S>0?1:0),Ji=(Ai-ce+hi)/f,ui=Xi/f,Bs=C*(.19*Math.sin(2*Math.PI*Jt)+.093*Math.sin(Math.PI*Jt));z(ps.boot+He,qi,.056,Yi,Bs*Ie,0,-Bs*Te,Te*ui,Ji,Ie*ui);let Os=.391+Ge-Ji,So=Math.max(.12,Math.hypot(Os,ui)),Ql=Math.sqrt(Math.max(0,.21**2-(So*.5)**2)),Pa=Math.min(l==="lu"?.128:.105,Ql)*(.09+.91*C),La=ui*.5+Os*Pa/So;z(ps.knee+He,0,.203,0,0,0,0,La*Te,(Ji+Ge)*.5+ui*Pa/So,La*Ie);let D=y[He];D.position.set(Zi,Ai+.013,li),D.material.opacity=ds(1.06-3.35*hi,.21,.98),D.scale.set(.52+.29*Math.abs(Te),.41+.13*Math.abs(Ie),1),Object.assign(B[He],{x:Zi,z:li,floor:Ai,lift:hi,planted:dn<Ye})}b.position.set(G,Am(c.key,G,ne,ce)+.008,ne+.034),b.material.opacity=.85-.13*C*Math.abs(be)}function J(K,ue){g.visible=b.visible=K,m.visible=K&&ue;for(let Ee of y)Ee.visible=K}return{update:V,display:J,stats:()=>({visible:g.visible,position:g.position.toArray(),facing:Em(I),yaw:M,phase:R,weight:C,sprint:w,turn:S,feet:B,blink:u.value.w,cycle:P,stride:v.slice(14).map(K=>K.position.toArray()),bones:v.length,faces:g.geometry.index.count/3,depth:g.geometry.boundingBox.max.z-g.geometry.boundingBox.min.z})}}}var Dv={bay:[9751244,13564927,9153956,16769966,4.18,1.54],lane:[3819114,12045055,12161938,16764051,3.34,1.75],hall:[4665658,16772042,12357229,16768419,3.2,1.58],model:[1058359,11399935,6649500,13103615,2.37,1.76],quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var Wi=(...n)=>new k(...n),Ia=gt.clamp;function Uv(n){let t=new ut,i=new Float32Array(380*3);for(let r=0;r<380;r++)i[r*3]=n.r()*30-15,i[r*3+1]=n.r()*10-1,i[r*3+2]=n.r()*31-21;t.setAttribute("position",new Tt(i,3));let s=new er(t,new Ss({color:n.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:ti,map:n.halo,depthWrite:!1}));n.scene.add(s),n.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function Nv(n,e,t){let i=new Nl({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Bc;let s=t.quality!==!1,r=Xu(i,s),a=new jt(30,16/9,.3,120),o=new ca,c=Pm(e),l=um(e),h=new Map,f=Wi(),d=Wi(),u=null,p=new Map,x,g=18,m=!0,v=0,_=0,y=Wi(),b=Wi(),M=Wi(),I=0,C=0,w=0;function S(){u&&u.dispose();for(let G of h.values())G.dispose();h.clear(),u=null}function O(G,ne){let ce=ne?"arena/"+ne:G,_e=h.get(ce);if(h.delete(ce),u&&h.set(u.id,u),h.size>2){let ge=h.keys().next().value;h.get(ge).dispose(),h.delete(ge)}if(m=!0,_=w=0,_e){u=_e,p=u.actors,x=u.sun;return}p=new Map;let le=new $s;u=new zl(le,e,G),u.id=ce,u.pic=ne,u.battlefield=kp[ne],u.reflect=s&&i.extensions.has("EXT_color_buffer_float");let[N,j,X,H,Y,he]=Dv[G];le.background=new Fe(N),le.fog=new js(N,G==="arena"?18.6:20.9,G==="arena"?34:G==="quay"?46:49),le.add(new oa(j,X,he)),x=new ro(H,Y),x.castShadow=!0;let te=x.shadow;Object.assign(te.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),te.camera.updateProjectionMatrix(),te.bias=-3e-4,te.normalBias=.024,te.mapSize.setScalar(s?2048:1024),le.add(x,x.target),u.sun=x,u.actors=p,u.residents=l(u);let oe=new ro(G==="quay"?16774862:8964863,.49);oe.position.set(1,2,6),le.add(oe),Up(u,x,d),om[G](u),Fp(u),rm(u),Uv(u),u.finish(),G!=="arena"&&(u.reveal=new k,u.partner=new k,u.frame={value:0},u.flares=u.scene.children.filter(ge=>ge.isSprite),u.sunTime={value:0},u.baseLevel={value:0},u.gallery={value:0}),u.reveal&&u.scene.traverse(ge=>{if(!ge.isMesh||ge.material.isShaderMaterial||ge.material.transparent)return;let be=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(ge.name);be&&(ge.material.customProgramCacheKey=()=>ge.name+"-patina"),ge.material.onBeforeCompile=F=>{F.uniforms.partner={value:u.partner},F.uniforms.frame=u.frame,F.uniforms.traveller={value:u.reveal},F.uniforms.sunTime=u.sunTime,F.uniforms.baseLevel=u.baseLevel,F.uniforms.gallery=u.gallery,F.vertexShader=`varying vec3 sight, townPos;
`+F.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          sight=mvPosition.xyz;
          vec4 objectPos=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            objectPos=instanceMatrix*objectPos;
          #endif
          townPos=(modelMatrix*objectPos).xyz;`),F.fragmentShader=`uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel,gallery; varying vec3 sight,townPos;
`+F.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          // Give every layer of a storey the same screen-space coverage.
          // The viewer sees either the intact roof or the finished porch.
          float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
          if(gallery>0. && townPos.y>3.158 && townPos.z>-8.43 && townPos.z<-1.88
            && abs(abs(townPos.x)-5.57)<3.54 && stipple<gallery)discard;
          vec2 p=sight.xy/sight.z;
          vec2 A=traveller.xy/traveller.z;
          vec2 AB=partner.xy/partner.z-A;
          float u=clamp(dot(p-A,AB)/max(1.e-6,dot(AB,AB)),0.,frame);
          vec3 focusPoint=mix(traveller,partner,u);
          float ahead=sight.z-focusPoint.z;
          if(ahead>.42&&townPos.y>baseLevel+.17 && !(gallery>.01 && townPos.z>-8.43 && townPos.y<3.16)){
            vec2 q=(p-A-u*AB)*focusPoint.z;
            float cut=(1.-smoothstep(.83+.37*frame,1.94+.57*frame,length(q*vec2(1.,.74))))*smoothstep(.42,1.12,ahead);
            if(cut>.001&&stipple<cut*.996)discard;
          }`),ge.name==="inlay"&&Tp(F,u),ge.name==="basin"&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 pool=townPos.xz-vec2(0.,-11.04);
            float depth=length(pool);
            float crest=sin(35.*depth-3.12*sunTime+.73*sin(17.*pool.x+sunTime));
            float ripples=.5+.5*sin(pool.x*29.+sin(pool.y*25.+sunTime)*2.+sunTime*.76);
            float glints=pow(ripples,4.)*smoothstep(-.1,1.,crest);
            outgoingLight=outgoingLight*(.74+.16*crest)+vec3(.09,.41,.35)*glints+vec3(.01,.043,.045);
            #include <opaque_fragment>`)),be&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)),["quay","pass","lab","clock","customs","hall","bay"].includes(G)&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`))}}),u.battlefield&&(u.sunTime=u.clock,Gp(u)),Np(u),m=!0}function R(G,ne,ce,_e,le){(!u||u.key!==G||u.pic!==le?.pic||s!==(t.quality!==!1))&&(s!==(t.quality!==!1)&&(S(),s=t.quality!==!1,r.dispose(),r=Xu(i,s)),O(G,le?.pic));let N=G==="arena",j=t.motion?1:0,X=zt(ne.x),H=Wt(ne.y),Y=In(G,X,H),he=["hall","model","clock","customs","lab"].includes(G),te=G==="quay"&&H>-7?Math.min(1,(H+7)*.24):0,oe=N?pm(le,ce,u.battlefield):null,ge=N?Wi(oe.x,oe.y,0):Wi(X*.91,Y+.62,H-1.27-te*.93);if(G==="hall"&&(ge.x=Ia(ge.x,-2.87,2.87)),G==="model"&&(ge.x=Ia(ge.x,-3.35,3.35)),!N){let fe=ne.partnerPoint,ie=!!fe&&!!j;if(ie){let Le=zt(fe.x),me=Wt(fe.y);b.set(Le,In(G,Le,me)+.79,me);let Te=X-Le,Ie=H-me;C=-.142+Ia((X+Le)*.5*.019,-.1,.18);let ye=Math.atan2(Te,Ie)-C,Pe=Math.atan2(Math.sin(ye)*Math.sign(Math.cos(ye)),Math.abs(Math.cos(ye))),Ge=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(Te,Ie))));I=-Math.sign(Pe||1)*Math.max(0,Ge-Math.abs(Pe));let Be=C+I,Ce=Math.cos(Be),We=Math.sin(Be);y.set((Le+X)*.5-.96*Ce+1.44*We,(Y+In(G,Le,me))*.5+.67,(me+H)*.5+.96*We+1.44*Ce)}_+=(Number(ie)-_)*(1-Math.exp(-(ie?5.8:7.2)*_e)),_<.001&&(_=0),w=j?gt.damp(w,_,7.5,_e):0,!_&&w<.001&&(w=0),ge.lerp(y,_)}d.lerp(ge,N||m||!j?1:1-Math.exp(-(_?13:7.8)*_e));let be=N?oe.distance:he?16.3:18.7+te*2.36+Math.min(1.05,Math.max(0,Y)*.31),F=gt.lerp(be,11.18,_),A=gt.lerp(N?oe.angle:he?36.5:G==="pass"?36:34.4-te*4.3,24.5,_)*vp,q=-.142+Ia(d.x*.019,-.1,.18)*j;if(v=N?oe.yaw:gt.lerp(q,C+I,w),a.position.set(Math.sin(v)*Math.cos(A)*F,Math.sin(A)*F,Math.cos(v)*Math.cos(A)*F).add(d),a.lookAt(d),oe&&a.rotateZ(oe.roll),a.updateMatrixWorld(!0),g=N?F-oe.focus:-Wi(zt(ne.x),.74+In(G,zt(ne.x),Wt(ne.y)),Wt(ne.y)).applyMatrix4(a.matrixWorldInverse).z,u.reveal&&(u.reveal.set(X,Y+.83,H).applyMatrix4(a.matrixWorldInverse),u.partner.copy(_?b:Wi(X,Y+.83,H)).applyMatrix4(a.matrixWorldInverse),u.frame.value=_,u.baseLevel.value=Y,u.sunTime.value=ce,G==="quay")){let fe=u.gallery;(m||H<-7.35||H>-7.02)&&(fe.target=H<-7.2?1:0),fe.phase=m||!j?fe.target:Ia(fe.phase+(fe.target?1:-1)*_e/.29,0,1),fe.value=gt.smoothstep(fe.phase,0,1)}m=!1}function T(G,ne,ce=0){let _e=Wi(zt(G),ce+In(u?.key,zt(G),Wt(ne)),Wt(ne)).project(a);return _e.z>1?{x:800+(zt(G)-d.x)*55,y:1480}:{x:800+_e.x*800,y:450-_e.y*450}}function E(G,ne){o.setFromCamera({x:G/800-1,y:1-ne/450},a);let{origin:ce,direction:_e}=o.ray,le=1/0;for(let N of hn[u.key]?.tiles||[]){let j=(N.end-N.h)/(N.b-N.n),X=(N.h-ce.y+(ce.z-N.n)*j)/(_e.y-_e.z*j);if(X<=0||X>=le)continue;let H=ce.x+_e.x*X,Y=ce.z+_e.z*X;H>=N.l&&H<=N.r&&Y>=N.n&&Y<=N.b&&(le=X)}return Number.isFinite(le)||(le=(d.y-.62-ce.y)/_e.y),o.ray.at(le,f),{x:f.x*90+800,y:f.z*49+530}}function L(G,ne){u.duel??=Tm(u),u.duel.draw(G,ne,v,a)}function P(G,ne,ce,_e,le){let N=u.team[G]??=c(u,G);N.display(!0,!ne.slot),N.update(ne,v,ce,_e,t.motion,le)}let B=[],U=[],z=[],V=(G,ne,ce)=>!z[G]||wn(u.key,z[G].x,z[G].z,ne,ce);function J(G,ne,ce,_e,le,N){let j=Math.cos(_e),H=.86*(G?1:-1)*gt.smoothstep(Math.abs(j),.77,1)*gt.clamp(N,0,1),Y=ge=>wn(u.key,ne,ce,ne+ge,ce)&&V(G,ne+ge,ce)&&wn(u.key,ne+ge,ce,ne+ge,ce+j*Math.abs(ge)*1.55);for(;Math.abs(H)>.08&&!Y(H);)H*=.65;Math.abs(H)<=.08&&(H=0);let he=U[G]??H,te=le*.68,oe=he+gt.clamp(H-he,-te,te);return oe&&!V(G,ne+oe,ce)&&(oe=V(G,ne+he,ce)?he:0),oe&&!wn(u.key,ne,ce,ne+oe,ce)&&(oe=0),U[G]=oe,ne+oe}function K(G,ne,ce,_e,le){let N=(oe,ge,be)=>Math.hypot(oe-be.x,ge-be.z),j=le.reduce((oe,ge)=>N(ne,ce,oe)<N(ne,ce,ge)?oe:ge),X=N(ne,ce,j),H=1.22;if(X>=H)return B[G]=null,{x:ne,z:ce};if(!B[G]){let oe=j.heading,ge=Math.sin(_e)-(oe==null?0:Math.sin(oe)),be=Math.cos(_e)-(oe==null?0:Math.cos(oe)),F=.8/Math.max(.01,Math.hypot(ge,be)),A=be*F,q=-ge*F,ee=ie=>wn(u.key,ne,ce,ne+A*ie,ce+q*ie)?N(ne+A*ie,ce+q*ie,j):-1,fe=ee(-1)>ee(1)?-1:1;B[G]={dx:A*fe,dz:q*fe}}let{dx:Y,dz:he}=B[G],te=.5+.5*Math.cos(ve*X/H);for(let oe=0;oe<5;oe++,te*=.6){let ge=ne+te*Y,be=ce+te*he;if(wn(u.key,ne,ce,ge,be)&&V(G,ge,be)&&N(ge,be,j)>X)return{x:ge,z:be}}return{x:ne,z:ce}}let ue=[],Ee=0;function Re(G,ne,ce,_e,le){let N=G.followers||[];if(!N.length){ue=[],Ee=0;return}let j=zt(G.x),X=Wt(G.y),H=ue[0],Y=H?Math.hypot(j-H.x,X-H.z):1/0,he=1.34;if(le||Y>.8||_e>.4||Ee!==N.length){B.length=U.length=z.length=0,Ee=N.length,le=!0,ue=[{x:j,z:X,d:0}];let ge=G.heading||0;for(let be of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let F=ge+be,A=he*N.length+.01,q=j-Math.sin(F)*A,ee=X-Math.cos(F)*A;if(wn(u.key,j,X,q,ee)){ue.push({x:q,z:ee,d:A});break}}}else if(Y>1e-4){ue.unshift({x:j,z:X,d:0}),H.d=Y;let ge=0;for(let be=1;be<ue.length;be++)if(ge+=ue[be].d,ge>3.5){ue.length=be+1;break}}if(G.partnerPoint)return;let te=[{x:j,z:X,heading:G.heading},...ne.filter(ge=>ge.actor).map(ge=>({x:zt(ge.x),z:Wt(ge.y)}))],oe=X;N.forEach((ge,be)=>{let F=he*(be+1);for(let A=1;A<ue.length;A++){let q=ue[A],ee=ue[A-1];if(q.d<F){F-=q.d;continue}let fe=ee.x+(q.x-ee.x)*F/q.d,ie=ee.z+(q.z-ee.z)*F/q.d,Le=Math.atan2(ee.x-q.x,ee.z-q.z),me=J(be,fe,ie,Le,Y,Math.abs(oe-ie)/he);oe=ie;let Te=K(be,me,ie,Le,te);Te.heading=Le,z[be]=Te,te.push(Te),P(ge,{...G,...Cs(Te.x,Te.z),slot:be+1,heading:Le},ce,_e,le);return}})}function Q(G,ne,ce,_e,le){u.residents.hide();for(let N of ne){let j=zt(N.x),X=Wt(N.y),H=In(u.key,j,X);N.actor&&u.residents.draw(N,G,v,ce,_e,t.motion)||N.actor&&(p.has(N.id)||p.set(N.id,ym(u,N.actor)),p.get(N.id).show(t.motion?ce:0,v,{x:j,y:H,z:X,h:N.height/90,flip:N.actor==="bug"&&N.x>G.x+30}))}u.team??={};for(let N of Object.values(u.team))N.display(!1);P(G.leader||"lu",G,ce,_e,le),Re(G,ne,ce,_e,le)}function se(G,ne,ce,_e,le,N=null){let j=u;R(G,ne,_e,le,N);for(let X of p.values())X.body.visible=X.shadow.visible=!1;for(let X of u.effects)X(_e,ne,N,le);if(_>.001&&u.flares)for(let X of u.flares)M.copy(X.position).applyMatrix4(a.matrixWorldInverse),Math.min(M.distanceTo(u.reveal),M.distanceTo(u.partner))>.62&&M.z>Math.min(u.partner.z,u.reveal.z)+.59&&(X.material.opacity*=1-_*.97);N?L(N,_e):Q(ne,ce,_e,le,j!==u),r.render(u.scene,a,g,t.dof===!1?0:1,u.sun,G,_e,u.battlefield?.haze)}return{paint:se,project:T,unproject:E,impactLabel:G=>u?.duel?.label(G),snapshot:G=>{u&&(r.present(),G.drawImage(n,0,0,G.canvas.width,G.canvas.height))},stats:()=>({gallery:u?.gallery?.value,combat:u?.duel?.stats(),field:u?.battlefield?.map,hero:u?.team?.lu?.stats(),people:{...u?.residents.stats(),...Object.fromEntries(Object.entries(u?.team||{}).filter(([G])=>G!=="lu").map(([G,ne])=>["party-"+G,ne.stats()]))},zoom:_,cache:[...h.keys()],map:u?.key,encounters:[...p.values()].filter(G=>G.body.visible).map(G=>G.stats()),meshes:u?.scene.children.length,geometries:i.info.memory.geometries,reflection:u?.scene.children.some(G=>G.isReflector),shadow:x?.shadow.map?.width,focus:g,eye:a.position.toArray()})}}return Bm(Fv);})();
