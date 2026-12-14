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
var HD=(()=>{var Nc=Object.defineProperty;var wd=Object.getOwnPropertyDescriptor;var Td=Object.getOwnPropertyNames;var Ed=Object.prototype.hasOwnProperty;var Ad=(i,t)=>{for(var e in t)Nc(i,e,{get:t[e],enumerable:!0})},Cd=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Td(t))!Ed.call(i,s)&&s!==e&&Nc(i,s,{get:()=>t[s],enumerable:!(n=wd(t,s))||n.enumerable});return i};var Rd=i=>Cd(Nc({},"__esModule",{value:!0}),i);var Zx={};Ad(Zx,{X:()=>Se,Z:()=>Te,choreography:()=>nd,clear:()=>ai,create:()=>Yx,ground:()=>an,maps:()=>Tn,route:()=>Rh,sampleDuel:()=>id,screen:()=>oi,snap:()=>Ch,textures:()=>Ff,walkable:()=>ws});var Se=i=>(i-800)/90,Te=i=>(i-530)/49,oi=(i,t)=>({x:i*90+800,y:t*49+530}),me=(i,t,e,n,s=0,r="stone",o=s)=>({l:i,n:t,r:e,b:n,h:s,mat:r,end:o}),on=(i,t,e,n,s,r=0,o="brick")=>me(i,t,e,n,s,o,r),wh=()=>({tiles:[me(-6,-6,6,3,0,"walnut"),on(-1.65,3,1.65,5,0,-.9,"wood"),me(-4,5,4,8,-.9,"wood")],blocks:[[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),Tn={quay:{tiles:[me(-13,-3,13,5,0,"stone"),me(-2,5,2,10.6,0,"wood"),me(2,7.4,7.6,10.6,0,"wood"),me(-13,-5,-9,-3),me(9,-5,13,-3),on(-2.22,-8,2.22,-3,2.4),on(-12.7,-8,-9.25,-5,2.4),on(9.25,-8,12.7,-5,2.4),me(-13,-14,13,-8,2.4,"cobble"),on(-5.6,-17,-2.35,-14,3.9,2.4),me(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[me(-9.27,-4,9.27,4,0,"walnut"),on(-1.3,4,1.3,6.75,0,-1.4,"wood"),me(-9,6.75,8.75,11,-1.4,"walnut")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[me(-10,-3.38,10,3.38,0,"slate"),on(-10,3.38,-7.9,6.1,0,-1.5,"brass"),on(7.9,3.38,10,6.1,0,-1.5,"brass"),me(-10,6.1,10,9.4,-1.5,"wood"),me(-1.55,3.38,1.55,6.1,0,"slate",-1.5)],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[me(-12,-2,-5,8,0,"moss"),me(5,-2,12,8,0,"moss"),me(-5,4.55,5,7.22,0,"wood"),on(-10.8,-6,-7.5,-2,2.1,0,"moss"),on(6.72,-6,9.93,-2,2.1,0,"moss"),me(-12,-11,-4,-6,2.1,"moss"),me(4,-11.5,12,-6,2.1,"moss"),me(-4,-9.59,4,-6.44,2.1,"wood"),on(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),me(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[me(-9.7,0,9.7,8,0,"slate"),on(-2.95,-4,2.95,0,1.8,0),me(-8,-8,8,-4,1.8,"slate"),on(-5.96,-11,-3,-8,3.4,1.8),on(3,-11,5.96,-8,3.4,1.8),me(-7.2,-15.6,7.2,-11,3.4,"slate")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-1.78,-8,1.78,-6.9],[-2,-15.6,2,-14.5]]},clock:wh(),customs:wh()},Th=({l:i,n:t,r:e,b:n},s,r)=>s>=i-1e-7&&s<=e+1e-7&&r>=t-1e-7&&r<=n+1e-7,yo=(i,t)=>i.h+(i.end-i.h)*(t-i.n)/(i.b-i.n);function an(i,t,e){let n=Tn[i]?.tiles.find(s=>Th(s,t,e));return n?yo(n,e):0}function ws(i,t,e){let n=Tn[i];if(n.blocks.some(([s,r,o,a])=>t>=s-.21&&t<=o+.21&&e>=r-.21&&e<=a+.21))return!1;for(let[s,r]of Id)if(!n.tiles.some(o=>Th(o,t+s,e+r)))return!1;return!0}var Id=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],Eh={};for(let[i,t]of Object.entries(Tn)){let e=new Set,n=new Set;for(let{l:s,n:r,r:o,b:a}of t.tiles)for(let c of[-.25,0,.25])e.add(s+c),e.add(o+c),n.add(r+c),n.add(a+c);for(let[s,r,o,a]of t.blocks)e.add(s-.21),e.add(o+.21),n.add(r-.21),n.add(a+.21);Eh[i]=[[...e],[...n]]}function ai(i,t,e,n,s){if(!ws(i,n,s))return!1;let r=n-t,o=s-e,[a,c]=Eh[i],l=[0,1];if(r)for(let h of a){let u=(h-t)/r;u>0&&u<1&&l.push(u)}if(o)for(let h of c){let u=(h-e)/o;u>0&&u<1&&l.push(u)}l.sort((h,u)=>h-u);for(let h=1;h<l.length;h++){let u=(l[h-1]+l[h])*.5;if(!ws(i,t+r*u,e+o*u))return!1}return!0}var Fc=new Map,Pd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function Ah(i){if(Fc.has(i))return Fc.get(i);let t=[],e=new Map,n=(r,o)=>o*512+r,s=Tn[i].tiles;for(let r=Math.floor(Math.min(...s.map(o=>o.l))*4);r<=Math.max(...s.map(o=>o.r))*4;r++)for(let o=Math.floor(Math.min(...s.map(a=>a.n))*4);o<=Math.max(...s.map(a=>a.b))*4;o++)ws(i,r/4,o/4)&&(e.set(n(r,o),t.length),t.push({x:r/4,z:o/4,edges:[]}));for(let r of t)for(let[o,a]of Pd){let c=e.get(n(4*r.x+o,4*r.z+a));c!==void 0&&ai(i,r.x,r.z,t[c].x,t[c].z)&&r.edges.push([c,o*a?Math.SQRT2:1])}return Fc.set(i,t),t}function Bc(i,t,e){let n=1/0,s=0;for(let r=0;r<i.length;r++){let o=(i[r].x-t)**2+(i[r].z-e)**2;o<n&&(n=o,s=r)}return s}function Ch(i,t,e){if(ws(i,t,e))return oi(t,e);let n=Ah(i),s=n[Bc(n,t,e)];return oi(s.x,s.z)}function Rh(i,t,e){let n=Se(t.x),s=Te(t.y),r=Se(e.x),o=Te(e.y);if(ai(i,n,s,r,o))return[oi(r,o)];let a=Ah(i),c=Bc(a,n,s),l=Bc(a,r,o),h=new Int32Array(a.length).fill(-1),u=new Float64Array(a.length).fill(1/0),d=new Uint8Array(a.length),f=new Map([[c,0]]);for(u[c]=0;f.size;){let p,b=1/0;for(let[v,y]of f)y<b&&(p=v,b=y);if(p===l)break;f.delete(p),d[p]=1;for(let[v,y]of a[p].edges){let M=u[p]+y;d[v]||M>=u[v]||(u[v]=M,h[v]=p,f.set(v,M+Math.hypot(a[v].x-a[l].x,a[v].z-a[l].z)*4))}}if(!Number.isFinite(u[l]))return[];let m=[{x:r,z:o}];for(let p=l;p!==-1;p=h[p])m.push(a[p]);let x=[],g={x:n,z:s};for(;m.length;){let p=m.findIndex(b=>ai(i,g.x,g.z,b.x,b.z));if(p<0)return[];g=m[p],x.push(oi(g.x,g.z)),m.length=p}return x}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var fu=0,Sl=1,du=2;var wl=1,Ta=2,ti=3,mn=0,He=1,Ae=2,vi=0,qi=1,Ln=2,Tl=3,El=4,pu=5,Pi=100,mu=101,gu=102,xu=103,_u=104,vu=200,yu=201,Mu=202,bu=203,Zo=204,Jo=205,Su=206,wu=207,Tu=208,Eu=209,Au=210,Cu=211,Ru=212,Iu=213,Pu=214,Ea=0,Aa=1,Ca=2,Yi=3,Ra=4,Ia=5,ir=6,Pa=7,eo=0,Lu=1,Du=2,yi=0,Uu=1,Nu=2,Fu=3,Bu=4,Ou=5,ku=6,zu=7,dl="attached",Vu="detached",Al=300,os=301,as=302,La=303,Da=304,no=306,Gs=1e3,$n=1001,$o=1002,Ze=1003,Hu=1004;var io=1005;var gn=1006,Ua=1007;var Fi=1008;var _n=1009,Cl=1010,Rl=1011,sr=1012,Na=1013,Bi=1014,Dn=1015,ei=1016,Fa=1017,Ba=1018,rr=1020,Il=35902,Pl=35899,Ll=1021,Dl=1022,vn=1023,Ws=1026,or=1027,Oa=1028,ka=1029,Ul=1030,za=1031;var Va=1033,so=33776,ro=33777,oo=33778,ao=33779,Ha=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,Za=37496,Ja=37808,$a=37809,Ka=37810,ja=37811,Qa=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,oc=37819,ac=37820,cc=37821,lc=36492,hc=36494,uc=36495,fc=36283,dc=36284,pc=36285,mc=36286;var Br=2300,Ko=2301,Yo=2302,pl=2400,ml=2401,gl=2402;var Gu=3200,gc=3201;var xc=0,Wu=1,Mi="",nn="srgb",Zi="srgb-linear",Or="linear",ae="srgb";var Xi=7680;var xl=519,Xu=512,qu=513,Yu=514,Nl=515,Zu=516,Ju=517,$u=518,Ku=519,jo=35044,co=35048;var Fl="300 es",Vn=2e3,kr=2001;var gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,Dr=Math.PI/180,Xs=180/Math.PI;function Kn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function Bl(i,t){return(i%t+t)%t}function Ld(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Dd(i,t,e){return i!==t?(e-i)/(t-i):0}function Ur(i,t,e){return(1-e)*i+e*t}function Ud(i,t,e,n){return Ur(i,t,1-Math.exp(-e*n))}function Nd(i,t=1){return t-Math.abs(Bl(i,t*2)-t)}function Fd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Od(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kd(i,t){return i+Math.random()*(t-i)}function zd(i){return i*(.5-Math.random())}function Vd(i){i!==void 0&&(Ih=i);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hd(i){return i*Dr}function Gd(i){return i*Xs}function Wd(i){return(i&i-1)===0&&i!==0}function Xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je={DEG2RAD:Dr,RAD2DEG:Xs,generateUUID:Kn,clamp:jt,euclideanModulo:Bl,mapLinear:Ld,inverseLerp:Dd,lerp:Ur,damp:Ud,pingpong:Nd,smoothstep:Fd,smootherstep:Bd,randInt:Od,randFloat:kd,randFloatSpread:zd,seededRandom:Vd,degToRad:Hd,radToDeg:Gd,isPowerOfTwo:Wd,ceilPowerOfTwo:Xd,floorPowerOfTwo:qd,setQuaternionFromProperEuler:Yd,normalize:oe,denormalize:zn},Lt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],m=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=x;return}if(u!==x||c!==d||l!==f||h!==m){let g=1-a,p=c*d+l*f+h*m+u*x,b=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let M=Math.sqrt(v),w=Math.atan2(M,p*b);g=Math.sin(g*w)/M,a=Math.sin(a*w)/M}let y=a*b;if(c=c*g+d*y,l=l*g+f*y,h=h*g+m*y,u=u*g+x*y,g===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-a*f,t[e+2]=l*m+h*f+a*d-c*u,t[e+3]=h*m-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oc.copy(this).projectOnVector(t),this.sub(Oc)}reflect(t){return this.sub(Oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new O,Ph=new Hn,Zt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],x=s[0],g=s[3],p=s[6],b=s[1],v=s[4],y=s[7],M=s[2],w=s[5],R=s[8];return r[0]=o*x+a*b+c*M,r[3]=o*g+a*v+c*w,r[6]=o*p+a*y+c*R,r[1]=l*x+h*b+u*M,r[4]=l*g+h*v+u*w,r[7]=l*p+h*y+u*R,r[2]=d*x+f*b+m*M,r[5]=d*g+f*v+m*w,r[8]=d*p+f*y+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=e*u+n*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=f*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(kc.makeScale(t,e)),this}rotate(t){return this.premultiply(kc.makeRotation(-t)),this}translate(t,e){return this.premultiply(kc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},kc=new Zt;function Ol(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=zr("canvas");return i.style.display="block",i}var Lh={};function qs(i){i in Lh||(Lh[i]=!0,console.warn(i))}function Qu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Mi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:Or,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Dh,fromXYZ:Uh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}var ne=Zd();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,Qo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=zr("canvas")),Ts.width=t.width,Ts.height=t.height;let s=Ts.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=mi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(mi(e[n]/255)*255):e[n]=mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,Ys=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zc(s[o].image)):r.push(zc(s[o]))}else r=zc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $d=0,Vc=new O,ze=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=$n,s=$n,r=gn,o=Fi,a=vn,c=_n,l=i.DEFAULT_ANISOTROPY,h=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Kn(),this.name="",this.source=new Ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Vc).x}get height(){return this.source.getSize(Vc).y}get depth(){return this.source.getSize(Vc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gs:t.x=t.x-Math.floor(t.x);break;case $n:t.x=t.x<0?0:1;break;case $o:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gs:t.y=t.y-Math.floor(t.y);break;case $n:t.y=t.y<0?0:1;break;case $o:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Al;ze.DEFAULT_ANISOTROPY=1;var Kt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,M=(p+1)/2,w=(h+d)/4,R=(u+x)/4,P=(m+g)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=R/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=P/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=R/r,s=P/r),this.set(n,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ta=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new ze(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ys(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends ta{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ea=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(t.matrixWorld),this.union(Mo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),bo.subVectors(this.max,Sr),Es.subVectors(t.a,Sr),As.subVectors(t.b,Sr),Cs.subVectors(t.c,Sr),Ti.subVectors(As,Es),Ei.subVectors(Cs,As),Vi.subVectors(Es,Cs);let e=[0,-Ti.z,Ti.y,0,-Ei.z,Ei.y,0,-Vi.z,Vi.y,Ti.z,0,-Ti.x,Ei.z,0,-Ei.x,Vi.z,0,-Vi.x,-Ti.y,Ti.x,0,-Ei.y,Ei.x,0,-Vi.y,Vi.x,0];return!Hc(e,Es,As,Cs,bo)||(e=[1,0,0,0,1,0,0,0,1],!Hc(e,Es,As,Cs,bo))?!1:(So.crossVectors(Ti,Ei),e=[So.x,So.y,So.z],Hc(e,Es,As,Cs,bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ci=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,Mo=new Gn,Es=new O,As=new O,Cs=new O,Ti=new O,Ei=new O,Vi=new O,Sr=new O,bo=new O,So=new O,Hi=new O;function Hc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hi.fromArray(i,r);let a=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),c=t.dot(Hi),l=e.dot(Hi),h=n.dot(Hi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Kd=new Gn,wr=new O,Gc=new O,Wn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);let e=wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(Gc)),this.expandByPoint(wr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},li=new O,Wc=new O,wo=new O,Ai=new O,Xc=new O,To=new O,qc=new O,Ji=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Wc.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Ai.dot(this.direction),c=-Ai.dot(wo),l=Ai.lengthSq(),h=Math.abs(1-o*o),u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(wo,d),f}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Xc.subVectors(e,t),To.subVectors(n,t),qc.crossVectors(Xc,To);let o=this.direction.dot(qc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);let c=a*this.direction.dot(To.crossVectors(Ai,To));if(c<0)return null;let l=a*this.direction.dot(Xc.cross(Ai));if(l<0||c+l>o)return null;let h=-a*Ai.dot(qc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,m,x,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-x*l,e[9]=-a*c,e[2]=x-d*l,e[6]=m+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d+x*a,e[4]=m*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=x+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,x=l*u;e[0]=d-x*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+x,e[1]=c*u,e[5]=x*l+d,e[9]=f*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-d*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-x*u}else if(t.order==="XZY"){let d=o*c,f=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+x,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jd,t,Qd)}lookAt(t,e,n){let s=this.elements;return dn.subVectors(t,e),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ci.crossVectors(n,dn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ci.crossVectors(n,dn)),Ci.normalize(),Eo.crossVectors(dn,Ci),s[0]=Ci.x,s[4]=Eo.x,s[8]=dn.x,s[1]=Ci.y,s[5]=Eo.y,s[9]=dn.y,s[2]=Ci.z,s[6]=Eo.z,s[10]=dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],x=n[6],g=n[10],p=n[14],b=n[3],v=n[7],y=n[11],M=n[15],w=s[0],R=s[4],P=s[8],_=s[12],S=s[1],D=s[5],F=s[9],A=s[13],E=s[2],L=s[6],C=s[10],k=s[14],B=s[3],z=s[7],H=s[11],J=s[15];return r[0]=o*w+a*S+c*E+l*B,r[4]=o*R+a*D+c*L+l*z,r[8]=o*P+a*F+c*C+l*H,r[12]=o*_+a*A+c*k+l*J,r[1]=h*w+u*S+d*E+f*B,r[5]=h*R+u*D+d*L+f*z,r[9]=h*P+u*F+d*C+f*H,r[13]=h*_+u*A+d*k+f*J,r[2]=m*w+x*S+g*E+p*B,r[6]=m*R+x*D+g*L+p*z,r[10]=m*P+x*F+g*C+p*H,r[14]=m*_+x*A+g*k+p*J,r[3]=b*w+v*S+y*E+M*B,r[7]=b*R+v*D+y*L+M*z,r[11]=b*P+v*F+y*C+M*H,r[15]=b*_+v*A+y*k+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+g*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],x=t[13],g=t[14],p=t[15],b=u*g*l-x*d*l+x*c*f-a*g*f-u*c*p+a*d*p,v=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,y=h*x*l-m*u*l+m*a*f-o*x*f-h*a*p+o*u*p,M=m*u*c-h*x*c-m*a*d+o*x*d+h*a*g-o*u*g,w=e*b+n*v+s*y+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=b*R,t[1]=(x*d*r-u*g*r-x*s*f+n*g*f+u*s*p-n*d*p)*R,t[2]=(a*g*r-x*c*r+x*s*l-n*g*l-a*s*p+n*c*p)*R,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*R,t[4]=v*R,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*R,t[6]=(m*c*r-o*g*r-m*s*l+e*g*l+o*s*p-e*c*p)*R,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*R,t[8]=y*R,t[9]=(m*u*r-h*x*r-m*n*f+e*x*f+h*n*p-e*u*p)*R,t[10]=(o*x*r-m*a*r+m*n*l-e*x*l-o*n*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*R,t[12]=M*R,t[13]=(h*x*s-m*u*s+m*n*d-e*x*d-h*n*g+e*u*g)*R,t[14]=(m*a*s-o*x*s-m*n*c+e*x*c+o*n*g-e*a*g)*R,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,x=o*h,g=o*u,p=a*u,b=c*l,v=c*h,y=c*u,M=n.x,w=n.y,R=n.z;return s[0]=(1-(x+p))*M,s[1]=(f+y)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(f-y)*w,s[5]=(1-(d+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+v)*R,s[9]=(g-b)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Rs.set(s[0],s[1],s[2]).length(),o=Rs.set(s[4],s[5],s[6]).length(),a=Rs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],On.copy(this);let l=1/r,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,e.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Vn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===kr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Vn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Vn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===kr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Rs=new O,On=new qt,jd=new O(0,0,0),Qd=new O(1,1,1),Ci=new O,Eo=new O,dn=new O,Nh=new qt,Fh=new Hn,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Zs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},tp=0,Bh=new O,Is=new Hn,hi=new qt,Ao=new O,Tr=new O,ep=new O,np=new Hn,Oh=new O(1,0,0),kh=new O(0,1,0),zh=new O(0,0,1),Vh={type:"added"},ip={type:"removed"},Ps={type:"childadded",child:null},Yc={type:"childremoved",child:null},ye=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new ln,n=new Hn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Zt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(Oh,t)}rotateY(t){return this.rotateOnAxis(kh,t)}rotateZ(t){return this.rotateOnAxis(zh,t)}translateOnAxis(t,e){return Bh.copy(t).applyQuaternion(this.quaternion),this.position.add(Bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oh,t)}translateY(t){return this.translateOnAxis(kh,t)}translateZ(t){return this.translateOnAxis(zh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Tr,Ao,this.up):hi.lookAt(Ao,Tr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vh),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,np,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ye.DEFAULT_UP=new O(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=new O,ui=new O,Zc=new O,fi=new O,Ls=new O,Ds=new O,Hh=new O,Jc=new O,$c=new O,Kc=new O,jc=new Kt,Qc=new Kt,tl=new Kt,di=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ui.subVectors(n,e),Zc.subVectors(t,e);let o=kn.dot(kn),a=kn.dot(ui),c=kn.dot(Zc),l=ui.dot(ui),h=ui.dot(Zc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return jc.setScalar(0),Qc.setScalar(0),tl.setScalar(0),jc.fromBufferAttribute(t,e),Qc.fromBufferAttribute(t,n),tl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Qc,r.y),o.addScaledVector(tl,r.z),o}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ui.subVectors(t,e),kn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),kn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,n),Ds.subVectors(r,n),Jc.subVectors(t,n);let c=Ls.dot(Jc),l=Ds.dot(Jc);if(c<=0&&l<=0)return e.copy(n);$c.subVectors(t,s);let h=Ls.dot($c),u=Ds.dot($c);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ls,o);Kc.subVectors(t,r);let f=Ls.dot(Kc),m=Ds.dot(Kc);if(m>=0&&f<=m)return e.copy(r);let x=f*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(Ds,a);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Hh.subVectors(r,s),a=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Hh,a);let p=1/(g+x+d);return o=x*p,a=d*p,e.copy(n).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Co={h:0,s:0,l:0};function el(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Bl(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=el(o,r,t+1/3),this.g=el(o,r,t),this.b=el(o,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=mi(t.r),this.g=mi(t.g),this.b=mi(t.b),this}copyLinearToSRGB(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ne.workingToColorSpace(Ye.copy(this),t),Math.round(jt(Ye.r*255,0,255))*65536+Math.round(jt(Ye.g*255,0,255))*256+Math.round(jt(Ye.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Ye.copy(this),e);let n=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=nn){ne.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,n=Ye.g,s=Ye.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Co);let n=Ur(Ri.h,Co.h,e),s=Ur(Ri.s,Co.s,e),r=Ur(Ri.l,Co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Ot;Ot.NAMES=tf;var sp=0,Xn=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Kn(),this.name="",this.type="Material",this.blending=qi,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zo,this.blendDst=Jo,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=Yi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zo&&(n.blendSrc=this.blendSrc),this.blendDst!==Jo&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Yi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ve=class extends Xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ee=new O,Ro=new Lt,rp=0,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=jo,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ro.fromBufferAttribute(this,e),Ro.applyMatrix3(t),this.setXY(e,Ro.x,Ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==jo&&(t.usage=this.usage),t}};var $i=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},op=0,En=new qt,nl=new ye,Us=new O,pn=new Gn,Er=new Gn,Fe=new O,ce=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ol(t)?Hr:$i)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(pn.min,Er.min),pn.expandByPoint(Fe),Fe.addVectors(pn.max,Er.max),pn.expandByPoint(Fe)):(pn.expandByPoint(Er.min),pn.expandByPoint(Er.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(Us.fromBufferAttribute(t,l),Fe.add(Us)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let P=0;P<n.count;P++)a[P]=new O,c[P]=new O;let l=new O,h=new O,u=new O,d=new Lt,f=new Lt,m=new Lt,x=new O,g=new O;function p(P,_,S){l.fromBufferAttribute(n,P),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(D),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(D),a[P].add(x),a[_].add(x),a[S].add(x),c[P].add(g),c[_].add(g),c[S].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,_=b.length;P<_;++P){let S=b[P],D=S.start,F=S.count;for(let A=D,E=D+F;A<E;A+=3)p(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new O,y=new O,M=new O,w=new O;function R(P){M.fromBufferAttribute(s,P),w.copy(M);let _=a[P];v.copy(_),v.sub(M.multiplyScalar(M.dot(_))).normalize(),y.crossVectors(w,_);let D=y.dot(c[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,D)}for(let P=0,_=b.length;P<_;++P){let S=b[P],D=S.start,F=S.count;for(let A=D,E=D+F;A<E;A+=3)R(t.getX(A+0)),R(t.getX(A+1)),R(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new xe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=new qt,Gi=new Ji,Io=new Wn,Wh=new O,Po=new O,Lo=new O,Do=new O,il=new O,Uo=new O,Xh=new O,No=new O,Me=class extends ye{constructor(t=new ce,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Uo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(il.fromBufferAttribute(u,t),o?Uo.addScaledVector(il,h):Uo.addScaledVector(il.sub(e),h))}e.add(Uo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Io.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Io,Wh)===null||Gi.origin.distanceToSquared(Wh)>(t.far-t.near)**2))&&(Gh.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,M=v;y<M;y+=3){let w=a.getX(y),R=a.getX(y+1),P=a.getX(y+2);s=Fo(this,p,t,n,l,h,u,w,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=a.getX(g),v=a.getX(g+1),y=a.getX(g+2);s=Fo(this,o,t,n,l,h,u,b,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=b,M=v;y<M;y+=3){let w=y,R=y+1,P=y+2;s=Fo(this,p,t,n,l,h,u,w,R,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=m,p=x;g<p;g+=3){let b=g,v=g+1,y=g+2;s=Fo(this,o,t,n,l,h,u,b,v,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ap(i,t,e,n,s,r,o,a){let c;if(t.side===He?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===mn,a),c===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(No);return l<e.near||l>e.far?null:{distance:l,point:No.clone(),object:i}}function Fo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Po),i.getVertexPosition(c,Lo),i.getVertexPosition(l,Do);let h=ap(i,t,e,n,Po,Lo,Do,Xh);if(h){let u=new O;di.getBarycoord(Xh,Po,Lo,Do,u),s&&(h.uv=di.getInterpolatedAttribute(s,a,c,l,u,new Lt)),r&&(h.uv1=di.getInterpolatedAttribute(r,a,c,l,u,new Lt)),o&&(h.normal=di.getInterpolatedAttribute(o,a,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new O,materialIndex:0};di.getNormal(Po,Lo,Do,d.normal),h.face=d,h.barycoord=u}return h}var Ie=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function m(x,g,p,b,v,y,M,w,R,P,_){let S=y/R,D=M/P,F=y/2,A=M/2,E=w/2,L=R+1,C=P+1,k=0,B=0,z=new O;for(let H=0;H<C;H++){let J=H*D-A;for(let _t=0;_t<L;_t++){let Z=_t*S-F;z[x]=Z*b,z[g]=J*v,z[p]=E,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[p]=w>0?1:-1,h.push(z.x,z.y,z.z),u.push(_t/R),u.push(1-H/P),k+=1}}for(let H=0;H<P;H++)for(let J=0;J<R;J++){let _t=d+J+L*H,Z=d+J+L*(H+1),ht=d+(J+1)+L*(H+1),lt=d+(J+1)+L*H;c.push(_t,Z,lt),c.push(Z,ht,lt),B+=6}a.addGroup(f,B,_),f+=B,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function cp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var _c={clone:cs,merge:$e},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pe=class extends Xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=cp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Gr=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ii=new O,qh=new Lt,Yh=new Lt,Re=class extends Gr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-t/Ii.z)}getViewSize(t,e){return this.getViewBounds(t,qh,Yh),e.subVectors(Yh,qh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Fs=1,na=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Re(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Re(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let o=new Re(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let a=new Re(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let c=new Re(Ns,Fs,t,e);c.layers=this.layers,this.add(c);let l=new Re(Ns,Fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Wr=class extends ze{constructor(t=[],e=os,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ia=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ie(5,5,5),r=new Pe({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:vi});r.uniforms.tEquirect.value=e;let o=new Me(s,r),a=e.minFilter;return e.minFilter===Fi&&(e.minFilter=gn),new na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},pi=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},up={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(up)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Ki=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=jo,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},en=new O,$s=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=zn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Li=class extends Xn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bs,Ar=new O,Os=new O,ks=new O,zs=new Lt,Cr=new Lt,ef=new qt,Bo=new O,Rr=new O,Oo=new O,Zh=new Lt,sl=new Lt,Jh=new Lt,Qi=class extends ye{constructor(t=new Li){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Xr(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new $s(n,3,0,!1)),Bs.setAttribute("uv",new $s(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new Lt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-ks.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;ko(Bo.set(-.5,-.5,0),ks,o,Os,s,r),ko(Rr.set(.5,-.5,0),ks,o,Os,s,r),ko(Oo.set(.5,.5,0),ks,o,Os,s,r),Zh.set(0,0),sl.set(1,0),Jh.set(1,1);let a=t.ray.intersectTriangle(Bo,Rr,Oo,!1,Ar);if(a===null&&(ko(Rr.set(-.5,.5,0),ks,o,Os,s,r),sl.set(0,1),a=t.ray.intersectTriangle(Bo,Oo,Rr,!1,Ar),a===null))return;let c=t.ray.origin.distanceTo(Ar);c<t.near||c>t.far||e.push({distance:c,point:Ar.clone(),uv:di.getInterpolation(Ar,Bo,Rr,Oo,Zh,sl,Jh,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ko(i,t,e,n,s,r){zs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Cr.x=r*zs.x-s*zs.y,Cr.y=s*zs.x+r*zs.y):Cr.copy(zs),i.copy(t),i.x+=Cr.x,i.y+=Cr.y,i.applyMatrix4(ef)}var $h=new O,Kh=new Kt,jh=new Kt,fp=new O,Qh=new qt,zo=new O,rl=new Wn,tu=new qt,ol=new Ji,jn=class extends Me{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dl,this.bindMatrix=new qt,this.bindMatrixInverse=new qt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Gn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zo),this.boundingBox.expandByPoint(zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,zo),this.boundingSphere.expandByPoint(zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(s),t.ray.intersectsSphere(rl)!==!1&&(tu.copy(s).invert(),ol.copy(t.ray).applyMatrix4(tu),!(this.boundingBox!==null&&ol.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ol)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Kt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Vu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Kh.fromBufferAttribute(s.attributes.skinIndex,t),jh.fromBufferAttribute(s.attributes.skinWeight,t),$h.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=jh.getComponent(r);if(o!==0){let a=Kh.getComponent(r);Qh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(fp.copy($h).applyMatrix4(Qh),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Be=class extends ye{constructor(){super(),this.isBone=!0,this.type="Bone"}},qr=class extends ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ze,h=Ze,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eu=new qt,dp=new qt,xi=class i{constructor(t=[],e=[]){this.uuid=Kn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new qt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new qt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:dp;eu.multiplyMatrices(a,e[r]),eu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new qr(e,t,t,vn,Dn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Be),this.bones.push(o),this.boneInverses.push(new qt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Ks=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new qt,nu=new qt,Vo=[],iu=new Gn,pp=new qt,Ir=new Me,Pr=new Wn,ts=class extends Me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),iu.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(iu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Pr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Pr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),t.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),nu.multiplyMatrices(n,Vs),Ir.matrixWorld=nu,Ir.raycast(t,Vo);for(let o=0,a=Vo.length;o<a;o++){let c=Vo[o];c.instanceId=r,c.object=this,e.push(c)}Vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,Oa,Dn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},al=new O,mp=new O,gp=new Zt,An=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=al.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Wn,xp=new Lt(.5,.5),Ho=new O,js=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],x=r[9],g=r[10],p=r[11],b=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-o,f-h,p-m,M-b).normalize(),s[1].setComponents(l+o,f+h,p+m,M+b).normalize(),s[2].setComponents(l+a,f+u,p+x,M+v).normalize(),s[3].setComponents(l-a,f-u,p-x,M-v).normalize(),n)s[4].setComponents(c,d,g,y).normalize(),s[5].setComponents(l-c,f-d,p-g,M-y).normalize();else if(s[4].setComponents(l-c,f-d,p-g,M-y).normalize(),e===Vn)s[5].setComponents(l+c,f+d,p+g,M+y).normalize();else if(e===kr)s[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(t){Wi.center.set(0,0,0);let e=xp.distanceTo(t.center);return Wi.radius=.7071067811865476+e,Wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ho.x=s.normal.x>0?t.max.x:t.min.x,Ho.y=s.normal.y>0?t.max.y:t.min.y,Ho.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Di=class extends Xn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},su=new qt,_l=new Ji,Go=new Wn,Wo=new O,es=class extends ye{constructor(t=new ce,e=new Di){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(s),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;su.copy(s).invert(),_l.copy(t.ray).applyMatrix4(su);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,x=f;m<x;m++){let g=l.getX(m);Wo.fromBufferAttribute(u,g),ru(Wo,g,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,x=f;m<x;m++)Wo.fromBufferAttribute(u,m),ru(Wo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ru(i,t,e,n,s,r,o){let a=_l.distanceSqToPoint(i);if(a<e){let c=new O;_l.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yr=class extends ze{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ns=class extends ze{constructor(t,e,n=Bi,s,r,o,a=Ze,c=Ze,l,h=Ws,u=1){if(h!==Ws&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zr=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Cn=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new O,h=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_i=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,x=[],g=n/2,p=0;b(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function b(){let y=new O,M=new O,w=0,R=(e-t)/n;for(let P=0;P<=r;P++){let _=[],S=P/r,D=S*(e-t)+t;for(let F=0;F<=s;F++){let A=F/s,E=A*c+a,L=Math.sin(E),C=Math.cos(E);M.x=D*L,M.y=-S*n+g,M.z=D*C,u.push(M.x,M.y,M.z),y.set(L,R,C).normalize(),d.push(y.x,y.y,y.z),f.push(A,1-S),_.push(m++)}x.push(_)}for(let P=0;P<s;P++)for(let _=0;_<r;_++){let S=x[_][P],D=x[_+1][P],F=x[_+1][P+1],A=x[_][P+1];(t>0||_!==0)&&(h.push(S,D,A),w+=3),(e>0||_!==r-1)&&(h.push(D,F,A),w+=3)}l.addGroup(p,w,0),p+=w}function v(y){let M=m,w=new Lt,R=new O,P=0,_=y===!0?t:e,S=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;let D=m;for(let F=0;F<=s;F++){let E=F/s*c+a,L=Math.cos(E),C=Math.sin(E);R.x=_*C,R.y=g*S,R.z=_*L,u.push(R.x,R.y,R.z),d.push(0,S,0),w.x=L*.5+.5,w.y=C*.5*S+.5,f.push(w.x,w.y),m++}for(let F=0;F<s;F++){let A=M+F,E=D+F;y===!0?h.push(E,E+1,A):h.push(E+1,E,A),P+=3}l.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let v=new O,y=new O,M=new O;for(let w=0;w<e.length;w+=3)f(e[w+0],v),f(e[w+1],y),f(e[w+2],M),c(v,y,M,b)}function c(b,v,y,M){let w=M+1,R=[];for(let P=0;P<=w;P++){R[P]=[];let _=b.clone().lerp(y,P/w),S=v.clone().lerp(y,P/w),D=w-P;for(let F=0;F<=D;F++)F===0&&P===w?R[P][F]=_:R[P][F]=_.clone().lerp(S,F/D)}for(let P=0;P<w;P++)for(let _=0;_<2*(w-P)-1;_++){let S=Math.floor(_/2);_%2===0?(d(R[P][S+1]),d(R[P+1][S]),d(R[P][S])):(d(R[P][S+1]),d(R[P+1][S+1]),d(R[P+1][S]))}}function l(b){let v=new O;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(b),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let b=new O;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let y=g(b)/2/Math.PI+.5,M=p(b)/Math.PI+.5;o.push(y,1-M)}m(),u()}function u(){for(let b=0;b<o.length;b+=6){let v=o[b+0],y=o[b+2],M=o[b+4],w=Math.max(v,y,M),R=Math.min(v,y,M);w>.9&&R<.1&&(v<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),M<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,v){let y=b*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let b=new O,v=new O,y=new O,M=new O,w=new Lt,R=new Lt,P=new Lt;for(let _=0,S=0;_<r.length;_+=9,S+=6){b.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),w.set(o[S+0],o[S+1]),R.set(o[S+2],o[S+3]),P.set(o[S+4],o[S+5]),M.copy(b).add(v).add(y).divideScalar(3);let D=g(M);x(w,S+0,b,D),x(R,S+2,v,D),x(P,S+4,y,D)}}function x(b,v,y,M){M<0&&b.x===1&&(o[v]=b.x-1),y.x===0&&y.z===0&&(o[v]=M/2/Math.PI+.5)}function g(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Lt:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],o=[],a=new O,c=new qt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(jt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(jt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Jr=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ra=class extends Jr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Xo=new O,cl=new zl,ll=new zl,hl=new zl,oa=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Xo.subVectors(s[0],s[1]).add(s[0]),l=Xo);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Xo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Xo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),cl.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,x,g),ll.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,x,g),hl.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(cl.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ll.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),hl.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(cl.calc(c),ll.calc(c),hl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ou(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function _p(i,t){let e=1-i;return e*e*t}function vp(i,t){return 2*(1-i)*i*t}function yp(i,t){return i*i*t}function Nr(i,t,e,n){return _p(i,t)+vp(i,e)+yp(i,n)}function Mp(i,t){let e=1-i;return e*e*e*t}function bp(i,t){let e=1-i;return 3*e*e*i*t}function Sp(i,t){return 3*(1-i)*i*i*t}function wp(i,t){return i*i*i*t}function Fr(i,t,e,n,s){return Mp(i,t)+bp(i,e)+Sp(i,n)+wp(i,s)}var aa=class extends Rn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ca=class extends Rn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(t,s.x,r.x,o.x,a.x),Fr(t,s.y,r.y,o.y,a.y),Fr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},la=class extends Rn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ha=class extends Rn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Rn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(t,s.x,r.x,o.x),Nr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},is=class extends Rn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(t,s.x,r.x,o.x),Nr(t,s.y,r.y,o.y),Nr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(ou(a,c.x,l.x,h.x,u.x),ou(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Tp=Object.freeze({__proto__:null,ArcCurve:ra,CatmullRomCurve3:oa,CubicBezierCurve:aa,CubicBezierCurve3:ca,EllipseCurve:Jr,LineCurve:la,LineCurve3:ha,QuadraticBezierCurve:ua,QuadraticBezierCurve3:is,SplineCurve:fa});var In=class i extends sa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},hn=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let b=p*d-o;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-b,0),x.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let v=b+l*p,y=b+l*(p+1),M=b+1+l*(p+1),w=b+1+l*p;f.push(v,y,w),f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Qs=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new O,d=new O,f=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let b=[],v=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let w=M/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(w+y,1-v),b.push(l++)}h.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let v=h[p][b+1],y=h[p][b],M=h[p+1][b],w=h[p+1][b+1];(p!==0||o>0)&&f.push(v,y,w),(p!==n-1||c<Math.PI)&&f.push(y,M,w)}this.setIndex(f),this.setAttribute("position",new te(m,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qn=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new O,u=new O,d=new O;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let x=m/s*r,g=f/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let x=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;o.push(x,g,b),o.push(g,p,b)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $r=class i extends ce{constructor(t=new is(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,c=new O,l=new Lt,h=new O,u=[],d=[],f=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),b(),p()}function g(v){h=t.getPointAt(v/e,h);let y=o.normals[v],M=o.binormals[v];for(let w=0;w<=s;w++){let R=w/s*Math.PI*2,P=Math.sin(R),_=-Math.cos(R);c.x=_*y.x+P*M.x,c.y=_*y.y+P*M.y,c.z=_*y.z+P*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),w=(s+1)*v+(y-1),R=(s+1)*v+y,P=(s+1)*(v-1)+y;m.push(M,w,P),m.push(w,R,P)}}function b(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Tp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pn=class extends Xn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oe=class extends Xn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xc,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tr=class extends Xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},da=class extends Xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function qo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},pa=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ml:r=t,a=2*e-n;break;case gl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ml:o=t,c=2*n-e;break;case gl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,b=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,v=(-1-f)*g+(1.5+f)*x+.5*m,y=f*g-f*x;for(let M=0;M!==a;++M)r[M]=p*o[h+M]+b*o[l+M]+v*o[c+M]+y*o[u+M];return r}},ma=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},ga=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qo(e,this.TimeBufferType),this.values=qo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qo(t.times,Array),values:qo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ma(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pa(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Br:e=this.InterpolantFactoryMethodDiscrete;break;case Ko:e=this.InterpolantFactoryMethodLinear;break;case Yo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return Ko;case this.InterpolantFactoryMethodSmooth:return Yo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ep(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[d+m]||x!==e[f+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};xn.prototype.ValueTypeName="";xn.prototype.TimeBufferType=Float32Array;xn.prototype.ValueBufferType=Float32Array;xn.prototype.DefaultInterpolation=Ko;var Ui=class extends xn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Br;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};xa.prototype.ValueTypeName="color";var _a=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};_a.prototype.ValueTypeName="number";var va=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Hn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Kr=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};Kr.prototype.ValueTypeName="quaternion";Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends xn{constructor(t,e,n){super(t,e,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=Br;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var ya=class extends xn{constructor(t,e,n,s){super(t,e,n,s)}};ya.prototype.ValueTypeName="vector";var Ma=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nf=new Ma,ba=class{constructor(t){this.manager=t!==void 0?t:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ba.DEFAULT_MATERIAL_NAME="__DEFAULT";var er=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},jr=class extends er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ul=new qt,au=new O,cu=new O,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),cu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cu),e.updateMatrixWorld(),ul.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ul,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ul)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var lu=new qt,Lr=new O,fl=new O,vl=class extends Sa{constructor(){super(new Re(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Lr),fl.copy(n.position),fl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(fl),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),lu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(lu,n.coordinateSystem,n.reversedDepth)}},Qr=class extends er{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},rs=class extends Gr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yl=class extends Sa{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wa=class extends Re{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Vl="\\[\\]\\.:\\/",Ap=new RegExp("["+Vl+"]","g"),Hl="[^"+Vl+"]",Cp="[^"+Vl.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Ip=/(WCOD+)?/.source.replace("WCOD",Cp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Dp=new RegExp("^"+Rp+Ip+Pp+Lp+"$"),Up=["material","materials","bones","map"],Ml=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Ml;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Kx=new Float32Array(1);var hu=new qt,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Ji(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(t,e=!0,n=[]){return bl(t,this,n,e),n.sort(uu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)bl(t[s],this,n,e);return n.sort(uu),n}};function uu(i,t){return i.distance-t.distance}function bl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)bl(r[o],t,e,!0)}}function Gl(i,t,e,n){let s=Np(n);switch(e){case Ll:return i*t;case Oa:return i*t/s.components*s.byteLength;case ka:return i*t/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case za:return i*t*2/s.components*s.byteLength;case Dl:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Va:return i*t*4/s.components*s.byteLength;case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ka:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ja:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Np(i){switch(i){case _n:case Cl:return{byteLength:1,components:1};case sr:case Rl:case ei:return{byteLength:2,components:1};case Fa:case Ba:return{byteLength:2,components:4};case Bi:case Na:case Dn:return{byteLength:4,components:1};case Il:case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Af(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function zp(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],x=u[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let x=u[f];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Vp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yp=`#ifdef USE_AOMAP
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
#endif`,Zp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,om=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fm=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",_m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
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
#endif`,ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Am=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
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
}`,Rm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lm=`uniform bool receiveShadow;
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
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Om=`PhysicalMaterial material;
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
#endif`,km=`struct PhysicalMaterial {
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
}`,zm=`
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
#endif`,Vm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$m=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,C0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,I0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,Y0=`#if DEPTH_PACKING == 3200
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
}`,Z0=`#define DISTANCE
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
}`,J0=`#define DISTANCE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,tg=`#include <common>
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
}`,eg=`uniform vec3 diffuse;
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
}`,ng=`#define LAMBERT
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
}`,ig=`#define LAMBERT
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
}`,sg=`#define MATCAP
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
}`,rg=`#define MATCAP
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
}`,og=`#define NORMAL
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
}`,ag=`#define NORMAL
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
}`,cg=`#define PHONG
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
}`,lg=`#define PHONG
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
}`,hg=`#define STANDARD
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
}`,ug=`#define STANDARD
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
}`,fg=`#define TOON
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
}`,dg=`#define TOON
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
}`,pg=`uniform float size;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 color;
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
}`,_g=`uniform float rotation;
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
}`,vg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:Vp,alphahash_pars_fragment:Hp,alphamap_fragment:Gp,alphamap_pars_fragment:Wp,alphatest_fragment:Xp,alphatest_pars_fragment:qp,aomap_fragment:Yp,aomap_pars_fragment:Zp,batching_pars_vertex:Jp,batching_vertex:$p,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Qp,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:nm,clipping_planes_pars_fragment:im,clipping_planes_pars_vertex:sm,clipping_planes_vertex:rm,color_fragment:om,color_pars_fragment:am,color_pars_vertex:cm,color_vertex:lm,common:hm,cube_uv_reflection_fragment:um,defaultnormal_vertex:fm,displacementmap_pars_vertex:dm,displacementmap_vertex:pm,emissivemap_fragment:mm,emissivemap_pars_fragment:gm,colorspace_fragment:xm,colorspace_pars_fragment:_m,envmap_fragment:vm,envmap_common_pars_fragment:ym,envmap_pars_fragment:Mm,envmap_pars_vertex:bm,envmap_physical_pars_fragment:Dm,envmap_vertex:Sm,fog_vertex:wm,fog_pars_vertex:Tm,fog_fragment:Em,fog_pars_fragment:Am,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Rm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Pm,lights_pars_begin:Lm,lights_toon_fragment:Um,lights_toon_pars_fragment:Nm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Bm,lights_physical_fragment:Om,lights_physical_pars_fragment:km,lights_fragment_begin:zm,lights_fragment_maps:Vm,lights_fragment_end:Hm,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:$m,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Qm,morphcolor_vertex:t0,morphnormal_vertex:e0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:o0,normal_pars_vertex:a0,normal_vertex:c0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:f0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:x0,dithering_fragment:_0,dithering_pars_fragment:v0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:M0,shadowmap_pars_fragment:b0,shadowmap_pars_vertex:S0,shadowmap_vertex:w0,shadowmask_pars_fragment:T0,skinbase_vertex:E0,skinning_pars_vertex:A0,skinning_vertex:C0,skinnormal_vertex:R0,specularmap_fragment:I0,specularmap_pars_fragment:P0,tonemapping_fragment:L0,tonemapping_pars_fragment:D0,transmission_fragment:U0,transmission_pars_fragment:N0,uv_pars_fragment:F0,uv_pars_vertex:B0,uv_vertex:O0,worldpos_vertex:k0,background_vert:z0,background_frag:V0,backgroundCube_vert:H0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:X0,depth_vert:q0,depth_frag:Y0,distanceRGBA_vert:Z0,distanceRGBA_frag:J0,equirect_vert:$0,equirect_frag:K0,linedashed_vert:j0,linedashed_frag:Q0,meshbasic_vert:tg,meshbasic_frag:eg,meshlambert_vert:ng,meshlambert_frag:ig,meshmatcap_vert:sg,meshmatcap_frag:rg,meshnormal_vert:og,meshnormal_frag:ag,meshphong_vert:cg,meshphong_frag:lg,meshphysical_vert:hg,meshphysical_frag:ug,meshtoon_vert:fg,meshtoon_frag:dg,points_vert:pg,points_frag:mg,shadow_vert:gg,shadow_frag:xg,sprite_vert:_g,sprite_frag:vg},At={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},ni={basic:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:$e([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:$e([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:$e([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:$e([At.points,At.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:$e([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:$e([At.common,At.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:$e([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:$e([At.sprite,At.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:$e([At.common,At.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:$e([At.lights,At.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};ni.physical={uniforms:$e([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var vc={r:0,b:0,g:0},ls=new ln,yg=new qt;function Mg(i,t,e,n,s,r,o){let a=new Ot(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,M=m(v);M===null?p(a,c):M&&M.isColor&&(p(M,1),y=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===no)?(h===void 0&&(h=new Me(new Ie(1,1,1),new Pe({name:"BackgroundCubeMaterial",uniforms:cs(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ls.copy(y.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(ls)),h.material.toneMapped=ne.getTransfer(M.colorSpace)!==ae,(u!==M||d!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Me(new hn(2,2),new Pe({name:"BackgroundMaterial",uniforms:cs(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ne.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(vc,kl(i)),n.buffers.color.setClear(vc.r,vc.g,vc.b,y,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:x,addToRenderList:g,dispose:b}}function bg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(S,D,F,A,E){let L=!1,C=u(A,F,D);r!==C&&(r=C,l(r.object)),L=f(S,A,F,E),L&&m(S,A,F,E),E!==null&&t.update(E,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(S,D,F,A),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(E).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,D,F){let A=F.wireframe===!0,E=n[S.id];E===void 0&&(E={},n[S.id]=E);let L=E[D.id];L===void 0&&(L={},E[D.id]=L);let C=L[A];return C===void 0&&(C=d(c()),L[A]=C),C}function d(S){let D=[],F=[],A=[];for(let E=0;E<e;E++)D[E]=0,F[E]=0,A[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:F,attributeDivisors:A,object:S,attributes:{},index:null}}function f(S,D,F,A){let E=r.attributes,L=D.attributes,C=0,k=F.getAttributes();for(let B in k)if(k[B].location>=0){let H=E[B],J=L[B];if(J===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),H===void 0||H.attribute!==J||J&&H.data!==J.data)return!0;C++}return r.attributesNum!==C||r.index!==A}function m(S,D,F,A){let E={},L=D.attributes,C=0,k=F.getAttributes();for(let B in k)if(k[B].location>=0){let H=L[B];H===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(H=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(H=S.instanceColor));let J={};J.attribute=H,H&&H.data&&(J.data=H.data),E[B]=J,C++}r.attributes=E,r.attributesNum=C,r.index=A}function x(){let S=r.newAttributes;for(let D=0,F=S.length;D<F;D++)S[D]=0}function g(S){p(S,0)}function p(S,D){let F=r.newAttributes,A=r.enabledAttributes,E=r.attributeDivisors;F[S]=1,A[S]===0&&(i.enableVertexAttribArray(S),A[S]=1),E[S]!==D&&(i.vertexAttribDivisor(S,D),E[S]=D)}function b(){let S=r.newAttributes,D=r.enabledAttributes;for(let F=0,A=D.length;F<A;F++)D[F]!==S[F]&&(i.disableVertexAttribArray(F),D[F]=0)}function v(S,D,F,A,E,L,C){C===!0?i.vertexAttribIPointer(S,D,F,E,L):i.vertexAttribPointer(S,D,F,A,E,L)}function y(S,D,F,A){x();let E=A.attributes,L=F.getAttributes(),C=D.defaultAttributeValues;for(let k in L){let B=L[k];if(B.location>=0){let z=E[k];if(z===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let H=z.normalized,J=z.itemSize,_t=t.get(z);if(_t===void 0)continue;let Z=_t.buffer,ht=_t.type,lt=_t.bytesPerElement,X=ht===i.INT||ht===i.UNSIGNED_INT||z.gpuType===Na;if(z.isInterleavedBufferAttribute){let Y=z.data,tt=Y.stride,et=z.offset;if(Y.isInstancedInterleavedBuffer){for(let nt=0;nt<B.locationSize;nt++)p(B.location+nt,Y.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let nt=0;nt<B.locationSize;nt++)g(B.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let nt=0;nt<B.locationSize;nt++)v(B.location+nt,J/B.locationSize,ht,H,tt*lt,(et+J/B.locationSize*nt)*lt,X)}else{if(z.isInstancedBufferAttribute){for(let Y=0;Y<B.locationSize;Y++)p(B.location+Y,z.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Y=0;Y<B.locationSize;Y++)g(B.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Y=0;Y<B.locationSize;Y++)v(B.location+Y,J/B.locationSize,ht,H,J*lt,J/B.locationSize*Y*lt,X)}}else if(C!==void 0){let H=C[k];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(B.location,H);break;case 3:i.vertexAttrib3fv(B.location,H);break;case 4:i.vertexAttrib4fv(B.location,H);break;default:i.vertexAttrib1fv(B.location,H)}}}}b()}function M(){P();for(let S in n){let D=n[S];for(let F in D){let A=D[F];for(let E in A)h(A[E].object),delete A[E];delete D[F]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;let D=n[S.id];for(let F in D){let A=D[F];for(let E in A)h(A[E].object),delete A[E];delete D[F]}delete n[S.id]}function R(S){for(let D in n){let F=n[D];if(F[S.id]===void 0)continue;let A=F[S.id];for(let E in A)h(A[E].object),delete A[E];delete F[S.id]}}function P(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Sg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function wg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let P=R===ei&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==_n&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Dn&&!P)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:w}}function Tg(i){let t=this,e=null,n=0,s=!1,r=!1,o=new An,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:n,v=b*4,y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let M=0;M!==v;++M)y[M]=e[M];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Eg(i){let t=new WeakMap;function e(o,a){return a===La?o.mapping=os:a===Da&&(o.mapping=as),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===La||a===Da)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ia(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var cr=4,sf=[.125,.215,.35,.446,.526,.582],fs=20,Wl=new rs,rf=new Ot,Xl=null,ql=0,Yl=0,Zl=!1,us=(1+Math.sqrt(5))/2,ar=1/us,of=[new O(-us,ar,0),new O(us,ar,0),new O(-ar,0,us),new O(ar,0,us),new O(0,us,-ar),new O(0,us,ar),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Ag=new O,bc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Ag}=r;Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xl,ql,Yl),this._renderer.xr.enabled=Zl,t.scissorTest=!1,yc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===os||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xl=this._renderer.getRenderTarget(),ql=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ei,format:vn,colorSpace:Zi,depthBuffer:!1},s=af(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=af(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cg(r)),this._blurMaterial=Rg(r,t,e)}return s}_compileMaterial(t){let e=new Me(this._lodPlanes[0],t);this._renderer.compile(e,Wl)}_sceneToCubeUV(t,e,n,s,r){let c=new Re(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(rf),u.toneMapping=yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Ve({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new Me(new Ie,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(rf),p=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;yc(s,y*M,v>2?M:0,M,M),u.setRenderTarget(s),p&&u.render(g,c),u.render(t,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===os||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;yc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Wl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=of[(s-r-1)%of.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fs-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);let p=[],b=0;for(let R=0;R<fs;++R){let P=R/x,_=Math.exp(-P*P/2);p.push(_),R===0?b+=_:R<g&&(b+=2*_)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;let y=this._sizeLods[s],M=3*y*(s>v-cr?s-v+cr:0),w=4*(this._cubeSize-y);yc(e,M,w,3*y,2*y),c.setRenderTarget(e),c.render(u,Wl)}};function Cg(i){let t=[],e=[],n=[],s=i,r=i-cr+1+sf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-cr?c=sf[o-i+cr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,x=3,g=2,p=1,b=new Float32Array(x*m*f),v=new Float32Array(g*m*f),y=new Float32Array(p*m*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,P=w>2?0:-1,_=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];b.set(_,x*m*w),v.set(d,g*m*w);let S=[w,w,w,w,w,w];y.set(S,p*m*w)}let M=new ce;M.setAttribute("position",new xe(b,x)),M.setAttribute("uv",new xe(v,g)),M.setAttribute("faceIndex",new xe(y,p)),t.push(M),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function af(i,t,e){let n=new cn(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rg(i,t,e){let n=new Float32Array(fs),s=new O(0,1,0);return new Pe({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:sh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function cf(){return new Pe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function lf(){return new Pe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===La||c===Da,h=c===os||c===as;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new bc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new bc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Pg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,m=u.attributes.position,x=0;if(f!==null){let b=f.array;x=f.version;for(let v=0,y=b.length;v<y;v+=3){let M=b[v+0],w=b[v+1],R=b[v+2];d.push(M,w,w,R,R,M)}}else if(m!==void 0){let b=m.array;x=m.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let M=v+0,w=v+1,R=v+2;d.push(M,w,w,R,R,M)}}else return;let g=new(Ol(d)?Hr:$i)(d,1);g.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Dg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*o,m),e.update(f,n,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function u(d,f,m,x){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*x[b];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ug(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,t,e){let n=new WeakMap,s=new Kt;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*M*4*u),R=new Vr(w,y,M,u);R.type=Dn,R.needsUpdate=!0;let P=v*4;for(let S=0;S<u;S++){let D=g[S],F=p[S],A=b[S],E=y*M*4*S;for(let L=0;L<D.count;L++){let C=L*P;f===!0&&(s.fromBufferAttribute(D,L),w[E+C+0]=s.x,w[E+C+1]=s.y,w[E+C+2]=s.z,w[E+C+3]=0),m===!0&&(s.fromBufferAttribute(F,L),w[E+C+4]=s.x,w[E+C+5]=s.y,w[E+C+6]=s.z,w[E+C+7]=0),x===!0&&(s.fromBufferAttribute(A,L),w[E+C+8]=s.x,w[E+C+9]=s.y,w[E+C+10]=s.z,w[E+C+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Lt(y,M)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Fg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Cf=new ze,hf=new ns(1,1),Rf=new Vr,If=new ea,Pf=new Wr,uf=[],ff=[],df=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function hr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function wc(i,t){let e=ff[t];e===void 0&&(e=new Int32Array(t),ff[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function Vg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),De(e,n)}}function Hg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),De(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;df.set(n),i.uniformMatrix4fv(this.addr,!1,df),De(e,n)}}function Wg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Zg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hf.compareFunction=Nl,r=hf):r=Cf,e.setTexture2D(t||r,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function t1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Pf,s)}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rf,s)}function n1(i){switch(i){case 5126:return Bg;case 35664:return Og;case 35665:return kg;case 35666:return zg;case 35674:return Vg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return Zg;case 36294:return Jg;case 36295:return $g;case 36296:return Kg;case 35678:case 36198:case 36298:case 36306:case 35682:return jg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return t1;case 36289:case 36303:case 36311:case 36292:return e1}}function i1(i,t){i.uniform1fv(this.addr,t)}function s1(i,t){let e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function r1(i,t){let e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function o1(i,t){let e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function a1(i,t){let e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function c1(i,t){let e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function l1(i,t){let e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h1(i,t){i.uniform1iv(this.addr,t)}function u1(i,t){i.uniform2iv(this.addr,t)}function f1(i,t){i.uniform3iv(this.addr,t)}function d1(i,t){i.uniform4iv(this.addr,t)}function p1(i,t){i.uniform1uiv(this.addr,t)}function m1(i,t){i.uniform2uiv(this.addr,t)}function g1(i,t){i.uniform3uiv(this.addr,t)}function x1(i,t){i.uniform4uiv(this.addr,t)}function _1(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Cf,r[o])}function v1(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||If,r[o])}function y1(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Pf,r[o])}function M1(i,t,e){let n=this.cache,s=t.length,r=wc(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rf,r[o])}function b1(i){switch(i){case 5126:return i1;case 35664:return s1;case 35665:return r1;case 35666:return o1;case 35674:return a1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return h1;case 35667:case 35671:return u1;case 35668:case 35672:return f1;case 35669:case 35673:return d1;case 5125:return p1;case 36294:return m1;case 36295:return g1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return y1;case 36289:case 36303:case 36311:case 36292:return M1}}var $l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n1(e.type)}},Kl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b1(e.type)}},jl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function gf(i,t){i.seq.push(t),i.map[t.id]=t}function S1(i,t,e){let n=i.name,s=n.length;for(Jl.lastIndex=0;;){let r=Jl.exec(n),o=Jl.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){gf(e,l===void 0?new $l(a,i,t):new Kl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new jl(a),gf(e,u)),e=u}}}var lr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);S1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var w1=37297,T1=0;function E1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var _f=new Zt;function A1(i){ne._getMatrix(_f,ne.workingColorSpace,i);let t=`mat3( ${_f.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Or:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function vf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+E1(i.getShaderSource(t),a)}else return r}function C1(i,t){let e=A1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function R1(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Bu:e="ACESFilmic";break;case ku:e="AgX";break;case zu:e="Neutral";break;case Ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Mc=new O;function I1(){ne.getLuminanceCoefficients(Mc);let i=Mc.x.toFixed(4),t=Mc.y.toFixed(4),e=Mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function L1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function D1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function lo(i){return i!==""}function yf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var U1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(U1,F1)}var N1=new Map;function F1(i,t){let e=Jt[t];if(e===void 0){let n=N1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}var B1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(B1,O1)}function O1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function k1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ta?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ti&&(t="SHADOWMAP_TYPE_VSM"),t}function z1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case os:case as:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function H1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case eo:t="ENVMAP_BLENDING_MULTIPLY";break;case Lu:t="ENVMAP_BLENDING_MIX";break;case Du:t="ENVMAP_BLENDING_ADD";break}return t}function G1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function W1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=k1(e),l=z1(e),h=V1(e),u=H1(e),d=G1(e),f=P1(e),m=L1(r),x=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(lo).join(`
`),p.length>0&&(p+=`
`)):(g=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),p=[Sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==yi?R1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,C1("linearToOutputTexel",e.outputColorSpace),I1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),o=Ql(o),o=yf(o,e),o=Mf(o,e),a=Ql(a),a=yf(a,e),a=Mf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=b+g+o,y=b+p+a,M=xf(s,s.VERTEX_SHADER,v),w=xf(s,s.FRAGMENT_SHADER,y);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",A=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(w)||"",L=F.trim(),C=A.trim(),k=E.trim(),B=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,w);else{let H=vf(s,M,"vertex"),J=vf(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+L+`
`+H+`
`+J)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(C===""||k==="")&&(z=!1);z&&(D.diagnostics={runnable:B,programLog:L,vertexShader:{log:C,prefix:g},fragmentShader:{log:k,prefix:p}})}s.deleteShader(M),s.deleteShader(w),P=new lr(s,x),_=D1(s,x)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let _;this.getAttributes=function(){return _===void 0&&R(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,w1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var X1=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new eh(t),e.set(t,n)),n}},eh=class{constructor(t){this.id=X1++,this.code=t,this.usedTimes=0}};function q1(i,t,e,n,s,r,o){let a=new Zs,c=new th,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,D,F,A){let E=F.fog,L=A.geometry,C=_.isMeshStandardMaterial?F.environment:null,k=(_.isMeshStandardMaterial?e:t).get(_.envMap||C),B=k&&k.mapping===no?k.image.height:null,z=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let H=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,J=H!==void 0?H.length:0,_t=0;L.morphAttributes.position!==void 0&&(_t=1),L.morphAttributes.normal!==void 0&&(_t=2),L.morphAttributes.color!==void 0&&(_t=3);let Z,ht,lt,X;if(z){let $t=ni[z];Z=$t.vertexShader,ht=$t.fragmentShader}else Z=_.vertexShader,ht=_.fragmentShader,c.update(_),lt=c.getVertexShaderID(_),X=c.getFragmentShaderID(_);let Y=i.getRenderTarget(),tt=i.state.buffers.depth.getReversed(),et=A.isInstancedMesh===!0,nt=A.isBatchedMesh===!0,ct=!!_.map,St=!!_.matcap,U=!!k,vt=!!_.aoMap,at=!!_.lightMap,ft=!!_.bumpMap,pt=!!_.normalMap,It=!!_.displacementMap,dt=!!_.emissiveMap,Tt=!!_.metalnessMap,se=!!_.roughnessMap,Yt=_.anisotropy>0,N=_.clearcoat>0,T=_.dispersion>0,G=_.iridescence>0,$=_.sheen>0,rt=_.transmission>0,Q=Yt&&!!_.anisotropyMap,Ut=N&&!!_.clearcoatMap,gt=N&&!!_.clearcoatNormalMap,Nt=N&&!!_.clearcoatRoughnessMap,wt=G&&!!_.iridescenceMap,ot=G&&!!_.iridescenceThicknessMap,yt=$&&!!_.sheenColorMap,Et=$&&!!_.sheenRoughnessMap,Ct=!!_.specularMap,Mt=!!_.specularColorMap,Vt=!!_.specularIntensityMap,V=rt&&!!_.transmissionMap,mt=rt&&!!_.thicknessMap,bt=!!_.gradientMap,Pt=!!_.alphaMap,ut=_.alphaTest>0,st=!!_.alphaHash,Dt=!!_.extensions,Gt=yi;_.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Gt=i.toneMapping);let ee={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:Z,fragmentShader:ht,defines:_.defines,customVertexShaderID:lt,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:nt,batchingColor:nt&&A._colorsTexture!==null,instancing:et,instancingColor:et&&A.instanceColor!==null,instancingMorph:et&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Zi,alphaToCoverage:!!_.alphaToCoverage,map:ct,matcap:St,envMap:U,envMapMode:U&&k.mapping,envMapCubeUVHeight:B,aoMap:vt,lightMap:at,bumpMap:ft,normalMap:pt,displacementMap:d&&It,emissiveMap:dt,normalMapObjectSpace:pt&&_.normalMapType===Wu,normalMapTangentSpace:pt&&_.normalMapType===xc,metalnessMap:Tt,roughnessMap:se,anisotropy:Yt,anisotropyMap:Q,clearcoat:N,clearcoatMap:Ut,clearcoatNormalMap:gt,clearcoatRoughnessMap:Nt,dispersion:T,iridescence:G,iridescenceMap:wt,iridescenceThicknessMap:ot,sheen:$,sheenColorMap:yt,sheenRoughnessMap:Et,specularMap:Ct,specularColorMap:Mt,specularIntensityMap:Vt,transmission:rt,transmissionMap:V,thicknessMap:mt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===qi&&_.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ut,alphaHash:st,combine:_.combine,mapUv:ct&&x(_.map.channel),aoMapUv:vt&&x(_.aoMap.channel),lightMapUv:at&&x(_.lightMap.channel),bumpMapUv:ft&&x(_.bumpMap.channel),normalMapUv:pt&&x(_.normalMap.channel),displacementMapUv:It&&x(_.displacementMap.channel),emissiveMapUv:dt&&x(_.emissiveMap.channel),metalnessMapUv:Tt&&x(_.metalnessMap.channel),roughnessMapUv:se&&x(_.roughnessMap.channel),anisotropyMapUv:Q&&x(_.anisotropyMap.channel),clearcoatMapUv:Ut&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:gt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Nt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(_.sheenRoughnessMap.channel),specularMapUv:Ct&&x(_.specularMap.channel),specularColorMapUv:Mt&&x(_.specularColorMap.channel),specularIntensityMapUv:Vt&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:mt&&x(_.thicknessMap.channel),alphaMapUv:Pt&&x(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||Yt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(ct||Pt),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:tt,skinning:A.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:_t,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Gt,decodeVideoTexture:ct&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:dt&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ae,flipSided:_.side===He,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Dt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&_.extensions.multiDraw===!0||nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function p(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)S.push(D),S.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(b(S,_),v(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function y(_){let S=m[_.type],D;if(S){let F=ni[S];D=_c.clone(F.uniforms)}else D=_.uniforms;return D}function M(_,S){let D;for(let F=0,A=h.length;F<A;F++){let E=h[F];if(E.cacheKey===S){D=E,++D.usedTimes;break}}return D===void 0&&(D=new W1(i,S,_,r),h.push(D)),D}function w(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function R(_){c.remove(_)}function P(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:P}}function Y1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function wf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,m,x,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function a(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,x,g){let p=o(u,d,f,m,x,g);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Z1),n.length>1&&n.sort(d||wf),s.length>1&&s.sort(d||wf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function J1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tf,i.set(n,[o])):s>=r.length?(o=new Tf,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ot};break;case"SpotLight":e={position:new O,direction:new O,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function K1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var j1=0;function Q1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tx(i){let t=new $1,e=K1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new qt,o=new qt;function a(l){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,x=0,g=0,p=0,b=0,v=0,y=0,M=0,w=0,R=0;l.sort(Q1);for(let _=0,S=l.length;_<S;_++){let D=l[_],F=D.color,A=D.intensity,E=D.distance,L=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=F.r*A,u+=F.g*A,d+=F.b*A;else if(D.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(D.sh.coefficients[C],A);R++}else if(D.isDirectionalLight){let C=t.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=L,n.directionalShadowMatrix[f]=D.shadow.matrix,b++}n.directional[f]=C,f++}else if(D.isSpotLight){let C=t.get(D);C.position.setFromMatrixPosition(D.matrixWorld),C.color.copy(F).multiplyScalar(A),C.distance=E,C.coneCos=Math.cos(D.angle),C.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),C.decay=D.decay,n.spot[x]=C;let k=D.shadow;if(D.map&&(n.spotLightMap[M]=D.map,M++,k.updateMatrices(D),D.castShadow&&w++),n.spotLightMatrix[x]=k.matrix,D.castShadow){let B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=L,y++}x++}else if(D.isRectAreaLight){let C=t.get(D);C.color.copy(F).multiplyScalar(A),C.halfWidth.set(D.width*.5,0,0),C.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=C,g++}else if(D.isPointLight){let C=t.get(D);if(C.color.copy(D.color).multiplyScalar(D.intensity),C.distance=D.distance,C.decay=D.decay,D.castShadow){let k=D.shadow,B=e.get(D);B.shadowIntensity=k.intensity,B.shadowBias=k.bias,B.shadowNormalBias=k.normalBias,B.shadowRadius=k.radius,B.shadowMapSize=k.mapSize,B.shadowCameraNear=k.camera.near,B.shadowCameraFar=k.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=D.shadow.matrix,v++}n.point[m]=C,m++}else if(D.isHemisphereLight){let C=t.get(D);C.skyColor.copy(D.color).multiplyScalar(A),C.groundColor.copy(D.groundColor).multiplyScalar(A),n.hemi[p]=C,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==M||P.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+M-w,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.directionalLength=f,P.pointLength=m,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=M,P.numLightProbes=R,n.version=j1++)}function c(l,h){let u=0,d=0,f=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let v=l[p];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Ef(i){let t=new tx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function ex(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ef(i),t.set(s,[a])):r>=o.length?(a=new Ef(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var nx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ix=`uniform sampler2D shadow_pass;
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
}`;function sx(i,t,e){let n=new js,s=new Lt,r=new Lt,o=new Kt,a=new tr({depthPacking:gc}),c=new da,l={},h=e.maxTextureSize,u={[mn]:He,[He]:mn,[Ae]:Ae},d=new Pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:nx,fragmentShader:ix}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Me(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let p=this.type;this.render=function(w,R,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let _=i.getRenderTarget(),S=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(vi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let A=p!==ti&&this.type===ti,E=p===ti&&this.type!==ti;for(let L=0,C=w.length;L<C;L++){let k=w[L],B=k.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let z=B.getFrameExtents();if(s.multiply(z),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,B.mapSize.y=r.y)),B.map===null||A===!0||E===!0){let J=this.type!==ti?{minFilter:Ze,magFilter:Ze}:{};B.map!==null&&B.map.dispose(),B.map=new cn(s.x,s.y,J),B.map.texture.name=k.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let H=B.getViewportCount();for(let J=0;J<H;J++){let _t=B.getViewport(J);o.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),F.viewport(o),B.updateMatrices(k,J),n=B.getFrustum(),y(R,P,B.camera,k,this.type)}B.isPointLightShadow!==!0&&this.type===ti&&b(B,P),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(_,S,D)};function b(w,R){let P=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new cn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,P,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,P,f,x,null)}function v(w,R,P,_){let S=null,D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)S=D;else if(S=P.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let F=S.uuid,A=R.uuid,E=l[F];E===void 0&&(E={},l[F]=E);let L=E[A];L===void 0&&(L=S.clone(),E[A]=L,R.addEventListener("dispose",M)),S=L}if(S.visible=R.visible,S.wireframe=R.wireframe,_===ti?S.side=R.shadowSide!==null?R.shadowSide:R.side:S.side=R.shadowSide!==null?R.shadowSide:u[R.side],S.alphaMap=R.alphaMap,S.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,S.map=R.map,S.clipShadows=R.clipShadows,S.clippingPlanes=R.clippingPlanes,S.clipIntersection=R.clipIntersection,S.displacementMap=R.displacementMap,S.displacementScale=R.displacementScale,S.displacementBias=R.displacementBias,S.wireframeLinewidth=R.wireframeLinewidth,S.linewidth=R.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=P}return S}function y(w,R,P,_,S){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ti)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);let A=t.update(w),E=w.material;if(Array.isArray(E)){let L=A.groups;for(let C=0,k=L.length;C<k;C++){let B=L[C],z=E[B.materialIndex];if(z&&z.visible){let H=v(w,z,_,S);w.onBeforeShadow(i,w,R,P,A,H,B),i.renderBufferDirect(P,null,A,H,w,B),w.onAfterShadow(i,w,R,P,A,H,B)}}}else if(E.visible){let L=v(w,E,_,S);w.onBeforeShadow(i,w,R,P,A,L,null),i.renderBufferDirect(P,null,A,L,w,null),w.onAfterShadow(i,w,R,P,A,L,null)}}let F=w.children;for(let A=0,E=F.length;A<E;A++)y(F[A],R,P,_,S)}function M(w){w.target.removeEventListener("dispose",M);for(let P in l){let _=l[P],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var rx={[Ea]:Aa,[Ca]:ir,[Ra]:Pa,[Yi]:Ia,[Aa]:Ea,[ir]:Ca,[Pa]:Ra,[Ia]:Yi};function ox(i,t){function e(){let V=!1,mt=new Kt,bt=null,Pt=new Kt(0,0,0,0);return{setMask:function(ut){bt!==ut&&!V&&(i.colorMask(ut,ut,ut,ut),bt=ut)},setLocked:function(ut){V=ut},setClear:function(ut,st,Dt,Gt,ee){ee===!0&&(ut*=Gt,st*=Gt,Dt*=Gt),mt.set(ut,st,Dt,Gt),Pt.equals(mt)===!1&&(i.clearColor(ut,st,Dt,Gt),Pt.copy(mt))},reset:function(){V=!1,bt=null,Pt.set(-1,0,0,0)}}}function n(){let V=!1,mt=!1,bt=null,Pt=null,ut=null;return{setReversed:function(st){if(mt!==st){let Dt=t.get("EXT_clip_control");st?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),mt=st;let Gt=ut;ut=null,this.setClear(Gt)}},getReversed:function(){return mt},setTest:function(st){st?Y(i.DEPTH_TEST):tt(i.DEPTH_TEST)},setMask:function(st){bt!==st&&!V&&(i.depthMask(st),bt=st)},setFunc:function(st){if(mt&&(st=rx[st]),Pt!==st){switch(st){case Ea:i.depthFunc(i.NEVER);break;case Aa:i.depthFunc(i.ALWAYS);break;case Ca:i.depthFunc(i.LESS);break;case Yi:i.depthFunc(i.LEQUAL);break;case Ra:i.depthFunc(i.EQUAL);break;case Ia:i.depthFunc(i.GEQUAL);break;case ir:i.depthFunc(i.GREATER);break;case Pa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=st}},setLocked:function(st){V=st},setClear:function(st){ut!==st&&(mt&&(st=1-st),i.clearDepth(st),ut=st)},reset:function(){V=!1,bt=null,Pt=null,ut=null,mt=!1}}}function s(){let V=!1,mt=null,bt=null,Pt=null,ut=null,st=null,Dt=null,Gt=null,ee=null;return{setTest:function($t){V||($t?Y(i.STENCIL_TEST):tt(i.STENCIL_TEST))},setMask:function($t){mt!==$t&&!V&&(i.stencilMask($t),mt=$t)},setFunc:function($t,Qe,Xe){(bt!==$t||Pt!==Qe||ut!==Xe)&&(i.stencilFunc($t,Qe,Xe),bt=$t,Pt=Qe,ut=Xe)},setOp:function($t,Qe,Xe){(st!==$t||Dt!==Qe||Gt!==Xe)&&(i.stencilOp($t,Qe,Xe),st=$t,Dt=Qe,Gt=Xe)},setLocked:function($t){V=$t},setClear:function($t){ee!==$t&&(i.clearStencil($t),ee=$t)},reset:function(){V=!1,mt=null,bt=null,Pt=null,ut=null,st=null,Dt=null,Gt=null,ee=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,v=null,y=null,M=null,w=null,R=new Ot(0,0,0),P=0,_=!1,S=null,D=null,F=null,A=null,E=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,k=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(B)[1]),C=k>=1):B.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),C=k>=2);let z=null,H={},J=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),Z=new Kt().fromArray(J),ht=new Kt().fromArray(_t);function lt(V,mt,bt,Pt){let ut=new Uint8Array(4),st=i.createTexture();i.bindTexture(V,st),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<bt;Dt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(mt+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return st}let X={};X[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Yi),ft(!1),pt(Sl),Y(i.CULL_FACE),vt(vi);function Y(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function tt(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function et(V,mt){return u[V]!==mt?(i.bindFramebuffer(V,mt),u[V]=mt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function nt(V,mt){let bt=f,Pt=!1;if(V){bt=d.get(mt),bt===void 0&&(bt=[],d.set(mt,bt));let ut=V.textures;if(bt.length!==ut.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let st=0,Dt=ut.length;st<Dt;st++)bt[st]=i.COLOR_ATTACHMENT0+st;bt.length=ut.length,Pt=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(bt)}function ct(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let St={[Pi]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};St[xu]=i.MIN,St[_u]=i.MAX;let U={[vu]:i.ZERO,[yu]:i.ONE,[Mu]:i.SRC_COLOR,[Zo]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Tu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[Jo]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Cu]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Iu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(V,mt,bt,Pt,ut,st,Dt,Gt,ee,$t){if(V===vi){x===!0&&(tt(i.BLEND),x=!1);return}if(x===!1&&(Y(i.BLEND),x=!0),V!==pu){if(V!==g||$t!==_){if((p!==Pi||y!==Pi)&&(i.blendEquation(i.FUNC_ADD),p=Pi,y=Pi),$t)switch(V){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case Tl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,v=null,M=null,w=null,R.set(0,0,0),P=0,g=V,_=$t}return}ut=ut||mt,st=st||bt,Dt=Dt||Pt,(mt!==p||ut!==y)&&(i.blendEquationSeparate(St[mt],St[ut]),p=mt,y=ut),(bt!==b||Pt!==v||st!==M||Dt!==w)&&(i.blendFuncSeparate(U[bt],U[Pt],U[st],U[Dt]),b=bt,v=Pt,M=st,w=Dt),(Gt.equals(R)===!1||ee!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ee),R.copy(Gt),P=ee),g=V,_=!1}function at(V,mt){V.side===Ae?tt(i.CULL_FACE):Y(i.CULL_FACE);let bt=V.side===He;mt&&(bt=!bt),ft(bt),V.blending===qi&&V.transparent===!1?vt(vi):vt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),r.setMask(V.colorWrite);let Pt=V.stencilWrite;a.setTest(Pt),Pt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),dt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):tt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function pt(V){V!==fu?(Y(i.CULL_FACE),V!==D&&(V===Sl?i.cullFace(i.BACK):V===du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):tt(i.CULL_FACE),D=V}function It(V){V!==F&&(C&&i.lineWidth(V),F=V)}function dt(V,mt,bt){V?(Y(i.POLYGON_OFFSET_FILL),(A!==mt||E!==bt)&&(i.polygonOffset(mt,bt),A=mt,E=bt)):tt(i.POLYGON_OFFSET_FILL)}function Tt(V){V?Y(i.SCISSOR_TEST):tt(i.SCISSOR_TEST)}function se(V){V===void 0&&(V=i.TEXTURE0+L-1),z!==V&&(i.activeTexture(V),z=V)}function Yt(V,mt,bt){bt===void 0&&(z===null?bt=i.TEXTURE0+L-1:bt=z);let Pt=H[bt];Pt===void 0&&(Pt={type:void 0,texture:void 0},H[bt]=Pt),(Pt.type!==V||Pt.texture!==mt)&&(z!==bt&&(i.activeTexture(bt),z=bt),i.bindTexture(V,mt||X[V]),Pt.type=V,Pt.texture=mt)}function N(){let V=H[z];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function rt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function gt(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(V){Z.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Z.copy(V))}function Et(V){ht.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ht.copy(V))}function Ct(V,mt){let bt=l.get(mt);bt===void 0&&(bt=new WeakMap,l.set(mt,bt));let Pt=bt.get(V);Pt===void 0&&(Pt=i.getUniformBlockIndex(mt,V.name),bt.set(V,Pt))}function Mt(V,mt){let Pt=l.get(mt).get(V);c.get(mt)!==Pt&&(i.uniformBlockBinding(mt,Pt,V.__bindingPointIndex),c.set(mt,Pt))}function Vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},z=null,H={},u={},d=new WeakMap,f=[],m=null,x=!1,g=null,p=null,b=null,v=null,y=null,M=null,w=null,R=new Ot(0,0,0),P=0,_=!1,S=null,D=null,F=null,A=null,E=null,Z.set(0,0,i.canvas.width,i.canvas.height),ht.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:tt,bindFramebuffer:et,drawBuffers:nt,useProgram:ct,setBlending:vt,setMaterial:at,setFlipSided:ft,setCullFace:pt,setLineWidth:It,setPolygonOffset:dt,setScissorTest:Tt,activeTexture:se,bindTexture:Yt,unbindTexture:N,compressedTexImage2D:T,compressedTexImage3D:G,texImage2D:wt,texImage3D:ot,updateUBOMapping:Ct,uniformBlockBinding:Mt,texStorage2D:gt,texStorage3D:Nt,texSubImage2D:$,texSubImage3D:rt,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ut,scissor:yt,viewport:Et,reset:Vt}}function ax(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,T){return f?new OffscreenCanvas(N,T):zr("canvas")}function x(N,T,G){let $=1,rt=Yt(N);if((rt.width>G||rt.height>G)&&($=G/Math.max(rt.width,rt.height)),$<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Q=Math.floor($*rt.width),Ut=Math.floor($*rt.height);u===void 0&&(u=m(Q,Ut));let gt=T?m(Q,Ut):u;return gt.width=Q,gt.height=Ut,gt.getContext("2d").drawImage(N,0,0,Q,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+Q+"x"+Ut+")."),gt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){i.generateMipmap(N)}function b(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(N,T,G,$,rt=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q=T;if(T===i.RED&&(G===i.FLOAT&&(Q=i.R32F),G===i.HALF_FLOAT&&(Q=i.R16F),G===i.UNSIGNED_BYTE&&(Q=i.R8)),T===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.R8UI),G===i.UNSIGNED_SHORT&&(Q=i.R16UI),G===i.UNSIGNED_INT&&(Q=i.R32UI),G===i.BYTE&&(Q=i.R8I),G===i.SHORT&&(Q=i.R16I),G===i.INT&&(Q=i.R32I)),T===i.RG&&(G===i.FLOAT&&(Q=i.RG32F),G===i.HALF_FLOAT&&(Q=i.RG16F),G===i.UNSIGNED_BYTE&&(Q=i.RG8)),T===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RG8UI),G===i.UNSIGNED_SHORT&&(Q=i.RG16UI),G===i.UNSIGNED_INT&&(Q=i.RG32UI),G===i.BYTE&&(Q=i.RG8I),G===i.SHORT&&(Q=i.RG16I),G===i.INT&&(Q=i.RG32I)),T===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),G===i.UNSIGNED_INT&&(Q=i.RGB32UI),G===i.BYTE&&(Q=i.RGB8I),G===i.SHORT&&(Q=i.RGB16I),G===i.INT&&(Q=i.RGB32I)),T===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),G===i.UNSIGNED_INT&&(Q=i.RGBA32UI),G===i.BYTE&&(Q=i.RGBA8I),G===i.SHORT&&(Q=i.RGBA16I),G===i.INT&&(Q=i.RGBA32I)),T===i.RGB&&(G===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),G===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),T===i.RGBA){let Ut=rt?Or:ne.getTransfer($);G===i.FLOAT&&(Q=i.RGBA32F),G===i.HALF_FLOAT&&(Q=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Q=Ut===ae?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(N,T){let G;return N?T===null||T===Bi||T===rr?G=i.DEPTH24_STENCIL8:T===Dn?G=i.DEPTH32F_STENCIL8:T===sr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Bi||T===rr?G=i.DEPTH_COMPONENT24:T===Dn?G=i.DEPTH_COMPONENT32F:T===sr&&(G=i.DEPTH_COMPONENT16),G}function M(N,T){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ze&&N.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function w(N){let T=N.target;T.removeEventListener("dispose",w),P(T),T.isVideoTexture&&h.delete(T)}function R(N){let T=N.target;T.removeEventListener("dispose",R),S(T)}function P(N){let T=n.get(N);if(T.__webglInit===void 0)return;let G=N.source,$=d.get(G);if($){let rt=$[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&_(N),Object.keys($).length===0&&d.delete(G)}n.remove(N)}function _(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let G=N.source,$=d.get(G);delete $[T.__cacheKey],o.memory.textures--}function S(N){let T=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(T.__webglFramebuffer[$]))for(let rt=0;rt<T.__webglFramebuffer[$].length;rt++)i.deleteFramebuffer(T.__webglFramebuffer[$][rt]);else i.deleteFramebuffer(T.__webglFramebuffer[$]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[$])}else{if(Array.isArray(T.__webglFramebuffer))for(let $=0;$<T.__webglFramebuffer.length;$++)i.deleteFramebuffer(T.__webglFramebuffer[$]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let $=0;$<T.__webglColorRenderbuffer.length;$++)T.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[$]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let G=N.textures;for(let $=0,rt=G.length;$<rt;$++){let Q=n.get(G[$]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(N)}let D=0;function F(){D=0}function A(){let N=D;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),D+=1,N}function E(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function L(N,T){let G=n.get(N);if(N.isVideoTexture&&Tt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let $=N.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(G,N,T);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+T)}function C(N,T){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){X(G,N,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+T)}function k(N,T){let G=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){X(G,N,T);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+T)}function B(N,T){let G=n.get(N);if(N.version>0&&G.__version!==N.version){Y(G,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+T)}let z={[Gs]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},H={[Ze]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[io]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ua]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},J={[Xu]:i.NEVER,[Ku]:i.ALWAYS,[qu]:i.LESS,[Nl]:i.LEQUAL,[Yu]:i.EQUAL,[$u]:i.GEQUAL,[Zu]:i.GREATER,[Ju]:i.NOTEQUAL};function _t(N,T){if(T.type===Dn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===Ua||T.magFilter===io||T.magFilter===Fi||T.minFilter===gn||T.minFilter===Ua||T.minFilter===io||T.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,z[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,z[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,z[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,H[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,H[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ze||T.minFilter!==io&&T.minFilter!==Fi||T.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Z(N,T){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",w));let $=T.source,rt=d.get($);rt===void 0&&(rt={},d.set($,rt));let Q=E(T);if(Q!==N.__cacheKey){rt[Q]===void 0&&(rt[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),rt[Q].usedTimes++;let Ut=rt[N.__cacheKey];Ut!==void 0&&(rt[N.__cacheKey].usedTimes--,Ut.usedTimes===0&&_(T)),N.__cacheKey=Q,N.__webglTexture=rt[Q].texture}return G}function ht(N,T,G){return Math.floor(Math.floor(N/G)/T)}function lt(N,T,G,$){let Q=N.updateRanges;if(Q.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,G,$,T.data);else{Q.sort((ot,yt)=>ot.start-yt.start);let Ut=0;for(let ot=1;ot<Q.length;ot++){let yt=Q[Ut],Et=Q[ot],Ct=yt.start+yt.count,Mt=ht(Et.start,T.width,4),Vt=ht(yt.start,T.width,4);Et.start<=Ct+1&&Mt===Vt&&ht(Et.start+Et.count-1,T.width,4)===Mt?yt.count=Math.max(yt.count,Et.start+Et.count-yt.start):(++Ut,Q[Ut]=Et)}Q.length=Ut+1;let gt=i.getParameter(i.UNPACK_ROW_LENGTH),Nt=i.getParameter(i.UNPACK_SKIP_PIXELS),wt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let ot=0,yt=Q.length;ot<yt;ot++){let Et=Q[ot],Ct=Math.floor(Et.start/4),Mt=Math.ceil(Et.count/4),Vt=Ct%T.width,V=Math.floor(Ct/T.width),mt=Mt,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Vt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,Vt,V,mt,bt,G,$,T.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,gt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),i.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function X(N,T,G){let $=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&($=i.TEXTURE_3D);let rt=Z(N,T),Q=T.source;e.bindTexture($,N.__webglTexture,i.TEXTURE0+G);let Ut=n.get(Q);if(Q.version!==Ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+G);let gt=ne.getPrimaries(ne.workingColorSpace),Nt=T.colorSpace===Mi?null:ne.getPrimaries(T.colorSpace),wt=T.colorSpace===Mi||gt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let ot=x(T.image,!1,s.maxTextureSize);ot=se(T,ot);let yt=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),Ct=v(T.internalFormat,yt,Et,T.colorSpace,T.isVideoTexture);_t($,T);let Mt,Vt=T.mipmaps,V=T.isVideoTexture!==!0,mt=Ut.__version===void 0||rt===!0,bt=Q.dataReady,Pt=M(T,ot);if(T.isDepthTexture)Ct=y(T.format===or,T.type),mt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Ct,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Ct,ot.width,ot.height,0,yt,Et,null));else if(T.isDataTexture)if(Vt.length>0){V&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,Ct,Vt[0].width,Vt[0].height);for(let ut=0,st=Vt.length;ut<st;ut++)Mt=Vt[ut],V?bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,yt,Et,Mt.data):e.texImage2D(i.TEXTURE_2D,ut,Ct,Mt.width,Mt.height,0,yt,Et,Mt.data);T.generateMipmaps=!1}else V?(mt&&e.texStorage2D(i.TEXTURE_2D,Pt,Ct,ot.width,ot.height),bt&&lt(T,ot,yt,Et)):e.texImage2D(i.TEXTURE_2D,0,Ct,ot.width,ot.height,0,yt,Et,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){V&&mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Ct,Vt[0].width,Vt[0].height,ot.depth);for(let ut=0,st=Vt.length;ut<st;ut++)if(Mt=Vt[ut],T.format!==vn)if(yt!==null)if(V){if(bt)if(T.layerUpdates.size>0){let Dt=Gl(Mt.width,Mt.height,T.format,T.type);for(let Gt of T.layerUpdates){let ee=Mt.data.subarray(Gt*Dt/Mt.data.BYTES_PER_ELEMENT,(Gt+1)*Dt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Gt,Mt.width,Mt.height,1,yt,ee)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,ot.depth,yt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Ct,Mt.width,Mt.height,ot.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Mt.width,Mt.height,ot.depth,yt,Et,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Ct,Mt.width,Mt.height,ot.depth,0,yt,Et,Mt.data)}else{V&&mt&&e.texStorage2D(i.TEXTURE_2D,Pt,Ct,Vt[0].width,Vt[0].height);for(let ut=0,st=Vt.length;ut<st;ut++)Mt=Vt[ut],T.format!==vn?yt!==null?V?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Ct,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt.width,Mt.height,yt,Et,Mt.data):e.texImage2D(i.TEXTURE_2D,ut,Ct,Mt.width,Mt.height,0,yt,Et,Mt.data)}else if(T.isDataArrayTexture)if(V){if(mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Ct,ot.width,ot.height,ot.depth),bt)if(T.layerUpdates.size>0){let ut=Gl(ot.width,ot.height,T.format,T.type);for(let st of T.layerUpdates){let Dt=ot.data.subarray(st*ut/ot.data.BYTES_PER_ELEMENT,(st+1)*ut/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ot.width,ot.height,1,yt,Et,Dt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Et,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ct,ot.width,ot.height,ot.depth,0,yt,Et,ot.data);else if(T.isData3DTexture)V?(mt&&e.texStorage3D(i.TEXTURE_3D,Pt,Ct,ot.width,ot.height,ot.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Et,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Ct,ot.width,ot.height,ot.depth,0,yt,Et,ot.data);else if(T.isFramebufferTexture){if(mt)if(V)e.texStorage2D(i.TEXTURE_2D,Pt,Ct,ot.width,ot.height);else{let ut=ot.width,st=ot.height;for(let Dt=0;Dt<Pt;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,Ct,ut,st,0,yt,Et,null),ut>>=1,st>>=1}}else if(Vt.length>0){if(V&&mt){let ut=Yt(Vt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Ct,ut.width,ut.height)}for(let ut=0,st=Vt.length;ut<st;ut++)Mt=Vt[ut],V?bt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,yt,Et,Mt):e.texImage2D(i.TEXTURE_2D,ut,Ct,yt,Et,Mt);T.generateMipmaps=!1}else if(V){if(mt){let ut=Yt(ot);e.texStorage2D(i.TEXTURE_2D,Pt,Ct,ut.width,ut.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Et,ot)}else e.texImage2D(i.TEXTURE_2D,0,Ct,yt,Et,ot);g(T)&&p($),Ut.__version=Q.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Y(N,T,G){if(T.image.length!==6)return;let $=Z(N,T),rt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+G);let Q=n.get(rt);if(rt.version!==Q.__version||$===!0){e.activeTexture(i.TEXTURE0+G);let Ut=ne.getPrimaries(ne.workingColorSpace),gt=T.colorSpace===Mi?null:ne.getPrimaries(T.colorSpace),Nt=T.colorSpace===Mi||Ut===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,ot=T.image[0]&&T.image[0].isDataTexture,yt=[];for(let st=0;st<6;st++)!wt&&!ot?yt[st]=x(T.image[st],!0,s.maxCubemapSize):yt[st]=ot?T.image[st].image:T.image[st],yt[st]=se(T,yt[st]);let Et=yt[0],Ct=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),Vt=v(T.internalFormat,Ct,Mt,T.colorSpace),V=T.isVideoTexture!==!0,mt=Q.__version===void 0||$===!0,bt=rt.dataReady,Pt=M(T,Et);_t(i.TEXTURE_CUBE_MAP,T);let ut;if(wt){V&&mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Vt,Et.width,Et.height);for(let st=0;st<6;st++){ut=yt[st].mipmaps;for(let Dt=0;Dt<ut.length;Dt++){let Gt=ut[Dt];T.format!==vn?Ct!==null?V?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,Gt.width,Gt.height,Ct,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,Vt,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,0,0,Gt.width,Gt.height,Ct,Mt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt,Vt,Gt.width,Gt.height,0,Ct,Mt,Gt.data)}}}else{if(ut=T.mipmaps,V&&mt){ut.length>0&&Pt++;let st=Yt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Vt,st.width,st.height)}for(let st=0;st<6;st++)if(ot){V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt[st].width,yt[st].height,Ct,Mt,yt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Vt,yt[st].width,yt[st].height,0,Ct,Mt,yt[st].data);for(let Dt=0;Dt<ut.length;Dt++){let ee=ut[Dt].image[st].image;V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,ee.width,ee.height,Ct,Mt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,Vt,ee.width,ee.height,0,Ct,Mt,ee.data)}}else{V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ct,Mt,yt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Vt,Ct,Mt,yt[st]);for(let Dt=0;Dt<ut.length;Dt++){let Gt=ut[Dt];V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,0,0,Ct,Mt,Gt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Dt+1,Vt,Ct,Mt,Gt.image[st])}}}g(T)&&p(i.TEXTURE_CUBE_MAP),Q.__version=rt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function tt(N,T,G,$,rt,Q){let Ut=r.convert(G.format,G.colorSpace),gt=r.convert(G.type),Nt=v(G.internalFormat,Ut,gt,G.colorSpace),wt=n.get(T),ot=n.get(G);if(ot.__renderTarget=T,!wt.__hasExternalTextures){let yt=Math.max(1,T.width>>Q),Et=Math.max(1,T.height>>Q);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,Q,Nt,yt,Et,T.depth,0,Ut,gt,null):e.texImage2D(rt,Q,Nt,yt,Et,0,Ut,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,rt,ot.__webglTexture,0,It(T)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,rt,ot.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(N,T,G){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let $=T.depthTexture,rt=$&&$.isDepthTexture?$.type:null,Q=y(T.stencilBuffer,rt),Ut=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=It(T);dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Q,T.width,T.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Q,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Q,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,N)}else{let $=T.textures;for(let rt=0;rt<$.length;rt++){let Q=$[rt],Ut=r.convert(Q.format,Q.colorSpace),gt=r.convert(Q.type),Nt=v(Q.internalFormat,Ut,gt,Q.colorSpace),wt=It(T);G&&dt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,Nt,T.width,T.height):dt(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,Nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function nt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(T.depthTexture);$.__renderTarget=T,(!$.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),L(T.depthTexture,0);let rt=$.__webglTexture,Q=It(T);if(T.depthTexture.format===Ws)dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(T.depthTexture.format===or)dt(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function ct(N){let T=n.get(N),G=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let $=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),$){let rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,$.removeEventListener("dispose",rt)};$.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=$}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=N.texture.mipmaps;$&&$.length>0?nt(T.__webglFramebuffer[0],N):nt(T.__webglFramebuffer,N)}else if(G){T.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[$]),T.__webglDepthbuffer[$]===void 0)T.__webglDepthbuffer[$]=i.createRenderbuffer(),et(T.__webglDepthbuffer[$],N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}else{let $=N.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),et(T.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Q)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(N,T,G){let $=n.get(N);T!==void 0&&tt($.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ct(N)}function U(N){let T=N.texture,G=n.get(N),$=n.get(T);N.addEventListener("dispose",R);let rt=N.textures,Q=N.isWebGLCubeRenderTarget===!0,Ut=rt.length>1;if(Ut||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=T.version,o.memory.textures++),Q){G.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[gt]=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)G.__webglFramebuffer[gt][Nt]=i.createFramebuffer()}else G.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let gt=0;gt<T.mipmaps.length;gt++)G.__webglFramebuffer[gt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let gt=0,Nt=rt.length;gt<Nt;gt++){let wt=n.get(rt[gt]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&dt(N)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let gt=0;gt<rt.length;gt++){let Nt=rt[gt];G.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[gt]);let wt=r.convert(Nt.format,Nt.colorSpace),ot=r.convert(Nt.type),yt=v(Nt.internalFormat,wt,ot,Nt.colorSpace,N.isXRRenderTarget===!0),Et=It(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,yt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,G.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),et(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),_t(i.TEXTURE_CUBE_MAP,T);for(let gt=0;gt<6;gt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)tt(G.__webglFramebuffer[gt][Nt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Nt);else tt(G.__webglFramebuffer[gt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);g(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let gt=0,Nt=rt.length;gt<Nt;gt++){let wt=rt[gt],ot=n.get(wt),yt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(yt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ot.__webglTexture),_t(yt,wt),tt(G.__webglFramebuffer,N,wt,i.COLOR_ATTACHMENT0+gt,yt,0),g(wt)&&p(yt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(gt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,$.__webglTexture),_t(gt,T),T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)tt(G.__webglFramebuffer[Nt],N,T,i.COLOR_ATTACHMENT0,gt,Nt);else tt(G.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,gt,0);g(T)&&p(gt),e.unbindTexture()}N.depthBuffer&&ct(N)}function vt(N){let T=N.textures;for(let G=0,$=T.length;G<$;G++){let rt=T[G];if(g(rt)){let Q=b(N),Ut=n.get(rt).__webglTexture;e.bindTexture(Q,Ut),p(Q),e.unbindTexture()}}}let at=[],ft=[];function pt(N){if(N.samples>0){if(dt(N)===!1){let T=N.textures,G=N.width,$=N.height,rt=i.COLOR_BUFFER_BIT,Q=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(N),gt=T.length>1;if(gt)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer);let Nt=N.texture.mipmaps;Nt&&Nt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[wt]);let ot=n.get(T[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,rt,i.NEAREST),c===!0&&(at.length=0,ft.length=0,at.push(i.COLOR_ATTACHMENT0+wt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(at.push(Q),ft.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ft)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[wt]);let ot=n.get(T[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function It(N){return Math.min(s.maxSamples,N.samples)}function dt(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Tt(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function se(N,T){let G=N.colorSpace,$=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==Zi&&G!==Mi&&(ne.getTransfer(G)===ae?($!==vn||rt!==_n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=F,this.setTexture2D=L,this.setTexture2DArray=C,this.setTexture3D=k,this.setTextureCube=B,this.rebindTextures=St,this.setupRenderTarget=U,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=dt}function cx(i,t){function e(n,s=Mi){let r,o=ne.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===Fa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Il)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Cl)return i.BYTE;if(n===Rl)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Na)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===ei)return i.HALF_FLOAT;if(n===Ll)return i.ALPHA;if(n===Dl)return i.RGB;if(n===vn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Ul)return i.RG;if(n===za)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===so||n===ro||n===oo||n===ao)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===$a||n===Ka||n===ja||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ac)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fc||n===dc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hx=`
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

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pe({vertexShader:lx,fragmentShader:hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Me(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,x=typeof XRWebGLBinding<"u",g=new nh,p={},b=e.getContextAttributes(),v=null,y=null,M=[],w=[],R=new Lt,P=null,_=new Re;_.viewport=new Kt;let S=new Re;S.viewport=new Kt;let D=[_,S],F=new wa,A=null,E=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Y=M[X];return Y===void 0&&(Y=new Js,M[X]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(X){let Y=M[X];return Y===void 0&&(Y=new Js,M[X]=Y),Y.getGripSpace()},this.getHand=function(X){let Y=M[X];return Y===void 0&&(Y=new Js,M[X]=Y),Y.getHandSpace()};function L(X){let Y=w.indexOf(X.inputSource);if(Y===-1)return;let tt=M[Y];tt!==void 0&&(tt.update(X.inputSource,X.frame,l||o),tt.dispatchEvent({type:X.type,data:X.inputSource}))}function C(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",k);for(let X=0;X<M.length;X++){let Y=w[X];Y!==null&&(w[X]=null,M[X].disconnect(Y))}A=null,E=null,g.reset();for(let X in p)delete p[X];t.setRenderTarget(v),f=null,d=null,u=null,s=null,y=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",C),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let tt=null,et=null,nt=null;b.depth&&(nt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=b.stencil?or:Ws,et=b.stencil?rr:Bi);let ct={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new cn(d.textureWidth,d.textureHeight,{format:vn,type:_n,depthTexture:new ns(d.textureWidth,d.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let tt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cn(f.framebufferWidth,f.framebufferHeight,{format:vn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(X){for(let Y=0;Y<X.removed.length;Y++){let tt=X.removed[Y],et=w.indexOf(tt);et>=0&&(w[et]=null,M[et].disconnect(tt))}for(let Y=0;Y<X.added.length;Y++){let tt=X.added[Y],et=w.indexOf(tt);if(et===-1){for(let ct=0;ct<M.length;ct++)if(ct>=w.length){w.push(tt),et=ct;break}else if(w[ct]===null){w[ct]=tt,et=ct;break}if(et===-1)break}let nt=M[et];nt&&nt.connect(tt)}}let B=new O,z=new O;function H(X,Y,tt){B.setFromMatrixPosition(Y.matrixWorld),z.setFromMatrixPosition(tt.matrixWorld);let et=B.distanceTo(z),nt=Y.projectionMatrix.elements,ct=tt.projectionMatrix.elements,St=nt[14]/(nt[10]-1),U=nt[14]/(nt[10]+1),vt=(nt[9]+1)/nt[5],at=(nt[9]-1)/nt[5],ft=(nt[8]-1)/nt[0],pt=(ct[8]+1)/ct[0],It=St*ft,dt=St*pt,Tt=et/(-ft+pt),se=Tt*-ft;if(Y.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(se),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),nt[10]===-1)X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let Yt=St+Tt,N=U+Tt,T=It-se,G=dt+(et-se),$=vt*U/N*Yt,rt=at*U/N*Yt;X.projectionMatrix.makePerspective(T,G,$,rt,Yt,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,Y){Y===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Y.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Y=X.near,tt=X.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(tt=g.depthFar)),F.near=S.near=_.near=Y,F.far=S.far=_.far=tt,(A!==F.near||E!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),A=F.near,E=F.far),F.layers.mask=X.layers.mask|6,_.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let et=X.parent,nt=F.cameras;J(F,et);for(let ct=0;ct<nt.length;ct++)J(nt[ct],et);nt.length===2?H(F,_,S):F.projectionMatrix.copy(_.projectionMatrix),_t(X,F,et)};function _t(X,Y,tt){tt===null?X.matrix.copy(Y.matrixWorld):(X.matrix.copy(tt.matrixWorld),X.matrix.invert(),X.matrix.multiply(Y.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Y.projectionMatrix),X.projectionMatrixInverse.copy(Y.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(X){return p[X]};let Z=null;function ht(X,Y){if(h=Y.getViewerPose(l||o),m=Y,h!==null){let tt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let et=!1;tt.length!==F.cameras.length&&(F.cameras.length=0,et=!0);for(let U=0;U<tt.length;U++){let vt=tt[U],at=null;if(f!==null)at=f.getViewport(vt);else{let pt=u.getViewSubImage(d,vt);at=pt.viewport,U===0&&(t.setRenderTargetTextures(y,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(y))}let ft=D[U];ft===void 0&&(ft=new Re,ft.layers.enable(U),ft.viewport=new Kt,D[U]=ft),ft.matrix.fromArray(vt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(vt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(at.x,at.y,at.width,at.height),U===0&&(F.matrix.copy(ft.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),et===!0&&F.cameras.push(ft)}let nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(tt[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(nt&&nt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let U=0;U<tt.length;U++){let vt=tt[U].camera;if(vt){let at=p[vt];at||(at=new Zr,p[vt]=at);let ft=u.getCameraImage(vt);at.sourceTexture=ft}}}}for(let tt=0;tt<M.length;tt++){let et=w[tt],nt=M[tt];et!==null&&nt!==void 0&&nt.update(et,Y,l||o)}Z&&Z(X,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),m=null}let lt=new Af;lt.setAnimationLoop(ht),this.setAnimationLoop=function(X){Z=X},this.dispose=function(){}}},hs=new ln,ux=new qt;function fx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,kl(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,b,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===He&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===He&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),v=b.envMap,y=b.envMapRotation;v&&(g.envMap.value=v,hs.copy(y),hs.x*=-1,hs.y*=-1,hs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),g.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(hs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dx(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let y=v.program;n.uniformBlockBinding(b,y)}function l(b,v){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",g));let M=v.program;n.updateUBOMapping(b,M);let w=t.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function h(b){let v=u();b.__bindingPointIndex=v;let y=i.createBuffer(),M=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let v=s[b.id],y=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,R=y.length;w<R;w++){let P=Array.isArray(y[w])?y[w]:[y[w]];for(let _=0,S=P.length;_<S;_++){let D=P[_];if(f(D,w,_,M)===!0){let F=D.__offset,A=Array.isArray(D.value)?D.value:[D.value],E=0;for(let L=0;L<A.length;L++){let C=A[L],k=x(C);typeof C=="number"||typeof C=="boolean"?(D.__data[0]=C,i.bufferSubData(i.UNIFORM_BUFFER,F+E,D.__data)):C.isMatrix3?(D.__data[0]=C.elements[0],D.__data[1]=C.elements[1],D.__data[2]=C.elements[2],D.__data[3]=0,D.__data[4]=C.elements[3],D.__data[5]=C.elements[4],D.__data[6]=C.elements[5],D.__data[7]=0,D.__data[8]=C.elements[6],D.__data[9]=C.elements[7],D.__data[10]=C.elements[8],D.__data[11]=0):(C.toArray(D.__data,E),E+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,v,y,M){let w=b.value,R=v+"_"+y;if(M[R]===void 0)return typeof w=="number"||typeof w=="boolean"?M[R]=w:M[R]=w.clone(),!0;{let P=M[R];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return M[R]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function m(b){let v=b.uniforms,y=0,M=16;for(let R=0,P=v.length;R<P;R++){let _=Array.isArray(v[R])?v[R]:[v[R]];for(let S=0,D=_.length;S<D;S++){let F=_[S],A=Array.isArray(F.value)?F.value:[F.value];for(let E=0,L=A.length;E<L;E++){let C=A[E],k=x(C),B=y%M,z=B%k.boundary,H=B+z;y+=z,H!==0&&M-H<k.storage&&(y+=M-H),F.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=k.storage}}}let w=y%M;return w>0&&(y+=M-w),b.__size=y,b.__cache={},this}function x(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let b in s)i.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Sc=class{constructor(t={}){let{canvas:e=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=nn;let w=0,R=0,P=null,_=-1,S=null,D=new Kt,F=new Kt,A=null,E=new Ot(0),L=0,C=e.width,k=e.height,B=1,z=null,H=null,J=new Kt(0,0,C,k),_t=new Kt(0,0,C,k),Z=!1,ht=new js,lt=!1,X=!1,Y=new qt,tt=new O,et=new Kt,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ct=!1;function St(){return P===null?B:1}let U=n;function vt(I,W){return e.getContext(I,W)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ut,!1),U===null){let W="webgl2";if(U=vt(W,I),U===null)throw vt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let at,ft,pt,It,dt,Tt,se,Yt,N,T,G,$,rt,Q,Ut,gt,Nt,wt,ot,yt,Et,Ct,Mt,Vt;function V(){at=new Pg(U),at.init(),Ct=new cx(U,at),ft=new wg(U,at,t,Ct),pt=new ox(U,at),ft.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),It=new Ug(U),dt=new Y1,Tt=new ax(U,at,pt,dt,ft,Ct,It),se=new Eg(y),Yt=new Ig(y),N=new zp(U),Mt=new bg(U,N),T=new Lg(U,N,It,Mt),G=new Fg(U,T,N,It),ot=new Ng(U,ft,Tt),gt=new Tg(dt),$=new q1(y,se,Yt,at,ft,Mt,gt),rt=new fx(y,dt),Q=new J1,Ut=new ex(at),wt=new Mg(y,se,Yt,pt,G,f,c),Nt=new sx(y,G,ft),Vt=new dx(U,It,ft,pt),yt=new Sg(U,at,It),Et=new Dg(U,at,It),It.programs=$.programs,y.capabilities=ft,y.extensions=at,y.properties=dt,y.renderLists=Q,y.shadowMap=Nt,y.state=pt,y.info=It}V();let mt=new ih(y,U);this.xr=mt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=at.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=at.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(C,k,!1))},this.getSize=function(I){return I.set(C,k)},this.setSize=function(I,W,K=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=I,k=W,e.width=Math.floor(I*B),e.height=Math.floor(W*B),K===!0&&(e.style.width=I+"px",e.style.height=W+"px"),this.setViewport(0,0,I,W)},this.getDrawingBufferSize=function(I){return I.set(C*B,k*B).floor()},this.setDrawingBufferSize=function(I,W,K){C=I,k=W,B=K,e.width=Math.floor(I*K),e.height=Math.floor(W*K),this.setViewport(0,0,I,W)},this.getCurrentViewport=function(I){return I.copy(D)},this.getViewport=function(I){return I.copy(J)},this.setViewport=function(I,W,K,j){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,W,K,j),pt.viewport(D.copy(J).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(_t)},this.setScissor=function(I,W,K,j){I.isVector4?_t.set(I.x,I.y,I.z,I.w):_t.set(I,W,K,j),pt.scissor(F.copy(_t).multiplyScalar(B).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(I){pt.setScissorTest(Z=I)},this.setOpaqueSort=function(I){z=I},this.setTransparentSort=function(I){H=I},this.getClearColor=function(I){return I.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(I=!0,W=!0,K=!0){let j=0;if(I){let q=!1;if(P!==null){let xt=P.texture.format;q=xt===Va||xt===za||xt===ka}if(q){let xt=P.texture.type,Rt=xt===_n||xt===Bi||xt===sr||xt===rr||xt===Fa||xt===Ba,Bt=wt.getClearColor(),Ft=wt.getClearAlpha(),Wt=Bt.r,Xt=Bt.g,zt=Bt.b;Rt?(m[0]=Wt,m[1]=Xt,m[2]=zt,m[3]=Ft,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Wt,x[1]=Xt,x[2]=zt,x[3]=Ft,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}W&&(j|=U.DEPTH_BUFFER_BIT),K&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),wt.dispose(),Q.dispose(),Ut.dispose(),dt.dispose(),se.dispose(),Yt.dispose(),G.dispose(),Mt.dispose(),Vt.dispose(),$.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Xe),mt.removeEventListener("sessionend",ys),ri.stop()};function bt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let I=It.autoReset,W=Nt.enabled,K=Nt.autoUpdate,j=Nt.needsUpdate,q=Nt.type;V(),It.autoReset=I,Nt.enabled=W,Nt.autoUpdate=K,Nt.needsUpdate=j,Nt.type=q}function ut(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function st(I){let W=I.target;W.removeEventListener("dispose",st),Dt(W)}function Dt(I){Gt(I),dt.remove(I)}function Gt(I){let W=dt.get(I).programs;W!==void 0&&(W.forEach(function(K){$.releaseProgram(K)}),I.isShaderMaterial&&$.releaseShaderCache(I))}this.renderBufferDirect=function(I,W,K,j,q,xt){W===null&&(W=nt);let Rt=q.isMesh&&q.matrixWorld.determinant()<0,Bt=_d(I,W,K,j,q);pt.setMaterial(j,Rt);let Ft=K.index,Wt=1;if(j.wireframe===!0){if(Ft=T.getWireframeAttribute(K),Ft===void 0)return;Wt=2}let Xt=K.drawRange,zt=K.attributes.position,Qt=Xt.start*Wt,le=(Xt.start+Xt.count)*Wt;xt!==null&&(Qt=Math.max(Qt,xt.start*Wt),le=Math.min(le,(xt.start+xt.count)*Wt)),Ft!==null?(Qt=Math.max(Qt,0),le=Math.min(le,Ft.count)):zt!=null&&(Qt=Math.max(Qt,0),le=Math.min(le,zt.count));let be=le-Qt;if(be<0||be===1/0)return;Mt.setup(q,j,Bt,K,Ft);let pe,ue=yt;if(Ft!==null&&(pe=N.get(Ft),ue=Et,ue.setIndex(pe)),q.isMesh)j.wireframe===!0?(pt.setLineWidth(j.wireframeLinewidth*St()),ue.setMode(U.LINES)):ue.setMode(U.TRIANGLES);else if(q.isLine){let Ht=j.linewidth;Ht===void 0&&(Ht=1),pt.setLineWidth(Ht*St()),q.isLineSegments?ue.setMode(U.LINES):q.isLineLoop?ue.setMode(U.LINE_LOOP):ue.setMode(U.LINE_STRIP)}else q.isPoints?ue.setMode(U.POINTS):q.isSprite&&ue.setMode(U.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))ue.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let Ht=q._multiDrawStarts,_e=q._multiDrawCounts,ie=q._multiDrawCount,un=Ft?N.get(Ft).bytesPerElement:1,Ss=dt.get(j).currentProgram.getUniforms();for(let fn=0;fn<ie;fn++)Ss.setValue(U,"_gl_DrawID",fn),ue.render(Ht[fn]/un,_e[fn])}else if(q.isInstancedMesh)ue.renderInstances(Qt,be,q.count);else if(K.isInstancedBufferGeometry){let Ht=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,_e=Math.min(K.instanceCount,Ht);ue.renderInstances(Qt,be,_e)}else ue.render(Qt,be)};function ee(I,W,K){I.transparent===!0&&I.side===Ae&&I.forceSinglePass===!1?(I.side=He,I.needsUpdate=!0,vo(I,W,K),I.side=mn,I.needsUpdate=!0,vo(I,W,K),I.side=Ae):vo(I,W,K)}this.compile=function(I,W,K=null){K===null&&(K=I),p=Ut.get(K),p.init(W),v.push(p),K.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==K&&I.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let j=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Rt=0;Rt<xt.length;Rt++){let Bt=xt[Rt];ee(Bt,K,q),j.add(Bt)}else ee(xt,K,q),j.add(xt)}),p=v.pop(),j},this.compileAsync=function(I,W,K=null){let j=this.compile(I,W,K);return new Promise(q=>{function xt(){if(j.forEach(function(Rt){dt.get(Rt).currentProgram.isReady()&&j.delete(Rt)}),j.size===0){q(I);return}setTimeout(xt,10)}at.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let $t=null;function Qe(I){$t&&$t(I)}function Xe(){ri.stop()}function ys(){ri.start()}let ri=new Af;ri.setAnimationLoop(Qe),typeof self<"u"&&ri.setContext(self),this.setAnimationLoop=function(I){$t=I,mt.setAnimationLoop(I),I===null?ri.stop():ri.start()},mt.addEventListener("sessionstart",Xe),mt.addEventListener("sessionend",ys),this.render=function(I,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(W),W=mt.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,W,P),p=Ut.get(I,v.length),p.init(W),v.push(p),Y.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ht.setFromProjectionMatrix(Y,Vn,W.reversedDepth),X=this.localClippingEnabled,lt=gt.init(this.clippingPlanes,X),g=Q.get(I,b.length),g.init(),b.push(g),mt.enabled===!0&&mt.isPresenting===!0){let xt=y.xr.getDepthSensingMesh();xt!==null&&Ms(xt,W,-1/0,y.sortObjects)}Ms(I,W,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(z,H),ct=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,ct&&wt.addToRenderList(g,I),this.info.render.frame++,lt===!0&&gt.beginShadows();let K=p.state.shadowsArray;Nt.render(K,I,W),lt===!0&&gt.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,q=g.transmissive;if(p.setupLights(),W.isArrayCamera){let xt=W.cameras;if(q.length>0)for(let Rt=0,Bt=xt.length;Rt<Bt;Rt++){let Ft=xt[Rt];bs(j,q,I,Ft)}ct&&wt.render(I);for(let Rt=0,Bt=xt.length;Rt<Bt;Rt++){let Ft=xt[Rt];Mr(g,I,Ft,Ft.viewport)}}else q.length>0&&bs(j,q,I,W),ct&&wt.render(I),Mr(g,I,W);P!==null&&R===0&&(Tt.updateMultisampleRenderTarget(P),Tt.updateRenderTargetMipmap(P)),I.isScene===!0&&I.onAfterRender(y,I,W),Mt.resetDefaultState(),_=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],lt===!0&&gt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Ms(I,W,K,j){if(I.visible===!1)return;if(I.layers.test(W.layers)){if(I.isGroup)K=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(W);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ht.intersectsSprite(I)){j&&et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Y);let Rt=G.update(I),Bt=I.material;Bt.visible&&g.push(I,Rt,Bt,K,et.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ht.intersectsObject(I))){let Rt=G.update(I),Bt=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),et.copy(I.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),et.copy(Rt.boundingSphere.center)),et.applyMatrix4(I.matrixWorld).applyMatrix4(Y)),Array.isArray(Bt)){let Ft=Rt.groups;for(let Wt=0,Xt=Ft.length;Wt<Xt;Wt++){let zt=Ft[Wt],Qt=Bt[zt.materialIndex];Qt&&Qt.visible&&g.push(I,Rt,Qt,K,et.z,zt)}}else Bt.visible&&g.push(I,Rt,Bt,K,et.z,null)}}let xt=I.children;for(let Rt=0,Bt=xt.length;Rt<Bt;Rt++)Ms(xt[Rt],W,K,j)}function Mr(I,W,K,j){let q=I.opaque,xt=I.transmissive,Rt=I.transparent;p.setupLightsView(K),lt===!0&&gt.setGlobalState(y.clippingPlanes,K),j&&pt.viewport(D.copy(j)),q.length>0&&_o(q,W,K),xt.length>0&&_o(xt,W,K),Rt.length>0&&_o(Rt,W,K),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function bs(I,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new cn(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?ei:_n,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let xt=p.state.transmissionRenderTarget[j.id],Rt=j.viewport||D;xt.setSize(Rt.z*y.transmissionResolutionScale,Rt.w*y.transmissionResolutionScale);let Bt=y.getRenderTarget(),Ft=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(xt),y.getClearColor(E),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),ct&&wt.render(K);let Xt=y.toneMapping;y.toneMapping=yi;let zt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),lt===!0&&gt.setGlobalState(y.clippingPlanes,j),_o(I,K,j),Tt.updateMultisampleRenderTarget(xt),Tt.updateRenderTargetMipmap(xt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let le=0,be=W.length;le<be;le++){let pe=W[le],ue=pe.object,Ht=pe.geometry,_e=pe.material,ie=pe.group;if(_e.side===Ae&&ue.layers.test(j.layers)){let un=_e.side;_e.side=He,_e.needsUpdate=!0,Mh(ue,K,j,Ht,_e,ie),_e.side=un,_e.needsUpdate=!0,Qt=!0}}Qt===!0&&(Tt.updateMultisampleRenderTarget(xt),Tt.updateRenderTargetMipmap(xt))}y.setRenderTarget(Bt,Ft,Wt),y.setClearColor(E,L),zt!==void 0&&(j.viewport=zt),y.toneMapping=Xt}function _o(I,W,K){let j=W.isScene===!0?W.overrideMaterial:null;for(let q=0,xt=I.length;q<xt;q++){let Rt=I[q],Bt=Rt.object,Ft=Rt.geometry,Wt=Rt.group,Xt=Rt.material;Xt.allowOverride===!0&&j!==null&&(Xt=j),Bt.layers.test(K.layers)&&Mh(Bt,W,K,Ft,Xt,Wt)}}function Mh(I,W,K,j,q,xt){I.onBeforeRender(y,W,K,j,q,xt),I.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(y,W,K,j,I,xt),q.transparent===!0&&q.side===Ae&&q.forceSinglePass===!1?(q.side=He,q.needsUpdate=!0,y.renderBufferDirect(K,W,j,q,I,xt),q.side=mn,q.needsUpdate=!0,y.renderBufferDirect(K,W,j,q,I,xt),q.side=Ae):y.renderBufferDirect(K,W,j,q,I,xt),I.onAfterRender(y,W,K,j,q,xt)}function vo(I,W,K){W.isScene!==!0&&(W=nt);let j=dt.get(I),q=p.state.lights,xt=p.state.shadowsArray,Rt=q.state.version,Bt=$.getParameters(I,q.state,xt,W,K),Ft=$.getProgramCacheKey(Bt),Wt=j.programs;j.environment=I.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(I.isMeshStandardMaterial?Yt:se).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?W.environmentRotation:I.envMapRotation,Wt===void 0&&(I.addEventListener("dispose",st),Wt=new Map,j.programs=Wt);let Xt=Wt.get(Ft);if(Xt!==void 0){if(j.currentProgram===Xt&&j.lightsStateVersion===Rt)return Sh(I,Bt),Xt}else Bt.uniforms=$.getUniforms(I),I.onBeforeCompile(Bt,y),Xt=$.acquireProgram(Bt,Ft),Wt.set(Ft,Xt),j.uniforms=Bt.uniforms;let zt=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(zt.clippingPlanes=gt.uniform),Sh(I,Bt),j.needsLights=yd(I),j.lightsStateVersion=Rt,j.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.lightProbe.value=q.state.probe,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.directionalShadowMap.value=q.state.directionalShadowMap,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotShadowMap.value=q.state.spotShadowMap,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMap.value=q.state.pointShadowMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=Xt,j.uniformsList=null,Xt}function bh(I){if(I.uniformsList===null){let W=I.currentProgram.getUniforms();I.uniformsList=lr.seqWithValue(W.seq,I.uniforms)}return I.uniformsList}function Sh(I,W){let K=dt.get(I);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function _d(I,W,K,j,q){W.isScene!==!0&&(W=nt),Tt.resetTextureUnits();let xt=W.fog,Rt=j.isMeshStandardMaterial?W.environment:null,Bt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Zi,Ft=(j.isMeshStandardMaterial?Yt:se).get(j.envMap||Rt),Wt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Xt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),zt=!!K.morphAttributes.position,Qt=!!K.morphAttributes.normal,le=!!K.morphAttributes.color,be=yi;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(be=y.toneMapping);let pe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ue=pe!==void 0?pe.length:0,Ht=dt.get(j),_e=p.state.lights;if(lt===!0&&(X===!0||I!==S)){let tn=I===S&&j.id===_;gt.setState(j,I,tn)}let ie=!1;j.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==_e.state.version||Ht.outputColorSpace!==Bt||q.isBatchedMesh&&Ht.batching===!1||!q.isBatchedMesh&&Ht.batching===!0||q.isBatchedMesh&&Ht.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Ht.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Ht.instancing===!1||!q.isInstancedMesh&&Ht.instancing===!0||q.isSkinnedMesh&&Ht.skinning===!1||!q.isSkinnedMesh&&Ht.skinning===!0||q.isInstancedMesh&&Ht.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Ht.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Ht.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Ht.instancingMorph===!1&&q.morphTexture!==null||Ht.envMap!==Ft||j.fog===!0&&Ht.fog!==xt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==gt.numPlanes||Ht.numIntersection!==gt.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Xt||Ht.morphTargets!==zt||Ht.morphNormals!==Qt||Ht.morphColors!==le||Ht.toneMapping!==be||Ht.morphTargetsCount!==ue)&&(ie=!0):(ie=!0,Ht.__version=j.version);let un=Ht.currentProgram;ie===!0&&(un=vo(j,W,q));let Ss=!1,fn=!1,br=!1,ve=un.getUniforms(),Sn=Ht.uniforms;if(pt.useProgram(un.program)&&(Ss=!0,fn=!0,br=!0),j.id!==_&&(_=j.id,fn=!0),Ss||S!==I){pt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ve.setValue(U,"projectionMatrix",I.projectionMatrix),ve.setValue(U,"viewMatrix",I.matrixWorldInverse);let rn=ve.map.cameraPosition;rn!==void 0&&rn.setValue(U,tt.setFromMatrixPosition(I.matrixWorld)),ft.logarithmicDepthBuffer&&ve.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),S!==I&&(S=I,fn=!0,br=!0)}if(q.isSkinnedMesh){ve.setOptional(U,q,"bindMatrix"),ve.setOptional(U,q,"bindMatrixInverse");let tn=q.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),ve.setValue(U,"boneTexture",tn.boneTexture,Tt))}q.isBatchedMesh&&(ve.setOptional(U,q,"batchingTexture"),ve.setValue(U,"batchingTexture",q._matricesTexture,Tt),ve.setOptional(U,q,"batchingIdTexture"),ve.setValue(U,"batchingIdTexture",q._indirectTexture,Tt),ve.setOptional(U,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(U,"batchingColorTexture",q._colorsTexture,Tt));let wn=K.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&ot.update(q,K,un),(fn||Ht.receiveShadow!==q.receiveShadow)&&(Ht.receiveShadow=q.receiveShadow,ve.setValue(U,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Sn.envMap.value=Ft,Sn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(Sn.envMapIntensity.value=W.environmentIntensity),fn&&(ve.setValue(U,"toneMappingExposure",y.toneMappingExposure),Ht.needsLights&&vd(Sn,br),xt&&j.fog===!0&&rt.refreshFogUniforms(Sn,xt),rt.refreshMaterialUniforms(Sn,j,B,k,p.state.transmissionRenderTarget[I.id]),lr.upload(U,bh(Ht),Sn,Tt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(lr.upload(U,bh(Ht),Sn,Tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue(U,"center",q.center),ve.setValue(U,"modelViewMatrix",q.modelViewMatrix),ve.setValue(U,"normalMatrix",q.normalMatrix),ve.setValue(U,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let tn=j.uniformsGroups;for(let rn=0,Uc=tn.length;rn<Uc;rn++){let zi=tn[rn];Vt.update(zi,un),Vt.bind(zi,un)}}return un}function vd(I,W){I.ambientLightColor.needsUpdate=W,I.lightProbe.needsUpdate=W,I.directionalLights.needsUpdate=W,I.directionalLightShadows.needsUpdate=W,I.pointLights.needsUpdate=W,I.pointLightShadows.needsUpdate=W,I.spotLights.needsUpdate=W,I.spotLightShadows.needsUpdate=W,I.rectAreaLights.needsUpdate=W,I.hemisphereLights.needsUpdate=W}function yd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,W,K){let j=dt.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),dt.get(I.texture).__webglTexture=W,dt.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,W){let K=dt.get(I);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};let Md=U.createFramebuffer();this.setRenderTarget=function(I,W=0,K=0){P=I,w=W,R=K;let j=!0,q=null,xt=!1,Rt=!1;if(I){let Ft=dt.get(I);if(Ft.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Ft.__webglFramebuffer===void 0)Tt.setupRenderTarget(I);else if(Ft.__hasExternalTextures)Tt.rebindTextures(I,dt.get(I.texture).__webglTexture,dt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let zt=I.depthTexture;if(Ft.__boundDepthTexture!==zt){if(zt!==null&&dt.has(zt)&&(I.width!==zt.image.width||I.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(I)}}let Wt=I.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);let Xt=dt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[W])?q=Xt[W][K]:q=Xt[W],xt=!0):I.samples>0&&Tt.useMultisampledRTT(I)===!1?q=dt.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?q=Xt[K]:q=Xt,D.copy(I.viewport),F.copy(I.scissor),A=I.scissorTest}else D.copy(J).multiplyScalar(B).floor(),F.copy(_t).multiplyScalar(B).floor(),A=Z;if(K!==0&&(q=Md),pt.bindFramebuffer(U.FRAMEBUFFER,q)&&j&&pt.drawBuffers(I,q),pt.viewport(D),pt.scissor(F),pt.setScissorTest(A),xt){let Ft=dt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,K)}else if(Rt){let Ft=W;for(let Wt=0;Wt<I.textures.length;Wt++){let Xt=dt.get(I.textures[Wt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Wt,Xt.__webglTexture,K,Ft)}}else if(I!==null&&K!==0){let Ft=dt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ft.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(I,W,K,j,q,xt,Rt,Bt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft){pt.bindFramebuffer(U.FRAMEBUFFER,Ft);try{let Wt=I.textures[Bt],Xt=Wt.format,zt=Wt.type;if(!ft.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ft.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=I.width-j&&K>=0&&K<=I.height-q&&(I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Bt),U.readPixels(W,K,j,q,Ct.convert(Xt),Ct.convert(zt),xt))}finally{let Wt=P!==null?dt.get(P).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(I,W,K,j,q,xt,Rt,Bt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=dt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Rt!==void 0&&(Ft=Ft[Rt]),Ft)if(W>=0&&W<=I.width-j&&K>=0&&K<=I.height-q){pt.bindFramebuffer(U.FRAMEBUFFER,Ft);let Wt=I.textures[Bt],Xt=Wt.format,zt=Wt.type;if(!ft.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ft.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.bufferData(U.PIXEL_PACK_BUFFER,xt.byteLength,U.STREAM_READ),I.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Bt),U.readPixels(W,K,j,q,Ct.convert(Xt),Ct.convert(zt),0);let le=P!==null?dt.get(P).__webglFramebuffer:null;pt.bindFramebuffer(U.FRAMEBUFFER,le);let be=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Qu(U,be,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Qt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xt),U.deleteBuffer(Qt),U.deleteSync(be),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,W=null,K=0){let j=Math.pow(2,-K),q=Math.floor(I.image.width*j),xt=Math.floor(I.image.height*j),Rt=W!==null?W.x:0,Bt=W!==null?W.y:0;Tt.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Rt,Bt,q,xt),pt.unbindTexture()};let bd=U.createFramebuffer(),Sd=U.createFramebuffer();this.copyTextureToTexture=function(I,W,K=null,j=null,q=0,xt=null){xt===null&&(q!==0?(qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=q,q=0):xt=0);let Rt,Bt,Ft,Wt,Xt,zt,Qt,le,be,pe=I.isCompressedTexture?I.mipmaps[xt]:I.image;if(K!==null)Rt=K.max.x-K.min.x,Bt=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,Wt=K.min.x,Xt=K.min.y,zt=K.isBox3?K.min.z:0;else{let wn=Math.pow(2,-q);Rt=Math.floor(pe.width*wn),Bt=Math.floor(pe.height*wn),I.isDataArrayTexture?Ft=pe.depth:I.isData3DTexture?Ft=Math.floor(pe.depth*wn):Ft=1,Wt=0,Xt=0,zt=0}j!==null?(Qt=j.x,le=j.y,be=j.z):(Qt=0,le=0,be=0);let ue=Ct.convert(W.format),Ht=Ct.convert(W.type),_e;W.isData3DTexture?(Tt.setTexture3D(W,0),_e=U.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Tt.setTexture2DArray(W,0),_e=U.TEXTURE_2D_ARRAY):(Tt.setTexture2D(W,0),_e=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,W.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,W.unpackAlignment);let ie=U.getParameter(U.UNPACK_ROW_LENGTH),un=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ss=U.getParameter(U.UNPACK_SKIP_PIXELS),fn=U.getParameter(U.UNPACK_SKIP_ROWS),br=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Wt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Xt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,zt);let ve=I.isDataArrayTexture||I.isData3DTexture,Sn=W.isDataArrayTexture||W.isData3DTexture;if(I.isDepthTexture){let wn=dt.get(I),tn=dt.get(W),rn=dt.get(wn.__renderTarget),Uc=dt.get(tn.__renderTarget);pt.bindFramebuffer(U.READ_FRAMEBUFFER,rn.__webglFramebuffer),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Uc.__webglFramebuffer);for(let zi=0;zi<Ft;zi++)ve&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(I).__webglTexture,q,zt+zi),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.get(W).__webglTexture,xt,be+zi)),U.blitFramebuffer(Wt,Xt,Rt,Bt,Qt,le,Rt,Bt,U.DEPTH_BUFFER_BIT,U.NEAREST);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||dt.has(I)){let wn=dt.get(I),tn=dt.get(W);pt.bindFramebuffer(U.READ_FRAMEBUFFER,bd),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sd);for(let rn=0;rn<Ft;rn++)ve?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,q,zt+rn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,q),Sn?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,xt,be+rn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,xt),q!==0?U.blitFramebuffer(Wt,Xt,Rt,Bt,Qt,le,Rt,Bt,U.COLOR_BUFFER_BIT,U.NEAREST):Sn?U.copyTexSubImage3D(_e,xt,Qt,le,be+rn,Wt,Xt,Rt,Bt):U.copyTexSubImage2D(_e,xt,Qt,le,Wt,Xt,Rt,Bt);pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Sn?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(_e,xt,Qt,le,be,Rt,Bt,Ft,ue,Ht,pe.data):W.isCompressedArrayTexture?U.compressedTexSubImage3D(_e,xt,Qt,le,be,Rt,Bt,Ft,ue,pe.data):U.texSubImage3D(_e,xt,Qt,le,be,Rt,Bt,Ft,ue,Ht,pe):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,xt,Qt,le,Rt,Bt,ue,Ht,pe.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,xt,Qt,le,pe.width,pe.height,ue,pe.data):U.texSubImage2D(U.TEXTURE_2D,xt,Qt,le,Rt,Bt,ue,Ht,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,ie),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,un),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ss),U.pixelStorei(U.UNPACK_SKIP_ROWS,fn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,br),xt===0&&W.generateMipmaps&&U.generateMipmap(_e),pt.unbindTexture()},this.initRenderTarget=function(I){dt.get(I).__webglFramebuffer===void 0&&Tt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Tt.setTextureCube(I,0):I.isData3DTexture?Tt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Tt.setTexture2DArray(I,0):Tt.setTexture2D(I,0),pt.unbindTexture()},this.resetState=function(){w=0,R=0,P=null,pt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var ho=class i extends Me{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Re;let n=this,s=e.color!==void 0?new Ot(e.color):new Ot(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new An,u=new O,d=new O,f=new O,m=new qt,x=new O(0,0,-1),g=new Kt,p=new O,b=new O,v=new Kt,y=new qt,M=this.camera,w=new cn(r,o,{samples:l,type:ei}),R=new Pe({name:c.name!==void 0?c.name:"unspecified",uniforms:_c.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=y,this.material=R,this.onBeforeRender=function(P,_,S){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),m.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(f),b.subVectors(d,x),b.reflect(u).negate(),b.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(m),M.up.reflect(u),M.lookAt(b),M.far=S.far,M.updateMatrixWorld(),M.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=M.projectionMatrix;v.x=(Math.sign(g.x)+F.elements[8])/F.elements[0],v.y=(Math.sign(g.y)+F.elements[9])/F.elements[5],v.z=-1,v.w=(1+F.elements[10])/F.elements[14],g.multiplyScalar(2/g.dot(v)),F.elements[2]=g.x,F.elements[6]=g.y,F.elements[10]=g.z+1-a,F.elements[14]=g.w,n.visible=!1;let A=P.getRenderTarget(),E=P.xr.enabled,L=P.shadowMap.autoUpdate;P.xr.enabled=!1,P.shadowMap.autoUpdate=!1,P.setRenderTarget(w),P.state.buffers.depth.setMask(!0),P.autoClear===!1&&P.clear(),P.render(_,M),P.xr.enabled=E,P.shadowMap.autoUpdate=L,P.setRenderTarget(A);let C=S.viewport;C!==void 0&&P.state.viewport(C),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};ho.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function ur(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new ce,l=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[d].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Lf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][d]);let m=Lf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function Lf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new xe(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<e;m++){let x=h.getComponent(d,m);a.setComponent(d+u,m,x)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var kt=Math.PI,fe=kt*2,Df=kt/180;function Uf(i=351){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}var qy=Uf();function uo(i,t=!1){let e=new ze(i);return e.colorSpace=nn,e.wrapS=e.wrapT=Gs,e.magFilter=t?Ze:gn,e.anisotropy=t?1:4,e.needsUpdate=!0,e}function px(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new Yr(i)}var Nf=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic"],Ff=Nf,Tc=class{constructor(t,e,n){this.scene=t,this.images=e,this.key=n,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=px(),this.r=Uf(n.charCodeAt(0)*17+n.length),this.cube=new Ie,this.bill=new hn}tex(t){return this.maps[t]||(this.maps[t]=uo(this.images[t])),this.maps[t]}surface(t){let e=String(t);if(this.mats[e])return this.mats[e];let n=Nf.indexOf(e),s;if(n<0)s=new Oe({vertexColors:!0});else{let r=n>=18&&n<27,o={vertexColors:!0,map:this.tex(t),side:r?Ae:mn,alphaTest:r?.45:0};["brass","slate","greenroof","walnut"].includes(t)?s=new Pn({...o,specular:t==="brass"?9793084:4602939,shininess:26}):s=new Oe(o),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial"].includes(t)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(t)?.65:.33))}return this.mats[e]=s}put(t,e,n,s,r,o=1,a=1,c=1,l=[0,0,0],h=[1,1],u=16777215,d=!0){let f=typeof e=="number"?"flat":e;f==="flat"&&(u=e);let m=f+Number(d);this.groups.has(m)||this.groups.set(m,{type:f,casts:d,geos:[]});let x=t.index?t.toNonIndexed():t.clone(),{uv:g,position:p}=x.attributes,b=new Float32Array(p.count*3),v=new Ot(u);for(let y=0;y<p.count;y++)b[y*3]=v.r,b[y*3+1]=v.g,b[y*3+2]=v.b,g.setXY(y,g.getX(y)*h[0],g.getY(y)*h[1]);x.setAttribute("color",new xe(b,3)),x.scale(o,a,c),x.applyMatrix4(new qt().makeRotationFromEuler(new ln(...l,"YXZ"))),x.translate(n,s,r),this.groups.get(m).geos.push(x)}box(t,e,n,s,r,o,a,c=[0,0,0],l=[1,1],h=16777215,u=!0){this.put(this.cube,a,t,e,n,s,r,o,c,l,h,u)}panel(t,e,n,s,r,o,a=[0,0,0],c=[1,1],l=16777215,h=!1){this.put(this.bill,o,t,e,n,s,r,1,a,c,l,h)}floor(t,e,n,s,r,o=1,a=1,c=0,l=16777215){this.panel(t,c,e,n,s,r,[-kt/2,0,0],[o,a],l)}cyl(t,e,n,s,r,o,a=s,c=12,l=[0,0,0],h=!0){this.put(new _i(a,s,r,c),o,t,e,n,1,1,1,l,[1,1],16777215,h)}hoop(t,e,n,s,r,o,a=0,c=0,l=fe){this.put(new Qn(s,r,6,Math.max(16,Math.ceil(l*6)),l),o,t,e,n,1,1,1,[a,c,0])}beam(t,e,n,s){let r=new O(...t),o=new O(...e),a=o.clone().sub(r),c=new _i(n,n*1.1,a.length(),7);c.applyQuaternion(new Hn().setFromUnitVectors(new O(0,1,0),a.normalize()));let l=r.lerp(o,.5);this.put(c,s,l.x,l.y,l.z)}mesh(t,e,n,s,r,o=!1){let a=new Me(t,e);return a.position.set(n,s,r),a.castShadow=o,a.receiveShadow=o,this.scene.add(a),a}glow(t,e,n,s,r,o=.6){let a=new Qi(new Li({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:Ln,opacity:o,fog:!1}));return a.position.set(t,e,n),a.scale.set(r,r,1),this.scene.add(a),this.effects.push(c=>a.material.opacity=o*(.94+.06*Math.sin(4*c+t*9))),a}contact(t,e,n,s,r,o=.64){let a=this.mesh(this.bill,new Ve({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:o}),t,e+.018,n);return a.scale.set(s,r,1),a.rotation.x=-kt/2,a}lamp(t,e,n,s,r,o,a=.07){let c=new Qr(s,r,o,1.65);return c.position.set(t,e,n),this.scene.add(c),this.effects.push(l=>c.intensity=r*(1+a*Math.sin(2*l+t*8)+a*.38*Math.cos(6*l))),c}luminous(t,e,n,s,r,o=1.4){return this.mesh(t,new Ve({color:new Ot(r).multiplyScalar(o)}),e,n,s)}finish(){for(let{type:t,geos:e,casts:n}of this.groups.values()){let s=this.mesh(ur(e,!1),this.surface(t),0,0,0,n);s.receiveShadow=!0,s.name=t;for(let r of e)r.dispose()}return this.groups.clear(),this}dispose(){let t=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&t.add(e.material),e.shadow&&e.shadow.dispose()}),t.forEach(e=>e.dispose())}};var fr=14788180,Ec=2636100,dr=9658415,Ac=class extends Tc{plant(t,e,n,s,r="leaves",o=!0){let a=o?3:1;for(let c=0;c<a;c++)this.panel(t,e+c*s*.045,n+c*.035,s,s*.94,r,[-.18-c*.22,(c===1?-1:c===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(t,e,n,s="leaves",r=0){this.cyl(t,r+n*.29,e,n*.067,n*.6,"wood",n*.035,9);for(let o=0;o<8;o++){let a=o*2.4,c=o/8,l=Math.cos(a)*n*c*.42,h=Math.sin(a)*n*c*.39,u=r+n*(.93-c*.38);this.beam([t,r+n*.31,e],[t+l,u,e+h],n*.03,5453611),this.plant(t+l,u,e+h,n*(.54+this.r()*.25),s)}r>=0&&this.contact(t,r,e,n*.88,n*.74)}pot(t,e,n=.8,s="pink",r=0){this.cyl(t,r+n*.26,e,n*.22,n*.52,11031089,n*.35),this.cyl(t,r+n*.49,e,n*.37,n*.1,16759153),this.plant(t,r+n*.78,e,n*1.22,s),r<.1&&this.contact(t,r,e,n*1.7,n)}lantern(t,e,n,s=1,r=0,o=!1){if(r){this.cyl(t,e+r*.5,n,.056*s,r,Ec);for(let[a,c]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(t,e+a,n,c*s,.13,dr);e+=r}this.cyl(t,e,n,.23*s,.11*s,Ec,.17*s,6),this.cyl(t,e+.51*s,n,.33*s,.25*s,Ec,.07*s,6),this.cyl(t,e+.66*s,n,.065*s,.18*s,fr,.025*s),this.luminous(new _i(.18*s,.125*s,.38*s,6),t,e+.22*s,n,16759880,3.6);for(let a=0;a<6;a++){let c=a*kt/3;this.cyl(t+Math.cos(c)*.17*s,e+.22*s,n+Math.sin(c)*.17*s,.017*s,.39*s,dr,.017*s,5)}this.glow(t,e+.2*s,n+.21*s,16755506,2.25*s,.88),o&&this.lamp(t,e+.18*s,n+.4*s,16750656,5.9*s,4.3*s)}column(t,e,n=5,s=.42,r="brick",o=0){this.cyl(t,o+n/2,e,s,n,r,s*.89,12);for(let[a,c,l,h]of[[.17,1.55,.34,r],[.38,1.37,.1,fr],[.51,1.17,.13,r],[n-.41,1.23,.13,fr],[n-.18,1.57,.31,r]])this.cyl(t,o+a,e,s*c,l,h,s*c,12)}rail(t,e,n,s=0,r=!1,o=.78){let a=Math.max(1,Math.round((e-t)/1.8)),c=(e-t)/a,l=r?"wood":"brick";for(let h=0;h<=a;h++){let u=t+h*c;if(this.box(u,s+o*.55,n,.27,1.1*o,.26,l),this.box(u,s+o*1.16,n,.35,.087,.34,fr),h===a)break;if(r)this.beam([u,s+.08,n],[u+c,s+o*.77,n],.044,dr),this.beam([u,s+o*.77,n],[u+c,s+.08,n],.044,dr);else for(let d=1;d<5;d++)this.cyl(u+c*d/5,s+o*.5,n,.068,o*.86,l,.052,7)}this.box((t+e)*.5,s+o*.88,n,e-t,.13,.18,l,[0,0,0],[a,1]),this.box((t+e)*.5,s+.07,n,e-t,.15,.24,l,[0,0,0],[a,1])}barrel(t,e,n=1,s=0){this.cyl(t,s+.43*n,e,.38*n,.86*n,"wood",.38*n);for(let r of[.1,.67,.84])this.cyl(t,s+r*n,e,.393*n,.054*n,Ec);this.cyl(t,s+.878*n,e,.334*n,.025,"wood"),this.contact(t,s,e,1.6*n,1.1*n)}stalls(t,e,n=!0){let s=n?1342849:12535848;this.box(t,.45,e,2.65,.9,1,"wood"),this.box(t,.937,e,2.82,.11,1.14,dr);for(let r of[-1,1])this.cyl(t+r*1.21,1.57,e-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let o=t+(r-4)*.348,a=r%2?16771496:s;this.box(o,2.68,e,.35,.072,1.92,a,[.43,0,0]),this.box(o,2.17,e+.87,.35,.31,.062,a),this.cyl(o,2.024,e+.87,.177,.064,a,.177,12,[kt*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(t+r*.72,1.24,e+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(t-1.22,1.31,e+.36,.72)}arch(t,e,n,s,r="brick"){for(let o=0;o<19;o++){let a=(o+.5)*kt/19;this.box(t+Math.cos(a)*s,e+Math.sin(a)*s,n,o===9?.4:.28,s*.163,.36,r,[0,0,a])}this.hoop(t,e,n+.19,s-.13,.037,fr,0,0,kt)}cog(t,e,n,s,r=.26,o=12683066){let a=new pi;a.position.set(t,e,n),this.scene.add(a);let c=new Pn({color:o,specular:16763748,shininess:28}),l=[];function h(d,f=0,m=0){d.rotateZ(f),d.translate(Math.cos(f)*m,Math.sin(f)*m,0),l.push(d.index?d.toNonIndexed():d)}h(new Qn(s*.86,s*.116,6,40)),h(new _i(.22*s,.22*s,.27*s,16).rotateX(kt/2));for(let d=0;d<20;d++)h(new Ie(.18*s,.125*s,.16*s),fe*d/20,.982*s);for(let d=0;d<8;d++)h(new Ie(s*.7,.087*s,.13*s),kt*d/4,s*.48);let u=new Me(ur(l),c);return u.castShadow=u.receiveShadow=!0,a.add(u),this.effects.push(d=>a.rotation.z=d*r),a}gem(t,e,n,s,r=5435903){let o=this.luminous(new In(s),t,e,n,r,1.65);o.scale.y=1.76;let a=this.mesh(new In(s*1.04),new Ve({color:16772540,wireframe:!0}),t,e,n);a.scale.y=o.scale.y;let c=this.glow(t,e,n+.08,r,6*s);return this.effects.push(l=>{o.position.y=a.position.y=e+.08*Math.sin(l*2.35+t),o.rotation.y=a.rotation.y=l*1.6}),this.hoop(t,e-.19,n,s*1.42,.028,fr,1.34),{core:o,halo:c}}wheel(t,e,n,s,r){let o=this.cog(t,e,n,s,r,9986866);for(let a=0;a<14;a++){let c=fe*a/14,l=this.mesh(new Ie(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);l.material.vertexColors=!1,l.rotation.z=c,l.position.set(s*Math.cos(c),s*Math.sin(c),0),o.add(l)}return this.hoop(t,e,n+s*.2,s*.88,.074,dr),o}water(t,e,n,s,r,o=!1,a=!1){if(!o&&this.reflect&&(["quay","pass","vault"].includes(this.key)||this.battlefield?.mirror)){let h=new ho(new hn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:a?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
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
            }`}});h.position.set(t,e,n),h.rotation.x=-kt/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(u=>h.material.uniforms.clock.value=u);return}let c=new Pe({side:Ae,uniforms:{clock:{value:0},dim:{value:a?.36:1},vertical:{value:o?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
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
      }`}),l=this.mesh(new hn(s,r),c,t,e,n);l.rotation.x=o?0:-kt/2,this.effects.push(h=>c.uniforms.clock.value=h)}};function pr(i,t,e,n,s,r,o,a){i.cyl(t,e+r*.5,n,s,r,o,s,12,[0,0,0],!1),i.cyl(t,e+r,n,s*1.13,.2,15182930,s*1.13),i.cyl(t,e+r+s*.8,n,s*1.24,s*1.65,a,s*.05,10,[0,0,0],!1),i.cyl(t,e+r+s*1.8,n,.08,.65,15182930,.022);for(let c=-1;c<=1;c++){let l=c*.82;i.panel(t+Math.sin(l)*s,e+r-.95,n+Math.cos(l)*s,.47*s,.99,"window",[0,l,0])}}function Cc(i,t,e,n,s){let r=i.mesh(new Cn(s,48),new Ve({map:i.tex("rose")}),t,e,n);i.hoop(t,e,n,s,.094,15182930);for(let o=0;o<3;o++){let a=i.mesh(new Qn(s*(1.24+o*.13),.04,7,76),new Pn({color:15182930,emissive:10440469}),t,e,n,!0);i.effects.push(c=>a.rotation.set(.84+o*.81,c*.27+o*1.39,c*.45,"ZXY"))}i.effects.push((o,a)=>r.rotation.z=o*(a.stage>=8?.36:.083)),i.glow(t,e,n+.2,4127487,s*2.69,.58)}var Nn=14459988,Un=9918253,yn=5715501,Bf=2437950,Of=1533817,he=[0,0,0];function rh(i,t,e,n,s=.76){i.cyl(t,e+s*.5,n,.086,s,"wood"),i.cyl(t,e+s,n,.123,.104,Nn)}function ii(i,t,e,n,s=0,r=.65){let o=Math.ceil(Math.abs(n-e)/1.6);for(let a=0;a<=o;a++)rh(i,t,s,e+a*(n-e)/o,r);for(let a of[.28,.91])i.beam([t,s+r*a,e],[t,s+r*a,n],.053,yn)}function ds(i,t=0){for(let e of Tn[i.key].tiles.slice(t)){let{l:n,n:s,r,b:o,h:a,end:c,mat:l}=e,h=r-n,u=o-s,d=(r+n)/2,f=(o+s)/2,m=l==="wood"||l==="walnut",x=l==="moss"?"moss":i.key==="quay"?"quaywall":"brick";if(a===c){let b=m?.28:i.key==="spire"?a+5.65:i.key==="quay"?a+1.65:2.72;if(i.box(d,a-b/2-.019,f,h,b,u,m?"wood":x,he,[Math.ceil(h/3),Math.ceil(b/3)]),i.floor(d,f,h,u,l,h/(m?3:3.6),u/(m?2.8:3.6),a),i.box(d,a-.12,o-.01,h,.21,.14,m?"wood":x,he,[h/2,1]),m)for(let v of[n+.18,r-.18]){i.box(v,a-.19,f,.17,.33,u+.12,"wood",he,[1,u/2.5]);for(let y=s+.2;y<o;y+=2.73)i.cyl(v,a-2.1,y,.128,4.2,"wood")}continue}let g=Math.ceil(Math.abs(a-c)/.158),p=u/g;for(let b=0;b<g;b++){let v=s+(b+.5)*p,y=yo(e,v)+.019,M=m?.29:y-c+.31;if(i.box(d,y-M/2,v,h,M,p+.002,l,he,[Math.round(h/1.55),1]),i.box(d,y-.017,v+p*.5,h,.039,.037,b%4===0?Nn:m?Un:12558965),b%4===0)for(let w of[n+.19,r-.19])i.box(w,y+.008,v,.14,.011,p*.68,"brass")}for(let b of[n+.02,r-.02]){let v=Math.ceil(u/1.77);for(let y=0;y<=v;y++){let M=s+y*u/v;rh(i,b,yo(e,M),M,.68)}for(let y of[.12,.62])i.beam([b,a+y,s],[b,c+y,o],y>.2?.064:.092,y>.2?Nn:yn)}}}function bi(i,t,e,n,s,r,o,a=2){let c=o==="watch",l=o==="custom",h=l||o==="lab",u=c||o==="lab",d=s/2,f=a*2.62+.52,m=h?"greenroof":"clay",x=n-r/2,g=l?16698017:c?16768956:h?11062466:16769976;i.box(t,(e-1.92)*.5,x,s+.68,e+1.95,r+.46,"quaywall",he,[2,2]),i.box(t,e-.27,n+.55,s+.63,.51,1.01,"quaywall",he,[3,1]),i.box(t,e+f*.5-.07,x,s,f+.14,r,"lime",he,[2,2],g),i.box(t,e+.33,x,s+.15,.66,r+.15,"quaywall",he,[3,1]);for(let b=0;b<=a;b++){let v=e+(b?b*2.62+.4:.61);if(i.box(t,v,x,s+.25,.145,r+.26,"wood",he,[3,1]),b>0&&b<a){i.panel(t,v+1.3,n+.097,s-.14,2.56,"bay",he,[2,1]);for(let y of[-1,1])i.panel(t+y*(d+.02),v+1.31,x,r-.1,2.6,"bay",[0,y*kt/2,0],[2,1])}}for(let b of[-1,1]){let v=t+b*(d-.09);for(let M of[n,x,n-r])i.box(v+b*.07,e+f*.5,M,.19,f,.19,"wood",he,[1,3]);for(let M=0;M<3;M++){let w=n-r*(M+.5)/3;i.panel(v+b*.126,e+1.6,w,1.21,1.76,"window",[0,b*kt/2,0])}let y=t+b*(d+1)*.49;i.box(y,e+1.56,n+.14,d-1.1,2.4,.16,"wood"),i.panel(y,e+1.6,n+.231,d-1.27,2.2,u?"horology":"window"),i.box(y,e+.57,n+.34,d-1.06,.19,.56,"wood");for(let M=-1;M<=1;M++)i.plant(y+M*.52,e+.75,n+.61,.74,M===0||!u?"pink":"ivy",!1);i.box(y,e+2.82,n+.4,d-.69,.14,1.06,m,[.45,0,0],[1.8,1]),i.lantern(t+b*1.08,e+1.72,n+.48,.79);for(let M of[n+.17,n-r-.13])i.beam([v,e+2.19,M],[v-b*.88,e+2.99,M],.082,yn);if(a>1)for(let M=0;M<3;M++)i.plant(y+(M-1)*.55,e+3.28,n+.34,1.15+M*.15,M===1?"pink":"ivy",!1)}i.panel(t,e+1.33,n+.14,2.05,2.6,o==="pump"?"lift":"portal"),i.arch(t,e+1.68,n+.19,1.01);for(let b=0;b<3;b++)i.box(t,e+.03+b*.073,n+.73-b*.22,2.34-.13*b,.092,.25,"brick",he,[2,1]);let p=r*.37;for(let b of[-1,1]){i.box(t,e+f+p/2-.06,x+b*r*.25,s+.74,.19,r*.68+.64,m,[b*.64,0,0],[s/2.23,1.64]);for(let y of[-1,1])i.beam([t+b*d,e+f+p,x],[t+b*d,e+f-.03,x+y*r*.5],.11,yn);let v=new ce;v.setAttribute("position",new te([0,0,b*r/2,0,0,-b*r/2,0,p,0],3)),v.setAttribute("uv",new te([0,0,1,0,.5,1],2)),v.computeVertexNormals(),i.put(v,"lime",t+b*d,e+f,x,1,1,1,he,[1,1],g)}if(i.box(t,e+f+p,x,s+.68,.22,.26,Un),i.box(t+d*.62,e+f+p,x-.57,.68,1.97,.71,"quaywall"),i.box(t+d*.62,e+f+p+1,x-.57,.88,.24,.88,"brick"),c||o==="lab"){let b=c?.92:1.35,v=e+f-.63;i.cyl(t,v,n+.34,b+.09,.26,Un,b+.09,32,[kt/2,0,0]),i.put(new Cn(b,48),c?"dial":"rose",t,v,n+.48),i.hoop(t,v,n+.51,b,.062,Nn),c||i.cog(t,v,n+.54,b*1.22,.08)}(l||o==="pump")&&i.panel(t,e+f-.93,n+.39,1.24,1.89,"banner"),i.glow(t,e+1.1,n+.68,16752953,2.4,.61),(u||l)&&i.lamp(t,e+1.67,n+.86,16751666,6.7,4.3)}function mx(i,t,e,n){for(let[s,r,o,a]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])i.cyl(t,e+r,n,s,o,a,s,14);for(let s of[1.14,.77]){let r=e+(s>1?.429:1.19);i.hoop(t,r,n,s,.069,Nn,kt/2);let o=i.luminous(new Cn(s,32),t,r+.015,n,3653052,.85);o.rotation.x=-kt/2}for(let s=0;s<9;s++){let r=fe*s/9,o=c=>new O(t+Math.cos(r)*c,e,n+Math.sin(r)*c),a=new is(o(.61).setY(e+1.19),o(1.05).setY(e+1.38),o(1.06).setY(e+.44));i.luminous(new $r(a,7,.024,5),0,0,0,10616319,.85)}i.gem(t,e+1.79,n,.254),i.lamp(t,e+1.22,n,5171702,4.9,3.8)}function fo(i,t,e,n,s){let r=a=>[t+a*(e-t),n-.88*Math.sin(a*kt),s+.45*a],o=Math.floor((e-t)/.55);for(let a=0;a<o;a++){let c=r(a/o),l=r((a+1)/o);i.beam(c,l,.017,yn);let[h,u,d]=r((a+.5)/o);a%4===0?i.lantern(h,u-.34,d,.43):i.cyl(h,u-.29,d,.007,.55,[10238248,16636313,1214863][a%3],.26,3,[.23,.34,.05])}}function po(i,t,e,n=!0){let s=(r,o,a)=>{let c=r/10,l=.29*Math.pow(Math.abs(2*c-1),3);return[t-1.97+3.91*c,a+l,e+o*(.22+.62*Math.sin(.37+c*2.78)-.21*c)*(.98+.44*(a+.6))]};for(let r of[-1,1]){for(let o=0;o<10;o++){for(let a=0;a<6;a++){let c=-1.31+.133*a;i.beam(s(o,r,c),s(o+1,r,c),a===5?.074:.094,[yn,3236964,Of,8798500,yn,14196307][a])}o%2===0&&i.beam(s(o,r,-1.21),s(o,r,-.54),.047,Un),i.beam(s(o,r,-1.15),s(o,0,-1.15),.19,yn)}for(let o of[0,10])i.beam(s(o,r,-.61),s(o,0,-.61),.079,Un)}for(let r of[0,10])for(let o=0;o<5;o++)i.beam(s(r,-1,-1.25+o*.136),s(r,1,-1.25+o*.136),.095,yn);for(let r of[1,3,7,9])i.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(i.barrel(t-.71,e,.51,-1.07),i.box(t-1.24,-.73,e,.49,.44,.41,"brass"),i.lantern(t+1.51,-.53,e-.14,.51),i.cyl(t+1.87,-.56,e,.073,.79,Un),i.beam([t-1.77,-.64,e+.19],[t-1.77,-.05,e+.19],.041,Un),n){i.cyl(t,.68,e,.061,3.47,"wood",.039),i.beam([t-1.43,.11,e],[t+1.47,.11,e],.039,Nn),i.panel(t-.39,2.41,e,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){i.beam([t,2.21,e],[t+1.82*r,-.38,e],.014,yn);let o=(a,c)=>[t+r*(.066+1.29*(1-c)*a),.13+2.1*c+.067*a,e+.28*Math.sin(a*kt)*(1-c)+.06*r*a];for(let a=0;a<7;a++){let c=a/7,l=(a+1)/7,h=[],u=[];for(let f=0;f<6;f++){let m=f/6,x=(f+1)/6;for(let[g,p]of[[m,c],[x,c],[x,l],[m,c],[x,l],[m,l]])h.push(...o(g,p)),u.push(g,p)}let d=new ce;d.setAttribute("position",new te(h,3)),d.setAttribute("uv",new te(u,2)),r<0&&d.setIndex(Array.from({length:h.length/3},(f,m)=>h.length/3-1-m)),d.computeVertexNormals(),i.put(d,a===1||a===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),i.beam(o(0,c),o(1,c),.009,Un)}}}}function kf(i){let e=new In(1,0),n=new Ve,s=new ye,r=new ts(e,n,52);r.frustumCulled=!1,i.scene.add(r);let o=Array.from({length:52},(a,c)=>(r.setColorAt(c,new Ot([16762717,15164973,16572315,14129207][c%4])),[i.r()*26-13,i.r()*25-17,i.r()*6,.58+i.r()*.64]));i.effects.push(a=>{for(let c=0;c<52;c++){let[l,h,u,d]=o[c],f=(a*d+u)%6;s.position.set(l+.83*Math.sin(a*d+c)+f*.2,6.5-f,h+.44*Math.cos(a+c)),s.rotation.set(a*d*1.5,c+a*1.74,c+Math.cos(a*d)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-f)*2.1,f*3)),s.updateMatrix(),r.setMatrixAt(c,s.matrix)}r.instanceMatrix.needsUpdate=!0}),i.track.push(r)}function zf(i){i.water(0,-1.29,-6,97,86),ds(i);for(let[t,e,n,s]of[[0,.95,4.67,4.67],[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])i.floor(t,e,n,s,"cobble",n/3,s/3,.009);i.floor(0,.95,2.81,2.81,"compass",1,1,.021);for(let t of[1.88,1.98])i.hoop(0,.031,.95,t,.023,Nn,kt/2);for(let t of[-1,1]){i.box(t*5.12,.021,.94,6.1,.024,.033,Nn);for(let e of[-2.54,4.54])for(let n=0;n<6;n++)i.floor(t*(2.78+n*1.65),e,1.65,.47,"mosaic",4,1,.019);i.rail(t<0?-13:2.03,t<0?-2.03:13,4.99,0,!1,.61),i.lantern(t*2.37,0,4.84,1,1.65,!0),i.pot(t*3.08,4.7,.92,t<0?"pink":"daisy"),i.lantern(t*2.4,0,-2.64,1,2.16,!0),i.lantern(t*2.39,2.4,-8.12,.97,1.64),i.pot(t*2.79,-8.4,1.02,"daisy",2.4),i.pot(t*8.59,-1.99,1.13,"leaves"),i.lantern(t*9.1,.09,-4.78,.87,1.76),i.tree(t*13.38,-6.26,5.6,t>0?"leaves":"autumn",-.25),i.tree(t*13.62,-12.69,6.89,"leaves",1.45),i.tree(t*11.73,4.21,4.42,t<0?"leaves":"autumn"),i.tree(t*7.21,1.23+(t<0?1.32:0),3.34,t<0?"autumn":"leaves"),i.cyl(t*7.21,.195,1.23+(t<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let e=0;e<11;e++){let n=e*2.39,s=Math.cos(n),r=Math.sin(n);i.plant(t*7.21+s*.81,.52,1.23+(t<0?1.32:0)+r*.81,.76,e%3?"pink":"leaves",!1),i.plant(t*(2.49+.98*e),-.12,5.21,1.14+i.r()*.75,e%4?"ivy":"daisy",!1)}ii(i,t*13,-3,4.69),ii(i,t*13,-13.9,-8.1,2.4),i.rail(t<0?-8.9:2.29,t<0?-2.29:8.94,-8.1,2.4,!0,.56)}bi(i,-5.57,0,-3,6.22,4.93,"watch"),bi(i,5.57,0,-3,6.22,4.93,"custom"),bi(i,-10.84,2.4,-14,5.76,4.67,"pump"),bi(i,5.92,2.4,-14,6.8,5.61,"lab",3),bi(i,12.33,2.4,-15.36,5.73,4.33,"watch"),bi(i,-14.97,-.52,-.51,4,5.4,"side",3),bi(i,15.62,-.72,1.11,5.09,6.71,"side",2),kf(i),i.stalls(-10.5,-.29),i.barrel(-9.18,-.49),i.barrel(10.94,3.25),i.barrel(6.88,10.04),i.barrel(6.21,10,.91);for(let t of[-1.9,1.9])for(let e of[5.31,7.49,10.37])rh(i,t,0,e,.81);i.lantern(-1.84,0,10.22,.94,1.18,!0),i.rail(2.24,7.53,7.46,0,!0,.49);for(let[t,e,n]of[[-5.24,7.48,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])po(i,t,e,n);fo(i,-2.78,2.78,4.73,-5.95),fo(i,8.11,13.42,3.81,-2.81),fo(i,-13.27,-8.47,4.42,-2.21),mx(i,0,2.4,-11.04);for(let t of[-1,1])i.floor(t*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);i.rail(-8.06,-5.72,-13.93,2.4),i.rail(-2.22,2.47,-13.93,2.4),i.rail(-8.96,.96,-20.86,3.9),i.rail(-8.98,-5.78,-17.12,3.9,!0,.54),i.rail(-2.21,.93,-17.12,3.9,!0,.54),ii(i,-8.91,-20.95,-17,3.9),ii(i,.93,-21,-17,3.9),i.tree(-7.9,-20.17,4.76,"autumn",3.9),i.lantern(-.06,3.9,-20.77,.89,1.34,!0),i.pot(-1.07,-20.45,.88,"pink",3.9),i.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let t=-5;t<6;t++){let e=t*3.42;i.column(e,-25.33,6.72,.41,"quaywall",-1.6),i.arch(e+1.71,3.27,-25.33,1.69),t%3===0&&i.water(e+1.71,1.34,-25.85,1.19,5.54,!0)}i.rail(-18,18,-25.33,5.09),i.box(0,4.99,-25.33,37,.31,1.42,"brick",he,[11,1]);for(let t=-6;t<=6;t++){let e=t*3.46,n=-31-i.r()*6,s=5+i.r()*8;i.box(e,s/2-2,n,3.63,s,4,"bay",he,[1,4],16765621,!1),i.cyl(e,s-.6,n,2.94,3.22,t%2?"greenroof":"clay",.26,4,[0,kt*.25,0],!1)}}function Vf(i){i.water(0,-2.34,-6,83,72),ds(i);for(let t=-8;t<=8;t++){let e=t*2.12,n=-20.33-i.r()*3,s=7.3+i.r()*6;i.box(e,s/2-3,n,2.78,s,4.38,"moss",he,[1,3],8763526,!1),i.tree(e,n,s*.62,"leaves",s-3),t%3===0&&i.water(e,s/2-3,n+2.23,1.57,s,!0),i.plant(e,s-3,n+2.25,2.67,"ivy")}for(let t of[-1,1]){i.rail(t<0?-11.98:5.14,t<0?-5.14:11.98,7.93,0,!0,.6),i.rail(t<0?-12:4.1,t<0?-11.01:6.55,-6,2.1,!0,.52),i.rail(t<0?-7.29:10.11,t<0?-4.1:12,-6,2.1,!0,.52),ii(i,t*11.91,-1.95,7.8),ii(i,t*5.12,-1.91,4.47),i.tree(t*11.21,6.57,4.86,t>0?"autumn":"pine"),i.tree(t*11.62,-1.47,5.29,t<0?"autumn":"leaves"),i.tree(t*11.84,-10.44,6.39,t<0?"leaves":"autumn",2.1),i.tree(t*3.29,-15.6,4.91,"leaves",3.55),i.rail(t<0?-4:1.64,t<0?-1.64:4,-9.5,2.1,!0,.58),i.lantern(t*4.07,2.1,-6.42,.85,1.61,!0),i.lantern(t*4.83,0,7.08,.9,1.7,!0),i.wheel(t*4.79,.39,-3.31,1.84,.26*t),i.water(t*4.59,.08,-5.74,1.81,4.97,!0),i.water(t*5.32,1.22,-12.65,1.68,7.82,!0),i.box(t*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",he,[1,3]),i.tree(t*5.42,-13.71,4.44,"autumn",5.03);for(let e=0;e<12;e++){let n=t*(5.28+e*.57);i.plant(n,.18,8.08,.82+i.r()*.87,e%3?"leaves":"fungi",!1),i.plant(n,2.11,-5.88,.97+i.r()*.67,e%4?"ivy":"pink",!1),i.plant(t*12.14,.48,-1.81+e*.77,1.39,e%3?"grass":"fungi")}for(let e=0;e<5;e++)i.tree(t*(13.36+i.r()*2),-10+e*4.5,5+i.r()*4,e%2?"leaves":"pine",-1);i.column(t*1.93,-15.19,3.13,.31,"moss",3.55)}for(let t of[-1,1]){i.box(t*8,-1.87,-8.51,7.94,3.37,4.89,"moss",he,[2,1]),i.box(t*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),i.column(t*3.79,-7.87,4.96,.42,"moss",-3),i.column(t*3.79,6.16,2.77,.36,"moss",-3),i.beam([t*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,yn),i.beam([t*3.79,-1.95,6.16],[0,-.19,6.16],.12,yn),i.beam([t*4.86,-.21,-3.31],[t*4.86,-.21,-6.09],.21,Un),i.column(t*4.81,-3.32,2.91,.24,"moss",-3.1);for(let e=0;e<8;e++)i.plant(t*4.91,.06,1.76+e*.37,.68,e%2?"grass":"ivy",!1),i.plant(t*(4.27+e*.38),2.21,-5.81,.89,e%3?"ivy":"daisy",!1)}i.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",he,[2,2]),kf(i);for(let t of[-1,1]){for(let e=0;e<6;e++){let n=t*(4.84+e*.96),s=-10.91+.13*Math.sin(e);i.plant(n,2.46,s,1.13+i.r()*.32,e%2?"pine":"grass"),i.plant(n,2.38,s+.36,.69,e%2?"daisy":"fungi",!1),i.plant(t*(5.53+e*.75),.27,7.84,.93,e%3?"pink":"grass",!1),i.plant(t*(1.64+e*.36),3.81,-15.72,1.08,e%3?"ivy":"pink",!1)}for(let e=0;e<9;e++){let n=kt*e/8;i.cyl(t*(4.61+1.22*Math.cos(n)),-2.21,-5.72+1.51*Math.sin(n),.37+i.r()*.32,.48+i.r()*.51,"moss",.26+i.r()*.18,7)}for(let e=0;e<4;e++){let n=i.glow(t*(4.63+.85*Math.cos(e*2.4)),-1.91,-5.49+.66*Math.sin(e*2.4),12320765,3.47,.31);i.effects.push(s=>{n.position.y=-1.88+.29*Math.sin(1.8*s+e),n.material.opacity=.21+.13*Math.cos(s*1.87+e)})}}i.arch(0,6.57,-15.19,1.92,"moss");for(let t=-4;t<5;t++)i.plant(t*.42,6.54+Math.sqrt(3.6-t*t*.175),-14.92,1.33+i.r(),"ivy",!1);i.rail(-5,5,4.58,0,!0,.57),i.rail(-5,5,7.14,0,!0,.52),i.rail(-4,4,-6.51,2.1,!0,.53);for(let[t,[e,n,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){i.column(e,n,1.13,.29,"brick",s);let r=i.gem(e,s+1.94,n,.344),o=i.lamp(e,s+1.52,n+.17,4061951,5,3);i.effects.push((a,c)=>{let l=c.relay.includes(t)?16756515:5042175;r.core.material.color.setHex(l).multiplyScalar(2.55),r.halo.material.color.setHex(l),o.color.setHex(l)}),i.hoop(e,s+.03,n,.63,.031,Nn,kt/2)}for(let t of[-1,1])i.column(11.07*t,2.32,3.73,.41,"moss"),i.panel(11.07*t,2.74,2.79,.87,1.46,"banner"),i.lantern(11.07*t,1.13,2.93,.7)}function oh(i){let t=i.key==="clock";i.scene.background.setHex(1446427),ds(i),i.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",he,[5,1]),i.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",he,[3,1]);for(let e of[-1,1]){i.box(e*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",he,[2,1]),i.panel(e*3.91,-.47,4.91,4.41,1.05,"shelf",he,[3,1]),i.box(e*3.91,-.05,3.99,4.49,.11,1.89,"wood",he,[2,1]);for(let n=0;n<4;n++)i.box(e*2.87,.065+.14*n,3.99,1.12,.135,.87,[yn,Nn,Bf,Un][n],[0,.16*n,0]);i.pot(e*4.79,4.08,1.16,"leaves")}i.box(0,2.25,-6.1,13,6.92,.41,"lime",he,[3,2],t?9721661:7638407),i.box(0,4.76,-5.73,12.68,.28,.57,"wood",he,[4,1]);for(let e=-2;e<=2;e++){let n=e*2.35;i.panel(n,2.42,-5.81,2.31,4.52,Math.abs(e)===1?"window":t?"horology":"shelf",he,[1,2]),i.column(n-1.14,-5.68,5,.128,"wood"),i.box(n,.44,-5.29,2.33,.89,1.14,"walnut"),e%2&&i.lantern(n,1.18,-4.97,.91,0,!0)}i.put(new Cn(1.65,40),t?"dial":"compass",0,3.39,-5.44),i.hoop(0,3.39,-5.39,1.68,.11,Nn),i.glow(0,3.39,-5.3,16758329,4,.42),i.floor(0,.89,3.16,4.19,t?"rug":"mosaic",1,2,.021),i.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let e of[-1,1]){i.box(e*6.27,2.08,-1.57,.58,5.33,9.45,"wood",he,[3,2]);for(let n=0;n<4;n++)i.panel(e*5.97,1.88,-4.73+n*2.15,2.19,3.71,n%2?"shelf":"bay",[0,-e*kt/2,0]);i.column(e*5.83,2.64,4.77,.27,"wood"),i.lantern(e*1.82,.06,2.94,1,1.37,!0),i.rail(e<0?-6:1.71,e<0?-1.71:6,3,0,!0,.61),i.pot(e*5.21,2.22,1.42,"leaves"),i.pot(e*4.5,2.38,.91,"pink"),i.box(e*4.08,.57,e<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),i.box(e*4.08,1.21,e<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),i.lantern(e*5.34,1.29,e<0?-1.84:-2.56,.77),i.rail(e<0?-4:1.31,e<0?-1.31:4,7.87,-.9,!0,.77),ii(i,e*3.91,5,7.94,-.9),i.pot(e*3.05,5.58,.92,t?"pink":"leaves",-.9),t?i.cog(e*2.09,1.71,-4.84,.91,e*.37):i.panel(e*3.74,3.55,-5.28,1.11,2.36,"banner")}i.box(-3.72,1.42,-1.61,1.56,.16,.94,Un,[.21,0,0]),i.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),i.glow(-3.76,1.56,-1.46,4653038,1.76,.77),i.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let e=0;e<6;e++)i.box(4.42,1.327+e*.128,-2.38,.92,.119,.57,[Un,Bf,Nn,Of][e%4],[0,i.r()*.6,0]);t?(i.cog(3.36,1.95,-2.39,.65,.54),i.cog(4.12,2.53,-2.44,.36,-.91)):(i.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),i.gem(3.31,2.61,-2.46,.28))}function Hf(i,t,e){let n=new O(12.4,16.22,-6.7),s=n.clone().normalize(),r=s.clone().cross(new O(0,1,0)).normalize(),o=r.clone().cross(s),a=28/t.shadow.mapSize.x,c=26/t.shadow.mapSize.y;i.effects.push(()=>{let l=e.dot(r),h=e.dot(o),u=t.target.position.copy(e);u.addScaledVector(r,Math.round(l/a)*a-l).addScaledVector(o,Math.round(h/c)*c-h),t.position.copy(u).add(n)})}function Gf(i){let t=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let e of i.scene.children){if(!t.has(e.name))continue;let n=["grass","pink","ivy","daisy"].includes(e.name)?.029:.063,s=o=>{o.uniforms.gustTime=i.sunTime,o.vertexShader=`uniform float gustTime;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${n.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)},r=e.material.onBeforeCompile;if(e.material.onBeforeCompile=o=>{r(o),s(o)},e.material.customProgramCacheKey=()=>e.name+"-leaves",e.castShadow){let o=new tr({depthPacking:gc,map:e.material.map,alphaTest:e.material.alphaTest,side:Ae});o.onBeforeCompile=s,o.customProgramCacheKey=()=>e.name+"-wind-depth",e.customDepthMaterial=o,i.track.push(o)}}}function ah(i,t,e,n,s){let r=t.map(([c,l])=>new O(c,e,l)),o=[0];for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c];i.beam(l.toArray(),h.toArray(),.018,"brass"),o.push(o.at(-1)+l.distanceTo(h))}for(let c of[r[0],r.at(-1)])i.cyl(c.x,c.y,c.z,.092,.026,13933378,.092,10,[0,0,0],!1),i.cyl(c.x,c.y+.015,c.z,.053,.02,1393746,.053,10,[0,0,0],!1);let a=i.glow(0,0,0,s,.38,.88);i.effects.push(c=>{let l=(.22*c+n)%1,h=l*o.at(-1),u=1;for(;u<o.length-1&&h>o[u];)u++;a.position.lerpVectors(r[u-1],r[u],(h-o[u-1])/(o[u]-o[u-1])),a.position.y+=.041,a.material.opacity*=Math.min(l*10,1,(1-l)*10)})}function gx(i){for(let t of[-1,1])for(let e=0;e<3;e++){let n=e*.149;if(i.key==="lab"){let s=1.2+t*(.95+n);ah(i,[[s,-1.64],[s,-1.33+n],[s+t*.62,-.71+n],[s+t*(1.4+e*.71),-.71+n]],.024,.061*e,5110766)}if(i.key==="spire"){let s=t*(2.32+n);ah(i,[[s,-13.86],[s,-12.37+n],[s+t*.84,-11.53+n],[t*(4.6+e*.69),-11.53+n]],3.426,.1*e,8911615)}if(i.key==="vault"){let s=t*(1.02+n);ah(i,[[s,-2.06],[s,-1.52+n],[s+t*.91,-.61+n],[t*(3.7+e*.31),-.61+n]],.027,.062*e,16698239)}}}function ch(i,t,e,n,s){for(let r=0;r<48;r++){let o=fe*r/48,a=Math.cos(o),c=Math.sin(o),l=r%4===0;i.box(t+s*a,e,n+s*c,l?.19:.089,.019,l?.039:.022,l?"brass":16108934,[0,-o,0],[1,1],16777215,!1),l&&i.cyl(t+(s-.165)*a,e,n+(s-.165)*c,.04,.023,5357758,.04,6,[0,0,0],!1)}}function Rc(i,t,e,n,s){let r=new In(1,0);for(let o=0;o<n;o++){let a=o*2.399,c=.77+2.27*i.r()**2,l=t+Math.cos(a)*c,h=e+Math.sin(a)*c*.68;if(h>4.9||Math.abs(l)>12.84||h<-2.43)continue;let u=.034+.058*i.r(),d=.029+.009*i.r();i.put(r,s[o%s.length],l,d,h,u,.012,u*.45,[.12,i.r()*kt,.19],[1,1],16777215,!1)}r.dispose()}function mr(i,t,e,n,s,r){let o=new ce,a=new Float32Array(r*3),c=new Float32Array(r*4);for(let u=0;u<r*4;u++)c[u]=i.r();let l=new xe(a,3).setUsage(co);o.setAttribute("position",l);let h=new es(o,new Di({map:i.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:Ln}));h.frustumCulled=!1,i.scene.add(h),i.effects.push(u=>{for(let d=0;d<r;d++){let f=d*4,m=(c[f]+u*(.73+.34*c[f+1]))%1,x=c[f+2]-.5;l.setXYZ(d,t+x*s*(1+.5*m),e+(.34+c[f+1]*.84)*4*m*(1-m),n+m*c[f+3]*1.04)}l.needsUpdate=!0})}function Wf(i){if(i.key==="quay"){ch(i,0,.046,.95,1.933);for(let t of[-1,1]){Rc(i,t*7.21,t<0?2.55:1.23,77,t<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),Rc(i,t*2.8,-2.45,36,[16631680,16287883,16759505]);for(let e=0;e<3;e++){let n=t*1.91,s=5.31+[0,2.18,5.06][e];for(let r of[.58,.638,.696])i.hoop(n,r,s,.107,.022,13149291,kt/2)}}mr(i,0,2.836,-10.88,1.68,68)}if(i.key==="pass")for(let t of[-1,1]){mr(i,t*4.55,-2.25,-5.67,1.91,123),mr(i,t*5.32,2.13,-12.52,1.64,65);let e=i.glow(t*5.32,2.22,-12.37,8847359,3.03,.42);i.effects.push(n=>e.scale.x=3.03+.31*Math.sin(n*1.17));for(let n=0;n<6;n++){let r=t*(1.53+n*.41);i.plant(r,2.12,-6.56,.62+i.r()*.4,n%2?"ivy":"leaves",!1)}}i.key==="spire"&&(ch(i,0,3.442,-13.45,1.97),ch(i,0,.042,4,2.084)),["lab","spire","vault"].includes(i.key)&&gx(i)}var qn=13999448,mo=8736820,lh=2306372;function Xf(i,t){let e={time:{value:0},charge:{value:0},tide:{value:new Ot(2809855)}};t.material.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 floorPoint;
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
      #include <opaque_fragment>`)},i.tide=e;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])i.hoop(0,.018,0,s,.022,s===1.89||s===4.49?mo:qn,kt/2);let n=(s,r,o,a,c,l)=>i.box(Math.cos(r)*s,.023,Math.sin(r)*s,o,a,c,l,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=fe*s/128,o=s%8===0;if(n(4.57,r,o?.32:.145,.018,o?.052:.022,qn),s%2===0&&n(2.18,r,o?.19:.087,.022,.025,o?qn:mo),!!o){n(5.62,r,6.52,.018,.028,mo),n(3.05,r+.049,1.12,.017,.016,qn),n(3.05,r-.049,1.12,.017,.016,qn);for(let a of[2.4,4.57,6.73]){let c=Math.cos(r)*a,l=Math.sin(r)*a,h=a===4.57?.139:.091;i.cyl(c,.039,l,h,.024,mo,h*1.15,8),i.cyl(c,.054,l,h*.65,.024,qn,h*.51,6)}}}i.cyl(0,.014,0,1.63,.044,lh,1.63,64),i.cyl(0,.039,0,1.58,.023,mo,1.58,64),i.cyl(0,.051,0,1.545,.025,1255482,1.545,64),i.hoop(0,.071,0,1.36,.017,qn,kt/2);for(let s=0;s<4;s++){let r=kt*(.25+s*.5);for(let o=-4;o<=4;o++){let a=.85*Math.cos(r)+o*.117*Math.sin(r),c=.85*Math.sin(r)-o*.117*Math.cos(r);i.box(a,.072,c,.38+.05*(o%2),.017,.041,qn,[0,-r,0])}}i.box(0,.077,0,1.94,.028,1.94,qn),i.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let o=s*(.064+.197*r),a=Math.sin(o)*9.39,c=-Math.cos(o)*9.39;if(i.cyl(a,.42,c,.105,.82,"brass",.085,8),i.cyl(a,.82,c,.137,.108,qn,.068,8),i.cyl(a,.053,c,.16,.19,lh,.12,8),r===7)break;let l=o+s*.197,h=Math.sin(l)*9.39,u=-Math.cos(l)*9.39;for(let d of[.28,.7])i.beam([a,d,c],[h,d,u],.035,d>.5?qn:lh)}}var xx=14986585,go=10311213,ps=2437439,fh=13937258;var Mn=[0,0,0],hh=[0,0,kt/2],_x=[kt/2,0,0],{sin:Si,cos:uh}=Math,Yf={jelly:{map:"quay",build:vx,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:yx,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:Mx,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:bx,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function Zf(i){let t=i.battlefield;i.scene.fog=new Ki(t.fog,20.5,t.far),i.scene.background.setHex(t.fog);let e=i.scene.children.find(n=>n.isHemisphereLight);e.color.setHex(t.sky),e.groundColor.setHex(t.base),i.clock={value:0},i.energy={value:0},i.crystals=[],i.effects.push(n=>i.clock.value=n),t.build(i),i.bossLamp=i.lamp(-3.81,2.98,1.89,4056570,5,6),i.battleLight=i.lamp(3.3,2.55,1,16756037,9,5),i.hit=i.lamp(0,1.56,1.5,8912895,0,5.88)}function Jf(i,t){let e=new Pe({side:He,depthWrite:!1,uniforms:{t:i.clock,power:i.energy},vertexShader:`varying vec3 ray;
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
      }`}),n=i.mesh(new Qs(69,48,24),e,0,4.7,16);n.renderOrder=-10,n.name=t?"aurora":"evening"}function Ic(i,t,e,n,s=.028,r=fh){let o=t;for(let a=1;a<=12;a++){let c=a/12,l=t.map((h,u)=>h+(e[u]-h)*c-(u===1?n*4*c*(1-c):0));i.beam(o,l,s,r),o=l}}function qf(i,t,e,n){i.cyl(t,n*.5-.47,e,.17,n+.94,"wood",.158,10),i.cyl(t,n+.033,e,.184,.089,go,.18,10);for(let s of[.12,.184,.248,.312])i.hoop(t,n-s,e,.172,.036,fh,kt/2)}function vx(i){Jf(i,!1),i.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,o=-27-i.r()*4.88;if(Math.abs(r-2.3)<5)continue;let a=1.44+2.74*i.r();i.cyl(r,-1.82,o,4.06,a,6895662,.02,9,Mn,!1)}i.box(0,-.37,1.48,23,.51,7.61,"wood",Mn,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,o=-11.5;for(;o<11.49;){let a=Math.min(3.34+i.r()*3.99,11.5-o);i.box(o+a*.5,-.091-i.r()*.007,r,a-.018,.18,.467,"wood",Mn,[a/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let c of[o+.129,o+a-.13])if(a>.45)for(let l of[-.132,.132])i.cyl(c,.002,r+l,.022,.008,ps,.025,6,Mn,!1);o+=a}}i.box(0,.018,-2.41,22.94,.203,.156,"walnut",Mn,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;qf(i,r,-2.25,.85),s<3&&Ic(i,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&i.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){i.barrel(s*7.69,-1.38,1.28),i.barrel(s*8.57,-.93,.93),i.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),i.pot(s*7.095,-1.38,.6,"pink"),i.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),i.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),Ic(i,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),fo(i,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),qf(i,s*6.11,4.3,1.09),i.barrel(s*6.55,4.28,1.33),i.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)i.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,fh,kt/2);i.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",Mn,[4,2]);for(let r=0;r<2;r++)bi(i,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);i.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),i.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let o=s*(6+r*3.95),a=-21-r*1.68;pr(i,o,-1.58,a,1.73,2.7+i.r()*3.01,13074784,r%2?"greenroof":"clay")}}po(i,-3.22,-8.36),po(i,4.72,-9.41),po(i,10.54,-19.2,!1);let t=-2.12,e=-17.59;i.cyl(t,-1.23,e,3.56,1.42,"quaywall",2.44,10),pr(i,t,-.94,e,.72,4.67,16310200,"clay"),i.cyl(t,3.029,e,.751,.97,7287591);for(let s=0;s<9;s++){let r=fe*s/9;i.panel(t+.76*Si(r),3.035,e+.76*uh(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])i.cyl(t,s,e,.739,.27,9644837);i.cyl(t,2.43,e,1.112,.156,"wood"),i.glow(t,2.97,e+.91,16759883,3.44,1.8);let n=i.luminous(new Qs(.128),t,3.105,e+.85,16766813,3.8);i.effects.push(s=>n.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,uh(s*1.7))**9)),i.glow(4.37,3.93,-25,16758370,9.54,.96),i.glow(4.38,3.92,-25,16769447,3.38,1.86),i.lamp(1.7,3.7,-2.5,16745524,14,8),i.lamp(-6.24,2,-.33,16755802,6,4.1)}function yx(i){i.water(0,-1.09,-7.2,47,42,!1,!0),i.box(0,-.397,.91,22.5,.7,6.94,"brass",Mn,[6,2]);for(let e=-5;e<=5;e++){let n=e*2.04;i.box(n,-.074,.94,2.012,.148,6.86,"slate",Mn,[.76,2.47],8753305);for(let s of[-2.35,4.16]){i.box(n,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])i.cyl(n+r,.046,s,.056,.034,go,.058,6)}for(let s=0;s<5;s++)i.box(n,.012,-1.79+s*.129,1.23,.028,.081,ps)}for(let e of[-.99,2.3]){for(let n of[-.115,.115])i.box(0,.018,e+n,22.45,.042,.054,go);for(let n=-8;n<=8;n++){let s=i.luminous(new Ie(1.21,.028,.055),1.32*n,.03,e,445406);i.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,uh(r*3.46-n*.51*Math.sign(e)))**7+i.energy.value*.55))}}i.box(0,2.44,-10,30,13,1.06,"brick",Mn,[6,4],3293519);for(let e of[-1,1]){let n=e*5.54;i.arch(n,1.91,-8.13,3.14,"slate"),i.water(n,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])i.column(n+r,-8.18,11,.46,"slate",-3);i.wheel(n,1.38,-6.81,2.674,.362*e),i.cog(n,1.38,-6.47,1.04,-.558*e,8607041),i.hoop(n,1.38,-6.21,.42,.064,xx),i.glow(n,1.38,-6.03,1502975,2.4,.79),mr(i,n,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let o=e*(8.03+.74*r),a=-3.9+r*.8;i.cyl(o,2,a,.291,10,"brass");for(let c of[-.27,.47,2.98,3.36,5.37])i.cyl(o,c,a,.387,.165,ps);e===1&&i.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,hh)}let s=e*1.89;i.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)i.cyl(s,r+.27,-6.53,.377,.121,ps);i.lantern(s,2.67,-6.113,.82),Ic(i,[e*10.21,5.79,-4.23],[e*.49,4.46,-6.13],1.32,.068,ps),Ic(i,[e*10.3,6.55,-4.22],[e*.48,4.81,-6.12],1.11,.034,go),i.rail(e<0?-11:6.37,e<0?-6.37:11,-2.24,0,!0,.89),i.lamp(e*5.2,2.05,-4.71,e<0?3312639:16738343,17,6.2),i.lantern(e*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){i.cyl(e*7.85,r,3.21,.165,4.24,"brass",.165,14,hh);for(let o=0;o<3;o++)i.cyl(e*(6.11+o*1.21),r,3.21,.219,.102,ps,.224,12,hh)}}i.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",Mn,[3,1]),i.panel(0,1.095,-6.59,3.47,4.51,"lift"),i.cyl(0,2.21,-6.27,1.31,.39,ps,1.31,36,_x),i.put(new Cn(1.145,56),"dial",0,2.21,-6.054),i.hoop(0,2.21,-6.017,1.134,.064,go);let t=i.luminous(new Ie(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);i.effects.push(e=>t.rotation.z=.69*Si(e*1.81)-i.energy.value*.64),i.lamp(0,2.89,-4.47,16741934,7.33,4.5),i.lamp(0,.39,-1.35,1223386,3.3,3.14)}function Mx(i){i.water(0,-1.25,-14,64,57);for(let a=-8;a<=8;a++){let c=a*2.38,l=-16-i.r()*3.4,h=5.43+3.27*i.r();i.box(c,h/2-2.71,l,2.89,h,3.82,"moss",Mn,[1.4,3],9945508,!1),i.tree(c,l,h*.78,a%4?"pine":"autumn",h-2.71),(Math.abs(a)<2||a===4||a===-4)&&i.water(c,h*.5-2.75,l+1.97,2.34,h,!0,!0),i.plant(c,h-2.79,l+1.92,2.26,"ivy",!1)}for(let a=-2;a<=2;a++){let c=a*5.6;i.column(c-2.8,-11,5.43,.54,"moss",-2.16),i.arch(c,1.19,-11,2.79,"moss"),i.box(c,3.99,-11,5.61,.66,1.21,"moss",Mn,[3,1]),i.rail(c-2.8,c+2.8,-10.58,4.32,!0,.42);for(let l=0;l<7;l++)i.plant(c-2.62+l*.84,3.72+i.r()*.45,-10.29,1.05+i.r(),l%3?"ivy":"leaves",!1)}i.box(0,-.74,1.16,21,1.38,6.42,"moss",Mn,[7.7,2.4]),i.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let a=0;a<14;a++){let c=(a-6.5)*1.5;i.box(c,.056,-1.768,1.462,.207,.455,"cobble"),a%3!==0&&i.plant(c,.188,-1.74,.61+i.r()*.42,"grass",!1),a%4===0&&i.plant(c-.27,.187,-1.48,.62,"daisy",!1)}for(let a of[-1,1]){for(let c=0;c<4;c++){let l=a*(3.82+c*2.01),h=-7.5+i.r()*1.7,u=i.r()*2.17+1.93;i.box(l,u*.5-1.75,h,2.48,u,3.4,"moss"),i.tree(l,h,4.54+i.r()*1.93,c===1&&a<0||c===2?"autumn":"leaves",u-1.76);for(let d=0;d<4;d++)i.plant(l-.93+d*.57,u-1.68,h+1.71,.87+i.r()*.91,"ivy",!1)}for(let c=0;c<2;c++){let l=a*(1.85+c*1.17),h=1.98-c*.54,u=-7.54-c*.71;i.box(l,h*.5-1.01,u-.51,1.44,h+2.12,1.11,"moss"),i.water(l,h*.5-.67,u+.096,1.24,h+1.34,!0,!0),mr(i,l,-1.17,u+.24,1.46,102),i.glow(l,-.73,u+.29,9107963,3.58,.63)}i.tree(a*8.47,-1.23,5.85,a<0?"autumn":"leaves",0),i.rail(a<0?-8.3:5.42,a<0?-5.42:8.3,-1.67,.08,!0,.69),i.column(a*7.17,-1.47,2.32,.264,"moss"),i.lantern(a*7.17,2.33,-1.47,.87);for(let c=0;c<14;c++){let l=(4.25+i.r()*4.16)*a,h=2.96+i.r()*.82;i.plant(l,.28,h,.63+i.r()*.746,c%4===1?"daisy":c%3?"grass":"ivy",!1)}i.tree(a*8.91,3.74,5.44,a>0?"autumn":"leaves",-.87);for(let c=0;c<6;c++)i.plant(a*(6.77+.3*Si(c)),.88+c*.27,4.02,.83+i.r(),c%3?"leaves":"pink",!1);Rc(i,4.71*a,.81,83,[16772471,16744769,16761672,11747607]),i.lamp(a*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let a of[-1,1])for(let c=0;c<5;c++){let l=a*(1.47+.28*c),h=-7.27-c*.14;i.plant(l,1.88-.118*c,h,.55+i.r()*.71,"ivy",!1),i.plant(a*(3.29+i.r()*1.47),.26+i.r()*1.6,-4.86,1.24+c*.23,"leaves")}i.wheel(-6.83,.223,-5.68,1.412,.267);for(let a of[-1,1]){let c=i.glow(1.27*a,-.54,-6.54,10350330,4.27,.76);i.effects.push(l=>{c.position.y=-.5+.116*Si(1.87*l+a),c.scale.x=6.32+.49*Si(l+1.25*a)});for(let l=0;l<14;l++){let h=a*(1.71+l*.287),u=.184+i.r()*.14;i.plant(h,u,-1.9,.56+.51*i.r(),l%4?"grass":"daisy",!1)}}i.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let t=49,e=new In(1,0),n=new Oe,s=new ts(e,n,t),r=new ye;s.frustumCulled=!1,i.scene.add(s);let o=Array.from({length:t},(a,c)=>(s.setColorAt(c,new Ot([16757010,15881245,16507487,10467873][c%4])),[i.r(),i.r(),i.r(),i.r()]));i.effects.push(a=>{for(let[c,[l,h,u,d]]of o.entries()){let f=(l+a*(.099+.062*h))%1;r.position.set(h*24-12+f*3.4+.61*Si(a*1.5+c),6.45-7.17*f,u*11-7.02+Si(a+c)*.35),r.rotation.set(a*3+c*.47,1.46*c+a*.96,Si(c+a*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*d),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function bx(i){Jf(i,!0),i.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let t=i.mesh(new Cn(9.69,64),new Pn({map:i.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);t.material.map.repeat.set(4,4),t.rotation.x=-kt/2,t.receiveShadow=!0,Xf(i,t);for(let e=-9;e<=9;e++){let n=e*2.31,s=-21-i.r()*6,r=6+i.r()*4.14;pr(i,n,-8,s,.92+.63*i.r(),r,4279928,e%3?"greenroof":"redroof"),i.glow(n,r-8.91,s+1.42,16760153,2.07,.89)}for(let e of[-1,1]){i.column(e*8.77,-5.66,13,.538,"slate",-4.36),i.panel(e*8.75,3.71,-5.03,1.09,3.72,"banner"),i.cog(e*8.76,2.13,-4.85,1.3,.19*e);for(let n=0;n<3;n++){let s=e*(3.74+n*1.59),r=-8.23+n*1.18,o=.91+.52*n;i.column(s,r,o,.171,"brass"),i.crystals.push(i.gem(s,o+.66,r,.226+n*.027,9437183))}i.column(e*6.34,4.31,1.65,.284,"slate"),i.lantern(e*6.34,1.67,4.31,1.02),i.lamp(e*6.12,.86,-4.15,2252799,9,6.8)}Cc(i,0,2.74,-11.37,2.57);for(let e=0;e<3;e++){let n=i.luminous(new Qn(3.81+e*.59,.018,6,112,5.45),0,2.74,-11.38,e===1?4713724:16757856,1.99);i.effects.push(s=>n.rotation.set(.38+e*.81,1.09*e-.42,s*(e===1?.27:-.16),"ZYX"))}for(let e of[-1,1])for(let n=0;n<6;n++){let s=o=>[e*(3.24+o*1.33),3.77+.76*Si(o*2.58+e),-13.98-o*.32],r=s(n);i.glow(...r,16768906,.71,1.26),n&&i.beam(s(n-1),r,.021,14596476)}i.lamp(0,2.76,-7.86,3395327,16,7.9)}function $f(i){for(let t of i.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(t.name))continue;let e=t.material;e.customProgramCacheKey=()=>i.pic+"-etched-"+t.name,e.onBeforeCompile=n=>{n.uniforms.t=i.clock,n.vertexShader=`varying vec3 wp;
`+n.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
wp=(modelMatrix*vec4(transformed,1.)).xyz;`),n.fragmentShader=`varying vec3 wp; uniform float t;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
        float grain=dot(diffuseColor.rgb,vec3(.25,.6,.15));
        float groove=clamp(2.5*dFdx(grain)-3.*dFdy(grain),-.26,.26);
        vec2 p=wp.xz-wp.y*vec2(.7645,-.413);
        outgoingLight*=1.+groove*.64;
        ${i.pic==="bug"?`
          float s=.39*sin(p.y*5.9+t*.72)+.24*sin(p.x*3.75-p.y*3.6);
          float grainShade=sin(p.y*7.8+2.1*s)*cos(p.x*6.4-3.4*s);
          float shade=smoothstep(-.35,.73,cos(p.x*1.39-.91*p.y)+s+.49*grainShade);
          outgoingLight*=mix(vec3(.53,.72,.78),vec3(1.27,1.17,.86),shade);
        `:i.pic==="jelly"?`
          float glitter=sin(p.y*23.+1.1*cos(p.x*4.6+t)+t)*.16;
          float ray=pow(max(0.,cos(p.x*.632+.15*p.y+glitter-.83)),7.);
          outgoingLight=outgoingLight*vec3(.81,.74,.84)+vec3(.123,.054,.012)*ray;
        `:`
          float wet=pow(max(.0,cos(3.82*p.x+1.83*sin(p.y*3.61+t*.86)+.53*t)),4.);
          outgoingLight=outgoingLight*.88+vec3(.006,.027,.053)*wet;
        `}
        #include <opaque_fragment>`)}}}var ms=15182930;var dh=2306881,Kf=10047528;var xM=[-kt/2,0,0];function ph(i,t,e,n,s,r,o="brick",a=0,c=4){i.box(t,a-.95,e,n,1.88,s,o,[0,0,0],[Math.ceil(n/2.8),1]),i.floor(t,e,n,s,r,Math.ceil(n/c),Math.ceil(s/c),a);for(let l of[-1,1])i.box(t,a-.09,e+s*l/2,n+.07,.17,.17,o,[0,0,0],[n*.42,1])}function Sx(i){ds(i,1),i.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let e of[-1,1])i.box(e*5.29,-1.24,5.32,7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),i.panel(e*5.29,-.78,6.69,7.82,1.35,"shelf",[0,0,0],[5,1]),i.box(e*5.29,-.04,5.32,7.81,.08,2.61,"wood",[0,0,0],[3,1]),i.rail(e<0?-9:1.42,e<0?-1.42:9,3.97,0,!0,.56),i.box(e*6.81,-.39,6.98,4.03,2.1,.74,"wood"),i.panel(e*6.81,-.39,7.371,3.98,2.07,e<0?"horology":"shelf",[0,0,0],[2,1]),i.lantern(e*4.67,-1.4,7.01,1,1.53,!0),i.column(e*8.91,9,6.75,.29,"wood",-1.41),i.box(e*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),i.lantern(e*3.78,-.33,10.5,.83),i.box(e*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),i.box(e*5.41,1.17,-5.1,9.47,10,1.94,"brick");i.floor(0,8.91,14,1.53,"rug",5,1,-1.38),i.rail(-8.81,8.72,10.96,-1.4,!0,.6),i.scene.background.setHex(1248794),ph(i,0,-.19,20.6,8.36,"walnut","wood",0,3.82),i.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),i.floor(0,1.18,17.94,1.49,"rug",5,1,.016);for(let e=-4;e<=4;e++){let n=e*2.23;i.column(n-1.12,-4.03,6.8,.142,"wood"),i.panel(n,2.46,-4.19,2.17,4.86,e===0||e===-2?"window":"shelf",[0,0,0],[1,2]),e%2&&i.lantern(n-1.04,3.7,-3.7,.89,0,e===-1||e===3)}i.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),i.panel(1.2,3.57,-3.89,3,3,"rose"),i.hoop(1.2,3.57,-3.81,1.51,.065,ms),i.glow(1.2,3.57,-3.38,4259812,3,.59);for(let e of[-7.6,7.5])i.box(e,1.82,-2.69,2.76,3.64,2.71,"brass"),i.panel(e,1.74,-1.3,2.34,3.42,e<0?"portal":"lift"),i.arch(e,2.43,-1.28,1.21,"brass"),i.pot(e-Math.sign(e)*1.72,-1.22,.73,"daisy");i.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),i.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),i.box(-5.27,2.11,-2.46,2.22,1.59,.64,dh),i.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),i.glow(-5.24,2.09,-1.95,3604402,2.28,.45),i.lantern(-3.47,1.38,-1.64,.76,0,!0),i.cog(-2.32,1.82,-3.56,1.29,.31),i.cog(-1.26,.43,-3.53,.56,-.69);for(let[e,n,s]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,dh]])i.cyl(1.2,n,-2.82,e,.25,s,e,24);let t=i.mesh(new Ie(1.56,.21,1.56),new Pn({map:i.tex("chip"),emissive:55807,emissiveMap:i.tex("chip")}),1.2,1.93,-2.65,!0);i.effects.push(e=>{t.rotation.set(.61,e*.64,.39),t.position.y=1.88+.13*Math.sin(2.2*e)}),i.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),i.glow(1.2,1.61,-2.34,2150143,3,.64);for(let e=0;e<2;e++)i.hoop(1.2,1.14+e*.34,-2.82,1.07+e*.19,.023,ms,kt/2+.19*e);for(let e=0;e<2;e++){let n=e?4.42:-4.5;i.box(n,.57,4.72,6.41,1.12,1.26,"wood",[0,0,0],[3,1]),i.box(n,1.17,4.72,6.51,.17,1.4,"walnut"),i.lantern(n-.67,1.24,4.78,.99,0,!0);for(let s=0;s<10;s++)i.box(n+1.23,1.28+s*.081,4.6,.91,.077,.58,[Kf,dh,ms][s%3],[0,i.r()*.3,0]);i.pot(n+(e?1:-1)*2.24,4.56,1.37,"leaves",1.21)}for(let e of[-9.34,9.34]){for(let s=-1;s<3;s++)i.column(e,s*1.8,6.6,.24,"wood");let n=Math.sign(e);i.box(e+n*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let s=0;s<5;s++)i.panel(e+n*.26,1.55,-3.22+s*1.82,1.74,3.1,"shelf",[0,-kt/2*n,0]);i.plant(e,1.49,3.65,3.01,"pine")}}function wx(i){ds(i,1),i.water(0,-2.44,0,80,80,!1,!0),i.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]),i.rail(-10,10,9.33,-1.5,!0,.56);for(let n of[-1,1])i.rail(n<0?-7.87:1.65,n<0?-1.65:7.87,6.15,-1.5,!0,.53),i.lantern(n*6,-1.5,9.13,.86,1.57,!0),i.cyl(n*7,.02,3.82,.71,1.31,"brass",.75,18,[kt*.5,0,0]),i.cyl(n*11,1,8,.51,8,"brass"),i.cog(n*11,1.5,8,1.27,.27*n),i.water(n*7,-.91,4.23,1.16,3.21,!0,!0);i.box(0,-.99,8.88,1.88,1.05,.9,"brass"),i.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),ph(i,0,0,20,6.75,"slate");for(let n of[-1,1]){ph(i,n*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let r of[-.79,1.52])i.rail(n<0?-14.61:9.86,n<0?-9.86:14.61,r,0,!0),i.column(n*8.96,r,3.45,.15,"brass");i.lantern(n*8.96,2.18,1.49,.92);for(let r=0;r<3;r++)for(let o of[-3.13,2.86])i.box(n*4.51,.02,o+r*.052,8.97,.03,.021,ms),i.cyl(n*(.6+r*.18),.035,o+r*.052,.092,.04,Kf);let s=i.luminous(new Ie(6.79,.02,.057),n*3.54,.03,-1.15,16732039);i.effects.push((r,o)=>s.material.color.setHex(o.pump>=2?2025954:15087700).multiplyScalar(1.65+.8*Math.sin(r*4)))}i.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let n=-3;n<=3;n++){let s=n*3.78;i.column(s,-6.4,9,.52,"slate",-2),i.arch(s+1.89,2.53,-6.41,1.84),i.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),i.cyl(s,2.4,-5.67,.21,9,"brass"),i.lantern(s,1.36,-5.29,.9)}for(let n of[-4.87,4.87]){i.wheel(n,1.56,-4.97,2.28,n>0?.55:-.55);let s=i.scene.children.at(-1);i.effects.push((r,o)=>s.rotation.z=Math.sign(n)*r*(o.pump>=2?.55:.074)),i.lamp(n,1.88,-3.1,n>0?16740659:2752511,12,5.54),i.box(n,.66,-2.7,2.22,1.29,1.21,"brass"),i.panel(n,1.15,-2,1.52,1.24,n>0?"chip":"scope",[-.28,0,0]),i.rail(n-2.91,n+2.91,3.37,0,!0),i.lantern(n,.01,3.14,.93,1.64,!0),i.barrel(n*1.29,3.21)}for(let n of[-1.74,1.74])i.column(n,-4.19,6.15,.31,"brass",-1.36),i.cyl(n,1.51,-3.61,.153,6,"brass"),i.cog(n,3.31,-3.51,.78,n*.22);let t=i.mesh(new Ie(2.96,4.49,.44),new Oe({map:i.tex("lift")}),0,1.26,-4.48,!0),e=i.gem(0,1.94,-3.3,.37,16663723);i.lamp(0,2.4,-2.61,16333471,9,4.31),i.effects.push((n,s)=>{t.position.y+=(s.pump>=3?5.04-t.position.y:1.26-t.position.y)*.1;let r=s.pump>=2?6291455:16729755;e.core.material.color.setHex(r).multiplyScalar(3),e.halo.material.color.setHex(r)});for(let n of[-1,1])for(let s=0;s<3;s++)i.cyl(n*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,kt/2])}function Tx(i){i.water(0,-4.7,-16,100,80,!1,!0),ds(i);for(let t=-7;t<=7;t++){let e=t*3.42,n=-25-i.r()*4,s=4+i.r()*6;pr(i,e,-3,n,1.41,s,3360375,t%3?"greenroof":"redroof"),i.glow(e,s-3,n+1.6,16758856,2.22,.82)}for(let t of[-1,1]){i.rail(t<0?-9.65:3.17,t<0?-3.17:9.65,.11),i.rail(t<0?-9.65:.26,t<0?-.26:9.65,7.89),i.rail(t<0?-8:3.1,t<0?-3.1:8,-4.07,1.8),i.rail(t<0?-7.18:2,t<0?-2:7.18,-15.49,3.4),ii(i,t*9.62,.5,7.95),ii(i,t*7.86,-8,-4,1.8);for(let[e,n,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])i.lantern(t*e,s,n,.96,1.59,e<3.5);for(let[e,n,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])i.column(t*e,n,2.29,.5,"slate",s),i.gem(t*e,s+3.33,n,.65);i.box(t*7.4,1.76,.06,2.83,4.65,1.3,"brick"),i.panel(t*7.4,1.57,.73,2.1,3.14,"lift"),i.arch(t*7.4,2.33,.78,1.07,"brass"),i.lantern(t*7.36,.12,7.78,1,1.94),i.tree(t*8.92,8.46,4.54,"autumn",-1),i.column(t*8.49,-7.62,9,.51,"brass",-1.51),i.panel(t*8.49,5.27,-6.99,1.03,2.91,"banner"),i.column(t*7.45,-14,13,.61,"slate",-1.84),i.cog(t*7.42,4.13,-13.39,1.42,t*.26),i.water(t*6.27,-.19,-16,1.21,7.76,!0,!0),i.lamp(t*4.16,5.23,-15.53,3334143,11,6);for(let e=0;e<3;e++)i.box(t*(2.58+e*.18),.014,4,.034,.026,7.94,ms)}i.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),i.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]);for(let t=0;t<3;t++)i.hoop(0,.02,4,1.82+t*.18,.022,ms,kt/2);i.floor(0,4,3.42,3.42,"compass",1,1,.017),i.floor(0,-6,3.63,3.63,"mosaic",2,2,1.822);for(let[t,e]of[[1.73,1.95],[1.48,2.19],[1.19,2.42]])i.cyl(0,e,-8.16,t,.29,"brass",t,18);i.gem(0,3.36,-8.16,.37),i.hoop(0,3.43,-13.45,2.04,.037,ms,kt/2),i.lamp(0,5.36,-14.68,3267071,21,7.8),Cc(i,0,6.78,-16.04,2.38)}var jf={quay:zf,lab:Sx,pass:Vf,vault:wx,spire:Tx,arena:Zf,clock:oh,customs:oh};function mh(i,t){let e=t?1600:1152,n=e*9/16;i.setSize(e,n,!1);let s=new ji,r=new rs(-1,1,1,-1,.1,10);r.position.z=1;let o=i.extensions.has("EXT_color_buffer_float")?ei:_n,a=new cn(e,n,{type:o,depthTexture:new ns(e,n),samples:t?4:0}),c={pic:{value:a.texture},depthMap:{value:a.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new Lt(e,n)},nearFar:{value:new Lt(.3,120)},phase:{value:0}},l={quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(c,{sunDepth:{value:null},worldFromEye:{value:new qt},lightFromWorld:{value:new qt},haze:{value:new O},viewAngle:{value:new Lt}});let h=new Pe({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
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
        rgb+=haze*sun*nearFade*.124;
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
    }`}),u=new Me(new hn(2,2),h);return s.add(u),{render(d,f,m,x,g,p,b,v){c.focus.value=m,c.aperture.value=x*(p==="arena"?.67:1),i.setRenderTarget(a),i.render(d,f),c.sunDepth.value=g.shadow.map.texture,c.lightFromWorld.value.copy(g.shadow.matrix),c.worldFromEye.value.copy(f.matrixWorld),c.viewAngle.value.set(1/f.projectionMatrix.elements[0],1/f.projectionMatrix.elements[5]),c.phase.value=b,c.haze.value.fromArray(v||l[p]),i.setRenderTarget(null),i.render(s,r)},present(){i.setRenderTarget(null),i.render(s,r)},dispose(){h.dispose(),u.geometry.dispose(),a.dispose()}}}var Ex=Je.smoothstep;function gs(i){let t=document.createElement("canvas");t.width=i.width,t.height=i.height;let e=t.getContext("2d",{willReadFrequently:!0});e.drawImage(i,0,0);let n=e.getImageData(0,0,t.width,t.height).data,s=uo(t,!0);return s.wrapS=s.wrapT=$n,{map:s,data:n}}function Yn(i,t,e,n,s,r=null,{size:o=112,height:a=96,base:c=104}={}){let l=[],h=[],u=[],d=[],f=[],m=[],x=new Int32Array((o+1)*(o+1)).fill(-1),g=(M,w)=>M>=0&&M<o&&w>=0&&w<o&&e.data[((i*o+w)*e.map.image.width+t*o+M)*4+3]>120,p=new Float32Array(o*o);for(let M=1;M<o-1;M++)for(let w=1;w<o-1;w++){let R=M*o+w;g(w,M)&&(p[R]=Math.min(8,p[R-1]+1,p[R-o]+1,p[R-o-1]+1.41,p[R-o+1]+1.41))}for(let M=o-2;M>0;M--)for(let w=o-2;w>0;w--){let R=M*o+w;p[R]=Math.min(p[R],p[R+1]+1,p[R+o]+1,p[R+o+1]+1.41,p[R+o-1]+1.41)}function b(M,w){let R=M+w*(o+1);if(x[R]>=0)return x[R];let P=(M-o/2)/a,_=(c-w)/a,S=.023,D=w*o+M,F=Math.min(p[D],p[D-o],p[D-1],p[D-o-1]),A=.005+n(P,_)*Math.sqrt(Math.min(1,F/7)),E=(n(P-S,_)-n(P+S,_))/(2*S),L=(n(P,_-S)-n(P,_+S))/(2*S),C=Math.hypot(E,L,1),[k,B]=s(P,_),z=l.length/3;x[R]=z;for(let H of[1,-1])r?r(l,P,_,A,H,M,w):l.push(P,_+.49*A*Ex(_,0,.15),H*A-_*.086),h.push(E/C,(L+.12)/C,H/C),u.push((t*o+M)/e.map.image.width,1-(i*o+w)/e.map.image.height),f.push(...k),m.push(...B);return z}function v(M,w){d.push(M,w+1,w,M,M+1,w+1)}for(let M=0;M<o;M++)for(let w=0;w<o;w++)if(g(w,M)){let R=b(w,M),P=b(w+1,M),_=b(w+1,M+1),S=b(w,M+1);d.push(R,S,_,R,_,P,R+1,P+1,_+1,R+1,_+1,S+1),g(w-1,M)||v(R,S),g(w,M+1)||v(S,_),g(w+1,M)||v(_,P),g(w,M-1)||v(P,R)}let y=new ce;for(let[M,w,R]of[["position",l,3],["normal",h,3],["uv",u,2],["skinWeight",m,4]])y.setAttribute(M,new te(w,R));return y.setAttribute("skinIndex",new $i(f,4)),y.setIndex(d),y.computeBoundingBox(),y.computeBoundingSphere(),y.boundingSphere.radius+=.23,y}var td=["captain","qi","kid","merchant","owl"],gh=[-1,1,1,1,-1],Qf=112,gr=Math.PI/4,xh=Je.clamp,Ue=Je.smoothstep,xr=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ax=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function Cx(i,t,e){let n=i===4,s=t===2||t===3,r=i===0||i===3,o=(c,l)=>{let h=(x,g,p,b,v)=>v*Math.sqrt(Math.max(0,1-((c-x)/p)**2-((l-g)/b)**2));if(n)return .01+Math.max(h(.031,.51,.26,.34,.109),h(t===1?.144:t===2?.207:0,.553,.2,.196,.106));let u=h(s?.015:0,i===0?.774:.805,i===0?.25:.213,.227,.148),d=h(0,.504,s?.176:.233,.294,.132),f=h(0,.314,s?.19:r||i===2?.285:.19,.233,r?.112:.09),m=h(Math.sign(c)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(u,d,f,m)*Ue(l,0,.095)};function a(c,l){if(n){let g=t===2?.133:t===1?.074:0,p=Math.max(Ue(-c+g,.132,.257),Ue(c-g,.162,.245))*Ue(l,.239,.475),b=(1-p)*(1-Ue(l,.17,.41)),v=(1-p-b)*Ue(l,.44,.55);return[[0,c<0?3:4,5,2],[1-p-b-v,p,b,v]]}let h=Math.abs(c),u=Ue(l,.22,.54),d=Ue(l,.572,.677);if(i<2&&l<.215){let g=(1-Ue(l,.065,.215))*Ue(h,.009,.069);return[[0,c<0?7:8,0,0],[1-g,g,0,0]]}let f=u*(1-d)*Ue(h,s?.035:.112,s?.107:.205)*(1-Ue(l,.557,.636)),m=i===0||i===2?Ue(h,.126,.253)*Ue(l,.428,.676)*(1-Ue(l,.76,.87)):0,x=(1-u)*Ue(h,.113,.22)*Ue(l,.036,.178)*(r||i===2?1:.28);return m>.001?[[0,1,2,6],[1-u,u*(1-d)*(1-m),u*d*(1-m),u*m]]:[[0,1,2,f>x?c<0?3:4:5],[1-u-x,u*(1-d)-f,u*d,f+x]]}return Yn(i,t,e,o,a)}function Rx(i,t,e){let n=H=>{let J=t.get(e,H);return i.track.includes(J)||i.track.push(J),J},s={value:new Kt},r={value:new O},o={value:new Lt(t.map.image.width,t.map.image.height)},a={value:0},c=new Oe({map:t.map,side:mn});c.onBeforeCompile=H=>{Object.assign(H.uniforms,{gleam:a,atlasPixels:o,poseInfo:s,lid:r}),H.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
`+H.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let l=new jn(n(0),c);l.castShadow=l.receiveShadow=!0,l.name=td[e]+"-volume",l.renderOrder=2;let h=new Be,u=new Be,d=new Be,f=new Be,m=new Be,x=new Be,g=new Be;h.add(u,x),u.add(d,f,m),d.add(g),u.position.y=.36,d.position.y=.255,f.position.set(-.13,.212,0),m.position.set(.13,.212,0),x.position.y=.42,g.position.y=.12;let p=e<2?[new Be,new Be]:[];p.length&&h.add(...p);let b=new xi([h,u,d,f,m,x,g,...p]);l.add(h),l.bind(b),i.track.push(b),i.scene.add(l);let v=i.contact(0,0,0,1,1,.83),y=e===4?[]:[-1,1].map(()=>i.contact(0,0,0,1,1,.98)),M=gh[e]*gr,w=gh[e],R=!1,P=0,_=0,S=0,D=!1,F=0,A=0,E=0,L=0,C=0;function k(H,J){let _t=xr(H-M);M+=xh(_t,-J*7.45,J*7.45);let Z=xr(M-w*gr);F=Math.max(0,F-J),Math.abs(Z)>.49&&F===0&&(w+=Math.sign(Z),w>4&&(w-=8),w<-4&&(w+=8),L=1,F=.081),L=Math.max(0,L-J*6.2)}let B=H=>{l.visible=v.visible=H;for(let J of y)J.visible=H};function z(H,J,_t,Z,ht,lt){B(!0);let X=Se(H.x),Y=Te(H.y),tt=an(i.key,X,Y),et=Se(J.x)-X,nt=Te(J.y)-Y,ct=Math.hypot(et,nt),St=H.height/90,U=e===4,vt=J.speaker===H.id,ft=J.partner===H.id||ct<(R?4.7:3.67)&&ai(i.key,X,Y,Se(J.x),Te(J.y)),pt=Z*(1+e*.072)+e*1.73;a.value=pt*1.46;let It=(pt+e*2.5)%13.4,dt=lt&&!R&&!ft&&It>6&&It<10;S=Math.max(0,S-ht),ft?(P=0,!R&&S<=0&&(_=.98,S=6.4),R=!0):(P+=ht)>.84&&(R=!1),vt&&!D&&(_=.84),D=vt,_=Math.max(0,_-ht);let Tt=dt?[0,-2,0,0,-1][e]*gr:gh[e]*gr;R&&(Tt=ft&&ct>.12?xr(Math.atan2(et,nt)-_t):M),H.following&&(Tt=xr(H.heading-_t)),lt?k(Tt,ht):(M=Tt,w=Math.round(Tt/gr),L=0);let se=xr(M-w*gr),Yt=Math.abs(w),N=!H.following&&lt&&dt?Ue(It,6.64,7.16)*(1-Ue(It,8.1,8.56)):0,T=!H.following&&lt?Math.max(Math.sin(Math.PI*_),N):0,G=lt?Math.sin(pt*2.52):0,$=lt?Math.sin(pt*2.17+Math.sin(pt*.87)):0;E+=(Number(vt)-E)*(1-Math.exp(-10*ht)),A=U&&Yt===0&&lt&&pt%4.6<.146?5:Yt,!U&&Yt===0&&T>.15&&!L&&((e===0||e===2)&&(A=T>.59?6:5),e===1&&(A=T>.58?7:5),e===3&&(A=T>.8?7:T>.47?6:5)),N>.48&&Yt===0&&(e===0||e===2)?A=7:N&&e!==3&&(A=Yt),l.geometry=n(A);let rt=U?w<0&&Yt!==4?-1:1:w>0&&Yt!==4?-1:1;l.scale.set(rt*St,St,St);let Q=U?.43+.056*G+.034*Math.sin(pt*10.6):0;l.position.set(X,tt+.004+Q,Y),l.rotation.y=_t+xh(se,-.47,.47)*.36;let Ut=Ax[e]?.[A],gt=lt&&Ut?Math.max(0,Math.min(1,(.092-Math.abs((pt+2.93)%4.11-2.01))/.028)):0;s.value.set(A*Qf,e*Qf,gt,E),Ut&&r.value.set(...Ut);let Nt=lt?.032*Math.sin(pt*3.12)+.143*T+E*.078*Math.sin(pt*7.84):0;if(u.position.y=.36+.008*G-.009*L+.006*E,u.rotation.set(.033*T,rt*se*.074,.014*$),d.rotation.set(Nt,rt*xh(xr(Tt-M)*.24+se*.24,-.23,.23),.024*$-.043*T),g.rotation.set(.039*$,.053*G,.061*$),x.rotation.set(.053*$,$*.075,.037*G),U){let wt=lt?Math.sin(pt*10.6):.15;f.rotation.set(0,wt*.48,-wt*.38),m.rotation.set(0,-wt*.47,wt*.38),d.rotation.z+=$*.108}else{let wt=A===7&&e===2?.17*Math.sin(pt*12):0,ot=e===0?.16:e===1?.26:e===2?.31:.154;f.rotation.set(.061*G-ot*T,0,-.052*$-.131*T+wt),m.rotation.set(-.051*G+ot*T,0,.046*$+.11*T)}if(H.following){C+=(Number(J.walk&&lt)-C)*(1-Math.exp(-ht*17));let wt=2*Math.PI*((J.gait||0)+.33+e*.43),ot=Math.sin(wt)*C,yt=Math.abs(Math.sin(Tt));u.position.y+=.025*C*Math.abs(Math.cos(wt)),u.rotation.x+=C*.084,x.rotation.z+=ot*.137,f.rotation.z-=ot*.19,m.rotation.z+=ot*.19,p.forEach((Et,Ct)=>{let Mt=Ct?1:-1,Vt=Math.max(0,Math.cos(wt)*Mt)*C;Et.position.set(Mt*ot*yt*.062,Vt*.059,Mt*ot*(1-yt)*.097),Et.rotation.z=Mt*ot*.08})}v.position.set(X,tt+.018,Y+.026),v.scale.set(St*(U?.96:1.29),St*(U?.45:.59),1),v.material.opacity=U?.47:.92;for(let wt=0;wt<y.length;wt++){let ot=(wt?1:-1)*(Yt===2?.033:e===3?.117:.09)*St,yt=p[wt]?.position;y[wt].position.set(X+ot+rt*St*(yt?.x||0),tt+.026,Y+.032+St*(yt?.z||0)),y[wt].material.opacity=.98-9*(yt?.y||0),y[wt].scale.set(.36*St,.205*St,1)}}return{display:B,update:z,stats:()=>({pose:A,position:l.position.toArray(),stride:p.map(H=>H.position.toArray()),facing:w,attention:E,blink:s.value.z,faces:l.geometry.index.count/3,depth:l.geometry.boundingBox.max.z-l.geometry.boundingBox.min.z,visible:l.visible})}}function ed(i){let t=gs(i.residents),e=new Map;t.get=(r,o)=>{let a=r*8+o;return e.has(a)||e.set(a,Cx(r,o,t)),e.get(a)};let n=[];for(let r of[1,0,2,3,4,5,6,7])for(let o of[0,2,3,1,4])o===4&&r>5||o===1&&r===6||n.push([o,r]);let s=()=>{if(!n.length)return;let r=n.shift();e.has(r[0]*8+r[1])||t.get(...r),window.requestIdleCallback?requestIdleCallback(s,{timeout:340}):setTimeout(s,60)};return setTimeout(s,80),r=>{let o=new Map;return{hide(){for(let a of o.values())a.display(!1)},draw(a,c,l,h,u,d){let f=td.indexOf(a.actor);return f===-1?!1:(o.has(a.id)||o.set(a.id,Rx(r,t,f)),o.get(a.id).update(a,c,l,h,u,d),!0)},stats:()=>Object.fromEntries([...o].map(([a,c])=>[a,c.stats()]))}}}var Ix=i=>Math.max(0,Math.min(1,i));function it(i,t,e){let n=Ix((i-t)/(e-t));return n*n*(3-2*n)}function nd(i,t=1,e=!1){let n=i==="assist",s=i==="surge",r=n||i==="strike"||s,o=i==="duet",a=i==="spread",c=["guard","heal","rescue"].includes(i),l=o||i==="sync",h=n?.347:o?.666:a?.584:s?.695:l?.59:r?.48:c?.355:.515,u=Array.from({length:t},(f,m)=>h+m*(o?.213:l?.205:.165)),d=u.at(-1)+(n?.282:s||l?.485:c?.36:.41);return{kind:i,counter:r,heavy:s,support:c,sync:l,duet:o,spread:a,protectedHit:e,contact:h,hits:u,end:d}}function id(i,t,e=!0){let{kind:n,counter:s,heavy:r,support:o,sync:a,duet:c,spread:l,protectedHit:h,hits:u,contact:d,end:f}=i||{},m=i?Math.min(t,f):0,x=u?.at(-1)||0;if(e&&!o&&i){let F=r||a?.057:.041,A=m-u.findLast(E=>E<=m);A<.155&&(m-=Math.min(A,F)*.88*(1-it(A,F,.155)))}let g=u?.map(F=>m-F)||[],p=Math.max(0,...g.map(F=>F<0?0:1-it(F,0,.175))),b=Math.max(0,...g.map(F=>it(F,-.005,.055)*(1-it(F,.078,.329)))),v=d-(o?.11:r?.315:.248),y=i?it(m,0,v-.025)*(1-it(m,v-.028,v+.09)):0,M=i?it(m,v-.062,v+.028)*(1-it(m,x+.025,f-.038)):0,w=i?it(m,v-.052,v+.122)*(1-it(m,x+.046,f)):0,R=i?it(m,0,v+.013)*(1-it(m,x-.08,f-.085)):0,P=n==="guard"?it(m,0,.205):h?1-it(m,x+.11,f):a?it(m,x-.03,f-.02):0,_=g.map(F=>F+(r?.315:.248)),S=Math.max(0,..._.map(F=>it(F,-.055,.032)*(1-it(F,.04,.14)))),D=Math.max(0,..._.map(F=>it(F,.016,.094)*(1-it(F,.112,.214))));return{kind:n||"idle",counter:s,heavy:r,support:o,sync:a,duet:c,spread:l,protectedHit:h,hits:u,contact:d,end:f,age:g,u:m,last:x,rise:v,ready:y,act:M,drive:w,charge:R,cover:P,peak:p,kick:b,impulse:S,follow:D,motion:e}}function sd(i,t,e){let n={x:0,y:1.165,distance:e.distance,yaw:e.yaw,angle:e.angle,focus:.42,roll:0};if(!i.motion)return n;let s=1-it(i.intro??1,.04,.94);if(n.yaw+=.029*Math.sin(t*.465)-s*.085,n.distance+=.132*Math.cos(t*.639)+1.68*s,n.angle+=.43*Math.sin(t*.52)+s*2.8,i.kind==="idle")return n;let r=i.tech==="gate",o=i.support&&!r,a=i.counter?-1:1,c=i.heavy||i.sync,l=i.units?.length??1,h=P=>Math.max(0,i.units?.findIndex(_=>_.id===P)??0),u=i.targets.length>1,d=i.foes.find(P=>P.id===(i.counter?i.source:i.targets[0])),f=d?.slot>0,m=i.counter?f?-.42:-.82:i.duet?.73:.58+.28*h(i.actor),x=i.counter||o?i.targets?.length>1?.82:.57+.37*h(i.targets?.[0]):u?-.62:f?-.38:-.91,g=1-it(i.u,i.last+.083,i.end),p=it(i.u,0,i.rise+.028)*g,b=it(i.u,i.rise-(i.support?.098:.033),i.contact-.012),v=it(i.u,i.contact-.109,i.contact+.012)*(1-it(i.u,i.last+.03,i.end-.055)),y=i.duet?Math.sin(Math.PI*it(i.u,.082,i.last+.178))*g:0,M=o?0:i.age.reduce((P,_)=>_<0?P:P+Math.sin(_*83)*Math.exp(-_*18),0)*g,w={bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[i.tech]??.68,R=m+(x-m)*b;return n.x+=.115*y+p*(R>0?R*.65:R*.93)+M*a*(c?.146:.083),n.y+=p*(i.pic==="jelly"?.056:.066)+M*.067,n.distance-=p*(u?.62:1.04)+v*(i.duet?.69:.39)+.14*+(l===1)*p,n.distance+=.77*y+p*(i.pic==="bug"?.71:i.pic==="ray"?.33:0),n.angle+=y*2.54+Number(i.spread)*p*2.35,i.pic==="jelly"&&i.counter&&(n.y+=p*.05,n.distance+=p*.91),n.yaw+=.051*y+a*p*(.087-.132*b)+M*.003,n.angle+=p*(w*(1-.61*b)+.56*b),n.focus+=p*(i.counter||o?(1-h(i.targets?.[0]))*.59:u?-.18:d?.slot===2?-1.52:f?.83:-.17),n.roll=a*(.012*M+(o?0:.012*p*(1-1.61*b))),n}var we=2225919,_r=16730408,Ke=16757039,ke=16775372,bn=5111696,_h=16728522,rd=6455295,Ge=Math.PI*2,{sin:Ce,cos:Zn}=Math,od={spectrum:we,clamp:bn,fanout:Ke,interleave:7001343,chop:7667665,buck:16763225,bridge:we,sar:Ke,sync:11860735,pump:bn,switch:10944324,supply:bn,phase:6925567,edge:Ke,gate:_r};function ad({line:i,path:t,star:e,glow:n,ring:s}){return function(o,a,c,l,h,u,d){let f=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(c<-f||c>.32)return;let m=it(c,-f,-f+.122)*(1-it(c,.018,.3))*d;if(m<.005)return;let x=it(c,-.149,.009),g=it(c,-f,-.147),p=it(c,.017,.28),b=(h.minor?.656:h.counter||a==="supply"?.79:1.11)*(h.heavy?1.05:1),v=(A,E,L=0)=>new O(o.x+A*b,.13+E*b+(h.rear?1.13:0),o.z+L*b-.27),y=(A,E)=>v(A,0,E),M=(A,E)=>v(A,E,.58),w=(A,E=l,L=.035,C=1,k=!1)=>{for(let B=1;B<A.length;B++)i(A[B-1],A[B],E,L*b,m*C,k)},R=(A,E=l,L=.061)=>{s(A,L*b,E,.03,m*1.6,!0,0,Ge,8),n(A,E,.49,m*.84)},P=(A,E,L,C=.085)=>{i(A,E,L,C*b*2.4,m*.19),i(A,E,L,C*b,m*1.06),i(A,E,ke,.016,m*1.15)},_=(A,E,L,C,k=.62,B=.112)=>{w([v(A-B,E,k),v(A+B,E,k)],C,.048,1.6),L&&w([v(A,E-B,k),v(A,E+B,k)],C,.048,1.6)},S=(A,E,L,C,k)=>{let B=y(L,C),z=y(A,C);w([y(A,E),z,B],k,.039,1.2,!0),R(B,k)},D=[-1,1],F=(A,E,L,C)=>{for(let k of D)for(let B=0;B<L;B++){let z=A*1.7*(B/(L-1)-.5);w([y(z,k*E),y(z,k*(E+.18))],B===u%L?ke:C,.093,1.36,!0)}w([y(-A,-E),y(A,-E),y(A,E),y(-A,E),y(-A,-E)],C,.04,1.14,!0)};if(a==="spectrum"||a==="interleave"){let A=a==="interleave",E=A?10:15;F(1.04,.77,6,we);for(let C=0;C<E;C++){let k=C/(E-1),B=(k-.5)*2.48,z=(C+u)%2,H=A?z?Ke:we:C===7?ke:C%3?we:rd,_t=.17+(A?z?1.17:2.25:.42+1.76*(.58+.42*Ce(k*19+c*8))*(.32+.75*Ce(Math.PI*k)))*it(c,-.42+.119*k,-.19+.11*k)*(1-.68*x),Z=M(B,_t);i(M(B,.12),Z,H,b*(A?.067:.043),m*1.37),w([M(B-.052,_t+.09),M(B+.052,_t+.09)],ke,.044,1.7),C%4===1&&n(Z,H,.78,m*.79)}let L=2.68*it(c,-.356,.024)-1.34;P(M(L,.12),M(L,2.65),ke,.041),t(52,C=>v(2.55*C-1.275,1.48+.47*Ce(C*Ge*1.6-c*11),.58),we,.024,m*1.2)}else if(a==="clamp"||a==="crab"){let A=1.21-.14*g-.88*x+.47*p;for(let E of D){let L=E===1?bn:we,C=A*E;S(C,.54,1.42*E,.94,L);let k=M(C,.23),B=M(C,2.34);P(k,B,L,.057);for(let z=0;z<3;z++){let H=.57+z*.69,J=M(C-.26*E,H);w([M(C+.168*E,H-.19),J,M(C+.168*E,H+.19),M(C+.168*E,H-.19)],L,.053,1.58),P(M(C-.28*E,H-.205),M(C-.28*E,H+.205),Ke,.037)}n(M(C,1.23),L,1.9,m*.55)}s(v(0,.14),b*A,bn,.059,m*1.26,!0,0,Ge,8)}else if(a==="fanout"||a==="cicada"){let A=M(0,2.62);for(let E=0;E<4;E++){let L=(E-1.5)*.74,C=E%2?Ke:bn,k=1.84-.26*(E%2),B=.185+(.82+.23*Ce(20*c+E))*(1-x);w([A,M(0,2.16),M(L,2.16),M(L,k)],C,.043,1.05);let z=M(L,B);P(M(L,k),z,C,.046),w([M(L-.22,B-.21),M(L-.22,B+.21),M(L+.22,B),M(L-.22,B-.21)],ke,.029,1.6),e(z,.153,C,m*1.66),S(L,.58,L+.18,.91,C)}s(A,.14,ke,.046,m*1.6,!1,Math.PI/4,Ge,4)}else if(a==="chop")for(let A of D){let E=A>0?bn:we,L=1.31-.25*g-.72*x,C=z=>v(L*Zn(Ge*z+A*c*4),1.29+A*L*Ce(Ge*z),.46);t(40,C,E,.04,m*1.7);let k=M(A*L,.4),B=M(-A*L,2.18);P(k,B,E,.072),e(B,.26,ke,m),_(A*1.09,1.26,A===1,E);for(let z=0;z<6;z++)e(C(z/6),.121,E,m*1.35)}else if(a==="buck"||a==="fish"){for(let A=0;A<3;A++){let E=1.16-.36*x,L=(2.39-A*.74)*(1-.83*x),C=A*Ge/3+c*6,k=[Ke,bn,_h][A];t(80,z=>v(E*Zn(C+z*Ge),L+Ce(z*12*Math.PI)*.129,E*Ce(C+z*Ge)),k,.063,m*1.42);let B=v(E*Zn(C),L,E*Ce(C));e(B,.286,ke,m*1.63),w([B,y(E*Zn(C),E*Ce(C))],k,.039,1.13)}F(.94,.64,5,Ke)}else if(a==="shell"){for(let A=0;A<3;A++){let E=A*Ge/3+c*4;t(54,L=>{let C=(.19+1.12*L)*(1-.7*x);return M(C*Zn(E+L*6),1.35+C*Ce(E+L*6))},A===1?we:l,.058,m*1.72)}s(M(0,1.35),.29,ke,.056,m*1.72,!1,c,Ge,4)}else if(a==="bridge"){let A=1.23+.24*g;w([y(-1.24,-.88),y(1.24,-.88),y(0,1.17),y(-1.24,-.88)],we,.05,1.45,!0),R(y(0,1.17),ke,.094);for(let E of D){let L=E*(1.44-.24*g-1.04*x+.71*p),C=E<0?we:16756811;S(E*.9,-.88,E*1.52,.03,C),P(v(L,.21,-.17),v(L,2.18,.24),C),_(L,2.47,E<0,C,.21,.149);for(let k=0;k<3;k++){let B=k*.081;t(38,z=>v(L*(1-z*.93),A+E*(.23*Ce(z*Ge*1.58+c*14)+B)*(1-x),.48),C,.022,m*(k?.47:1.67))}n(v(L,A,.19),C,1.72,m*.62)}}else if(a==="sar"){F(1.16,.82,8,Ke);for(let A=0;A<4;A++){let E=(A-1.5)*.672,L=A%2===0,C=L?Ke:we,k=it(c,-.35+A*.064,-.24+A*.064),B=2.63-.34*k-(L?1.96:.92)*x+.33*p,z=.12+.202*2**-A;for(let H of D)P(M(E-z,B+H*.101),M(E+z,B+H*.101),C,.064);w([M(E,B-.12),M(E,.087)],C,.021,.61),L?w([M(E,2.58),M(E,2.84)],ke,.066,k*1.6):w([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([H,J])=>M(E+.083*H,2.71+.123*J)),C,.034,k*1.32),R(y(E,.58),C,.086),n(M(E,B),C,.9,m*.56)}}else if(a==="pump"||a==="supply"){let A=a==="supply";for(let E of D){let L=E*(A?.9:1.09),C=E<0||A?bn:Ke;S(L,-.64,0,.79,C);let k=A?.48+1.76*g:1.32+.67*E*Ce(c*17+u*3)*(1-x);for(let B of D)P(v(L-.31,k+.124*B,.23),v(L+.31,k+.124*B,.23),C);w([v(L,.06,.23),v(L,k-.13,.23)],C),_(L,k+.412,E<0||A,C);for(let B=0;B<4;B++){let z=(c*3+3+B/4)%1,H=z*(k-.14);i(v(L-.091,H,.23),v(L+.091,H,.23),C,.078,m*1.5)}n(v(L,k,.22),C,1.2,m*.73)}for(let E=0;E<3;E++){let L=(.29+E*.29)*(A?1:.31+x);s(v(0,.08+(A?g:1-x)*E*.74),L*b,bn,.055,m*1.38,!0,c*4+E,5.36,32)}}else if(a==="switch"){F(1.06,.88,7,bn);for(let A of D){let E=A*1.17,L=A<0?1.88:1,C=M(E,L),k=M(A*.17,L),B=(1-it(c,-.26+.08*A,-.035+.045*A))*1.07,z=M(E-A*Zn(B),L+Ce(B));w([y(E,.58),C],bn,.043),w([k,M(A*.17,.34),M(A*.64,.34)],Ke),P(C,z,bn,.083);for(let H of[C,k])s(H,.118,Ke,.046,m*1.42);e(z,.216,ke,m*1.2)}}else if(a==="phase"||a==="sync"||a==="gate"){let A=a==="gate",E=a==="sync",L=v(0,1.35,.12),C=b*(1.06+.22*g-.46*x+.45*p);for(let k of D){let B=k<0?E?we:rd:A?_r:Ke,z=Math.PI*.5+k*(1-x)*(2.7+c*5.3)+u*Math.PI,H=(J,_t)=>L.clone().add(new O(Zn(J)*C*_t,Ce(J)*C*_t,.33));s(L,C*(k<0?1:.86),B,.033,m*1.22,!1,z,5.98);for(let J=0;J<16;J++){let _t=z+Ge*J/16;w([H(_t,1),H(_t,J%4?1.09:1.19)],B,J%4?.021:.06,1.64)}A?P(M(.29*k,.66),M(.29*k,2.09),_r,.205):P(H(z,.08),H(z,1),B,.043),e(H(z,1),.219,B,1.55*m)}s(L,.24,ke,.05,m*1.61,!1,Math.PI/2,Ge,4),n(L,l,2.62,m*.38)}else if(a==="edge"||a==="bug"){let A=a==="bug",E=A?_r:Ke,L=A?.85-.78*x:-.82+.83*x;for(let C=-1;C<=1;C++){let k=(A?2.49:1.83)+.25*C,B=L+.185*C,z=[M(-1.56,.44+.16*C),M(B,.44+.16*C),M(B,k),M(1.55,k)];w(z,E,C?.043:.094,C?.67:1.24),C||w(z,ke,.019,1.7)}for(let C of D){let k=C*(1.32-g*.26-.88*x);w([v(k,-.02,.19),v(k,2.71,.19),v(k-C*.22,2.71,.19)],A?Ke:we,.046,1.53),S(k,.19,1.55*C,.82,E),A&&P(M(k-C*.24,2.21),M(k,1.38*(1-x)+.29),_r,.13)}for(let C=-6;C<=6;C++)w([y(C*.23,1),y(C*.23,C%3?.85:.66)],E,.044,1.48,!0);A&&w([M(-1.24,.89),M(-.54,.89),M(-.54,2.77),M(-.35,2.77),M(-.35,.89),M(.87,.89)],_r,.045,1.25),e(M(L,A?.41:1.89),.34,ke,1.48*m)}else if(a==="jelly"){let A=1.43-.32*g-.84*x+.44*p;for(let E of D){let L=E*A;for(let C=0;C<3;C++)P(v(L,.16,.46*C-.39),v(L,2.64,.46*C-.39),we,.05);_(L,2.94,E===1,we,.13,.146),n(v(L,1.26,.42),we,1.81,m*.59)}for(let E=0;E<(h.heavy?5:3);E++)t(22,L=>v((2*L-1)*A,.51+E*(h.heavy?.45:.76)+Ce(L*42+E+c*37)*.133*Ce(Math.PI*L),.38),E%2?ke:we,.027,m*1.23)}else if(a==="ray"){for(let E=0;E<6;E++){let L=.09+(1-x)*(.46+E*.48),C=b*(.33+E*.231+.13*p);s(v(0,L),C,_h,.063,m*1.05,!0,c*6+E*2,4.9,26);let k=c*6+E*2;e(v(Zn(k)*C/b,L,Ce(k)*C/b),.195,we,1.5*m)}let A=[M(-1.5,2.63)];for(let E=1;E<=5;E++){let L=E*.53-1.52;A.push(M(L,A.at(-1).y/b-.13/b),M(L,(2.61-E*.47)*(1-x)+.05))}w(A,we,.048,1.57),n(v(0,.32),_h,2.98,m*.93)}else if(a==="dragon"){let A=h.heavy?5:3,E=1.36-.53*x+.32*p,L=(C,k)=>v(E*Zn(C),1.51+E*Ce(C),k);for(let C=0;C<A;C++){let k=Ge*C/A+c*3.87,B=C===Math.floor((c+1)*16)%A?we:11429119,z=(_t,Z)=>v((E+Z)*Zn(k)-_t*Ce(k),1.51+(E+Z)*Ce(k)+_t*Zn(k),.41),H=[z(-.34,-.33),z(-.34,.33),z(.22,0),z(-.34,-.33)];w(H,B,.143,.37),w(H,ke,.034,1.5),s(z(.35,0),.093*b,B,.056,m*1.7),t(16,_t=>L(k+.36+_t*(Ge/A-.62),.41),B,.051,m*1.6),n(z(.35,0),B,1.1,m);let J=Ge*(c*1.68+C/A);e(L(J,.47),.178,we,m*2)}}}}var Pc=(...i)=>new O(...i),We=Math.sin,cd=Math.cos,Px=["jelly","bug","dragon","ray"],Lx={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},Dx=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],Ux={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},Oi=(i,t,e,n,s)=>s*Math.exp(-1.5*((i/e)**2+(t/n)**2));function vh(i,t,e,n,s){let r={value:new O},o={value:new Ot},a={value:0},c={value:0},l={value:0},h=new Oe({map:t.map});h.onBeforeCompile=M=>{Object.assign(M.uniforms,{glow:o,flash:a,fade:c,tint:l,expression:r}),M.fragmentShader=`uniform float flash,fade,tint; uniform vec3 glow,expression;
`+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if(expression.x>.5){
          vec2 px=vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0));
          bool lu=expression.x<1.5;
          if(lu&&abs(px.x-82.)<3.1&&abs(px.y-61.5)<2.68){
            float lip=step(abs(px.y-61.56),.51)*step(abs(px.x-82.),2.1);
            diffuseColor.rgb=mix(vec3(.98,.635,.438),vec3(.27,.074,.054),lip);
          }
          if(expression.y>0.){
            vec2 q=lu?px-vec2(85.5,52.):px-vec2(91.5,235.);
            vec2 farEye=lu?px-vec2(75.4,54.5):px-vec2(79.5,236.);
            if(abs(farEye.x)<1.59)q=farEye;
            if(abs(q.x)<3.05&&abs(q.y)<2.96){
              float lid=step(abs(q.y-.63+.19*abs(q.x)),.68);
              diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.97,.619,.438),vec3(.048,.025,.043),lid),expression.y);
            }
          }
        }`).replace("#include <opaque_fragment>",`
        float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.4);
        float edge=rim*(.27+.73*smoothstep(-.6,.75,normal.y));
        outgoingLight=outgoingLight*.57+diffuseColor.rgb*.77;
        if(tint<0.)outgoingLight*=vec3(.35,.41,.51);
        outgoingLight+=glow*(edge*(.46+tint)+diffuseColor.rgb*tint*.38)+flash*vec3(.8,.64,.44);
        if(fade>.0){
          vec2 cell=floor(vMapUv*vec2(textureSize(map,0))*.33);
          float grain=fract(sin(dot(cell,vec2(31.18,71.17)))*43758.54);
          if(grain<fade)discard;
          outgoingLight+=glow*(1.-smoothstep(0.,.19,grain-fade))*2.;
        }
        #include <opaque_fragment>`)};let u=new jn(n,h);u.name="duel-"+e,u.frustumCulled=!1,u.castShadow=u.receiveShadow=!0;let d=Array.from({length:s},()=>new Be),f=Pc();u.add(...d);let m=new xi(d);u.bind(m),i.track.push(m),i.scene.add(u);let x=i.contact(0,.035,0,1,1,.97),g=Pc(),p=Pc(),b=(M,w,R,P=0,_=0,S=0,D=0,F=0,A=0)=>{let E=d[M];E.rotation.set(_,S,P,"YXZ"),E.position.set(w+D,R+F,A).sub(f.set(w,R,0).applyQuaternion(E.quaternion))};function v(M,w,R,P,_,S,D,F,A,E,L,C=0){u.geometry=M,u.scale.setScalar(S),u.position.set(R,P,_),u.rotation.set(0,D,F,"YXZ"),u.updateMatrixWorld(!0),u.getVertexPosition(M.userData.anchor,g).applyMatrix4(u.matrixWorld),p.set(R,P+.51*S,_+.14*S),x.position.set(R,.058,_),x.scale.set(S*1.51,S*.76,1),x.material.opacity=.91*(1-C),o.value.setHex(A),a.value=L,l.value=E,c.value=C,u.castShadow=C<.35,u.userData.pose=w}function y(){let M=u.geometry;return{id:e,form:u.userData.form,pose:u.userData.pose,triangles:M.index.count/3,depth:M.boundingBox.max.z-M.boundingBox.min.z,bones:d.length,angles:d.map(w=>w.rotation.z),socket:g.toArray(),position:u.position.toArray(),flash:a.value}}return{body:u,shadow:x,face:r,bend:b,place:v,socket:g,center:p,stats:y}}function ld(i,[t,e]){let n=0,s=1/0,r=i.attributes.position;for(let o=0;o<r.count;o+=2){let a=(r.getX(o)-t)**2+(r.getY(o)-e)**2;a<s&&(s=a,n=o)}return n}function yh(i,t,e){return t.userData.anchor=ld(t,e),i.track.push(t),t}function Nx(i,t,e){let n=Dx[e].map((a,c)=>{let l=c===5?.17:c===2?-.054:0;return yh(i,Yn(e,c,t,(d,f)=>.016+Math.max(Oi(d-l,f-.795,.208,.23,.145),Oi(d-l*.45,f-.463,.175,.258,.117),Oi(Math.abs(d)-.19,f-.166,.085,.22,.066),Oi(d-a[0],f-a[1],.118,.09,.068))*it(f,0,.1),(d,f)=>{if(f<.233&&Math.abs(d)>.073){let M=(1-it(f,.096,.233))*it(Math.abs(d),.073,.121);return[[0,d<0?7:8,0,0],[1-M,M,0,0]]}let m=it(f,.06,.43),x=it(f,.58,.71),g=e?0:it(d,.12,.285)*it(f,.438,.571)*(1-it(f,.647,.782)),p=it(-d,.036,.165)*it(f,.31,.49)*(1-it(f,c===3?.714:.575,c===3?.82:.72)),b=it(Math.abs(d),.103,.258)*it(f,.06,.185)*(1-it(f,.322,.45)),v=Math.max(p,g,b);return[[0,1,2,v===p?3:v===g?4:d<0?5:6],[(1-m)*(1-v),m*(1-x)*(1-v),m*x*(1-v),v]]},null,{size:176,height:136,base:158}),a)}),s=["lu","qi","captain"][e],r=vh(i,t,s,n[0],9),o=[-1,1].map(a=>i.contact(0,.044,0,.74,.43,.91));return r.show=a=>{r.body.visible=r.shadow.visible=a;for(let c of o)c.visible=a},r.draw=(a,c,l,h,u)=>{let d=We(3.14*c+e*1.89),f=We(4.8*c+e*2),m=h.hp<=0,x=a.counter&&a.targets.includes(s),g=a.sync&&s===(a.partner||"qi"),p=a.actor===s||g,b=!m&&p&&!a.counter&&a.kind!=="idle",v=h.guard||b&&a.kind==="guard"&&a.tech!=="gate",y=x?a.kick*(v?.29:1):0,M=x&&!v&&a.u>=a.contact&&a.u<a.contact+.232,w=a.rise+(g?a.duet?.174:.205:0),R=b?g?it(a.u,.09,w-.066)*(1-it(a.u,w-.06,w+.034)):a.ready:0,P=b?g?it(a.u,w-.095,w+.026)*(1-it(a.u,a.last+.025,a.end-.038)):a.act:0,_=b?g?it(a.u,w-.101,w+.095)*(1-it(a.u,a.last+.046,a.end)):a.drive:0,S=b&&!a.support?a.sync?it(a.u,w-.062,w+.041)*(1-it(a.u,w+.041,w+.139)):a.impulse:0,D=b&&!a.support?a.follow:0,F=x?y:0,A=x?it(a.u,.045,a.contact-.072)*(1-it(a.u,a.contact-.042,a.contact+.036)):0,E=x&&!v&&a.u>=a.contact+.232&&a.u<a.contact+.349,L=0;if(M)L=5;else if(v||m)L=4;else if(E)L=1;else if(b&&a.u>.036&&a.u<a.end-.054){let U=a.u<w-.036,vt=a.u>a.last+.19;if(e!==2&&(!a.support||a.tech==="gate")){let at=a.tech==="bridge"||a.tech==="edge"||a.sync||a.spread;L=vt?6:U?a.u<w*.52?6:7:at?8:e===1?7:6}else e===2?L=vt?1:U?a.u<.14?1:3:a.support?3:a.tech==="pump"||a.duet||a.spread?2:4:L=vt||U?1:3}let C=(c+e*1.37)%(e?3.71:4.07);r.face.value.set(L===0&&e<2?e+1:0,it(C,1.38,1.414)*(1-it(C,1.472,1.498)),0);let k=(a.spread||a.duet)&&b?We(Math.PI*_)*.12:0,B=k+.011*d-.052*R+.058*P-.087*F+.052*S-.031*D+.028*A,z=.009*d-.026*R-.012*P+.011*F-.021*A+.01*S,H=(e?.84:1)*(S-.59*D),J=b&&!a.support?(e?.29:.67)+(a.duet?.18:0):0,_t=We(Math.PI*_),Z=a.u>a.last,ht=.039*F;r.bend(1,0,.27,B,.015*f,.05*P,0,z),r.bend(2,0,.57,B*.56+.016*f+.031*A,.034*R,-.061*R,-B*.35,z*1.21),r.bend(3,-.06,.55,L===8?0:B+.061*d+.196*R-.061*P-.097*H+.092*A,.044*H,.122*P,-.021*P-.043*H,z+.006*f),r.bend(4,.079,.619,.12*f+.21*R-.167*P+.154*D-.203*F+.117*_t,.055*d,.25*f,-B*.37,z,.023*f),r.bend(5,-.1,.423,.077*f-.108*P,.09*f,0,0,z*.5),r.bend(6,.104,.417,.113*We(4.8*c-1.24)+.17*P,-.082*f,0,0,z*.5);let lt=a.units.length,X=(lt===1?3:lt===2?2.23+2.67*u:1.38+2.39*u)-J*_+.04*R+.35*y,Y=k*2+(lt===1?1.03:1.04-u*(lt===2?1.58:1.07))+.21*_,tt=(e===2?2.15:2.08)*(m&&!M?.78:1),et=J/tt*(_-it(_,0,.71)),nt=J/tt*(_-it(_,.29,1)),ct=J*.066*We(Math.PI*it(_,0,.71)),St=J*.061*We(Math.PI*it(_,.29,1));r.bend(7,-.219,.13,(Z?-.096:.126)*ct*16,0,0,et,ct+ht),r.bend(8,.219,.13,(Z?.112:-.11)*St*16,0,0,nt,St),r.place(n[L],m&&!M?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][L],X,.015,Y,tt,l+(e?-.118:-.071)+.059*R-.072*P,m?-.23:0,[7012335,16758080,7798669][e],m?-.46:P+R*.51,x&&!v&&a.motion?.219*a.peak:0),r.body.userData.form=L;for(let[U,vt]of o.entries())vt.position.set(X+(U?1:-1)*.435+tt*(U?nt:et),.069,Y+.023),vt.material.opacity=.91-8*(U?St:ct+ht)},r}function Fx(i,t,e){let[n,s,r,o]=Lx[e],a=Px.indexOf(e),c=(f,m)=>.014+Math.max(Oi(f,m-.52,.344,.345,.149),Oi(f-r*.74,m-o,.201,.15,.104),Oi(f+.25,m-.36,.237,.25,.085));function l(f,m){let x=(v,y,M=0,w=0)=>[[0,v,M,0],[(1-w)*(1-y),(1-w)*y,w,0]];if(e==="jelly"){let v=Je.clamp((f+.442)*5.4,0,4.99),y=Math.floor(v),M=it(v-y,.23,.85),w=1-it(m,.238,.674);return[[1,2+y,3+y,0],[1-w,w*(1-M),w*M,0]]}if(e==="bug"){let v=it(f,.027,.229)*it(m,.215,.448),y=it(-f,.027,.31)*it(m,.34,.6),M=1-it(m,.093,.416),w=it(f,.29,.473)*it(m,.457,.65),R=it(m,.54,.82),P=it(f,-.205,-.097),_=it(f,.096,.215),S=(1-v-y)*M;return w>0?x(1,v,2,v*w):y>0?[[0,3,4,5],[(1-y)*(1-M),y*(1-R),y*R,S]]:[[0,1,f<0?5:7,6],[1-v-S,v,S*(f<0?1-P:_),S*(f<0?P:1-_)]]}if(e==="dragon"){let v=it(m,.49,.762)*it(f,-.25,.026),y=it(m,.61,.85)*it(-f,.03,.31),M=it(f,-.085,.263)*(1-it(m,.37,.49));if(M>0)return x(4,M,5,M*(1-it(m,.08,.236)));let w=v*it(f,.134,.33),R=y*(1-v);return[[0,1,2,3],[1-v-R,v-w,w,R]]}let g=it(m,.437,.69)*it(-f,-.084,.319),p=g*it(m,.723,.93),b=it(Math.abs(f),.112,.621)*(1-g);return[[0,1,2,f<0?3:4],[1-g-b,g-p,p,b]]}let h=yh(i,Yn(0,a,t,c,l,null,{size:240,height:n,base:232}),[r,o]),u=vh(i,t,e,h,8),d=Ux[e].map(f=>ld(h,f));return u.pads=d.map(()=>Pc()),u.draw=(f,m,x,g)=>{let p=f.counter?f.ready:0,b=f.counter?f.act:0,v=f.counter?f.drive:0,y=!f.counter&&!f.support?f.kick:0,M=f.life<=0?it(f.u,f.last+.046,f.end-.016):0,w=f.stun?.8:0,R=1+.96*p+.75*b-w*.65,P=We(m*2.7)*R,_=We(m*4.1+.82)*R,S=f.counter?it(f.u,f.contact-.135,f.contact+.012)*(1-it(f.u,f.contact+.084,f.end)):0,D=f.counter?f.impulse:0,F=f.counter?f.follow:0,A=.124*p-.119*b+.15*y-.101*w+.07*F-.048*D;if(e==="jelly"){u.bend(1,.1,.57,.038*P+A*.4,.073*_,.08*P,.016*_,.025*P+.046*p-.077*S+.064*D);for(let z=0;z<6;z++){let H=We(3.82*m+z*1.23)*R,J=(z-2.5)*.146;u.bend(z+2,J,.58,.169*H+-.53*J*p+J*(.72*b+.36*S)-.21*y-.131*F,.23*cd(3.82*m+z),.147*H,.018*_,.035*cd(m*3.8+z),.045*H)}}else if(e==="bug"){let z=We(m*13.7)*R;u.bend(1,.07,.49,A+.044*_,.12*P,.071*_),u.bend(2,.21,.52,A+.1*_+.32*p-.44*S,.125*_,0,0,.114*A-.071*S),u.bend(3,-.035,.535,.082*z+.48*p-.17*b,.48*z,.22*_),u.bend(4,.013,.488,.057*z+.13*_+.12*p,.32*z,.25*P);for(let H=5;H<=7;H++)u.bend(H,(H-6)*.24,.375,.1*We(m*6+H*4)+.21*b-.32*p+.24*S,.14*P,.097*_)}else if(e==="dragon")u.bend(1,-.066,.498,.06*P+A+.14*p-.18*S,.067*_,.115*P),u.bend(2,.136,.715,.074*P+A*1.25,.12*_,.094*P,-.21*A,.2*A+.027*P),u.bend(3,-.08,.724,.111*_-.14*b,.15*_,.22*P,0,.036*P),u.bend(4,.065,.302,.16*_-.46*b+.36*p,.1*_,.23*P),u.bend(5,.303,.184,.21*We(m*4.1+.1)-.3*b,.21*_,-.35*P,0,.027*_);else{u.bend(1,-.21,.58,.106*P-.157*p,.135*P,.15*_),u.bend(2,-.356,.735,.137*We(m*3.66)+.325*p-.29*b-.19*S,.19*_,.19*P,.021*P,.031*_);for(let z=0;z<2;z++){let H=z?1:-1;u.bend(3+z,.07*H,.37,H*(.119*P+.33*p-.194*b-.22*S),.16*_,.197*_*H)}}let E=[.15*D-.069*F+.21*p,.279*p+.195*D-.12*S,.11*p-.033*v,.41*p-.24*S+.136*F][a],L=[.236,.268,.178,.476][a]+.041*P+.017*_+.028*p+.021*v-.063*w+E,C=[.25,.74,.48,.83][a]*(f.heavy?.93:1.29)*v+.098*D,k=[.025*_,.093*p-.068*b,-.033*p+.027*b,-.24*p+.15*b-.046*F][a],B=M?"fade":y>.05?"hurt":w?"stun":p>.06?"cast":b>.03?"attack":"idle";u.place(h,B,-4.66+.75*C-.234*p-.268*y,L,.55+.28*v,s*.86,x+.08+.056*_-.104*b,.021*P+A*.62+k,g,1.3*p+.52*b,f.motion&&!f.counter&&!f.support?f.peak*.271:0,M),f.counter&&d.forEach((z,H)=>{let J=u.pads[H];u.body.getVertexPosition(z,J).applyMatrix4(u.body.matrixWorld),J.z+=.153})},u}var Bx=["crab","fish","cicada","shell"];function Ox(i,t,e){let n=Bx.indexOf(e),s=[143,141,143,134][n],r=[1.47,1.44,1.48,1.55][n],o=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][n],a=(h,u)=>{let d=0,f=0;return n===0?h>.22&&u>.32?(d=1,f=it(h,.237,.382)):(d=h<0?2:3,f=1-it(u,.1,.37)):n===1?(d=h<-.12?1:u>.48?2:3,f=d===1?it(-h,.145,.361):it(Math.abs(u-.48),.24,.421)):n===2?(d=u>.41?1:2+(h>0?1:0),f=d===1?it(u,.412,.73)*(1-it(h,.018,.288)):1-it(u,.13,.36)):(d=1+Math.min(4,Math.max(0,Math.floor((u+.13*h)*6))),f=Math.max(it(h,.18,.426),1-it(u,.069,.36))),[[0,d,0,0],[1-f,f,0,0]]},c=yh(i,Yn(0,4+n,t,(h,u)=>.018+Oi(h,u-.52,.43,.4,.17),a,null,{size:240,height:s,base:232}),o),l=vh(i,t,e,c,7);return l.pads=[l.socket],l.draw=(h,u,d,f,m)=>{let x=n!==0,g=We(u*(3.1+n*.28)+m*1.85),p=h.counter?h.ready:0,b=h.counter?h.drive:0,v=h.counter?h.impulse:0,y=!h.counter&&!h.support?h.kick:0,M=h.life?0:it(h.u,h.last+.013,h.end-.015),w=h.stun?.76:1,R=g*w;for(let F=1;F<=5;F++){let A=We(u*5.67+F*1.25),E=.093*A,L=0;n===0&&(E=F===1?.125*g+.76*p-.47*b:(F===2?1:-1)*(.099*A+.24*b)),n===1&&(E=F===1?.18*A-.43*b:.063*R,L=.29*g),n===2&&(E=F===1?.139*A+.267*p-.148*v:.116*g,L=F===1?.69*We(u*22):0),n===3&&(E=.14*A+.2*p-.35*b+.082*F*v,L=.22*R),l.bend(F,n===1?-.187:.101,n===0?.39:.47,E*w,.05*g,L)}let P=m===1?-1.88:-1.02,_=m===1?n===0?1.01:1.59:-2.35,S=x?(m===2?1.24:.32)+.087*R:.052+.027*R,D=M?"fade":y>.02?"hurt":h.stun?"stun":p>.04?"cast":b>.04?"attack":"idle";l.place(c,D,P+.596*b-.202*p-.256*y,S+.167*p+.105*v-(x?.17:0)*Number(h.stun),_+.115*b,r*.92,d+.13*p-.17*b,.048*R+.16*p-.189*b+.171*y-(1-w)*.69,f,p+.83*b,h.motion&&!h.counter&&!h.support?h.peak*.25:0,M)},l}function hd(i){let t=gs(i.images.duellists),e=gs(i.images.guardians);i.track.push(t.map,e.map);let n={},s={};function r(o,a,c,l){let h={};for(let u of Object.values(n))u.show(!1);o.units.forEach((u,d)=>{let f=["lu","qi","captain"].indexOf(u.id),m=n[u.id]??=Nx(i,t,f);h[u.id]=m,m.show(!0),m.draw(o,a,c,u,d)});for(let u of Object.values(s))u.body.visible=u.shadow.visible=!1;for(let u of o.foes){let{id:d,pic:f,life:m,stun:x,slot:g}=u,p=s[d]??=g?Ox(i,e,f):Fx(i,e,f),b=o.counter&&d===o.source,v=!o.counter&&o.targets.includes(d);if(p.body.visible=p.shadow.visible=m>0||!!o.fallen?.includes(d),!p.body.visible)continue;let y={...o,life:m,stun:x,counter:b,support:!v||o.support};p.draw(y,a,c,l[f],g),h[d]=p}return h}return{update:r,stats:()=>[...Object.values(n),...Object.values(s)].filter(o=>o.body.visible).map(o=>o.stats())}}var de=(...i)=>new O(...i),re=Math.sin,Ne=Math.cos,xs=2423551,Jn=16757557,vr=4521901,Fn=16773581,Lc={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357};function kx(i){let e=new ce,n=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let v=0;v<10240*4;v+=4)r.push(v,v+1,v+2,v+2,v+1,v+3);e.setIndex(r);for(let[v,y]of[["position",n],["color",s]])e.setAttribute(v,new xe(y,3).setUsage(co));let o=new Ve({vertexColors:!0,blending:Ln,depthWrite:!1,transparent:!0,side:Ae,fog:!1});o.forceSinglePass=!0;let a=i.mesh(e,o,0,0,0);a.frustumCulled=!1,a.renderOrder=7;let c=new Ot,l=[],h=0,u=0;function d(v,y,M,w){if(w<=.003||M<=0)return;let R=l[u++];R||(R=new Qi(new Li({map:i.halo,transparent:!0,blending:Ln,depthWrite:!1,fog:!1})),i.scene.add(R),R.renderOrder=6,l.push(R)),R.position.copy(v),R.visible=!0,R.material.color.setHex(y),R.scale.set(M,M,1),R.material.opacity=w}function f(v,y,M,w,R,P=!1){if(R<=.001||h>=10240)return;let _=y.x-v.x,S=P?y.z-v.z:y.y-v.y+.252*(y.z-v.z),D=w*.5/Math.max(1e-5,Math.hypot(_,S));c.setHex(M).multiplyScalar(R);let F=-S*D,A=P?0:_*D,E=P?_*D:0;for(let L=0;L<4;L++){let C=h*12+L*3,k=L%2?1:-1,B=L<2?v:y;n[C]=B.x+F*k,n[C+1]=B.y+A*k,n[C+2]=B.z+E*k,s[C]=c.r,s[C+1]=c.g,s[C+2]=c.b}h++}function m(v,y,M,w,R,P=!1){let _=y(0);for(let S=1;S<=v;S++){let D=S/v,F=y(D);f(_,F,M,typeof w=="number"?w:w(D),R,P),_=F}}function x(v,y,M,w,R,P=!1,_=0,S=fe,D=56){R<=.001||m(D,F=>{let A=_+S*F;return de(v.x+y*Ne(A),v.y+(P?0:y*re(A)),v.z+(P?y*re(A):0))},M,w,R,P)}function g(v,y,M,w){for(let R=0;R<4;R++){let P=R*kt/4,_=(R%2?.37:R===2?.84:1)*y,S=de(Ne(P)*_,re(P)*_,0);f(v.clone().sub(S),v.clone().add(S),M,.024,w*(R%2?.7:1.25))}d(v,M,y*2.9,w)}function p(){h=u=0}function b(){for(let v=u;v<l.length;v++)l[v].visible=!1;e.setDrawRange(0,h*6);for(let v of Object.values(e.attributes))v.clearUpdateRanges(),h&&v.addUpdateRange(0,h*12),v.needsUpdate=!0;return h}return{glow:d,line:f,path:m,ring:x,star:g,begin:p,finish:b}}function ud(i){let t=hd(i),e=kx(i),n=ad(e),{begin:s,finish:r,line:o,path:a,ring:c,star:l,glow:h}=e,u=new Ot,d=new Ot(i.battlefield.sun),f=i.sun,m=i.scene.children.find(_=>_.isHemisphereLight),x;function g(_,S,D,F,A,E=!1){if(A<.01)return;let L=(C,k)=>de(_.x+Ne(k)*S*C,_.y+(E?0:re(k)*S*C),_.z+(E?re(k)*S*C:0));c(_,S,D,.016,A*1.22,E),c(_,S*.66,D,.011,A*.95,E),c(_,S*1.04,D,.08,A*.19,E);for(let C=0;C<4;C++){c(_,S*.87,Fn,.03,A*1.72,E,C*kt/2-F,1.05,12);let k=C*kt*.5+F*.53;o(L(.69,k),L(.69,k+kt*.5),D,.016,A,E),o(L(.69,k+kt*.25),L(.69,k+kt*.75),D,.016,A,E),l(L(1,k),.074,D,A)}for(let C=0;C<32;C++){let k=fe*C/32+F;o(L(C%4?.92:.81,k),L(1.01,k),D,.024,A*1.61,E)}}function p(_,S,D,F,A,E){if(D<0||D>.48)return;let L=A?1.33:1,C=1-it(D,.016,.398),k=1-(1-D/.48)**3,B=(.13+1.24*k)*L;E&&c(_,B,S,.043*(1-k)+.008,C*1.7),A&&c(_,B*.91,Fn,.016,C*.92,!1,D*8,2.13),c(de(_.x,.15,_.z),B*1.21,S,.045,C*.89,!0),h(_,S,3.56*L,C*.41),l(_,L*.597,16774861,1-it(D,0,.185));for(let z=0;z<(A?41:26);z++){let H=z*2.4+F,J=.51+.55*re(53*z)**2,_t=B*J*(.8+z%7*.155),Z=de(Ne(H)*_t,re(H)*_t,Ne(z*2)*.67),ht=_.clone().add(Z);ht.y-=D*D*2;let lt=z%3?S:Fn;o(ht,ht.clone().addScaledVector(Z,-.25*(1-k)-.09),lt,(.019+.047*(z%4)/3)*(1-k*.62),2.25*C),z%5===0&&h(ht,lt,.52,C)}if(E)for(let z=0;z<15;z++){let H=fe*z/15+F,J=Ne(H),_t=re(H),Z=H+D*(z%3-1)*9,ht=_.clone().add(de(J*B*1.21,_t*B*.92-D*D*1.7,.31)),lt=X=>ht.clone().add(de(Ne(Z+X)*.134,re(Z+X)*.19,0));o(lt(0),lt(2.3),Jn,.045,C*3),o(lt(2.3),lt(3.5),Fn,.019,C*2),o(lt(3.5),lt(0),Jn,.024,C*2)}}function b(_,S,D,F,A){let E=it(D.u,.012,D.rise*.78)*(1-it(D.u,D.rise,D.rise+.084));if(!(E<=0))for(let L=0;L<12;L++){let C=L*2.4+F*2.8,k=A*(.82+.45*Ne(L*7)),B=z=>{let H=(1-z)*.26+1-it(D.u,0,D.rise+.045),J=k*H,_t=C+z*.62;return de(_.x+Ne(_t)*J,_.y+re(_t)*J*.91,_.z+re(_t+L)*J*.612)};a(9,B,S,z=>.006+.019*z,E*1.16),L%3===0?l(B(1),.088,Fn,E):h(B(1),S,.36,E)}}function v(_,S,D){if(S.support||S.kind==="idle")return;let F=S.heavy?1.25:1,A=S.counter?-1:1,E={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[S.pic];for(let L of S.age){if(L<0||L>.413)continue;let C=1-it(L,.044,.403),k=it(L,0,.361),B=de(_.x,.124,_.z-.48);for(let z=0;z<19;z++){let H=z*2.4+1.5,J=.84+re(z*21)*.26,_t=F*(.19+(1.12+.53*J)*k),Z=(S.pic==="ray"?1.12:.76)*J*4*k*(1-k),ht=B.clone().add(de(Ne(H)*_t-.32*A*k,Z,re(H)*_t*.72));if(S.pic==="bug"){let lt=H+D*6,X=de(Ne(lt)*.082,re(lt)*.102,0);o(ht.clone().sub(X),ht.clone().add(X),z%2?E:15619105,.048,C*1.36)}else S.pic==="ray"?o(ht,ht.clone().add(de(Ne(H)*.14,(1-2*k)*.24,0)),E,.021,C*2.14):S.pic==="dragon"?c(ht,.083*(1-.3*k),z%2?7667711:E,.018,C*1.75,!1,H+3*k,fe,4):h(ht,E,.254,C*1.28);z%4===2&&l(ht,.091,Fn,C)}if(S.pic==="jelly")for(let z of[-1,1])c(B,.58+k*1.25,E,.034,C,!0,D+z*1.53,2.33,23)}}function y(_,S,D){if(D<.01)return;let F=_.clone().add(de(-.794,0,.14)),A=(E,L)=>de(F.x+E*.54+.14*(E*E+L*L),F.y+L,F.z+E*.79);for(let E=-2;E<=2;E++)for(let L=-2;L<=2;L++){let C=E*.45,k=.52*L+Math.abs(E)%2*.26;Math.hypot(C,k)>1.055||a(6,B=>A(C+.3*Ne(B*fe),k+.3*re(B*fe)),xs,.018,D*(.79+.29*re(S*6+E+2*L)))}a(60,E=>A(Ne(E*fe)*1.22,re(E*fe)*1.22),Fn,.027,D*1.42),h(F,xs,3.62,D*.61)}function M(_,S,D){for(let F=0;F<3;F++)a(56,A=>{let E=A*4.28+F*2.094+S*5;return de(_.x+.913*Ne(E),.17+A*2.07,_.z+.97*re(E))},vr,A=>.028*re(A*kt),D*1.33);for(let F=0;F<14;F++){let A=(F*.731+S*.95)%1,E=2.4*F,L=de(_.x+Ne(E)*.91,.12+2.41*A,_.z+re(E)*.93);l(L,.121,vr,D*re(kt*A))}h(_,vr,3.28,D*.41)}function w(_,S,D,F,A){if(A<.005)return;let E=it(S.u,.01,S.contact-.082),L=_.pads;L.forEach((C,k)=>{let B=A*it(E,k*.49/L.length,.31+k*.55/L.length),z=k*1.5+D*4,H=k%2?Fn:F,J=.084+B*.144+.019*re(z);if(!(B<.01))if(h(C,F,J*5.17,B*.89),S.pic==="dragon")c(C,J*1.56,H,.026,B*1.71,!1,z,fe,6),c(C,J*.97,xs,.04,B*1.84,!1,-z,fe,3);else if(S.pic==="jelly")c(C,J,xs,.023,B*1.44,!1,z,4.6,14),l(C,J*.84,Fn,B*1.67);else if(S.pic==="ray"){let _t=.18+.1*re(z);for(let Z of[-1,1]){let ht=C.clone().add(de(-.11,Z*_t*.31,0));o(ht,ht.clone().add(de(.22,0,0)),H,.042,B*1.95)}}else{let _t=C.x-J,Z=C.y-J*.5,ht=[de(_t,Z,C.z),de(C.x,Z,C.z),de(C.x,Z+J,C.z),de(C.x+J,Z+J,C.z)];for(let lt=0;lt<3;lt++)o(ht[lt],ht[lt+1],H,.041,B*1.9)}})}let R={};function P(_,S,D,F){s();let A=Lc[_.pic],E=_.motion?1:0,L=t.update(_,S,D,Lc),{lu:C}=L,k=L[_.counter?_.source:_.actor]||C,B=_.counter?Lc[_.tech]:od[_.tech]??(_.kind==="digital"?Jn:_.support&&_.kind!=="guard"?vr:xs),z=_.targets,H={};for(let et of Object.keys(R))delete R[et];for(let[et,nt]of Object.entries(L)){let ct=nt.center.clone(),St=_.units.find(vt=>vt.id===et)?.guard;ct.z+=.165,ct.x+=St&&_.counter?-.77:0,H[et]=ct;let U=ct.clone().project(F);R[et]={x:(U.x+1)*800,y:(1-U.y)*450}}let J=H[z[0]]??H[_.focusId]??k.center,_t=L[_.source]||L.enemy||L[_.focusId]||k,Z=_.charge*E,ht=_.peak*E,lt=_.heavy||_.sync,X=i.bossLamp,Y=i.battleLight;u.setHex(A),i.energy.value=Z,f.color.copy(d).lerp(u,.038+Z*.092),f.intensity=i.battlefield.key*(1-Z*.29),m.intensity=i.battlefield.fill*(1-.27*Z),X.color.copy(u),X.position.set(_t.center.x,2.47,2.51),X.intensity=_.foes.some(et=>et.life>0)?4.1+1.19*re(S*2)+Z*(_.counter?4:0):0,Y.position.set(C.center.x+.51,2.71,2.76),Y.color.setHex(16759914),Y.intensity=5.74,i.tide&&(i.tide.tide.value.copy(u),i.tide.time.value=S,i.tide.charge.value=Z);for(let[et,{core:nt,halo:ct}]of i.crystals.entries()){let St=.71+.36*re(S*3.35-et*.96)+Z*.54;nt.material.color.copy(u).multiplyScalar(1.4*St),ct.material.color.copy(u),ct.material.opacity=St*.52}i.hit.position.copy(_.u>=_.contact-.133?J:k.socket),i.hit.position.z+=.69,i.hit.color.setHex(B),i.hit.intensity=5.2*Z+(lt?14:9)*ht;let tt=E?S:_.u;for(let et of _.foes){let nt=L[et.id];if(!et.life||!nt)continue;let ct=nt.center,St=Lc[et.pic];if(h(nt.socket,St,.44,.42+.13*re(S*4.6)),et.stun||et.gated)for(let U=0;U<3;U++){let vt=tt*4+fe*U/3;l(de(ct.x+.48*Ne(vt),ct.y+(et.slot?.83:1.46)+.084*re(vt),ct.z+.45*re(vt)),.122,Jn,1.55)}if(_.kind==="idle"&&et.id===_.focusId){let U=de(ct.x,.096,ct.z-.18),vt=et.slot?1.02:1.56;for(let at=0;at<4;at++){let ft=tt*.46+at*kt/2;c(U,vt,Jn,.057,1.18,!0,ft,1.22,18),c(U,vt*.92,Fn,.024,.88,!0,ft+.17,.83,12)}h(U,Jn,2.9,.35)}}for(let et of _.units){let nt=L[et.id].center,ct=et.id===_.actor;if((et.guard||_.wall)&&y(nt,tt,(et.guard?.67:.27)*(E?1:.41)),_.kind!=="idle"||!ct||!et.hp)continue;let St=de(nt.x,.1,nt.z-.21),U={lu:xs,qi:Jn,captain:vr}[et.id];for(let vt=0;vt<3;vt++)c(St,.84,U,.048,.77,!0,vt*fe/3+tt*.76,1.86,22);c(St,.75,U,.026,.62,!0),h(St,U,2.18,.33);for(let vt=0;vt<_.boost;vt++){let at=fe*vt/_.boost+tt*3;l(de(nt.x+.85*Ne(at),.59+.27*re(at),nt.z+.75*re(at)),.136,Jn,1.39)}}if(_.kind!=="idle"){let et=_.charge*(E?1:.36),nt=(ct,St,U)=>{let vt=ct.socket.clone();vt.z+=.12,E&&b(vt,St,_,S,U),(_.kind!=="guard"||_.tech==="gate")&&(g(vt,U*(.112+.167*_.charge),St,tt*2.67,et*.78),h(vt,St,U*1.36,et*.82),l(vt,U*.139,Fn,et))};if(_.counter?(w(_t,{..._,pic:_.tech},tt,B,et),E&&b(_t.socket,B,_,S,_.heavy?1.26:.86)):nt(k,B,1),_.partner&&nt(L[_.partner],_.partner==="qi"?Jn:_.partner==="captain"?vr:xs,1),_.duet){let ct=k.center,St=L[_.partner].center,U=(at,ft,pt)=>de(at.x+ft,.115,at.z+pt),vt=1.13*et;for(let[at,ft]of[ct,St].entries()){let pt=at?Jn:B;c(U(ft,0,0),vt,pt,.054,et*1.6,!0,tt*.85+at*.32,fe,8);for(let It=0;It<8;It++){let dt=It*kt/4+tt*.85+at*.32;l(U(ft,vt*Ne(dt),vt*re(dt)),.09,Fn,et)}}}if(_.tech==="chop")for(let ct of _.units)ct.hp&&M(L[ct.id].center,tt,it(_.u,_.last-.09,_.last+.04)*(1-it(_.u,_.last+.11,_.end)));for(let ct of z){let St=H[ct];if(!St)continue;_.support&&_.kind!=="guard"&&M(St,tt,et);let U=_.foes.find(at=>at.id===ct),vt=!!U?.slot;E&&v(St,_,S),_.age.forEach((at,ft)=>{let pt=_.sync&&ft===1?Jn:B;if(ft===0||at>-.095){let It=ft===_.age.length-1?1:1-it(at,.025,.114);n(St,_.tech,at,pt,{..._,minor:vt,rear:U?.slot===2},ft,It*(E?1:.44))}E&&!_.support&&p(St,pt,at,ft*1.17,!vt&&(lt||U?.stun),U?.stun)})}}x={kind:_.kind,tech:_.tech,actor:_.actor,targets:z,u:_.u,segments:r(),power:i.hit.intensity,impact:J.toArray(),protectedHit:!!_.protectedHit}}return{draw:P,label:_=>R[_||"enemy"],stats:()=>({...x,label:R[x.targets[0]],labels:R,actors:t.stats()})}}var pd=2*Math.PI,_s=pd/8,xo=1.58,{clamp:vs,smoothstep:je,damp:Dc,lerp:zx}=Je,yr=i=>Math.atan2(Math.sin(i),Math.cos(i)),fd=i=>(i%8+8)%8,Vx=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],md=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var ki=(i,t,e)=>[[i,t,0,0],[1-e,e,0,0]],wi={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14};function Hx(i,t){let e=t*_s,n=Math.abs(Math.sin(e)),s=t===2||t===6,r=[],o=(l,h)=>{let u=(d,f,m,x,g)=>g*Math.sqrt(Math.max(0,1-((l-d)/m)**2-((h-f)/x)**2));return .017+Math.max(u(0,.82,.192,.19,.141),u(0,.506,.174-.03*n,.245,.117),u(0,.321,.218-.04*n,.24,.107),u(-.142,.385,.078,.079,.104))},a=(l,h)=>{let u=Math.abs(l),d=t<5?-l:l;if(h>.43&&h<.685&&d>.116){let f=je(d,.122,.243)*(1-je(h,.607,.68)),m=je(d,.205,.302);if(f>.001)return[[1,4,5,0],[1-f,f*(1-m),f*m,0]]}return h>.68?ki(2,3,je(u,.116,.223)*(1-je(h,.69,.86))):h>.544?ki(1,2,je(h,.591,.676)):h>.39?ki(0,1,je(h,.4,.54)):ki(0,6+(l>0?1:0),(1-je(h,.185,.395))*(.25+.75*je(u,.041,.127)))};r.push(Yn(0,t,i,o,a)),(t===0||t===1||t===7)&&r.push(Yn(4,t,i,()=>.008,(l,h)=>ki(0,6+(l>0?1:0),1-je(h,.18,.42)),(l,h,u,d,f)=>l.push(h,u-.092,-.198+d*f+.06*Math.abs(h))));for(let l=0;l<2;l++){let h=l?1:-1,u=t<4?l===0:l===1,d=u||s?1:2,f=s&&!u,m=f?-.142:u&&n>.6?.159:n>.6?.004:.085,x=md[t][l][0];r.push(Yn(d,t,i,(g,p)=>.022+.012*je(p,.37,.56),(g,p)=>ki(wi.arm+l,wi.hand+l,1-je(p,.433,.555)),(g,p,b,v,y)=>{f&&(p=(2*x-112)/96-p),g.push(p,b+.016+m*.28,m+v*y-b*.086)})),r.push(Yn(3,t,i,(g,p)=>.034+.018*je(p,.08,.237),(g,p)=>p>.203?ki(wi.knee+l,0,je(p,.203,.395)):ki(wi.boot+l,wi.knee+l,je(p,.112,.211)),(g,p,b,v,y)=>g.push(p+h*Math.cos(e)*.053,b,-h*Math.sin(e)*.065-.014+v*y)))}let c=ur(r);for(let l of r)l.dispose();return c.computeBoundingSphere(),c.boundingSphere.radius+=.34,c.computeBoundingBox(),c}function Gx(i,t,e){let n=new Oe({map:i.map});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{eyeInfo:t,walkLight:e}),s.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 cell=floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0)));
      if(eyeInfo.w>.01&&cell.y<42.){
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
      #include <opaque_fragment>`)},n}function Wx(i){let t=new Ve({map:i.map,depthWrite:!1,depthFunc:ir});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},t}function dd(i,t,e,n){let s=Tn[i].tiles.find(a=>t>=a.l&&t<=a.r&&e>=a.n&&e<=a.b);if(!s)return n;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),o=vs(Math.floor((e-s.n)/(s.b-s.n)*r),0,r-1);return zx(s.h,s.end,(o+.5)/r)+.02}function gd(i){let t=gs(i.traveller),e=new Map;function n(o){return e.has(o)||e.set(o,Hx(t,o)),e.get(o)}let s=[2,0,4,6,1,3,5,7],r=()=>{n(s.shift()),s.length&&(window.requestIdleCallback?requestIdleCallback(r,{timeout:190}):setTimeout(r,50))};return setTimeout(r,30),function(a){let c={value:new Kt},l={value:0},h=new jn(n(2),Gx(t,c,l)),u=new jn(h.geometry,Wx(t));h.name="lu-volume",h.renderOrder=2,u.renderOrder=1,h.castShadow=h.receiveShadow=!0;let d=Array.from({length:16},()=>new Be);for(let E of d)h.add(E);let f=new xi(d);h.bind(f),u.bind(f,h.bindMatrix),a.track.push(f),h.frustumCulled=u.frustumCulled=!1,a.scene.add(h,u);let m=[0,1].map(()=>a.contact(0,0,0,.53,.37,.95)),x=a.contact(0,0,0,1.76,.9,.93),g=0,p=0,b=0,v=0,y=0,M=0,w=0,R=1/0,P=0,_=[{},{}],S=new O,D=(E,L,C,k,B,z,H,J=0,_t=0,Z=0)=>{let ht=d[E];ht.rotation.set(B,z,H,"YXZ"),ht.position.set(L+J,C+_t,k+Z).sub(S.set(L,C,k).applyQuaternion(ht.quaternion))};function F(E,L,C,k,B,z){let H=Se(E.x),J=Te(E.y),_t=an(a.key,H,J),Z=Number.isFinite(E.heading)?E.heading:E.dir===3?(E.flip?-2:2)*_s:E.dir===6?Math.PI:0;(z||k>.4||Math.hypot(H-R,J-P)>1.2)&&(g=Z,p=Math.round(yr(g-L)/_s),w=0,y=M=b=v=0),R=H,P=J;let ht=yr(Z-g),lt=vs(ht,-k*16.9,k*16.9);g=yr(g+lt);let X=yr(g-L-p*_s);Math.abs(X)>.454&&(p+=Math.sign(X));let Y=fd(p);p=Y;let tt=yr(g-L-Y*_s);h.geometry=u.geometry=n(Y),y=Dc(y,vs(lt/Math.max(1e-4,k*13),-1,1),14,k),b=Dc(b,E.walk?1:0,E.walk?22:19,k),v=Dc(v,E.walk&&E.runMix||0,16,k),b<.002&&(b=0);let et=E.gait??E.distance/1.38;Number.isFinite(et)&&(w=et%1);let nt=w*pd,ct=Math.sin(nt),St=Math.cos(nt),U=B?C:0,vt=Math.sin(U*2.73+.49*Math.sin(U*1.3));l.value=U;let at=Vx[Y],ft=B&&at?1-je(Math.abs((U+1.4)%4.3-2.95),.043,.084):0;at?c.value.set(112*Y+at[0],112*Y+at[1],at[2],ft):c.value.w=0;let pt=vs(tt,-.43,.43)*.32,It=L+pt;h.position.set(H,_t+.006,J),h.rotation.y=It,h.scale.setScalar(xo),u.position.copy(h.position),u.rotation.copy(h.rotation),u.scale.copy(h.scale);let dt=Math.sin(g-It),Tt=Math.cos(g-It),se=Math.abs(y),Yt=.005*vt*(1-.73*b),N=(ct*ct*(.027+.026*v)-.01)*b-.009*se,T=.021*ct*b+.025*y,G=(.023+.088*v)*b,$=.012*b*ct;D(0,0,.39,0,0,.098*St*b,-T,$*Tt,N,-$*dt),D(1,0,.4,0,G*Tt,-.13*St*b,-G*dt+T,$*Tt,N+Yt,-$*dt);let rt=vs(yr(Z-g)+tt*.4,-.29,.29),Q=dt*G*.32+$*Tt,Ut=N+Yt,gt=Tt*G*.32-$*dt,Nt=(B?.021*Math.sin(3.03*U):0)+b*.032*Math.sin(2*nt-.64)+(E.speaker==="lu"?.056*Math.sin(U*7.5):0);D(2,0,.63,0,Nt,rt,-.32*T,Q,Ut,gt),D(3,0,.65,0,Nt,rt*.72,-.59*T+.017*vt,Q,Ut+.01*ct*b,gt);let wt=Y<5?1:-1;M=Dc(M,b*(.18+.148*v+.06*Math.sin(2*nt-.88))+.067*vt+.132*y*wt,10,k);for(let Et=0;Et<2;Et++){let Ct=M*(Et?.97:.65);D(4+Et,-wt*.088,.596,0,.03*vt,-.27*y,-wt*Ct,Q*.64,Ut+Ct*.03,gt*.74-.037*b)}for(let Et=0;Et<2;Et++){let Ct=Et?1:-1,Mt=Ct*St*b,Vt=Ct*Math.sin(nt-.84)*b,V=Y>=3&&Y<=5?.165*b:Y===2||Y===6?.072*b:0;D(6+Et,0,.39,0,(.119*b+.081*Vt)*Tt,.1*y,-Ct*(.036+.023*vt+.05*b)-dt*(.21*b+.095*Vt),$*Tt,N+V*.55,-$*dt+V);let[mt,bt]=md[Y][Et],Pt=(mt-56)/96,ut=(104-bt)/96,st=(Y<4?Et===0:Et===1)?.119:0,Dt=(.53+.24*v)*Mt+.027*v,Gt=Dt+.073*b+.075*v,ee=Q*.51,$t=N+Yt+.011*Vt,Qe=gt*.52,Xe=Tt*(Y%2?.33:.52);D(wi.arm+Et,Pt,ut,st,-Dt*Xe,0,Dt*dt+.04*Ct*Tt,ee,$t,Qe),D(wi.hand+Et,Pt,ut,st,-Gt*Xe,0,Gt*dt+.054*Ct*Tt,ee,$t+.02*v,Qe)}let ot=E.cycleLength??1.38+.5*(E.runMix||0),yt=.5-.12*(E.runMix||0);for(let Et=0;Et<2;Et++){let Ct=Et?1:-1,Mt=(w+Et*.5)%1,Vt=vs((Mt-yt)/(1-yt),0,1),V=b*ot*(Mt<yt?yt*.5-Mt:-yt*.5*Math.cos(Math.PI*Vt)),mt=(.112+.079*v)*b*Math.sin(Math.PI*Vt),bt=Ct*Math.cos(Y*_s)*.053,Pt=-Ct*Math.sin(Y*_s)*.065,ut=H+Math.sin(g)*V+xo*(bt*Math.cos(It)+Pt*Math.sin(It)),st=J+Math.cos(g)*V+xo*(-bt*Math.sin(It)+Pt*Math.cos(It)),Dt=dd(a.key,ut,st,_t),Gt=mt+.024*se*(Ct*y>0?1:0),ee=(Dt-_t+Gt)/xo,$t=V/xo,Qe=b*(.19*Math.sin(2*Math.PI*Vt)+.093*Math.sin(Math.PI*Vt));D(wi.boot+Et,bt,.056,Pt,Qe*Tt,0,-Qe*dt,dt*$t,ee,Tt*$t);let Xe=.391+N-ee,ys=Math.max(.12,Math.hypot(Xe,$t)),ri=Math.sqrt(Math.max(0,.21**2-(ys*.5)**2)),Ms=Math.min(.128,ri)*(.09+.91*b),Mr=$t*.5+Xe*Ms/ys;D(wi.knee+Et,0,.203,0,0,0,0,Mr*dt,(ee+N)*.5+$t*Ms/ys,Mr*Tt);let bs=m[Et];bs.position.set(ut,Dt+.013,st),bs.material.opacity=vs(1.06-3.35*Gt,.21,.98),bs.scale.set(.52+.29*Math.abs(dt),.41+.13*Math.abs(Tt),1),Object.assign(_[Et],{x:ut,z:st,floor:Dt,lift:Gt,planted:Mt<yt})}x.position.set(H,dd(a.key,H,J,_t)+.008,J+.034),x.material.opacity=.85-.13*b*Math.abs(ct)}function A(E,L){h.visible=x.visible=E,u.visible=E&&L;for(let C of m)C.visible=E}return{update:F,display:A,stats:()=>({visible:h.visible,position:h.position.toArray(),facing:fd(p),yaw:g,phase:w,weight:b,sprint:v,turn:y,feet:_,blink:c.value.w,bones:d.length,faces:h.geometry.index.count/3,depth:h.geometry.boundingBox.max.z-h.geometry.boundingBox.min.z})}}}var Xx={quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var si=(...i)=>new O(...i),xd=Je.clamp;function qx(i){let e=new ce,n=new Float32Array(380*3);for(let r=0;r<380;r++)n[r*3]=i.r()*30-15,n[r*3+1]=i.r()*10-1,n[r*3+2]=i.r()*31-21;e.setAttribute("position",new xe(n,3));let s=new es(e,new Di({color:i.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:Ln,map:i.halo,depthWrite:!1}));i.scene.add(s),i.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function Yx(i,t,e){let n=new Sc({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1});n.shadowMap.enabled=!0,n.shadowMap.type=Ta;let s=e.quality!==!1,r=mh(n,s),o=new Re(30,16/9,.3,120),a=new to,c=gd(t),l=new Map,h=ed(t),u=new Map,d=Z=>(l.has(Z)||l.set(Z,uo(t[Z],!0)),l.get(Z)),f=si(),m=si(),x=null,g=new Map,p,b=18,v=!0,y=0,M=0,w=si(),R=si(),P=si(),_=0,S=0,D=0;function F(){x&&x.dispose();for(let Z of u.values())Z.dispose();u.clear(),x=null}function A(Z,ht){let lt=ht?"arena/"+ht:Z,X=u.get(lt);if(u.delete(lt),x&&u.set(x.id,x),u.size>2){let ft=u.keys().next().value;u.get(ft).dispose(),u.delete(ft)}if(v=!0,M=D=0,X){x=X,g=x.actors,p=x.sun;return}g=new Map;let Y=new ji;x=new Ac(Y,t,Z),x.id=lt,x.pic=ht,x.battlefield=Yf[ht],x.reflect=s&&n.extensions.has("EXT_color_buffer_float");let[tt,et,nt,ct,St,U]=Xx[Z];Y.background=new Ot(tt),Y.fog=new Ki(tt,Z==="arena"?18.6:20.9,Z==="arena"?34:Z==="quay"?46:49),Y.add(new jr(et,nt,U)),p=new nr(ct,St),p.castShadow=!0;let vt=p.shadow;Object.assign(vt.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),vt.camera.updateProjectionMatrix(),vt.bias=-3e-4,vt.normalBias=.024,vt.mapSize.setScalar(s?2048:1024),Y.add(p,p.target),x.sun=p,x.actors=g,x.residents=h(x);let at=new nr(Z==="quay"?16774862:8964863,.49);at.position.set(1,2,6),Y.add(at),Hf(x,p,m),jf[Z](x),Wf(x),qx(x),x.finish(),Z!=="arena"&&(x.reveal=new O,x.partner=new O,x.frame={value:0},x.flares=x.scene.children.filter(ft=>ft.isSprite),x.sunTime={value:0},x.baseLevel={value:0}),x.reveal&&x.scene.traverse(ft=>{if(!ft.isMesh||ft.material.isShaderMaterial||ft.material.transparent)return;let pt=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(ft.name);pt&&(ft.material.customProgramCacheKey=()=>ft.name+"-patina"),ft.material.onBeforeCompile=It=>{It.uniforms.partner={value:x.partner},It.uniforms.frame=x.frame,It.uniforms.traveller={value:x.reveal},It.uniforms.sunTime=x.sunTime,It.uniforms.baseLevel=x.baseLevel,It.vertexShader=`varying vec3 sight, townPos;
`+It.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          sight=mvPosition.xyz;townPos=(modelMatrix*vec4(transformed,1.)).xyz;`),It.fragmentShader=`uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel; varying vec3 sight,townPos;
`+It.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          vec2 p=sight.xy/sight.z;
          vec2 A=traveller.xy/traveller.z;
          vec2 AB=partner.xy/partner.z-A;
          float u=clamp(dot(p-A,AB)/max(1.e-6,dot(AB,AB)),0.,frame);
          vec3 focusPoint=mix(traveller,partner,u);
          float ahead=sight.z-focusPoint.z;
          if(ahead>.42&&townPos.y>baseLevel+.17){
            vec2 q=(p-A-u*AB)*focusPoint.z;
            float cut=(1.-smoothstep(.83+.37*frame,1.94+.57*frame,length(q*vec2(1.,.74))))*smoothstep(.42,1.12,ahead);
            if(cut>.001&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))<cut*.996)discard;
          }`),pt&&(It.fragmentShader=It.fragmentShader.replace("#include <opaque_fragment>",`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)),["quay","pass","lab","clock","customs"].includes(Z)&&(It.fragmentShader=It.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`))}}),x.battlefield&&(x.sunTime=x.clock,$f(x)),Gf(x),v=!0}function E(Z,ht,lt,X,Y,tt,et=!1,nt=0){let ct=g.get(Z);if(!ct){let vt=new Oe({map:ht,alphaTest:.4,side:Ae,emissiveMap:ht,emissive:11645361}),at=x.mesh(new hn(1,1).translate(0,.5,0),vt,0,0,0,!0);at.name=Z,at.receiveShadow=!0;let ft=x.contact(lt,X,Y,tt*1.37,tt*.77,.97);ft.name="foot"+Z,ct={body:at,shadow:ft},g.set(Z,ct)}let{body:St,shadow:U}=ct;St.visible=U.visible=!0,St.material.map=St.material.emissiveMap=ht,St.scale.set((et?-1:1)*tt*ht.image.width/ht.image.height,tt,1),St.position.set(lt,X+.02+nt,Y),St.rotation.y=y,U.position.set(lt,X+.029,Y)}function L(Z,ht,lt,X,Y){(!x||x.key!==Z||x.pic!==Y?.pic||s!==(e.quality!==!1))&&(s!==(e.quality!==!1)&&(F(),s=e.quality!==!1,r.dispose(),r=mh(n,s)),A(Z,Y?.pic));let tt=Z==="arena",et=e.motion?1:0,nt=Se(ht.x),ct=Te(ht.y),St=an(Z,nt,ct),U=["clock","customs","lab"].includes(Z),vt=Z==="quay"&&ct>-7?Math.min(1,(ct+7)*.24):0,at=tt?sd(Y,lt,x.battlefield):null,ft=tt?si(at.x,at.y,0):si(nt*.91,St+.62,ct-1.27-vt*.93);if(!tt){let Yt=ht.partnerPoint,N=!!Yt&&!!et;if(N){let T=Se(Yt.x),G=Te(Yt.y);R.set(T,an(Z,T,G)+.79,G);let $=nt-T,rt=ct-G;S=-.142+xd((nt+T)*.5*.019,-.1,.18);let Q=Math.atan2($,rt)-S,Ut=Math.atan2(Math.sin(Q)*Math.sign(Math.cos(Q)),Math.abs(Math.cos(Q))),gt=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot($,rt))));_=-Math.sign(Ut||1)*Math.max(0,gt-Math.abs(Ut));let Nt=S+_,wt=Math.cos(Nt),ot=Math.sin(Nt);w.set((T+nt)*.5-.96*wt+1.44*ot,(St+an(Z,T,G))*.5+.67,(G+ct)*.5+.96*ot+1.44*wt)}M+=(Number(N)-M)*(1-Math.exp(-(N?5.8:7.2)*X)),M<.001&&(M=0),D=et?Je.damp(D,M,7.5,X):0,!M&&D<.001&&(D=0),ft.lerp(w,M)}m.lerp(ft,tt||v||!et?1:1-Math.exp(-(M?13:7.8)*X));let pt=tt?at.distance:U?16.3:18.7+vt*2.36+Math.min(1.05,Math.max(0,St)*.31),It=Je.lerp(pt,11.18,M),dt=Je.lerp(tt?at.angle:U?36.5:Z==="pass"?36:34.4-vt*4.3,24.5,M)*Df,Tt=-.142+xd(m.x*.019,-.1,.18)*et;y=tt?at.yaw:Je.lerp(Tt,S+_,D),o.position.set(Math.sin(y)*Math.cos(dt)*It,Math.sin(dt)*It,Math.cos(y)*Math.cos(dt)*It).add(m),o.lookAt(m),at&&o.rotateZ(at.roll),o.updateMatrixWorld(!0),v=!1,b=tt?It-at.focus:-si(Se(ht.x),.74+an(Z,Se(ht.x),Te(ht.y)),Te(ht.y)).applyMatrix4(o.matrixWorldInverse).z,x.reveal&&(x.reveal.set(nt,St+.83,ct).applyMatrix4(o.matrixWorldInverse),x.partner.copy(M?R:si(nt,St+.83,ct)).applyMatrix4(o.matrixWorldInverse),x.frame.value=M,x.baseLevel.value=St,x.sunTime.value=lt)}function C(Z,ht,lt=0){let X=si(Se(Z),lt+an(x?.key,Se(Z),Te(ht)),Te(ht)).project(o);return X.z>1?{x:800+(Se(Z)-m.x)*55,y:1480}:{x:800+X.x*800,y:450-X.y*450}}function k(Z,ht){a.setFromCamera({x:Z/800-1,y:1-ht/450},o);let{origin:lt,direction:X}=a.ray,Y=1/0;for(let tt of Tn[x.key]?.tiles||[]){let et=(tt.end-tt.h)/(tt.b-tt.n),nt=(tt.h-lt.y+(lt.z-tt.n)*et)/(X.y-X.z*et);if(nt<=0||nt>=Y)continue;let ct=lt.x+X.x*nt,St=lt.z+X.z*nt;ct>=tt.l&&ct<=tt.r&&St>=tt.n&&St<=tt.b&&(Y=nt)}return Number.isFinite(Y)||(Y=(m.y-.62-lt.y)/X.y),a.ray.at(Y,f),{x:f.x*90+800,y:f.z*49+530}}function B(Z,ht){x.duel??=ud(x),x.duel.draw(Z,ht,y,o)}let z=[];function H(Z,ht,lt,X,Y){let tt=Z.followers||[];if(!tt.length){z=[];return}let et=Se(Z.x),nt=Te(Z.y),ct=z[0],St=ct?Math.hypot(et-ct.x,nt-ct.z):1/0,U=1.34;if(Y||St>.8){z=[{x:et,z:nt,d:0}];let at=Z.heading||0;for(let ft of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let pt=at+ft,It=U*tt.length+.01,dt=et-Math.sin(pt)*It,Tt=nt-Math.cos(pt)*It;if(ai(x.key,et,nt,dt,Tt)){z.push({x:dt,z:Tt,d:It});break}}}else if(St>1e-4){z.unshift({x:et,z:nt,d:0}),ct.d=St;let at=0;for(let ft=1;ft<z.length;ft++)if(at+=z[ft].d,at>3.5){z.length=ft+1;break}}if(Z.partnerPoint)return;let vt=[{x:et,z:nt},...ht.filter(at=>at.actor).map(at=>({x:Se(at.x),z:Te(at.y)}))];tt.forEach((at,ft)=>{let pt=U*(ft+1);for(let It=1;It<z.length;It++){let dt=z[It],Tt=z[It-1];if(dt.d<pt){pt-=dt.d;continue}let se=Tt.x+(dt.x-Tt.x)*pt/dt.d,Yt=Tt.z+(dt.z-Tt.z)*pt/dt.d;if(vt.some(T=>Math.hypot(se-T.x,Yt-T.z)<.71))return;vt.push({x:se,z:Yt});let N=Math.atan2(Tt.x-dt.x,Tt.z-dt.z);if(at==="lu"){x.hero.display(!0,!1),x.hero.update({...Z,...oi(se,Yt),heading:N,gait:Z.gait+.33},y,lt,X,e.motion,Y);return}x.residents.draw({...oi(se,Yt),id:"party-"+at,actor:at,height:ft?130:136,following:!0,heading:N},Z,y,lt,X,e.motion);return}})}function J(Z,ht,lt,X,Y){x.residents.hide();for(let et of ht){let nt=Se(et.x),ct=Te(et.y),St=an(x.key,nt,ct);et.actor&&x.residents.draw(et,Z,y,lt,X,e.motion)||et.actor&&E(et.id,d(et.actor),nt,St,ct,et.height/90,et.actor!=="jelly"&&et.actor!=="ray"&&et.x<Z.x-30,et.flying?.27+.075*Math.sin(lt*2.4+et.x):0)}x.hero||(x.hero=c(x));let tt=Z.leader||"lu";x.hero.display(tt==="lu",!0),tt==="lu"?x.hero.update(Z,y,lt,X,e.motion,Y):x.residents.draw({x:Z.x,y:Z.y,id:"party-"+tt,actor:tt,height:tt==="qi"?130:136,following:!0,heading:Z.heading??(Z.dir===3?(Z.flip?-1:1)*kt/2:Z.dir===6?kt:0)},Z,y,lt,X,e.motion),H(Z,ht,lt,X,Y)}function _t(Z,ht,lt,X,Y,tt=null){let et=x;L(Z,ht,X,Y,tt);for(let nt of g.values())nt.body.visible=nt.shadow.visible=!1;for(let nt of x.effects)nt(X,ht);if(M>.001&&x.flares)for(let nt of x.flares)P.copy(nt.position).applyMatrix4(o.matrixWorldInverse),Math.min(P.distanceTo(x.reveal),P.distanceTo(x.partner))>.62&&P.z>Math.min(x.partner.z,x.reveal.z)+.59&&(nt.material.opacity*=1-M*.97);tt?B(tt,X):J(ht,lt,X,Y,et!==x),r.render(x.scene,o,b,e.dof===!1?0:1,x.sun,Z,X,x.battlefield?.haze)}return{paint:_t,project:C,unproject:k,impactLabel:Z=>x?.duel?.label(Z),snapshot:Z=>{x&&(r.present(),Z.drawImage(i,0,0,Z.canvas.width,Z.canvas.height))},stats:()=>({combat:x?.duel?.stats(),field:x?.battlefield?.map,hero:x?.hero?.stats(),people:x?.residents.stats(),zoom:M,cache:[...u.keys()],map:x?.key,meshes:x?.scene.children.length,geometries:n.info.memory.geometries,reflection:x?.scene.children.some(Z=>Z.isReflector),shadow:p?.shadow.map?.width,focus:b,eye:o.position.toArray()})}}return Rd(Zx);})();
