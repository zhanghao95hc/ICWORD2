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
var HD=(()=>{var Sl=Object.defineProperty;var Tp=Object.getOwnPropertyDescriptor;var Ap=Object.getOwnPropertyNames;var Ep=Object.prototype.hasOwnProperty;var Cp=(n,t)=>{for(var e in t)Sl(n,e,{get:t[e],enumerable:!0})},Rp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Ap(t))!Ep.call(n,s)&&s!==e&&Sl(n,s,{get:()=>t[s],enumerable:!(i=Tp(t,s))||i.enumerable});return n};var Ip=n=>Rp(Sl({},"__esModule",{value:!0}),n);var h2={};Cp(h2,{X:()=>Be,Z:()=>ke,choreography:()=>rp,clear:()=>xn,create:()=>l2,ground:()=>wn,maps:()=>en,route:()=>Cd,sampleDuel:()=>op,screen:()=>ms,setBridge:()=>Sd,snap:()=>Ed,strideLength:()=>qo,textures:()=>Ld,walkable:()=>Yr});/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Qu=0,lh=1,tf=2;var hh=1,lc=2,yi=3,Ln=0,tn=1,je=2,Yi=0,Rs=1,Jn=2,uh=3,fh=4,ef=5,cs=100,nf=101,sf=102,rf=103,of=104,af=200,cf=201,lf=202,hf=203,Da=204,Ua=205,uf=206,ff=207,df=208,pf=209,mf=210,gf=211,xf=212,_f=213,vf=214,hc=0,uc=1,fc=2,Is=3,dc=4,pc=5,Or=6,mc=7,Bo=0,yf=1,bf=2,Zi=0,Mf=1,Sf=2,wf=3,Tf=4,Af=5,Ef=6,Cf=7,Ql="attached",Rf="detached",dh=300,Hs=301,Ws=302,gc=303,xc=304,Oo=306,Sr=1e3,xi=1001,Na=1002,cn=1003,If=1004;var ko=1005;var gn=1006,_c=1007;var ds=1008;var Un=1009,ph=1010,mh=1011,kr=1012,vc=1013,ps=1014,$n=1015,bi=1016,yc=1017,bc=1018,zr=1020,gh=35902,xh=35899,_h=1021,vh=1022,Nn=1023,wr=1026,Vr=1027,Mc=1028,Sc=1029,yh=1030,wc=1031;var Tc=1033,zo=33776,Vo=33777,Go=33778,Ho=33779,Ac=35840,Ec=35841,Cc=35842,Rc=35843,Ic=36196,Pc=37492,Lc=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,Bc=37812,Oc=37813,kc=37814,zc=37815,Vc=37816,Gc=37817,Hc=37818,Wc=37819,Xc=37820,qc=37821,Yc=36492,Zc=36494,Jc=36495,$c=36283,jc=36284,Kc=36285,Qc=36286;var yo=2300,Fa=2301,La=2302,th=2400,eh=2401,nh=2402;var Pf=3200,tl=3201;var el=0,Lf=1,Ji="",Ke="srgb",Ps="srgb-linear",bo="linear",_e="srgb";var Cs=7680;var ih=519,Df=512,Uf=513,Nf=514,bh=515,Ff=516,Bf=517,Of=518,kf=519,Ba=35044,Wo=35048;var Mh="300 es",li=2e3,Mo=2001;var Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=1234567,go=Math.PI/180,Tr=180/Math.PI;function _i(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function Sh(n,t){return(n%t+t)%t}function Pp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Lp(n,t,e){return n!==t?(e-n)/(t-n):0}function xo(n,t,e){return(1-e)*n+e*t}function Dp(n,t,e,i){return xo(n,t,1-Math.exp(-e*i))}function Up(n,t=1){return t-Math.abs(Sh(n,t*2)-t)}function Np(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Fp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Bp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Op(n,t){return n+Math.random()*(t-n)}function kp(n){return n*(.5-Math.random())}function zp(n){n!==void 0&&(xu=n);let t=xu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vp(n){return n*go}function Gp(n){return n*Tr}function Hp(n){return(n&n-1)===0&&n!==0}function Wp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function qp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*f,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*f,o*c);break;case"ZXZ":n.set(l*f,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*u,o*c);break;case"YXY":n.set(l*u,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*u,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function xe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pe={DEG2RAD:go,RAD2DEG:Tr,generateUUID:_i,clamp:ie,euclideanModulo:Sh,mapLinear:Pp,inverseLerp:Lp,lerp:xo,damp:Dp,pingpong:Up,smoothstep:Np,smootherstep:Fp,randInt:Bp,randFloat:Op,randFloatSpread:kp,seededRandom:zp,degToRad:Vp,radToDeg:Gp,isPowerOfTwo:Hp,ceilPowerOfTwo:Wp,floorPowerOfTwo:Xp,setQuaternionFromProperEuler:qp,normalize:xe,denormalize:ci},Mt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=x;return}if(f!==x||l!==d||c!==u||h!==p){let g=1-o,m=l*d+c*u+h*p+f*x,v=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let b=Math.sqrt(_),M=Math.atan2(b,m*v);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b}let y=o*v;if(l=l*g+d*y,c=c*g+u*y,h=h*g+p*y,f=f*g+x*y,g===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-o*u,t[e+2]=c*p+h*u+o*d-l*f,t[e+3]=h*p-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),f=o(r/2),d=l(i/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_u.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_u.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wl.copy(this).projectOnVector(t),this.sub(wl)}reflect(t){return this.sub(wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wl=new k,_u=new hi,te=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],v=s[1],_=s[4],y=s[7],b=s[2],M=s[5],I=s[8];return r[0]=a*x+o*v+l*b,r[3]=a*g+o*_+l*M,r[6]=a*m+o*y+l*I,r[1]=c*x+h*v+f*b,r[4]=c*g+h*_+f*M,r[7]=c*m+h*y+f*I,r[2]=d*x+u*v+p*b,r[5]=d*g+u*_+p*M,r[8]=d*m+u*y+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*c-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new te;function wh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function So(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){let n=So("canvas");return n.style.display="block",n}var vu={};function Ar(n){n in vu||(vu[n]=!0,console.warn(n))}function Vf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yu=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){let n={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ji?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ar("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ps]:{primaries:t,whitePoint:i,transfer:bo,toXYZ:yu,fromXYZ:bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:yu,fromXYZ:bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),n}var ae=Yp();function Gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Mr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rr,Oa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=So("canvas")),rr.width=t.width,rr.height=t.height;let s=rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=So("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Gi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gi(e[i]/255)*255):e[i]=Gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=_i(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Al(s[a].image)):r.push(Al(s[a]))}else r=Al(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Al(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jp=0,El=new k,Qe=class n extends Hi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=xi,s=xi,r=gn,a=ds,o=Nn,l=Un,c=n.DEFAULT_ANISOTROPY,h=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=_i(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Na:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Na:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=dh;Qe.DEFAULT_ANISOTROPY=1;var ee=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(u+1)/2,b=(m+1)/2,M=(h+d)/4,I=(f+x)/4,R=(p+g)/4;return _>y&&_>b?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=M/i,r=I/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=R/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=I/r,s=R/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Hi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new Qe(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Er(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},wo=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Qe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oa.copy(i.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),aa.subVectors(this.max,ro),or.subVectors(t.a,ro),ar.subVectors(t.b,ro),cr.subVectors(t.c,ro),ns.subVectors(ar,or),is.subVectors(cr,ar),ws.subVectors(or,cr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-ws.z,ws.y,ns.z,0,-ns.x,is.z,0,-is.x,ws.z,0,-ws.x,-ns.y,ns.x,0,-is.y,is.x,0,-ws.y,ws.x,0];return!Cl(e,or,ar,cr,aa)||(e=[1,0,0,0,1,0,0,0,1],!Cl(e,or,ar,cr,aa))?!1:(ca.crossVectors(ns,is),e=[ca.x,ca.y,ca.z],Cl(e,or,ar,cr,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ni=[new k,new k,new k,new k,new k,new k,new k,new k],ri=new k,oa=new ui,or=new k,ar=new k,cr=new k,ns=new k,is=new k,ws=new k,ro=new k,aa=new k,ca=new k,Ts=new k;function Cl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ts.fromArray(n,r);let o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=t.dot(Ts),c=e.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var $p=new ui,oo=new k,Rl=new k,fi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$p.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Rl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(Rl)),this.expandByPoint(oo.copy(t.center).sub(Rl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Fi=new k,Il=new k,la=new k,ss=new k,Pl=new k,ha=new k,Ll=new k,Ls=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Fi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fi.copy(this.origin).addScaledVector(this.direction,e),Fi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Il.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ss.copy(this.origin).sub(Il);let r=t.distanceTo(e)*.5,a=-this.direction.dot(la),o=ss.dot(this.direction),l=-ss.dot(la),c=ss.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*l-o,d=a*o-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Il).addScaledVector(la,d),u}intersectSphere(t,e){Fi.subVectors(t.center,this.origin);let i=Fi.dot(this.direction),s=Fi.dot(Fi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Fi)!==null}intersectTriangle(t,e,i,s,r){Pl.subVectors(e,t),ha.subVectors(i,t),Ll.crossVectors(Pl,ha);let a=this.direction.dot(Ll),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ss.subVectors(this.origin,t);let l=o*this.direction.dot(ha.crossVectors(ss,ha));if(l<0)return null;let c=o*this.direction.dot(Pl.cross(ss));if(c<0||l+c>a)return null;let h=-o*ss.dot(Ll);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},jt=class n{constructor(t,e,i,s,r,a,o,l,c,h,f,d,u,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,f,d,u,p,x,g)}set(t,e,i,s,r,a,o,l,c,h,f,d,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/lr.setFromMatrixColumn(t,0).length(),r=1/lr.setFromMatrixColumn(t,1).length(),a=1/lr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,x=c*f;e[0]=d-x*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+x,e[1]=l*f,e[5]=x*c+d,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Kp)}lookAt(t,e,i){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),rs.crossVectors(i,In),rs.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),rs.crossVectors(i,In)),rs.normalize(),ua.crossVectors(In,rs),s[0]=rs.x,s[4]=ua.x,s[8]=In.x,s[1]=rs.y,s[5]=ua.y,s[9]=In.y,s[2]=rs.z,s[6]=ua.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],v=i[3],_=i[7],y=i[11],b=i[15],M=s[0],I=s[4],R=s[8],S=s[12],w=s[1],O=s[5],C=s[9],T=s[13],A=s[2],L=s[6],P=s[10],B=s[14],N=s[3],z=s[7],G=s[11],Y=s[15];return r[0]=a*M+o*w+l*A+c*N,r[4]=a*I+o*O+l*L+c*z,r[8]=a*R+o*C+l*P+c*G,r[12]=a*S+o*T+l*B+c*Y,r[1]=h*M+f*w+d*A+u*N,r[5]=h*I+f*O+d*L+u*z,r[9]=h*R+f*C+d*P+u*G,r[13]=h*S+f*T+d*B+u*Y,r[2]=p*M+x*w+g*A+m*N,r[6]=p*I+x*O+g*L+m*z,r[10]=p*R+x*C+g*P+m*G,r[14]=p*S+x*T+g*B+m*Y,r[3]=v*M+_*w+y*A+b*N,r[7]=v*I+_*O+y*L+b*z,r[11]=v*R+_*C+y*P+b*G,r[15]=v*S+_*T+y*B+b*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*o*d+i*c*d+s*o*u-i*l*u)+x*(+e*l*u-e*c*d+r*a*d-s*a*u+s*c*h-r*l*h)+g*(+e*c*f-e*o*u-r*a*f+i*a*u+r*o*h-i*c*h)+m*(-s*o*h-e*l*f+e*o*d+s*a*f-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],v=f*g*c-x*d*c+x*l*u-o*g*u-f*l*m+o*d*m,_=p*d*c-h*g*c-p*l*u+a*g*u+h*l*m-a*d*m,y=h*x*c-p*f*c+p*o*u-a*x*u-h*o*m+a*f*m,b=p*f*l-h*x*l-p*o*d+a*x*d+h*o*g-a*f*g,M=e*v+i*_+s*y+r*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/M;return t[0]=v*I,t[1]=(x*d*r-f*g*r-x*s*u+i*g*u+f*s*m-i*d*m)*I,t[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*m+i*l*m)*I,t[3]=(f*l*r-o*d*r-f*s*c+i*d*c+o*s*u-i*l*u)*I,t[4]=_*I,t[5]=(h*g*r-p*d*r+p*s*u-e*g*u-h*s*m+e*d*m)*I,t[6]=(p*l*r-a*g*r-p*s*c+e*g*c+a*s*m-e*l*m)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*u+e*l*u)*I,t[8]=y*I,t[9]=(p*f*r-h*x*r-p*i*u+e*x*u+h*i*m-e*f*m)*I,t[10]=(a*x*r-p*o*r+p*i*c-e*x*c-a*i*m+e*o*m)*I,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*u-e*o*u)*I,t[12]=b*I,t[13]=(h*x*s-p*f*s+p*i*d-e*x*d-h*i*g+e*f*g)*I,t[14]=(p*o*s-a*x*s-p*i*l+e*x*l+a*i*g-e*o*g)*I,t[15]=(a*f*s-h*o*s+h*i*l-e*f*l-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,p=r*f,x=a*h,g=a*f,m=o*f,v=l*c,_=l*h,y=l*f,b=i.x,M=i.y,I=i.z;return s[0]=(1-(x+m))*b,s[1]=(u+y)*b,s[2]=(p-_)*b,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+m))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+_)*I,s[9]=(g-v)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=lr.set(s[0],s[1],s[2]).length(),a=lr.set(s[4],s[5],s[6]).length(),o=lr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],oi.copy(this);let c=1/r,h=1/a,f=1/o;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=f,oi.elements[9]*=f,oi.elements[10]*=f,e.setFromRotationMatrix(oi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===li)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Mo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=li,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===li)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Mo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},lr=new k,oi=new jt,jp=new k(0,0,0),Kp=new k(1,1,1),rs=new k,ua=new k,In=new k,Mu=new jt,Su=new hi,bn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Mu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Su.setFromEuler(this),this.setFromQuaternion(Su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,wu=new k,hr=new hi,Bi=new jt,fa=new k,ao=new k,tm=new k,em=new hi,Tu=new k(1,0,0),Au=new k(0,1,0),Eu=new k(0,0,1),Cu={type:"added"},nm={type:"removed"},ur={type:"childadded",child:null},Dl={type:"childremoved",child:null},Ce=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=_i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new bn,i=new hi,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new jt},normalMatrix:{value:new te}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Tu,t)}rotateY(t){return this.rotateOnAxis(Au,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return wu.copy(t).applyQuaternion(this.quaternion),this.position.add(wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Tu,t)}translateY(t){return this.translateOnAxis(Au,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(ao,fa,this.up):Bi.lookAt(fa,ao,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Bi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cu),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nm),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cu),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,t,tm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new k(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new k,Oi=new k,Ul=new k,ki=new k,fr=new k,dr=new k,Ru=new k,Nl=new k,Fl=new k,Bl=new k,Ol=new ee,kl=new ee,zl=new ee,zi=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ai.subVectors(t,e),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ai.subVectors(s,e),Oi.subVectors(i,e),Ul.subVectors(t,e);let a=ai.dot(ai),o=ai.dot(Oi),l=ai.dot(Ul),c=Oi.dot(Oi),h=Oi.dot(Ul),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(a,ki.y),l.addScaledVector(o,ki.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Ol.setScalar(0),kl.setScalar(0),zl.setScalar(0),Ol.fromBufferAttribute(t,e),kl.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ol,r.x),a.addScaledVector(kl,r.y),a.addScaledVector(zl,r.z),a}static isFrontFacing(t,e,i,s){return ai.subVectors(i,e),Oi.subVectors(t,e),ai.cross(Oi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ai.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ai.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,i),dr.subVectors(r,i),Nl.subVectors(t,i);let l=fr.dot(Nl),c=dr.dot(Nl);if(l<=0&&c<=0)return e.copy(i);Fl.subVectors(t,s);let h=fr.dot(Fl),f=dr.dot(Fl);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(fr,a);Bl.subVectors(t,r);let u=fr.dot(Bl),p=dr.dot(Bl);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(dr,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return Ru.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Ru,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(fr,a).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},da={h:0,s:0,l:0};function Vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ae.workingColorSpace){if(t=Sh(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Vl(a,r,t+1/3),this.g=Vl(a,r,t),this.b=Vl(a,r,t-1/3)}return ae.colorSpaceToWorking(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=Gf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ae.workingToColorSpace(an.copy(this),t),Math.round(ie(an.r*255,0,255))*65536+Math.round(ie(an.g*255,0,255))*256+Math.round(ie(an.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Ke){ae.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(da);let i=xo(os.h,da.h,e),s=xo(os.s,da.s,e),r=xo(os.l,da.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ft;Ft.NAMES=Gf;var im=0,di=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=_i(),this.name="",this.type="Material",this.blending=Rs,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=Ua,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Da&&(i.blendSrc=this.blendSrc),this.blendDst!==Ua&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ge=class extends di{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ve=new k,pa=new Mt,sm=0,Se=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ba,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)pa.fromBufferAttribute(this,e),pa.applyMatrix3(t),this.setXY(e,pa.x,pa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ba&&(t.usage=this.usage),t}};var Ds=class extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var To=class extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}},rm=0,Wn=new jt,Gl=new Ce,pr=new k,Pn=new ui,co=new ui,$e=new k,le=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=_i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?To:Ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new te().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,i){return Wn.makeTranslation(t,e,i),this.applyMatrix4(Wn),this}scale(t,e,i){return Wn.makeScale(t,e,i),this.applyMatrix4(Wn),this}lookAt(t){return Gl.lookAt(t),Gl.updateMatrix(),this.applyMatrix4(Gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];co.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Pn.min,co.min),Pn.expandByPoint($e),$e.addVectors(Pn.max,co.max),Pn.expandByPoint($e)):(Pn.expandByPoint(co.min),Pn.expandByPoint(co.max))}Pn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(pr.fromBufferAttribute(t,c),$e.add(pr)),s=Math.max(s,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new k,l[R]=new k;let c=new k,h=new k,f=new k,d=new Mt,u=new Mt,p=new Mt,x=new k,g=new k;function m(R,S,w){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,S),p.fromBufferAttribute(r,w),h.sub(c),f.sub(c),u.sub(d),p.sub(d);let O=1/(u.x*p.y-p.x*u.y);isFinite(O)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(O),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(O),o[R].add(x),o[S].add(x),o[w].add(x),l[R].add(g),l[S].add(g),l[w].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let R=0,S=v.length;R<S;++R){let w=v[R],O=w.start,C=w.count;for(let T=O,A=O+C;T<A;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let _=new k,y=new k,b=new k,M=new k;function I(R){b.fromBufferAttribute(s,R),M.copy(b);let S=o[R];_.copy(S),_.sub(b.multiplyScalar(b.dot(S))).normalize(),y.crossVectors(M,S);let O=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,O)}for(let R=0,S=v.length;R<S;++R){let w=v[R],O=w.start,C=w.count;for(let T=O,A=O+C;T<A;T+=3)I(t.getX(T+0)),I(t.getX(T+1)),I(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new Se(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Iu=new jt,As=new Ls,ma=new fi,Pu=new k,ga=new k,xa=new k,_a=new k,Hl=new k,va=new k,Lu=new k,ya=new k,Re=class extends Ce{constructor(t=new le,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Hl.fromBufferAttribute(f,t),a?va.addScaledVector(Hl,h):va.addScaledVector(Hl.sub(e),h))}e.add(va)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),As.copy(t.ray).recast(t.near),!(ma.containsPoint(As.origin)===!1&&(As.intersectSphere(ma,Pu)===null||As.origin.distanceToSquared(Pu)>(t.far-t.near)**2))&&(Iu.copy(r).invert(),As.copy(t.ray).applyMatrix4(Iu),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,As)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,b=_;y<b;y+=3){let M=o.getX(y),I=o.getX(y+1),R=o.getX(y+2);s=ba(this,m,t,i,c,h,f,M,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);s=ba(this,a,t,i,c,h,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],v=Math.max(g.start,u.start),_=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,b=_;y<b;y+=3){let M=y,I=y+1,R=y+2;s=ba(this,m,t,i,c,h,f,M,I,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let v=g,_=g+1,y=g+2;s=ba(this,a,t,i,c,h,f,v,_,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function om(n,t,e,i,s,r,a,o){let l;if(t.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ln,o),l===null)return null;ya.copy(o),ya.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:n}}function ba(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ga),n.getVertexPosition(l,xa),n.getVertexPosition(c,_a);let h=om(n,t,e,i,ga,xa,_a,Lu);if(h){let f=new k;zi.getBarycoord(Lu,ga,xa,_a,f),s&&(h.uv=zi.getInterpolatedAttribute(s,o,l,c,f,new Mt)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,f,new Mt)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};zi.getNormal(ga,xa,_a,d.normal),h.face=d,h.barycoord=f}return h}var he=class n extends le{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(f,2));function p(x,g,m,v,_,y,b,M,I,R,S){let w=y/I,O=b/R,C=y/2,T=b/2,A=M/2,L=I+1,P=R+1,B=0,N=0,z=new k;for(let G=0;G<P;G++){let Y=G*O-T;for(let J=0;J<L;J++){let ht=J*w-C;z[x]=ht*v,z[g]=Y*_,z[m]=A,c.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=M>0?1:-1,h.push(z.x,z.y,z.z),f.push(J/I),f.push(1-G/R),B+=1}}for(let G=0;G<R;G++)for(let Y=0;Y<I;Y++){let J=d+Y+L*G,ht=d+Y+L*(G+1),Tt=d+(Y+1)+L*(G+1),Ct=d+(Y+1)+L*G;l.push(J,ht,Ct),l.push(ht,Tt,Ct),N+=6}o.addGroup(u,N,S),u+=N,d+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Xs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=Xs(n[e]);for(let s in i)t[s]=i[s]}return t}function am(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Th(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var nl={clone:Xs,merge:fn},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xe=class extends di{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Ao=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new k,Du=new Mt,Uu=new Mt,We=class extends Ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Tr*2*Math.atan(Math.tan(go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Uu),e.subVectors(Uu,Du)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},mr=-90,gr=1,Va=class extends Ce{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(mr,gr,t,e);s.layers=this.layers,this.add(s);let r=new We(mr,gr,t,e);r.layers=this.layers,this.add(r);let a=new We(mr,gr,t,e);a.layers=this.layers,this.add(a);let o=new We(mr,gr,t,e);o.layers=this.layers,this.add(o);let l=new We(mr,gr,t,e);l.layers=this.layers,this.add(l);let c=new We(mr,gr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Mo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Eo=class extends Qe{constructor(t=[],e=Hs,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Eo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new Xe({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:Yi});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===ds&&(e.minFilter=gn),new Va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Vi=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},hm={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Vi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var Us=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ns=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Co=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ba,this.updateRanges=[],this.version=0,this.uuid=_i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=_i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new k,Ir=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ci(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=xe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ci(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ci(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ci(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ci(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),i=xe(i,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ls=class extends di{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},xr,lo=new k,_r=new k,vr=new k,yr=new Mt,ho=new Mt,Hf=new jt,Ma=new k,uo=new k,Sa=new k,Nu=new Mt,Wl=new Mt,Fu=new Mt,Fs=class extends Ce{constructor(t=new ls){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Co(e,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new Ir(i,3,0,!1)),xr.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=xr,this.material=t,this.center=new Mt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),Hf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-vr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;wa(Ma.set(-.5,-.5,0),vr,a,_r,s,r),wa(uo.set(.5,-.5,0),vr,a,_r,s,r),wa(Sa.set(.5,.5,0),vr,a,_r,s,r),Nu.set(0,0),Wl.set(1,0),Fu.set(1,1);let o=t.ray.intersectTriangle(Ma,uo,Sa,!1,lo);if(o===null&&(wa(uo.set(-.5,.5,0),vr,a,_r,s,r),Wl.set(0,1),o=t.ray.intersectTriangle(Ma,Sa,uo,!1,lo),o===null))return;let l=t.ray.origin.distanceTo(lo);l<t.near||l>t.far||e.push({distance:l,point:lo.clone(),uv:zi.getInterpolation(lo,Ma,uo,Sa,Nu,Wl,Fu,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function wa(n,t,e,i,s,r){yr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(ho.x=r*yr.x-s*yr.y,ho.y=s*yr.x+r*yr.y):ho.copy(yr),n.copy(t),n.x+=ho.x,n.y+=ho.y,n.applyMatrix4(Hf)}var Bu=new k,Ou=new ee,ku=new ee,um=new k,zu=new jt,Ta=new k,Xl=new fi,Vu=new jt,ql=new Ls,vi=class extends Re{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ql,this.bindMatrix=new jt,this.bindMatrixInverse=new jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ta),this.boundingBox.expandByPoint(Ta)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Ta),this.boundingSphere.expandByPoint(Ta)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(s),t.ray.intersectsSphere(Xl)!==!1&&(Vu.copy(s).invert(),ql.copy(t.ray).applyMatrix4(Vu),!(this.boundingBox!==null&&ql.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ql)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ee,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ql?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Ou.fromBufferAttribute(s.attributes.skinIndex,t),ku.fromBufferAttribute(s.attributes.skinWeight,t),Bu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=ku.getComponent(r);if(a!==0){let o=Ou.getComponent(r);zu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(um.copy(Bu).applyMatrix4(zu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},ln=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bs=class extends Qe{constructor(t=null,e=1,i=1,s,r,a,o,l,c=cn,h=cn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Gu=new jt,fm=new jt,Wi=class n{constructor(t=[],e=[]){this.uuid=_i(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new jt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:fm;Gu.multiplyMatrices(o,e[r]),Gu.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Bs(e,t,t,Nn,$n);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new ln),this.bones.push(a),this.boneInverses.push(new jt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},Pr=class extends Se{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},br=new jt,Hu=new jt,Aa=[],Wu=new ui,dm=new jt,fo=new Re,po=new fi,Xi=class extends Re{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Pr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,dm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),Wu.copy(t.boundingBox).applyMatrix4(br),this.boundingBox.union(Wu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,br),po.copy(t.boundingSphere).applyMatrix4(br),this.boundingSphere.union(po)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),t.ray.intersectsSphere(po)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,br),Hu.multiplyMatrices(i,br),fo.matrixWorld=Hu,fo.raycast(t,Aa);for(let a=0,o=Aa.length;a<o;a++){let l=Aa[a];l.instanceId=r,l.object=this,e.push(l)}Aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Pr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bs(new Float32Array(s*this.count),s,this.count,Mc,$n));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Yl=new k,pm=new k,mm=new te,Xn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yl.subVectors(i,e).cross(pm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||mm.getNormalMatrix(t),s=this.coplanarPoint(Yl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Es=new fi,gm=new Mt(.5,.5),Ea=new k,Lr=class{constructor(t=new Xn,e=new Xn,i=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],v=r[12],_=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,u-h,m-p,b-v).normalize(),s[1].setComponents(c+a,u+h,m+p,b+v).normalize(),s[2].setComponents(c+o,u+f,m+x,b+_).normalize(),s[3].setComponents(c-o,u-f,m-x,b-_).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,u-d,m-g,b-y).normalize();else if(s[4].setComponents(c-l,u-d,m-g,b-y).normalize(),e===li)s[5].setComponents(c+l,u+d,m+g,b+y).normalize();else if(e===Mo)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=gm.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ea.x=s.normal.x>0?t.max.x:t.min.x,Ea.y=s.normal.y>0?t.max.y:t.min.y,Ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var hs=class extends di{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xu=new jt,sh=new Ls,Ca=new fi,Ra=new k,Os=class extends Ce{constructor(t=new le,e=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(s),Ca.radius+=r,t.ray.intersectsSphere(Ca)===!1)return;Xu.copy(s).invert(),sh.copy(t.ray).applyMatrix4(Xu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=d,x=u;p<x;p++){let g=c.getX(p);Ra.fromBufferAttribute(f,g),qu(Ra,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,x=u;p<x;p++)Ra.fromBufferAttribute(f,p),qu(Ra,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qu(n,t,e,i,s,r,a){let o=sh.distanceSqToPoint(n);if(o<e){let l=new k;sh.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ro=class extends Qe{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ks=class extends Qe{constructor(t,e,i=ps,s,r,a,o=cn,l=cn,c,h=wr,f=1){if(h!==wr&&h!==Vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Er(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Io=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var hn=class n extends le{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,h=new Mt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class n extends le{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],g=i/2,m=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(u,2));function v(){let y=new k,b=new k,M=0,I=(e-t)/i;for(let R=0;R<=r;R++){let S=[],w=R/r,O=w*(e-t)+t;for(let C=0;C<=s;C++){let T=C/s,A=T*l+o,L=Math.sin(A),P=Math.cos(A);b.x=O*L,b.y=-w*i+g,b.z=O*P,f.push(b.x,b.y,b.z),y.set(L,I,P).normalize(),d.push(y.x,y.y,y.z),u.push(T,1-w),S.push(p++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let w=x[S][R],O=x[S+1][R],C=x[S+1][R+1],T=x[S][R+1];(t>0||S!==0)&&(h.push(w,O,T),M+=3),(e>0||S!==r-1)&&(h.push(O,C,T),M+=3)}c.addGroup(m,M,0),m+=M}function _(y){let b=p,M=new Mt,I=new k,R=0,S=y===!0?t:e,w=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*w,0),d.push(0,w,0),u.push(.5,.5),p++;let O=p;for(let C=0;C<=s;C++){let A=C/s*l+o,L=Math.cos(A),P=Math.sin(A);I.x=S*P,I.y=g*w,I.z=S*L,f.push(I.x,I.y,I.z),d.push(0,w,0),M.x=L*.5+.5,M.y=P*.5*w+.5,u.push(M.x,M.y),p++}for(let C=0;C<s;C++){let T=b+C,A=O+C;y===!0?h.push(A,A+1,T):h.push(A+1,A,T),R+=3}c.addGroup(m,R,y===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ha=class n extends le{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new k,y=new k,b=new k;for(let M=0;M<e.length;M+=3)u(e[M+0],_),u(e[M+1],y),u(e[M+2],b),l(_,y,b,v)}function l(v,_,y,b){let M=b+1,I=[];for(let R=0;R<=M;R++){I[R]=[];let S=v.clone().lerp(y,R/M),w=_.clone().lerp(y,R/M),O=M-R;for(let C=0;C<=O;C++)C===0&&R===M?I[R][C]=S:I[R][C]=S.clone().lerp(w,C/O)}for(let R=0;R<M;R++)for(let S=0;S<2*(M-R)-1;S++){let w=Math.floor(S/2);S%2===0?(d(I[R][w+1]),d(I[R+1][w]),d(I[R][w])):(d(I[R][w+1]),d(I[R+1][w+1]),d(I[R+1][w]))}}function c(v){let _=new k;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new k;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=g(v)/2/Math.PI+.5,b=m(v)/Math.PI+.5;a.push(y,1-b)}p(),f()}function f(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],b=a[v+4],M=Math.max(_,y,b),I=Math.min(_,y,b);M>.9&&I<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function p(){let v=new k,_=new k,y=new k,b=new k,M=new Mt,I=new Mt,R=new Mt;for(let S=0,w=0;S<r.length;S+=9,w+=6){v.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),M.set(a[w+0],a[w+1]),I.set(a[w+2],a[w+3]),R.set(a[w+4],a[w+5]),b.copy(v).add(_).add(y).divideScalar(3);let O=g(b);x(M,w+0,v,O),x(I,w+2,_,O),x(R,w+4,y,O)}}function x(v,_,y,b){b<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function m(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Mt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,l=new jt;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ie(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ie(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Po=class extends qn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wa=class extends Po{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ah(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Ia=new k,Zl=new Ah,Jl=new Ah,$l=new Ah,Xa=class extends qn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ia.subVectors(s[0],s[1]).add(s[0]),c=Ia);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ia),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Zl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,x,g),Jl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,x,g),$l.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Jl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),$l.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(Zl.calc(l),Jl.calc(l),$l.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function xm(n,t){let e=1-n;return e*e*t}function _m(n,t){return 2*(1-n)*n*t}function vm(n,t){return n*n*t}function _o(n,t,e,i){return xm(n,t)+_m(n,e)+vm(n,i)}function ym(n,t){let e=1-n;return e*e*e*t}function bm(n,t){let e=1-n;return 3*e*e*n*t}function Mm(n,t){return 3*(1-n)*n*n*t}function Sm(n,t){return n*n*n*t}function vo(n,t,e,i,s){return ym(n,t)+bm(n,e)+Mm(n,i)+Sm(n,s)}var qa=class extends qn{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vo(t,s.x,r.x,a.x,o.x),vo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends qn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(vo(t,s.x,r.x,a.x,o.x),vo(t,s.y,r.y,a.y,o.y),vo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends qn{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends qn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Dr=class extends qn{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(_o(t,s.x,r.x,a.x),_o(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qi=class extends qn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(_o(t,s.x,r.x,a.x),_o(t,s.y,r.y,a.y),_o(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$a=class extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Yu(o,l.x,c.x,h.x,f.x),Yu(o,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},wm=Object.freeze({__proto__:null,ArcCurve:Wa,CatmullRomCurve3:Xa,CubicBezierCurve:qa,CubicBezierCurve3:Ya,EllipseCurve:Po,LineCurve:Za,LineCurve3:Ja,QuadraticBezierCurve:Dr,QuadraticBezierCurve3:qi,SplineCurve:$a});var Lo=class n extends le{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ie(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new k,d=new Mt,u=new k,p=new k,x=new k,g=0,m=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-g,u.z=m*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[v+1].x-t[v].x,m=t[v+1].y-t[v].y,u.x=m*1,u.y=-g,u.z=m*0,p.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(p)}for(let v=0;v<=e;v++){let _=i+v*h*s,y=Math.sin(_),b=Math.cos(_);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*b,a.push(f.x,f.y,f.z),d.x=v/e,d.y=M/(t.length-1),o.push(d.x,d.y);let I=l[3*M+0]*y,R=l[3*M+1],S=l[3*M+0]*b;c.push(I,R,S)}}for(let v=0;v<e;v++)for(let _=0;_<t.length-1;_++){let y=_+v*t.length,b=y,M=y+t.length,I=y+t.length+1,R=y+1;r.push(b,M,R),r.push(I,R,M)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Yn=class n extends Ha{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Sn=class n extends le{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let v=m*d-a;for(let _=0;_<c;_++){let y=_*f-r;p.push(y,-v,0),x.push(0,0,1),g.push(_/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let v=0;v<o;v++){let _=v+c*m,y=v+c*(m+1),b=v+1+c*(m+1),M=v+1+c*m;u.push(_,y,M),u.push(y,b,M)}this.setIndex(u),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ur=class n extends le{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new k,d=new k,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let v=[],_=m/i,y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let b=0;b<=e;b++){let M=b/e;f.x=-t*Math.cos(s+M*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+M*r)*Math.sin(a+_*o),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(M+y,1-_),v.push(c++)}h.push(v)}for(let m=0;m<i;m++)for(let v=0;v<e;v++){let _=h[m][v+1],y=h[m][v],b=h[m+1][v],M=h[m+1][v+1];(m!==0||a>0)&&u.push(_,y,M),(m!==i-1||l<Math.PI)&&u.push(y,b,M)}this.setIndex(u),this.setAttribute("position",new Kt(p,3)),this.setAttribute("normal",new Kt(x,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Zn=class n extends le{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new k,f=new k,d=new k;for(let u=0;u<=i;u++)for(let p=0;p<=s;p++){let x=p/s*r,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(p/s),c.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=s;p++){let x=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,v=(s+1)*u+p;a.push(x,g,v),a.push(g,m,v)}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var zs=class n extends le{constructor(t=new qi(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Mt,h=new k,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(d,3)),this.setAttribute("uv",new Kt(u,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),v(),m()}function g(_){h=t.getPointAt(_/e,h);let y=a.normals[_],b=a.binormals[_];for(let M=0;M<=s;M++){let I=M/s*Math.PI*2,R=Math.sin(I),S=-Math.cos(I);l.x=S*y.x+R*b.x,l.y=S*y.y+R*b.y,l.z=S*y.z+R*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,f.push(o.x,o.y,o.z)}}function m(){for(let _=1;_<=e;_++)for(let y=1;y<=s;y++){let b=(s+1)*(_-1)+(y-1),M=(s+1)*_+(y-1),I=(s+1)*_+y,R=(s+1)*(_-1)+y;p.push(b,M,R),p.push(M,I,R)}}function v(){for(let _=0;_<=e;_++)for(let y=0;y<=s;y++)c.x=_/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new wm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var ve=class extends di{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ft(16777215),this.specular=new Ft(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var un=class extends di{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=el,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Bo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nr=class extends di{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends di{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Tm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Vs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ka=class extends Vs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:r=t,o=2*e-i;break;case nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:a=t,l=2*i-e;break;case nh:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,_=(-1-u)*g+(1.5+u)*x+.5*p,y=u*g-u*x;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+v*a[c+b]+_*a[l+b]+y*a[f+b];return r}},Qa=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},tc=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Dn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ka(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case yo:e=this.InterpolantFactoryMethodDiscrete;break;case Fa:e=this.InterpolantFactoryMethodLinear;break;case La:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return Fa;case this.InterpolantFactoryMethodSmooth:return La}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Tm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===La,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Fa;var us=class extends Dn{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=yo;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var ec=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};ec.prototype.ValueTypeName="color";var nc=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="number";var ic=class extends Vs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)hi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Do=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Dn{constructor(t,e,i){super(t,e,i)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=yo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var sc=class extends Dn{constructor(t,e,i,s){super(t,e,i,s)}};sc.prototype.ValueTypeName="vector";var rc=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wf=new rc,oc=class{constructor(t){this.manager=t!==void 0?t:Wf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Uo=class extends Fr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jl=new jt,Zu=new k,Ju=new k,ac=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Un,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zu),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),jl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var $u=new jt,mo=new k,Kl=new k,rh=class extends ac{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Mt(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),mo.setFromMatrixPosition(t.matrixWorld),i.position.copy(mo),Kl.copy(i.position),Kl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Kl),i.updateMatrixWorld(),s.makeTranslation(-mo.x,-mo.y,-mo.z),$u.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u,i.coordinateSystem,i.reversedDepth)}},No=class extends Fr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Gs=class extends Ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends ac{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Br=class extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new oh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var cc=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Eh="\\[\\]\\.:\\/",Am=new RegExp("["+Eh+"]","g"),Ch="[^"+Eh+"]",Em="[^"+Eh.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",Ch),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),Lm=new RegExp("^"+Cm+Rm+Im+Pm+"$"),Dm=["material","materials","bones","map"],ah=class{constructor(t,e,i){let s=i||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ee=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(t){let e=Lm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=ah;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f2=new Float32Array(1);var ju=new jt,Fo=class{constructor(t,e,i=0,s=1/0){this.ray=new Ls(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ju.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ju),this}intersectObject(t,e=!0,i=[]){return ch(t,this,i,e),i.sort(Ku),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ch(t[s],this,i,e);return i.sort(Ku),i}};function Ku(n,t){return n.distance-t.distance}function ch(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)ch(r[a],t,e,!0)}}function Rh(n,t,e,i){let s=Um(i);switch(e){case _h:return n*t;case Mc:return n*t/s.components*s.byteLength;case Sc:return n*t/s.components*s.byteLength;case yh:return n*t*2/s.components*s.byteLength;case wc:return n*t*2/s.components*s.byteLength;case vh:return n*t*3/s.components*s.byteLength;case Nn:return n*t*4/s.components*s.byteLength;case Tc:return n*t*4/s.components*s.byteLength;case zo:case Vo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Go:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ec:case Rc:return Math.max(n,16)*Math.max(t,8)/4;case Ac:case Cc:return Math.max(n,8)*Math.max(t,8)/2;case Ic:case Pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Dc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Bc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Oc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Wc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case qc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Yc:case Zc:case Jc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case $c:case jc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Kc:case Qc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Um(n){switch(n){case Un:case ph:return{byteLength:1,components:1};case kr:case mh:case bi:return{byteLength:2,components:1};case yc:case bc:return{byteLength:2,components:4};case ps:case vc:case $n:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function km(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,o),f.length===0)n.bufferSubData(c,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qm=`#ifdef USE_IRIDESCENCE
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
#endif`,t0=`#ifdef USE_BUMPMAP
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,c0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,h0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u0=`vec3 transformedNormal = objectNormal;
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
#endif`,f0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g0="gl_FragColor = linearToOutputTexel( gl_FragColor );",x0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_0=`#ifdef USE_ENVMAP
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
#endif`,v0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M0=`#ifdef USE_ENVMAP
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
#endif`,S0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E0=`#ifdef USE_GRADIENTMAP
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
}`,C0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P0=`uniform bool receiveShadow;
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
#endif`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B0=`PhysicalMaterial material;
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
#endif`,O0=`struct PhysicalMaterial {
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
}`,k0=`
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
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
#endif`,V0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J0=`#if defined( USE_POINTS_UV )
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
#endif`,$0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,K0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Q0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`#ifdef USE_MORPHTARGETS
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
#endif`,n1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,r1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,c1=`#ifdef USE_NORMALMAP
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
#endif`,l1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,p1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w1=`float getShadowMask() {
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
}`,T1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A1=`#ifdef USE_SKINNING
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
#endif`,E1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C1=`#ifdef USE_SKINNING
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
#endif`,R1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,L1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D1=`#ifdef USE_TRANSMISSION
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
#endif`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,N1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z1=`uniform sampler2D t2D;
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
}`,V1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`#include <common>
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
}`,q1=`#if DEPTH_PACKING == 3200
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
}`,Y1=`#define DISTANCE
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
}`,Z1=`#define DISTANCE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,Q1=`#include <common>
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
}`,tg=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define MATCAP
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
}`,sg=`#define MATCAP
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
}`,rg=`#define NORMAL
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
}`,og=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,cg=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,hg=`#define STANDARD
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
}`,ug=`#define TOON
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
}`,fg=`#define TOON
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
}`,dg=`uniform float size;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 color;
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
}`,xg=`uniform float rotation;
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
}`,_g=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:zm,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:jm,bsdfs:Km,iridescence_fragment:Qm,bumpmap_pars_fragment:t0,clipping_planes_fragment:e0,clipping_planes_pars_fragment:n0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:s0,color_fragment:r0,color_pars_fragment:o0,color_pars_vertex:a0,color_vertex:c0,common:l0,cube_uv_reflection_fragment:h0,defaultnormal_vertex:u0,displacementmap_pars_vertex:f0,displacementmap_vertex:d0,emissivemap_fragment:p0,emissivemap_pars_fragment:m0,colorspace_fragment:g0,colorspace_pars_fragment:x0,envmap_fragment:_0,envmap_common_pars_fragment:v0,envmap_pars_fragment:y0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:L0,envmap_vertex:M0,fog_vertex:S0,fog_pars_vertex:w0,fog_fragment:T0,fog_pars_fragment:A0,gradientmap_pars_fragment:E0,lightmap_pars_fragment:C0,lights_lambert_fragment:R0,lights_lambert_pars_fragment:I0,lights_pars_begin:P0,lights_toon_fragment:D0,lights_toon_pars_fragment:U0,lights_phong_fragment:N0,lights_phong_pars_fragment:F0,lights_physical_fragment:B0,lights_physical_pars_fragment:O0,lights_fragment_begin:k0,lights_fragment_maps:z0,lights_fragment_end:V0,logdepthbuf_fragment:G0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:W0,logdepthbuf_vertex:X0,map_fragment:q0,map_pars_fragment:Y0,map_particle_fragment:Z0,map_particle_pars_fragment:J0,metalnessmap_fragment:$0,metalnessmap_pars_fragment:j0,morphinstance_vertex:K0,morphcolor_vertex:Q0,morphnormal_vertex:t1,morphtarget_pars_vertex:e1,morphtarget_vertex:n1,normal_fragment_begin:i1,normal_fragment_maps:s1,normal_pars_fragment:r1,normal_pars_vertex:o1,normal_vertex:a1,normalmap_pars_fragment:c1,clearcoat_normal_fragment_begin:l1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:u1,iridescence_pars_fragment:f1,opaque_fragment:d1,packing:p1,premultiplied_alpha_fragment:m1,project_vertex:g1,dithering_fragment:x1,dithering_pars_fragment:_1,roughnessmap_fragment:v1,roughnessmap_pars_fragment:y1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:M1,shadowmap_vertex:S1,shadowmask_pars_fragment:w1,skinbase_vertex:T1,skinning_pars_vertex:A1,skinning_vertex:E1,skinnormal_vertex:C1,specularmap_fragment:R1,specularmap_pars_fragment:I1,tonemapping_fragment:P1,tonemapping_pars_fragment:L1,transmission_fragment:D1,transmission_pars_fragment:U1,uv_pars_fragment:N1,uv_pars_vertex:F1,uv_vertex:B1,worldpos_vertex:O1,background_vert:k1,background_frag:z1,backgroundCube_vert:V1,backgroundCube_frag:G1,cube_vert:H1,cube_frag:W1,depth_vert:X1,depth_frag:q1,distanceRGBA_vert:Y1,distanceRGBA_frag:Z1,equirect_vert:J1,equirect_frag:$1,linedashed_vert:j1,linedashed_frag:K1,meshbasic_vert:Q1,meshbasic_frag:tg,meshlambert_vert:eg,meshlambert_frag:ng,meshmatcap_vert:ig,meshmatcap_frag:sg,meshnormal_vert:rg,meshnormal_frag:og,meshphong_vert:ag,meshphong_frag:cg,meshphysical_vert:lg,meshphysical_frag:hg,meshtoon_vert:ug,meshtoon_frag:fg,points_vert:dg,points_frag:pg,shadow_vert:mg,shadow_frag:gg,sprite_vert:xg,sprite_frag:_g},It={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Mi={basic:{uniforms:fn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:fn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:fn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:fn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:fn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Ft(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:fn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:fn([It.points,It.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:fn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:fn([It.common,It.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:fn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:fn([It.sprite,It.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:fn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:fn([It.lights,It.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Mi.physical={uniforms:fn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var il={r:0,b:0,g:0},qs=new bn,vg=new jt;function yg(n,t,e,i,s,r,a){let o=new Ft(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function p(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?e:t).get(y)),y}function x(_){let y=!1,b=p(_);b===null?m(o,l):b&&b.isColor&&(m(b,1),y=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,y){let b=p(y);b&&(b.isCubeTexture||b.mapping===Oo)?(h===void 0&&(h=new Re(new he(1,1,1),new Xe({name:"BackgroundCubeMaterial",uniforms:Xs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qs.copy(y.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(qs)),h.material.toneMapped=ae.getTransfer(b.colorSpace)!==_e,(f!==b||d!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Re(new Sn(2,2),new Xe({name:"BackgroundMaterial",uniforms:Xs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ae.getTransfer(b.colorSpace)!==_e,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(il,Th(n)),i.buffers.color.setClear(il.r,il.g,il.b,y,a)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,y=1){o.set(_),l=y,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:x,addToRenderList:g,dispose:v}}function bg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(w,O,C,T,A){let L=!1,P=f(T,C,O);r!==P&&(r=P,c(r.object)),L=u(w,T,C,A),L&&p(w,T,C,A),A!==null&&t.update(A,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,y(w,O,C,T),A!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function f(w,O,C){let T=C.wireframe===!0,A=i[w.id];A===void 0&&(A={},i[w.id]=A);let L=A[O.id];L===void 0&&(L={},A[O.id]=L);let P=L[T];return P===void 0&&(P=d(l()),L[T]=P),P}function d(w){let O=[],C=[],T=[];for(let A=0;A<e;A++)O[A]=0,C[A]=0,T[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:C,attributeDivisors:T,object:w,attributes:{},index:null}}function u(w,O,C,T){let A=r.attributes,L=O.attributes,P=0,B=C.getAttributes();for(let N in B)if(B[N].location>=0){let G=A[N],Y=L[N];if(Y===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(Y=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(Y=w.instanceColor)),G===void 0||G.attribute!==Y||Y&&G.data!==Y.data)return!0;P++}return r.attributesNum!==P||r.index!==T}function p(w,O,C,T){let A={},L=O.attributes,P=0,B=C.getAttributes();for(let N in B)if(B[N].location>=0){let G=L[N];G===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(G=w.instanceColor));let Y={};Y.attribute=G,G&&G.data&&(Y.data=G.data),A[N]=Y,P++}r.attributes=A,r.attributesNum=P,r.index=T}function x(){let w=r.newAttributes;for(let O=0,C=w.length;O<C;O++)w[O]=0}function g(w){m(w,0)}function m(w,O){let C=r.newAttributes,T=r.enabledAttributes,A=r.attributeDivisors;C[w]=1,T[w]===0&&(n.enableVertexAttribArray(w),T[w]=1),A[w]!==O&&(n.vertexAttribDivisor(w,O),A[w]=O)}function v(){let w=r.newAttributes,O=r.enabledAttributes;for(let C=0,T=O.length;C<T;C++)O[C]!==w[C]&&(n.disableVertexAttribArray(C),O[C]=0)}function _(w,O,C,T,A,L,P){P===!0?n.vertexAttribIPointer(w,O,C,A,L):n.vertexAttribPointer(w,O,C,T,A,L)}function y(w,O,C,T){x();let A=T.attributes,L=C.getAttributes(),P=O.defaultAttributeValues;for(let B in L){let N=L[B];if(N.location>=0){let z=A[B];if(z===void 0&&(B==="instanceMatrix"&&w.instanceMatrix&&(z=w.instanceMatrix),B==="instanceColor"&&w.instanceColor&&(z=w.instanceColor)),z!==void 0){let G=z.normalized,Y=z.itemSize,J=t.get(z);if(J===void 0)continue;let ht=J.buffer,Tt=J.type,Ct=J.bytesPerElement,Z=Tt===n.INT||Tt===n.UNSIGNED_INT||z.gpuType===vc;if(z.isInterleavedBufferAttribute){let j=z.data,H=j.stride,tt=z.offset;if(j.isInstancedInterleavedBuffer){for(let it=0;it<N.locationSize;it++)m(N.location+it,j.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let it=0;it<N.locationSize;it++)g(N.location+it);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let it=0;it<N.locationSize;it++)_(N.location+it,Y/N.locationSize,Tt,G,H*Ct,(tt+Y/N.locationSize*it)*Ct,Z)}else{if(z.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)m(N.location+j,z.meshPerAttribute);w.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let j=0;j<N.locationSize;j++)g(N.location+j);n.bindBuffer(n.ARRAY_BUFFER,ht);for(let j=0;j<N.locationSize;j++)_(N.location+j,Y/N.locationSize,Tt,G,Y*Ct,Y/N.locationSize*j*Ct,Z)}}else if(P!==void 0){let G=P[B];if(G!==void 0)switch(G.length){case 2:n.vertexAttrib2fv(N.location,G);break;case 3:n.vertexAttrib3fv(N.location,G);break;case 4:n.vertexAttrib4fv(N.location,G);break;default:n.vertexAttrib1fv(N.location,G)}}}}v()}function b(){R();for(let w in i){let O=i[w];for(let C in O){let T=O[C];for(let A in T)h(T[A].object),delete T[A];delete O[C]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let O=i[w.id];for(let C in O){let T=O[C];for(let A in T)h(T[A].object),delete T[A];delete O[C]}delete i[w.id]}function I(w){for(let O in i){let C=i[O];if(C[w.id]===void 0)continue;let T=C[w.id];for(let A in T)h(T[A].object),delete T[A];delete C[w.id]}}function R(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function Mg(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(n.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,i,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<c.length;p++)a(c[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Nn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let R=I===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Un&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==$n&&!R)}function l(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:b,maxSamples:M}}function wg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Xn,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,_=v*4,y=m.clippingState||null;l.value=y,y=h(p,d,_,u);for(let b=0;b!==_;++b)y[b]=e[b];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,y=u;_!==x;++_,y+=4)a.copy(f[_]).applyMatrix4(v,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Tg(n){let t=new WeakMap;function e(a,o){return o===gc?a.mapping=Hs:o===xc&&(a.mapping=Ws),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===gc||o===xc)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ga(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Hr=4,Xf=[.125,.215,.35,.446,.526,.582],Js=20,Ih=new Gs,qf=new Ft,Ph=null,Lh=0,Dh=0,Uh=!1,Zs=(1+Math.sqrt(5))/2,Gr=1/Zs,Yf=[new k(-Zs,Gr,0),new k(Zs,Gr,0),new k(-Gr,0,Zs),new k(Gr,0,Zs),new k(0,Zs,-Gr),new k(0,Zs,Gr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Ag=new k,ol=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ag}=r;Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ph,Lh,Dh),this._renderer.xr.enabled=Uh,t.scissorTest=!1,sl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ph=this._renderer.getRenderTarget(),Lh=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:bi,format:Nn,colorSpace:Ps,depthBuffer:!1},s=Zf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Eg(r)),this._blurMaterial=Cg(r,t,e)}return s}_compileMaterial(t){let e=new Re(this._lodPlanes[0],t);this._renderer.compile(e,Ih)}_sceneToCubeUV(t,e,i,s,r){let l=new We(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(qf),f.toneMapping=Zi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Ge({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),g=new Re(new he,x),m=!1,v=t.background;v?v.isColor&&(x.color.copy(v),t.background=null,m=!0):(x.color.copy(qf),m=!0);for(let _=0;_<6;_++){let y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[_],r.y,r.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[_],r.z)):(l.up.set(0,c[_],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[_]));let b=this._cubeSize;sl(s,y*b,_>2?b:0,b,b),f.setRenderTarget(s),m&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Hs||t.mapping===Ws;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;sl(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Ih)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yf[(s-r-1)%Yf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Re(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Js-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):Js;g>Js&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Js}`);let m=[],v=0;for(let I=0;I<Js;++I){let R=I/x,S=Math.exp(-R*R/2);m.push(S),I===0?v+=S:I<g&&(v+=2*S)}for(let I=0;I<m.length;I++)m[I]=m[I]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=p,d.mipInt.value=_-i;let y=this._sizeLods[s],b=3*y*(s>_-Hr?s-_+Hr:0),M=4*(this._cubeSize-y);sl(e,b,M,3*y,2*y),l.setRenderTarget(e),l.render(f,Ih)}};function Eg(n){let t=[],e=[],i=[],s=n,r=n-Hr+1+Xf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Hr?l=Xf[a-n+Hr-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,v=new Float32Array(x*p*u),_=new Float32Array(g*p*u),y=new Float32Array(m*p*u);for(let M=0;M<u;M++){let I=M%3*2/3-1,R=M>2?0:-1,S=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];v.set(S,x*p*M),_.set(d,g*p*M);let w=[M,M,M,M,M,M];y.set(w,m*p*M)}let b=new le;b.setAttribute("position",new Se(v,x)),b.setAttribute("uv",new Se(_,g)),b.setAttribute("faceIndex",new Se(y,m)),t.push(b),s>Hr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zf(n,t,e){let i=new yn(n,t,e);return i.texture.mapping=Oo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Cg(n,t,e){let i=new Float32Array(Js),s=new k(0,1,0);return new Xe({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Jf(){return new Xe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function $f(){return new Xe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function Rg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===gc||l===xc,h=l===Hs||l===Ws;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ol(n)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new ol(n)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Ig(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pg(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let v=u.array;x=u.version;for(let _=0,y=v.length;_<y;_+=3){let b=v[_+0],M=v[_+1],I=v[_+2];d.push(b,M,M,I,I,b)}}else if(p!==void 0){let v=p.array;x=p.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let b=_+0,M=_+1,I=_+2;d.push(b,M,M,I,I,b)}}else return;let g=new(wh(d)?To:Ds)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Lg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function f(d,u,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)c(d[m]/a,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,p);let m=0;for(let v=0;v<p;v++)m+=u[v]*x[v];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Dg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Ug(n,t,e){let i=new WeakMap,s=new ee;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let S=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;u===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let y=o.attributes.position.count*_,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*b*4*f),I=new wo(M,y,b,f);I.type=$n,I.needsUpdate=!0;let R=_*4;for(let w=0;w<f;w++){let O=g[w],C=m[w],T=v[w],A=y*b*4*w;for(let L=0;L<O.count;L++){let P=L*R;u===!0&&(s.fromBufferAttribute(O,L),M[A+P+0]=s.x,M[A+P+1]=s.y,M[A+P+2]=s.z,M[A+P+3]=0),p===!0&&(s.fromBufferAttribute(C,L),M[A+P+4]=s.x,M[A+P+5]=s.y,M[A+P+6]=s.z,M[A+P+7]=0),x===!0&&(s.fromBufferAttribute(T,L),M[A+P+8]=s.x,M[A+P+9]=s.y,M[A+P+10]=s.z,M[A+P+11]=T.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new Mt(y,b)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Ng(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var md=new Qe,jf=new ks(1,1),gd=new wo,xd=new za,_d=new Eo,Kf=[],Qf=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function Xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Kf[s];if(r===void 0&&(r=new Float32Array(s),Kf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function qe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ye(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=Qf[t];e===void 0&&(e=new Int32Array(t),Qf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2fv(this.addr,t),Ye(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;n.uniform3fv(this.addr,t),Ye(e,t)}}function kg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4fv(this.addr,t),Ye(e,t)}}function zg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;nd.set(i),n.uniformMatrix2fv(this.addr,!1,nd),Ye(e,i)}}function Vg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;ed.set(i),n.uniformMatrix3fv(this.addr,!1,ed),Ye(e,i)}}function Gg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(qe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(qe(e,i))return;td.set(i),n.uniformMatrix4fv(this.addr,!1,td),Ye(e,i)}}function Hg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Wg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2iv(this.addr,t),Ye(e,t)}}function Xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3iv(this.addr,t),Ye(e,t)}}function qg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4iv(this.addr,t),Ye(e,t)}}function Yg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Zg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;n.uniform2uiv(this.addr,t),Ye(e,t)}}function Jg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;n.uniform3uiv(this.addr,t),Ye(e,t)}}function $g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;n.uniform4uiv(this.addr,t),Ye(e,t)}}function jg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jf.compareFunction=bh,r=jf):r=md,e.setTexture2D(t||r,s)}function Kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xd,s)}function Qg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_d,s)}function tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gd,s)}function ex(n){switch(n){case 5126:return Fg;case 35664:return Bg;case 35665:return Og;case 35666:return kg;case 35674:return zg;case 35675:return Vg;case 35676:return Gg;case 5124:case 35670:return Hg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return tx}}function nx(n,t){n.uniform1fv(this.addr,t)}function ix(n,t){let e=Xr(t,this.size,2);n.uniform2fv(this.addr,e)}function sx(n,t){let e=Xr(t,this.size,3);n.uniform3fv(this.addr,e)}function rx(n,t){let e=Xr(t,this.size,4);n.uniform4fv(this.addr,e)}function ox(n,t){let e=Xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ax(n,t){let e=Xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cx(n,t){let e=Xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lx(n,t){n.uniform1iv(this.addr,t)}function hx(n,t){n.uniform2iv(this.addr,t)}function ux(n,t){n.uniform3iv(this.addr,t)}function fx(n,t){n.uniform4iv(this.addr,t)}function dx(n,t){n.uniform1uiv(this.addr,t)}function px(n,t){n.uniform2uiv(this.addr,t)}function mx(n,t){n.uniform3uiv(this.addr,t)}function gx(n,t){n.uniform4uiv(this.addr,t)}function xx(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||md,r[a])}function _x(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xd,r[a])}function vx(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_d,r[a])}function yx(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);qe(i,r)||(n.uniform1iv(this.addr,r),Ye(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gd,r[a])}function bx(n){switch(n){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ox;case 35675:return ax;case 35676:return cx;case 5124:case 35670:return lx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return fx;case 5125:return dx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}var Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ex(e.type)}},Bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bx(e.type)}},Oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Nh=/(\w+)(\])?(\[|\.)?/g;function id(n,t){n.seq.push(t),n.map[t.id]=t}function Mx(n,t,e){let i=n.name,s=i.length;for(Nh.lastIndex=0;;){let r=Nh.exec(i),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){id(e,c===void 0?new Fh(o,n,t):new Bh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Oh(o),id(e,f)),e=f}}}var Wr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Mx(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sx=37297,wx=0;function Tx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rd=new te;function Ax(n){ae._getMatrix(rd,ae.workingColorSpace,n);let t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case bo:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function od(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Tx(n.getShaderSource(t),o)}else return r}function Ex(n,t){let e=Ax(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cx(n,t){let e;switch(t){case Mf:e="Linear";break;case Sf:e="Reinhard";break;case wf:e="Cineon";break;case Tf:e="ACESFilmic";break;case Ef:e="AgX";break;case Cf:e="Neutral";break;case Af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new k;function Rx(){ae.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Px(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Lx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xo(n){return n!==""}function ad(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(n){return n.replace(Dx,Nx)}var Ux=new Map;function Nx(n,t){let e=ne[t];if(e===void 0){let i=Ux.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return kh(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ld(n){return n.replace(Fx,Bx)}function Bx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ox(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function kx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Hs:case Ws:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Vx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Bo:t="ENVMAP_BLENDING_MULTIPLY";break;case yf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function Gx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Hx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ox(e),c=kx(e),h=zx(e),f=Vx(e),d=Gx(e),u=Ix(e),p=Px(r),x=s.createProgram(),g,m,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(g=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?ne.tonemapping_pars_fragment:"",e.toneMapping!==Zi?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,Ex("linearToOutputTexel",e.outputColorSpace),Rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),a=kh(a),a=ad(a,e),a=cd(a,e),o=kh(o),o=ad(o,e),o=cd(o,e),a=ld(a),o=ld(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=v+g+a,y=v+m+o,b=sd(s,s.VERTEX_SHADER,_),M=sd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,b),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(O){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",T=s.getShaderInfoLog(b)||"",A=s.getShaderInfoLog(M)||"",L=C.trim(),P=T.trim(),B=A.trim(),N=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,b,M);else{let G=od(s,b,"vertex"),Y=od(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+L+`
`+G+`
`+Y)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||B==="")&&(z=!1);z&&(O.diagnostics={runnable:N,programLog:L,vertexShader:{log:P,prefix:g},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(M),R=new Wr(s,x),S=Lx(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let S;this.getAttributes=function(){return S===void 0&&I(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(x,Sx)),w},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=wx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var Wx=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Vh(t),e.set(t,i)),i}},Vh=class{constructor(t){this.id=Wx++,this.code=t,this.usedTimes=0}};function Xx(n,t,e,i,s,r,a){let o=new Cr,l=new zh,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,w,O,C,T){let A=C.fog,L=T.geometry,P=S.isMeshStandardMaterial?C.environment:null,B=(S.isMeshStandardMaterial?e:t).get(S.envMap||P),N=B&&B.mapping===Oo?B.image.height:null,z=p[S.type];S.precision!==null&&(u=s.getMaxPrecision(S.precision),u!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));let G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Y=G!==void 0?G.length:0,J=0;L.morphAttributes.position!==void 0&&(J=1),L.morphAttributes.normal!==void 0&&(J=2),L.morphAttributes.color!==void 0&&(J=3);let ht,Tt,Ct,Z;if(z){let Qt=Mi[z];ht=Qt.vertexShader,Tt=Qt.fragmentShader}else ht=S.vertexShader,Tt=S.fragmentShader,l.update(S),Ct=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let j=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),tt=T.isInstancedMesh===!0,it=T.isBatchedMesh===!0,pt=!!S.map,ot=!!S.matcap,U=!!B,gt=!!S.aoMap,rt=!!S.lightMap,st=!!S.bumpMap,nt=!!S.normalMap,Pt=!!S.displacementMap,lt=!!S.emissiveMap,mt=!!S.metalnessMap,St=!!S.roughnessMap,Lt=S.anisotropy>0,F=S.clearcoat>0,E=S.dispersion>0,W=S.iridescence>0,K=S.sheen>0,at=S.transmission>0,$=Lt&&!!S.anisotropyMap,Dt=F&&!!S.clearcoatMap,ft=F&&!!S.clearcoatNormalMap,bt=F&&!!S.clearcoatRoughnessMap,Rt=W&&!!S.iridescenceMap,xt=W&&!!S.iridescenceThicknessMap,Et=K&&!!S.sheenColorMap,Gt=K&&!!S.sheenRoughnessMap,Bt=!!S.specularMap,At=!!S.specularColorMap,Wt=!!S.specularIntensityMap,V=at&&!!S.transmissionMap,vt=at&&!!S.thicknessMap,wt=!!S.gradientMap,Nt=!!S.alphaMap,_t=S.alphaTest>0,ut=!!S.alphaHash,kt=!!S.extensions,Yt=Zi;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Yt=n.toneMapping);let Ht={shaderID:z,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:Tt,defines:S.defines,customVertexShaderID:Ct,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:it,batchingColor:it&&T._colorsTexture!==null,instancing:tt,instancingColor:tt&&T.instanceColor!==null,instancingMorph:tt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ps,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:ot,envMap:U,envMapMode:U&&B.mapping,envMapCubeUVHeight:N,aoMap:gt,lightMap:rt,bumpMap:st,normalMap:nt,displacementMap:d&&Pt,emissiveMap:lt,normalMapObjectSpace:nt&&S.normalMapType===Lf,normalMapTangentSpace:nt&&S.normalMapType===el,metalnessMap:mt,roughnessMap:St,anisotropy:Lt,anisotropyMap:$,clearcoat:F,clearcoatMap:Dt,clearcoatNormalMap:ft,clearcoatRoughnessMap:bt,dispersion:E,iridescence:W,iridescenceMap:Rt,iridescenceThicknessMap:xt,sheen:K,sheenColorMap:Et,sheenRoughnessMap:Gt,specularMap:Bt,specularColorMap:At,specularIntensityMap:Wt,transmission:at,transmissionMap:V,thicknessMap:vt,gradientMap:wt,opaque:S.transparent===!1&&S.blending===Rs&&S.alphaToCoverage===!1,alphaMap:Nt,alphaTest:_t,alphaHash:ut,combine:S.combine,mapUv:pt&&x(S.map.channel),aoMapUv:gt&&x(S.aoMap.channel),lightMapUv:rt&&x(S.lightMap.channel),bumpMapUv:st&&x(S.bumpMap.channel),normalMapUv:nt&&x(S.normalMap.channel),displacementMapUv:Pt&&x(S.displacementMap.channel),emissiveMapUv:lt&&x(S.emissiveMap.channel),metalnessMapUv:mt&&x(S.metalnessMap.channel),roughnessMapUv:St&&x(S.roughnessMap.channel),anisotropyMapUv:$&&x(S.anisotropyMap.channel),clearcoatMapUv:Dt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&x(S.sheenRoughnessMap.channel),specularMapUv:Bt&&x(S.specularMap.channel),specularColorMapUv:At&&x(S.specularColorMap.channel),specularIntensityMapUv:Wt&&x(S.specularIntensityMap.channel),transmissionMapUv:V&&x(S.transmissionMap.channel),thicknessMapUv:vt&&x(S.thicknessMap.channel),alphaMapUv:Nt&&x(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(nt||Lt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(pt||Nt),fog:!!A,useFog:S.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:T.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:J,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&O.length>0,shadowMapType:n.shadowMap.type,toneMapping:Yt,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&ae.getTransfer(S.map.colorSpace)===_e,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&ae.getTransfer(S.emissiveMap.colorSpace)===_e,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===je,flipSided:S.side===tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:kt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&S.extensions.multiDraw===!0||it)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function m(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let O in S.defines)w.push(O),w.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(v(w,S),_(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function v(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){let w=p[S.type],O;if(w){let C=Mi[w];O=nl.clone(C.uniforms)}else O=S.uniforms;return O}function b(S,w){let O;for(let C=0,T=h.length;C<T;C++){let A=h[C];if(A.cacheKey===w){O=A,++O.usedTimes;break}}return O===void 0&&(O=new Hx(n,w,S,r),h.push(O)),O}function M(S){if(--S.usedTimes===0){let w=h.indexOf(S);h[w]=h[h.length-1],h.pop(),S.destroy()}}function I(S){l.remove(S)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:I,programs:h,dispose:R}}function qx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ud(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function fd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,u,p,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function o(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function l(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,d){e.length>1&&e.sort(f||Yx),i.length>1&&i.sort(d||ud),s.length>1&&s.sort(d||ud)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Zx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new fd,n.set(i,[a])):s>=r.length?(a=new fd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ft};break;case"SpotLight":e={position:new k,direction:new k,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function $x(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var jx=0;function Kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qx(n){let t=new Jx,e=$x(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new jt,a=new jt;function o(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,v=0,_=0,y=0,b=0,M=0,I=0;c.sort(Kx);for(let S=0,w=c.length;S<w;S++){let O=c[S],C=O.color,T=O.intensity,A=O.distance,L=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=C.r*T,f+=C.g*T,d+=C.b*T;else if(O.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(O.sh.coefficients[P],T);I++}else if(O.isDirectionalLight){let P=t.get(O);if(P.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let B=O.shadow,N=e.get(O);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.directionalShadow[u]=N,i.directionalShadowMap[u]=L,i.directionalShadowMatrix[u]=O.shadow.matrix,v++}i.directional[u]=P,u++}else if(O.isSpotLight){let P=t.get(O);P.position.setFromMatrixPosition(O.matrixWorld),P.color.copy(C).multiplyScalar(T),P.distance=A,P.coneCos=Math.cos(O.angle),P.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),P.decay=O.decay,i.spot[x]=P;let B=O.shadow;if(O.map&&(i.spotLightMap[b]=O.map,b++,B.updateMatrices(O),O.castShadow&&M++),i.spotLightMatrix[x]=B.matrix,O.castShadow){let N=e.get(O);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,i.spotShadow[x]=N,i.spotShadowMap[x]=L,y++}x++}else if(O.isRectAreaLight){let P=t.get(O);P.color.copy(C).multiplyScalar(T),P.halfWidth.set(O.width*.5,0,0),P.halfHeight.set(0,O.height*.5,0),i.rectArea[g]=P,g++}else if(O.isPointLight){let P=t.get(O);if(P.color.copy(O.color).multiplyScalar(O.intensity),P.distance=O.distance,P.decay=O.decay,O.castShadow){let B=O.shadow,N=e.get(O);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,i.pointShadow[p]=N,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=O.shadow.matrix,_++}i.point[p]=P,p++}else if(O.isHemisphereLight){let P=t.get(O);P.skyColor.copy(O.color).multiplyScalar(T),P.groundColor.copy(O.groundColor).multiplyScalar(T),i.hemi[m]=P,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==u||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==v||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==b||R.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=I,R.directionalLength=u,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=v,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=b,R.numLightProbes=I,i.version=jx++)}function l(c,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,v=c.length;m<v;m++){let _=c[m];if(_.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(_.isSpotLight){let y=i.spot[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(_.isRectAreaLight){let y=i.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function dd(n){let t=new Qx(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function t_(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new dd(n),t.set(s,[o])):r>=a.length?(o=new dd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var e_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n_=`uniform sampler2D shadow_pass;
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
}`;function i_(n,t,e){let i=new Lr,s=new Mt,r=new Mt,a=new ee,o=new Nr({depthPacking:tl}),l=new ja,c={},h=e.maxTextureSize,f={[Ln]:tn,[tn]:Ln,[je]:je},d=new Xe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:e_,fragmentShader:n_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new le;p.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Re(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let m=this.type;this.render=function(M,I,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),C=n.state;C.setBlending(Yi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=m!==yi&&this.type===yi,A=m===yi&&this.type!==yi;for(let L=0,P=M.length;L<P;L++){let B=M[L],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let z=N.getFrameExtents();if(s.multiply(z),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,N.mapSize.y=r.y)),N.map===null||T===!0||A===!0){let Y=this.type!==yi?{minFilter:cn,magFilter:cn}:{};N.map!==null&&N.map.dispose(),N.map=new yn(s.x,s.y,Y),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let G=N.getViewportCount();for(let Y=0;Y<G;Y++){let J=N.getViewport(Y);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),C.viewport(a),N.updateMatrices(B,Y),i=N.getFrustum(),y(I,R,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===yi&&v(N,R),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,w,O)};function v(M,I){let R=t.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new yn(s.x,s.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(I,null,R,d,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(I,null,R,u,x,null)}function _(M,I,R,S){let w=null,O=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)w=O;else if(w=R.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let C=w.uuid,T=I.uuid,A=c[C];A===void 0&&(A={},c[C]=A);let L=A[T];L===void 0&&(L=w.clone(),A[T]=L,I.addEventListener("dispose",b)),w=L}if(w.visible=I.visible,w.wireframe=I.wireframe,S===yi?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:f[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=n.properties.get(w);C.light=R}return w}function y(M,I,R,S,w){if(M.visible===!1)return;if(M.layers.test(I.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===yi)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let T=t.update(M),A=M.material;if(Array.isArray(A)){let L=T.groups;for(let P=0,B=L.length;P<B;P++){let N=L[P],z=A[N.materialIndex];if(z&&z.visible){let G=_(M,z,S,w);M.onBeforeShadow(n,M,I,R,T,G,N),n.renderBufferDirect(R,null,T,G,M,N),M.onAfterShadow(n,M,I,R,T,G,N)}}}else if(A.visible){let L=_(M,A,S,w);M.onBeforeShadow(n,M,I,R,T,L,null),n.renderBufferDirect(R,null,T,L,M,null),M.onAfterShadow(n,M,I,R,T,L,null)}}let C=M.children;for(let T=0,A=C.length;T<A;T++)y(C[T],I,R,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let R in c){let S=c[R],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var s_={[hc]:uc,[fc]:Or,[dc]:mc,[Is]:pc,[uc]:hc,[Or]:fc,[mc]:dc,[pc]:Is};function r_(n,t){function e(){let V=!1,vt=new ee,wt=null,Nt=new ee(0,0,0,0);return{setMask:function(_t){wt!==_t&&!V&&(n.colorMask(_t,_t,_t,_t),wt=_t)},setLocked:function(_t){V=_t},setClear:function(_t,ut,kt,Yt,Ht){Ht===!0&&(_t*=Yt,ut*=Yt,kt*=Yt),vt.set(_t,ut,kt,Yt),Nt.equals(vt)===!1&&(n.clearColor(_t,ut,kt,Yt),Nt.copy(vt))},reset:function(){V=!1,wt=null,Nt.set(-1,0,0,0)}}}function i(){let V=!1,vt=!1,wt=null,Nt=null,_t=null;return{setReversed:function(ut){if(vt!==ut){let kt=t.get("EXT_clip_control");ut?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),vt=ut;let Yt=_t;_t=null,this.setClear(Yt)}},getReversed:function(){return vt},setTest:function(ut){ut?j(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(ut){wt!==ut&&!V&&(n.depthMask(ut),wt=ut)},setFunc:function(ut){if(vt&&(ut=s_[ut]),Nt!==ut){switch(ut){case hc:n.depthFunc(n.NEVER);break;case uc:n.depthFunc(n.ALWAYS);break;case fc:n.depthFunc(n.LESS);break;case Is:n.depthFunc(n.LEQUAL);break;case dc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case Or:n.depthFunc(n.GREATER);break;case mc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Nt=ut}},setLocked:function(ut){V=ut},setClear:function(ut){_t!==ut&&(vt&&(ut=1-ut),n.clearDepth(ut),_t=ut)},reset:function(){V=!1,wt=null,Nt=null,_t=null,vt=!1}}}function s(){let V=!1,vt=null,wt=null,Nt=null,_t=null,ut=null,kt=null,Yt=null,Ht=null;return{setTest:function(Qt){V||(Qt?j(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Qt){vt!==Qt&&!V&&(n.stencilMask(Qt),vt=Qt)},setFunc:function(Qt,rn,He){(wt!==Qt||Nt!==rn||_t!==He)&&(n.stencilFunc(Qt,rn,He),wt=Qt,Nt=rn,_t=He)},setOp:function(Qt,rn,He){(ut!==Qt||kt!==rn||Yt!==He)&&(n.stencilOp(Qt,rn,He),ut=Qt,kt=rn,Yt=He)},setLocked:function(Qt){V=Qt},setClear:function(Qt){Ht!==Qt&&(n.clearStencil(Qt),Ht=Qt)},reset:function(){V=!1,vt=null,wt=null,Nt=null,_t=null,ut=null,kt=null,Yt=null,Ht=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,M=null,I=new Ft(0,0,0),R=0,S=!1,w=null,O=null,C=null,T=null,A=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),P=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),P=B>=2);let z=null,G={},Y=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ht=new ee().fromArray(Y),Tt=new ee().fromArray(J);function Ct(V,vt,wt,Nt){let _t=new Uint8Array(4),ut=n.createTexture();n.bindTexture(V,ut),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let kt=0;kt<wt;kt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,Nt,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(vt+kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return ut}let Z={};Z[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Z[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Z[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(Is),st(!1),nt(lh),j(n.CULL_FACE),gt(Yi);function j(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function H(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function tt(V,vt){return f[V]!==vt?(n.bindFramebuffer(V,vt),f[V]=vt,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=vt),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function it(V,vt){let wt=u,Nt=!1;if(V){wt=d.get(vt),wt===void 0&&(wt=[],d.set(vt,wt));let _t=V.textures;if(wt.length!==_t.length||wt[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,kt=_t.length;ut<kt;ut++)wt[ut]=n.COLOR_ATTACHMENT0+ut;wt.length=_t.length,Nt=!0}}else wt[0]!==n.BACK&&(wt[0]=n.BACK,Nt=!0);Nt&&n.drawBuffers(wt)}function pt(V){return p!==V?(n.useProgram(V),p=V,!0):!1}let ot={[cs]:n.FUNC_ADD,[nf]:n.FUNC_SUBTRACT,[sf]:n.FUNC_REVERSE_SUBTRACT};ot[rf]=n.MIN,ot[of]=n.MAX;let U={[af]:n.ZERO,[cf]:n.ONE,[lf]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[mf]:n.SRC_ALPHA_SATURATE,[df]:n.DST_COLOR,[uf]:n.DST_ALPHA,[hf]:n.ONE_MINUS_SRC_COLOR,[Ua]:n.ONE_MINUS_SRC_ALPHA,[pf]:n.ONE_MINUS_DST_COLOR,[ff]:n.ONE_MINUS_DST_ALPHA,[gf]:n.CONSTANT_COLOR,[xf]:n.ONE_MINUS_CONSTANT_COLOR,[_f]:n.CONSTANT_ALPHA,[vf]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(V,vt,wt,Nt,_t,ut,kt,Yt,Ht,Qt){if(V===Yi){x===!0&&(H(n.BLEND),x=!1);return}if(x===!1&&(j(n.BLEND),x=!0),V!==ef){if(V!==g||Qt!==S){if((m!==cs||y!==cs)&&(n.blendEquation(n.FUNC_ADD),m=cs,y=cs),Qt)switch(V){case Rs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case uh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Rs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case uh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,_=null,b=null,M=null,I.set(0,0,0),R=0,g=V,S=Qt}return}_t=_t||vt,ut=ut||wt,kt=kt||Nt,(vt!==m||_t!==y)&&(n.blendEquationSeparate(ot[vt],ot[_t]),m=vt,y=_t),(wt!==v||Nt!==_||ut!==b||kt!==M)&&(n.blendFuncSeparate(U[wt],U[Nt],U[ut],U[kt]),v=wt,_=Nt,b=ut,M=kt),(Yt.equals(I)===!1||Ht!==R)&&(n.blendColor(Yt.r,Yt.g,Yt.b,Ht),I.copy(Yt),R=Ht),g=V,S=!1}function rt(V,vt){V.side===je?H(n.CULL_FACE):j(n.CULL_FACE);let wt=V.side===tn;vt&&(wt=!wt),st(wt),V.blending===Rs&&V.transparent===!1?gt(Yi):gt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Nt=V.stencilWrite;o.setTest(Nt),Nt&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),lt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(V){w!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),w=V)}function nt(V){V!==Qu?(j(n.CULL_FACE),V!==O&&(V===lh?n.cullFace(n.BACK):V===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),O=V}function Pt(V){V!==C&&(P&&n.lineWidth(V),C=V)}function lt(V,vt,wt){V?(j(n.POLYGON_OFFSET_FILL),(T!==vt||A!==wt)&&(n.polygonOffset(vt,wt),T=vt,A=wt)):H(n.POLYGON_OFFSET_FILL)}function mt(V){V?j(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function St(V){V===void 0&&(V=n.TEXTURE0+L-1),z!==V&&(n.activeTexture(V),z=V)}function Lt(V,vt,wt){wt===void 0&&(z===null?wt=n.TEXTURE0+L-1:wt=z);let Nt=G[wt];Nt===void 0&&(Nt={type:void 0,texture:void 0},G[wt]=Nt),(Nt.type!==V||Nt.texture!==vt)&&(z!==wt&&(n.activeTexture(wt),z=wt),n.bindTexture(V,vt||Z[V]),Nt.type=V,Nt.texture=vt)}function F(){let V=G[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Dt(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Rt(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Et(V){ht.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),ht.copy(V))}function Gt(V){Tt.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Tt.copy(V))}function Bt(V,vt){let wt=c.get(vt);wt===void 0&&(wt=new WeakMap,c.set(vt,wt));let Nt=wt.get(V);Nt===void 0&&(Nt=n.getUniformBlockIndex(vt,V.name),wt.set(V,Nt))}function At(V,vt){let Nt=c.get(vt).get(V);l.get(vt)!==Nt&&(n.uniformBlockBinding(vt,Nt,V.__bindingPointIndex),l.set(vt,Nt))}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,G={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,v=null,_=null,y=null,b=null,M=null,I=new Ft(0,0,0),R=0,S=!1,w=null,O=null,C=null,T=null,A=null,ht.set(0,0,n.canvas.width,n.canvas.height),Tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:H,bindFramebuffer:tt,drawBuffers:it,useProgram:pt,setBlending:gt,setMaterial:rt,setFlipSided:st,setCullFace:nt,setLineWidth:Pt,setPolygonOffset:lt,setScissorTest:mt,activeTexture:St,bindTexture:Lt,unbindTexture:F,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:Rt,texImage3D:xt,updateUBOMapping:Bt,uniformBlockBinding:At,texStorage2D:ft,texStorage3D:bt,texSubImage2D:K,texSubImage3D:at,compressedTexSubImage2D:$,compressedTexSubImage3D:Dt,scissor:Et,viewport:Gt,reset:Wt}}function o_(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,E){return u?new OffscreenCanvas(F,E):So("canvas")}function x(F,E,W){let K=1,at=Lt(F);if((at.width>W||at.height>W)&&(K=W/Math.max(at.width,at.height)),K<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let $=Math.floor(K*at.width),Dt=Math.floor(K*at.height);f===void 0&&(f=p($,Dt));let ft=E?p($,Dt):f;return ft.width=$,ft.height=Dt,ft.getContext("2d").drawImage(F,0,0,$,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+$+"x"+Dt+")."),ft}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),F;return F}function g(F){return F.generateMipmaps}function m(F){n.generateMipmap(F)}function v(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,E,W,K,at=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let $=E;if(E===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),E===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){let Dt=at?bo:ae.getTransfer(K);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=Dt===_e?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function y(F,E){let W;return F?E===null||E===ps||E===zr?W=n.DEPTH24_STENCIL8:E===$n?W=n.DEPTH32F_STENCIL8:E===kr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ps||E===zr?W=n.DEPTH_COMPONENT24:E===$n?W=n.DEPTH_COMPONENT32F:E===kr&&(W=n.DEPTH_COMPONENT16),W}function b(F,E){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==cn&&F.minFilter!==gn?Math.log2(Math.max(E.width,E.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?E.mipmaps.length:1}function M(F){let E=F.target;E.removeEventListener("dispose",M),R(E),E.isVideoTexture&&h.delete(E)}function I(F){let E=F.target;E.removeEventListener("dispose",I),w(E)}function R(F){let E=i.get(F);if(E.__webglInit===void 0)return;let W=F.source,K=d.get(W);if(K){let at=K[E.__cacheKey];at.usedTimes--,at.usedTimes===0&&S(F),Object.keys(K).length===0&&d.delete(W)}i.remove(F)}function S(F){let E=i.get(F);n.deleteTexture(E.__webglTexture);let W=F.source,K=d.get(W);delete K[E.__cacheKey],a.memory.textures--}function w(F){let E=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let at=0;at<E.__webglFramebuffer[K].length;at++)n.deleteFramebuffer(E.__webglFramebuffer[K][at]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=F.textures;for(let K=0,at=W.length;K<at;K++){let $=i.get(W[K]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(W[K])}i.remove(F)}let O=0;function C(){O=0}function T(){let F=O;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),O+=1,F}function A(F){let E=[];return E.push(F.wrapS),E.push(F.wrapT),E.push(F.wrapR||0),E.push(F.magFilter),E.push(F.minFilter),E.push(F.anisotropy),E.push(F.internalFormat),E.push(F.format),E.push(F.type),E.push(F.generateMipmaps),E.push(F.premultiplyAlpha),E.push(F.flipY),E.push(F.unpackAlignment),E.push(F.colorSpace),E.join()}function L(F,E){let W=i.get(F);if(F.isVideoTexture&&mt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&W.__version!==F.version){let K=F.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,F,E);return}}else F.isExternalTexture&&(W.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function P(F,E){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Z(W,F,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function B(F,E){let W=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&W.__version!==F.version){Z(W,F,E);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function N(F,E){let W=i.get(F);if(F.version>0&&W.__version!==F.version){j(W,F,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let z={[Sr]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},G={[cn]:n.NEAREST,[If]:n.NEAREST_MIPMAP_NEAREST,[ko]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[ds]:n.LINEAR_MIPMAP_LINEAR},Y={[Df]:n.NEVER,[kf]:n.ALWAYS,[Uf]:n.LESS,[bh]:n.LEQUAL,[Nf]:n.EQUAL,[Of]:n.GEQUAL,[Ff]:n.GREATER,[Bf]:n.NOTEQUAL};function J(F,E){if(E.type===$n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===gn||E.magFilter===_c||E.magFilter===ko||E.magFilter===ds||E.minFilter===gn||E.minFilter===_c||E.minFilter===ko||E.minFilter===ds)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,z[E.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,z[E.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,z[E.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,G[E.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,G[E.minFilter]),E.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Y[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==ko&&E.minFilter!==ds||E.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ht(F,E){let W=!1;F.__webglInit===void 0&&(F.__webglInit=!0,E.addEventListener("dispose",M));let K=E.source,at=d.get(K);at===void 0&&(at={},d.set(K,at));let $=A(E);if($!==F.__cacheKey){at[$]===void 0&&(at[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,W=!0),at[$].usedTimes++;let Dt=at[F.__cacheKey];Dt!==void 0&&(at[F.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(E)),F.__cacheKey=$,F.__webglTexture=at[$].texture}return W}function Tt(F,E,W){return Math.floor(Math.floor(F/W)/E)}function Ct(F,E,W,K){let $=F.updateRanges;if($.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,K,E.data);else{$.sort((xt,Et)=>xt.start-Et.start);let Dt=0;for(let xt=1;xt<$.length;xt++){let Et=$[Dt],Gt=$[xt],Bt=Et.start+Et.count,At=Tt(Gt.start,E.width,4),Wt=Tt(Et.start,E.width,4);Gt.start<=Bt+1&&At===Wt&&Tt(Gt.start+Gt.count-1,E.width,4)===At?Et.count=Math.max(Et.count,Gt.start+Gt.count-Et.start):(++Dt,$[Dt]=Gt)}$.length=Dt+1;let ft=n.getParameter(n.UNPACK_ROW_LENGTH),bt=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let xt=0,Et=$.length;xt<Et;xt++){let Gt=$[xt],Bt=Math.floor(Gt.start/4),At=Math.ceil(Gt.count/4),Wt=Bt%E.width,V=Math.floor(Bt/E.width),vt=At,wt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,Wt,V,vt,wt,W,K,E.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ft),n.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function Z(F,E,W){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);let at=ht(F,E),$=E.source;e.bindTexture(K,F.__webglTexture,n.TEXTURE0+W);let Dt=i.get($);if($.version!==Dt.__version||at===!0){e.activeTexture(n.TEXTURE0+W);let ft=ae.getPrimaries(ae.workingColorSpace),bt=E.colorSpace===Ji?null:ae.getPrimaries(E.colorSpace),Rt=E.colorSpace===Ji||ft===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let xt=x(E.image,!1,s.maxTextureSize);xt=St(E,xt);let Et=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type),Bt=_(E.internalFormat,Et,Gt,E.colorSpace,E.isVideoTexture);J(K,E);let At,Wt=E.mipmaps,V=E.isVideoTexture!==!0,vt=Dt.__version===void 0||at===!0,wt=$.dataReady,Nt=b(E,xt);if(E.isDepthTexture)Bt=y(E.format===Vr,E.type),vt&&(V?e.texStorage2D(n.TEXTURE_2D,1,Bt,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,Bt,xt.width,xt.height,0,Et,Gt,null));else if(E.isDataTexture)if(Wt.length>0){V&&vt&&e.texStorage2D(n.TEXTURE_2D,Nt,Bt,Wt[0].width,Wt[0].height);for(let _t=0,ut=Wt.length;_t<ut;_t++)At=Wt[_t],V?wt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,At.width,At.height,Et,Gt,At.data):e.texImage2D(n.TEXTURE_2D,_t,Bt,At.width,At.height,0,Et,Gt,At.data);E.generateMipmaps=!1}else V?(vt&&e.texStorage2D(n.TEXTURE_2D,Nt,Bt,xt.width,xt.height),wt&&Ct(E,xt,Et,Gt)):e.texImage2D(n.TEXTURE_2D,0,Bt,xt.width,xt.height,0,Et,Gt,xt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){V&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Bt,Wt[0].width,Wt[0].height,xt.depth);for(let _t=0,ut=Wt.length;_t<ut;_t++)if(At=Wt[_t],E.format!==Nn)if(Et!==null)if(V){if(wt)if(E.layerUpdates.size>0){let kt=Rh(At.width,At.height,E.format,E.type);for(let Yt of E.layerUpdates){let Ht=At.data.subarray(Yt*kt/At.data.BYTES_PER_ELEMENT,(Yt+1)*kt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,Yt,At.width,At.height,1,Et,Ht)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,At.width,At.height,xt.depth,Et,At.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,_t,Bt,At.width,At.height,xt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,_t,0,0,0,At.width,At.height,xt.depth,Et,Gt,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,_t,Bt,At.width,At.height,xt.depth,0,Et,Gt,At.data)}else{V&&vt&&e.texStorage2D(n.TEXTURE_2D,Nt,Bt,Wt[0].width,Wt[0].height);for(let _t=0,ut=Wt.length;_t<ut;_t++)At=Wt[_t],E.format!==Nn?Et!==null?V?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,_t,0,0,At.width,At.height,Et,At.data):e.compressedTexImage2D(n.TEXTURE_2D,_t,Bt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?wt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,At.width,At.height,Et,Gt,At.data):e.texImage2D(n.TEXTURE_2D,_t,Bt,At.width,At.height,0,Et,Gt,At.data)}else if(E.isDataArrayTexture)if(V){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Nt,Bt,xt.width,xt.height,xt.depth),wt)if(E.layerUpdates.size>0){let _t=Rh(xt.width,xt.height,E.format,E.type);for(let ut of E.layerUpdates){let kt=xt.data.subarray(ut*_t/xt.data.BYTES_PER_ELEMENT,(ut+1)*_t/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,xt.width,xt.height,1,Et,Gt,kt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Et,Gt,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,xt.width,xt.height,xt.depth,0,Et,Gt,xt.data);else if(E.isData3DTexture)V?(vt&&e.texStorage3D(n.TEXTURE_3D,Nt,Bt,xt.width,xt.height,xt.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Et,Gt,xt.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,xt.width,xt.height,xt.depth,0,Et,Gt,xt.data);else if(E.isFramebufferTexture){if(vt)if(V)e.texStorage2D(n.TEXTURE_2D,Nt,Bt,xt.width,xt.height);else{let _t=xt.width,ut=xt.height;for(let kt=0;kt<Nt;kt++)e.texImage2D(n.TEXTURE_2D,kt,Bt,_t,ut,0,Et,Gt,null),_t>>=1,ut>>=1}}else if(Wt.length>0){if(V&&vt){let _t=Lt(Wt[0]);e.texStorage2D(n.TEXTURE_2D,Nt,Bt,_t.width,_t.height)}for(let _t=0,ut=Wt.length;_t<ut;_t++)At=Wt[_t],V?wt&&e.texSubImage2D(n.TEXTURE_2D,_t,0,0,Et,Gt,At):e.texImage2D(n.TEXTURE_2D,_t,Bt,Et,Gt,At);E.generateMipmaps=!1}else if(V){if(vt){let _t=Lt(xt);e.texStorage2D(n.TEXTURE_2D,Nt,Bt,_t.width,_t.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,Gt,xt)}else e.texImage2D(n.TEXTURE_2D,0,Bt,Et,Gt,xt);g(E)&&m(K),Dt.__version=$.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function j(F,E,W){if(E.image.length!==6)return;let K=ht(F,E),at=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+W);let $=i.get(at);if(at.version!==$.__version||K===!0){e.activeTexture(n.TEXTURE0+W);let Dt=ae.getPrimaries(ae.workingColorSpace),ft=E.colorSpace===Ji?null:ae.getPrimaries(E.colorSpace),bt=E.colorSpace===Ji||Dt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Rt=E.isCompressedTexture||E.image[0].isCompressedTexture,xt=E.image[0]&&E.image[0].isDataTexture,Et=[];for(let ut=0;ut<6;ut++)!Rt&&!xt?Et[ut]=x(E.image[ut],!0,s.maxCubemapSize):Et[ut]=xt?E.image[ut].image:E.image[ut],Et[ut]=St(E,Et[ut]);let Gt=Et[0],Bt=r.convert(E.format,E.colorSpace),At=r.convert(E.type),Wt=_(E.internalFormat,Bt,At,E.colorSpace),V=E.isVideoTexture!==!0,vt=$.__version===void 0||K===!0,wt=at.dataReady,Nt=b(E,Gt);J(n.TEXTURE_CUBE_MAP,E);let _t;if(Rt){V&&vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Wt,Gt.width,Gt.height);for(let ut=0;ut<6;ut++){_t=Et[ut].mipmaps;for(let kt=0;kt<_t.length;kt++){let Yt=_t[kt];E.format!==Nn?Bt!==null?V?wt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,Yt.width,Yt.height,Bt,Yt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Wt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,0,0,Yt.width,Yt.height,Bt,At,Yt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt,Wt,Yt.width,Yt.height,0,Bt,At,Yt.data)}}}else{if(_t=E.mipmaps,V&&vt){_t.length>0&&Nt++;let ut=Lt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,Wt,ut.width,ut.height)}for(let ut=0;ut<6;ut++)if(xt){V?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Et[ut].width,Et[ut].height,Bt,At,Et[ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Wt,Et[ut].width,Et[ut].height,0,Bt,At,Et[ut].data);for(let kt=0;kt<_t.length;kt++){let Ht=_t[kt].image[ut].image;V?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,Ht.width,Ht.height,Bt,At,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Wt,Ht.width,Ht.height,0,Bt,At,Ht.data)}}else{V?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,0,0,Bt,At,Et[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0,Wt,Bt,At,Et[ut]);for(let kt=0;kt<_t.length;kt++){let Yt=_t[kt];V?wt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,0,0,Bt,At,Yt.image[ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,kt+1,Wt,Bt,At,Yt.image[ut])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),$.__version=at.version,E.onUpdate&&E.onUpdate(E)}F.__version=E.version}function H(F,E,W,K,at,$){let Dt=r.convert(W.format,W.colorSpace),ft=r.convert(W.type),bt=_(W.internalFormat,Dt,ft,W.colorSpace),Rt=i.get(E),xt=i.get(W);if(xt.__renderTarget=E,!Rt.__hasExternalTextures){let Et=Math.max(1,E.width>>$),Gt=Math.max(1,E.height>>$);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,$,bt,Et,Gt,E.depth,0,Dt,ft,null):e.texImage2D(at,$,bt,Et,Gt,0,Dt,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),lt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,at,xt.__webglTexture,0,Pt(E)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,at,xt.__webglTexture,$),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(F,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,F),E.depthBuffer){let K=E.depthTexture,at=K&&K.isDepthTexture?K.type:null,$=y(E.stencilBuffer,at),Dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Pt(E);lt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,$,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,$,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,$,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,F)}else{let K=E.textures;for(let at=0;at<K.length;at++){let $=K[at],Dt=r.convert($.format,$.colorSpace),ft=r.convert($.type),bt=_($.internalFormat,Dt,ft,$.colorSpace),Rt=Pt(E);W&&lt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,bt,E.width,E.height):lt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,bt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,bt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(F,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),L(E.depthTexture,0);let at=K.__webglTexture,$=Pt(E);if(E.depthTexture.format===wr)lt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,at,0);else if(E.depthTexture.format===Vr)lt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function pt(F){let E=i.get(F),W=F.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==F.depthTexture){let K=F.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){let at=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",at)};K.addEventListener("dispose",at),E.__depthDisposeCallback=at}E.__boundDepthTexture=K}if(F.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let K=F.texture.mipmaps;K&&K.length>0?it(E.__webglFramebuffer[0],F):it(E.__webglFramebuffer,F)}else if(W){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),tt(E.__webglDepthbuffer[K],F,!1);else{let at=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,$)}}else{let K=F.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),tt(E.__webglDepthbuffer,F,!1);else{let at=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,$)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(F,E,W){let K=i.get(F);E!==void 0&&H(K.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&pt(F)}function U(F){let E=F.texture,W=i.get(F),K=i.get(E);F.addEventListener("dispose",I);let at=F.textures,$=F.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,a.memory.textures++),$){W.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[ft]=[];for(let bt=0;bt<E.mipmaps.length;bt++)W.__webglFramebuffer[ft][bt]=n.createFramebuffer()}else W.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let ft=0;ft<E.mipmaps.length;ft++)W.__webglFramebuffer[ft]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let ft=0,bt=at.length;ft<bt;ft++){let Rt=i.get(at[ft]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&lt(F)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ft=0;ft<at.length;ft++){let bt=at[ft];W.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[ft]);let Rt=r.convert(bt.format,bt.colorSpace),xt=r.convert(bt.type),Et=_(bt.internalFormat,Rt,xt,bt.colorSpace,F.isXRRenderTarget===!0),Gt=Pt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,Et,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,W.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(W.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),J(n.TEXTURE_CUBE_MAP,E);for(let ft=0;ft<6;ft++)if(E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)H(W.__webglFramebuffer[ft][bt],F,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,bt);else H(W.__webglFramebuffer[ft],F,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ft=0,bt=at.length;ft<bt;ft++){let Rt=at[ft],xt=i.get(Rt),Et=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Et=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,xt.__webglTexture),J(Et,Rt),H(W.__webglFramebuffer,F,Rt,n.COLOR_ATTACHMENT0+ft,Et,0),g(Rt)&&m(Et)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ft=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,K.__webglTexture),J(ft,E),E.mipmaps&&E.mipmaps.length>0)for(let bt=0;bt<E.mipmaps.length;bt++)H(W.__webglFramebuffer[bt],F,E,n.COLOR_ATTACHMENT0,ft,bt);else H(W.__webglFramebuffer,F,E,n.COLOR_ATTACHMENT0,ft,0);g(E)&&m(ft),e.unbindTexture()}F.depthBuffer&&pt(F)}function gt(F){let E=F.textures;for(let W=0,K=E.length;W<K;W++){let at=E[W];if(g(at)){let $=v(F),Dt=i.get(at).__webglTexture;e.bindTexture($,Dt),m($),e.unbindTexture()}}}let rt=[],st=[];function nt(F){if(F.samples>0){if(lt(F)===!1){let E=F.textures,W=F.width,K=F.height,at=n.COLOR_BUFFER_BIT,$=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(F),ft=E.length>1;if(ft)for(let Rt=0;Rt<E.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);let bt=F.texture.mipmaps;bt&&bt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Rt=0;Rt<E.length;Rt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let xt=i.get(E[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,xt,0)}n.blitFramebuffer(0,0,W,K,0,0,W,K,at,n.NEAREST),l===!0&&(rt.length=0,st.length=0,rt.push(n.COLOR_ATTACHMENT0+Rt),F.depthBuffer&&F.resolveDepthBuffer===!1&&(rt.push($),st.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,st)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let Rt=0;Rt<E.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Rt]);let xt=i.get(E[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,xt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){let E=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function Pt(F){return Math.min(s.maxSamples,F.samples)}function lt(F){let E=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function mt(F){let E=a.render.frame;h.get(F)!==E&&(h.set(F,E),F.update())}function St(F,E){let W=F.colorSpace,K=F.format,at=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||W!==Ps&&W!==Ji&&(ae.getTransfer(W)===_e?(K!==Nn||at!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Lt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=C,this.setTexture2D=L,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=ot,this.setupRenderTarget=U,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=H,this.useMultisampledRTT=lt}function a_(n,t){function e(i,s=Ji){let r,a=ae.getTransfer(s);if(i===Un)return n.UNSIGNED_BYTE;if(i===yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ph)return n.BYTE;if(i===mh)return n.SHORT;if(i===kr)return n.UNSIGNED_SHORT;if(i===vc)return n.INT;if(i===ps)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===vh)return n.RGB;if(i===Nn)return n.RGBA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Vr)return n.DEPTH_STENCIL;if(i===Mc)return n.RED;if(i===Sc)return n.RED_INTEGER;if(i===yh)return n.RG;if(i===wc)return n.RG_INTEGER;if(i===Tc)return n.RGBA_INTEGER;if(i===zo||i===Vo||i===Go||i===Ho)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ac||i===Ec||i===Cc||i===Rc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ac)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ic||i===Pc||i===Lc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ic||i===Pc)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dc||i===Uc||i===Nc||i===Fc||i===Bc||i===Oc||i===kc||i===zc||i===Vc||i===Gc||i===Hc||i===Wc||i===Xc||i===qc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Uc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qc)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yc||i===Zc||i===Jc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Yc)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$c||i===jc||i===Kc||i===Qc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$c)return r.COMPRESSED_RED_RGTC1_EXT;if(i===jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var c_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,l_=`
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

}`,Gh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Xe({vertexShader:c_,fragmentShader:l_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new Sn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hh=class extends Hi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new Gh,m={},v=e.getContextAttributes(),_=null,y=null,b=[],M=[],I=new Mt,R=null,S=new We;S.viewport=new ee;let w=new We;w.viewport=new ee;let O=[S,w],C=new cc,T=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let j=b[Z];return j===void 0&&(j=new Rr,b[Z]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Z){let j=b[Z];return j===void 0&&(j=new Rr,b[Z]=j),j.getGripSpace()},this.getHand=function(Z){let j=b[Z];return j===void 0&&(j=new Rr,b[Z]=j),j.getHandSpace()};function L(Z){let j=M.indexOf(Z.inputSource);if(j===-1)return;let H=b[j];H!==void 0&&(H.update(Z.inputSource,Z.frame,c||a),H.dispatchEvent({type:Z.type,data:Z.inputSource}))}function P(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let Z=0;Z<b.length;Z++){let j=M[Z];j!==null&&(M[Z]=null,b[Z].disconnect(j))}T=null,A=null,g.reset();for(let Z in m)delete m[Z];t.setRenderTarget(_),u=null,d=null,f=null,s=null,y=null,Ct.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(_=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),v.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,tt=null,it=null;v.depth&&(it=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=v.stencil?Vr:wr,tt=v.stencil?zr:ps);let pt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new yn(d.textureWidth,d.textureHeight,{format:Nn,type:Un,depthTexture:new ks(d.textureWidth,d.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new yn(u.framebufferWidth,u.framebufferHeight,{format:Nn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function B(Z){for(let j=0;j<Z.removed.length;j++){let H=Z.removed[j],tt=M.indexOf(H);tt>=0&&(M[tt]=null,b[tt].disconnect(H))}for(let j=0;j<Z.added.length;j++){let H=Z.added[j],tt=M.indexOf(H);if(tt===-1){for(let pt=0;pt<b.length;pt++)if(pt>=M.length){M.push(H),tt=pt;break}else if(M[pt]===null){M[pt]=H,tt=pt;break}if(tt===-1)break}let it=b[tt];it&&it.connect(H)}}let N=new k,z=new k;function G(Z,j,H){N.setFromMatrixPosition(j.matrixWorld),z.setFromMatrixPosition(H.matrixWorld);let tt=N.distanceTo(z),it=j.projectionMatrix.elements,pt=H.projectionMatrix.elements,ot=it[14]/(it[10]-1),U=it[14]/(it[10]+1),gt=(it[9]+1)/it[5],rt=(it[9]-1)/it[5],st=(it[8]-1)/it[0],nt=(pt[8]+1)/pt[0],Pt=ot*st,lt=ot*nt,mt=tt/(-st+nt),St=mt*-st;if(j.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(St),Z.translateZ(mt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),it[10]===-1)Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Lt=ot+mt,F=U+mt,E=Pt-St,W=lt+(tt-St),K=gt*U/F*Lt,at=rt*U/F*Lt;Z.projectionMatrix.makePerspective(E,W,K,at,Lt,F),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Y(Z,j){j===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(j.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let j=Z.near,H=Z.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(H=g.depthFar)),C.near=w.near=S.near=j,C.far=w.far=S.far=H,(T!==C.near||A!==C.far)&&(s.updateRenderState({depthNear:C.near,depthFar:C.far}),T=C.near,A=C.far),C.layers.mask=Z.layers.mask|6,S.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let tt=Z.parent,it=C.cameras;Y(C,tt);for(let pt=0;pt<it.length;pt++)Y(it[pt],tt);it.length===2?G(C,S,w):C.projectionMatrix.copy(S.projectionMatrix),J(Z,C,tt)};function J(Z,j,H){H===null?Z.matrix.copy(j.matrixWorld):(Z.matrix.copy(H.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(j.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(j.projectionMatrix),Z.projectionMatrixInverse.copy(j.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Tr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(Z){return m[Z]};let ht=null;function Tt(Z,j){if(h=j.getViewerPose(c||a),p=j,h!==null){let H=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let tt=!1;H.length!==C.cameras.length&&(C.cameras.length=0,tt=!0);for(let U=0;U<H.length;U++){let gt=H[U],rt=null;if(u!==null)rt=u.getViewport(gt);else{let nt=f.getViewSubImage(d,gt);rt=nt.viewport,U===0&&(t.setRenderTargetTextures(y,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(y))}let st=O[U];st===void 0&&(st=new We,st.layers.enable(U),st.viewport=new ee,O[U]=st),st.matrix.fromArray(gt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(gt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(rt.x,rt.y,rt.width,rt.height),U===0&&(C.matrix.copy(st.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),tt===!0&&C.cameras.push(st)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let U=f.getDepthInformation(H[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(it&&it.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let U=0;U<H.length;U++){let gt=H[U].camera;if(gt){let rt=m[gt];rt||(rt=new Io,m[gt]=rt);let st=f.getCameraImage(gt);rt.sourceTexture=st}}}}for(let H=0;H<b.length;H++){let tt=M[H],it=b[H];tt!==null&&it!==void 0&&it.update(tt,j,c||a)}ht&&ht(Z,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),p=null}let Ct=new pd;Ct.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){ht=Z},this.dispose=function(){}}},Ys=new bn,h_=new jt;function u_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Th(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,v,_,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,v,_):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===tn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===tn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let v=t.get(m),_=v.envMap,y=v.envMapRotation;_&&(g.envMap.value=_,Ys.copy(y),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),g.envMapRotation.value.setFromMatrix4(h_.makeRotationFromEuler(Ys)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,v,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*v,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,v){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let v=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function f_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;i.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(p(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",g));let b=_.program;i.updateUBOMapping(v,b);let M=t.render.frame;r[v.id]!==M&&(d(v),r[v.id]=M)}function h(v){let _=f();v.__bindingPointIndex=_;let y=n.createBuffer(),b=v.__size,M=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function f(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let _=s[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let M=0,I=y.length;M<I;M++){let R=Array.isArray(y[M])?y[M]:[y[M]];for(let S=0,w=R.length;S<w;S++){let O=R[S];if(u(O,M,S,b)===!0){let C=O.__offset,T=Array.isArray(O.value)?O.value:[O.value],A=0;for(let L=0;L<T.length;L++){let P=T[L],B=x(P);typeof P=="number"||typeof P=="boolean"?(O.__data[0]=P,n.bufferSubData(n.UNIFORM_BUFFER,C+A,O.__data)):P.isMatrix3?(O.__data[0]=P.elements[0],O.__data[1]=P.elements[1],O.__data[2]=P.elements[2],O.__data[3]=0,O.__data[4]=P.elements[3],O.__data[5]=P.elements[4],O.__data[6]=P.elements[5],O.__data[7]=0,O.__data[8]=P.elements[6],O.__data[9]=P.elements[7],O.__data[10]=P.elements[8],O.__data[11]=0):(P.toArray(O.__data,A),A+=B.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,O.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,_,y,b){let M=v.value,I=_+"_"+y;if(b[I]===void 0)return typeof M=="number"||typeof M=="boolean"?b[I]=M:b[I]=M.clone(),!0;{let R=b[I];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return b[I]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function p(v){let _=v.uniforms,y=0,b=16;for(let I=0,R=_.length;I<R;I++){let S=Array.isArray(_[I])?_[I]:[_[I]];for(let w=0,O=S.length;w<O;w++){let C=S[w],T=Array.isArray(C.value)?C.value:[C.value];for(let A=0,L=T.length;A<L;A++){let P=T[A],B=x(P),N=y%b,z=N%B.boundary,G=N+z;y+=z,G!==0&&b-G<B.storage&&(y+=b-G),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=B.storage}}}let M=y%b;return M>0&&(y+=b-M),v.__size=y,v.__cache={},this}function x(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function g(v){let _=v.target;_.removeEventListener("dispose",g);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let v in s)n.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var al=class{constructor(t={}){let{canvas:e=zf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,b=!1;this._outputColorSpace=Ke;let M=0,I=0,R=null,S=-1,w=null,O=new ee,C=new ee,T=null,A=new Ft(0),L=0,P=e.width,B=e.height,N=1,z=null,G=null,Y=new ee(0,0,P,B),J=new ee(0,0,P,B),ht=!1,Tt=new Lr,Ct=!1,Z=!1,j=new jt,H=new k,tt=new ee,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function ot(){return R===null?N:1}let U=i;function gt(D,X){return e.getContext(D,X)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){let X="webgl2";if(U=gt(X,D),U===null)throw gt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let rt,st,nt,Pt,lt,mt,St,Lt,F,E,W,K,at,$,Dt,ft,bt,Rt,xt,Et,Gt,Bt,At,Wt;function V(){rt=new Ig(U),rt.init(),Bt=new a_(U,rt),st=new Sg(U,rt,t,Bt),nt=new r_(U,rt),st.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),Pt=new Dg(U),lt=new qx,mt=new o_(U,rt,nt,lt,st,Bt,Pt),St=new Tg(y),Lt=new Rg(y),F=new km(U),At=new bg(U,F),E=new Pg(U,F,Pt,At),W=new Ng(U,E,F,Pt),xt=new Ug(U,st,mt),ft=new wg(lt),K=new Xx(y,St,Lt,rt,st,At,ft),at=new u_(y,lt),$=new Zx,Dt=new t_(rt),Rt=new yg(y,St,Lt,nt,W,u,l),bt=new i_(y,W,st),Wt=new f_(U,Pt,st,nt),Et=new Mg(U,rt,Pt),Gt=new Lg(U,rt,Pt),Pt.programs=K.programs,y.capabilities=st,y.extensions=rt,y.properties=lt,y.renderLists=$,y.shadowMap=bt,y.state=nt,y.info=Pt}V();let vt=new Hh(y,U);this.xr=vt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let D=rt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=rt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(D){D!==void 0&&(N=D,this.setSize(P,B,!1))},this.getSize=function(D){return D.set(P,B)},this.setSize=function(D,X,Q=!0){if(vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,B=X,e.width=Math.floor(D*N),e.height=Math.floor(X*N),Q===!0&&(e.style.width=D+"px",e.style.height=X+"px"),this.setViewport(0,0,D,X)},this.getDrawingBufferSize=function(D){return D.set(P*N,B*N).floor()},this.setDrawingBufferSize=function(D,X,Q){P=D,B=X,N=Q,e.width=Math.floor(D*Q),e.height=Math.floor(X*Q),this.setViewport(0,0,D,X)},this.getCurrentViewport=function(D){return D.copy(O)},this.getViewport=function(D){return D.copy(Y)},this.setViewport=function(D,X,Q,et){D.isVector4?Y.set(D.x,D.y,D.z,D.w):Y.set(D,X,Q,et),nt.viewport(O.copy(Y).multiplyScalar(N).round())},this.getScissor=function(D){return D.copy(J)},this.setScissor=function(D,X,Q,et){D.isVector4?J.set(D.x,D.y,D.z,D.w):J.set(D,X,Q,et),nt.scissor(C.copy(J).multiplyScalar(N).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(D){nt.setScissorTest(ht=D)},this.setOpaqueSort=function(D){z=D},this.setTransparentSort=function(D){G=D},this.getClearColor=function(D){return D.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(D=!0,X=!0,Q=!0){let et=0;if(D){let q=!1;if(R!==null){let yt=R.texture.format;q=yt===Tc||yt===wc||yt===Sc}if(q){let yt=R.texture.type,Ut=yt===Un||yt===ps||yt===kr||yt===zr||yt===yc||yt===bc,zt=Rt.getClearColor(),Ot=Rt.getClearAlpha(),Zt=zt.r,$t=zt.g,Xt=zt.b;Ut?(p[0]=Zt,p[1]=$t,p[2]=Xt,p[3]=Ot,U.clearBufferuiv(U.COLOR,0,p)):(x[0]=Zt,x[1]=$t,x[2]=Xt,x[3]=Ot,U.clearBufferiv(U.COLOR,0,x))}else et|=U.COLOR_BUFFER_BIT}X&&(et|=U.DEPTH_BUFFER_BIT),Q&&(et|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Rt.dispose(),$.dispose(),Dt.dispose(),lt.dispose(),St.dispose(),Lt.dispose(),W.dispose(),At.dispose(),Wt.dispose(),K.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",He),vt.removeEventListener("sessionend",Ii),ei.stop()};function wt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let D=Pt.autoReset,X=bt.enabled,Q=bt.autoUpdate,et=bt.needsUpdate,q=bt.type;V(),Pt.autoReset=D,bt.enabled=X,bt.autoUpdate=Q,bt.needsUpdate=et,bt.type=q}function _t(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function ut(D){let X=D.target;X.removeEventListener("dispose",ut),kt(X)}function kt(D){Yt(D),lt.remove(D)}function Yt(D){let X=lt.get(D).programs;X!==void 0&&(X.forEach(function(Q){K.releaseProgram(Q)}),D.isShaderMaterial&&K.releaseShaderCache(D))}this.renderBufferDirect=function(D,X,Q,et,q,yt){X===null&&(X=it);let Ut=q.isMesh&&q.matrixWorld.determinant()<0,zt=bs(D,X,Q,et,q);nt.setMaterial(et,Ut);let Ot=Q.index,Zt=1;if(et.wireframe===!0){if(Ot=E.getWireframeAttribute(Q),Ot===void 0)return;Zt=2}let $t=Q.drawRange,Xt=Q.attributes.position,re=$t.start*Zt,ye=($t.start+$t.count)*Zt;yt!==null&&(re=Math.max(re,yt.start*Zt),ye=Math.min(ye,(yt.start+yt.count)*Zt)),Ot!==null?(re=Math.max(re,0),ye=Math.min(ye,Ot.count)):Xt!=null&&(re=Math.max(re,0),ye=Math.min(ye,Xt.count));let Fe=ye-re;if(Fe<0||Fe===1/0)return;At.setup(q,et,zt,Q,Ot);let Ae,Me=Et;if(Ot!==null&&(Ae=F.get(Ot),Me=Gt,Me.setIndex(Ae)),q.isMesh)et.wireframe===!0?(nt.setLineWidth(et.wireframeLinewidth*ot()),Me.setMode(U.LINES)):Me.setMode(U.TRIANGLES);else if(q.isLine){let qt=et.linewidth;qt===void 0&&(qt=1),nt.setLineWidth(qt*ot()),q.isLineSegments?Me.setMode(U.LINES):q.isLineLoop?Me.setMode(U.LINE_LOOP):Me.setMode(U.LINE_STRIP)}else q.isPoints?Me.setMode(U.POINTS):q.isSprite&&Me.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Ar("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))Me.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let qt=q._multiDrawStarts,Le=q._multiDrawCounts,ce=q._multiDrawCount,Cn=Ot?F.get(Ot).bytesPerElement:1,sr=lt.get(et).currentProgram.getUniforms();for(let Rn=0;Rn<ce;Rn++)sr.setValue(U,"_gl_DrawID",Rn),Me.render(qt[Rn]/Cn,Le[Rn])}else if(q.isInstancedMesh)Me.renderInstances(re,Fe,q.count);else if(Q.isInstancedBufferGeometry){let qt=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Le=Math.min(Q.instanceCount,qt);Me.renderInstances(re,Fe,Le)}else Me.render(re,Fe)};function Ht(D,X,Q){D.transparent===!0&&D.side===je&&D.forceSinglePass===!1?(D.side=tn,D.needsUpdate=!0,ii(D,X,Q),D.side=Ln,D.needsUpdate=!0,ii(D,X,Q),D.side=je):ii(D,X,Q)}this.compile=function(D,X,Q=null){Q===null&&(Q=D),m=Dt.get(Q),m.init(X),_.push(m),Q.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),D!==Q&&D.traverseVisible(function(q){q.isLight&&q.layers.test(X.layers)&&(m.pushLight(q),q.castShadow&&m.pushShadow(q))}),m.setupLights();let et=new Set;return D.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let yt=q.material;if(yt)if(Array.isArray(yt))for(let Ut=0;Ut<yt.length;Ut++){let zt=yt[Ut];Ht(zt,Q,q),et.add(zt)}else Ht(yt,Q,q),et.add(yt)}),m=_.pop(),et},this.compileAsync=function(D,X,Q=null){let et=this.compile(D,X,Q);return new Promise(q=>{function yt(){if(et.forEach(function(Ut){lt.get(Ut).currentProgram.isReady()&&et.delete(Ut)}),et.size===0){q(D);return}setTimeout(yt,10)}rt.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Qt=null;function rn(D){Qt&&Qt(D)}function He(){ei.stop()}function Ii(){ei.start()}let ei=new pd;ei.setAnimationLoop(rn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(D){Qt=D,vt.setAnimationLoop(D),D===null?ei.stop():ei.start()},vt.addEventListener("sessionstart",He),vt.addEventListener("sessionend",Ii),this.render=function(D,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(X),X=vt.getCamera()),D.isScene===!0&&D.onBeforeRender(y,D,X,R),m=Dt.get(D,_.length),m.init(X),_.push(m),j.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Tt.setFromProjectionMatrix(j,li,X.reversedDepth),Z=this.localClippingEnabled,Ct=ft.init(this.clippingPlanes,Z),g=$.get(D,v.length),g.init(),v.push(g),vt.enabled===!0&&vt.isPresenting===!0){let yt=y.xr.getDepthSensingMesh();yt!==null&&Pi(yt,X,-1/0,y.sortObjects)}Pi(D,X,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(z,G),pt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,pt&&Rt.addToRenderList(g,D),this.info.render.frame++,Ct===!0&&ft.beginShadows();let Q=m.state.shadowsArray;bt.render(Q,D,X),Ct===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=g.opaque,q=g.transmissive;if(m.setupLights(),X.isArrayCamera){let yt=X.cameras;if(q.length>0)for(let Ut=0,zt=yt.length;Ut<zt;Ut++){let Ot=yt[Ut];Di(et,q,D,Ot)}pt&&Rt.render(D);for(let Ut=0,zt=yt.length;Ut<zt;Ut++){let Ot=yt[Ut];Li(g,D,Ot,Ot.viewport)}}else q.length>0&&Di(et,q,D,X),pt&&Rt.render(D),Li(g,D,X);R!==null&&I===0&&(mt.updateMultisampleRenderTarget(R),mt.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(y,D,X),At.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(m=_[_.length-1],Ct===!0&&ft.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Pi(D,X,Q,et){if(D.visible===!1)return;if(D.layers.test(X.layers)){if(D.isGroup)Q=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(X);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Tt.intersectsSprite(D)){et&&tt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(j);let Ut=W.update(D),zt=D.material;zt.visible&&g.push(D,Ut,zt,Q,tt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Tt.intersectsObject(D))){let Ut=W.update(D),zt=D.material;if(et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),tt.copy(D.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),tt.copy(Ut.boundingSphere.center)),tt.applyMatrix4(D.matrixWorld).applyMatrix4(j)),Array.isArray(zt)){let Ot=Ut.groups;for(let Zt=0,$t=Ot.length;Zt<$t;Zt++){let Xt=Ot[Zt],re=zt[Xt.materialIndex];re&&re.visible&&g.push(D,Ut,re,Q,tt.z,Xt)}}else zt.visible&&g.push(D,Ut,zt,Q,tt.z,null)}}let yt=D.children;for(let Ut=0,zt=yt.length;Ut<zt;Ut++)Pi(yt[Ut],X,Q,et)}function Li(D,X,Q,et){let q=D.opaque,yt=D.transmissive,Ut=D.transparent;m.setupLightsView(Q),Ct===!0&&ft.setGlobalState(y.clippingPlanes,Q),et&&nt.viewport(O.copy(et)),q.length>0&&ni(q,X,Q),yt.length>0&&ni(yt,X,Q),Ut.length>0&&ni(Ut,X,Q),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function Di(D,X,Q,et){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[et.id]===void 0&&(m.state.transmissionRenderTarget[et.id]=new yn(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?bi:Un,minFilter:ds,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));let yt=m.state.transmissionRenderTarget[et.id],Ut=et.viewport||O;yt.setSize(Ut.z*y.transmissionResolutionScale,Ut.w*y.transmissionResolutionScale);let zt=y.getRenderTarget(),Ot=y.getActiveCubeFace(),Zt=y.getActiveMipmapLevel();y.setRenderTarget(yt),y.getClearColor(A),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),pt&&Rt.render(Q);let $t=y.toneMapping;y.toneMapping=Zi;let Xt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),m.setupLightsView(et),Ct===!0&&ft.setGlobalState(y.clippingPlanes,et),ni(D,Q,et),mt.updateMultisampleRenderTarget(yt),mt.updateRenderTargetMipmap(yt),rt.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ye=0,Fe=X.length;ye<Fe;ye++){let Ae=X[ye],Me=Ae.object,qt=Ae.geometry,Le=Ae.material,ce=Ae.group;if(Le.side===je&&Me.layers.test(et.layers)){let Cn=Le.side;Le.side=tn,Le.needsUpdate=!0,gi(Me,Q,et,qt,Le,ce),Le.side=Cn,Le.needsUpdate=!0,re=!0}}re===!0&&(mt.updateMultisampleRenderTarget(yt),mt.updateRenderTargetMipmap(yt))}y.setRenderTarget(zt,Ot,Zt),y.setClearColor(A,L),Xt!==void 0&&(et.viewport=Xt),y.toneMapping=$t}function ni(D,X,Q){let et=X.isScene===!0?X.overrideMaterial:null;for(let q=0,yt=D.length;q<yt;q++){let Ut=D[q],zt=Ut.object,Ot=Ut.geometry,Zt=Ut.group,$t=Ut.material;$t.allowOverride===!0&&et!==null&&($t=et),zt.layers.test(Q.layers)&&gi(zt,X,Q,Ot,$t,Zt)}}function gi(D,X,Q,et,q,yt){D.onBeforeRender(y,X,Q,et,q,yt),D.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),q.onBeforeRender(y,X,Q,et,D,yt),q.transparent===!0&&q.side===je&&q.forceSinglePass===!1?(q.side=tn,q.needsUpdate=!0,y.renderBufferDirect(Q,X,et,q,D,yt),q.side=Ln,q.needsUpdate=!0,y.renderBufferDirect(Q,X,et,q,D,yt),q.side=je):y.renderBufferDirect(Q,X,et,q,D,yt),D.onAfterRender(y,X,Q,et,q,yt)}function ii(D,X,Q){X.isScene!==!0&&(X=it);let et=lt.get(D),q=m.state.lights,yt=m.state.shadowsArray,Ut=q.state.version,zt=K.getParameters(D,q.state,yt,X,Q),Ot=K.getProgramCacheKey(zt),Zt=et.programs;et.environment=D.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(D.isMeshStandardMaterial?Lt:St).get(D.envMap||et.environment),et.envMapRotation=et.environment!==null&&D.envMap===null?X.environmentRotation:D.envMapRotation,Zt===void 0&&(D.addEventListener("dispose",ut),Zt=new Map,et.programs=Zt);let $t=Zt.get(Ot);if($t!==void 0){if(et.currentProgram===$t&&et.lightsStateVersion===Ut)return si(D,zt),$t}else zt.uniforms=K.getUniforms(D),D.onBeforeCompile(zt,y),$t=K.acquireProgram(zt,Ot),Zt.set(Ot,$t),et.uniforms=zt.uniforms;let Xt=et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Xt.clippingPlanes=ft.uniform),si(D,zt),et.needsLights=io(D),et.lightsStateVersion=Ut,et.needsLights&&(Xt.ambientLightColor.value=q.state.ambient,Xt.lightProbe.value=q.state.probe,Xt.directionalLights.value=q.state.directional,Xt.directionalLightShadows.value=q.state.directionalShadow,Xt.spotLights.value=q.state.spot,Xt.spotLightShadows.value=q.state.spotShadow,Xt.rectAreaLights.value=q.state.rectArea,Xt.ltc_1.value=q.state.rectAreaLTC1,Xt.ltc_2.value=q.state.rectAreaLTC2,Xt.pointLights.value=q.state.point,Xt.pointLightShadows.value=q.state.pointShadow,Xt.hemisphereLights.value=q.state.hemi,Xt.directionalShadowMap.value=q.state.directionalShadowMap,Xt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Xt.spotShadowMap.value=q.state.spotShadowMap,Xt.spotLightMatrix.value=q.state.spotLightMatrix,Xt.spotLightMap.value=q.state.spotLightMap,Xt.pointShadowMap.value=q.state.pointShadowMap,Xt.pointShadowMatrix.value=q.state.pointShadowMatrix),et.currentProgram=$t,et.uniformsList=null,$t}function Ui(D){if(D.uniformsList===null){let X=D.currentProgram.getUniforms();D.uniformsList=Wr.seqWithValue(X.seq,D.uniforms)}return D.uniformsList}function si(D,X){let Q=lt.get(D);Q.outputColorSpace=X.outputColorSpace,Q.batching=X.batching,Q.batchingColor=X.batchingColor,Q.instancing=X.instancing,Q.instancingColor=X.instancingColor,Q.instancingMorph=X.instancingMorph,Q.skinning=X.skinning,Q.morphTargets=X.morphTargets,Q.morphNormals=X.morphNormals,Q.morphColors=X.morphColors,Q.morphTargetsCount=X.morphTargetsCount,Q.numClippingPlanes=X.numClippingPlanes,Q.numIntersection=X.numClipIntersection,Q.vertexAlphas=X.vertexAlphas,Q.vertexTangents=X.vertexTangents,Q.toneMapping=X.toneMapping}function bs(D,X,Q,et,q){X.isScene!==!0&&(X=it),mt.resetTextureUnits();let yt=X.fog,Ut=et.isMeshStandardMaterial?X.environment:null,zt=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ps,Ot=(et.isMeshStandardMaterial?Lt:St).get(et.envMap||Ut),Zt=et.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,$t=!!Q.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Xt=!!Q.morphAttributes.position,re=!!Q.morphAttributes.normal,ye=!!Q.morphAttributes.color,Fe=Zi;et.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Fe=y.toneMapping);let Ae=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,Me=Ae!==void 0?Ae.length:0,qt=lt.get(et),Le=m.state.lights;if(Ct===!0&&(Z===!0||D!==w)){let pn=D===w&&et.id===S;ft.setState(et,D,pn)}let ce=!1;et.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==Le.state.version||qt.outputColorSpace!==zt||q.isBatchedMesh&&qt.batching===!1||!q.isBatchedMesh&&qt.batching===!0||q.isBatchedMesh&&qt.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&qt.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&qt.instancing===!1||!q.isInstancedMesh&&qt.instancing===!0||q.isSkinnedMesh&&qt.skinning===!1||!q.isSkinnedMesh&&qt.skinning===!0||q.isInstancedMesh&&qt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&qt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&qt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&qt.instancingMorph===!1&&q.morphTexture!==null||qt.envMap!==Ot||et.fog===!0&&qt.fog!==yt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==ft.numPlanes||qt.numIntersection!==ft.numIntersection)||qt.vertexAlphas!==Zt||qt.vertexTangents!==$t||qt.morphTargets!==Xt||qt.morphNormals!==re||qt.morphColors!==ye||qt.toneMapping!==Fe||qt.morphTargetsCount!==Me)&&(ce=!0):(ce=!0,qt.__version=et.version);let Cn=qt.currentProgram;ce===!0&&(Cn=ii(et,X,q));let sr=!1,Rn=!1,so=!1,De=Cn.getUniforms(),Gn=qt.uniforms;if(nt.useProgram(Cn.program)&&(sr=!0,Rn=!0,so=!0),et.id!==S&&(S=et.id,Rn=!0),sr||w!==D){nt.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),De.setValue(U,"projectionMatrix",D.projectionMatrix),De.setValue(U,"viewMatrix",D.matrixWorldInverse);let vn=De.map.cameraPosition;vn!==void 0&&vn.setValue(U,H.setFromMatrixPosition(D.matrixWorld)),st.logarithmicDepthBuffer&&De.setValue(U,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&De.setValue(U,"isOrthographic",D.isOrthographicCamera===!0),w!==D&&(w=D,Rn=!0,so=!0)}if(q.isSkinnedMesh){De.setOptional(U,q,"bindMatrix"),De.setOptional(U,q,"bindMatrixInverse");let pn=q.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),De.setValue(U,"boneTexture",pn.boneTexture,mt))}q.isBatchedMesh&&(De.setOptional(U,q,"batchingTexture"),De.setValue(U,"batchingTexture",q._matricesTexture,mt),De.setOptional(U,q,"batchingIdTexture"),De.setValue(U,"batchingIdTexture",q._indirectTexture,mt),De.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&De.setValue(U,"batchingColorTexture",q._colorsTexture,mt));let Hn=Q.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&xt.update(q,Q,Cn),(Rn||qt.receiveShadow!==q.receiveShadow)&&(qt.receiveShadow=q.receiveShadow,De.setValue(U,"receiveShadow",q.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(Gn.envMap.value=Ot,Gn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(Gn.envMapIntensity.value=X.environmentIntensity),Rn&&(De.setValue(U,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&Ms(Gn,so),yt&&et.fog===!0&&at.refreshFogUniforms(Gn,yt),at.refreshMaterialUniforms(Gn,et,N,B,m.state.transmissionRenderTarget[D.id]),Wr.upload(U,Ui(qt),Gn,mt)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Wr.upload(U,Ui(qt),Gn,mt),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&De.setValue(U,"center",q.center),De.setValue(U,"modelViewMatrix",q.modelViewMatrix),De.setValue(U,"normalMatrix",q.normalMatrix),De.setValue(U,"modelMatrix",q.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let pn=et.uniformsGroups;for(let vn=0,Ml=pn.length;vn<Ml;vn++){let Ss=pn[vn];Wt.update(Ss,Cn),Wt.bind(Ss,Cn)}}return Cn}function Ms(D,X){D.ambientLightColor.needsUpdate=X,D.lightProbe.needsUpdate=X,D.directionalLights.needsUpdate=X,D.directionalLightShadows.needsUpdate=X,D.pointLights.needsUpdate=X,D.pointLightShadows.needsUpdate=X,D.spotLights.needsUpdate=X,D.spotLightShadows.needsUpdate=X,D.rectAreaLights.needsUpdate=X,D.hemisphereLights.needsUpdate=X}function io(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,X,Q){let et=lt.get(D);et.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),lt.get(D.texture).__webglTexture=X,lt.get(D.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:Q,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,X){let Q=lt.get(D);Q.__webglFramebuffer=X,Q.__useDefaultFramebuffer=X===void 0};let bl=U.createFramebuffer();this.setRenderTarget=function(D,X=0,Q=0){R=D,M=X,I=Q;let et=!0,q=null,yt=!1,Ut=!1;if(D){let Ot=lt.get(D);if(Ot.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(U.FRAMEBUFFER,null),et=!1;else if(Ot.__webglFramebuffer===void 0)mt.setupRenderTarget(D);else if(Ot.__hasExternalTextures)mt.rebindTextures(D,lt.get(D.texture).__webglTexture,lt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Xt=D.depthTexture;if(Ot.__boundDepthTexture!==Xt){if(Xt!==null&&lt.has(Xt)&&(D.width!==Xt.image.width||D.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(D)}}let Zt=D.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Ut=!0);let $t=lt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray($t[X])?q=$t[X][Q]:q=$t[X],yt=!0):D.samples>0&&mt.useMultisampledRTT(D)===!1?q=lt.get(D).__webglMultisampledFramebuffer:Array.isArray($t)?q=$t[Q]:q=$t,O.copy(D.viewport),C.copy(D.scissor),T=D.scissorTest}else O.copy(Y).multiplyScalar(N).floor(),C.copy(J).multiplyScalar(N).floor(),T=ht;if(Q!==0&&(q=bl),nt.bindFramebuffer(U.FRAMEBUFFER,q)&&et&&nt.drawBuffers(D,q),nt.viewport(O),nt.scissor(C),nt.setScissorTest(T),yt){let Ot=lt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ot.__webglTexture,Q)}else if(Ut){let Ot=X;for(let Zt=0;Zt<D.textures.length;Zt++){let $t=lt.get(D.textures[Zt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Zt,$t.__webglTexture,Q,Ot)}}else if(D!==null&&Q!==0){let Ot=lt.get(D.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ot.__webglTexture,Q)}S=-1},this.readRenderTargetPixels=function(D,X,Q,et,q,yt,Ut,zt=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot){nt.bindFramebuffer(U.FRAMEBUFFER,Ot);try{let Zt=D.textures[zt],$t=Zt.format,Xt=Zt.type;if(!st.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=D.width-et&&Q>=0&&Q<=D.height-q&&(D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(X,Q,et,q,Bt.convert($t),Bt.convert(Xt),yt))}finally{let Zt=R!==null?lt.get(R).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(D,X,Q,et,q,yt,Ut,zt=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=lt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ot=Ot[Ut]),Ot)if(X>=0&&X<=D.width-et&&Q>=0&&Q<=D.height-q){nt.bindFramebuffer(U.FRAMEBUFFER,Ot);let Zt=D.textures[zt],$t=Zt.format,Xt=Zt.type;if(!st.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.bufferData(U.PIXEL_PACK_BUFFER,yt.byteLength,U.STREAM_READ),D.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+zt),U.readPixels(X,Q,et,q,Bt.convert($t),Bt.convert(Xt),0);let ye=R!==null?lt.get(R).__webglFramebuffer:null;nt.bindFramebuffer(U.FRAMEBUFFER,ye);let Fe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Vf(U,Fe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,re),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,yt),U.deleteBuffer(re),U.deleteSync(Fe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,X=null,Q=0){let et=Math.pow(2,-Q),q=Math.floor(D.image.width*et),yt=Math.floor(D.image.height*et),Ut=X!==null?X.x:0,zt=X!==null?X.y:0;mt.setTexture2D(D,0),U.copyTexSubImage2D(U.TEXTURE_2D,Q,0,0,Ut,zt,q,yt),nt.unbindTexture()};let sa=U.createFramebuffer(),ra=U.createFramebuffer();this.copyTextureToTexture=function(D,X,Q=null,et=null,q=0,yt=null){yt===null&&(q!==0?(Ar("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=q,q=0):yt=0);let Ut,zt,Ot,Zt,$t,Xt,re,ye,Fe,Ae=D.isCompressedTexture?D.mipmaps[yt]:D.image;if(Q!==null)Ut=Q.max.x-Q.min.x,zt=Q.max.y-Q.min.y,Ot=Q.isBox3?Q.max.z-Q.min.z:1,Zt=Q.min.x,$t=Q.min.y,Xt=Q.isBox3?Q.min.z:0;else{let Hn=Math.pow(2,-q);Ut=Math.floor(Ae.width*Hn),zt=Math.floor(Ae.height*Hn),D.isDataArrayTexture?Ot=Ae.depth:D.isData3DTexture?Ot=Math.floor(Ae.depth*Hn):Ot=1,Zt=0,$t=0,Xt=0}et!==null?(re=et.x,ye=et.y,Fe=et.z):(re=0,ye=0,Fe=0);let Me=Bt.convert(X.format),qt=Bt.convert(X.type),Le;X.isData3DTexture?(mt.setTexture3D(X,0),Le=U.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(mt.setTexture2DArray(X,0),Le=U.TEXTURE_2D_ARRAY):(mt.setTexture2D(X,0),Le=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,X.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,X.unpackAlignment);let ce=U.getParameter(U.UNPACK_ROW_LENGTH),Cn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),sr=U.getParameter(U.UNPACK_SKIP_PIXELS),Rn=U.getParameter(U.UNPACK_SKIP_ROWS),so=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ae.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ae.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Zt),U.pixelStorei(U.UNPACK_SKIP_ROWS,$t),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Xt);let De=D.isDataArrayTexture||D.isData3DTexture,Gn=X.isDataArrayTexture||X.isData3DTexture;if(D.isDepthTexture){let Hn=lt.get(D),pn=lt.get(X),vn=lt.get(Hn.__renderTarget),Ml=lt.get(pn.__renderTarget);nt.bindFramebuffer(U.READ_FRAMEBUFFER,vn.__webglFramebuffer),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ml.__webglFramebuffer);for(let Ss=0;Ss<Ot;Ss++)De&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(D).__webglTexture,q,Xt+Ss),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.get(X).__webglTexture,yt,Fe+Ss)),U.blitFramebuffer(Zt,$t,Ut,zt,re,ye,Ut,zt,U.DEPTH_BUFFER_BIT,U.NEAREST);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||D.isRenderTargetTexture||lt.has(D)){let Hn=lt.get(D),pn=lt.get(X);nt.bindFramebuffer(U.READ_FRAMEBUFFER,sa),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ra);for(let vn=0;vn<Ot;vn++)De?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Hn.__webglTexture,q,Xt+vn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Hn.__webglTexture,q),Gn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,pn.__webglTexture,yt,Fe+vn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,pn.__webglTexture,yt),q!==0?U.blitFramebuffer(Zt,$t,Ut,zt,re,ye,Ut,zt,U.COLOR_BUFFER_BIT,U.NEAREST):Gn?U.copyTexSubImage3D(Le,yt,re,ye,Fe+vn,Zt,$t,Ut,zt):U.copyTexSubImage2D(Le,yt,re,ye,Zt,$t,Ut,zt);nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Gn?D.isDataTexture||D.isData3DTexture?U.texSubImage3D(Le,yt,re,ye,Fe,Ut,zt,Ot,Me,qt,Ae.data):X.isCompressedArrayTexture?U.compressedTexSubImage3D(Le,yt,re,ye,Fe,Ut,zt,Ot,Me,Ae.data):U.texSubImage3D(Le,yt,re,ye,Fe,Ut,zt,Ot,Me,qt,Ae):D.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,yt,re,ye,Ut,zt,Me,qt,Ae.data):D.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,yt,re,ye,Ae.width,Ae.height,Me,Ae.data):U.texSubImage2D(U.TEXTURE_2D,yt,re,ye,Ut,zt,Me,qt,Ae);U.pixelStorei(U.UNPACK_ROW_LENGTH,ce),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Cn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,sr),U.pixelStorei(U.UNPACK_SKIP_ROWS,Rn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,so),yt===0&&X.generateMipmaps&&U.generateMipmap(Le),nt.unbindTexture()},this.initRenderTarget=function(D){lt.get(D).__webglFramebuffer===void 0&&mt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?mt.setTextureCube(D,0):D.isData3DTexture?mt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?mt.setTexture2DArray(D,0):mt.setTexture2D(D,0),nt.unbindTexture()},this.resetState=function(){M=0,I=0,R=null,nt.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};function qr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new le,c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=vd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let p=vd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function vd(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Se(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+f,p,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Be=n=>(n-800)/90,ke=n=>(n-530)/49,ms=(n,t)=>({x:n*90+800,y:t*49+530}),ue=(n,t,e,i,s=0,r="stone",a=s)=>({l:n,n:t,r:e,b:i,h:s,mat:r,end:a}),dn=(n,t,e,i,s,r=0,a="brick")=>ue(n,t,e,i,s,a,r),yd=n=>({tiles:[ue(-6,-6,6,3,0,n?"walnut":"indigo"),dn(-1.65,3,1.65,5,0,-.9,"wood"),ue(-4,5,4,8,-.9,"wood")],blocks:[...n?[[-.73,-4.55,.73,-3.12]]:[[-1.2,.42,-.71,1.86],[.71,.42,1.2,1.86]],[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),en={quay:{tiles:[ue(-13,-3,13,5,0,"stone"),ue(-2,5,2,10.6,0,"wood"),ue(2,7.4,7.6,10.6,0,"wood"),ue(-7.6,7.4,-2,10.6,0,"wood"),ue(-6.1,5,-3.85,7.4,0,"wood"),ue(3.85,5,6.1,7.4,0,"wood"),ue(-13,-5,-9,-3),ue(9,-5,13,-3),dn(-2.22,-8,2.22,-3,2.4),dn(-12.7,-8,-9.25,-5,2.4),dn(9.25,-8,12.7,-5,2.4),ue(-13,-14,13,-8,2.4,"cobble"),dn(-5.6,-17,-2.35,-14,3.9,2.4),ue(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-7.55,9.62,-5.88,10.6],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[ue(-9.27,-4,9.27,4,0,"walnut"),dn(-1.3,4,1.3,6.75,0,-1.4,"wood"),ue(-9,6.75,8.75,11,-1.4,"walnut"),dn(-4.55,4,-2.38,6.75,0,-1.4,"wood")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[.17,1.55,2.21,2.31],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[ue(-10,-3.38,10,3.38,0,"slate"),dn(-10,3.38,-7.9,6.1,0,-1.5,"brass"),dn(7.9,3.38,10,6.1,0,-1.5,"brass"),ue(-10,6.1,10,9.4,-1.5,"wood"),ue(-1.55,3.38,1.55,6.1,0,"slate",-1.5),ue(-2,9.4,2,11.5,-1.5,"indigo")],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[ue(-12,-2,-5,8,0,"moss"),ue(5,-2,12,8,0,"moss"),ue(-5,4.55,5,7.22,0,"wood"),ue(-1.82,1.04,1.82,4.55,0,"indigo"),dn(-10.8,-6,-7.5,-2,2.1,0,"moss"),dn(6.72,-6,9.93,-2,2.1,0,"moss"),ue(-12,-11,-4,-6,2.1,"moss"),ue(4,-11.5,12,-6,2.1,"moss"),ue(-4,-9.59,4,-6.44,2.1,"wood"),dn(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),ue(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-.78,1,.78,1.89],[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[ue(-9.7,0,9.7,8,0,"slate"),dn(-2.95,-4,2.95,0,1.8,0),ue(-8,-8,8,-4,1.8,"slate"),dn(-5.96,-11,-3,-8,3.4,1.8),dn(3,-11,5.96,-8,3.4,1.8),ue(-7.2,-15.6,7.2,-11,3.4,"slate"),dn(-1.59,-11,1.59,-8,3.4,1.8,"indigo")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-2,-15.6,2,-14.5]]},clock:yd(!0),customs:yd(!1)},bd=en.pass.tiles,Md=bd.concat([{...ue(12,2.63,15.6,4.83,0,"indigo"),moving:!0},{...ue(15.6,1.95,18.3,5.36,0,"moss"),moving:!0}]);en.pass.tiles=Md;function Sd(n){let t=n?Md:bd;en.pass.tiles!==t&&(en.pass.tiles=t,ll.delete("pass"))}var wd=({l:n,n:t,r:e,b:i},s,r)=>s>=n-1e-7&&s<=e+1e-7&&r>=t-1e-7&&r<=i+1e-7,hl=(n,t)=>n.h+(n.end-n.h)*(t-n.n)/(n.b-n.n);function qo(n,t,e,i,s){let r=1.38+.5*s,a=r;for(let o of en[n].tiles){if(o.h===o.end||t<o.l||t>o.r)continue;let l=Math.max(0,1-Math.max(0,o.n-e,e-o.b)/.67),c=(o.b-o.n)/Math.ceil(Math.abs(o.h-o.end)/.158),h=Math.min(r,c*2*(1+s)/Math.max(.01,Math.abs(i)));a=Math.min(a,r+(h-r)*l*l*(3-2*l))}return a}function wn(n,t,e){let i=en[n]?.tiles.find(s=>wd(s,t,e));return i?hl(i,e):0}function Yr(n,t,e){let i=en[n];if(i.blocks.some(([s,r,a,o])=>t>=s-.21&&t<=a+.21&&e>=r-.21&&e<=o+.21))return!1;for(let[s,r]of d_)if(!i.tiles.some(a=>wd(a,t+s,e+r)))return!1;return!0}var d_=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],Td={};for(let[n,t]of Object.entries(en)){let e=new Set,i=new Set;for(let{l:s,n:r,r:a,b:o}of t.tiles)for(let l of[-.25,0,.25])e.add(s+l),e.add(a+l),i.add(r+l),i.add(o+l);for(let[s,r,a,o]of t.blocks)e.add(s-.21),e.add(a+.21),i.add(r-.21),i.add(o+.21);Td[n]=[[...e],[...i]]}function xn(n,t,e,i,s){if(!Yr(n,i,s))return!1;let r=i-t,a=s-e,[o,l]=Td[n],c=[0,1];if(r)for(let h of o){let f=(h-t)/r;f>0&&f<1&&c.push(f)}if(a)for(let h of l){let f=(h-e)/a;f>0&&f<1&&c.push(f)}c.sort((h,f)=>h-f);for(let h=1;h<c.length;h++){let f=(c[h-1]+c[h])*.5;if(!Yr(n,t+r*f,e+a*f))return!1}return!0}var ll=new Map,p_=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function Ad(n){if(ll.has(n))return ll.get(n);let t=[],e=new Map,i=(r,a)=>a*512+r,s=en[n].tiles;for(let r=Math.floor(Math.min(...s.map(a=>a.l))*4);r<=Math.max(...s.map(a=>a.r))*4;r++)for(let a=Math.floor(Math.min(...s.map(o=>o.n))*4);a<=Math.max(...s.map(o=>o.b))*4;a++)Yr(n,r/4,a/4)&&(e.set(i(r,a),t.length),t.push({x:r/4,z:a/4,edges:[]}));for(let r of t)for(let[a,o]of p_){let l=e.get(i(4*r.x+a,4*r.z+o));l!==void 0&&xn(n,r.x,r.z,t[l].x,t[l].z)&&r.edges.push([l,a*o?Math.SQRT2:1])}return ll.set(n,t),t}function Xh(n,t,e){let i=1/0,s=0;for(let r=0;r<n.length;r++){let a=(n[r].x-t)**2+(n[r].z-e)**2;a<i&&(i=a,s=r)}return s}function Ed(n,t,e){if(Yr(n,t,e))return ms(t,e);let i=Ad(n),s=i[Xh(i,t,e)];return ms(s.x,s.z)}function Cd(n,t,e){let i=Be(t.x),s=ke(t.y),r=Be(e.x),a=ke(e.y);if(xn(n,i,s,r,a))return[ms(r,a)];let o=Ad(n),l=Xh(o,i,s),c=Xh(o,r,a),h=new Int32Array(o.length).fill(-1),f=new Float64Array(o.length).fill(1/0),d=new Uint8Array(o.length),u=new Map([[l,0]]);for(f[l]=0;u.size;){let m,v=1/0;for(let[_,y]of u)y<v&&(m=_,v=y);if(m===c)break;u.delete(m),d[m]=1;for(let[_,y]of o[m].edges){let b=f[m]+y;d[_]||b>=f[_]||(f[_]=b,h[_]=m,u.set(_,b+Math.hypot(o[_].x-o[c].x,o[_].z-o[c].z)*4))}}if(!Number.isFinite(f[c]))return[];let p=[{x:r,z:a}];for(let m=c;m!==-1;m=h[m])p.push(o[m]);let x=[],g={x:i,z:s};for(;p.length;){let m=p.findIndex(v=>xn(n,g.x,g.z,v.x,v.z));if(m<0)return[];g=p[m],x.push(ms(g.x,g.z)),p.length=m}return x}var dt=Math.PI,se=dt*2,Rd=dt/180;function Id(n=351){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}var rb=Id();function qh(n,t=!1){let e=new Qe(n);return e.colorSpace=Ke,e.wrapS=e.wrapT=Sr,e.magFilter=t?cn:gn,e.anisotropy=t?1:4,e.needsUpdate=!0,e}function m_(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new Ro(n)}var Pd=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic","indigo","bond","ivory","via","die","chrono","cell","register"],Ld=Pd,ul=class{constructor(t,e,i){this.scene=t,this.images=e,this.key=i,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=m_(),this.r=Id(i.charCodeAt(0)*17+i.length),this.cube=new he,this.bill=new Sn}tex(t){return this.maps[t]||(this.maps[t]=qh(this.images[t])),this.maps[t]}surface(t){let e=String(t);if(this.mats[e])return this.mats[e];let i=Pd.indexOf(e),s;if(i<0)s=new un({vertexColors:!0});else{let r=i>=18&&i<27,a={vertexColors:!0,map:this.tex(t),side:r?je:Ln,alphaTest:r?.45:0};["brass","slate","greenroof","walnut","indigo","bond","ivory","via","die","chrono"].includes(t)?s=new ve({...a,specular:t==="brass"?9793084:4602939,shininess:26}):s=new un(a),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial","cell","die","chrono"].includes(t)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(t)?.65:.33))}return this.mats[e]=s}put(t,e,i,s,r,a=1,o=1,l=1,c=[0,0,0],h=[1,1],f=16777215,d=!0){let u=typeof e=="number"?"flat":e;u==="flat"&&(f=e);let p=u+Number(d);this.groups.has(p)||this.groups.set(p,{type:u,casts:d,geos:[]});let x=t.index?t.toNonIndexed():t.clone(),{uv:g,position:m}=x.attributes,v=new Float32Array(m.count*3),_=new Ft(f);for(let y=0;y<m.count;y++)v[y*3]=_.r,v[y*3+1]=_.g,v[y*3+2]=_.b,g.setXY(y,g.getX(y)*h[0],g.getY(y)*h[1]);x.setAttribute("color",new Se(v,3)),x.scale(a,o,l),x.applyMatrix4(new jt().makeRotationFromEuler(new bn(...c,"YXZ"))),x.translate(i,s,r),this.groups.get(p).geos.push(x)}box(t,e,i,s,r,a,o,l=[0,0,0],c=[1,1],h=16777215,f=!0){this.put(this.cube,o,t,e,i,s,r,a,l,c,h,f)}panel(t,e,i,s,r,a,o=[0,0,0],l=[1,1],c=16777215,h=!1){this.put(this.bill,a,t,e,i,s,r,1,o,l,c,h)}floor(t,e,i,s,r,a=1,o=1,l=0,c=16777215){this.panel(t,l,e,i,s,r,[-dt/2,0,0],[a,o],c)}cyl(t,e,i,s,r,a,o=s,l=12,c=[0,0,0],h=!0){this.put(new Mn(o,s,r,l),a,t,e,i,1,1,1,c,[1,1],16777215,h)}hoop(t,e,i,s,r,a,o=0,l=0,c=se){this.put(new Zn(s,r,6,Math.max(16,Math.ceil(c*6)),c),a,t,e,i,1,1,1,[o,l,0])}beam(t,e,i,s){let r=new k(...t),a=new k(...e),o=a.clone().sub(r),l=new Mn(i,i*1.1,o.length(),7);l.applyQuaternion(new hi().setFromUnitVectors(new k(0,1,0),o.normalize()));let c=r.lerp(a,.5);this.put(l,s,c.x,c.y,c.z)}mesh(t,e,i,s,r,a=!1){let o=new Re(t,e);return o.position.set(i,s,r),o.castShadow=a,o.receiveShadow=a,this.scene.add(o),o}glow(t,e,i,s,r,a=.6){let o=new Fs(new ls({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:Jn,opacity:a,fog:!1}));return o.position.set(t,e,i),o.scale.set(r,r,1),this.scene.add(o),this.effects.push(l=>o.material.opacity=a*(.94+.06*Math.sin(4*l+t*9))),o}contact(t,e,i,s,r,a=.64){let o=this.mesh(this.bill,new Ge({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:a}),t,e+.018,i);return o.scale.set(s,r,1),o.rotation.x=-dt/2,o}lamp(t,e,i,s,r,a,o=.07){let l=new No(s,r,a,1.65);return l.position.set(t,e,i),this.scene.add(l),this.effects.push(c=>l.intensity=r*(1+o*Math.sin(2*c+t*8)+o*.38*Math.cos(6*c))),l}luminous(t,e,i,s,r,a=1.4){return this.mesh(t,new Ge({color:new Ft(r).multiplyScalar(a)}),e,i,s)}finish(){for(let{type:t,geos:e,casts:i}of this.groups.values()){let s=this.mesh(qr(e,!1),this.surface(t),0,0,0,i);s.receiveShadow=!0,s.name=t;for(let r of e)r.dispose()}return this.groups.clear(),this}dispose(){let t=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&t.add(e.material),e.shadow&&e.shadow.dispose()}),t.forEach(e=>e.dispose())}};var Zr=12814921,Yh=8669232,Yo=1651e3,Dd=3700332,Zo=15251820,g_=[-dt/2,0,0],Si=[0,0,0];function Ud(n){let t=new ve({vertexColors:!0,specular:6308140,shininess:28});t.customProgramCacheKey=()=>"chased-metal",n.mats.inlay=t;let e={value:new k};n.signal=e;let i={quay:r=>r.stage>=2,clock:r=>r.finds.includes("divider"),customs:r=>r.finds.includes("tickets"),vault:r=>r.pump>=2,lab:r=>r.stage>=5,pass:r=>r.relay.length===3,spire:r=>r.checked}[n.key],s;return n.effects.push((r,a,o,l)=>{let c=i(a)?1:0;s=s==null||!r?c:pe.damp(s,c,4.5,l),e.value.set(r,s,r?1:0)}),(r,a,o=Zr,l=.075)=>{let c=[],h=[],f=[],d=[],u=a.map(([m,v])=>new Mt(m,v));c.push(u[0]);for(let m=1;m<u.length-1;m++){let v=u[m],_=u[m-1],y=u[m+1],b=Math.min(.235,_.distanceTo(v)*.38,y.distanceTo(v)*.38);if(b<.001)continue;let M=R=>R.clone().sub(v).setLength(b).add(v),I=new Dr(M(_),v,M(y));c.push(...I.getPoints(5))}c.push(u.at(-1));let p=0,x=Math.max(.07,l*1.44);for(let m=0;m<c.length;m++){let v=c[m],_=c[m-1],y=c[m+1],b=R=>R.clone().sub(v).normalize(),M=(y?b(y):new Mt).sub(_?b(_):new Mt).normalize();_&&(p+=_.distanceTo(v));for(let R of[-1,1])h.push(v.x-M.y*x*R,r,v.y+M.x*x*R),f.push(p,R);let I=2*m;m&&d.push(I-2,I-1,I,I,I-1,I+1)}let g=new le;g.setAttribute("position",new Kt(h,3)),g.setAttribute("uv",new Kt(f,2)),g.setIndex(d),g.computeVertexNormals(),n.put(g,"inlay",0,0,0,1,1,1,Si,[1,1],o,!1),g.dispose()}}function Nd(n,t){n.uniforms.signal=t.signal,n.vertexShader=`varying vec2 channel;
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
    #include <opaque_fragment>`)}function Fd(n,t,e,i,s=.56){let r=s*.425;n.cyl(t,e+.001,i,r,.012,Yh,r*.91,8,Si,!1),n.cyl(t,e+.012,i,r*.9,.011,Yo,r*.83,8,Si,!1),n.cyl(t,e+.021,i,r*.63,.011,Zr,r*.55,8,Si,!1),n.cyl(t,e+.03,i,r*.34,.009,Dd,r*.27,6,Si,!1);for(let a of[-1,1])n.box(t+a*r*.71,e+.021,i,r*.17,.012,r*.2,Zo,Si,[1,1],16777215,!1)}function $s(n,t,e,i,s,r="chrono",a=Dd){let o=s/2,l=(c,h,f,d=48)=>n.cyl(t,e+h,i,s*c,.008,f,s*c-.008,d,Si,!1);l(1,.001,Yh,24),l(.969,.009,"brass",24),l(.942,.017,Yo,48),l(.843,.025,a,48),l(.809,.033,Yh,48),l(.776,.041,Yo,48),n.put(new hn(.743*s,64),r,t,e+.047,i,1,1,1,g_,[1,1],14868178,!1),n.hoop(t,e+.05,i,.744*s,.026*o,Zo,dt/2);for(let c=0;c<64;c++){let h=se*c/64,f=Math.cos(h),d=Math.sin(h),u=c%8===0,p=(x,g,m,v,_,y=0)=>n.box(t+s*f*x,e+g,i+s*d*x,m*o,.012,v*o,_,[0,-h+y,0],[1,1],16777215,!1);if(p(.894,.03,u?.22:c%2?.056:.105,u?.061:.026,c%2?Zr:Zo),!!u){p(.804,.053,.186,.186,Zr,dt/4),p(.804,.062,.128,.128,Yo,dt/4),p(.804,.072,.076,.076,c%16===0?8443834:Zo,dt/4);for(let x of[-1,1]){let g=h+x*.118;n.cyl(t+s*.911*Math.cos(g),e+.037,i+s*.911*Math.sin(g),.031*o,.014,Zr,.018*o,6,Si,!1)}}}if(r!=="chrono"){for(let c=0;c<4;c++){let h=c*dt/2,f=Math.sin(h),d=Math.cos(h);for(let u=-3;u<=3;u++){let p=u*.093*o;n.box(t+d*s*.24-f*p,e+.059,i+f*s*.24+d*p,.194*o,.015,.041*o,Zo,[0,-h,0],[1,1],16777215,!1)}}n.box(t,e+.067,i,s*.433,.023,s*.433,Zr,Si,[1,1],16777215,!1),n.box(t,e+.083,i,s*.39,.014,s*.39,Yo,Si,[1,1],16777215,!1),n.floor(t,i,s*.35,s*.35,"chip",1,1,e+.093,12705754)}}var Jo=class n extends Re{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new We;let i=this,s=e.color!==void 0?new Ft(e.color):new Ft(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||n.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Xn,f=new k,d=new k,u=new k,p=new jt,x=new k(0,0,-1),g=new ee,m=new k,v=new k,_=new ee,y=new jt,b=this.camera,M=new yn(r,a,{samples:c,type:bi}),I=new Xe({name:l.name!==void 0?l.name:"unspecified",uniforms:nl.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});I.uniforms.tDiffuse.value=M.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=y,this.material=I,this.onBeforeRender=function(R,S,w){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(w.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),p.extractRotation(w.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(u),v.subVectors(d,x),v.reflect(f).negate(),v.add(d),b.position.copy(m),b.up.set(0,1,0),b.up.applyMatrix4(p),b.up.reflect(f),b.lookAt(v),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(b.projectionMatrix),y.multiply(b.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(b.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=b.projectionMatrix;_.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],_.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],_.z=-1,_.w=(1+C.elements[10])/C.elements[14],g.multiplyScalar(2/g.dot(_)),C.elements[2]=g.x,C.elements[6]=g.y,C.elements[10]=g.z+1-o,C.elements[14]=g.w,i.visible=!1;let T=R.getRenderTarget(),A=R.xr.enabled,L=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(M),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,b),R.xr.enabled=A,R.shadowMap.autoUpdate=L,R.setRenderTarget(T);let P=w.viewport;P!==void 0&&R.state.viewport(P),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};Jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var js=14788180,$o=2636100,Ks=9658415;function Zh(n,t,e){let i,s,r=0;n.effects.push((a,o)=>{let l=e(o);if(!a||!i)s=l,r=a?r:0;else{let c=Math.min(.12,Math.max(0,a-i)),h=pe.damp(s,l,4.7,c);r+=c*(h+s)*.5,s=h}i=a,t.rotation.z=r})}var fl=class extends ul{plant(t,e,i,s,r="leaves",a=!0){let o=a?3:1;for(let l=0;l<o;l++)this.panel(t,e+l*s*.045,i+l*.035,s,s*.94,r,[-.18-l*.22,(l===1?-1:l===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(t,e,i,s="leaves",r=0){this.cyl(t,r+i*.29,e,i*.067,i*.6,"wood",i*.035,9);for(let a=0;a<8;a++){let o=a*2.4,l=a/8,c=Math.cos(o)*i*l*.42,h=Math.sin(o)*i*l*.39,f=r+i*(.93-l*.38);this.beam([t,r+i*.31,e],[t+c,f,e+h],i*.03,5453611),this.plant(t+c,f,e+h,i*(.54+this.r()*.25),s)}r>=0&&this.contact(t,r,e,i*.88,i*.74)}pot(t,e,i=.8,s="pink",r=0){this.cyl(t,r+i*.26,e,i*.22,i*.52,11031089,i*.35),this.cyl(t,r+i*.49,e,i*.37,i*.1,16759153),this.plant(t,r+i*.78,e,i*1.22,s),r<.1&&this.contact(t,r,e,i*1.7,i)}lantern(t,e,i,s=1,r=0,a=!1){if(r){this.cyl(t,e+r*.5,i,.056*s,r,$o);for(let[o,l]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(t,e+o,i,l*s,.13,Ks);e+=r}this.cyl(t,e,i,.23*s,.11*s,$o,.17*s,6),this.cyl(t,e+.51*s,i,.33*s,.25*s,$o,.07*s,6),this.cyl(t,e+.66*s,i,.065*s,.18*s,js,.025*s),this.luminous(new Mn(.18*s,.125*s,.38*s,6),t,e+.22*s,i,16759880,3.6);for(let o=0;o<6;o++){let l=o*dt/3;this.cyl(t+Math.cos(l)*.17*s,e+.22*s,i+Math.sin(l)*.17*s,.017*s,.39*s,Ks,.017*s,5)}this.glow(t,e+.2*s,i+.21*s,16755506,2.25*s,.88),a&&this.lamp(t,e+.18*s,i+.4*s,16750656,5.9*s,4.3*s)}column(t,e,i=5,s=.42,r="brick",a=0){this.cyl(t,a+i/2,e,s,i,r,s*.89,12);for(let[o,l,c,h]of[[.17,1.55,.34,r],[.38,1.37,.1,js],[.51,1.17,.13,r],[i-.41,1.23,.13,js],[i-.18,1.57,.31,r]])this.cyl(t,a+o,e,s*l,c,h,s*l,12)}rail(t,e,i,s=0,r=!1,a=.78){let o=Math.max(1,Math.round((e-t)/1.8)),l=(e-t)/o,c=r?"wood":"brick";for(let h=0;h<=o;h++){let f=t+h*l;if(this.box(f,s+a*.55,i,.27,1.1*a,.26,c),this.box(f,s+a*1.16,i,.35,.087,.34,js),h===o)break;if(r)this.beam([f,s+.08,i],[f+l,s+a*.77,i],.044,Ks),this.beam([f,s+a*.77,i],[f+l,s+.08,i],.044,Ks);else for(let d=1;d<5;d++)this.cyl(f+l*d/5,s+a*.5,i,.068,a*.86,c,.052,7)}this.box((t+e)*.5,s+a*.88,i,e-t,.13,.18,c,[0,0,0],[o,1]),this.box((t+e)*.5,s+.07,i,e-t,.15,.24,c,[0,0,0],[o,1])}barrel(t,e,i=1,s=0){this.cyl(t,s+.43*i,e,.38*i,.86*i,"wood",.38*i);for(let r of[.1,.67,.84])this.cyl(t,s+r*i,e,.393*i,.054*i,$o);this.cyl(t,s+.878*i,e,.334*i,.025,"wood"),this.contact(t,s,e,1.6*i,1.1*i)}stalls(t,e,i=!0){let s=i?1342849:12535848;this.box(t,.45,e,2.65,.9,1,"wood"),this.box(t,.937,e,2.82,.11,1.14,Ks);for(let r of[-1,1])this.cyl(t+r*1.21,1.57,e-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let a=t+(r-4)*.348,o=r%2?16771496:s;this.box(a,2.68,e,.35,.072,1.92,o,[.43,0,0]),this.box(a,2.17,e+.87,.35,.31,.062,o),this.cyl(a,2.024,e+.87,.177,.064,o,.177,12,[dt*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(t+r*.72,1.24,e+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(t-1.22,1.31,e+.36,.72)}arch(t,e,i,s,r="brick"){for(let a=0;a<19;a++){let o=(a+.5)*dt/19;this.box(t+Math.cos(o)*s,e+Math.sin(o)*s,i,a===9?.4:.28,s*.163,.36,r,[0,0,o])}this.hoop(t,e,i+.19,s-.13,.037,js,0,0,dt)}cog(t,e,i,s,r=.26,a=12683066){let o=new Vi;o.position.set(t,e,i),this.scene.add(o);let l=new ve({vertexColors:!0,specular:15184744,shininess:33}),c=[];function h(u,p=0,x=0,g=0,m=a){u.rotateZ(p),u.translate(Math.cos(p)*x,Math.sin(p)*x,g);let{count:v}=u.attributes.position,_=new Float32Array(v*3),y=new Ft(m);for(let b=0;b<v;b++)y.toArray(_,b*3);u.setAttribute("color",new Se(_,3)),c.push(u.index?u.toNonIndexed():u)}let f=(u,p,x,g)=>h(new Mn(u*s,u*s,p*s,12).rotateX(dt/2),0,0,x*s,g);h(new Zn(s*.86,s*.116,6,40)),h(new Zn(s*.78,s*.026,5,40),0,0,s*.087,16764795),f(.234,.26,0,a),f(.183,.044,.141,16764803),f(.147,.038,.169,1389636),f(.066,.044,.194,5611417);for(let u=0;u<20;u++)h(new he(.18*s,.125*s,.16*s),se*u/20,.982*s);for(let u=0;u<8;u++){let p=dt*u/4;h(new he(s*.67,.09*s,.132*s),p,s*.49),h(new he(s*.493,.03*s,.024*s),p,s*.504,s*.072,16764279),h(new he(.117*s,.125*s,.039*s),p,s*.875,s*.119,6897973),h(new Mn(.037*s,.04*s,.035*s,6).rotateX(dt/2),p,s*.875,s*.146,16767626)}let d=new Re(qr(c),l);return d.castShadow=d.receiveShadow=!0,o.add(d),typeof r=="function"?Zh(this,o,r):this.effects.push(u=>o.rotation.z=u*r),o}gem(t,e,i,s,r=5435903){let a,o;if(this.key==="arena")a=this.luminous(new Yn(s),t,e,i,r,1.65),a.scale.y=1.76,o=this.mesh(new Yn(s*1.04),new Ge({color:16772540,wireframe:!0}),t,e,i),o.scale.y=a.scale.y;else{let c=[[0,-1.63],[.76,-.53],[.93,0],[.87,.42],[.44,1.25],[.22,1.48],[0,1.48]],h=new Lo(c.map(([p,x])=>new Mt(s*p,s*x)),8),f=h.attributes.position,d=[];for(let p=0;p<f.count;p++){let x=p%c.length,g=[.068,.132,.47,.215,.62,.8,.85][x]*(Math.floor(p/c.length)%2?.64:1);d.push(g*.69,g,g*.96)}h.setAttribute("color",new Kt(d,3));let u=new ve({color:r,vertexColors:!0,flatShading:!0,shininess:47,specular:13762549,emissive:795440});a=this.mesh(h,u,t,e,i),o=this.mesh(new Zn(s*.947,s*.047,5,8).rotateX(dt/2),new ve({color:js}),t,e,i)}let l=this.glow(t,e,i+.08,r,6*s,this.key==="arena"?.6:.43);return this.effects.push(c=>{a.position.y=o.position.y=e+.08*Math.sin(c*2.35+t),a.rotation.y=o.rotation.y=c*1.6}),this.hoop(t,e-.19,i,s*1.42,.028,js,1.34),{core:a,halo:l}}wheel(t,e,i,s,r){let a=this.cog(t,e,i,s,r,9986866);for(let o=0;o<14;o++){let l=se*o/14,c=this.mesh(new he(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);c.material.vertexColors=!1,c.rotation.z=l,c.position.set(s*Math.cos(l),s*Math.sin(l),0),a.add(c)}return this.hoop(t,e,i+s*.2,s*.88,.074,Ks),a}water(t,e,i,s,r,a=!1,o=!1){if(!a&&this.reflect&&(["quay","pass","vault"].includes(this.key)||this.battlefield?.mirror)){let h=new Jo(new Sn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:o?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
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
            }`}});h.position.set(t,e,i),h.rotation.x=-dt/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(f=>h.material.uniforms.clock.value=f);return}let l=new Xe({side:je,uniforms:{clock:{value:0},dim:{value:o?.36:1},vertical:{value:a?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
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
      }`}),c=this.mesh(new Sn(s,r),l,t,e,i);c.rotation.x=a?0:-dt/2,this.effects.push(h=>l.uniforms.clock.value=h)}};function Jr(n,t,e,i,s,r,a,o){n.cyl(t,e+r*.5,i,s,r,a,s,12,[0,0,0],!1),n.cyl(t,e+r-.172,i,s*1.08,.22,3158854,s*1.14),n.cyl(t,e+r,i,s*1.13,.2,15182930,s*1.13),n.cyl(t,e+r-1.53,i,s*1.054,.127,9788985,s*1.066),n.cyl(t,e+r-1.62,i,s*1.017,.061,14988400,s*1.018),n.cyl(t,e+r+s*.8,i,s*1.24,s*1.65,o,s*.05,10,[0,0,0],!1),n.cyl(t,e+r+s*1.8,i,.08,.65,15182930,.022);for(let l=-1;l<=1;l++){let c=l*.82,h=t+Math.sin(c)*s,f=i+Math.cos(c)*s;n.box(h,e+r-.921,f,.551*s,1.123,.087,$o,[0,c,0]),n.panel(h+Math.sin(c)*.052,e+r-.941,f+Math.cos(c)*.052,.47*s,.99,"window",[0,c,0]),n.box(h,e+r-1.435,f,.67*s,.11,.268,Ks,[0,c,0])}}function dl(n,t,e,i,s){let r=n.mesh(new hn(s,48),new Ge({map:n.tex("rose")}),t,e,i);n.hoop(t,e,i,s,.094,15182930);for(let a=0;a<3;a++){let o=n.mesh(new Zn(s*(1.24+a*.13),.04,7,76),new ve({color:15182930,emissive:10440469}),t,e,i,!0);n.effects.push(l=>o.rotation.set(.84+a*.81,l*.27+a*1.39,l*.45,"ZXY"))}n.effects.push((a,o)=>r.rotation.z=a*(o.stage>=8?.36:.083)),n.glow(t,e,i+.2,4127487,s*2.69,.58)}var Bd=4728882,Ti=1386808,jn=10640689,Ue=15183456,gs=16768923,Od={watch:8601132,custom:1201001,pump:2516316,lab:2380410,side:6897994},Fn=n=>[0,0,n],wi=[dt/2,0,0];function $r(n,t,e,i,s,r,a=0){let o=e-a;for(let c of[-1,1]){let h=t+c*s;n.box(h,a+o*.5,i,.211,o,.24,Ti),n.box(h,a+o*.5,i+.111,.128,o,.082,r),n.box(h-c*.051,a+o*.5,i+.16,.026,o,.035,Ue);for(let[f,d,u,p]of[[a+.17,.34,.34,"quaywall"],[a+.38,.29,.075,jn],[e-.16,.25,.09,Ue],[e-.05,.34,.11,"brass"]])n.box(h,f,i+.052,d,u,.32,p)}let l=11;for(let c=0;c<l;c++){let h=(c+.5)*dt/l,f=s+.029,d=Math.cos(h),u=Math.sin(h),p=c%5===0;n.box(t+f*d,e+f*u,i+.122,p?.248:.166,s*.264,.173,p?"brass":r,Fn(h)),c%2===1&&n.box(t+f*d,e+f*u,i+.218,.071,.071,.046,gs,Fn(h+dt*.25))}n.hoop(t,e,i+.217,s-.061,.026,Ue,0,0,dt),n.box(t,e+s,i+.218,.194,.194,.109,Ti,Fn(dt*.25)),n.box(t,e+s,i+.281,.112,.112,.051,7331020,Fn(dt*.25))}function x_(n,t,e,i,s,r,a){let o=r==="lab"||r==="pump",l=Math.min(.478,s*.265);n.box(t,e+1.47,i+.27,.051,1.66,.043,a);for(let f of[1.08,2.14])n.box(t,e+f,i+.269,s,.046,.045,jn);for(let f of[-1,1]){let d=t+f*s*.311;n.box(d,e+1.56,i+.267,.037,1.68,.035,Ue),n.box(d,e+2.14,i+.303,.107,.107,.056,gs,Fn(dt/4)),n.beam([d,e+2.14,i+.288],[t+f*.067,e+2.51,i+.288],.024,jn)}if(!o)return;let c=e+1.65;if(n.cyl(t,c,i+.312,l+.059,.101,a,l+.03,24,wi),n.hoop(t,c,i+.388,l,.041,Ue),r==="pump"){n.cyl(t,c,i+.384,l*.86,.03,Ti,l*.86,24,wi);for(let d=0;d<9;d++){let u=dt*(d-1)/6;n.box(t+Math.cos(u)*l*.71,c+Math.sin(u)*l*.71,i+.418,l*.19,.034,.032,d===0?16091223:gs,Fn(u))}let f=n.luminous(new he(.032,l*.64,.03).translate(0,l*.32,0),t,c,i+.434,16763766);n.effects.push((d,u,p,x)=>{let g=(u.pump>=2?-.67:.71)+.075*Math.sin(d*1.34+t);f.rotation.z=d?f.rotation.z+(g-f.rotation.z)*(1-Math.exp(-x*5)):g})}else{n.cyl(t,c,i+.387,l*.9,.034,Ti,l*.9,20,wi),n.hoop(t,c,i+.415,l*.69,.024,8437682);for(let f=0;f<8;f++){let d=f*dt/4;n.box(t+Math.cos(d)*l*.6,c+Math.sin(d)*l*.6,i+.437,l*.57,.043,.05,f%2?jn:Ue,Fn(d))}n.cyl(t,c,i+.431,l*.43,.089,"brass",l*.31,8,wi),n.cyl(t,c,i+.489,l*.29,.043,6874582,l*.18,8,wi)}n.cyl(t,c,i+.476,.055,.075,Ue,.044,8,wi)}function __(n,t,e,i,s,r){let a=e+2.07,o=i+1.023;n.box(t,e+2.96,i+.6,.112,.105,1.24,Ti),n.beam([t,e+2.48,i+.16],[t,e+2.94,i+.91],.041,jn),n.cyl(t,e+2.96,i+1.205,.089,.111,Ue,.051,8,wi);for(let c of[-1,1])n.beam([t,e+2.94,i+.93],[t+c*.186,a+.415,i+.957],.022,Ue),n.hoop(t+c*.186,a+.451,i+.973,.052,.02,jn);n.cyl(t,a,o-.093,.49,.142,Ti,.486,12,wi),n.cyl(t,a,o-.01,.443,.046,r,.446,12,wi),n.hoop(t,a,o+.027,.439,.038,Ue),n.hoop(t,a,o+.045,.348,.016,jn);let l=(c,h,f,d,u=gs)=>n.beam([t+c,a+h,o+.073],[t+f,a+d,o+.073],.026,u);if(s==="watch"){l(0,0,-.112,.141),l(0,0,.163,.094);for(let c=0;c<12;c++){let h=c*dt/6;n.box(t+.264*Math.cos(h),a+.264*Math.sin(h),o+.064,c%3?.042:.09,.034,.051,Ue,Fn(h))}}else if(s==="custom")for(let c=-1;c<=1;c++)l(-.185,.159*c,.185,.159*c),n.box(t+.083*c,a+.159*c,o+.102,.098,.097,.055,8705998,Fn(dt/4));else if(s==="lab")for(let c of[-1,1])for(let h=0;h<12;h++){let f=d=>c*.166*Math.sin(d*dt/6);l((h-6)*.046,f(h),(h-5)*.046,f(h+1),c>0?9437170:gs)}else l(.064,.258,-.144,-.022),l(-.144,-.022,.138,.022),l(.138,.022,-.068,-.251);n.box(t,a-.546,o-.08,.121,.121,.102,Ue,Fn(dt/4))}function kd(n,t,e,i,s,r,a,o){let l=Od[a]||Od.watch,c=t-s*.5,h=t+s*.5,f=s*.5,d=e===0&&n.key==="quay";for(let u of[-1,1]){let p=t+u*(f+1)*.49,x=f-1.21;n.key==="quay"&&a!=="side"&&x_(n,p,e,i,x,a,l);for(let m of[-1,1]){let v=p+m*x*.5;n.box(v,e+1.62,i+.247,.106,2.19,.102,l),n.box(v,e+1.63,i+.309,.03,2.15,.033,Ue),n.beam([v,e+2,i+.25],[v,e+2.54,i+.783],.054,Bd),n.box(v,e+2.01,i+.335,.166,.155,.102,"brass"),x>1&&n.box(v-m*.16,e+.467,i+.436,.11,.31,.21,Bd,[.5,0,0])}n.box(p,e+.613,i+.626,x+.272,.213,.14,l),n.box(p,e+.725,i+.682,x+.32,.052,.072,jn),n.box(p,e+2.53,i+.889,x+.55,.156,.105,l),n.box(p,e+2.625,i+.915,x+.61,.062,.083,Ue);for(let m=-2;m<=2;m++)n.box(p+m*(x+.32)*.208,e+2.478,i+.949,.089,.089,.038,m?Ue:gs,Fn(dt/4));let g=t+u*(f-.08);n.box(g,e+1.53,i+.153,.22,2.88,.216,"wood");for(let m of[.44,2.39,2.91])n.box(g,e+m,i+.178,.28,.109,.26,"brass");if(o>4){n.box(p,e+3.154,i+.361,x+.27,.17,.612,"wood"),n.box(p,e+3.206,i+.682,x+.32,.079,.08,Ue);for(let m of[-1,1])n.box(p+m*x*.417,e+3.4,i+.638,.057,.426,.061,Ti);n.box(p,e+3.58,i+.65,x+.16,.063,.068,l)}}if(d){let u=i-r*.5;n.floor(t,u,s,r,a==="custom"?"greenroof":"clay",2.7,2,3.095,12038829);for(let p of[c,h])n.box(p,3.08,u,.18,.116,r,"wood");for(let p of[i,i-r])n.box(t,3.08,p,s,.116,.164,"wood"),n.box(t,3.144,p,s,.02,.055,jn);for(let p=-2;p<=2;p++){let x=t+p*s*.186;n.box(x,3.097,u,.07,.046,r-.16,Ti),n.box(x,3.124,u,.038,.021,r-.18,jn)}n.box(t,3.104,u,s,.035,.14,"wood"),n.floor(t,u,1.27,1.27,"bond",1,1,3.126),n.hoop(t,3.126,u,.647,.022,Ue,dt*.5)}if($r(n,t,e+1.68,i+.31,1.01,l,e),a!=="side"){if(n.key==="quay"){let u=d?-Math.sign(t):Math.sign(t);__(n,t+u*(f-.11),e,i,a,l)}n.box(t,e+o-.21,i+.26,s+.52,.209,.353,"wood"),n.box(t,e+o-.316,i+.371,s+.61,.062,.147,jn);for(let u of[c+.26,h-.26])n.box(u,e+o-.48,i+.236,.202,.42,.24,l),n.box(u,e+o-.636,i+.294,.24,.081,.28,Ue)}}function $i(n,t,e,i,s,r,a=Ti){for(let o of[-1,1]){n.box(t+o*s*.5,e,i,.109,r+.122,.143,a),n.box(t+o*(s*.5-.055),e,i+.075,.033,r,.047,Ue),n.box(t,e+o*r*.5,i,s+.174,.107,.135,a),n.box(t,e+o*(r*.5-.055),i+.074,s,.033,.055,Ue);for(let l of[-1,1]){let c=t+l*s*.5,h=e+o*r*.5;n.box(c,h,i+.084,.152,.152,.108,"brass",Fn(dt*.25)),n.cyl(c,h,i+.147,.045,.039,gs,.045,8,wi,!1)}}}function Jh(n,t,e,i,s,r){let a=e+r*.5;for(let o of[-1,1])n.box(t+o*s*.45,e,i,.093,r,.113,Ti),n.box(t+o*s*.45,e,i+.063,.031,r,.027,Ue),n.box(t+o*s*.4,a+.108,i-.078,.094,.381,.153,jn),n.box(t+o*s*.4,a+.301,i-.078,.103,.103,.105,gs,Fn(dt/4));for(let o of[-1,1]){let l=e+o*(r*.5-.078);n.box(t,l,i-.218,s+.122,.143,.554,"brass"),n.box(t,l-o*.112,i,s+.018,.045,.116,Ue)}n.cyl(t,a+.26,i-.24,.41,.48,"indigo",.07,8),n.cyl(t,a+.51,i-.24,.103,.135,Ue,.062,8)}var Ai=14459988,Bn=9918253,_n=5715501,zd=2437950,Ko=1533817,me=[0,0,0];function $h(n,t,e,i,s=.76){n.cyl(t,e+s*.5,i,.086,s,"wood"),n.cyl(t,e+s,i,.123,.104,Ai)}function On(n,t,e,i,s=0,r=.65){let a=Math.ceil(Math.abs(i-e)/1.6);for(let o=0;o<=a;o++)$h(n,t,s,e+o*(i-e)/a,r);for(let o of[.28,.91])n.beam([t,s+r*o,e],[t,s+r*o,i],.053,_n)}function Qs(n,t=0){for(let e of en[n.key].tiles.slice(t)){if(e.moving)continue;let{l:i,n:s,r,b:a,h:o,end:l,mat:c}=e,h=r-i,f=a-s,d=(r+i)/2,u=(a+s)/2,p=c==="wood"||c==="walnut",x=c==="moss"?"moss":n.key==="quay"?"quaywall":"brick";if(o===l){let v=p?.28:n.key==="spire"?o+5.65:n.key==="quay"?o+1.65:2.72;if(n.box(d,o-v/2-.019,u,h,v,f,p?"wood":x,me,[Math.ceil(h/3),Math.ceil(v/3)]),n.floor(d,u,h,f,c,c==="indigo"?Math.ceil(h/2.6):h/(p?3:3.6),c==="indigo"?Math.ceil(f/2.6):f/(p?2.8:3.6),o),n.box(d,o-.12,a-.01,h,.21,.14,p?"wood":x,me,[h/2,1]),p)for(let _ of[i+.18,r-.18]){n.box(_,o-.19,u,.17,.33,f+.12,"wood",me,[1,f/2.5]);for(let y=s+.2;y<a;y+=2.73)n.cyl(_,o-2.1,y,.128,4.2,"wood")}continue}let g=Math.ceil(Math.abs(o-l)/.158),m=f/g;for(let v=0;v<g;v++){let _=s+(v+.5)*m,y=hl(e,_)+.019,b=p?.29:y-l+.31;if(n.box(d,y-b/2,_,h,b,m+.002,c,me,[Math.round(h/1.55),1]),n.box(d,y-.017,_+m*.5,h,.039,.037,v%4===0?Ai:p?Bn:12558965),v%4===0)for(let M of[i+.19,r-.19])n.box(M,y+.008,_,.14,.011,m*.68,"brass")}for(let v of[i+.02,r-.02]){let _=Math.ceil(f/1.77);for(let y=0;y<=_;y++){let b=s+y*f/_;$h(n,v,hl(e,b),b,.68)}for(let y of[.12,.62])n.beam([v,o+y,s],[v,l+y,a],y>.2?.064:.092,y>.2?Ai:_n)}}}function ji(n,t,e,i,s,r,a,o=2){let l=a==="watch",c=a==="custom",h=c||a==="lab",f=l||a==="lab",d=s/2,u=o*2.62+.52,p=h?"greenroof":"clay",x=i-r/2,g=c?16698017:l?16768956:h?11062466:16769976;n.box(t,(e-1.92)*.5,x,s+.68,e+1.95,r+.46,"quaywall",me,[2,2]),n.box(t,e-.27,i+.55,s+.63,.51,1.01,"quaywall",me,[3,1]),n.box(t,e+u*.5-.07,x,s,u+.14,r,"lime",me,[2,2],g),n.box(t,e+.33,x,s+.15,.66,r+.15,"quaywall",me,[3,1]);for(let v=0;v<=o;v++){let _=e+(v?v*2.62+.4:.61);if(n.box(t,_,x,s+.25,.145,r+.26,"wood",me,[3,1]),v>0&&v<o){n.panel(t,_+1.3,i+.097,s-.14,2.56,"bay",me,[2,1]);for(let y of[-1,1])n.panel(t+y*(d+.02),_+1.31,x,r-.1,2.6,"bay",[0,y*dt/2,0],[2,1])}}for(let v of[-1,1]){let _=t+v*(d-.09);for(let b of[i,x,i-r])n.box(_+v*.07,e+u*.5,b,.19,u,.19,"wood",me,[1,3]);for(let b=0;b<3;b++){let M=i-r*(b+.5)/3;n.panel(_+v*.126,e+1.6,M,1.21,1.76,a==="pump"?"cell":"window",[0,v*dt/2,0])}let y=t+v*(d+1)*.49;n.box(y,e+1.56,i+.14,d-1.1,2.4,.16,"wood"),n.panel(y,e+1.6,i+.231,d-1.27,2.2,l?"horology":"window",me,[1,1],c?10012111:a==="lab"?7853516:a==="pump"?16762237:16772571),n.box(y,e+.57,i+.34,d-1.06,.19,.56,"wood");for(let b=-1;b<=1;b++)n.plant(y+b*.52,e+.75,i+.61,.74,b===0||!f?"pink":"ivy",!1);n.box(y,e+2.82,i+.4,d-.69,.14,1.06,p,[.45,0,0],[1.8,1]),n.lantern(t+v*1.08,e+1.72,i+.48,.79);for(let b of[i+.17,i-r-.13])n.beam([_,e+2.19,b],[_-v*.88,e+2.99,b],.082,_n);if(o>1)for(let b=0;b<3;b++)n.plant(y+(b-1)*.55,e+3.28,i+.34,1.15+b*.15,b===1?"pink":"ivy",!1)}n.panel(t,e+1.33,i+.14,2.05,2.6,a==="pump"||c?"lift":"portal"),n.arch(t,e+1.68,i+.19,1.01),o>1&&kd(n,t,e,i,s,r,a,u);for(let v=0;v<3;v++)n.box(t,e+.03+v*.073,i+.73-v*.22,2.34-.13*v,.092,.25,"brick",me,[2,1]);let m=r*.37;for(let v of[-1,1]){n.box(t,e+u+m/2-.06,x+v*r*.25,s+.74,.19,r*.68+.64,p,[v*.64,0,0],[s/2.23,1.64]);for(let y of[-1,1])n.beam([t+v*d,e+u+m,x],[t+v*d,e+u-.03,x+y*r*.5],.11,_n);let _=new le;_.setAttribute("position",new Kt([0,0,v*r/2,0,0,-v*r/2,0,m,0],3)),_.setAttribute("uv",new Kt([0,0,1,0,.5,1],2)),_.computeVertexNormals(),n.put(_,"lime",t+v*d,e+u,x,1,1,1,me,[1,1],g)}if(n.box(t,e+u+m,x,s+.68,.22,.26,Bn),n.box(t+d*.62,e+u+m,x-.57,.68,1.97,.71,"quaywall"),n.box(t+d*.62,e+u+m+1,x-.57,.88,.24,.88,"brick"),(l||a==="lab")&&!(n.key==="quay"&&e===0)){let v=l?.92:1.35,_=e+u-.63;n.cyl(t,_,i+.34,v+.09,.26,Bn,v+.09,32,[dt/2,0,0]),n.put(new hn(v,48),l?"dial":"rose",t,_,i+.48),n.hoop(t,_,i+.51,v,.062,Ai),l||n.cog(t,_,i+.54,v*1.22,.08)}if(c||a==="pump"){let v=e+u-.98;n.box(t,v,i+.236,2.07,2.18,.314,"walnut"),n.panel(t,v,i+.413,1.91,2.08,c?"register":"cell"),$i(n,t,v,i+.43,1.95,2.09,c?Ko:_n),n.box(t,v+1.162,i+.33,2.42,.166,.71,p,[.33,0,0])}n.glow(t,e+1.1,i+.68,c?6149101:16752953,2.4,.52),(f||c)&&n.lamp(t,e+1.67,i+.86,c?8707305:16751666,c?5.4:5.9,4.3)}function v_(n,t,e,i){for(let[s,r,a,o]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])n.cyl(t,e+r,i,s,a,o,s,14);for(let s of[1.14,.77]){let r=e+(s>1?.429:1.19);n.hoop(t,r,i,s,.069,Ai,dt/2);let a=new ve({color:2254942,shininess:49,specular:10077861});a.customProgramCacheKey=()=>"basin-ripples";let o=n.mesh(new hn(s,32),a,t,r+.031,i);o.name="basin",o.rotation.x=-dt/2;for(let l=0;l<12;l++){let c=se*l/12;n.box(t+Math.cos(c)*s,r,i+Math.sin(c)*s,.184,.186,.089,l%3?Bn:Ko,[0,-c,0])}}for(let s=0;s<9;s++){let r=se*s/9,a=l=>new k(t+Math.cos(r)*l,e,i+Math.sin(r)*l),o=new qi(a(.61).setY(e+1.19),a(1.05).setY(e+1.38),a(1.06).setY(e+.44));n.luminous(new zs(o,7,.024,5),0,0,0,10616319,.85)}n.gem(t,e+1.79,i,.254),n.lamp(t,e+1.22,i,5171702,4.9,3.8)}function jo(n,t,e,i,s){let r=o=>[t+o*(e-t),i-.88*Math.sin(o*dt),s+.45*o],a=Math.floor((e-t)/.55);for(let o=0;o<a;o++){let l=r(o/a),c=r((o+1)/a);n.beam(l,c,.017,_n);let[h,f,d]=r((o+.5)/a);o%4===0?n.lantern(h,f-.34,d,.43):n.cyl(h,f-.29,d,.007,.55,[10238248,16636313,1214863][o%3],.26,3,[.23,.34,.05])}}function Qo(n,t,e,i=!0){let s=(r,a,o)=>{let l=r/10,c=.29*Math.pow(Math.abs(2*l-1),3);return[t-1.97+3.91*l,o+c,e+a*(.22+.62*Math.sin(.37+l*2.78)-.21*l)*(.98+.44*(o+.6))]};for(let r of[-1,1]){for(let a=0;a<10;a++){for(let o=0;o<6;o++){let l=-1.31+.133*o;n.beam(s(a,r,l),s(a+1,r,l),o===5?.074:.094,[_n,3236964,Ko,8798500,_n,14196307][o])}a%2===0&&n.beam(s(a,r,-1.21),s(a,r,-.54),.047,Bn),n.beam(s(a,r,-1.15),s(a,0,-1.15),.19,_n)}for(let a of[0,10])n.beam(s(a,r,-.61),s(a,0,-.61),.079,Bn)}for(let r of[0,10])for(let a=0;a<5;a++)n.beam(s(r,-1,-1.25+a*.136),s(r,1,-1.25+a*.136),.095,_n);for(let r of[1,3,7,9])n.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(n.barrel(t-.71,e,.51,-1.07),n.box(t-1.24,-.73,e,.49,.44,.41,"brass"),n.lantern(t+1.51,-.53,e-.14,.51),n.cyl(t+1.87,-.56,e,.073,.79,Bn),n.beam([t-1.77,-.64,e+.19],[t-1.77,-.05,e+.19],.041,Bn),i){n.cyl(t,.68,e,.061,3.47,"wood",.039),n.beam([t-1.43,.11,e],[t+1.47,.11,e],.039,Ai),n.panel(t-.39,2.41,e,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){n.beam([t,2.21,e],[t+1.82*r,-.38,e],.014,_n);let a=(o,l)=>[t+r*(.066+1.29*(1-l)*o),.13+2.1*l+.067*o,e+.28*Math.sin(o*dt)*(1-l)+.06*r*o];for(let o=0;o<7;o++){let l=o/7,c=(o+1)/7,h=[],f=[];for(let u=0;u<6;u++){let p=u/6,x=(u+1)/6;for(let[g,m]of[[p,l],[x,l],[x,c],[p,l],[x,c],[p,c]])h.push(...a(g,m)),f.push(g,m)}let d=new le;d.setAttribute("position",new Kt(h,3)),d.setAttribute("uv",new Kt(f,2)),r<0&&d.setIndex(Array.from({length:h.length/3},(u,p)=>h.length/3-1-p)),d.computeVertexNormals(),n.put(d,o===1||o===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),n.beam(a(0,l),a(1,l),.009,Bn)}}}}function Vd(n){let e=new Yn(1,0),i=new Ge,s=new Ce,r=new Xi(e,i,52);r.frustumCulled=!1,n.scene.add(r);let a=Array.from({length:52},(o,l)=>(r.setColorAt(l,new Ft([16762717,15164973,16572315,14129207][l%4])),[n.r()*26-13,n.r()*25-17,n.r()*6,.58+n.r()*.64]));n.effects.push(o=>{for(let l=0;l<52;l++){let[c,h,f,d]=a[l],u=(o*d+f)%6;s.position.set(c+.83*Math.sin(o*d+l)+u*.2,6.5-u,h+.44*Math.cos(o+l)),s.rotation.set(o*d*1.5,l+o*1.74,l+Math.cos(o*d)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-u)*2.1,u*3)),s.updateMatrix(),r.setMatrixAt(l,s.matrix)}r.instanceMatrix.needsUpdate=!0}),n.track.push(r)}function Gd(n){n.water(0,-1.29,-6,97,86),Qs(n);for(let[t,e,i,s]of[[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])n.floor(t,e,i,s,"cobble",i/3,s/3,.009);for(let t of[-1,1]){for(let e of[-2.54,4.54])for(let i=0;i<6;i++)n.floor(t*(2.78+i*1.65),e,1.65,.47,"mosaic",4,1,.019);for(let[e,i]of[[2.03,3.85],[6.1,13]])n.rail(t<0?-i:e,t<0?-e:i,4.99,0,!1,.61);n.lantern(t*2.37,0,4.84,1,1.65,!0),n.pot(t*3.08,4.7,.92,t<0?"pink":"daisy"),n.lantern(t*2.4,0,-2.64,1,2.16,!0),n.lantern(t*2.49,2.4,-8.81,.97,1.64),n.pot(t*2.79,-8.4,1.02,"daisy",2.4),n.pot(t*8.59,-1.99,1.13,"leaves"),n.lantern(t*9.1,.09,-4.78,.87,1.76),n.tree(t*13.38,-6.26,5.6,t>0?"leaves":"autumn",-.25),n.tree(t*13.62,-12.69,6.89,"leaves",1.45),n.tree(t*11.73,4.21,4.42,t<0?"leaves":"autumn"),n.tree(t*7.21,1.23+(t<0?1.32:0),3.34,t<0?"autumn":"leaves"),n.cyl(t*7.21,.195,1.23+(t<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let e=0;e<11;e++){let i=e*2.39,s=Math.cos(i),r=Math.sin(i);n.plant(t*7.21+s*.81,.52,1.23+(t<0?1.32:0)+r*.81,.76,e%3?"pink":"leaves",!1),(e<2||e>3)&&n.plant(t*(2.49+.98*e),-.12,5.21,1.14+n.r()*.75,e%4?"ivy":"daisy",!1)}On(n,t*13,-3,4.69),On(n,t*13,-13.9,-8.1,2.4),n.rail(t<0?-8.9:2.29,t<0?-2.29:8.94,-8.1,2.4,!0,.56)}ji(n,-5.57,0,-3,6.22,4.93,"watch"),ji(n,5.57,0,-3,6.22,4.93,"custom"),ji(n,-10.84,2.4,-14,5.76,4.67,"pump"),ji(n,5.92,2.4,-14,6.8,5.61,"lab",3),ji(n,12.33,2.4,-15.36,5.73,4.33,"watch"),ji(n,-14.97,-.52,-.51,4,5.4,"side",3),ji(n,15.62,-.72,1.11,5.09,6.71,"side",2),Vd(n),n.stalls(-10.5,-.29),n.barrel(-9.18,-.49),n.barrel(10.94,3.25),n.barrel(6.88,10.04),n.barrel(6.21,10,.91);for(let t of[-1.9,1.9])for(let e of[5.31,7.49,10.37])$h(n,t,0,e,.81);n.lantern(-1.84,0,10.22,.94,1.18,!0);for(let t of[-1,1])On(n,t*7.54,7.45,10.56,0,.45);for(let[t,e,i]of[[-5.61,12.61,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])Qo(n,t,e,i);jo(n,-2.78,2.78,4.73,-5.95),jo(n,8.11,13.42,3.81,-2.81),jo(n,-13.27,-8.47,4.42,-2.21),v_(n,0,2.4,-11.04);for(let t of[-1,1])n.floor(t*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);n.rail(-8.06,-5.72,-13.93,2.4),n.rail(-2.22,2.47,-13.93,2.4),n.box(1.76,.65,-16.14,1.76,3.46,4.31,"quaywall",me,[1,2]),n.floor(1.76,-16.14,1.76,4.31,"moss",1,2,2.388);for(let t=0;t<4;t++)n.panel(1.78,2.605,-14.46-t*.73,1.62,1.18,t%2?"ivy":"daisy",[-.61,-.13,0]);n.rail(-8.96,.96,-20.86,3.9),n.rail(-8.98,-5.78,-17.12,3.9,!0,.54),n.rail(-2.21,.93,-17.12,3.9,!0,.54),On(n,-8.91,-20.95,-17,3.9),On(n,.93,-21,-17,3.9),n.tree(-7.9,-20.17,4.76,"autumn",3.9),n.lantern(-.06,3.9,-20.77,.89,1.34,!0),n.pot(-1.07,-20.45,.88,"pink",3.9),n.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let t=-5;t<6;t++){let e=t*3.42;n.column(e,-25.33,6.72,.41,"quaywall",-1.6),n.arch(e+1.71,3.27,-25.33,1.69),t%3===0&&n.water(e+1.71,1.34,-25.85,1.19,5.54,!0)}n.rail(-18,18,-25.33,5.09),n.box(0,4.99,-25.33,37,.31,1.42,"brick",me,[11,1]);for(let t=-6;t<=6;t++){let e=t*3.46,i=-31-n.r()*6,s=5+n.r()*8;n.box(e,s/2-2,i,3.63,s,4,"bay",me,[1,4],16765621,!1),n.cyl(e,s-.6,i,2.94,3.22,t%2?"greenroof":"clay",.26,4,[0,dt*.25,0],!1)}}function Hd(n){n.water(0,-2.34,-6,83,72),Qs(n);for(let t=-8;t<=8;t++){let e=t*2.12,i=-20.33-n.r()*3,s=7.3+n.r()*6;n.box(e,s/2-3,i,2.78,s,4.38,"moss",me,[1,3],8763526,!1),n.tree(e,i,s*.62,"leaves",s-3),t%3===0&&n.water(e,s/2-3,i+2.23,1.57,s,!0),n.plant(e,s-3,i+2.25,2.67,"ivy")}for(let t of[-1,1]){n.rail(t<0?-11.98:5.14,t<0?-5.14:11.98,7.93,0,!0,.6),n.rail(t<0?-12:4.1,t<0?-11.01:6.55,-6,2.1,!0,.52),n.rail(t<0?-7.29:10.11,t<0?-4.1:12,-6,2.1,!0,.52),t===1?(On(n,11.91,-1.95,2.55),On(n,11.91,4.91,7.8)):On(n,t*11.91,-1.95,7.8),On(n,t*5.12,-1.91,4.47),n.tree(t*11.21,t>0?7.65:6.57,t>0?2.41:4.86,t>0?"autumn":"pine"),n.tree(t*11.62,-1.47,5.29,t<0?"autumn":"leaves"),n.tree(t*11.84,-10.44,6.39,t<0?"leaves":"autumn",2.1),n.tree(t*3.29,-15.6,4.91,"leaves",3.55),n.rail(t<0?-4:1.64,t<0?-1.64:4,-9.5,2.1,!0,.58),n.lantern(t*4.07,2.1,-6.42,.85,1.61,!0),n.lantern(t*4.83,0,7.08,.9,1.7,!0),n.wheel(t*4.79,.39,-3.31,1.84,.26*t),n.water(t*4.59,.08,-5.74,1.81,4.97,!0),n.water(t*5.32,1.22,-12.65,1.68,7.82,!0),n.box(t*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",me,[1,3]),n.tree(t*5.42,-13.71,4.44,"autumn",5.03);for(let e=0;e<12;e++){let i=t*(5.28+e*.57);n.plant(i,.18,8.08,.82+n.r()*.87,e%3?"leaves":"fungi",!1),n.plant(i,2.11,-5.88,.97+n.r()*.67,e%4?"ivy":"pink",!1),(t<0||e<6||e>8)&&n.plant(t*12.14,.48,-1.81+e*.77,1.39,e%3?"grass":"fungi")}for(let e=0;e<5;e++){let i=t*((t===1&&e>=3?22.85:13.36)+n.r()*2),s=-10+e*4.5;n.tree(i,s,5+n.r()*4,e%2?"leaves":"pine",-1),n.cyl(i,-2,s,1.94,3.24,"moss",1.25,9),n.cyl(i+.86,-2.06,s+.67,1.26,1.95,"moss",.72,7)}n.column(t*1.93,-15.19,3.13,.31,"moss",3.55)}for(let t of[-1,1]){n.box(t*8,-1.87,-8.51,7.94,3.37,4.89,"moss",me,[2,1]),n.box(t*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),n.column(t*3.79,-7.87,4.96,.42,"moss",-3),n.column(t*3.79,6.16,2.77,.36,"moss",-3),n.beam([t*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,_n),n.beam([t*3.79,-1.95,6.16],[0,-.19,6.16],.12,_n),n.beam([t*4.86,-.21,-3.31],[t*4.86,-.21,-6.09],.21,Bn),n.column(t*4.81,-3.32,2.91,.24,"moss",-3.1);for(let e=0;e<8;e++)n.plant(t*4.91,.06,1.76+e*.37,.68,e%2?"grass":"ivy",!1),n.plant(t*(4.27+e*.38),2.21,-5.81,.89,e%3?"ivy":"daisy",!1)}n.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",me,[2,2]),Vd(n);for(let t of[-1,1]){for(let e=0;e<6;e++){let i=t*(4.84+e*.96),s=-10.91+.13*Math.sin(e);n.plant(i,2.46,s,1.13+n.r()*.32,e%2?"pine":"grass"),n.plant(i,2.38,s+.36,.69,e%2?"daisy":"fungi",!1),n.plant(t*(5.53+e*.75),.27,7.84,.93,e%3?"pink":"grass",!1),n.plant(t*(1.64+e*.36),3.81,-15.72,1.08,e%3?"ivy":"pink",!1)}for(let e=0;e<9;e++){let i=dt*e/8;n.cyl(t*(4.61+1.22*Math.cos(i)),-2.21,-5.72+1.51*Math.sin(i),.37+n.r()*.32,.48+n.r()*.51,"moss",.26+n.r()*.18,7)}for(let e=0;e<4;e++){let i=n.glow(t*(4.63+.85*Math.cos(e*2.4)),-1.91,-5.49+.66*Math.sin(e*2.4),12320765,3.47,.31);n.effects.push(s=>{i.position.y=-1.88+.29*Math.sin(1.8*s+e),i.material.opacity=.21+.13*Math.cos(s*1.87+e)})}}n.arch(0,6.57,-15.19,1.92,"moss");for(let t=-4;t<5;t++)n.plant(t*.42,6.54+Math.sqrt(3.6-t*t*.175),-14.92,1.33+n.r(),"ivy",!1);n.rail(-5,-1.85,4.58,0,!0,.57),n.rail(1.85,5,4.58,0,!0,.57),n.rail(-5,5,7.14,0,!0,.52),n.rail(-4,4,-6.51,2.1,!0,.53);for(let[t,[e,i,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){n.column(e,i,1.13,.29,"brick",s);let r=n.gem(e,s+1.94,i,.344),a=n.lamp(e,s+1.52,i+.17,4061951,5,3);n.effects.push((o,l)=>{let c=l.relay.includes(t)?16756515:5042175;r.core.material.color.setHex(c).multiplyScalar(2.55),r.halo.material.color.setHex(c),a.color.setHex(c)}),n.hoop(e,s+.03,i,.63,.031,Ai,dt/2)}for(let t of[-1,1])n.column(11.07*t,2.32,3.73,.41,"moss"),n.panel(11.07*t,2.74,2.79,.87,1.46,"banner"),n.lantern(11.07*t,1.13,2.93,.7)}function jh(n){let t=n.key==="clock";n.scene.background.setHex(1446427),Qs(n),n.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",me,[5,1]),n.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",me,[3,1]);for(let e of[-1,1]){n.box(e*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",me,[2,1]),n.panel(e*3.91,-.47,4.91,4.41,1.05,"shelf",me,[3,1]),n.box(e*3.91,-.05,3.99,4.49,.11,1.89,"wood",me,[2,1]);for(let i=0;i<4;i++)n.box(e*2.87,.065+.14*i,3.99,1.12,.135,.87,[_n,Ai,zd,Bn][i],[0,.16*i,0]);n.pot(e*4.79,4.08,1.16,"leaves")}n.box(0,2.25,-6.1,13,6.92,.41,"lime",me,[3,2],t?9721661:7638407),n.box(0,4.76,-5.73,12.68,.28,.57,"wood",me,[4,1]);for(let e=-2;e<=2;e++){let i=e*2.35;n.panel(i,2.42,-5.81,2.31,4.52,Math.abs(e)===1?"window":t?"horology":"register",me,[1,2]),n.column(i-1.14,-5.68,5,.128,"wood"),$i(n,i,2.699,-5.718,2.15,3.48,t?_n:Ko),n.box(i,2.436,-5.692,2.14,.11,.139,"wood"),n.box(i,.44,-5.29,2.33,.89,1.14,"walnut"),e%2&&n.lantern(i,1.18,-4.97,.91,0,!0)}n.put(new hn(1.65,40),t?"chrono":"die",0,3.39,-5.44),n.hoop(0,3.39,-5.39,1.68,.11,Ai),n.glow(0,3.39,-5.3,16758329,4,.42),t||n.floor(0,.89,3.16,4.19,"indigo",1,2,.021),n.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let e of[-1,1]){n.box(e*6.27,2.08,-1.57,.58,5.33,9.45,"wood",me,[3,2]);for(let i=0;i<4;i++)n.panel(e*5.97,1.88,-4.73+i*2.15,2.19,3.71,i%2?t?"horology":"register":"bay",[0,-e*dt/2,0]);n.column(e*5.83,2.64,4.77,.27,"wood"),n.lantern(e*1.82,.06,2.94,1,1.37,!0),n.rail(e<0?-6:1.71,e<0?-1.71:6,3,0,!0,.61),n.pot(e*5.21,2.22,1.42,"leaves"),n.pot(e*4.5,2.38,.91,"pink"),n.box(e*4.08,.57,e<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),n.box(e*4.08,1.21,e<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),n.lantern(e*5.34,1.29,e<0?-1.84:-2.56,.77),n.rail(e<0?-4:1.31,e<0?-1.31:4,7.87,-.9,!0,.77),On(n,e*3.91,5,7.94,-.9),n.pot(e*3.05,5.58,.92,t?"pink":"leaves",-.9),t?n.cog(e*2.09,1.71,-4.84,.91,e*.37):n.panel(e*3.74,3.55,-5.28,1.11,2.36,"banner")}n.box(-3.72,1.42,-1.61,1.56,.16,.94,Bn,[.21,0,0]),n.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),n.glow(-3.76,1.56,-1.46,4653038,1.76,.77),n.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let e=0;e<6;e++)n.box(4.42,1.327+e*.128,-2.38,.92,.119,.57,[Bn,zd,Ai,Ko][e%4],[0,n.r()*.6,0]);t?(n.cog(3.36,1.95,-2.39,.65,.54),n.cog(4.12,2.53,-2.44,.36,-.91)):(n.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),n.gem(3.31,2.61,-2.46,.28))}function Wd(n,t,e){let i=new k(12.4,16.22,-6.7),s=i.clone().normalize(),r=s.clone().cross(new k(0,1,0)).normalize(),a=r.clone().cross(s),o=28/t.shadow.mapSize.x,l=26/t.shadow.mapSize.y;n.effects.push(()=>{let c=e.dot(r),h=e.dot(a),f=t.target.position.copy(e);f.addScaledVector(r,Math.round(c/o)*o-c).addScaledVector(a,Math.round(h/l)*l-h),t.position.copy(f).add(i)})}function Xd(n){let t=new Set,e=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let i of n.scene.children){if(!e.has(i.name))continue;let s=["grass","pink","ivy","daisy"].includes(i.name)?.029:.063,r=a=>{a.uniforms.gustTime=n.sunTime,a.vertexShader=`uniform float gustTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${s.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)};if(!t.has(i.material)){t.add(i.material);let a=i.material.onBeforeCompile;i.material.onBeforeCompile=o=>{a(o),r(o)},i.material.customProgramCacheKey=()=>i.name+"-leaves"}if(i.castShadow){let a=new Nr({depthPacking:tl,map:i.material.map,alphaTest:i.material.alphaTest,side:je});a.onBeforeCompile=r,a.customProgramCacheKey=()=>i.name+"-wind-depth",i.customDepthMaterial=a,n.track.push(a)}}}function Kh(n,t,e,i,s){let r=t.map(([l,c])=>new k(l,e,c)),a=[0];for(let l=1;l<r.length;l++){let c=r[l-1],h=r[l];n.beam(c.toArray(),h.toArray(),.018,"brass"),a.push(a.at(-1)+c.distanceTo(h))}for(let l of[r[0],r.at(-1)])n.cyl(l.x,l.y,l.z,.092,.026,13933378,.092,10,[0,0,0],!1),n.cyl(l.x,l.y+.015,l.z,.053,.02,1393746,.053,10,[0,0,0],!1);let o=n.glow(0,0,0,s,.38,.88);n.effects.push(l=>{let c=(.22*l+i)%1,h=c*a.at(-1),f=1;for(;f<a.length-1&&h>a[f];)f++;o.position.lerpVectors(r[f-1],r[f],(h-a[f-1])/(a[f]-a[f-1])),o.position.y+=.041,o.material.opacity*=Math.min(c*10,1,(1-c)*10)})}function y_(n){for(let t of[-1,1])for(let e=0;e<3;e++){let i=e*.149;if(n.key==="lab"){let s=1.2+t*(.95+i);Kh(n,[[s,-1.64],[s,-1.33+i],[s+t*.62,-.71+i],[s+t*(1.4+e*.71),-.71+i]],.024,.061*e,5110766)}if(n.key==="spire"){let s=t*(2.32+i);Kh(n,[[s,-13.86],[s,-12.37+i],[s+t*.84,-11.53+i],[t*(4.6+e*.69),-11.53+i]],3.426,.1*e,8911615)}if(n.key==="vault"){let s=t*(1.02+i);Kh(n,[[s,-2.06],[s,-1.52+i],[s+t*.91,-.61+i],[t*(3.7+e*.31),-.61+i]],.027,.062*e,16698239)}}}function Qh(n,t,e,i,s){for(let r=0;r<48;r++){let a=se*r/48,o=Math.cos(a),l=Math.sin(a),c=r%4===0;n.box(t+s*o,e,i+s*l,c?.19:.089,.019,c?.039:.022,c?"brass":16108934,[0,-a,0],[1,1],16777215,!1),c&&n.cyl(t+(s-.165)*o,e,i+(s-.165)*l,.04,.023,5357758,.04,6,[0,0,0],!1)}}function pl(n,t,e,i,s){let r=new Yn(1,0);for(let a=0;a<i;a++){let o=a*2.399,l=.77+2.27*n.r()**2,c=t+Math.cos(o)*l,h=e+Math.sin(o)*l*.68;if(h>4.9||Math.abs(c)>12.84||h<-2.43)continue;let f=.034+.058*n.r(),d=.029+.009*n.r();n.put(r,s[a%s.length],c,d,h,f,.012,f*.45,[.12,n.r()*dt,.19],[1,1],16777215,!1)}r.dispose()}function jr(n,t,e,i,s,r){let a=new le,o=new Float32Array(r*3),l=new Float32Array(r*4);for(let f=0;f<r*4;f++)l[f]=n.r();let c=new Se(o,3).setUsage(Wo);a.setAttribute("position",c);let h=new Os(a,new hs({map:n.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:Jn}));h.frustumCulled=!1,n.scene.add(h),n.effects.push(f=>{for(let d=0;d<r;d++){let u=d*4,p=(l[u]+f*(.73+.34*l[u+1]))%1,x=l[u+2]-.5;c.setXYZ(d,t+x*s*(1+.5*p),e+(.34+l[u+1]*.84)*4*p*(1-p),i+p*l[u+3]*1.04)}c.needsUpdate=!0})}function qd(n){if(n.key==="quay"){Qh(n,0,.046,.95,1.933);for(let t of[-1,1]){pl(n,t*7.21,t<0?2.55:1.23,77,t<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),pl(n,t*2.8,-2.45,36,[16631680,16287883,16759505]);for(let e=0;e<3;e++){let i=t*1.91,s=5.31+[0,2.18,5.06][e];for(let r of[.58,.638,.696])n.hoop(i,r,s,.107,.022,13149291,dt/2)}}jr(n,0,2.836,-10.88,1.68,68)}if(n.key==="pass")for(let t of[-1,1]){jr(n,t*4.55,-2.25,-5.67,1.91,123),jr(n,t*5.32,2.13,-12.52,1.64,65);let e=n.glow(t*5.32,2.22,-12.37,8847359,3.03,.42);n.effects.push(i=>e.scale.x=3.03+.31*Math.sin(i*1.17));for(let i=0;i<6;i++){let r=t*(1.53+i*.41);n.plant(r,2.12,-6.56,.62+n.r()*.4,i%2?"ivy":"leaves",!1)}}n.key==="spire"&&(Qh(n,0,3.442,-13.45,1.97),Qh(n,0,.042,4,2.084)),["lab","spire","vault"].includes(n.key)&&y_(n)}var pi=13999448,ta=8736820,tu=2306372;function Yd(n,t){let e={time:{value:0},charge:{value:0},tide:{value:new Ft(2809855)}};t.material.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 floorPoint;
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
      #include <opaque_fragment>`)},n.tide=e;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])n.hoop(0,.018,0,s,.022,s===1.89||s===4.49?ta:pi,dt/2);let i=(s,r,a,o,l,c)=>n.box(Math.cos(r)*s,.023,Math.sin(r)*s,a,o,l,c,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=se*s/128,a=s%8===0;if(i(4.57,r,a?.32:.145,.018,a?.052:.022,pi),s%2===0&&i(2.18,r,a?.19:.087,.022,.025,a?pi:ta),!!a){i(5.62,r,6.52,.018,.028,ta),i(3.05,r+.049,1.12,.017,.016,pi),i(3.05,r-.049,1.12,.017,.016,pi);for(let o of[2.4,4.57,6.73]){let l=Math.cos(r)*o,c=Math.sin(r)*o,h=o===4.57?.139:.091;n.cyl(l,.039,c,h,.024,ta,h*1.15,8),n.cyl(l,.054,c,h*.65,.024,pi,h*.51,6)}}}n.cyl(0,.014,0,1.63,.044,tu,1.63,64),n.cyl(0,.039,0,1.58,.023,ta,1.58,64),n.cyl(0,.051,0,1.545,.025,1255482,1.545,64),n.hoop(0,.071,0,1.36,.017,pi,dt/2);for(let s=0;s<4;s++){let r=dt*(.25+s*.5);for(let a=-4;a<=4;a++){let o=.85*Math.cos(r)+a*.117*Math.sin(r),l=.85*Math.sin(r)-a*.117*Math.cos(r);n.box(o,.072,l,.38+.05*(a%2),.017,.041,pi,[0,-r,0])}}n.box(0,.077,0,1.94,.028,1.94,pi),n.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let a=s*(.064+.197*r),o=Math.sin(a)*9.39,l=-Math.cos(a)*9.39;if(n.cyl(o,.42,l,.105,.82,"brass",.085,8),n.cyl(o,.82,l,.137,.108,pi,.068,8),n.cyl(o,.053,l,.16,.19,tu,.12,8),r===7)break;let c=a+s*.197,h=Math.sin(c)*9.39,f=-Math.cos(c)*9.39;for(let d of[.28,.7])n.beam([o,d,l],[h,d,f],.035,d>.5?pi:tu)}}var b_=14986585,ea=10311213,tr=2437439,iu=13937258;var kn=[0,0,0],eu=[0,0,dt/2],M_=[dt/2,0,0],{sin:Ki,cos:nu}=Math,Jd={jelly:{map:"quay",build:S_,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:w_,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:T_,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:A_,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function $d(n){let t=n.battlefield;n.scene.fog=new Us(t.fog,20.5,t.far),n.scene.background.setHex(t.fog);let e=n.scene.children.find(i=>i.isHemisphereLight);e.color.setHex(t.sky),e.groundColor.setHex(t.base),n.clock={value:0},n.energy={value:0},n.crystals=[],n.effects.push(i=>n.clock.value=i),t.build(n),n.bossLamp=n.lamp(-3.81,2.98,1.89,4056570,5,6),n.battleLight=n.lamp(3.3,2.55,1,16756037,9,5),n.hit=n.lamp(0,1.56,1.5,8912895,0,5.88)}function jd(n,t){let e=new Xe({side:tn,depthWrite:!1,uniforms:{t:n.clock,power:n.energy},vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;uniform float t,power;
      float hash(vec2 p){return fract(sin(dot(p,vec2(141.47,369.21)))*43214.73);}
      float grain(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 d=normalize(ray);vec2 p=d.xy;
        ${t?`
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
      }`}),i=n.mesh(new Ur(69,48,24),e,0,4.7,16);i.renderOrder=-10,i.name=t?"aurora":"evening"}function ml(n,t,e,i,s=.028,r=iu){let a=t;for(let o=1;o<=12;o++){let l=o/12,c=t.map((h,f)=>h+(e[f]-h)*l-(f===1?i*4*l*(1-l):0));n.beam(a,c,s,r),a=c}}function Zd(n,t,e,i){n.cyl(t,i*.5-.47,e,.17,i+.94,"wood",.158,10),n.cyl(t,i+.033,e,.184,.089,ea,.18,10);for(let s of[.12,.184,.248,.312])n.hoop(t,i-s,e,.172,.036,iu,dt/2)}function S_(n){jd(n,!1),n.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,a=-27-n.r()*4.88;if(Math.abs(r-2.3)<5)continue;let o=1.44+2.74*n.r();n.cyl(r,-1.82,a,4.06,o,6895662,.02,9,kn,!1)}n.box(0,-.37,1.48,23,.51,7.61,"wood",kn,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,a=-11.5;for(;a<11.49;){let o=Math.min(3.34+n.r()*3.99,11.5-a);n.box(a+o*.5,-.091-n.r()*.007,r,o-.018,.18,.467,"wood",kn,[o/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let l of[a+.129,a+o-.13])if(o>.45)for(let c of[-.132,.132])n.cyl(l,.002,r+c,.022,.008,tr,.025,6,kn,!1);a+=o}}n.box(0,.018,-2.41,22.94,.203,.156,"walnut",kn,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;Zd(n,r,-2.25,.85),s<3&&ml(n,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&n.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){n.barrel(s*7.69,-1.38,1.28),n.barrel(s*8.57,-.93,.93),n.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),n.pot(s*7.095,-1.38,.6,"pink"),n.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),n.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),ml(n,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),jo(n,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),Zd(n,s*6.11,4.3,1.09),n.barrel(s*6.55,4.28,1.33),n.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)n.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,iu,dt/2);n.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",kn,[4,2]);for(let r=0;r<2;r++)ji(n,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);n.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),n.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let a=s*(6+r*3.95),o=-21-r*1.68;Jr(n,a,-1.58,o,1.73,2.7+n.r()*3.01,13074784,r%2?"greenroof":"clay")}}Qo(n,-3.22,-8.36),Qo(n,4.72,-9.41),Qo(n,10.54,-19.2,!1);let t=-2.12,e=-17.59;n.cyl(t,-1.23,e,3.56,1.42,"quaywall",2.44,10),Jr(n,t,-.94,e,.72,4.67,16310200,"clay"),n.cyl(t,3.029,e,.751,.97,7287591);for(let s=0;s<9;s++){let r=se*s/9;n.panel(t+.76*Ki(r),3.035,e+.76*nu(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])n.cyl(t,s,e,.739,.27,9644837);n.cyl(t,2.43,e,1.112,.156,"wood"),n.glow(t,2.97,e+.91,16759883,3.44,1.8);let i=n.luminous(new Ur(.128),t,3.105,e+.85,16766813,3.8);n.effects.push(s=>i.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,nu(s*1.7))**9)),n.glow(4.37,3.93,-25,16758370,9.54,.96),n.glow(4.38,3.92,-25,16769447,3.38,1.86),n.lamp(1.7,3.7,-2.5,16745524,14,8),n.lamp(-6.24,2,-.33,16755802,6,4.1)}function w_(n){n.water(0,-1.09,-7.2,47,42,!1,!0),n.box(0,-.397,.91,22.5,.7,6.94,"brass",kn,[6,2]);for(let e=-5;e<=5;e++){let i=e*2.04;n.box(i,-.074,.94,2.012,.148,6.86,"slate",kn,[.76,2.47],8753305);for(let s of[-2.35,4.16]){n.box(i,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])n.cyl(i+r,.046,s,.056,.034,ea,.058,6)}for(let s=0;s<5;s++)n.box(i,.012,-1.79+s*.129,1.23,.028,.081,tr)}for(let e of[-.99,2.3]){for(let i of[-.115,.115])n.box(0,.018,e+i,22.45,.042,.054,ea);for(let i=-8;i<=8;i++){let s=n.luminous(new he(1.21,.028,.055),1.32*i,.03,e,445406);n.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,nu(r*3.46-i*.51*Math.sign(e)))**7+n.energy.value*.55))}}n.box(0,2.44,-10,30,13,1.06,"brick",kn,[6,4],3293519);for(let e of[-1,1]){let i=e*5.54;n.arch(i,1.91,-8.13,3.14,"slate"),n.water(i,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])n.column(i+r,-8.18,11,.46,"slate",-3);n.wheel(i,1.38,-6.81,2.674,.362*e),n.cog(i,1.38,-6.47,1.04,-.558*e,8607041),n.hoop(i,1.38,-6.21,.42,.064,b_),n.glow(i,1.38,-6.03,1502975,2.4,.79),jr(n,i,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let a=e*(8.03+.74*r),o=-3.9+r*.8;n.cyl(a,2,o,.291,10,"brass");for(let l of[-.27,.47,2.98,3.36,5.37])n.cyl(a,l,o,.387,.165,tr);e===1&&n.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,eu)}let s=e*1.89;n.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)n.cyl(s,r+.27,-6.53,.377,.121,tr);n.lantern(s,2.67,-6.113,.82),ml(n,[e*10.21,5.79,-4.23],[e*.49,4.46,-6.13],1.32,.068,tr),ml(n,[e*10.3,6.55,-4.22],[e*.48,4.81,-6.12],1.11,.034,ea),n.rail(e<0?-11:6.37,e<0?-6.37:11,-2.24,0,!0,.89),n.lamp(e*5.2,2.05,-4.71,e<0?3312639:16738343,17,6.2),n.lantern(e*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){n.cyl(e*7.85,r,3.21,.165,4.24,"brass",.165,14,eu);for(let a=0;a<3;a++)n.cyl(e*(6.11+a*1.21),r,3.21,.219,.102,tr,.224,12,eu)}}n.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",kn,[3,1]),n.panel(0,1.095,-6.59,3.47,4.51,"lift"),n.cyl(0,2.21,-6.27,1.31,.39,tr,1.31,36,M_),n.put(new hn(1.145,56),"dial",0,2.21,-6.054),n.hoop(0,2.21,-6.017,1.134,.064,ea);let t=n.luminous(new he(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);n.effects.push(e=>t.rotation.z=.69*Ki(e*1.81)-n.energy.value*.64),n.lamp(0,2.89,-4.47,16741934,7.33,4.5),n.lamp(0,.39,-1.35,1223386,3.3,3.14)}function T_(n){n.water(0,-1.25,-14,64,57);for(let o=-8;o<=8;o++){let l=o*2.38,c=-16-n.r()*3.4,h=5.43+3.27*n.r();n.box(l,h/2-2.71,c,2.89,h,3.82,"moss",kn,[1.4,3],9945508,!1),n.tree(l,c,h*.78,o%4?"pine":"autumn",h-2.71),(Math.abs(o)<2||o===4||o===-4)&&n.water(l,h*.5-2.75,c+1.97,2.34,h,!0,!0),n.plant(l,h-2.79,c+1.92,2.26,"ivy",!1)}for(let o=-2;o<=2;o++){let l=o*5.6;n.column(l-2.8,-11,5.43,.54,"moss",-2.16),n.arch(l,1.19,-11,2.79,"moss"),n.box(l,3.99,-11,5.61,.66,1.21,"moss",kn,[3,1]),n.rail(l-2.8,l+2.8,-10.58,4.32,!0,.42);for(let c=0;c<7;c++)n.plant(l-2.62+c*.84,3.72+n.r()*.45,-10.29,1.05+n.r(),c%3?"ivy":"leaves",!1)}n.box(0,-.74,1.16,21,1.38,6.42,"moss",kn,[7.7,2.4]),n.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let o=0;o<14;o++){let l=(o-6.5)*1.5;n.box(l,.056,-1.768,1.462,.207,.455,"cobble"),o%3!==0&&n.plant(l,.188,-1.74,.61+n.r()*.42,"grass",!1),o%4===0&&n.plant(l-.27,.187,-1.48,.62,"daisy",!1)}for(let o of[-1,1]){for(let l=0;l<4;l++){let c=o*(3.82+l*2.01),h=-7.5+n.r()*1.7,f=n.r()*2.17+1.93;n.box(c,f*.5-1.75,h,2.48,f,3.4,"moss"),n.tree(c,h,4.54+n.r()*1.93,l===1&&o<0||l===2?"autumn":"leaves",f-1.76);for(let d=0;d<4;d++)n.plant(c-.93+d*.57,f-1.68,h+1.71,.87+n.r()*.91,"ivy",!1)}for(let l=0;l<2;l++){let c=o*(1.85+l*1.17),h=1.98-l*.54,f=-7.54-l*.71;n.box(c,h*.5-1.01,f-.51,1.44,h+2.12,1.11,"moss"),n.water(c,h*.5-.67,f+.096,1.24,h+1.34,!0,!0),jr(n,c,-1.17,f+.24,1.46,102),n.glow(c,-.73,f+.29,9107963,3.58,.63)}n.tree(o*8.47,-1.23,5.85,o<0?"autumn":"leaves",0),n.rail(o<0?-8.3:5.42,o<0?-5.42:8.3,-1.67,.08,!0,.69),n.column(o*7.17,-1.47,2.32,.264,"moss"),n.lantern(o*7.17,2.33,-1.47,.87);for(let l=0;l<14;l++){let c=(4.25+n.r()*4.16)*o,h=2.96+n.r()*.82;n.plant(c,.28,h,.63+n.r()*.746,l%4===1?"daisy":l%3?"grass":"ivy",!1)}n.tree(o*8.91,3.74,5.44,o>0?"autumn":"leaves",-.87);for(let l=0;l<6;l++)n.plant(o*(6.77+.3*Ki(l)),.88+l*.27,4.02,.83+n.r(),l%3?"leaves":"pink",!1);pl(n,4.71*o,.81,83,[16772471,16744769,16761672,11747607]),n.lamp(o*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let o of[-1,1])for(let l=0;l<5;l++){let c=o*(1.47+.28*l),h=-7.27-l*.14;n.plant(c,1.88-.118*l,h,.55+n.r()*.71,"ivy",!1),n.plant(o*(3.29+n.r()*1.47),.26+n.r()*1.6,-4.86,1.24+l*.23,"leaves")}n.wheel(-6.83,.223,-5.68,1.412,.267);for(let o of[-1,1]){let l=n.glow(1.27*o,-.54,-6.54,10350330,4.27,.76);n.effects.push(c=>{l.position.y=-.5+.116*Ki(1.87*c+o),l.scale.x=6.32+.49*Ki(c+1.25*o)});for(let c=0;c<14;c++){let h=o*(1.71+c*.287),f=.184+n.r()*.14;n.plant(h,f,-1.9,.56+.51*n.r(),c%4?"grass":"daisy",!1)}}n.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let t=49,e=new Yn(1,0),i=new un,s=new Xi(e,i,t),r=new Ce;s.frustumCulled=!1,n.scene.add(s);let a=Array.from({length:t},(o,l)=>(s.setColorAt(l,new Ft([16757010,15881245,16507487,10467873][l%4])),[n.r(),n.r(),n.r(),n.r()]));n.effects.push(o=>{for(let[l,[c,h,f,d]]of a.entries()){let u=(c+o*(.099+.062*h))%1,p=h*24-12+u*3.4+.61*Ki(o*1.5+l),x=3.62+7.38*pe.smoothstep(Math.abs(p),7.6,9.75);r.position.set(p,6.45-7.17*u,f*x-7.02+Ki(o+l)*.35),r.rotation.set(o*3+l*.47,1.46*l+o*.96,Ki(l+o*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*d),r.updateMatrix(),s.setMatrixAt(l,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function A_(n){jd(n,!0),n.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let t=n.mesh(new hn(9.69,64),new ve({map:n.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);t.material.map.repeat.set(4,4),t.rotation.x=-dt/2,t.receiveShadow=!0,Yd(n,t);for(let e=-9;e<=9;e++){let i=e*2.31,s=-21-n.r()*6,r=6+n.r()*4.14;Jr(n,i,-8,s,.92+.63*n.r(),r,4279928,e%3?"greenroof":"redroof"),n.glow(i,r-8.91,s+1.42,16760153,2.07,.89)}for(let e of[-1,1]){n.column(e*8.77,-5.66,13,.538,"slate",-4.36),n.panel(e*8.75,3.71,-5.03,1.09,3.72,"banner"),n.cog(e*8.76,2.13,-4.85,1.3,.19*e);for(let i=0;i<3;i++){let s=e*(3.74+i*1.59),r=-8.23+i*1.18,a=.91+.52*i;n.column(s,r,a,.171,"brass"),n.crystals.push(n.gem(s,a+.66,r,.226+i*.027,9437183))}n.column(e*6.34,4.31,1.65,.284,"slate"),n.lantern(e*6.34,1.67,4.31,1.02),n.lamp(e*6.12,.86,-4.15,2252799,9,6.8)}dl(n,0,2.74,-11.37,2.57);for(let e=0;e<3;e++){let i=n.luminous(new Zn(3.81+e*.59,.018,6,112,5.45),0,2.74,-11.38,e===1?4713724:16757856,1.99);n.effects.push(s=>i.rotation.set(.38+e*.81,1.09*e-.42,s*(e===1?.27:-.16),"ZYX"))}for(let e of[-1,1])for(let i=0;i<6;i++){let s=a=>[e*(3.24+a*1.33),3.77+.76*Ki(a*2.58+e),-13.98-a*.32],r=s(i);n.glow(...r,16768906,.71,1.26),i&&n.beam(s(i-1),r,.021,14596476)}n.lamp(0,2.76,-7.86,3395327,16,7.9)}function Kd(n){for(let t of n.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(t.name))continue;let e=t.material;e.customProgramCacheKey=()=>n.pic+"-etched-"+t.name,e.onBeforeCompile=i=>{i.uniforms.t=n.clock,i.vertexShader=`varying vec3 wp;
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
        #include <opaque_fragment>`)}}}var Vt=15383142,Te=12018233,Jt="brass",Je=1123636,Tn=16772540,fe=4718559,gl=7453439,An=16759880,Kr=16731974,Ci=[dt/2,0,0],Qr=[0,0,0],{cos:Ei,sin:Kn}=Math,ze=(n,t=0)=>.23+.76*(.5+.5*Ei(n-t))**6,su=n=>{let t=n%3.2;return t<.72?t%.24<.12:t>.88&&t<1.45};function E_(n){let t=[],e=(c,h,f,d,u,p,x,g=0)=>t.push({x:c,y:h,z:f,w:d,h:u,d:p,value:x,rz:g});function i(){if(!t.length)return;let c=new Xi(new he,new Ge,t.length),h=new Ce,f=new Ft;t.forEach(({x:u,y:p,z:x,w:g,h:m,d:v,rz:_},y)=>{h.position.set(u,p,x),h.scale.set(g,m,v),h.rotation.z=_,h.updateMatrix(),c.setMatrixAt(y,h.matrix)}),n.scene.add(c),n.track.push(c);let d=new Ft;n.effects.push((u,p,x,g)=>{let m=u&&n.key!=="arena"&&c.instanceColor?Math.exp(-23*g):0;t.forEach(({value:v},_)=>{let y=v(u,p,x);Array.isArray(y)?f.setHex(y[0]).multiplyScalar(y[1]):f.setHex(y),m&&(c.getColorAt(_,d),f.lerp(d,m)),c.setColorAt(_,f)}),c.instanceColor.needsUpdate=!0})}function s(c,h,f,d=.04,u=Vt){let p=new k(...c),x=new k(...h),g=p.clone().lerp(x,.54);g.y+=f;let m=new qi(p,g,x);n.put(new zs(m,16,d,6,!1),u,0,0,0)}function r(c,h,f=Vt,d=.075){for(let u=1;u<h.length;u++){let[p,x]=h[u-1],[g,m]=h[u],v=Math.atan2(m-x,g-p);n.box((p+g)/2,c,(x+m)/2,Math.hypot(g-p,m-x)+d*.33,.016,d,f,[0,-v,0],[1,1],16777215,!1)}}function a(c,h,f,d=.56){n.floor(c,f,d,d,"via",1,1,h+.02),n.cyl(c,h+.034,f,d*.114,.03,Vt,d*.086,8,Qr,!1)}function o(c,h,f,d,u=1){n.cyl(c,h,f-.12,d*1.08,.22,Jt,d*1.08,36,Ci),n.put(new hn(d,48),"chrono",c,h,f+.015),n.hoop(c,h,f+.07,d,.038,Tn),n.hoop(c,h,f+.08,d*1.055,.04,Te);let p=n.luminous(new he(.04,.78*d,.037).translate(0,.34*d,0),c,h,f+.092,fe);typeof u=="function"?Zh(n,p,x=>-u(x)):n.effects.push(x=>p.rotation.z=-x*u),n.cyl(c,h,f+.13,.085,.095,Vt,.085,12,Ci)}function l(c,h,f,d,u,p){n.cyl(c,h+u*.5,f,d*.88,u*.89,Je,d*.88,20);for(let x of[-1,1])n.cyl(c,h+u*(.5+x*.415),f,d,.16,Jt,d,24),n.hoop(c,h+u*(.5+x*.35),f,d*.93,.032,Tn,dt/2);for(let x=0;x<8;x++){let g=x*se/8;n.cyl(c+d*.91*Ei(g),h+u*.5,f+d*.91*Kn(g),.041,u*.84,Vt)}for(let x=0;x<9;x++){let g=h+u*(.2+x*.073);e(c,g,f+.904*d,d*.77,u*.045,.052,(m,v,_)=>{let y=p(m,v,_);return y>x?[y<5?Kr:fe,1.1+.35*Kn(m*2+x*.2)]:2110268})}n.cyl(c,h+u*.94,f,d*.95,u*.13,Jt,d*.48,20),n.cyl(c,h+u*1.025,f,d*.36,u*.13,Je,d*.27,12),n.glow(c,h+u*.54,f+d,fe,d*2.6,.26)}return n.key==="arena"?{a:n,light:e,wire:s,trace:r,via:a,chrono:o,tank:l,finish:i}:{a:n,light:e,wire:s,trace:Ud(n),via:(...c)=>Fd(n,...c),chrono:o,tank:l,finish:i}}function xl(n,t,e){let i;n.effects.push((s,r,a,o)=>{let l=Number(t(r));i=s&&i!=null?pe.damp(i,l,5.6,o):l,e(i)})}function C_({a:n,trace:t,light:e,wire:i,via:s,chrono:r}){$s(n,0,.025,.95,2.07,"compass");for(let a of[-1,1]){let o=(d,u)=>[a*d,u];for(let d of[0,1]){let u=.61+d*.34;t(.035+d*.002,[o(u,2.65),o(u,7.79-d*.19),o(u+.44,8.23-d*.19),o(6.48,8.23-d*.19)],d?Te:Vt,.067),s(a*u,.038,4.89,.37)}for(let d=0;d<4;d++){let u=a*(1.26+d*1.71);n.floor(u,9.1,1.58,1.58,"walnut",1,1,.009,12758676);for(let x of[-1,1])n.box(u+x*.74,.018,9.11,.054,.027,1.54,Jt);n.cyl(u,.032,9.96,.523,.067,Je,.49,8),n.cyl(u,.079,9.96,.46,.046,Jt,.407,8),n.floor(u,9.96,.56,.56,"bond",1,1,.108,14399096);let p=[u*1.15,-.18,12.04];i([u,.163,9.96],p,1.47+.16*d,.049,Jt),n.box(p[0],-.51,p[2],1.02,.6,1,Jt),n.floor(p[0],p[2],.94,.94,"bond",1,1,-.198);for(let x of[[u,0,9.96],[p[0],-.31,p[2]]])n.cyl(x[0],x[1]+.132,x[2],.164,.14,Te,.133,10),n.hoop(x[0],x[1]+.193,x[2],.131,.025,Vt,dt/2);t(.04,[[u,9.56],[u,8.68],[u-a*.32,8.36],[u-a*.32,8.23]],Vt,.062),s(u-a*.32,.04,8.23,.335)}t(.038,[o(4.93,8.04),o(4.93,5.79),o(4.52,5.38),o(4.52,5.03)],Te,.066),s(4.93*a,.042,5.89,.52),s(6.48*a,.041,8.12,.48);for(let d of[0,1]){let u=2.54+d*.254,p=5.57+2.94*(d?1:-1),x=.58+d*.69;t(.032,[o(1.78,x),...d?[o(u,x),o(u+.24,x-.24),o(p-.57,x-.24),o(p,x-.81)]:[o(p-.31,x),o(p,x-.31)],o(p,-2.6)],d?Te:Vt,.064),s(p*a,.033,-1.68,.42)}for(let d of[-1,1]){let u=5.57*a+d*2.94;n.box(u,1.48,-2.645,.135,2.89,.116,Jt),n.box(u,1.48,-2.566,.064,2.81,.04,Je);for(let p of[.16,.64,1.89,2.61])n.box(u,p,-2.612,.214,.118,.194,Jt),n.box(u,p,-2.493,.083,.083,.048,Tn,[0,0,dt*.25]);for(let p=0;p<5;p++)e(u,.82+p*.193,-2.539,.04,.136,.027,(x,g)=>[g.stage<2?An:fe,.17+ze(x*2.5,p*.71)*.83])}let l=a<0?10.84:5.92;for(let d=0;d<2;d++){let u=-10.52-d*.86,p=l+(d?-.64:.64);t(2.434,[o(1.28,u),o(p-.58,u),o(p,u-.58),o(p,-13.39)],d?Te:Vt,.075),s(a*p,2.438,-12.67,.46),s(a*2.33,2.438,u,.38)}let c=a*.79;n.cyl(c,3.85,-10.65,.061,2.27,Vt);let h=n.mesh(new Mn(.21,.19,.24,14),new ve({color:Vt,emissive:9258513}),c,4,-10.65,!0);for(let d of[3.52,4.97])n.cyl(c,d,-10.65,.123,.112,Te,.136,10),n.cyl(c,d+.074,-10.65,.088,.063,Tn,.076,10);let f=new Re(new Mn(.218,.218,.082,14),new ve({color:Je}));h.add(f),xl(n,d=>a>0&&d.stage>=1,d=>{h.userData.offset=d}),n.effects.push(d=>{h.position.y=4.012+.225*Kn(d*2)+h.userData.offset*.358});for(let d=0;d<8;d++)n.box(c+a*.16,3.28+d*.22,-10.61,d%2?.13:.27,.035,.05,Tn)}for(let a=0;a<7;a++){let o=-8.12+a*.85;for(let l of[-1,1])n.box(o*l,3.19,-2.283,.617,.126,.082,Te),n.box(o*l,3.19,-2.23,.5,.093,.032,Je);e(o,3.19,-2.2,.389,.061,.035,(l,c)=>[Vt,c.reserve==="shore"?l===0?1.7:1.15+ze(l*2.1,a*.75):.08]),e(-o,3.19,-2.2,.389,.061,.035,(l,c)=>[fe,c.reserve==="signal"?su(l)||!l?2.2:.32:.08])}n.box(-10.84,5.42,-13.44,1.37,.172,.11,Je);for(let a=0;a<5;a++)e(-10.84+(a-2)*.26,5.42,-13.38,.162,.088,.047,(o,l)=>[l.pump>=2?fe:Kr,l.pump>=2?1.3:ze(4*o,a*.52)+.33]);r(-5.57,4.65,-2.34,1.12,a=>a.stage>=4?2.3:1.15),n.hoop(0,2.447,-11.04,1.49,.042,Jt,dt/2);for(let a=0;a<16;a++){let o=a*se/16;n.box(1.49*Ei(o),2.457,-11.04+1.49*Kn(o),.17,.037,.079,Vt,[0,-o,0])}for(let a=0;a<16;a++){let o=-3-(a+.5)*5/16;for(let l of[-1,1]){let c=.029+2.4*(a+.5)/16;n.box(l*1.77,c,o,.173,.021,.258,Jt,Qr,[1,1],16777215,!1),n.box(l*1.77,c+.014,o,.128,.013,.215,Je,Qr,[1,1],16777215,!1),e(l*1.77,c+.024,o,.063,.011,.149,(h,f)=>[f.pump>=2?fe:An,ze(h*4,a*.5)+.21])}}}function R_({a:n,light:t,chrono:e,trace:i,via:s}){$s(n,0,.026,.92,1.71,"chrono",8933936);for(let o of[-1,1])i(.029,[[o*.66,-.46],[o*.66,-2.52],[o*.36,-2.82],[o*.36,-3.31]],Te,.055),s(o*.66,.032,-2.51,.36);for(let o of[-1,1])e(3.75*o,3.31,-5.06,1.02,o<0?1.65:.825),n.cog(o*1.85,3.36,-5,.64,o*.42),i(.05,[[1.58*o,1],[2.15*o,1],[2.82*o,.33],[3.47*o,.33],[3.47*o,-.82]],Vt,.084),s(o*2.82,.05,.33,.5),n.cyl(o*2.09,1.71,-5.24,.238,.799,Jt,.157,12,Ci),n.cyl(o*1.85,3.36,-5.36,.162,.61,Te,.141,10,Ci);let r=n.mesh(new he(.075,2.21,.085).translate(0,-1.08,0),new ve({color:Vt}),0,3.42,-4.19,!0),a=n.mesh(new Mn(.31,.31,.19,20),new ve({color:Vt,emissive:6305032}),0,0,0,!0);a.rotation.x=dt/2,a.position.set(0,-2.19,0),r.add(a),n.effects.push(o=>r.rotation.z=.24*Kn(o*3.3)),n.cyl(0,.33,-3.82,.73,.64,"walnut",.84,20);for(let o=0;o<3;o++){let l=[0,-3.75,3.75][o],c=4/2**o;n.box(l,2.02,-4.57,1.81,.26,.289,"walnut");for(let h of[-1,1])n.box(l,2.02+h*.104,-4.399,1.81,.035,.093,Jt),n.beam([l+.84*h,2.02,-4.53],[l+.84*h,1.74,-5.67],.051,Te);for(let h=0;h<8;h++)t(l+(h-3.5)*.2,2.02,-4.38,.147,.12,.05,(f,d)=>[o===0?An:fe,Math.floor(f*c)%8===h?2:d.finds.includes("divider")&&h%(1<<o)===0?.68:.07])}}function I_({a:n,light:t,trace:e,via:i}){for(let s=-1;s<=1;s++){let r=s*3.56;n.box(r,2.99,-4.94,3.37,3.72,.28,"walnut"),n.panel(r,2.98,-4.784,3.22,3.55,"register"),$i(n,r,2.98,-4.737,3.22,3.55,2443603);for(let a=-1;a<=1;a++)n.box(r+a*.805,2.98,-4.73,.036,3.47,.091,Jt);n.box(r,1.047,-4.813,3.59,.17,.441,"walnut");for(let a=0;a<4;a++)t(r+(a-1.5)*.802,2.62,-4.74,.34,.065,.042,(o,l)=>l.finds.includes("tickets")&&s===1&&a>=2?[Kr,1.4]:[An,Math.floor(o*2)%4===a?1.5:.14]);n.box(r,4.88,-4.82,3.48,.15,.47,Jt)}for(let s of[-1,1]){let r=s*.96;n.box(r,.46,1.14,.47,.93,1.44,Jt),n.box(r,.97,1.14,.49,.14,1.47,"walnut"),n.floor(r,1.14,.45,1.36,"bond",1,3,1.055);for(let a of[-1,1]){n.box(r+.239*a,.529,1.14,.039,.72,1.232,Je),n.box(r,.54+a*.393,1.14,.521,.079,1.527,"brass");for(let o of[-.48,0,.48])n.box(r+.264*a,.524,1.14+o,.032,.66,.052,Vt)}n.box(r,.71,1.87,.433,.238,.068,Je),n.cyl(r,.371,1.938,.096,.091,Te,.134,8,Ci),n.cyl(r,.371,1.992,.079,.039,Tn,.062,8,Ci),t(r,.72,1.923,.325,.12,.04,a=>[s<0?An:fe,su(a+s*.18)?1.22:.11]);for(let a=0;a<6;a++){let o=-3.65+a*.58;e(.047,[[.38*s,o],[.96*s,o],[1.79*s,o],[1.96*s,o-.17]],a%2?Vt:Te,.054),i(.39*s,.051,o,.39),i(1.96*s,.051,o-.17,.31),i(.96*s,.058,o,.258)}e(.062,[[.96*s,-4.38],[.96*s,.4]],Vt,.06)}n.floor(0,6.46,3.62,2.55,"indigo",2,1,-.86)}function P_({a:n,light:t,tank:e,trace:i,wire:s,via:r}){let a=n.mesh(new he(1.85,2.83,.36),new ve({map:n.tex("lift")}),9.02,-3.06,6.3,!0);xl(n,o=>o.pump>=4,o=>{a.position.y=-3.03+2.96*o});for(let o of[-1,1])n.cyl(9.02+o*.96,-.38,6.31,.087,3.16,Jt),t(9.02+o*.96,1.24,6.31,.2,.15,.2,(l,c)=>c.pump>=4?fe:An);for(let o of[-1,1]){for(let c=0;c<3;c++){let h=o*(7.59+c*1.09);e(h,-.27,-3.81,.49,3.66+c*.83,(f,d)=>d.pump>=2?8+Kn(f*2):5+3.6*Ei(f*2-c*.6)),s([h,3.43+c*.86,-3.81],[o*5.37,2.6,-4.44],2.1+c*.11,.068)}let l=o*4.87;$i(n,l,.677,-2.062,2.03,1.12,2442052),n.panel(l,.69,-2.084,1.86,1.12,"cell");for(let c of[-1,1]){let h=l+c*.915;n.cyl(h,.754,-1.94,.09,1.409,Jt,.084,8),n.cyl(h,1.469,-1.94,.139,.088,Te,.093,8),i(.043,[[h,-1.9],[h,-1.17],[h+c*.38,-.79],[h+c*.38,-.54]],Te,.064),r(h+c*.38,.057,-.54,.362)}for(let c=0;c<4;c++){let h=o*(2.37+c*1.34);r(h,.027,1.82,.88),i(.043,[[h,1.41],[h,.62],[h+.29*o,.33],[h+.29*o,-.4]],Vt,.078)}for(let c=0;c<10;c++){let h=3.38+2.72*(c+.5)/10,f=.069-1.5*(c+.5)/10;t(o*.91,f,h,.16,.026,.21,(d,u)=>[u.pump>=2?fe:Kr,ze(d*(u.pump>=2?4:2),c*.78)+.17])}}for(let[o,l]of[-.52,.53].entries()){n.floor(0,l,19.68,.74,"indigo",18,1,.022),i(.047,[[-9.82,l],[9.82,l]],o?4351082:Te,.26);for(let c of[-1,1])i(.043,[[-9.6,l+.241*c],[9.6,l+.241*c]],Vt,.042);for(let c=-8;c<=8;c+=2)for(let h of[-1,1])n.box(c,.066,l+.217*h,.121,.046,.231,Jt),n.cyl(c,.099,l+.217*h,.041,.029,Tn,.034,6,Qr,!1);for(let c=0;c<36;c++)t(-9.29+.53*c,.067,l,.44,.022,.084,(h,f)=>{let d=f.pump>=2,u=!d&&c>18?Math.max(.14,.8+.65*Kn(2*h)):.94;return[d?o?gl:fe:o?9466752:Kr,u*(.25+ze(h*(d?5:2),(o?-c:c)*.47)*1.3)]})}for(let o=0;o<9;o++){let l=(o-4)*2.06;n.floor(l,7.65,2,2.09,"indigo",1,1,-1.458),t(l,-1.429,7.65,1.8,.015,.11,(c,h)=>[h.reserve==="shore"?Vt:fe,h.pump>=4?ze(c*4*(h.reserve==="shore"?-1:1),o)+.3:.12])}n.floor(0,10.34,1.61,1.61,"via",1,1,-1.465);for(let o=0;o<5;o++)n.box(.21*o-1.96,-1.29+o*.055,11.34,.09,.36+o*.11,.19,Vt)}function L_({a:n,light:t,trace:e,via:i,wire:s}){n.box(1.2,.021,-.62,3.52,.038,1.67,"walnut"),n.floor(1.2,-.62,3.29,1.43,"ivory",2,1,.042,13022600);for(let a of[-1,1]){n.box(1.2,.052,-.62+a*.776,3.49,.023,.043,Jt),n.box(1.2+a*1.704,.052,-.62,.045,.023,1.57,Jt);let o=1.2+a*.816;n.cyl(o,.057,-.62,.646,.021,Jt,.625,24,Qr,!1),n.cyl(o,.071,-.62,.58,.015,Je,.56,24,Qr,!1),n.hoop(o,.091,-.62,.483,.023,7318692,dt/2);for(let l of[-1,1])n.box(o+l*.095,.092,-.62,.076,.033,.653,Vt),n.box(o+l*.294,.092,-.62,.348,.031,.049,Vt),t(o+l*.094,.117,-.62,.031,.022,.538,(c,h)=>[h.stage>=4?fe:An,.41+ze(2*c,h.stage>=4?0:a)])}for(let a of[-1,1]){let o=n.mesh(new he(1.07,.14,.17).translate(-a*.535,0,0),new ve({color:Vt}),7.49+a*1.08,1.52,-1.16,!0);n.cyl(7.49+a*1.08,1.52,-1.06,.18,.19,Jt,.18,10,Ci),xl(n,l=>l.stage>=5,l=>{o.rotation.z=-a*l*1.45}),t(7.49+a*.27,3.17,-1.18,.42,.144,.065,(l,c)=>c.stage>=5?fe:An)}n.box(1.19,.216,1.93,2.09,.433,.87,"walnut"),n.box(1.19,.46,1.93,2.16,.06,.92,Jt);let r=[.25,1.25,1.77,2.08];for(let a=0;a<4;a++){let o=8>>a;for(let l=0;l<o;l++){let c=r[a]+.113*l;n.floor(c,1.93,.106,.7,"bond",1,1,.494),t(c,.51,1.93,.069,.022,.43,(h,f)=>[a%2===0?fe:Vt,f.stage>=5?a%2?.035:1.46:ze(h*3,a*1.45)+.08])}}for(let a=0;a<4;a++){let o=3.09+a*.678;for(let c=0;c<8>>a;c++){let h=1.12+c*.437;n.box(o,h,-3.86,.56,.405,.23,Jt),n.box(o-.24,h,-3.689,.034,.312,.072,Je),n.box(o+.24,h,-3.689,.034,.312,.072,Je),n.panel(o,h,-3.73,.51,.35,"bond"),t(o,h,-3.71,.36,.184,.022,(f,d)=>[a%2?Vt:fe,d.stage>=5?a%2?.025:1.55:.11+ze(f*3,a*1.4)])}let l=1.42+((8>>a)-1)*.437;n.box(o,(l+.2)*.5,-4.013,.661,l-.2,.143,"walnut"),n.box(o,l,-3.898,.68,.093,.422,Jt),n.box(o,.516,-3.886,.137,.856,.13,Jt),e(.048,[[o,-3.88],[o,.79-a*.186],[o-.49,1.28-a*.186],[1.48+a*.13,1.28-a*.186],[1.48+a*.13,1.51]],Vt,.049),i(o,.035,-2.96,.38)}for(let a of[-1,1]){s([1.2+a*1.04,.87,-2.82],[1.2+a*1.96,2.25,-3.85],.86,.044),e(.052,[[-5.32+a*.21,-1.28],[-5.32+a*.21,.7],[-4.39+a*.21,1.63],[-1.24+a*.21,1.63],[-.6+a*.21,1.03],[-.6+a*.21,-.41],[.17+a*.21,-1.18]],Vt,.062);for(let o=0;o<6;o++){let l=a*(1.21+o*1.24);o||e(-1.361,[[.81*a,7.34],[.81*a,7.71],[1.21*a,8.056],[7.41*a,8.056]],Te,.072),i(l,-1.361,8.056,o%2?.713:.466)}}for(let a=0;a<48;a++){let o=-7.58+a*.145;for(let l=0;l<2;l++){let c=2.74+l*.57+Kn(a*se*(l?3:1)/47)*.19;t(o,.057,c,.107,.022,.06,(h,f)=>[l?fe:An,(f.stage>=4?l:!l)?1.15:.13])}}}function D_({a:n,light:t,trace:e,via:i,chrono:s,wire:r}){let a=n.mesh(new he(3.6,.18,2.2).translate(1.8,-.09,0),new ve({map:n.tex("indigo")}),12,.02,3.73,!0);xl(n,c=>c.stage>=6,c=>{a.rotation.z=(1-c)*1.38});let o=new Sn(3.53,1.89);for(let[c,h]of o.attributes.uv.array.entries())o.attributes.uv.array[c]=h*(c%2?2:4);let l=n.mesh(o,new ve({map:n.tex("walnut"),shininess:19}),1.8,.014,0);l.rotation.x=-dt/2,a.add(l),n.cyl(12,0,3.73,.117,2.54,Jt,.117,12,Ci);for(let c of[-1,1]){n.cyl(12,0,3.73+c*1.28,.21,.2,Vt,.21,10,Ci),n.hoop(12,0,3.73+c*1.386,.156,.031,Je);let h=n.mesh(new he(3.54,.027,.16),new ve({color:Je}),1.8,.018,c*.78);a.add(h);let f=n.mesh(new he(3.49,.024,.058),new Ge({color:Vt}),1.8,.028,c*.78);a.add(f),n.effects.push((d,u)=>f.material.color.setHex(u.stage>=7?fe:Vt).multiplyScalar(.44+ze(d*3,0)))}for(let c of[-1,1]){let h=n.mesh(new he(3.6,.12,.091),new ve({color:Vt}),1.8,.03,c*1.012,!0);a.add(h);for(let f of[11.94,15.62])n.cyl(f,-.73,3.73+c*1.15,.14,4.3,Jt),n.cyl(f,1.51,3.73+c*1.15,.22,.17,Vt),t(f,1.71,3.73+c*1.15,.19,.22,.19,(d,u)=>u.stage>=6?fe:An);r([11.94,1.49,3.73+c*1.15],[15.62,1.49,3.73+c*1.15],-1.67,.047,Jt)}n.box(16.95,-1.6,3.655,2.7,3.18,3.41,"moss"),n.floor(16.95,3.655,2.7,3.41,"via",1,1,.012),n.box(16.95,2.6,1.52,2.91,6.54,.85,"indigo"),n.panel(16.95,1.82,1.97,2.44,3.6,"lift"),n.arch(16.95,2.39,2.03,1.21,"brass"),$r(n,16.95,2.39,2.14,1.21,2316116);for(let c of[-1,1]){n.box(16.95+c*1.35,2.94,1.95,.157,5.85,.232,"wood");for(let h of[.38,2.41,3.82,5.68])n.box(16.95+c*1.35,h,1.98,.29,.145,.33,Jt)}n.box(16.95,5.96,1.51,3.28,.19,1.41,"greenroof",[.22,0,0],[2,1]),s(16.95,4.66,2.14,.91,c=>c.stage>=7?2.5:0);for(let c of[-1,1])n.plant(16.86+c*.98,-.46,5.43,1.7,"ivy",!1),n.plant(17.07+c*.57,.22,5.22,.91,c<0?"pink":"grass",!1);n.lantern(18.09,.03,5.16,1,1.53,!0),n.rail(15.7,18.2,5.32,0,!0,.48),n.cyl(0,-.06,1.48,.73,1.78,Jt,.6,16),n.cyl(0,1.14,1.48,.35,1.27,"slate"),s(0,1.77,1.94,.99,c=>.72+c.relay.length*.52),n.cog(0,1.76,1.35,1.31,.28);for(let c of[-1,1]){for(let h of[1.34,2.32,2.84])n.cyl(h*c,1.7,1.43,.154,.132,Te,.163,10,[0,0,dt/2]),n.cyl((h+.069)*c,1.7,1.43,.139,.044,Tn,.122,10,[0,0,dt/2]);n.cyl(2.84*c,1.7,1.43,.204,.379,Jt,.196,8),n.beam([0,1.7,1.43],[c*2.84,1.7,1.43],.105,Jt);for(let h of[-3.44,3.72]){n.beam([c*2.84,1.7,1.43],[c*2.84,1.7,h],.092,Jt),n.beam([c*2.84,1.7,h],[c*4.66,1.7,h],.074,Vt),n.cyl(c*2.84,-.12,h,.22,3.74,"slate");let f=c*4.66;n.cyl(f,.729,h,.12,2.03,Jt,.122,10),h>0&&n.cyl(f,-1.16,h,.212,2.41,"moss",.18,8);for(let d of[.063,1.56,1.72])n.cyl(f,d,h,.182,.086,Te,.17,10);n.beam([f,.85,h],[f-c*.77,1.7,h],.064,Te),n.cyl(c*2.84,1.7,h,.36,.27,Jt);for(let d of[.34,1.38,1.826])n.cyl(c*2.84,d,h,.281,.078,Vt,.284,10);n.hoop(c*2.84,1.98,h,.214,.032,Jt,dt/2);for(let d of[-1,1])n.cyl(c*2.84+.167*d,1.988,h,.03,.31,Jt,.028,6);n.cyl(c*2.84,2.174,h,.213,.153,Jt,.065,8),t(c*2.84,1.96,h,.213,.262,.215,(d,u)=>[u.relay.length===3?fe:An,ze(d*4,h<0?0:1.9)+.3])}for(let[h,f,d,u]of c===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]]){s(h,d+3.14,f-.27,.88,p=>p.relay.length===3?2.5:p.relay.includes(u)?1.87:.27);for(let p of[-1,1])n.beam([h+p*.61,d,f-.23],[h+p*.61,d+2.74,f-.23],.057,Vt),t(h+p*.61,d+1.58,f-.14,.067,1.75,.066,(x,g)=>[g.relay.length===3?gl:g.relay.includes(u)?Vt:fe,.4+ze(x*4,g.relay.length===3?0:u)*1.36])}r([0,2.31,1.39],[c*4.11,3.28,-6.38],2.48,.044);for(let[h,f,d]of[[5.91,0,5],[-8,2.1,4]]){c===1&&n.floor(0,h,d*2,1.52,"indigo",d*2,1,f+.027),e(f+.05,[[-d,h+c*.49],[d,h+c*.49]],Vt,.085);for(let u=0;u<d*2;u++){let p=u-d+.5;c===1&&i(p,f+.046,h,.68),t(p,f+.064,h+c*.49,.48,.015,.047,(x,g)=>[g.stage>=6?fe:An,.13+ze(x*4,c*(u-d)*.95+(f?1.2:0))])}}$s(n,8*c,.015,3.04,1.763,"chrono",3106655);for(let h of[-.49,.49]){let f=5.91+h;e(.051,[[5*c,f],[6.83*c,f],[(7.66+h*.51)*c,f-.58],[(7.66+h*.51)*c,4.62]],Vt,.056),i(c*5.11,.052,f,.366)}for(let h of[-8.49,-7.51])e(2.144,[[3.88*c,h],[5.93*c,h],[6.46*c,h-.53],[7.69*c,h-.53]],Te,.063),i(c*7.69,2.146,h-.53,.548)}for(let c of[-1,1])e(.034,[[c*.295,1.94],[c*.295,4.42],[c*.56,4.685],[c*.56,5.42]],Vt,.063);for(let c=0;c<3;c++)i(0,.034,2.56+c*.77,.508)}function U_({a:n,light:t,wire:e,trace:i,via:s}){$s(n,0,.021,4,2.057,"rose",3295609),$s(n,0,1.83,-6,1.592,"compass",2443620);for(let r=0;r<8;r++){let a=se*r/8,o=3.1*Ei(a),l=4+3.1*Kn(a);i(.023,[[2.02*Ei(a),4+2.02*Kn(a)],[o,l]],Vt,.056),n.cyl(o,.036,l,.365,.051,Jt,.332,8),n.cyl(o,.074,l,.291,.054,Je,.254,8),t(o,.112,l,.273,.026,.273,(c,h)=>[h.checked?fe:Vt,h.checked?1.5:.12+ze(c*3,r*.78)])}for(let r of[-1,1]){for(let a=0;a<4;a++){let o=r*(2.45+a*1.28),l=6.73-.49*a;n.box(o,l,-16.41,1.16,3.94,.38,"brass"),n.panel(o,l,-16.193,.99,3.52,"indigo"),Jh(n,o,l,-16.164,1.14,3.93);let c=r<0?4-a:5+a,h=["","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg"][c];for(let[d,[u,p]]of[[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]].entries())h.includes("abcdefg"[d])&&n.box(o+u*.15,l+1.27+p*.263,-16.107,u?.054:.3,u?.233:.05,.05,Tn);for(let d=0;d<4;d++){let u=l-1.28+d*.58;n.box(o,u,-16.142,.764,.474,.081,Jt),n.box(o,u,-16.087,.684,.415,.044,Je),t(o,u,-16.044,.547,.298,.04,(p,x)=>[x.checked?fe:r>0?An:gl,x.checked?su(p-c*.12+3.2)?1.43:.37:.162+ze(p*2,a*.43+d*.64)]);for(let p of[-1,1])n.box(o+p*.272,u,-16,.125,.125,.045,Vt,[0,0,dt/4]);n.box(o,u,-16.011,.029,.338,.034,Te)}n.cyl(o,3.846,-15.383,.188,.838,"slate",.145,8),n.cyl(o,3.522,-15.383,.278,.184,Jt,.225,8),n.beam([o,4.192,-15.38],[o,l-1.77,-16.33],.081,Jt),e([o,l+1.98,-16.4],[.35*r,7.17,-16.33],2.11+.36*a,.047,Vt);let f=-14.517+a*.72;i(3.437+a*.002,[[o,-15.32],[o,f-.44],[o-.44*r,f],[1.1*r,f]],a%2?Vt:Te,.053),s(o-.44*r,3.448,f,.319)}i(1.842,[[1.24*r,-5.35],[1.9*r,-5],[5.89*r,-5]],Vt,.071);for(let a=0;a<4;a++)s(r*(2.2+a*1.23),1.843,-5,.75);for(let a of[-1,0,1]){let o=4+a*.294,l=r*(7.4+a*.37);i(.04,[[1.92*r,o],[4.27*r,o],[(4.91+a*.04)*r,o-.64],[l-.43*r,o-.64],[l,o-1.07],[l,.98]],Vt,.066)}}for(let r=0;r<8;r++){let a=4.69+r%4*.54,o=-6.27+.52*Math.floor(r/4);n.floor(a,o,.51,.5,r%4===0||r%4===3?"via":"bond",1,1,1.842),t(a,1.86,o,.153,.018,.153,(l,c)=>[c.trim?fe:Vt,c.trim?1.38:.21])}$s(n,0,3.451,-13.45,1.925,"chrono",2703979);for(let r=0;r<11;r++)t(0,1.88+1.6*(r+.5)/11,-8-3*(r+.5)/11,.87,.03,.09,(a,o)=>[o.checked?fe:Vt,.23+ze(a*3,r*.56)])}function N_({a:n,light:t,wire:e,tank:i,chrono:s,via:r,trace:a}){let o=l=>l?.foes?.find(c=>c.pic===n.pic);for(let l of[-1,1])if(n.pic==="jelly"){for(let c=0;c<4;c++){let h=l*(2.24+c*1.34),f=h*1.3;n.floor(h,-1.49,1.15,1.34,"bond",1,1,.012),n.cyl(f,.18,-5.7,.53,3.31,"indigo",.41,8),n.cyl(f,1.87,-5.7,.52,.32,Jt,.53,8);for(let d of[-1,1])n.hoop(f,1.86+d*.18,-5.7,.511,.034,Tn,dt/2),n.cyl(f,1.08+d*.19,-5.7,.504,.077,Te,.5,12);n.cyl(f,2.065,-5.7,.34,.113,Je,.39,12),n.cyl(f,2.12,-5.7,.26,.067,Vt,.31,12),e([h,.05,-1.73],[f,2.09,-5.7],1.76+c*.5,.066),t(f,2.09,-5.7,.43,.17,.43,(d,u,p)=>[o(p)?.stun?fe:An,.29+ze(d*4,c)*1.3])}a(.018,[[l*1.41,-1.81],[l*1.41,1.44],[l*2.5,2.53],[l*7,2.53]],Vt,.048)}else if(n.pic==="ray"){for(let c=0;c<3;c++){let h=l*(2.26+c*.94);i(h,-.56,-4.58,.44,2.64+c*.89,(f,d,u)=>o(u)?.stun?9:o(u)?.phase?6.7+1.8*Ei(1.42*f+c*.8):4+4*Ei(3*f+c*.73));for(let f of[-1,1]){n.cyl(h+f*.245,.77+c*.445,-4.19,.037,1.31+c*.5,Te,.036,6);for(let d=0;d<5;d++)n.box(h+f*.219,(2.64+c*.89)*(.18+d*.157)-.56,-4.141,.108,.033,.077,Vt)}n.cyl(h,2.11+c*.89,-4.58,.232,.083,Tn,.193,10),e([h,2.12+c*.89,-4.58],[l*1.16,3.5,-6],1.42+c*.51,.052)}for(let c=0;c<5;c++)r(l*(1.47+c*.97),0,-1.67,.68)}else if(n.pic==="bug"){let c=4.88*l;n.cyl(c,1.88,-5.24,.19,6,"indigo"),s(c,3.8,-5,1.26,l>0?1.65:3.3);for(let h=0;h<12;h++){let f=h*dt/6;n.box(c+1.34*Ei(f),3.8+1.34*Kn(f),-4.94,.184,.087,.103,h%3?Vt:Tn,[0,0,f])}n.cyl(c,3.8,-4.85,.16,.12,Jt,.139,10,Ci),t(c,3.8,-4.767,.147,.147,.058,()=>[fe,1.42],dt/4),e([c,4.83,-5.22],[1.38*l,1.32,-5.28],2.88,.055);for(let h=0;h<9;h++){let f=l*(1.38+h*.39),d=1.33+h*.32;n.box(f,d,-5.26,.39,.16,.6,Jt),t(f,d+.11,-4.96,.23,.08,.1,(u,p,x)=>[fe,ze(u*5,h*.74+(l<0&&!o(x)?.stun?2:0))*1.8])}}else if(n.pic==="dragon"){for(let c=0;c<4;c++){let h=l*(2.26+c*1.28),f=4.97-c*.72,d=-7.03+c*.48;n.box(h,f*.5,d,1.11,f,.52,Jt),n.panel(h,f*.5,d+.283,.96,f-.23,"indigo"),Jh(n,h,f*.5,d+.295,1.09,f),e([h,f+.48,d],[l*.34,6.4,-9.66],3+c*.46,.047);for(let u of[-1,1]){n.box(h+u*.345,f*.5,d+.324,.034,f*.72,.062,Vt);for(let p of[.14,.86])n.box(h+u*.345,f*p,d+.363,.092,.092,.062,Tn,[0,0,dt/4])}for(let u=0;u<5;u++){let p=f*(.2+u*.15);n.box(h,p,d+.324,.68,.255,.089,Te),n.box(h,p,d+.376,.632,.214,.061,Je);for(let x of[-1,1])n.box(h+x*.31,p,d+.416,.09,.09,.052,Vt,[0,0,dt/4]),n.box(h+x*.133,p,d+.427,.224,.154,.046,Jt);t(h,p,d+.467,.46,.113,.052,(x,g,m)=>{let v=o(m);return[v?.stun?fe:v?.phase===2?Kr:v?.phase===1?Vt:gl,.17+(v?.phase===1&&u===2?.015:ze(x*3,v?.phase===2?c*1.51+l*1.18:c*.79+u*.4))*1.8]}),n.box(h,p,d+.51,.153,.153,.046,Vt,[0,0,dt/4]),t(h,p,d+.55,.103,.103,.046,(x,g,m)=>[o(m)?.stun?fe:Tn,.48+ze(x*3,c*.79+u*.4)],dt/4)}}for(let c=0;c<6;c++){let h=c*.41+.6;r(l*6.17*Kn(h),-.004,6.17*Ei(h),.98)}}}var F_={quay:C_,clock:R_,customs:I_,vault:P_,lab:L_,pass:D_,spire:U_,arena:N_};function Qd(n){let t=E_(n);F_[n.key](t),t.finish()}var er=15182930;var _l=2306881,ru=10047528;var Hb=[-dt/2,0,0];function ou(n,t,e,i,s,r,a="brick",o=0,l=4){n.box(t,o-.95,e,i,1.88,s,a,[0,0,0],[Math.ceil(i/2.8),1]),n.floor(t,e,i,s,r,Math.ceil(i/l),Math.ceil(s/l),o);for(let c of[-1,1])n.box(t,o-.09,e+s*c/2,i+.07,.17,.17,a,[0,0,0],[i*.42,1])}function B_(n){Qs(n,1);let t=-1.84,e=Math.atan2(1.4,2.75);n.box(t,-1.62,5.375,1.08,1.03,2.75,"walnut"),n.box(t,-.797,5.375,1.08,.238,3.06,"wood",[e,0,0]),n.box(t,-.689,5.375,.762,.059,3.04,"brass",[e,0,0]),n.box(t,-.658,5.375,.599,.045,3.016,_l,[e,0,0]);for(let s=0;s<12;s++){let r=(s+.5)/12;n.box(t,.07-1.4*r,4+2.75*r,.596,.046,.097,s%3?ru:er,[e,0,0])}n.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let s of[-1,1])n.box(s<0?-6.94:s*5.29,-1.24,5.32,s<0?4.46:7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),n.panel(s<0?-6.94:s*5.29,-.78,6.69,s<0?4.45:7.82,1.35,"shelf",[0,0,0],[5,1]),n.box(s<0?-6.94:s*5.29,-.04,5.32,s<0?4.44:7.81,.08,2.61,"wood",[0,0,0],[3,1]),n.rail(s<0?-9:1.42,s<0?-4.63:9,3.97,0,!0,.56),n.box(s*6.81,-.39,6.98,4.03,2.1,.74,"wood"),n.panel(s*6.81,-.39,7.371,3.98,2.07,s<0?"horology":"shelf",[0,0,0],[2,1]),n.lantern(s*4.67,-1.4,7.01,1,1.53,!0),n.column(s*8.91,9,6.75,.29,"wood",-1.41),n.box(s*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),n.lantern(s*3.78,-.33,10.5,.83),n.box(s*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),n.box(s*5.41,1.17,-5.1,9.47,10,1.94,"brick");n.floor(0,9,14,1.43,"rug",5,1,-1.38),n.rail(-8.81,8.72,10.96,-1.4,!0,.6),n.scene.background.setHex(1248794),ou(n,0,-.19,20.6,8.36,"walnut","wood",0,3.82),n.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),n.floor(0,.48,17.94,1.82,"indigo",9,1,.016);for(let s=-4;s<=4;s++){let r=s*2.23;n.column(r-1.12,-4.03,6.8,.142,"wood"),n.panel(r,2.46,-4.19,2.17,4.86,s===0||s===-2?"window":"shelf",[0,0,0],[1,2]),s%2&&n.lantern(r-1.04,3.7,-3.7,.89,0,s===-1||s===3)}n.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),n.panel(1.2,3.57,-3.89,3,3,"rose"),n.hoop(1.2,3.57,-3.81,1.51,.065,er),n.glow(1.2,3.57,-3.38,4259812,3,.59);for(let s of[-7.6,7.5])n.box(s,1.82,-2.69,2.76,3.64,2.71,"brass"),n.panel(s,1.74,-1.3,2.34,3.42,s<0?"portal":"lift"),n.arch(s,2.43,-1.28,1.21,"brass"),$r(n,s,2.43,-1.18,1.21,s<0?9982263:1270646),n.pot(s-Math.sign(s)*1.72,-1.22,.73,"daisy");n.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),n.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),n.box(-5.27,2.11,-2.46,2.22,1.59,.64,_l),n.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),$i(n,-5.27,2.11,-2.088,2.18,1.56),$i(n,-4.88,.647,-1.215,3.39,.925,6764331);for(let s=-1;s<=1;s++){let r=-4.88+s*1.064;n.box(r,.66,-1.122,.994,.734,.127,"walnut"),n.box(r,.66,-1.04,.283,.076,.082,er)}n.glow(-5.24,2.09,-1.95,3604402,2.28,.45),n.lantern(-3.47,1.38,-1.64,.76,0,!0),n.cog(-2.32,1.82,-3.56,1.29,.31),n.cog(-1.26,.43,-3.53,.56,-.69);for(let[s,r,a]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,_l]])n.cyl(1.2,r,-2.82,s,.25,a,s,24);let i=n.mesh(new he(1.56,.21,1.56),new ve({map:n.tex("chip"),emissive:55807,emissiveMap:n.tex("chip")}),1.2,1.93,-2.65,!0);n.effects.push(s=>{i.rotation.set(.61,s*.64,.39),i.position.y=1.88+.13*Math.sin(2.2*s)}),n.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),n.glow(1.2,1.61,-2.34,2150143,3,.64);for(let s=0;s<2;s++)n.hoop(1.2,1.14+s*.34,-2.82,1.07+s*.19,.023,er,dt/2+.19*s);for(let s=0;s<2;s++){let r=s?4.42:-6.42,a=s?6.41:3.36;n.box(r,.57,4.72,a,1.12,1.26,"wood",[0,0,0],[3,1]),n.box(r,1.17,4.72,a+.08,.17,1.4,"walnut"),n.lantern(r-.67,1.24,4.78,.99,0,!0);for(let o=0;o<10;o++)n.box(r+1.23,1.28+o*.081,4.6,.91,.077,.58,[ru,_l,er][o%3],[0,n.r()*.3,0]);n.pot(r+(s?2.24:-1.35),4.56,1.37,"leaves",1.21)}for(let s of[-9.34,9.34]){for(let a=-1;a<3;a++)n.column(s,a*1.8,6.6,.24,"wood");let r=Math.sign(s);n.box(s+r*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let a=0;a<5;a++)n.panel(s+r*.26,1.55,-3.22+a*1.82,1.74,3.1,"shelf",[0,-dt/2*r,0]);n.plant(s,1.49,3.65,3.01,"pine")}}function O_(n){Qs(n,1),n.water(0,-2.44,0,80,80,!1,!0),n.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]);for(let[i,s]of[[-10,-2],[2,10],[-2,2]])n.rail(i,s,i===-2?11.44:9.33,-1.5,!0,.56);for(let i of[-1,1])n.rail(i<0?-7.87:1.65,i<0?-1.65:7.87,6.15,-1.5,!0,.53),n.lantern(i*6,-1.5,9.13,.86,1.57,!0),n.cyl(i*7,.02,3.82,.71,1.31,"brass",.75,18,[dt*.5,0,0]),n.cyl(i*11,1,8,.51,8,"brass"),n.cog(i*11,1.5,8,1.27,.27*i),n.water(i*7,-.91,4.23,1.16,3.21,!0,!0);n.box(0,-.99,8.88,1.88,1.05,.9,"brass"),n.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),ou(n,0,0,20,6.75,"slate");for(let i of[-1,1]){ou(n,i*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let s of[-.79,1.52])n.rail(i<0?-14.61:9.86,i<0?-9.86:14.61,s,0,!0),n.column(i*8.96,s,3.45,.15,"brass");n.lantern(i*8.96,2.18,1.49,.92);for(let s=0;s<3;s++)for(let r of[-3.13,2.86])n.box(i*4.51,.02,r+s*.052,8.97,.03,.021,er),n.cyl(i*(.6+s*.18),.035,r+s*.052,.092,.04,ru)}n.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let i=-3;i<=3;i++){let s=i*3.78;n.column(s,-6.4,9,.52,"slate",-2),n.arch(s+1.89,2.53,-6.41,1.84),n.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),n.cyl(s,2.4,-5.67,.21,9,"brass"),n.lantern(s,1.36,-5.29,.9)}for(let i of[-4.87,4.87])n.wheel(i,1.56,-4.97,2.28,s=>Math.sign(i)*(s.pump>=2?.55:.074)),n.lamp(i,1.88,-3.1,i>0?16740659:2752511,12,5.54),n.box(i,.66,-2.7,2.22,1.29,1.21,"brass"),n.panel(i,1.15,-2,1.52,1.24,i>0?"cell":"scope",[-.28,0,0]),n.rail(i-2.91,i+2.91,3.37,0,!0),n.lantern(i,.01,3.14,.93,1.64,!0),n.barrel(i*1.29,3.21);for(let i of[-1.74,1.74])n.column(i,-4.19,6.15,.31,"brass",-1.36),n.cyl(i,1.51,-3.61,.153,6,"brass"),n.cog(i,3.31,-3.51,.78,i*.22);let t=n.mesh(new he(2.96,4.49,.44),new un({map:n.tex("lift")}),0,1.26,-4.48,!0),e=n.gem(0,1.94,-3.3,.37,16663723);n.lamp(0,2.4,-2.61,16333471,9,4.31),n.effects.push((i,s,r,a)=>{let o=s.pump>=3?5.04:1.26;t.position.y=i?pe.damp(t.position.y,o,5.8,a):o;let l=s.pump>=2?6291455:16729755;e.core.material.color.setHex(l).multiplyScalar(3),e.halo.material.color.setHex(l)});for(let i of[-1,1])for(let s=0;s<3;s++)n.cyl(i*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,dt/2])}function k_(n){n.water(0,-4.7,-16,100,80,!1,!0),Qs(n);for(let t=-7;t<=7;t++){let e=t*3.42,i=-25-n.r()*4,s=4+n.r()*6;Jr(n,e,-3,i,1.41,s,3360375,t%3?"greenroof":"redroof"),n.glow(e,s-3,i+1.6,16758856,2.22,.82)}for(let t of[-1,1]){n.rail(t<0?-9.65:3.17,t<0?-3.17:9.65,.11),n.rail(t<0?-9.65:.26,t<0?-.26:9.65,7.89),n.rail(t<0?-8:3.1,t<0?-3.1:8,-4.07,1.8),n.rail(t<0?-7.18:2,t<0?-2:7.18,-15.49,3.4),On(n,t*9.62,.5,7.95),On(n,t*7.86,-8,-4,1.8);for(let[e,i,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])n.lantern(t*e,s,i,.96,1.59,e<3.5);for(let[e,i,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])n.column(t*e,i,2.29,.5,"slate",s),n.gem(t*e,s+3.33,i,.65);n.box(t*7.4,1.76,.06,2.83,4.65,1.3,"brick"),n.panel(t*7.4,1.57,.73,2.1,3.14,"lift"),n.arch(t*7.4,2.33,.78,1.07,"brass"),$r(n,t*7.4,2.33,.871,1.07,3159909),n.lantern(t*7.36,.12,7.78,1,1.94),n.tree(t*8.92,8.46,4.54,"autumn",-1),n.column(t*8.49,-7.62,9,.51,"brass",-1.51),n.panel(t*8.49,5.27,-6.99,1.03,2.91,"banner"),n.column(t*7.45,-14,13,.61,"slate",-1.84),n.cog(t*7.42,4.13,-13.39,1.42,t*.26),n.water(t*6.27,-.19,-16,1.21,7.76,!0,!0),n.lamp(t*4.16,5.23,-15.53,3334143,11,6)}n.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),n.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]),n.floor(0,-6,3.48,3.48,"mosaic",2,2,1.822),n.hoop(0,3.43,-13.45,2.04,.037,er,dt/2),n.lamp(0,5.36,-14.68,3267071,21,7.8),dl(n,0,6.78,-16.04,2.38)}var tp={quay:Gd,lab:B_,pass:Hd,vault:O_,spire:k_,arena:$d,clock:jh,customs:jh};function au(n,t){let e=t?1600:1152,i=e*9/16;n.setSize(e,i,!1);let s=new Ns,r=new Gs(-1,1,1,-1,.1,10);r.position.z=1;let a=n.extensions.has("EXT_color_buffer_float")?bi:Un,o=new yn(e,i,{type:a,depthTexture:new ks(e,i),samples:t?4:0}),l={pic:{value:o.texture},depthMap:{value:o.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new Mt(e,i)},nearFar:{value:new Mt(.3,120)},phase:{value:0}},c={quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(l,{sunDepth:{value:null},worldFromEye:{value:new jt},lightFromWorld:{value:new jt},haze:{value:new k},viewAngle:{value:new Mt}});let h=new Xe({uniforms:l,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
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
      int N=${t?"20":"10"};
      for(int i=0;i<${t?"20":"10"};i++){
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
      ${t?`if(d<47.&&haze.x>0.){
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
    }`}),f=new Re(new Sn(2,2),h);return s.add(f),{render(d,u,p,x,g,m,v,_){l.focus.value=p,l.aperture.value=x*(m==="arena"?.67:m==="quay"?.7:.82),n.setRenderTarget(o),n.render(d,u),l.sunDepth.value=g.shadow.map.texture,l.lightFromWorld.value.copy(g.shadow.matrix),l.worldFromEye.value.copy(u.matrixWorld),l.viewAngle.value.set(1/u.projectionMatrix.elements[0],1/u.projectionMatrix.elements[5]),l.phase.value=v,l.haze.value.fromArray(_||c[m]),n.setRenderTarget(null),n.render(s,r)},present(){n.setRenderTarget(null),n.render(s,r)},dispose(){h.dispose(),f.geometry.dispose(),o.dispose()}}}var ep=pe.smoothstep;function cu(n,t,e=.54){return n+e*t*ep(n,0,.15)}function Qi(n,t){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,e.width,e.height).data,r=qh(e,!0);return r.wrapS=r.wrapT=xi,{map:r,data:s,slope:t}}function na(n){n.vertexShader=`attribute float cheekDepth;
`+n.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    if(cheekDepth!=0.){
      mat4 joint=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
      vec4 axis=bindMatrix*vec4(0.,.54,1.,0.);
      vec3 relief=(modelViewMatrix*(bindMatrixInverse*(joint*axis))).xyz*cheekDepth;
      vec3 mid=mvPosition.xyz-relief;
      mvPosition.xy=mix(mvPosition.xy,mid.xy*(mvPosition.z/mid.z),.87);
      gl_Position=projectionMatrix*mvPosition;
    }`)}function mi(n,t,e,i,s,r=null,{size:a=112,height:o=96,base:l=104}={}){let c=[],h=[],f=[],d=[],u=[],p=[],x=[],g=new Int32Array((a+1)*(a+1)).fill(-1),m=(M,I)=>M>=0&&M<a&&I>=0&&I<a&&e.data[((n*a+I)*e.map.image.width+t*a+M)*4+3]>120,v=new Float32Array(a*a);for(let M=1;M<a-1;M++)for(let I=1;I<a-1;I++){let R=M*a+I;m(I,M)&&(v[R]=Math.min(8,v[R-1]+1,v[R-a]+1,v[R-a-1]+1.41,v[R-a+1]+1.41))}for(let M=a-2;M>0;M--)for(let I=a-2;I>0;I--){let R=M*a+I;v[R]=Math.min(v[R],v[R+1]+1,v[R+a]+1,v[R+a+1]+1.41,v[R+a-1]+1.41)}function _(M,I){let R=M+I*(a+1);if(g[R]>=0)return g[R];let S=(M-a/2)/o,w=(l-I)/o,O=.023,C=I*a+M,T=Math.min(v[C],v[C-a],v[C-1],v[C-a-1]),A=.001+(.004+i(S,w))*Math.min(1,T/6),L=(i(S-O,w)-i(S+O,w))/(2*O),P=(i(S,w-O)-i(S,w+O))/(2*O),B=Math.hypot(L,P,1),[N,z]=s(S,w),G=c.length/3;g[R]=G;for(let Y of[1,-1])r?r(c,S,w,A,Y,M,I):c.push(S,cu(w,Y*A,e.slope),Y*A-w*.086),h.push(L/B,(P+.12)/B,Y/B),f.push((t*a+M)/e.map.image.width,1-(n*a+I)/e.map.image.height),u.push(...N),p.push(...z);if(a===112){let Y=(c[3*G+2]-c[3*G+5])*.5*ep(w,.49,.677);x.push(Y,-Y)}return G}function y(M,I){d.push(M,I+1,I,M,M+1,I+1)}for(let M=0;M<a;M++)for(let I=0;I<a;I++)if(m(I,M)){let R=_(I,M),S=_(I+1,M),w=_(I+1,M+1),O=_(I,M+1);d.push(R,O,w,R,w,S,R+1,S+1,w+1,R+1,w+1,O+1),m(I-1,M)||y(R,O),m(I,M+1)||y(O,w),m(I+1,M)||y(w,S),m(I,M-1)||y(S,R)}let b=new le;for(let[M,I,R]of[["position",c,3],["normal",h,3],["uv",f,2],["skinWeight",p,4]])b.setAttribute(M,new Kt(I,R));return a===112&&b.setAttribute("cheekDepth",new Kt(x,1)),b.setAttribute("skinIndex",new Ds(u,4)),b.setIndex(d),b.computeBoundingBox(),b.computeBoundingSphere(),b.boundingSphere.radius+=.23,b}var ip=["captain","qi","kid","merchant","owl"],lu=[-1,1,1,1,-1],np=112,to=Math.PI/4,hu=pe.clamp,nn=pe.smoothstep,ia=n=>Math.atan2(Math.sin(n),Math.cos(n)),z_=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function V_(n,t,e){let i=n===4,s=t===2||t===3,r=n===0||n===3,a=(l,c)=>{let h=(x,g,m,v,_)=>_*Math.sqrt(Math.max(0,1-((l-x)/m)**2-((c-g)/v)**2));if(i)return .01+Math.max(h(.031,.51,.26,.34,.109),h(t===1?.144:t===2?.207:0,.553,.2,.196,.106));let f=h(s?.015:0,n===0?.774:.805,n===0?.25:.213,.227,.148),d=h(0,.504,s?.176:.233,.294,.132),u=h(0,.314,s?.19:r||n===2?.285:.19,.233,r?.112:.09),p=h(Math.sign(l)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(f,d,u,p)*nn(c,0,.095)};function o(l,c){if(i){let g=t===2?.133:t===1?.074:0,m=Math.max(nn(-l+g,.132,.257),nn(l-g,.162,.245))*nn(c,.239,.475),v=(1-m)*(1-nn(c,.17,.41)),_=(1-m-v)*nn(c,.44,.55);return[[0,l<0?3:4,5,2],[1-m-v-_,m,v,_]]}let h=Math.abs(l),f=nn(c,.22,.54),d=nn(c,.572,.677),u=f*(1-d)*nn(h,s?.035:.112,s?.107:.205)*(1-nn(c,.557,.636)),p=n===0||n===2?nn(h,.126,.253)*nn(c,.428,.676)*(1-nn(c,.76,.87)):0,x=(1-f)*nn(h,.113,.22)*nn(c,.036,.178)*(r||n===2?1:.28);return p>.001?[[0,1,2,6],[1-f,f*(1-d)*(1-p),f*d*(1-p),f*p]]:[[0,1,2,u>x?l<0?3:4:5],[1-f-x,f*(1-d)-u,f*d,u+x]]}return mi(n,t,e,a,o)}function G_(n,t,e){let i=N=>{let z=t.get(e,N);return n.track.includes(z)||n.track.push(z),z},s={value:new ee},r={value:new k},a={value:new Mt(t.map.image.width,t.map.image.height)},o={value:0},l=new un({map:t.map,side:Ln});l.onBeforeCompile=N=>{na(N),Object.assign(N.uniforms,{gleam:o,atlasPixels:a,poseInfo:s,lid:r}),N.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
`+N.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let c=new vi(i(0),l);c.castShadow=c.receiveShadow=!0,c.name=ip[e]+"-volume",c.renderOrder=2;let h=new ln,f=new ln,d=new ln,u=new ln,p=new ln,x=new ln,g=new ln;h.add(f,x),f.add(d,u,p),d.add(g),f.position.y=.36,d.position.y=.255,u.position.set(-.13,.212,0),p.position.set(.13,.212,0),x.position.y=.42,g.position.y=.12;let m=new Wi([h,f,d,u,p,x,g]);c.add(h),c.bind(m),n.track.push(m),n.scene.add(c);let v=n.contact(0,0,0,1,1,.83),_=e===4?[]:[-1,1].map(()=>n.contact(0,0,0,1,1,.98)),y=lu[e]*to,b=lu[e],M=!1,I=0,R=0,S=0,w=!1,O=0,C=0,T=0,A=0;function L(N,z){let G=ia(N-y);y+=hu(G,-z*7.45,z*7.45);let Y=ia(y-b*to);O=Math.max(0,O-z),Math.abs(Y)>.49&&O===0&&(b+=Math.sign(Y),b>4&&(b-=8),b<-4&&(b+=8),A=1,O=.081),A=Math.max(0,A-z*6.2)}let P=N=>{c.visible=v.visible=N;for(let z of _)z.visible=N};function B(N,z,G,Y,J,ht){P(!0);let Tt=Be(N.x),Ct=ke(N.y),Z=wn(n.key,Tt,Ct),j=Be(z.x)-Tt,H=ke(z.y)-Ct,tt=Math.hypot(j,H),it=N.height/90,pt=e===4,ot=z.speaker===N.id,gt=z.partner===N.id||tt<(M?4.7:3.67)&&xn(n.key,Tt,Ct,Be(z.x),ke(z.y)),rt=Y*(1+e*.072)+e*1.73;o.value=rt*1.46;let st=(rt+e*2.5)%13.4,nt=ht&&!M&&!gt&&st>6&&st<10;S=Math.max(0,S-J),gt?(I=0,!M&&S<=0&&(R=.98,S=6.4),M=!0):(I+=J)>.84&&(M=!1),ot&&!w&&(R=.84),w=ot,R=Math.max(0,R-J);let Pt=nt?[0,-2,0,0,-1][e]*to:lu[e]*to;M&&(Pt=gt&&tt>.12?ia(Math.atan2(j,H)-G):y),ht?L(Pt,J):(y=Pt,b=Math.round(Pt/to),A=0);let lt=ia(y-b*to),mt=Math.abs(b),St=ht&&nt?nn(st,6.64,7.16)*(1-nn(st,8.1,8.56)):0,Lt=ht?Math.max(Math.sin(Math.PI*R),St):0,F=ht?Math.sin(rt*2.52):0,E=ht?Math.sin(rt*2.17+Math.sin(rt*.87)):0;T+=(Number(ot)-T)*(1-Math.exp(-10*J)),C=pt&&mt===0&&ht&&rt%4.6<.146?5:mt,!pt&&mt===0&&Lt>.15&&!A&&((e===0||e===2)&&(C=Lt>.59?6:5),e===1&&(C=Lt>.58?7:5),e===3&&(C=Lt>.8?7:Lt>.47?6:5)),St>.48&&mt===0&&(e===0||e===2)?C=7:St&&e!==3&&(C=mt),c.geometry=i(C);let W=pt?b<0&&mt!==4?-1:1:b>0&&mt!==4?-1:1;c.scale.set(W*it,it,it);let K=pt?.43+.056*F+.034*Math.sin(rt*10.6):0;c.position.set(Tt,Z+.004+K,Ct),c.rotation.y=G+hu(lt,-.47,.47)*.36;let at=z_[e]?.[C],$=ht&&at?Math.max(0,Math.min(1,(.092-Math.abs((rt+2.93)%4.11-2.01))/.028)):0;s.value.set(C*np,e*np,$,T),at&&r.value.set(...at);let Dt=ht?.032*Math.sin(rt*3.12)+.143*Lt+T*.078*Math.sin(rt*7.84):0;if(f.position.y=.36+.008*F-.009*A+.006*T,f.rotation.set(.033*Lt,W*lt*.074,.014*E),d.rotation.set(Dt,W*hu(ia(Pt-y)*.24+lt*.24,-.23,.23),.024*E-.043*Lt),g.rotation.set(.039*E,.053*F,.061*E),x.rotation.set(.053*E,E*.075,.037*F),pt){let ft=ht?Math.sin(rt*10.6):.15;u.rotation.set(0,ft*.48,-ft*.38),p.rotation.set(0,-ft*.47,ft*.38),d.rotation.z+=E*.108}else{let ft=C===7&&e===2?.17*Math.sin(rt*12):0,bt=e===0?.16:e===1?.26:e===2?.31:.154;u.rotation.set(.061*F-bt*Lt,0,-.052*E-.131*Lt+ft),p.rotation.set(-.051*F+bt*Lt,0,.046*E+.11*Lt)}v.position.set(Tt,Z+.018,Ct+.026),v.scale.set(it*(pt?.96:1.29),it*(pt?.45:.59),1),v.material.opacity=pt?.47:.92;for(let ft=0;ft<_.length;ft++){let bt=(ft?1:-1)*(mt===2?.033:e===3?.117:.09)*it;_[ft].position.set(Tt+bt,Z+.026,Ct+.032),_[ft].scale.set(.36*it,.205*it,1)}}return{display:P,update:B,stats:()=>({pose:C,position:c.position.toArray(),facing:b,attention:T,blink:s.value.z,faces:c.geometry.index.count/3,depth:c.geometry.boundingBox.max.z-c.geometry.boundingBox.min.z,visible:c.visible})}}function sp(n){let t=Qi(n.residents),e=new Map;t.get=(r,a)=>{let o=r*8+a;return e.has(o)||e.set(o,V_(r,a,t)),e.get(o)};let i=[];for(let r of[1,0,2,3,4,5,6,7])for(let a of[0,2,3,1,4])a===4&&r>5||a===1&&r===6||i.push([a,r]);let s=()=>{if(!i.length)return;let r=i.shift();e.has(r[0]*8+r[1])||t.get(...r),window.requestIdleCallback?requestIdleCallback(s,{timeout:340}):setTimeout(s,60)};return setTimeout(s,80),r=>{let a=new Map;return{hide(){for(let o of a.values())o.display(!1)},draw(o,l,c,h,f,d){let u=ip.indexOf(o.actor);return u===-1?!1:(a.has(o.id)||a.set(o.id,G_(r,t,u)),a.get(o.id).update(o,l,c,h,f,d),!0)},stats:()=>Object.fromEntries([...a].map(([o,l])=>[o,l.stats()]))}}}var H_=n=>Math.max(0,Math.min(1,n));function ct(n,t,e){let i=H_((n-t)/(e-t));return i*i*(3-2*i)}function rp(n,t=1,e=!1){let i=n==="assist",s=n==="surge",r=i||n==="strike"||s,a=n==="duet",o=n==="spread",l=["guard","heal","rescue"].includes(n),c=a||n==="sync",h=i?.347:a?.666:o?.584:s?.695:c?.59:r?.48:l?.355:.515,f=Array.from({length:t},(u,p)=>h+p*(a?.213:c?.205:.165)),d=f.at(-1)+(i?.282:s||c?.485:l?.36:.41);return{kind:n,counter:r,heavy:s,support:l,sync:c,duet:a,spread:o,protectedHit:e,contact:h,hits:f,end:d}}function op(n,t,e=!0){let{kind:i,counter:s,heavy:r,support:a,sync:o,duet:l,spread:c,protectedHit:h,hits:f,contact:d,end:u}=n||{},p=n?Math.min(t,u):0,x=f?.at(-1)||0;if(e&&!a&&n){let C=r||o?.057:.041,T=p-f.findLast(A=>A<=p);T<.155&&(p-=Math.min(T,C)*.88*(1-ct(T,C,.155)))}let g=f?.map(C=>p-C)||[],m=Math.max(0,...g.map(C=>C<0?0:1-ct(C,0,.175))),v=Math.max(0,...g.map(C=>ct(C,-.005,.055)*(1-ct(C,.078,.329)))),_=d-(a?.11:r?.315:.248),y=n?ct(p,0,_-.025)*(1-ct(p,_-.028,_+.09)):0,b=n?ct(p,_-.062,_+.028)*(1-ct(p,x+.025,u-.038)):0,M=n?ct(p,_-.052,_+.122)*(1-ct(p,x+.046,u)):0,I=n?ct(p,0,_+.013)*(1-ct(p,x-.08,u-.085)):0,R=i==="guard"?ct(p,0,.205):h?1-ct(p,x+.11,u):o?ct(p,x-.03,u-.02):0,S=g.map(C=>C+(r?.315:.248)),w=Math.max(0,...S.map(C=>ct(C,-.055,.032)*(1-ct(C,.04,.14)))),O=Math.max(0,...S.map(C=>ct(C,.016,.094)*(1-ct(C,.112,.214))));return{kind:i||"idle",counter:s,heavy:r,support:a,sync:o,duet:l,spread:c,protectedHit:h,hits:f,contact:d,end:u,age:g,u:p,last:x,rise:_,ready:y,act:b,drive:M,charge:I,cover:R,peak:m,kick:v,impulse:w,follow:O,motion:e}}function ap(n,t,e){let i={x:0,y:1.165,distance:e.distance,yaw:e.yaw,angle:e.angle,focus:.42,roll:0};if(!n.motion)return i;let s=1-ct(n.intro??1,.04,.94);if(i.yaw+=.029*Math.sin(t*.465)-s*.085,i.distance+=.132*Math.cos(t*.639)+1.68*s,i.angle+=.43*Math.sin(t*.52)+s*2.8,n.kind==="idle")return i;let r=n.tech==="gate",a=n.support&&!r,o=n.counter?-1:1,l=n.heavy||n.sync,c=n.units?.length??1,h=R=>Math.max(0,n.units?.findIndex(S=>S.id===R)??0),f=n.targets.length>1,d=n.foes.find(R=>R.id===(n.counter?n.source:n.targets[0])),u=d?.slot>0,p=n.counter?u?-.42:-.82:n.duet?.73:.58+.28*h(n.actor),x=n.counter||a?n.targets?.length>1?.82:.57+.37*h(n.targets?.[0]):f?-.62:u?-.38:-.91,g=1-ct(n.u,n.last+.083,n.end),m=ct(n.u,0,n.rise+.028)*g,v=ct(n.u,n.rise-(n.support?.098:.033),n.contact-.012),_=ct(n.u,n.contact-.109,n.contact+.012)*(1-ct(n.u,n.last+.03,n.end-.055)),y=n.duet?Math.sin(Math.PI*ct(n.u,.082,n.last+.178))*g:0,b=a?0:n.age.reduce((R,S)=>S<0?R:R+Math.sin(S*83)*Math.exp(-S*18),0)*g,M={bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[n.tech]??.68,I=p+(x-p)*v;return i.x+=.115*y+m*(I>0?I*.65:I*.93)+b*o*(l?.146:.083),i.y+=m*(n.pic==="jelly"?.056:.066)+b*.067,i.distance-=m*(f?.62:1.04)+_*(n.duet?.69:.39)+.14*+(c===1)*m,i.distance+=.77*y+m*(n.pic==="bug"?.71:n.pic==="ray"?.33:0),i.angle+=y*2.54+Number(n.spread)*m*2.35,n.pic==="jelly"&&n.counter&&(i.y+=m*.05,i.distance+=m*.91),i.yaw+=.051*y+o*m*(.087-.132*v)+b*.003,i.angle+=m*(M*(1-.61*v)+.56*v),i.focus+=m*(n.counter||a?(1-h(n.targets?.[0]))*.59:f?-.18:d?.slot===2?-1.52:u?.83:-.17),i.roll=o*(.012*b+(a?0:.012*m*(1-1.61*v))),i}var W_={k:2234147,d:4531762,n:1647426,b:2380434,c:4887518,t:8895981,a:6762531,r:11424807,g:15047243,w:16774632,h:16777214,p:16768185,s:15973526,v:13732462,m:9191738,l:11886673},uu=[{x:72,y:44,parts:[[82,48,["...dkkkkd","dkkkkkwwd",".wnnhbww.",".wnnbbww.",".wnnbcww.",".wwbccw..","..wtct..."],["...vsssss","vssssssss",".sspppps.",".pppppps.",".dpppdkd.",".pkkkdv..","..spps..."]],[74,52,["kkd","nnw","nbw",".ct",".tw"],["dvs","ssp","spd",".kk",".sp"]],[79,59,["ppppppp","psvsvlp","plmmvsp","ppssppp",".pppp.."]]]},{x:76,y:226,parts:[[87,233,[".dkkkkkd",".kkkdww.",".wdahww.",".wdarww.",".wargww.","..sgs..."],[".vsssssv",".ssssss.",".spppps.",".dppdkd.",".pkkds..","..sss..."]],[79,234,["kkd","daw","arw",".gs"],["dvs","spp","sdk",".ks"]],[84,242,["....vl","sllml.","..ss.."]]]},{x:73,y:398,parts:[[87,404,["..dkkkkd.","dkkknnwkd",".wnnhbw..",".wnnbbw..",".wbcccw..","..tct....","..st....."],["..vsssss.","vsssssssv",".spppps..",".dppdkd..",".pkkds...","..sss....","..pp....."]],[79,406,["kkd","nnw","nbw",".ct",".tw"],["vss","ssp","dkd",".ks",".sp"]],[83,413,["....sv.","svlmv..",".sspp.."]]]}];function cp(){let t=24*uu.length,e=new Uint8Array(64*t*4);for(let[s,r]of uu.entries())for(let[a,o,l,c=l]of r.parts)for(let[h,f]of[l,c].entries())for(let[d,u]of f.entries())for(let p=0;p<u.length;p++){if(u[p]===".")continue;let x=W_[u[p]],g=h*32+a-r.x+p,m=s*24+o-r.y+d;e.set([x>>16,x>>8&255,x&255,255],4*(m*64+g))}let i=new Bs(e,64,t);return i.colorSpace=Ke,i.minFilter=i.magFilter=gn,i.needsUpdate=!0,i}function lp(n,t,e){let i=uu[t];i?n.set(i.x,i.y,e,t*24):n.set(0,0,0,0)}var vl=(...n)=>new k(...n),sn=Math.sin,hp=Math.cos,eo={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357},X_=["jelly","bug","dragon","ray"],q_={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},Y_=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],Z_={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},xs=(n,t,e,i,s)=>s*Math.exp(-1.5*((n/e)**2+(t/i)**2));function du(n,t,e,i,s){let r={value:new ee},a={value:new Mt},o={value:0},l={value:t.faces?0:s===7?.78:.39},c={value:new Ft},h={value:0},f={value:0},d={value:0},u=new un({map:t.map});u.onBeforeCompile=R=>{Object.assign(R.uniforms,{glow:c,flash:h,fade:f,tint:d,portrait:a,enamel:l,phase:o,expression:r,expressionKeys:{value:t.faces||t.map}}),R.fragmentShader=`uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow; uniform vec4 expression; uniform vec2 portrait; uniform float enamel,phase;
`+R.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let p=new vi(i,u);p.name="duel-"+e,p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let x=Array.from({length:s},()=>new ln),g=vl();p.add(...x);let m=new Wi(x);p.bind(m),n.track.push(m),n.scene.add(p);let v=n.contact(0,.035,0,1,1,.97),_=vl(),y=vl(),b=(R,S,w,O=0,C=0,T=0,A=0,L=0,P=0)=>{let B=x[R];B.rotation.set(C,T,O,"YXZ"),B.position.set(S+A,w+L,P).sub(g.set(S,w,0).applyQuaternion(B.quaternion))};function M(R,S,w,O,C,T,A,L,P,B,N,z=0){p.geometry=R,p.scale.setScalar(T),p.position.set(w,O,C),p.rotation.set(0,A,L,"YXZ"),p.updateMatrixWorld(!0),p.getVertexPosition(R.userData.anchor,_).applyMatrix4(p.matrixWorld),y.set(w,O+.51*T,C+.14*T),v.position.set(w,.058,C),v.scale.set(T*1.51,T*.76,1),v.material.opacity=.91*(1-z),c.value.setHex(P),h.value=N,d.value=B,f.value=z,p.castShadow=z<.35,p.userData.pose=S}function I(){let R=p.geometry;return{id:e,form:p.userData.form,pose:p.userData.pose,triangles:R.index.count/3,depth:R.boundingBox.max.z-R.boundingBox.min.z,bones:x.length,angles:x.map(S=>S.rotation.z),socket:_.toArray(),position:p.position.toArray(),flash:h.value}}return{body:p,shadow:v,face:r,portrait:a,clock:o,bend:b,place:M,socket:_,center:y,stats:I}}function fu(n,[t,e]){let i=0,s=1/0,r=n.attributes.position;for(let a=0;a<r.count;a+=2){let o=(r.getX(a)-t)**2+(r.getY(a)-e)**2;o<s&&(s=o,i=a)}return i}var J_={jelly:[153,8],bug:[164,87],dragon:[177,25],ray:[164,126],crab:[131,92],fish:[150,94],cicada:[141,115],shell:[116,96]};function pu(n,t,e,i,s){let r=J_[i];return t.userData.crown=fu(t,r?[(r[0]-120)/s,(232-r[1])/s]:[0,1.09]),t.userData.anchor=fu(t,e),n.track.push(t),t}var up=[[[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],[[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],[[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]];function $_(n,t,e){let i=Y_[e].map((o,l)=>{let c=l===5?.17:l===2?-.054:0,h=(p,x)=>.016+Math.max(xs(p-c,x-.795,.208,.23,.145),xs(p-c*.45,x-.463,.175,.258,.117),xs(Math.abs(p)-.19,x-.166,.085,.22,.066),xs(p-o[0],x-o[1],.118,.09,.068))*ct(x,0,.1),[f,d]=up[e][l];return pu(n,mi(e,l,t,h,(p,x)=>{if(x<.233&&Math.abs(p)>.073){let S=(1-ct(x,.096,.233))*ct(Math.abs(p),.073,.121);return[[0,p<0?7:8,0,0],[1-S,S,0,0]]}let g=1-ct(Math.hypot((88+p*136-f)/17,(158-x*136-d)/(l===4?9:14)),.94,1.44),m=ct(x,.06,.43),v=Math.max(g,ct(x,.58,.71)),_=e?0:ct(p,.12,.285)*ct(x,.438,.571)*(1-ct(x,.647,.782)),y=ct(-p,.036,.165)*ct(x,.31,.49)*(1-ct(x,l===3?.714:.575,l===3?.82:.72)),b=ct(Math.abs(p),.103,.258)*ct(x,.06,.185)*(1-ct(x,.322,.45)),M=Math.max(y,_,b),I=M*(1-g);return[[0,1,2,M===y?3:M===_?4:p<0?5:6],[(1-m)*(1-I),m*(1-v)*(1-I),m*v*(1-I),I]]},null,{size:176,height:136,base:158}),o)}),s=["lu","qi","captain"][e],r=du(n,t,s,i[0],9),a=[-1,1].map(o=>n.contact(0,.044,0,.74,.43,.91));return r.show=o=>{r.body.visible=r.shadow.visible=o;for(let l of a)l.visible=o},r.draw=(o,l,c,h,f)=>{let d=sn(3.14*l+e*1.89),u=sn(4.8*l+e*2),p=h.hp<=0,x=o.counter&&o.targets.includes(s),g=o.sync&&s===(o.partner||"qi"),m=o.actor===s||g,v=!p&&m&&!o.counter&&o.kind!=="idle",_=h.guard||v&&o.kind==="guard"&&o.tech!=="gate",y=x?o.kick*(_?.29:1):0,b=x&&!_&&o.u>=o.contact&&o.u<o.contact+.232,M=o.rise+(g?o.duet?.174:.205:0),I=v?g?ct(o.u,.09,M-.066)*(1-ct(o.u,M-.06,M+.034)):o.ready:0,R=v?g?ct(o.u,M-.095,M+.026)*(1-ct(o.u,o.last+.025,o.end-.038)):o.act:0,S=v?g?ct(o.u,M-.101,M+.095)*(1-ct(o.u,o.last+.046,o.end)):o.drive:0,w=v&&!o.support?o.sync?ct(o.u,M-.062,M+.041)*(1-ct(o.u,M+.041,M+.139)):o.impulse:0,O=v&&!o.support?o.follow:0,C=x?y:0,T=x?ct(o.u,.045,o.contact-.072)*(1-ct(o.u,o.contact-.042,o.contact+.036)):0,A=x&&!_&&o.u>=o.contact+.232&&o.u<o.contact+.349,L=0;if(b)L=5;else if(_||p)L=4;else if(A)L=1;else if(v&&o.u>.036&&o.u<o.end-.054){let st=o.u<M-.036,nt=o.u>o.last+.19;if(e!==2&&(!o.support||o.tech==="gate")){let Pt=o.tech==="bridge"||o.tech==="edge"||o.sync||o.spread;L=nt?6:st?o.u<M*.52?6:7:Pt?8:e===1?7:6}else e===2?L=nt?1:st?o.u<.14?1:3:o.support?3:o.tech==="pump"||o.duet||o.spread?2:4:L=nt||st?1:3}r.clock.value=l;let[P,B]=up[e][L];r.portrait.value.set(176*L+P,176*e+B);let N=(l+e*1.37)%(e?3.71:4.07);lp(r.face.value,L===0?e:-1,ct(N,1.38,1.414)*(1-ct(N,1.472,1.498)));let z=(o.spread||o.duet)&&v?sn(Math.PI*S)*.12:0,G=z+.011*d-.052*I+.058*R-.087*C+.052*w-.031*O+.028*T,Y=.009*d-.026*I-.012*R+.011*C-.021*T+.01*w,J=(e?.84:1)*(w-.59*O),ht=v&&!o.support?(e?.29:.67)+(o.duet?.18:0):0,Tt=sn(Math.PI*S),Ct=o.u>o.last,Z=.039*C;r.bend(1,0,.27,G,.015*u,.05*R,0,Y),r.bend(2,0,.57,G*.56+.016*u+.031*T,.034*I,-.061*I,-G*.35,Y*1.21),r.bend(3,-.06,.55,L===8?0:G+.061*d+.196*I-.061*R-.097*J+.092*T,.044*J,.122*R,-.021*R-.043*J,Y+.006*u),r.bend(4,.079,.619,.12*u+.21*I-.167*R+.154*O-.203*C+.117*Tt,.055*d,.25*u,-G*.37,Y,.023*u),r.bend(5,-.1,.423,.077*u-.108*R,.09*u,0,0,Y*.5),r.bend(6,.104,.417,.113*sn(4.8*l-1.24)+.17*R,-.082*u,0,0,Y*.5);let j=o.units.length,H=(j===1?3:j===2?2.23+2.67*f:1.38+2.39*f)-ht*S+.04*I+.35*y,tt=z*2+(j===1?1.03:1.04-f*(j===2?1.58:1.07))+.21*S,it=(e===2?2.15:2.08)*(p&&!b?.78:1),pt=ht/it*(S-ct(S,0,.71)),ot=ht/it*(S-ct(S,.29,1)),U=ht*.066*sn(Math.PI*ct(S,0,.71)),gt=ht*.061*sn(Math.PI*ct(S,.29,1));r.bend(7,-.219,.13,(Ct?-.096:.126)*U*16,0,0,pt,U+Z),r.bend(8,.219,.13,(Ct?.112:-.11)*gt*16,0,0,ot,gt);let rt=Math.atan2(c.position.x-H,c.position.z-tt);r.place(i[L],p&&!b?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][L],H,.015,tt,it,rt+.04*I-.045*R,p?-.23:0,[7012335,16758080,7798669][e],p?-.46:R+I*.51,x&&!_&&o.motion?.219*o.peak:0),r.body.userData.form=L;for(let[st,nt]of a.entries())nt.position.set(H+(st?1:-1)*.435+it*(st?ot:pt),.069,tt+.023),nt.material.opacity=.91-8*(st?gt:U+Z)},r}function fp(n,t,e){let[i,s,r,a]=q_[e],o=X_.indexOf(e),l=(u,p)=>.014+Math.max(xs(u,p-.52,.344,.345,.149),xs(u-r*.74,p-a,.201,.15,.104),xs(u+.25,p-.36,.237,.25,.085));function c(u,p){let x=(_,y,b=0,M=0)=>[[0,_,b,0],[(1-M)*(1-y),(1-M)*y,M,0]];if(e==="jelly"){let _=pe.clamp((u+.442)*5.4,0,4.99),y=Math.floor(_),b=ct(_-y,.23,.85),M=1-ct(p,.238,.674);return[[1,2+y,3+y,0],[1-M,M*(1-b),M*b,0]]}if(e==="bug"){let _=ct(u,.027,.229)*ct(p,.215,.448),y=ct(-u,.027,.31)*ct(p,.34,.6),b=1-ct(p,.093,.416),M=ct(u,.29,.473)*ct(p,.457,.65),I=ct(p,.54,.82),R=ct(u,-.205,-.097),S=ct(u,.096,.215),w=(1-_-y)*b;return M>0?x(1,_,2,_*M):y>0?[[0,3,4,5],[(1-y)*(1-b),y*(1-I),y*I,w]]:[[0,1,u<0?5:7,6],[1-_-w,_,w*(u<0?1-R:S),w*(u<0?R:1-S)]]}if(e==="dragon"){let _=ct(p,.49,.762)*ct(u,-.25,.026),y=ct(p,.61,.85)*ct(-u,.03,.31),b=ct(u,-.085,.263)*(1-ct(p,.37,.49));if(b>0)return x(4,b,5,b*(1-ct(p,.08,.236)));let M=_*ct(u,.134,.33),I=y*(1-_);return[[0,1,2,3],[1-_-I,_-M,M,I]]}let g=ct(p,.437,.69)*ct(-u,-.084,.319),m=g*ct(p,.723,.93),v=ct(Math.abs(u),.112,.621)*(1-g);return[[0,1,2,u<0?3:4],[1-g-v,g-m,m,v]]}let h=pu(n,mi(0,o,t,l,c,null,{size:240,height:i,base:232}),[r,a],e,i),f=du(n,t,e,h,8),d=Z_[e].map(u=>fu(h,u));return f.pads=d.map(()=>vl()),f.draw=(u,p,x,g,m)=>{f.clock.value=p;let v=u.counter?u.ready:0,_=u.counter?u.act:0,y=u.counter?u.drive:0,b=!u.counter&&!u.support?u.kick:0,M=u.life<=0?ct(u.u,u.last+.046,u.end-.016):0,I=u.stun?.8:0,R=1+.96*v+.75*_-I*.65,S=sn(p*2.7)*R,w=sn(p*4.1+.82)*R,O=u.counter?ct(u.u,u.contact-.135,u.contact+.012)*(1-ct(u.u,u.contact+.084,u.end)):0,C=u.counter?u.impulse:0,T=u.counter?u.follow:0,A=.124*v-.119*_+.15*b-.101*I+.07*T-.048*C;if(e==="jelly"){f.bend(1,.1,.57,.038*S+A*.4,.073*w,.08*S,.016*w,.025*S+.046*v-.077*O+.064*C);for(let G=0;G<6;G++){let Y=sn(3.82*p+G*1.23)*R,J=(G-2.5)*.146;f.bend(G+2,J,.58,.169*Y+-.53*J*v+J*(.72*_+.36*O)-.21*b-.131*T,.23*hp(3.82*p+G),.147*Y,.018*w,.035*hp(p*3.8+G),.045*Y)}}else if(e==="bug"){let G=sn(p*13.7)*R;f.bend(1,.07,.49,A+.044*w,.12*S,.071*w),f.bend(2,.21,.52,A+.1*w+.32*v-.44*O,.125*w,0,0,.114*A-.071*O),f.bend(3,-.035,.535,.082*G+.48*v-.17*_,.48*G,.22*w),f.bend(4,.013,.488,.057*G+.13*w+.12*v,.32*G,.25*S);for(let Y=5;Y<=7;Y++)f.bend(Y,(Y-6)*.24,.375,.1*sn(p*6+Y*4)+.21*_-.32*v+.24*O,.14*S,.097*w)}else if(e==="dragon")f.bend(1,-.066,.498,.06*S+A+.14*v-.18*O,.067*w,.115*S),f.bend(2,.136,.715,.074*S+A*1.25,.12*w,.094*S,-.21*A,.2*A+.027*S),f.bend(3,-.08,.724,.111*w-.14*_,.15*w,.22*S,0,.036*S),f.bend(4,.065,.302,.16*w-.46*_+.36*v,.1*w,.23*S),f.bend(5,.303,.184,.21*sn(p*4.1+.1)-.3*_,.21*w,-.35*S,0,.027*w);else{f.bend(1,-.21,.58,.106*S-.157*v,.135*S,.15*w),f.bend(2,-.356,.735,.137*sn(p*3.66)+.325*v-.29*_-.19*O,.19*w,.19*S,.021*S,.031*w);for(let G=0;G<2;G++){let Y=G?1:-1;f.bend(3+G,.07*Y,.37,Y*(.119*S+.33*v-.194*_-.22*O),.16*w,.197*w*Y)}}if(m){let{x:G,y:Y,z:J,h:ht,flip:Tt}=m;f.place(h,"idle",G,Y+.256+ht*(.034*S+.014*w),J,ht,x,.021*S,g,0,0),Tt&&(f.body.scale.x=-ht),f.shadow.position.y=Y+.046;return}let L=[.15*C-.069*T+.21*v,.279*v+.195*C-.12*O,.11*v-.033*y,.41*v-.24*O+.136*T][o],P=[.236,.268,.178,.476][o]+.041*S+.017*w+.028*v+.021*y-.063*I+L,B=[.25,.74,.48,.83][o]*(u.heavy?.93:1.29)*y+.098*C,N=[.025*w,.093*v-.068*_,-.033*v+.027*_,-.24*v+.15*_-.046*T][o],z=M?"fade":b>.05?"hurt":I?"stun":v>.06?"cast":_>.03?"attack":"idle";f.place(h,z,-4.66+.75*B-.234*v-.268*b,P,.55+.28*y,s*.86,x+.08+.056*w-.104*_,.021*S+A*.62+N,g,1.3*v+.52*_,u.motion&&!u.counter&&!u.support?u.peak*.271:0,M),u.counter&&d.forEach((G,Y)=>{let J=f.pads[Y];f.body.getVertexPosition(G,J).applyMatrix4(f.body.matrixWorld),J.z+=.153})},f}var j_=["crab","fish","cicada","shell"];function K_(n,t,e){let i=j_.indexOf(e),s=[143,141,143,134][i],r=[1.47,1.44,1.48,1.55][i],a=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][i],o=(h,f)=>{let d=0,u=0;return i===0?h>.22&&f>.32?(d=1,u=ct(h,.237,.382)):(d=h<0?2:3,u=1-ct(f,.1,.37)):i===1?(d=h<-.12?1:f>.48?2:3,u=d===1?ct(-h,.145,.361):ct(Math.abs(f-.48),.24,.421)):i===2?(d=f>.41?1:2+(h>0?1:0),u=d===1?ct(f,.412,.73)*(1-ct(h,.018,.288)):1-ct(f,.13,.36)):(d=1+Math.min(4,Math.max(0,Math.floor((f+.13*h)*6))),u=Math.max(ct(h,.18,.426),1-ct(f,.069,.36))),[[0,d,0,0],[1-u,u,0,0]]},l=pu(n,mi(0,4+i,t,(h,f)=>.018+xs(h,f-.52,.43,.4,.17),o,null,{size:240,height:s,base:232}),a,e,s),c=du(n,t,e,l,7);return c.pads=[c.socket],c.draw=(h,f,d,u,p)=>{c.clock.value=f;let x=i!==0,g=sn(f*(3.1+i*.28)+p*1.85),m=h.counter?h.ready:0,v=h.counter?h.drive:0,_=h.counter?h.impulse:0,y=!h.counter&&!h.support?h.kick:0,b=h.life?0:ct(h.u,h.last+.013,h.end-.015),M=h.stun?.76:1,I=g*M;for(let C=1;C<=5;C++){let T=sn(f*5.67+C*1.25),A=.093*T,L=0;i===0&&(A=C===1?.125*g+.76*m-.47*v:(C===2?1:-1)*(.099*T+.24*v)),i===1&&(A=C===1?.18*T-.43*v:.063*I,L=.29*g),i===2&&(A=C===1?.139*T+.267*m-.148*_:.116*g,L=C===1?.69*sn(f*22):0),i===3&&(A=.14*T+.2*m-.35*v+.082*C*_,L=.22*I),c.bend(C,i===1?-.187:.101,i===0?.39:.47,A*M,.05*g,L)}let R=p===1?-1.88:-1.02,S=p===1?i===0?1.01:1.59:-2.35,w=x?(p===2?1.24:.32)+.087*I:.052+.027*I,O=b?"fade":y>.02?"hurt":h.stun?"stun":m>.04?"cast":v>.04?"attack":"idle";c.place(l,O,R+.596*v-.202*m-.256*y,w+.167*m+.105*_-(x?.17:0)*Number(h.stun),S+.115*v,r*.92,d+.13*m-.17*v,.048*I+.16*m-.189*v+.171*y-(1-M)*.69,u,m+.83*v,h.motion&&!h.counter&&!h.support?h.peak*.25:0,b)},c}function dp(n,t){n.fieldSheet||(n.fieldSheet=Qi(n.images.guardians,.57),n.track.push(n.fieldSheet.map));let e=fp(n,n.fieldSheet,t),i={counter:!1,support:!0,life:1,stun:!1};return e.show=(s,r,a)=>{e.body.visible=e.shadow.visible=!0,e.draw(i,s,r,eo[t],a)},e}function pp(n){let t=Math.tan(n.battlefield.angle*Math.PI/180),e=Qi(n.images.duellists,t),i=Qi(n.images.guardians,t);e.faces=cp(),n.track.push(e.map,i.map,e.faces);let s={},r={};function a(o,l,c,h,f){let d={};for(let u of Object.values(s))u.show(!1);o.units.forEach((u,p)=>{let x=["lu","qi","captain"].indexOf(u.id),g=s[u.id]??=$_(n,e,x);d[u.id]=g,g.show(!0),g.draw(o,l,f,u,p)});for(let u of Object.values(r))u.body.visible=u.shadow.visible=!1;for(let u of o.foes){let{id:p,pic:x,life:g,stun:m,slot:v}=u,_=r[p]??=v?K_(n,i,x):fp(n,i,x),y=o.counter&&p===o.source,b=!o.counter&&o.targets.includes(p);if(_.body.visible=_.shadow.visible=g>0||!!o.fallen?.includes(p),!_.body.visible)continue;let M={...o,life:g,stun:m,counter:y,support:!b||o.support};_.draw(M,l,c,h[x],v),d[p]=_}return d}return{update:a,stats:()=>[...Object.values(s),...Object.values(r)].filter(o=>o.body.visible).map(o=>o.stats())}}var be=2225919,no=16730408,Pe=16757039,ge=16775372,En=5111696,mu=16728522,mp=6455295,Ne=Math.PI*2,{sin:Ie,cos:zn}=Math,gp={latch:8575231,limit:8126350,compensate:60587,handshake:12297215,assertion:16742828,centroid:16761447,route:6665471,zero:5504985,fsm:12948735,proof:16749519,spectrum:be,clamp:En,fanout:Pe,interleave:7001343,chop:7667665,buck:16763225,bridge:be,sar:Pe,sync:11860735,pump:En,switch:10944324,supply:En,phase:6925567,edge:Pe,gate:no};function xp({line:n,path:t,star:e,glow:i,ring:s}){return function(a,o,l,c,h,f,d){let u=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(l<-u||l>.32)return;let p=ct(l,-u,-u+.122)*(1-ct(l,.018,.3))*d;if(p<.005)return;let x=ct(l,-.149,.009),g=ct(l,-u,-.147),m=ct(l,.017,.28),v=(h.minor?.656:h.counter||o==="supply"?.79:1.11)*(h.heavy?1.05:1),_=(T,A,L=0)=>new k(a.x+T*v,.13+A*v+(h.rear?1.13:0),a.z+L*v-.27),y=(T,A)=>_(T,0,A),b=(T,A)=>_(T,A,.58),M=(T,A=c,L=.035,P=1,B=!1)=>{for(let N=1;N<T.length;N++)n(T[N-1],T[N],A,L*v,p*P,B)},I=(T,A=c,L=.061)=>{s(T,L*v,A,.03,p*1.6,!0,0,Ne,8),i(T,A,.49,p*.84)},R=(T,A,L,P=.085)=>{n(T,A,L,P*v*2.4,p*.19),n(T,A,L,P*v,p*1.06),n(T,A,ge,.016,p*1.15)},S=(T,A,L,P,B=.62,N=.112)=>{M([_(T-N,A,B),_(T+N,A,B)],P,.048,1.6),L&&M([_(T,A-N,B),_(T,A+N,B)],P,.048,1.6)},w=(T,A,L,P,B)=>{let N=y(L,P),z=y(T,P);M([y(T,A),z,N],B,.039,1.2,!0),I(N,B)},O=[-1,1],C=(T,A,L,P)=>{for(let B of O)for(let N=0;N<L;N++){let z=T*1.7*(N/(L-1)-.5);M([y(z,B*A),y(z,B*(A+.18))],N===f%L?ge:P,.093,1.36,!0)}M([y(-T,-A),y(T,-A),y(T,A),y(-T,A),y(-T,-A)],P,.04,1.14,!0)};if(o==="latch"){C(1,.64,4,be);for(let T of O){let A=T*(.93-.37*x),L=T===1?Pe:be,P=b(A,1.85),B=b(-A,1.03);R(b(A,.36),P,L,.042),M([P,b(A*.59,1.85),b(-A*.57,1.03),B],L,.046,1.48);let N=1.84+T*(.1+.5*g);M([b(A,.45),b(A*1.39,.45),b(A*1.39,N),b(A,N)],L,.046,1.7),s(P,.12*v,ge,.031,p*1.5),S(A,N+.16,T===1,L),i(P,L,.46+.8*x,p*1.13)}}else if(o==="limit"){for(let T of O){let A=T*(1.28-.62*x);w(A,-.52,A*.5,.72,En),R(b(A,.28),b(A,2.27),c,.046),M([b(A,2.27),b(A-T*.34,1.96),b(A+T*.34,1.96),b(A,2.27)],ge,.04,1.54)}for(let T=0;T<3;T++)t(44,A=>{let L=A*Ne,P=1.35-.14*T-.51*x;return _(zn(L)*P,.52+T*.51+.21*Ie(L*3+l*9)*(1-g),Ie(L)*P)},T===1?Pe:c,.034,p*1.42)}else if(o==="compensate"){C(1.21,.71,5,c);for(let T of O){let A=T*(.41-.23*x);R(b(A,.68),b(A,2.03),T===1?c:Pe,.05),M([b(A,1.355),b(T*1.21,1.355),b(T*1.21,.15),y(0,.58)],c,.037,1.44)}t(80,T=>b(2.78*T-1.39,1.355+.78*Ie(Ne*3*T-l*8)*Math.exp(-T*(.45+g*3.6+x*6))),ge,.043,p*1.65),s(_(0,.14),1.33*v,c,.046,p*1.6,!0,l*7,Ne,16)}else if(o==="handshake"){for(let T of O){let A=T===1?c:Pe,L=T===1?1.81:.71,P=N=>b(T*(N*2.28-1.14),L);M([P(0),P(1)],A,.038,1.3),M([b(T*.91,L+.18),P(1),b(T*.91,L-.18)],ge,.042,1.52);let B=P(ct(l,T===1?-.4:-.21,T===1?-.19:.005));e(B,.171,A,1.92*p),i(B,A,.86,p),R(b(T*1.15,.33),b(T*1.15,2.18),A,.037)}s(b(0,1.26),(.33+.28*x)*v,ge,.029,p*1.61,!1,l*7,Ne,4)}else if(o==="assertion"){let T=-1.25+1.78*g-.53*x;for(let A of O){let L=1.32+A*.54;M([b(-1.35,L),b(-.74,L),b(-.74,L+.36),b(-.23,L+.36),b(-.23,L),b(.21,L),b(.21,L+(A>0?.39:0)),b(.68,L+(A>0?.39:0)),b(.68,L),b(1.34,L)],A>0?c:be,.044,1.42);let P=T+A*(.67-.56*x);M([b(P-A*.27,.31),b(P,.31),b(P,2.6),b(P-A*.27,2.6)],ge,.04,1.35)}R(b(T,.55),b(T,2.36),c,.059),e(b(T,1.36),.32,c,1.7*p)}else if(o==="centroid"){for(let T=0;T<4;T++)for(let A of O){let L=(T-1.5)*(.85-.43*x),P=A*(.64-.37*x),B=(T===0||T===3)==A>0?Pe:be,N=(z,G)=>_(L+z,.16+(.27+.13*A)*(1-g),P+G);M([N(-.18,-.19),N(.18,-.19),N(.18,.19),N(-.18,.19),N(-.18,-.19)],B,.046,1.9,!0),R(N(-.11,0),N(.11,0),B,.073),I(N(0,.18*A),ge,.047)}s(_(0,.23),v*(1.56-.61*x),Pe,.036,p*1.75,!0);for(let T of O)M([_(0,.23),_(0,1.59),_(.73*T,1.59+.71*(1-x))],T<0?be:Pe,.048,1.36)}else if(o==="route")for(let T of[-1,0,1]){let A=T*(.91-.49*x),L=T?c:ge,P=[[-1.26,-.37],[-.69,-.37],[-.26,.06],[.51,.06],[.94,.49],[1.32,.49]],B=P.map(([N,z])=>_(N,.19,z+A));M(B,L,.062,1.65,!0);for(let N of[0,2,3,5]){let[z,G]=P[N];I(B[N],L,.085),T&&R(B[N],_(z,.26+g*(1-x)*(1.32+.23*Ie(N*2)),G+A),L,.037)}}else if(o==="zero"){for(let T of O){let A=T===1?c:Pe;for(let L=0;L<4;L++){let P=(L-2)*.63,B=T*(L%2?1:-1)*(.72-.69*x);M([b(P,1.29-B),b(P,1.29+B),b(P+.63,1.29+B)],A,.047,1.35)}R(b(-1.24,1.29+T*(1-x)),b(1.24,1.29-T*(1-x)),A,.041)}s(_(0,.17),v*(1.31-.81*x),c,.046,p*1.47,!0,l*6,Ne,8)}else if(o==="fsm"){let T=[];for(let A=0;A<4;A++){let L=A*Ne/4+l*.92,P=1.14-.85*x,B=b(P*zn(L),1.32+P*Ie(L));T.push(B),s(B,.23*v,A===f%4?ge:c,.046,p*1.91,!1),e(B,.13,c,p*1.6)}for(let A=0;A<4;A++){let L=T[A],P=T[(A+1)%4];M([L,P],A===f%4?ge:c,.034,1.55),i(L.clone().lerp(P,g),ge,.48,p)}w(-1.12,.71,0,0,c),w(1.12,-.71,0,0,c)}else if(o==="proof"){for(let T of O){let A=T>0?c:be,L=T*(1.22-.65*x);for(let P=0;P<4;P++){let B=.49+P*.56,N=P<2?.78:1.88;M([b(L,B),b(L*.81,B),b(L*.81,N),b(L*.48,N),b(0,1.33)],A,.037,1.45),i(b(L,B),A,.36,p*1.47)}M([b(-.45,1.33),b(0,1.33+T*.46),b(.45,1.33)],ge,.048,1.7)}e(b(0,1.33),.16+.34*x,c,p*1.9)}else if(o==="spectrum"||o==="interleave"){let T=o==="interleave",A=T?10:15;C(1.04,.77,6,be);for(let P=0;P<A;P++){let B=P/(A-1),N=(B-.5)*2.48,z=(P+f)%2,G=T?z?Pe:be:P===7?ge:P%3?be:mp,J=.17+(T?z?1.17:2.25:.42+1.76*(.58+.42*Ie(B*19+l*8))*(.32+.75*Ie(Math.PI*B)))*ct(l,-.42+.119*B,-.19+.11*B)*(1-.68*x),ht=b(N,J);n(b(N,.12),ht,G,v*(T?.067:.043),p*1.37),M([b(N-.052,J+.09),b(N+.052,J+.09)],ge,.044,1.7),P%4===1&&i(ht,G,.78,p*.79)}let L=2.68*ct(l,-.356,.024)-1.34;R(b(L,.12),b(L,2.65),ge,.041),t(52,P=>_(2.55*P-1.275,1.48+.47*Ie(P*Ne*1.6-l*11),.58),be,.024,p*1.2)}else if(o==="clamp"||o==="crab"){let T=1.21-.14*g-.88*x+.47*m;for(let A of O){let L=A===1?En:be,P=T*A;w(P,.54,1.42*A,.94,L);let B=b(P,.23),N=b(P,2.34);R(B,N,L,.057);for(let z=0;z<3;z++){let G=.57+z*.69,Y=b(P-.26*A,G);M([b(P+.168*A,G-.19),Y,b(P+.168*A,G+.19),b(P+.168*A,G-.19)],L,.053,1.58),R(b(P-.28*A,G-.205),b(P-.28*A,G+.205),Pe,.037)}i(b(P,1.23),L,1.9,p*.55)}s(_(0,.14),v*T,En,.059,p*1.26,!0,0,Ne,8)}else if(o==="fanout"||o==="cicada"){let T=b(0,2.62);for(let A=0;A<4;A++){let L=(A-1.5)*.74,P=A%2?Pe:En,B=1.84-.26*(A%2),N=.185+(.82+.23*Ie(20*l+A))*(1-x);M([T,b(0,2.16),b(L,2.16),b(L,B)],P,.043,1.05);let z=b(L,N);R(b(L,B),z,P,.046),M([b(L-.22,N-.21),b(L-.22,N+.21),b(L+.22,N),b(L-.22,N-.21)],ge,.029,1.6),e(z,.153,P,p*1.66),w(L,.58,L+.18,.91,P)}s(T,.14,ge,.046,p*1.6,!1,Math.PI/4,Ne,4)}else if(o==="chop")for(let T of O){let A=T>0?En:be,L=1.31-.25*g-.72*x,P=z=>_(L*zn(Ne*z+T*l*4),1.29+T*L*Ie(Ne*z),.46);t(40,P,A,.04,p*1.7);let B=b(T*L,.4),N=b(-T*L,2.18);R(B,N,A,.072),e(N,.26,ge,p),S(T*1.09,1.26,T===1,A);for(let z=0;z<6;z++)e(P(z/6),.121,A,p*1.35)}else if(o==="buck"||o==="fish"){for(let T=0;T<3;T++){let A=1.16-.36*x,L=(2.39-T*.74)*(1-.83*x),P=T*Ne/3+l*6,B=[Pe,En,mu][T];t(80,z=>_(A*zn(P+z*Ne),L+Ie(z*12*Math.PI)*.129,A*Ie(P+z*Ne)),B,.063,p*1.42);let N=_(A*zn(P),L,A*Ie(P));e(N,.286,ge,p*1.63),M([N,y(A*zn(P),A*Ie(P))],B,.039,1.13)}C(.94,.64,5,Pe)}else if(o==="shell"){for(let T=0;T<3;T++){let A=T*Ne/3+l*4;t(54,L=>{let P=(.19+1.12*L)*(1-.7*x);return b(P*zn(A+L*6),1.35+P*Ie(A+L*6))},T===1?be:c,.058,p*1.72)}s(b(0,1.35),.29,ge,.056,p*1.72,!1,l,Ne,4)}else if(o==="bridge"){let T=1.23+.24*g;M([y(-1.24,-.88),y(1.24,-.88),y(0,1.17),y(-1.24,-.88)],be,.05,1.45,!0),I(y(0,1.17),ge,.094);for(let A of O){let L=A*(1.44-.24*g-1.04*x+.71*m),P=A<0?be:16756811;w(A*.9,-.88,A*1.52,.03,P),R(_(L,.21,-.17),_(L,2.18,.24),P),S(L,2.47,A<0,P,.21,.149);for(let B=0;B<3;B++){let N=B*.081;t(38,z=>_(L*(1-z*.93),T+A*(.23*Ie(z*Ne*1.58+l*14)+N)*(1-x),.48),P,.022,p*(B?.47:1.67))}i(_(L,T,.19),P,1.72,p*.62)}}else if(o==="sar"){C(1.16,.82,8,Pe);for(let T=0;T<4;T++){let A=(T-1.5)*.672,L=T%2===0,P=L?Pe:be,B=ct(l,-.35+T*.064,-.24+T*.064),N=2.63-.34*B-(L?1.96:.92)*x+.33*m,z=.12+.202*2**-T;for(let G of O)R(b(A-z,N+G*.101),b(A+z,N+G*.101),P,.064);M([b(A,N-.12),b(A,.087)],P,.021,.61),L?M([b(A,2.58),b(A,2.84)],ge,.066,B*1.6):M([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([G,Y])=>b(A+.083*G,2.71+.123*Y)),P,.034,B*1.32),I(y(A,.58),P,.086),i(b(A,N),P,.9,p*.56)}}else if(o==="pump"||o==="supply"){let T=o==="supply";for(let A of O){let L=A*(T?.9:1.09),P=A<0||T?En:Pe;w(L,-.64,0,.79,P);let B=T?.48+1.76*g:1.32+.67*A*Ie(l*17+f*3)*(1-x);for(let N of O)R(_(L-.31,B+.124*N,.23),_(L+.31,B+.124*N,.23),P);M([_(L,.06,.23),_(L,B-.13,.23)],P),S(L,B+.412,A<0||T,P);for(let N=0;N<4;N++){let z=(l*3+3+N/4)%1,G=z*(B-.14);n(_(L-.091,G,.23),_(L+.091,G,.23),P,.078,p*1.5)}i(_(L,B,.22),P,1.2,p*.73)}for(let A=0;A<3;A++){let L=(.29+A*.29)*(T?1:.31+x);s(_(0,.08+(T?g:1-x)*A*.74),L*v,En,.055,p*1.38,!0,l*4+A,5.36,32)}}else if(o==="switch"){C(1.06,.88,7,En);for(let T of O){let A=T*1.17,L=T<0?1.88:1,P=b(A,L),B=b(T*.17,L),N=(1-ct(l,-.26+.08*T,-.035+.045*T))*1.07,z=b(A-T*zn(N),L+Ie(N));M([y(A,.58),P],En,.043),M([B,b(T*.17,.34),b(T*.64,.34)],Pe),R(P,z,En,.083);for(let G of[P,B])s(G,.118,Pe,.046,p*1.42);e(z,.216,ge,p*1.2)}}else if(o==="phase"||o==="sync"||o==="gate"){let T=o==="gate",A=o==="sync",L=_(0,1.35,.12),P=v*(1.06+.22*g-.46*x+.45*m);for(let B of O){let N=B<0?A?be:mp:T?no:Pe,z=Math.PI*.5+B*(1-x)*(2.7+l*5.3)+f*Math.PI,G=(Y,J)=>L.clone().add(new k(zn(Y)*P*J,Ie(Y)*P*J,.33));s(L,P*(B<0?1:.86),N,.033,p*1.22,!1,z,5.98);for(let Y=0;Y<16;Y++){let J=z+Ne*Y/16;M([G(J,1),G(J,Y%4?1.09:1.19)],N,Y%4?.021:.06,1.64)}T?R(b(.29*B,.66),b(.29*B,2.09),no,.205):R(G(z,.08),G(z,1),N,.043),e(G(z,1),.219,N,1.55*p)}s(L,.24,ge,.05,p*1.61,!1,Math.PI/2,Ne,4),i(L,c,2.62,p*.38)}else if(o==="edge"||o==="bug"){let T=o==="bug",A=T?no:Pe,L=T?.85-.78*x:-.82+.83*x;for(let P=-1;P<=1;P++){let B=(T?2.49:1.83)+.25*P,N=L+.185*P,z=[b(-1.56,.44+.16*P),b(N,.44+.16*P),b(N,B),b(1.55,B)];M(z,A,P?.043:.094,P?.67:1.24),P||M(z,ge,.019,1.7)}for(let P of O){let B=P*(1.32-g*.26-.88*x);M([_(B,-.02,.19),_(B,2.71,.19),_(B-P*.22,2.71,.19)],T?Pe:be,.046,1.53),w(B,.19,1.55*P,.82,A),T&&R(b(B-P*.24,2.21),b(B,1.38*(1-x)+.29),no,.13)}for(let P=-6;P<=6;P++)M([y(P*.23,1),y(P*.23,P%3?.85:.66)],A,.044,1.48,!0);T&&M([b(-1.24,.89),b(-.54,.89),b(-.54,2.77),b(-.35,2.77),b(-.35,.89),b(.87,.89)],no,.045,1.25),e(b(L,T?.41:1.89),.34,ge,1.48*p)}else if(o==="jelly"){let T=1.43-.32*g-.84*x+.44*m;for(let A of O){let L=A*T;for(let P=0;P<3;P++)R(_(L,.16,.46*P-.39),_(L,2.64,.46*P-.39),be,.05);S(L,2.94,A===1,be,.13,.146),i(_(L,1.26,.42),be,1.81,p*.59)}for(let A=0;A<(h.heavy?5:3);A++)t(22,L=>_((2*L-1)*T,.51+A*(h.heavy?.45:.76)+Ie(L*42+A+l*37)*.133*Ie(Math.PI*L),.38),A%2?ge:be,.027,p*1.23)}else if(o==="ray"){for(let A=0;A<6;A++){let L=.09+(1-x)*(.46+A*.48),P=v*(.33+A*.231+.13*m);s(_(0,L),P,mu,.063,p*1.05,!0,l*6+A*2,4.9,26);let B=l*6+A*2;e(_(zn(B)*P/v,L,Ie(B)*P/v),.195,be,1.5*p)}let T=[b(-1.5,2.63)];for(let A=1;A<=5;A++){let L=A*.53-1.52;T.push(b(L,T.at(-1).y/v-.13/v),b(L,(2.61-A*.47)*(1-x)+.05))}M(T,be,.048,1.57),i(_(0,.32),mu,2.98,p*.93)}else if(o==="dragon"){let T=h.heavy?5:3,A=1.36-.53*x+.32*m,L=(P,B)=>_(A*zn(P),1.51+A*Ie(P),B);for(let P=0;P<T;P++){let B=Ne*P/T+l*3.87,N=P===Math.floor((l+1)*16)%T?be:11429119,z=(J,ht)=>_((A+ht)*zn(B)-J*Ie(B),1.51+(A+ht)*Ie(B)+J*zn(B),.41),G=[z(-.34,-.33),z(-.34,.33),z(.22,0),z(-.34,-.33)];M(G,N,.143,.37),M(G,ge,.034,1.5),s(z(.35,0),.093*v,N,.056,p*1.7),t(16,J=>L(B+.36+J*(Ne/T-.62),.41),N,.051,p*1.6),i(z(.35,0),N,1.1,p);let Y=Ne*(l*1.68+P/T);e(L(Y,.47),.178,be,p*2)}}}}var de=(...n)=>new k(...n),oe=Math.sin,Oe=Math.cos,_s=2423551,Qn=16757557,vs=4521901,Vn=16773581;function Q_(n){let e=new le,i=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let _=0;_<10240*4;_+=4)r.push(_,_+1,_+2,_+2,_+1,_+3);e.setIndex(r);for(let[_,y]of[["position",i],["color",s]])e.setAttribute(_,new Se(y,3).setUsage(Wo));let a=new Ge({vertexColors:!0,blending:Jn,depthWrite:!1,transparent:!0,side:je,fog:!1});a.forceSinglePass=!0;let o=n.mesh(e,a,0,0,0);o.frustumCulled=!1,o.renderOrder=7;let l=new Ft,c=[],h=0,f=0;function d(_,y,b,M){if(M<=.003||b<=0)return;let I=c[f++];I||(I=new Fs(new ls({map:n.halo,transparent:!0,blending:Jn,depthWrite:!1,fog:!1})),n.scene.add(I),I.renderOrder=6,c.push(I)),I.position.copy(_),I.visible=!0,I.material.color.setHex(y),I.scale.set(b,b,1),I.material.opacity=M}function u(_,y,b,M,I,R=!1){if(I<=.001||h>=10240)return;let S=y.x-_.x,w=R?y.z-_.z:y.y-_.y+.252*(y.z-_.z),O=M*.5/Math.max(1e-5,Math.hypot(S,w));l.setHex(b).multiplyScalar(I);let C=-w*O,T=R?0:S*O,A=R?S*O:0;for(let L=0;L<4;L++){let P=h*12+L*3,B=L%2?1:-1,N=L<2?_:y;i[P]=N.x+C*B,i[P+1]=N.y+T*B,i[P+2]=N.z+A*B,s[P]=l.r,s[P+1]=l.g,s[P+2]=l.b}h++}function p(_,y,b,M,I,R=!1){let S=y(0);for(let w=1;w<=_;w++){let O=w/_,C=y(O);u(S,C,b,typeof M=="number"?M:M(O),I,R),S=C}}function x(_,y,b,M,I,R=!1,S=0,w=se,O=56){I<=.001||p(O,C=>{let T=S+w*C;return de(_.x+y*Oe(T),_.y+(R?0:y*oe(T)),_.z+(R?y*oe(T):0))},b,M,I,R)}function g(_,y,b,M){for(let I=0;I<4;I++){let R=I*dt/4,S=(I%2?.37:I===2?.84:1)*y,w=de(Oe(R)*S,oe(R)*S,0);u(_.clone().sub(w),_.clone().add(w),b,.024,M*(I%2?.7:1.25))}d(_,b,y*2.9,M)}function m(){h=f=0}function v(){for(let _=f;_<c.length;_++)c[_].visible=!1;e.setDrawRange(0,h*6);for(let _ of Object.values(e.attributes))_.clearUpdateRanges(),h&&_.addUpdateRange(0,h*12),_.needsUpdate=!0;return h}return{glow:d,line:u,path:p,ring:x,star:g,begin:m,finish:v}}function _p(n){let t=pp(n),e=Q_(n),i=xp(e),{begin:s,finish:r,line:a,path:o,ring:l,star:c,glow:h}=e,f=new Ft,d=new Ft(n.battlefield.sun),u=n.sun,p=n.scene.children.find(C=>C.isHemisphereLight),x;function g(C,T,A,L,P,B=!1){if(P<.01)return;let N=(z,G)=>de(C.x+Oe(G)*T*z,C.y+(B?0:oe(G)*T*z),C.z+(B?oe(G)*T*z:0));l(C,T,A,.016,P*1.22,B),l(C,T*.66,A,.011,P*.95,B),l(C,T*1.04,A,.08,P*.19,B);for(let z=0;z<4;z++){l(C,T*.87,Vn,.03,P*1.72,B,z*dt/2-L,1.05,12);let G=z*dt*.5+L*.53;a(N(.69,G),N(.69,G+dt*.5),A,.016,P,B),a(N(.69,G+dt*.25),N(.69,G+dt*.75),A,.016,P,B),c(N(1,G),.074,A,P)}for(let z=0;z<32;z++){let G=se*z/32+L;a(N(z%4?.92:.81,G),N(1.01,G),A,.024,P*1.61,B)}}function m(C,T,A,L,P,B){if(A<0||A>.48)return;let N=P?1.33:1,z=1-ct(A,.016,.398),G=1-(1-A/.48)**3,Y=(.13+1.24*G)*N;B&&l(C,Y,T,.043*(1-G)+.008,z*1.7),P&&l(C,Y*.91,Vn,.016,z*.92,!1,A*8,2.13),l(de(C.x,.15,C.z),Y*1.21,T,.045,z*.89,!0),h(C,T,3.56*N,z*.41),c(C,N*.597,16774861,1-ct(A,0,.185));for(let J=0;J<(P?41:26);J++){let ht=J*2.4+L,Tt=.51+.55*oe(53*J)**2,Ct=Y*Tt*(.8+J%7*.155),Z=de(Oe(ht)*Ct,oe(ht)*Ct,Oe(J*2)*.67),j=C.clone().add(Z);j.y-=A*A*2;let H=J%3?T:Vn;a(j,j.clone().addScaledVector(Z,-.25*(1-G)-.09),H,(.019+.047*(J%4)/3)*(1-G*.62),2.25*z),J%5===0&&h(j,H,.52,z)}if(B)for(let J=0;J<15;J++){let ht=se*J/15+L,Tt=Oe(ht),Ct=oe(ht),Z=ht+A*(J%3-1)*9,j=C.clone().add(de(Tt*Y*1.21,Ct*Y*.92-A*A*1.7,.31)),H=tt=>j.clone().add(de(Oe(Z+tt)*.134,oe(Z+tt)*.19,0));a(H(0),H(2.3),Qn,.045,z*3),a(H(2.3),H(3.5),Vn,.019,z*2),a(H(3.5),H(0),Qn,.024,z*2)}}function v(C,T,A,L,P){let B=ct(A.u,.012,A.rise*.78)*(1-ct(A.u,A.rise,A.rise+.084));if(!(B<=0))for(let N=0;N<12;N++){let z=N*2.4+L*2.8,G=P*(.82+.45*Oe(N*7)),Y=J=>{let ht=(1-J)*.26+1-ct(A.u,0,A.rise+.045),Tt=G*ht,Ct=z+J*.62;return de(C.x+Oe(Ct)*Tt,C.y+oe(Ct)*Tt*.91,C.z+oe(Ct+N)*Tt*.612)};o(9,Y,T,J=>.006+.019*J,B*1.16),N%3===0?c(Y(1),.088,Vn,B):h(Y(1),T,.36,B)}}function _(C,T,A){if(T.support||T.kind==="idle")return;let L=T.heavy?1.25:1,P=T.counter?-1:1,B={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[T.pic];for(let N of T.age){if(N<0||N>.413)continue;let z=1-ct(N,.044,.403),G=ct(N,0,.361),Y=de(C.x,.124,C.z-.48);for(let J=0;J<19;J++){let ht=J*2.4+1.5,Tt=.84+oe(J*21)*.26,Ct=L*(.19+(1.12+.53*Tt)*G),Z=(T.pic==="ray"?1.12:.76)*Tt*4*G*(1-G),j=Y.clone().add(de(Oe(ht)*Ct-.32*P*G,Z,oe(ht)*Ct*.72));if(T.pic==="bug"){let H=ht+A*6,tt=de(Oe(H)*.082,oe(H)*.102,0);a(j.clone().sub(tt),j.clone().add(tt),J%2?B:15619105,.048,z*1.36)}else T.pic==="ray"?a(j,j.clone().add(de(Oe(ht)*.14,(1-2*G)*.24,0)),B,.021,z*2.14):T.pic==="dragon"?l(j,.083*(1-.3*G),J%2?7667711:B,.018,z*1.75,!1,ht+3*G,se,4):h(j,B,.254,z*1.28);J%4===2&&c(j,.091,Vn,z)}if(T.pic==="jelly")for(let J of[-1,1])l(Y,.58+G*1.25,B,.034,z,!0,A+J*1.53,2.33,23)}}function y(C,T,A){if(A<.01)return;let L=C.clone().add(de(-.794,0,.14)),P=(B,N)=>de(L.x+B*.54+.14*(B*B+N*N),L.y+N,L.z+B*.79);for(let B=-2;B<=2;B++)for(let N=-2;N<=2;N++){let z=B*.45,G=.52*N+Math.abs(B)%2*.26;Math.hypot(z,G)>1.055||o(6,Y=>P(z+.3*Oe(Y*se),G+.3*oe(Y*se)),_s,.018,A*(.79+.29*oe(T*6+B+2*N)))}o(60,B=>P(Oe(B*se)*1.22,oe(B*se)*1.22),Vn,.027,A*1.42),h(L,_s,3.62,A*.61)}function b(C,T,A){for(let L=0;L<3;L++)o(56,P=>{let B=P*4.28+L*2.094+T*5;return de(C.x+.913*Oe(B),.17+P*2.07,C.z+.97*oe(B))},vs,P=>.028*oe(P*dt),A*1.33);for(let L=0;L<14;L++){let P=(L*.731+T*.95)%1,B=2.4*L,N=de(C.x+Oe(B)*.91,.12+2.41*P,C.z+oe(B)*.93);c(N,.121,vs,A*oe(dt*P))}h(C,vs,3.28,A*.41)}function M(C,T,A,L,P){if(P<.005)return;let B=ct(T.u,.01,T.contact-.082),N=C.pads;N.forEach((z,G)=>{let Y=P*ct(B,G*.49/N.length,.31+G*.55/N.length),J=G*1.5+A*4,ht=G%2?Vn:L,Tt=.084+Y*.144+.019*oe(J);if(!(Y<.01))if(h(z,L,Tt*5.17,Y*.89),T.pic==="dragon")l(z,Tt*1.56,ht,.026,Y*1.71,!1,J,se,6),l(z,Tt*.97,_s,.04,Y*1.84,!1,-J,se,3);else if(T.pic==="jelly")l(z,Tt,_s,.023,Y*1.44,!1,J,4.6,14),c(z,Tt*.84,Vn,Y*1.67);else if(T.pic==="ray"){let Ct=.18+.1*oe(J);for(let Z of[-1,1]){let j=z.clone().add(de(-.11,Z*Ct*.31,0));a(j,j.clone().add(de(.22,0,0)),ht,.042,Y*1.95)}}else{let Ct=z.x-Tt,Z=z.y-Tt*.5,j=[de(Ct,Z,z.z),de(z.x,Z,z.z),de(z.x,Z+Tt,z.z),de(z.x+Tt,Z+Tt,z.z)];for(let H=0;H<3;H++)a(j[H],j[H+1],ht,.041,Y*1.9)}})}let I=5154303,R=10939135;function S(C,T,A,L,P){let B=de(C.x,.119,C.z-.2),N=A.mp/A.maxMp;if(L){let Y=L.after>L.before,J=ct(T.u,0,T.contact+.15),ht=oe(dt*J);if(ht<.01)return;let Tt=Y?1-J:J,Ct=.61+.63*Tt,Z=Y?5896428:I;h(B,Z,2.53,.48*ht);for(let j=0;j<8;j++){let H=se*j/8+.46*Tt,tt=(ot,U=0,gt=0)=>de(B.x+ot*Oe(H+gt),B.y+U,B.z+ot*oe(H+gt)),it=ot=>tt(Ct-.31*ot*(Y?-1:1),.025+(.08+.69*Tt)*(1-.78*ot),-.32*ot);l(B,Ct,Z,.046,1.05*ht,!0,H+.07,.64,11),a(tt(.69),tt(1.18),R,.029,.8*ht,!0);for(let ot of[.86,.94])a(tt(ot,0,-.094),tt(ot,0,.094),Qn,.057,ht,!0);o(8,it,Z,ot=>.04*(1-ot)+.011,1.3*ht);let pt=it(0);c(pt,.081*(1+.49*ht),j%2?R:Vn,ht),j%2===0&&h(pt,Z,.56,.53*ht)}return}for(let Y=0;Y<4;Y++){let J=dt*(Y*.5+.25),ht=Tt=>de(B.x+Tt*Oe(J),B.y,B.z+Tt*oe(J));a(ht(.77),ht(.98),P,.034,.79,!0),l(ht(.97),.061,Qn,.035,.96,!0,J,se,4)}let z=.21*dt,G=.58*dt;l(B,1.01,I,.09,.21,!0,z,G,28),N>0&&l(B,1.01,I,.065,1.04,!0,z,N*G,28);for(let Y=0;Y<=8;Y++){let J=z+G*Y/8,ht=Tt=>de(B.x+Tt*Oe(J),B.y,B.z+Tt*oe(J));a(ht(.95),ht(Y%4?1.04:1.11),Y/8<=N?R:I,.024,.95,!0)}}let w={};function O(C,T,A,L){s();let P=eo[C.pic],B=C.motion?1:0,N=t.update(C,T,A,eo,L),{lu:z}=N,G=N[C.counter?C.source:C.actor]||z,Y=C.counter?eo[C.tech]:gp[C.tech]??(C.kind==="digital"?Qn:C.support&&C.kind!=="guard"?vs:_s),J=C.targets,ht={};for(let ot of Object.keys(w))delete w[ot];for(let[ot,U]of Object.entries(N)){let gt=U.center.clone(),rt=C.units.find(nt=>nt.id===ot)?.guard;gt.z+=.165,gt.x+=rt&&C.counter?-.77:0,ht[ot]=gt;let st=gt.clone().project(L);if(w[ot]={x:(st.x+1)*800,y:(1-st.y)*450},C.aimedIds?.includes(ot)){let nt=U.body;nt.getVertexPosition(nt.geometry.userData.crown,st).applyMatrix4(nt.matrixWorld).project(L),w[ot].crown={x:(st.x+1)*800,y:(1-st.y)*450}}}let Tt=ht[J[0]]??ht[C.focusId]??G.center,Ct=N[C.source]||N.enemy||N[C.focusId]||G,Z=C.charge*B,j=C.peak*B,H=C.heavy||C.sync,tt=n.bossLamp,it=n.battleLight;f.setHex(P),n.energy.value=Z,u.color.copy(d).lerp(f,.038+Z*.092),u.intensity=n.battlefield.key*(1-Z*.29),p.intensity=n.battlefield.fill*(1-.27*Z),tt.color.copy(f),tt.position.set(Ct.center.x,2.47,2.51),tt.intensity=C.foes.some(ot=>ot.life>0)?4.1+1.19*oe(T*2)+Z*(C.counter?4:0):0,it.position.set(z.center.x+.51,2.71,2.76),it.color.setHex(16759914),it.intensity=5.74,n.tide&&(n.tide.tide.value.copy(f),n.tide.time.value=T,n.tide.charge.value=Z);for(let[ot,{core:U,halo:gt}]of n.crystals.entries()){let rt=.71+.36*oe(T*3.35-ot*.96)+Z*.54;U.material.color.copy(f).multiplyScalar(1.4*rt),gt.material.color.copy(f),gt.material.opacity=rt*.52}n.hit.position.copy(C.u>=C.contact-.133?Tt:G.socket),n.hit.position.z+=.69,n.hit.color.setHex(Y),n.hit.intensity=5.2*Z+(H?14:9)*j;let pt=B?T:C.u;for(let ot of C.foes){let U=N[ot.id];if(!ot.life||!U)continue;let gt=U.center,rt=eo[ot.pic];if(h(U.socket,rt,.44,.42+.13*oe(T*4.6)),ot.stun||ot.gated)for(let st=0;st<3;st++){let nt=pt*4+se*st/3;c(de(gt.x+.48*Oe(nt),gt.y+(ot.slot?.83:1.46)+.084*oe(nt),gt.z+.45*oe(nt)),.122,Qn,1.55)}if(C.kind==="idle"&&(C.aimedIds?C.aimedIds.includes(ot.id):ot.id===C.focusId)){let st=de(gt.x,.096,gt.z-.18),nt=ot.slot?1.02:1.56,Pt=C.aimedIds?.length>1?_s:Qn;for(let lt=0;lt<4;lt++){let mt=pt*.46+lt*dt/2;l(st,nt,Pt,.057,1.18,!0,mt,1.22,18),l(st,nt*.92,Vn,.024,.88,!0,mt+.17,.83,12)}h(st,Pt,2.9,.35)}}for(let ot of C.units){let U=N[ot.id].center,gt=ot.id===C.actor;if((ot.guard||C.wall)&&y(U,pt,(ot.guard?.67:.27)*(B?1:.41)),C.kind!=="idle"){let nt=B&&C.mana?.find(Pt=>Pt.id===ot.id);nt&&S(U,C,ot,nt);continue}if(C.aimedIds?.includes(ot.id)){let nt=de(U.x,.105,U.z-.21);l(nt,.97,vs,.06,1.25,!0),h(nt,vs,2.35,.52)}if(!gt||!ot.hp)continue;let rt=de(U.x,.1,U.z-.21),st={lu:_s,qi:Qn,captain:vs}[ot.id];for(let nt=0;nt<3;nt++)l(rt,.84,st,.048,.77,!0,nt*se/3+pt*.76,1.86,22);l(rt,.75,st,.026,.62,!0),h(rt,st,1.96,.24),ot.maxMp&&S(U,C,ot,null,st);for(let nt=0;nt<C.boost;nt++){let Pt=se*nt/C.boost+pt*3;c(de(U.x+.85*Oe(Pt),.59+.27*oe(Pt),U.z+.75*oe(Pt)),.136,Qn,1.39)}}if(C.kind!=="idle"){let ot=C.charge*(B?1:.36),U=(gt,rt,st)=>{let nt=gt.socket.clone();nt.z+=.12,B&&v(nt,rt,C,T,st),(C.kind!=="guard"||C.tech==="gate")&&(g(nt,st*(.112+.167*C.charge),rt,pt*2.67,ot*.78),h(nt,rt,st*1.36,ot*.82),c(nt,st*.139,Vn,ot))};if(C.counter?(M(Ct,{...C,pic:C.tech},pt,Y,ot),B&&v(Ct.socket,Y,C,T,C.heavy?1.26:.86)):U(G,Y,1),C.partner&&U(N[C.partner],C.partner==="qi"?Qn:C.partner==="captain"?vs:_s,1),C.duet){let gt=G.center,rt=N[C.partner].center,st=(Pt,lt,mt)=>de(Pt.x+lt,.115,Pt.z+mt),nt=1.13*ot;for(let[Pt,lt]of[gt,rt].entries()){let mt=Pt?Qn:Y;l(st(lt,0,0),nt,mt,.054,ot*1.6,!0,pt*.85+Pt*.32,se,8);for(let St=0;St<8;St++){let Lt=St*dt/4+pt*.85+Pt*.32;c(st(lt,nt*Oe(Lt),nt*oe(Lt)),.09,Vn,ot)}}}if(C.tech==="chop")for(let gt of C.units)gt.hp&&b(N[gt.id].center,pt,ct(C.u,C.last-.09,C.last+.04)*(1-ct(C.u,C.last+.11,C.end)));for(let gt of J){let rt=ht[gt];if(!rt)continue;C.support&&C.kind!=="guard"&&b(rt,pt,ot);let st=C.foes.find(Pt=>Pt.id===gt),nt=!!st?.slot;B&&_(rt,C,T),C.age.forEach((Pt,lt)=>{let mt=C.sync&&lt===1?Qn:Y;if(lt===0||Pt>-.095){let St=lt===C.age.length-1?1:1-ct(Pt,.025,.114);i(rt,C.tech,Pt,mt,{...C,minor:nt,rear:st?.slot===2},lt,St*(B?1:.44))}B&&!C.support&&m(rt,mt,Pt,lt*1.17,!nt&&(H||st?.stun),st?.stun)})}}x={kind:C.kind,tech:C.tech,actor:C.actor,targets:J,aimedIds:C.aimedIds,u:C.u,segments:r(),power:n.hit.intensity,impact:Tt.toArray(),protectedHit:!!C.protectedHit}}return{draw:O,label:C=>w[C||"enemy"],stats:()=>({...x,label:w[x.targets[0]],labels:w,actors:t.stats()})}}var bp=2*Math.PI,ir=bp/8,{clamp:ts,smoothstep:we,damp:yl,lerp:Mp}=pe,nr=n=>Math.atan2(Math.sin(n),Math.cos(n)),vp=n=>(n%8+8)%8,t2=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],e2=[[66,21],null,null,null,null,[45,21],[57,20],[62,22]],n2=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var ti=(n,t,e)=>[[n,t,0,0],[1-e,e,0,0]],es={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14},ys={lu:{height:1.58,row:0,halfWidth:.053,offset:0},captain:{height:136/90,row:0,halfWidth:.078,offset:.33,shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],eyes:[[52,62,35],[50,58,33],[54,54,34]]},qi:{height:130/90,row:6,halfWidth:.088,offset:.76,shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],eyes:[[50,61,35],[49,57,34],[51,51,35]]}};function Sp(n,t,e){if(n===ys.lu)return n2[t][e];let i=Math.min(t,8-t),s=t>0&&t<4,r=n.shoulders[i][i===0||i===4||s?e:1-e];return[s?112-r:r,48]}function i2(n,t){if(n===ys.lu)return t2[t];let e=n.eyes[Math.min(t,8-t)];if(!e)return null;let[i,s,r]=e;return t>0&&t<4?[111-i,111-s,r]:e}function s2(n,t,e){let{row:i,halfWidth:s}=e,r=e!==ys.lu,a=e===ys.captain,o=t*ir,l=Math.abs(Math.sin(o)),c=t===2||t===6,h=[],f=(p,x)=>{let g=(m,v,_,y,b)=>b*Math.sqrt(Math.max(0,1-((p-m)/_)**2-((x-v)/y)**2));return r?.02+Math.max(g(0,.79,a?.253:.224,.23,.147),g(0,.51,.205-.05*l,.245,.13),g(0,.345,a?.24:.17,.22,.095)):.017+Math.max(g(0,.82,.192,.19,.141),g(0,.506,.174-.03*l,.245,.117),g(0,.321,.218-.04*l,.24,.107),g(-.142,.385,.078,.079,.104))},d=(p,x)=>{let g=Math.abs(p),m=t<5?-p:p;if(r){if(x>.64)return ti(2,3,.55*we(g,.12,.235)*(1-we(x,.66,.85)));if(a&&x>.36&&g>.134&&x<.62){let v=.45*we(g,.134,.245)*we(x,.36,.48)*(1-we(x,.53,.62));return[[1,2,4,0],[(1-v)*(1-we(x,.54,.64)),(1-v)*we(x,.54,.64),v,0]]}return x>.54?ti(1,2,we(x,.54,.64)):x>.38?ti(0,1,we(x,.38,.54)):ti(0,6+(p>0?1:0),a?.74*(1-we(x,.12,.38)):0)}if(x>.43&&x<.685&&m>.116){let v=we(m,.122,.243)*(1-we(x,.607,.68)),_=we(m,.205,.302);if(v>.001)return[[1,4,5,0],[1-v,v*(1-_),v*_,0]]}return x>.68?ti(2,3,we(g,.116,.223)*(1-we(x,.69,.86))):x>.544?ti(1,2,we(x,.591,.676)):x>.39?ti(0,1,we(x,.4,.54)):ti(0,6+(p>0?1:0),(1-we(x,.185,.395))*(.25+.75*we(g,.041,.127)))};h.push(mi(i,t,n,f,d,r?(p,x,g,m,v)=>{let _=(a?.132:.085)*(1-we(g,.25,.47));p.push(x,cu(g,v*m)+_*.32,v*m-g*.086+_)}:null)),e!==ys.qi&&(t===0||t===1||t===7||a&&c)&&h.push(mi(i+4,t,n,()=>.008,(p,x)=>ti(0,6+(p>0?1:0),1-we(x,.18,.42)),(p,x,g,m,v)=>p.push(x,g-.092,-.198+m*v+.06*Math.abs(x))));for(let p=0;p<2;p++){let x=p?1:-1,g=t<4?p===0:p===1,m=r?i+1+p:g||c?1:2,v=c&&!g,_=r?t===0?.135:t===4?-.085:g?.166:-.126:v?-.142:g&&l>.6?.159:l>.6?.004:.085,y=Sp(e,t,p)[0];h.push(mi(m,t,n,(M,I)=>.022+.012*we(I,.37,.56),(M,I)=>ti(es.arm+p,es.hand+p,1-we(I,.433,.555)),(M,I,R,S,w)=>{v&&!r&&(I=(2*y-112)/96-I),M.push(I,R+.016+_*.28,_+S*w-R*.086)}));let b=(M,I,R)=>r?Mp(ts((M-I)/(R-I),0,1),we(M,I,R),.24):we(M,I,R);h.push(mi(i+(r&&p===1?5:3),t,n,(M,I)=>.034+.018*we(I,.08,.237),(M,I)=>I>.203?ti(es.knee+p,0,b(I,.203,.395)):ti(es.boot+p,es.knee+p,b(I,r?.071:.112,r?.203:.211)),(M,I,R,S,w)=>M.push(I+x*Math.cos(o)*s,R,-x*Math.sin(o)*.065-.014+S*w)))}let u=qr(h);for(let p of h)p.dispose();return u.computeBoundingSphere(),u.boundingSphere.radius+=.34,u.computeBoundingBox(),u}function r2(n,t,e,i){let s=new un({map:n.map});return s.onBeforeCompile=r=>{na(r),Object.assign(r.uniforms,{eyeInfo:t,walkLight:e,hairpin:i}),r.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;uniform vec2 hairpin;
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
      #include <opaque_fragment>`)},s}function o2(n){let t=new Ge({map:n.map,depthWrite:!1,depthFunc:Or});return t.onBeforeCompile=e=>{na(e),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},t}function yp(n,t,e,i){let s=en[n].tiles.find(o=>t>=o.l&&t<=o.r&&e>=o.n&&e<=o.b);if(!s)return i;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),a=ts(Math.floor((e-s.n)/(s.b-s.n)*r),0,r-1);return Mp(s.h,s.end,(a+.5)/r)+.02}function wp(n){let t=Qi(n.traveller),e=Qi(n.companions),i=new Map;function s(o,l){i.has(o)||i.set(o,[]);let c=i.get(o);return c[l]??=s2(o===ys.lu?t:e,l,o)}let r=Object.values(ys).flatMap(o=>[2,0,4,6,1,3,5,7].map(l=>[o,l])),a=()=>{s(...r.shift()),r.length&&(window.requestIdleCallback?requestIdleCallback(a,{timeout:190}):setTimeout(a,50))};return setTimeout(a,30),function(l,c){let h=ys[c],f=h.height,d=c==="lu"?t:e,u={value:new ee},p={value:0},x={value:new Mt},g=new vi(s(h,2),r2(d,u,p,x)),m=new vi(g.geometry,o2(d));g.name=c+"-volume",g.renderOrder=2,m.renderOrder=1,g.castShadow=g.receiveShadow=!0;let v=Array.from({length:16},()=>new ln);for(let J of v)g.add(J);let _=new Wi(v);g.bind(_),m.bind(_,g.bindMatrix),l.track.push(_),g.frustumCulled=m.frustumCulled=!1,l.scene.add(g,m);let y=[0,1].map(()=>l.contact(0,0,0,.53,.37,.95)),b=l.contact(0,0,0,1.76,.9,.93),M=0,I=0,R=0,S=0,w=0,O=0,C=0,T=1/0,A=0,L=-1,P=1.38,B=[{},{}],N=new k,z=(J,ht,Tt,Ct,Z,j,H,tt=0,it=0,pt=0)=>{let ot=v[J];ot.rotation.set(Z,j,H,"YXZ"),ot.position.set(ht+tt,Tt+it,Ct+pt).sub(N.set(ht,Tt,Ct).applyQuaternion(ot.quaternion))};function G(J,ht,Tt,Ct,Z,j){let H=Be(J.x),tt=ke(J.y),it=wn(l.key,H,tt),pt=Number.isFinite(J.heading)?J.heading:J.dir===3?(J.flip?-2:2)*ir:J.dir===6?Math.PI:0,ot=Math.hypot(H-T,tt-A),U=J.slot||0,gt=j||Ct>.4||ot>1.2||L!==U;gt&&(M=pt,I=Math.round(nr(M-ht)/ir),C=((J.gait||0)+h.offset)%1,P=qo(l.key,H,tt,Math.cos(pt),J.runMix||0),w=O=R=S=0,L=U);let rt=U?!gt&&ot>1e-5:J.walk;if(U){if(rt){let Ht=Math.atan2(H-T,tt-A);pt+=ts(nr(Ht-pt),-.56,.56),P=qo(l.key,T,A,(tt-A)/ot,J.runMix||0),C=(C+ot/P)%1}}else{P=J.cycleLength??1.38+.5*(J.runMix||0);let Ht=J.gait??J.distance/1.38;Number.isFinite(Ht)&&(C=Ht%1)}T=H,A=tt;let st=nr(pt-M),nt=ts(st,-Ct*16.9,Ct*16.9);M=nr(M+nt);let Pt=nr(M-ht-I*ir);Math.abs(Pt)>.454&&(I+=Math.sign(Pt));let lt=vp(I);I=lt;let mt=nr(M-ht-lt*ir);g.geometry=m.geometry=s(h,lt),w=yl(w,ts(nt/Math.max(1e-4,Ct*13),-1,1),14,Ct),R=yl(R,rt?1:0,rt?22:19,Ct),S=yl(S,rt&&J.runMix||0,16,Ct),R<.002&&(R=0);let St=C*bp,Lt=Math.sin(St),F=Math.cos(St),E=Z?Tt+h.offset*3:0,W=Math.sin(E*2.73+.49*Math.sin(E*1.3));p.value=E;let K=i2(h,lt),at=Z&&K?1-we(Math.abs((E+1.4)%4.3-2.95),.043,.084):0,$=c==="lu"&&e2[lt];$?x.value.set(112*lt+$[0],$[1]):x.value.x=0,K?u.value.set(112*lt+K[0],112*lt+K[1],K[2]+112*h.row,at):u.value.set(0,0,0,0);let Dt=ts(mt,-.43,.43)*.32,ft=ht+Dt;g.position.set(H,it+.006,tt),g.rotation.y=ft,g.scale.setScalar(f),m.position.copy(g.position),m.rotation.copy(g.rotation),m.scale.copy(g.scale);let bt=Math.sin(M-ft),Rt=Math.cos(M-ft),xt=Math.abs(w),Et=.005*W*(1-.73*R),Gt=(Lt*Lt*(.027+.026*S)-.01)*R-.009*xt,Bt=.021*Lt*R+.025*w,At=(.023+.088*S)*R,Wt=.012*R*Lt;z(0,0,.39,0,0,.098*F*R,-Bt,Wt*Rt,Gt,-Wt*bt),z(1,0,.4,0,At*Rt,-.13*F*R,-At*bt+Bt,Wt*Rt,Gt+Et,-Wt*bt);let V=ts(nr(pt-M)+mt*.4,-.29,.29),vt=bt*At*.32+Wt*Rt,wt=Gt+Et,Nt=Rt*At*.32-Wt*bt,_t=(Z?.021*Math.sin(3.03*E):0)+R*.032*Math.sin(2*St-.64)+(J.speaker===c?.056*Math.sin(E*7.5):0);z(2,0,.63,0,_t,V,-.32*Bt,vt,wt,Nt),z(3,0,.65,0,_t,V*.72,-.59*Bt+.017*W,vt,wt+.01*Lt*R,Nt);let ut=lt<5?1:-1;O=yl(O,R*(.18+.148*S+.06*Math.sin(2*St-.88))+.067*W+.132*w*ut,10,Ct);for(let Ht=0;Ht<2;Ht++){let Qt=O*(Ht?.97:.65);z(4+Ht,-ut*.088,.596,0,.03*W,-.27*w,-ut*Qt,vt*.64,wt+Qt*.03,Nt*.74-.037*R)}for(let Ht=0;Ht<2;Ht++){let Qt=Ht?1:-1,rn=Qt*F*R,He=Qt*Math.sin(St-.84)*R,Ii=lt>=3&&lt<=5?.165*R:lt===2||lt===6?.072*R:0;z(6+Ht,0,.39,0,(.119*R+.081*He)*Rt,.1*w,-Qt*(.036+.023*W+.05*R)-bt*(.21*R+.095*He),Wt*Rt,Gt+Ii*.55,-Wt*bt+Ii);let[ei,Pi]=Sp(h,lt,Ht),Li=(ei-56)/96,Di=(104-Pi)/96,ni=(lt<4?Ht===0:Ht===1)?.119:0,gi=((c==="captain"?.42:.53)+.24*S)*rn+.027*S,ii=gi+.073*R+.075*S,Ui=vt*.51,si=Gt+Et+.011*He,bs=Nt*.52,Ms=Rt*(lt%2?.33:.52);z(es.arm+Ht,Li,Di,ni,-gi*Ms,0,gi*bt+.04*Qt*Rt,Ui,si,bs),z(es.hand+Ht,Li,Di,ni,-ii*Ms,0,ii*bt+.054*Qt*Rt,Ui,si+.02*S,bs)}let kt=P,Yt=.5-.12*(J.runMix||0);for(let Ht=0;Ht<2;Ht++){let Qt=Ht?1:-1,rn=(C+Ht*.5)%1,He=ts((rn-Yt)/(1-Yt),0,1),Ii=R*kt*(rn<Yt?Yt*.5-rn:-Yt*.5*Math.cos(Math.PI*He)),ei=(.112+.079*S)*R*Math.sin(Math.PI*He),Pi=Qt*Math.cos(lt*ir)*h.halfWidth,Li=-Qt*Math.sin(lt*ir)*.065,Di=H+Math.sin(M)*Ii+f*(Pi*Math.cos(ft)+Li*Math.sin(ft)),ni=tt+Math.cos(M)*Ii+f*(-Pi*Math.sin(ft)+Li*Math.cos(ft)),gi=yp(l.key,Di,ni,it),ii=ei+.024*xt*(Qt*w>0?1:0),Ui=(gi-it+ii)/f,si=Ii/f,bs=R*(.19*Math.sin(2*Math.PI*He)+.093*Math.sin(Math.PI*He));z(es.boot+Ht,Pi,.056,Li,bs*Rt,0,-bs*bt,bt*si,Ui,Rt*si);let Ms=.391+Gt-Ui,io=Math.max(.12,Math.hypot(Ms,si)),bl=Math.sqrt(Math.max(0,.21**2-(io*.5)**2)),sa=Math.min(c==="lu"?.128:.105,bl)*(.09+.91*R),ra=si*.5+Ms*sa/io;z(es.knee+Ht,0,.203,0,0,0,0,ra*bt,(Ui+Gt)*.5+si*sa/io,ra*Rt);let D=y[Ht];D.position.set(Di,gi+.013,ni),D.material.opacity=ts(1.06-3.35*ii,.21,.98),D.scale.set(.52+.29*Math.abs(bt),.41+.13*Math.abs(Rt),1),Object.assign(B[Ht],{x:Di,z:ni,floor:gi,lift:ii,planted:rn<Yt})}b.position.set(H,yp(l.key,H,tt,it)+.008,tt+.034),b.material.opacity=.85-.13*R*Math.abs(Lt)}function Y(J,ht){g.visible=b.visible=J,m.visible=J&&ht;for(let Tt of y)Tt.visible=J}return{update:G,display:Y,stats:()=>({visible:g.visible,position:g.position.toArray(),facing:vp(I),yaw:M,phase:C,weight:R,sprint:S,turn:w,feet:B,blink:u.value.w,cycle:P,stride:v.slice(14).map(J=>J.position.toArray()),bones:v.length,faces:g.geometry.index.count/3,depth:g.geometry.boundingBox.max.z-g.geometry.boundingBox.min.z})}}}var a2={quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var Ri=(...n)=>new k(...n),gu=pe.clamp;function c2(n){let e=new le,i=new Float32Array(380*3);for(let r=0;r<380;r++)i[r*3]=n.r()*30-15,i[r*3+1]=n.r()*10-1,i[r*3+2]=n.r()*31-21;e.setAttribute("position",new Se(i,3));let s=new Os(e,new hs({color:n.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:Jn,map:n.halo,depthWrite:!1}));n.scene.add(s),n.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function l2(n,t,e){let i=new al({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=lc;let s=e.quality!==!1,r=au(i,s),a=new We(30,16/9,.3,120),o=new Fo,l=wp(t),c=sp(t),h=new Map,f=Ri(),d=Ri(),u=null,p=new Map,x,g=18,m=!0,v=0,_=0,y=Ri(),b=Ri(),M=Ri(),I=0,R=0,S=0;function w(){u&&u.dispose();for(let H of h.values())H.dispose();h.clear(),u=null}function O(H,tt){let it=tt?"arena/"+tt:H,pt=h.get(it);if(h.delete(it),u&&h.set(u.id,u),h.size>2){let St=h.keys().next().value;h.get(St).dispose(),h.delete(St)}if(m=!0,_=S=0,pt){u=pt,p=u.actors,x=u.sun;return}p=new Map;let ot=new Ns;u=new fl(ot,t,H),u.id=it,u.pic=tt,u.battlefield=Jd[tt],u.reflect=s&&i.extensions.has("EXT_color_buffer_float");let[U,gt,rt,st,nt,Pt]=a2[H];ot.background=new Ft(U),ot.fog=new Us(U,H==="arena"?18.6:20.9,H==="arena"?34:H==="quay"?46:49),ot.add(new Uo(gt,rt,Pt)),x=new Br(st,nt),x.castShadow=!0;let lt=x.shadow;Object.assign(lt.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),lt.camera.updateProjectionMatrix(),lt.bias=-3e-4,lt.normalBias=.024,lt.mapSize.setScalar(s?2048:1024),ot.add(x,x.target),u.sun=x,u.actors=p,u.residents=c(u);let mt=new Br(H==="quay"?16774862:8964863,.49);mt.position.set(1,2,6),ot.add(mt),Wd(u,x,d),tp[H](u),qd(u),Qd(u),c2(u),u.finish(),H!=="arena"&&(u.reveal=new k,u.partner=new k,u.frame={value:0},u.flares=u.scene.children.filter(St=>St.isSprite),u.sunTime={value:0},u.baseLevel={value:0},u.gallery={value:0}),u.reveal&&u.scene.traverse(St=>{if(!St.isMesh||St.material.isShaderMaterial||St.material.transparent)return;let Lt=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(St.name);Lt&&(St.material.customProgramCacheKey=()=>St.name+"-patina"),St.material.onBeforeCompile=F=>{F.uniforms.partner={value:u.partner},F.uniforms.frame=u.frame,F.uniforms.traveller={value:u.reveal},F.uniforms.sunTime=u.sunTime,F.uniforms.baseLevel=u.baseLevel,F.uniforms.gallery=u.gallery,F.vertexShader=`varying vec3 sight, townPos;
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
          }`),St.name==="inlay"&&Nd(F,u),St.name==="basin"&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 pool=townPos.xz-vec2(0.,-11.04);
            float depth=length(pool);
            float crest=sin(35.*depth-3.12*sunTime+.73*sin(17.*pool.x+sunTime));
            float ripples=.5+.5*sin(pool.x*29.+sin(pool.y*25.+sunTime)*2.+sunTime*.76);
            float glints=pow(ripples,4.)*smoothstep(-.1,1.,crest);
            outgoingLight=outgoingLight*(.74+.16*crest)+vec3(.09,.41,.35)*glints+vec3(.01,.043,.045);
            #include <opaque_fragment>`)),Lt&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)),["quay","pass","lab","clock","customs"].includes(H)&&(F.fragmentShader=F.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`))}}),u.battlefield&&(u.sunTime=u.clock,Kd(u)),Xd(u),m=!0}function C(H,tt,it,pt,ot){(!u||u.key!==H||u.pic!==ot?.pic||s!==(e.quality!==!1))&&(s!==(e.quality!==!1)&&(w(),s=e.quality!==!1,r.dispose(),r=au(i,s)),O(H,ot?.pic));let U=H==="arena",gt=e.motion?1:0,rt=Be(tt.x),st=ke(tt.y),nt=wn(H,rt,st),Pt=["clock","customs","lab"].includes(H),lt=H==="quay"&&st>-7?Math.min(1,(st+7)*.24):0,mt=U?ap(ot,it,u.battlefield):null,St=U?Ri(mt.x,mt.y,0):Ri(rt*.91,nt+.62,st-1.27-lt*.93);if(!U){let at=tt.partnerPoint,$=!!at&&!!gt;if($){let Dt=Be(at.x),ft=ke(at.y);b.set(Dt,wn(H,Dt,ft)+.79,ft);let bt=rt-Dt,Rt=st-ft;R=-.142+gu((rt+Dt)*.5*.019,-.1,.18);let xt=Math.atan2(bt,Rt)-R,Et=Math.atan2(Math.sin(xt)*Math.sign(Math.cos(xt)),Math.abs(Math.cos(xt))),Gt=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(bt,Rt))));I=-Math.sign(Et||1)*Math.max(0,Gt-Math.abs(Et));let Bt=R+I,At=Math.cos(Bt),Wt=Math.sin(Bt);y.set((Dt+rt)*.5-.96*At+1.44*Wt,(nt+wn(H,Dt,ft))*.5+.67,(ft+st)*.5+.96*Wt+1.44*At)}_+=(Number($)-_)*(1-Math.exp(-($?5.8:7.2)*pt)),_<.001&&(_=0),S=gt?pe.damp(S,_,7.5,pt):0,!_&&S<.001&&(S=0),St.lerp(y,_)}d.lerp(St,U||m||!gt?1:1-Math.exp(-(_?13:7.8)*pt));let Lt=U?mt.distance:Pt?16.3:18.7+lt*2.36+Math.min(1.05,Math.max(0,nt)*.31),F=pe.lerp(Lt,11.18,_),E=pe.lerp(U?mt.angle:Pt?36.5:H==="pass"?36:34.4-lt*4.3,24.5,_)*Rd,W=-.142+gu(d.x*.019,-.1,.18)*gt;if(v=U?mt.yaw:pe.lerp(W,R+I,S),a.position.set(Math.sin(v)*Math.cos(E)*F,Math.sin(E)*F,Math.cos(v)*Math.cos(E)*F).add(d),a.lookAt(d),mt&&a.rotateZ(mt.roll),a.updateMatrixWorld(!0),g=U?F-mt.focus:-Ri(Be(tt.x),.74+wn(H,Be(tt.x),ke(tt.y)),ke(tt.y)).applyMatrix4(a.matrixWorldInverse).z,u.reveal&&(u.reveal.set(rt,nt+.83,st).applyMatrix4(a.matrixWorldInverse),u.partner.copy(_?b:Ri(rt,nt+.83,st)).applyMatrix4(a.matrixWorldInverse),u.frame.value=_,u.baseLevel.value=nt,u.sunTime.value=it,H==="quay")){let at=u.gallery;(m||st<-7.35||st>-7.02)&&(at.target=st<-7.2?1:0),at.phase=m||!gt?at.target:gu(at.phase+(at.target?1:-1)*pt/.29,0,1),at.value=pe.smoothstep(at.phase,0,1)}m=!1}function T(H,tt,it=0){let pt=Ri(Be(H),it+wn(u?.key,Be(H),ke(tt)),ke(tt)).project(a);return pt.z>1?{x:800+(Be(H)-d.x)*55,y:1480}:{x:800+pt.x*800,y:450-pt.y*450}}function A(H,tt){o.setFromCamera({x:H/800-1,y:1-tt/450},a);let{origin:it,direction:pt}=o.ray,ot=1/0;for(let U of en[u.key]?.tiles||[]){let gt=(U.end-U.h)/(U.b-U.n),rt=(U.h-it.y+(it.z-U.n)*gt)/(pt.y-pt.z*gt);if(rt<=0||rt>=ot)continue;let st=it.x+pt.x*rt,nt=it.z+pt.z*rt;st>=U.l&&st<=U.r&&nt>=U.n&&nt<=U.b&&(ot=rt)}return Number.isFinite(ot)||(ot=(d.y-.62-it.y)/pt.y),o.ray.at(ot,f),{x:f.x*90+800,y:f.z*49+530}}function L(H,tt){u.duel??=_p(u),u.duel.draw(H,tt,v,a)}function P(H,tt,it,pt,ot){let U=u.team[H]??=l(u,H);U.display(!0,!tt.slot),U.update(tt,v,it,pt,e.motion,ot)}let B=[],N=[],z=[],G=(H,tt,it)=>!z[H]||xn(u.key,z[H].x,z[H].z,tt,it);function Y(H,tt,it,pt,ot,U){let gt=Math.cos(pt),st=.86*(H?1:-1)*pe.smoothstep(Math.abs(gt),.77,1)*pe.clamp(U,0,1),nt=St=>xn(u.key,tt,it,tt+St,it)&&G(H,tt+St,it)&&xn(u.key,tt+St,it,tt+St,it+gt*Math.abs(St)*1.55);for(;Math.abs(st)>.08&&!nt(st);)st*=.65;Math.abs(st)<=.08&&(st=0);let Pt=N[H]??st,lt=ot*.68,mt=Pt+pe.clamp(st-Pt,-lt,lt);return mt&&!G(H,tt+mt,it)&&(mt=G(H,tt+Pt,it)?Pt:0),mt&&!xn(u.key,tt,it,tt+mt,it)&&(mt=0),N[H]=mt,tt+mt}function J(H,tt,it,pt,ot){let U=(mt,St,Lt)=>Math.hypot(mt-Lt.x,St-Lt.z),gt=ot.reduce((mt,St)=>U(tt,it,mt)<U(tt,it,St)?mt:St),rt=U(tt,it,gt),st=1.22;if(rt>=st)return B[H]=null,{x:tt,z:it};if(!B[H]){let mt=gt.heading,St=Math.sin(pt)-(mt==null?0:Math.sin(mt)),Lt=Math.cos(pt)-(mt==null?0:Math.cos(mt)),F=.8/Math.max(.01,Math.hypot(St,Lt)),E=Lt*F,W=-St*F,K=$=>xn(u.key,tt,it,tt+E*$,it+W*$)?U(tt+E*$,it+W*$,gt):-1,at=K(-1)>K(1)?-1:1;B[H]={dx:E*at,dz:W*at}}let{dx:nt,dz:Pt}=B[H],lt=.5+.5*Math.cos(dt*rt/st);for(let mt=0;mt<5;mt++,lt*=.6){let St=tt+lt*nt,Lt=it+lt*Pt;if(xn(u.key,tt,it,St,Lt)&&G(H,St,Lt)&&U(St,Lt,gt)>rt)return{x:St,z:Lt}}return{x:tt,z:it}}let ht=[],Tt=0;function Ct(H,tt,it,pt,ot){let U=H.followers||[];if(!U.length){ht=[],Tt=0;return}let gt=Be(H.x),rt=ke(H.y),st=ht[0],nt=st?Math.hypot(gt-st.x,rt-st.z):1/0,Pt=1.34;if(ot||nt>.8||pt>.4||Tt!==U.length){B.length=N.length=z.length=0,Tt=U.length,ot=!0,ht=[{x:gt,z:rt,d:0}];let St=H.heading||0;for(let Lt of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let F=St+Lt,E=Pt*U.length+.01,W=gt-Math.sin(F)*E,K=rt-Math.cos(F)*E;if(xn(u.key,gt,rt,W,K)){ht.push({x:W,z:K,d:E});break}}}else if(nt>1e-4){ht.unshift({x:gt,z:rt,d:0}),st.d=nt;let St=0;for(let Lt=1;Lt<ht.length;Lt++)if(St+=ht[Lt].d,St>3.5){ht.length=Lt+1;break}}if(H.partnerPoint)return;let lt=[{x:gt,z:rt,heading:H.heading},...tt.filter(St=>St.actor).map(St=>({x:Be(St.x),z:ke(St.y)}))],mt=rt;U.forEach((St,Lt)=>{let F=Pt*(Lt+1);for(let E=1;E<ht.length;E++){let W=ht[E],K=ht[E-1];if(W.d<F){F-=W.d;continue}let at=K.x+(W.x-K.x)*F/W.d,$=K.z+(W.z-K.z)*F/W.d,Dt=Math.atan2(K.x-W.x,K.z-W.z),ft=Y(Lt,at,$,Dt,nt,Math.abs(mt-$)/Pt);mt=$;let bt=J(Lt,ft,$,Dt,lt);bt.heading=Dt,z[Lt]=bt,lt.push(bt),P(St,{...H,...ms(bt.x,bt.z),slot:Lt+1,heading:Dt},it,pt,ot);return}})}function Z(H,tt,it,pt,ot){u.residents.hide();for(let U of tt){let gt=Be(U.x),rt=ke(U.y),st=wn(u.key,gt,rt);U.actor&&u.residents.draw(U,H,v,it,pt,e.motion)||U.actor&&(p.has(U.id)||p.set(U.id,dp(u,U.actor)),p.get(U.id).show(e.motion?it:0,v,{x:gt,y:st,z:rt,h:U.height/90,flip:U.actor==="bug"&&U.x>H.x+30}))}u.team??={};for(let U of Object.values(u.team))U.display(!1);P(H.leader||"lu",H,it,pt,ot),Ct(H,tt,it,pt,ot)}function j(H,tt,it,pt,ot,U=null){let gt=u;C(H,tt,pt,ot,U);for(let rt of p.values())rt.body.visible=rt.shadow.visible=!1;for(let rt of u.effects)rt(pt,tt,U,ot);if(_>.001&&u.flares)for(let rt of u.flares)M.copy(rt.position).applyMatrix4(a.matrixWorldInverse),Math.min(M.distanceTo(u.reveal),M.distanceTo(u.partner))>.62&&M.z>Math.min(u.partner.z,u.reveal.z)+.59&&(rt.material.opacity*=1-_*.97);U?L(U,pt):Z(tt,it,pt,ot,gt!==u),r.render(u.scene,a,g,e.dof===!1?0:1,u.sun,H,pt,u.battlefield?.haze)}return{paint:j,project:T,unproject:A,impactLabel:H=>u?.duel?.label(H),snapshot:H=>{u&&(r.present(),H.drawImage(n,0,0,H.canvas.width,H.canvas.height))},stats:()=>({gallery:u?.gallery?.value,combat:u?.duel?.stats(),field:u?.battlefield?.map,hero:u?.team?.lu?.stats(),people:{...u?.residents.stats(),...Object.fromEntries(Object.entries(u?.team||{}).filter(([H])=>H!=="lu").map(([H,tt])=>["party-"+H,tt.stats()]))},zoom:_,cache:[...h.keys()],map:u?.key,encounters:[...p.values()].filter(H=>H.body.visible).map(H=>H.stats()),meshes:u?.scene.children.length,geometries:i.info.memory.geometries,reflection:u?.scene.children.some(H=>H.isReflector),shadow:x?.shadow.map?.width,focus:g,eye:a.position.toArray()})}}return Ip(h2);})();
