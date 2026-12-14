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
var HD=(()=>{var Wc=Object.defineProperty;var Id=Object.getOwnPropertyDescriptor;var Pd=Object.getOwnPropertyNames;var Ld=Object.prototype.hasOwnProperty;var Dd=(i,t)=>{for(var e in t)Wc(i,e,{get:t[e],enumerable:!0})},Ud=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Pd(t))!Ld.call(i,s)&&s!==e&&Wc(i,s,{get:()=>t[s],enumerable:!(n=Id(t,s))||n.enumerable});return i};var Nd=i=>Ud(Wc({},"__esModule",{value:!0}),i);var i_={};Dd(i_,{X:()=>we,Z:()=>Ee,choreography:()=>ld,clear:()=>nn,create:()=>n_,ground:()=>hn,maps:()=>xn,route:()=>Fh,sampleDuel:()=>hd,screen:()=>Ni,snap:()=>Nh,strideLength:()=>Pr,textures:()=>Gf,walkable:()=>Ds});var we=i=>(i-800)/90,Ee=i=>(i-530)/49,Ni=(i,t)=>({x:i*90+800,y:t*49+530}),ge=(i,t,e,n,s=0,r="stone",a=s)=>({l:i,n:t,r:e,b:n,h:s,mat:r,end:a}),ln=(i,t,e,n,s,r=0,a="brick")=>ge(i,t,e,n,s,a,r),Ph=()=>({tiles:[ge(-6,-6,6,3,0,"walnut"),ln(-1.65,3,1.65,5,0,-.9,"wood"),ge(-4,5,4,8,-.9,"wood")],blocks:[[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),xn={quay:{tiles:[ge(-13,-3,13,5,0,"stone"),ge(-2,5,2,10.6,0,"wood"),ge(2,7.4,7.6,10.6,0,"wood"),ge(-13,-5,-9,-3),ge(9,-5,13,-3),ln(-2.22,-8,2.22,-3,2.4),ln(-12.7,-8,-9.25,-5,2.4),ln(9.25,-8,12.7,-5,2.4),ge(-13,-14,13,-8,2.4,"cobble"),ln(-5.6,-17,-2.35,-14,3.9,2.4),ge(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[ge(-9.27,-4,9.27,4,0,"walnut"),ln(-1.3,4,1.3,6.75,0,-1.4,"wood"),ge(-9,6.75,8.75,11,-1.4,"walnut")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[ge(-10,-3.38,10,3.38,0,"slate"),ln(-10,3.38,-7.9,6.1,0,-1.5,"brass"),ln(7.9,3.38,10,6.1,0,-1.5,"brass"),ge(-10,6.1,10,9.4,-1.5,"wood"),ge(-1.55,3.38,1.55,6.1,0,"slate",-1.5)],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[ge(-12,-2,-5,8,0,"moss"),ge(5,-2,12,8,0,"moss"),ge(-5,4.55,5,7.22,0,"wood"),ln(-10.8,-6,-7.5,-2,2.1,0,"moss"),ln(6.72,-6,9.93,-2,2.1,0,"moss"),ge(-12,-11,-4,-6,2.1,"moss"),ge(4,-11.5,12,-6,2.1,"moss"),ge(-4,-9.59,4,-6.44,2.1,"wood"),ln(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),ge(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[ge(-9.7,0,9.7,8,0,"slate"),ln(-2.95,-4,2.95,0,1.8,0),ge(-8,-8,8,-4,1.8,"slate"),ln(-5.96,-11,-3,-8,3.4,1.8),ln(3,-11,5.96,-8,3.4,1.8),ge(-7.2,-15.6,7.2,-11,3.4,"slate")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-1.78,-8,1.78,-6.9],[-2,-15.6,2,-14.5]]},clock:Ph(),customs:Ph()},Lh=({l:i,n:t,r:e,b:n},s,r)=>s>=i-1e-7&&s<=e+1e-7&&r>=t-1e-7&&r<=n+1e-7,Co=(i,t)=>i.h+(i.end-i.h)*(t-i.n)/(i.b-i.n);function Pr(i,t,e,n,s){let r=1.38+.5*s,a=r;for(let o of xn[i].tiles){if(o.h===o.end||t<o.l||t>o.r)continue;let c=Math.max(0,1-Math.max(0,o.n-e,e-o.b)/.67),l=(o.b-o.n)/Math.ceil(Math.abs(o.h-o.end)/.158),h=Math.min(r,l*2*(1+s)/Math.max(.01,Math.abs(n)));a=Math.min(a,r+(h-r)*c*c*(3-2*c))}return a}function hn(i,t,e){let n=xn[i]?.tiles.find(s=>Lh(s,t,e));return n?Co(n,e):0}function Ds(i,t,e){let n=xn[i];if(n.blocks.some(([s,r,a,o])=>t>=s-.21&&t<=a+.21&&e>=r-.21&&e<=o+.21))return!1;for(let[s,r]of Fd)if(!n.tiles.some(a=>Lh(a,t+s,e+r)))return!1;return!0}var Fd=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],Dh={};for(let[i,t]of Object.entries(xn)){let e=new Set,n=new Set;for(let{l:s,n:r,r:a,b:o}of t.tiles)for(let c of[-.25,0,.25])e.add(s+c),e.add(a+c),n.add(r+c),n.add(o+c);for(let[s,r,a,o]of t.blocks)e.add(s-.21),e.add(a+.21),n.add(r-.21),n.add(o+.21);Dh[i]=[[...e],[...n]]}function nn(i,t,e,n,s){if(!Ds(i,n,s))return!1;let r=n-t,a=s-e,[o,c]=Dh[i],l=[0,1];if(r)for(let h of o){let u=(h-t)/r;u>0&&u<1&&l.push(u)}if(a)for(let h of c){let u=(h-e)/a;u>0&&u<1&&l.push(u)}l.sort((h,u)=>h-u);for(let h=1;h<l.length;h++){let u=(l[h-1]+l[h])*.5;if(!Ds(i,t+r*u,e+a*u))return!1}return!0}var Xc=new Map,Bd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function Uh(i){if(Xc.has(i))return Xc.get(i);let t=[],e=new Map,n=(r,a)=>a*512+r,s=xn[i].tiles;for(let r=Math.floor(Math.min(...s.map(a=>a.l))*4);r<=Math.max(...s.map(a=>a.r))*4;r++)for(let a=Math.floor(Math.min(...s.map(o=>o.n))*4);a<=Math.max(...s.map(o=>o.b))*4;a++)Ds(i,r/4,a/4)&&(e.set(n(r,a),t.length),t.push({x:r/4,z:a/4,edges:[]}));for(let r of t)for(let[a,o]of Bd){let c=e.get(n(4*r.x+a,4*r.z+o));c!==void 0&&nn(i,r.x,r.z,t[c].x,t[c].z)&&r.edges.push([c,a*o?Math.SQRT2:1])}return Xc.set(i,t),t}function qc(i,t,e){let n=1/0,s=0;for(let r=0;r<i.length;r++){let a=(i[r].x-t)**2+(i[r].z-e)**2;a<n&&(n=a,s=r)}return s}function Nh(i,t,e){if(Ds(i,t,e))return Ni(t,e);let n=Uh(i),s=n[qc(n,t,e)];return Ni(s.x,s.z)}function Fh(i,t,e){let n=we(t.x),s=Ee(t.y),r=we(e.x),a=Ee(e.y);if(nn(i,n,s,r,a))return[Ni(r,a)];let o=Uh(i),c=qc(o,n,s),l=qc(o,r,a),h=new Int32Array(o.length).fill(-1),u=new Float64Array(o.length).fill(1/0),p=new Uint8Array(o.length),f=new Map([[c,0]]);for(u[c]=0;f.size;){let d,b=1/0;for(let[v,y]of f)y<b&&(d=v,b=y);if(d===l)break;f.delete(d),p[d]=1;for(let[v,y]of o[d].edges){let M=u[d]+y;p[v]||M>=u[v]||(u[v]=M,h[v]=d,f.set(v,M+Math.hypot(o[v].x-o[l].x,o[v].z-o[l].z)*4))}}if(!Number.isFinite(u[l]))return[];let m=[{x:r,z:a}];for(let d=l;d!==-1;d=h[d])m.push(o[d]);let g=[],x={x:n,z:s};for(;m.length;){let d=m.findIndex(b=>nn(i,x.x,x.z,b.x,b.z));if(d<0)return[];x=m[d],g.push(Ni(x.x,x.z)),m.length=d}return g}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var vu=0,Ll=1,yu=2;var Dl=1,Da=2,ai=3,yn=0,Ge=1,Ce=2,Ti=0,ss=1,Nn=2,Ul=3,Nl=4,Mu=5,Hi=100,bu=101,Su=102,wu=103,Tu=104,Eu=200,Au=201,Cu=202,Ru=203,na=204,ia=205,Iu=206,Pu=207,Lu=208,Du=209,Uu=210,Nu=211,Fu=212,Bu=213,Ou=214,Ua=0,Na=1,Fa=2,rs=3,Ba=4,Oa=5,fr=6,ka=7,lo=0,ku=1,zu=2,Ei=0,Vu=1,Hu=2,Gu=3,Wu=4,Xu=5,qu=6,Yu=7,bl="attached",Zu="detached",Fl=300,vs=301,ys=302,za=303,Va=304,ho=306,js=1e3,ii=1001,sa=1002,$e=1003,Ju=1004;var uo=1005;var rn=1006,Ha=1007;var Yi=1008;var bn=1009,Bl=1010,Ol=1011,dr=1012,Ga=1013,Zi=1014,Fn=1015,ci=1016,Wa=1017,Xa=1018,pr=1020,kl=35902,zl=35899,Vl=1021,Hl=1022,Sn=1023,Qs=1026,mr=1027,qa=1028,Ya=1029,Gl=1030,Za=1031;var Ja=1033,fo=33776,po=33777,mo=33778,go=33779,$a=35840,Ka=35841,ja=35842,Qa=35843,tc=36196,ec=37492,nc=37496,ic=37808,sc=37809,rc=37810,oc=37811,ac=37812,cc=37813,lc=37814,hc=37815,uc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,vc=36495,yc=36283,Mc=36284,bc=36285,Sc=36286;var qr=2300,ra=2301,ea=2302,Sl=2400,wl=2401,Tl=2402;var $u=3200,wc=3201;var Tc=0,Ku=1,Ai="",ze="srgb",os="srgb-linear",Yr="linear",ae="srgb";var is=7680;var El=519,ju=512,Qu=513,tf=514,Wl=515,ef=516,nf=517,sf=518,rf=519,oa=35044,xo=35048;var Xl="300 es",qn=2e3,Zr=2001;var bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bh=1234567,Hr=Math.PI/180,tr=180/Math.PI;function si(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ze[i&255]+Ze[i>>8&255]+Ze[i>>16&255]+Ze[i>>24&255]+"-"+Ze[t&255]+Ze[t>>8&255]+"-"+Ze[t>>16&15|64]+Ze[t>>24&255]+"-"+Ze[e&63|128]+Ze[e>>8&255]+"-"+Ze[e>>16&255]+Ze[e>>24&255]+Ze[n&255]+Ze[n>>8&255]+Ze[n>>16&255]+Ze[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function ql(i,t){return(i%t+t)%t}function Od(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function kd(i,t,e){return i!==t?(e-i)/(t-i):0}function Gr(i,t,e){return(1-e)*i+e*t}function zd(i,t,e,n){return Gr(i,t,1-Math.exp(-e*n))}function Vd(i,t=1){return t-Math.abs(ql(i,t*2)-t)}function Hd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Gd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Wd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xd(i,t){return i+Math.random()*(t-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(Bh=i);let t=Bh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zd(i){return i*Hr}function Jd(i){return i*tr}function $d(i){return(i&i-1)===0&&i!==0}function Kd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),p=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*p,o*l);break;case"YZY":i.set(c*p,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*p,o*h,o*l);break;case"XZX":i.set(o*h,c*m,c*f,o*l);break;case"YXY":i.set(c*f,o*h,c*m,o*l);break;case"ZYZ":i.set(c*m,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var De={DEG2RAD:Hr,RAD2DEG:tr,generateUUID:si,clamp:Qt,euclideanModulo:ql,mapLinear:Od,inverseLerp:kd,lerp:Gr,damp:zd,pingpong:Vd,smoothstep:Hd,smootherstep:Gd,randInt:Wd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:$d,ceilPowerOfTwo:Kd,floorPowerOfTwo:jd,setQuaternionFromProperEuler:Qd,normalize:oe,denormalize:Xn},Dt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],p=r[a+0],f=r[a+1],m=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=p,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(u!==g||c!==p||l!==f||h!==m){let x=1-o,d=c*p+l*f+h*m+u*g,b=d>=0?1:-1,v=1-d*d;if(v>Number.EPSILON){let M=Math.sqrt(v),T=Math.atan2(M,d*b);x=Math.sin(x*T)/M,o=Math.sin(o*T)/M}let y=o*b;if(c=c*x+p*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],p=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*p,t[e+1]=c*m+h*p+l*u-o*f,t[e+2]=l*m+h*f+o*p-c*u,t[e+3]=h*m-o*u-c*p-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),p=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=p*h*u+l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u+p*f*m;break;case"YZX":this._x=p*h*u+l*f*m,this._y=l*f*u+p*h*m,this._z=l*h*m-p*f*u,this._w=l*h*u-p*f*m;break;case"XZY":this._x=p*h*u-l*f*m,this._y=l*f*u-p*h*m,this._z=l*h*m+p*f*u,this._w=l*h*u+p*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],p=n+o+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,p=Math.sin(e*h)/l;return this._w=a*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yc.copy(this).projectOnVector(t),this.sub(Yc)}reflect(t){return this.sub(Yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yc=new O,Oh=new Yn,Jt=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],p=n[2],f=n[5],m=n[8],g=s[0],x=s[3],d=s[6],b=s[1],v=s[4],y=s[7],M=s[2],T=s[5],E=s[8];return r[0]=a*g+o*b+c*M,r[3]=a*x+o*v+c*T,r[6]=a*d+o*y+c*E,r[1]=l*g+h*b+u*M,r[4]=l*x+h*v+u*T,r[7]=l*d+h*y+u*E,r[2]=p*g+f*b+m*M,r[5]=p*x+f*v+m*T,r[8]=p*d+f*y+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,p=o*c-h*r,f=l*r-a*c,m=e*u+n*p+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=p*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=f*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zc.makeScale(t,e)),this}rotate(t){return this.premultiply(Zc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zc=new Jt;function Yl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function of(){let i=Jr("canvas");return i.style.display="block",i}var kh={};function er(i){i in kh||(kh[i]=!0,console.warn(i))}function af(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var zh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vh=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ae&&(s.r=Mi(s.r),s.g=Mi(s.g),s.b=Mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ae&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return er("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:zh,fromXYZ:Vh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var ie=tp();function Mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Us,aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Jr("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Mi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mi(e[n]/255)*255):e[n]=Mi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var np=0,$c=new O,Ve=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=rn,a=Yi,o=Sn,c=bn,l=i.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=si(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize($c).x}get height(){return this.source.getSize($c).y}get depth(){return this.source.getSize($c).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Fl;Ve.DEFAULT_ANISOTROPY=1;var jt=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],p=c[1],f=c[5],m=c[9],g=c[2],x=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(f+1)/2,M=(d+1)/2,T=(h+p)/4,E=(u+g)/4,C=(m+x)/4;return v>y&&v>M?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=E/n):y>M?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=C/s):M<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),n=E/r,s=C/r),this.set(n,s,r,e),this}let b=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(p-h)*(p-h));return Math.abs(b)<.001&&(b=1),this.x=(x-m)/b,this.y=(u-g)/b,this.z=(p-h)/b,this.w=Math.acos((l+f+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ca=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new jt(0,0,t,e),this.scissorTest=!1,this.viewport=new jt(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ca{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var la=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(t.matrixWorld),this.union(Ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),Io.subVectors(this.max,Lr),Ns.subVectors(t.a,Lr),Fs.subVectors(t.b,Lr),Bs.subVectors(t.c,Lr),Fi.subVectors(Fs,Ns),Bi.subVectors(Bs,Fs),Qi.subVectors(Ns,Bs);let e=[0,-Fi.z,Fi.y,0,-Bi.z,Bi.y,0,-Qi.z,Qi.y,Fi.z,0,-Fi.x,Bi.z,0,-Bi.x,Qi.z,0,-Qi.x,-Fi.y,Fi.x,0,-Bi.y,Bi.x,0,-Qi.y,Qi.x,0];return!Kc(e,Ns,Fs,Bs,Io)||(e=[1,0,0,0,1,0,0,0,1],!Kc(e,Ns,Fs,Bs,Io))?!1:(Po.crossVectors(Fi,Bi),e=[Po.x,Po.y,Po.z],Kc(e,Ns,Fs,Bs,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},pi=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,Ro=new Zn,Ns=new O,Fs=new O,Bs=new O,Fi=new O,Bi=new O,Qi=new O,Lr=new O,Io=new O,Po=new O,ts=new O;function Kc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ts.fromArray(i,r);let o=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ip=new Zn,Dr=new O,jc=new O,Jn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ip.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(jc)),this.expandByPoint(Dr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mi=new O,Qc=new O,Lo=new O,Oi=new O,tl=new O,Do=new O,el=new O,as=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mi.copy(this.origin).addScaledVector(this.direction,e),mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qc.copy(t).add(e).multiplyScalar(.5),Lo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Qc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lo),o=Oi.dot(this.direction),c=-Oi.dot(Lo),l=Oi.lengthSq(),h=Math.abs(1-a*a),u,p,f,m;if(h>0)if(u=a*c-o,p=a*o-c,m=r*h,u>=0)if(p>=-m)if(p<=m){let g=1/h;u*=g,p*=g,f=u*(u+a*p+2*o)+p*(a*u+p+2*c)+l}else p=r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p=-r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;else p<=-m?(u=Math.max(0,-(-a*r+o)),p=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l):p<=m?(u=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+l):(u=Math.max(0,-(a*r+o)),p=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+p*(p+2*c)+l);else p=a>0?-r:r,u=Math.max(0,-(a*p+o)),f=-u*u+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Qc).addScaledVector(Lo,p),f}intersectSphere(t,e){mi.subVectors(t.center,this.origin);let n=mi.dot(this.direction),s=mi.dot(mi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,s=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,s=(t.min.x-p.x)*l),h>=0?(r=(t.min.y-p.y)*h,a=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,a=(t.min.y-p.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-p.z)*u,c=(t.max.z-p.z)*u):(o=(t.max.z-p.z)*u,c=(t.min.z-p.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mi)!==null}intersectTriangle(t,e,n,s,r){tl.subVectors(e,t),Do.subVectors(n,t),el.crossVectors(tl,Do);let a=this.direction.dot(el),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,t);let c=o*this.direction.dot(Do.crossVectors(Oi,Do));if(c<0)return null;let l=o*this.direction.dot(tl.cross(Oi));if(l<0||c+l>a)return null;let h=-o*Oi.dot(el);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,p,f,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,p,f,m,g,x)}set(t,e,n,s,r,a,o,c,l,h,u,p,f,m,g,x){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=p,d[3]=f,d[7]=m,d[11]=g,d[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=a*h,f=a*u,m=o*h,g=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=p-g*l,e[9]=-o*c,e[2]=g-p*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let p=c*h,f=c*u,m=l*h,g=l*u;e[0]=p+g*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=g+p*o,e[10]=a*c}else if(t.order==="ZXY"){let p=c*h,f=c*u,m=l*h,g=l*u;e[0]=p-g*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=g-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let p=a*h,f=a*u,m=o*h,g=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=p*l+g,e[1]=c*u,e[5]=g*l+p,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let p=a*c,f=a*l,m=o*c,g=o*l;e[0]=c*h,e[4]=g-p*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=p-g*u}else if(t.order==="XZY"){let p=a*c,f=a*l,m=o*c,g=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=p*u+g,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=g*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(sp,t,rp)}lookAt(t,e,n){let s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),ki.crossVectors(n,_n),ki.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),ki.crossVectors(n,_n)),ki.normalize(),Uo.crossVectors(_n,ki),s[0]=ki.x,s[4]=Uo.x,s[8]=_n.x,s[1]=ki.y,s[5]=Uo.y,s[9]=_n.y,s[2]=ki.z,s[6]=Uo.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],p=n[9],f=n[13],m=n[2],g=n[6],x=n[10],d=n[14],b=n[3],v=n[7],y=n[11],M=n[15],T=s[0],E=s[4],C=s[8],_=s[12],S=s[1],U=s[5],F=s[9],R=s[13],A=s[2],N=s[6],I=s[10],z=s[14],B=s[3],k=s[7],q=s[11],J=s[15];return r[0]=a*T+o*S+c*A+l*B,r[4]=a*E+o*U+c*N+l*k,r[8]=a*C+o*F+c*I+l*q,r[12]=a*_+o*R+c*z+l*J,r[1]=h*T+u*S+p*A+f*B,r[5]=h*E+u*U+p*N+f*k,r[9]=h*C+u*F+p*I+f*q,r[13]=h*_+u*R+p*z+f*J,r[2]=m*T+g*S+x*A+d*B,r[6]=m*E+g*U+x*N+d*k,r[10]=m*C+g*F+x*I+d*q,r[14]=m*_+g*R+x*z+d*J,r[3]=b*T+v*S+y*A+M*B,r[7]=b*E+v*U+y*N+M*k,r[11]=b*C+v*F+y*I+M*q,r[15]=b*_+v*R+y*z+M*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],g=t[7],x=t[11],d=t[15];return m*(+r*c*u-s*l*u-r*o*p+n*l*p+s*o*f-n*c*f)+g*(+e*c*f-e*l*p+r*a*p-s*a*f+s*l*h-r*c*h)+x*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+d*(-s*o*h-e*c*u+e*o*p+s*a*u-n*a*p+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],g=t[13],x=t[14],d=t[15],b=u*x*l-g*p*l+g*c*f-o*x*f-u*c*d+o*p*d,v=m*p*l-h*x*l-m*c*f+a*x*f+h*c*d-a*p*d,y=h*g*l-m*u*l+m*o*f-a*g*f-h*o*d+a*u*d,M=m*u*c-h*g*c-m*o*p+a*g*p+h*o*x-a*u*x,T=e*b+n*v+s*y+r*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/T;return t[0]=b*E,t[1]=(g*p*r-u*x*r-g*s*f+n*x*f+u*s*d-n*p*d)*E,t[2]=(o*x*r-g*c*r+g*s*l-n*x*l-o*s*d+n*c*d)*E,t[3]=(u*c*r-o*p*r-u*s*l+n*p*l+o*s*f-n*c*f)*E,t[4]=v*E,t[5]=(h*x*r-m*p*r+m*s*f-e*x*f-h*s*d+e*p*d)*E,t[6]=(m*c*r-a*x*r-m*s*l+e*x*l+a*s*d-e*c*d)*E,t[7]=(a*p*r-h*c*r+h*s*l-e*p*l-a*s*f+e*c*f)*E,t[8]=y*E,t[9]=(m*u*r-h*g*r-m*n*f+e*g*f+h*n*d-e*u*d)*E,t[10]=(a*g*r-m*o*r+m*n*l-e*g*l-a*n*d+e*o*d)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*E,t[12]=M*E,t[13]=(h*g*s-m*u*s+m*n*p-e*g*p-h*n*x+e*u*x)*E,t[14]=(m*o*s-a*g*s-m*n*c+e*g*c+a*n*x-e*o*x)*E,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*p+e*o*p)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,p=r*l,f=r*h,m=r*u,g=a*h,x=a*u,d=o*u,b=c*l,v=c*h,y=c*u,M=n.x,T=n.y,E=n.z;return s[0]=(1-(g+d))*M,s[1]=(f+y)*M,s[2]=(m-v)*M,s[3]=0,s[4]=(f-y)*T,s[5]=(1-(p+d))*T,s[6]=(x+b)*T,s[7]=0,s[8]=(m+v)*E,s[9]=(x-b)*E,s[10]=(1-(p+g))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let l=1/r,h=1/a,u=1/o;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),m,g;if(c)m=r/(a-r),g=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Zr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),m,g;if(c)m=1/(a-r),g=a/(a-r);else if(o===qn)m=-2/(a-r),g=-(a+r)/(a-r);else if(o===Zr)m=-1/(a-r),g=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Os=new O,Gn=new Zt,sp=new O(0,0,0),rp=new O(1,1,1),ki=new O,Uo=new O,_n=new O,Hh=new Zt,Gh=new Yn,fn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},op=0,Wh=new O,ks=new Yn,gi=new Zt,No=new O,Ur=new O,ap=new O,cp=new Yn,Xh=new O(1,0,0),qh=new O(0,1,0),Yh=new O(0,0,1),Zh={type:"added"},lp={type:"removed"},zs={type:"childadded",child:null},nl={type:"childremoved",child:null},Me=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new fn,n=new Yn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Jt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?No.copy(t):No.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(Ur,No,this.up):gi.lookAt(No,Ur,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(gi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zh),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,cp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),p=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Me.DEFAULT_UP=new O(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new O,xi=new O,il=new O,_i=new O,Vs=new O,Hs=new O,Jh=new O,sl=new O,rl=new O,ol=new O,al=new jt,cl=new jt,ll=new jt,vi=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),xi.subVectors(n,e),il.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(xi),c=Wn.dot(il),l=xi.dot(xi),h=xi.dot(il),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(l*c-o*h)*p,m=(a*h-o*c)*p;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,_i)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_i.x),c.addScaledVector(a,_i.y),c.addScaledVector(o,_i.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return al.setScalar(0),cl.setScalar(0),ll.setScalar(0),al.fromBufferAttribute(t,e),cl.fromBufferAttribute(t,n),ll.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(al,r.x),a.addScaledVector(cl,r.y),a.addScaledVector(ll,r.z),a}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),xi.subVectors(t,e),Wn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Wn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Hs.subVectors(r,n),sl.subVectors(t,n);let c=Vs.dot(sl),l=Hs.dot(sl);if(c<=0&&l<=0)return e.copy(n);rl.subVectors(t,s);let h=Vs.dot(rl),u=Hs.dot(rl);if(h>=0&&u<=h)return e.copy(s);let p=c*u-h*l;if(p<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Vs,a);ol.subVectors(t,r);let f=Vs.dot(ol),m=Hs.dot(ol);if(m>=0&&f<=m)return e.copy(r);let g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Hs,o);let x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return Jh.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Jh,o);let d=1/(x+g+p);return a=g*d,o=p*d,e.copy(n).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Fo={h:0,s:0,l:0};function hl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=ql(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=hl(a,r,t+1/3),this.g=hl(a,r,t),this.b=hl(a,r,t-1/3)}return ie.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mi(t.r),this.g=Mi(t.g),this.b=Mi(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return ie.workingToColorSpace(Je.copy(this),t),Math.round(Qt(Je.r*255,0,255))*65536+Math.round(Qt(Je.g*255,0,255))*256+Math.round(Qt(Je.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Je.copy(this),e);let n=Je.r,s=Je.g,r=Je.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=ze){ie.workingToColorSpace(Je.copy(this),t);let e=Je.r,n=Je.g,s=Je.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Fo);let n=Gr(zi.h,Fo.h,e),s=Gr(zi.s,Fo.s,e),r=Gr(zi.l,Fo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Je=new Bt;Bt.NAMES=cf;var hp=0,$n=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=si(),this.name="",this.type="Material",this.blending=ss,this.side=yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=El,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==yn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==na&&(n.blendSrc=this.blendSrc),this.blendDst!==ia&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==El&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},He=class extends $n{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new O,Bo=new Dt,up=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oa,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oa&&(t.usage=this.usage),t}};var cs=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},fp=0,Rn=new Zt,ul=new Me,Gs=new O,vn=new Zn,Nr=new Zn,Be=new O,ce=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yl(t)?Kr:cs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,n){return Rn.makeTranslation(t,e,n),this.applyMatrix4(Rn),this}scale(t,e,n){return Rn.makeScale(t,e,n),this.applyMatrix4(Rn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(vn.min,Nr.min),vn.expandByPoint(Be),Be.addVectors(vn.max,Nr.max),vn.expandByPoint(Be)):(vn.expandByPoint(Nr.min),vn.expandByPoint(Nr.max))}vn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Be.fromBufferAttribute(o,l),c&&(Gs.fromBufferAttribute(t,l),Be.add(Gs)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new O,c[C]=new O;let l=new O,h=new O,u=new O,p=new Dt,f=new Dt,m=new Dt,g=new O,x=new O;function d(C,_,S){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,S),p.fromBufferAttribute(r,C),f.fromBufferAttribute(r,_),m.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(p),m.sub(p);let U=1/(f.x*m.y-m.x*f.y);isFinite(U)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(U),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(U),o[C].add(g),o[_].add(g),o[S].add(g),c[C].add(x),c[_].add(x),c[S].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let C=0,_=b.length;C<_;++C){let S=b[C],U=S.start,F=S.count;for(let R=U,A=U+F;R<A;R+=3)d(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new O,y=new O,M=new O,T=new O;function E(C){M.fromBufferAttribute(s,C),T.copy(M);let _=o[C];v.copy(_),v.sub(M.multiplyScalar(M.dot(_))).normalize(),y.crossVectors(T,_);let U=y.dot(c[C])<0?-1:1;a.setXYZW(C,v.x,v.y,v.z,U)}for(let C=0,_=b.length;C<_;++C){let S=b[C],U=S.start,F=S.count;for(let R=U,A=U+F;R<A;R+=3)E(t.getX(R+0)),E(t.getX(R+1)),E(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),g=t.getX(p+1),x=t.getX(p+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,p=new l.constructor(c.length*h),f=0,m=0;for(let g=0,x=c.length;g<x;g++){o.isInterleavedBufferAttribute?f=c[g]*o.data.stride+o.offset:f=c[g]*h;for(let d=0;d<h;d++)p[m++]=l[f++]}return new _e(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let p=l[h],f=t(p,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,p=l.length;u<p;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$h=new Zt,es=new as,Oo=new Jn,Kh=new O,ko=new O,zo=new O,Vo=new O,fl=new O,Ho=new O,jh=new O,Go=new O,be=class extends Me{constructor(t=new ce,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(fl.fromBufferAttribute(u,t),a?Ho.addScaledVector(fl,h):Ho.addScaledVector(fl.sub(e),h))}e.add(Ho)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),es.copy(t.ray).recast(t.near),!(Oo.containsPoint(es.origin)===!1&&(es.intersectSphere(Oo,Kh)===null||es.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&($h.copy(r).invert(),es.copy(t.ray).applyMatrix4($h),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,g=p.length;m<g;m++){let x=p[m],d=a[x.materialIndex],b=Math.max(x.start,f.start),v=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let y=b,M=v;y<M;y+=3){let T=o.getX(y),E=o.getX(y+1),C=o.getX(y+2);s=Wo(this,d,t,n,l,h,u,T,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=m,d=g;x<d;x+=3){let b=o.getX(x),v=o.getX(x+1),y=o.getX(x+2);s=Wo(this,a,t,n,l,h,u,b,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,g=p.length;m<g;m++){let x=p[m],d=a[x.materialIndex],b=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=b,M=v;y<M;y+=3){let T=y,E=y+1,C=y+2;s=Wo(this,d,t,n,l,h,u,T,E,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,d=g;x<d;x+=3){let b=x,v=x+1,y=x+2;s=Wo(this,a,t,n,l,h,u,b,v,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function dp(i,t,e,n,s,r,a,o){let c;if(t.side===Ge?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===yn,o),c===null)return null;Go.copy(o),Go.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Go);return l<e.near||l>e.far?null:{distance:l,point:Go.clone(),object:i}}function Wo(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ko),i.getVertexPosition(c,zo),i.getVertexPosition(l,Vo);let h=dp(i,t,e,n,ko,zo,Vo,jh);if(h){let u=new O;vi.getBarycoord(jh,ko,zo,Vo,u),s&&(h.uv=vi.getInterpolatedAttribute(s,o,c,l,u,new Dt)),r&&(h.uv1=vi.getInterpolatedAttribute(r,o,c,l,u,new Dt)),a&&(h.normal=vi.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:c,c:l,normal:new O,materialIndex:0};vi.getNormal(ko,zo,Vo,p.normal),h.face=p,h.barycoord=u}return h}var Pe=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function m(g,x,d,b,v,y,M,T,E,C,_){let S=y/E,U=M/C,F=y/2,R=M/2,A=T/2,N=E+1,I=C+1,z=0,B=0,k=new O;for(let q=0;q<I;q++){let J=q*U-R;for(let ut=0;ut<N;ut++){let wt=ut*S-F;k[g]=wt*b,k[x]=J*v,k[d]=A,l.push(k.x,k.y,k.z),k[g]=0,k[x]=0,k[d]=T>0?1:-1,h.push(k.x,k.y,k.z),u.push(ut/E),u.push(1-q/C),z+=1}}for(let q=0;q<C;q++)for(let J=0;J<E;J++){let ut=p+J+N*q,wt=p+J+N*(q+1),It=p+(J+1)+N*(q+1),Pt=p+(J+1)+N*q;c.push(ut,wt,Pt),c.push(wt,It,Pt),B+=6}o.addGroup(f,B,_),f+=B,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var Ec={clone:Ms,merge:je},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends $n{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},jr=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new O,Qh=new Dt,tu=new Dt,Ie=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,ha=class extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new Ie(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new Ie(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let c=new Ie(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let l=new Ie(Ws,Xs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Qr=class extends Ve{constructor(t=[],e=vs,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ua=class extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pe(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Ti});r.uniforms.tEquirect.value=e;let a=new be(s,r),o=e.minFilter;return e.minFilter===Yi&&(e.minFilter=rn),new ha(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},yi=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),d=this._getHandJoint(l,g);x!==null&&(d.matrix.fromArray(x.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=x.radius),d.visible=x!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&p>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var ls=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},hs=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},to=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=oa,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},sn=new O,rr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=oe(e,this.array),n=oe(n,this.array),s=oe(s,this.array),r=oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Gi=class extends $n{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Fr=new O,Ys=new O,Zs=new O,Js=new Dt,Br=new Dt,lf=new Zt,Xo=new O,Or=new O,qo=new O,eu=new Dt,dl=new Dt,nu=new Dt,us=class extends Me{constructor(t=new Gi){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new to(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new rr(n,3,0,!1)),qs.setAttribute("uv",new rr(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Dt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),lf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yo(Xo.set(-.5,-.5,0),Zs,a,Ys,s,r),Yo(Or.set(.5,-.5,0),Zs,a,Ys,s,r),Yo(qo.set(.5,.5,0),Zs,a,Ys,s,r),eu.set(0,0),dl.set(1,0),nu.set(1,1);let o=t.ray.intersectTriangle(Xo,Or,qo,!1,Fr);if(o===null&&(Yo(Or.set(-.5,.5,0),Zs,a,Ys,s,r),dl.set(0,1),o=t.ray.intersectTriangle(Xo,qo,Or,!1,Fr),o===null))return;let c=t.ray.origin.distanceTo(Fr);c<t.near||c>t.far||e.push({distance:c,point:Fr.clone(),uv:vi.getInterpolation(Fr,Xo,Or,qo,eu,dl,nu,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Yo(i,t,e,n,s,r){Js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*Js.x-s*Js.y,Br.y=s*Js.x+r*Js.y):Br.copy(Js),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(lf)}var iu=new O,su=new jt,ru=new jt,_p=new O,ou=new Zt,Zo=new O,pl=new Jn,au=new Zt,ml=new as,ri=class extends be{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bl,this.bindMatrix=new Zt,this.bindMatrixInverse=new Zt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(s),t.ray.intersectsSphere(pl)!==!1&&(au.copy(s).invert(),ml.copy(t.ray).applyMatrix4(au),!(this.boundingBox!==null&&ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ml)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new jt,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===bl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zu?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;su.fromBufferAttribute(s.attributes.skinIndex,t),ru.fromBufferAttribute(s.attributes.skinWeight,t),iu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=ru.getComponent(r);if(a!==0){let o=su.getComponent(r);ou.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(_p.copy(iu).applyMatrix4(ou),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Ke=class extends Me{constructor(){super(),this.isBone=!0,this.type="Bone"}},fs=class extends Ve{constructor(t=null,e=1,n=1,s,r,a,o,c,l=$e,h=$e,u,p){super(null,a,o,c,l,h,s,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cu=new Zt,vp=new Zt,Si=class i{constructor(t=[],e=[]){this.uuid=si(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Zt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Zt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:vp;cu.multiplyMatrices(o,e[r]),cu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new fs(e,t,t,Sn,Fn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ke),this.bones.push(a),this.boneInverses.push(new Zt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},or=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new Zt,lu=new Zt,Jo=[],hu=new Zn,yp=new Zt,kr=new be,zr=new Jn,ds=class extends be{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),hu.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(hu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),zr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),lu.multiplyMatrices(n,$s),kr.matrixWorld=lu,kr.raycast(t,Jo);for(let a=0,o=Jo.length;a<o;a++){let c=Jo[a];c.instanceId=r,c.object=this,e.push(c)}Jo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fs(new Float32Array(s*this.count),s,this.count,qa,Fn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gl=new O,Mp=new O,bp=new Jt,In=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gl.subVectors(n,e).cross(Mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||bp.getNormalMatrix(t),s=this.coplanarPoint(gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Jn,Sp=new Dt(.5,.5),$o=new O,ar=class{constructor(t=new In,e=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],p=r[6],f=r[7],m=r[8],g=r[9],x=r[10],d=r[11],b=r[12],v=r[13],y=r[14],M=r[15];if(s[0].setComponents(l-a,f-h,d-m,M-b).normalize(),s[1].setComponents(l+a,f+h,d+m,M+b).normalize(),s[2].setComponents(l+o,f+u,d+g,M+v).normalize(),s[3].setComponents(l-o,f-u,d-g,M-v).normalize(),n)s[4].setComponents(c,p,x,y).normalize(),s[5].setComponents(l-c,f-p,d-x,M-y).normalize();else if(s[4].setComponents(l-c,f-p,d-x,M-y).normalize(),e===qn)s[5].setComponents(l+c,f+p,d+x,M+y).normalize();else if(e===Zr)s[5].setComponents(c,p,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){ns.center.set(0,0,0);let e=Sp.distanceTo(t.center);return ns.radius=.7071067811865476+e,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if($o.x=s.normal.x>0?t.max.x:t.min.x,$o.y=s.normal.y>0?t.max.y:t.min.y,$o.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($o)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Wi=class extends $n{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},uu=new Zt,Al=new as,Ko=new Jn,jo=new O,ps=class extends Me{constructor(t=new ce,e=new Wi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(s),Ko.radius+=r,t.ray.intersectsSphere(Ko)===!1)return;uu.copy(s).invert(),Al.copy(t.ray).applyMatrix4(uu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=p,g=f;m<g;m++){let x=l.getX(m);jo.fromBufferAttribute(u,x),fu(jo,x,c,s,t,e,this)}}else{let p=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=p,g=f;m<g;m++)jo.fromBufferAttribute(u,m),fu(jo,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function fu(i,t,e,n,s,r,a){let o=Al.distanceSqToPoint(i);if(o<e){let c=new O;Al.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var eo=class extends Ve{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ms=class extends Ve{constructor(t,e,n=Zi,s,r,a,o=$e,c=$e,l,h=Qs,u=1){if(h!==Qs&&h!==mr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},no=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Pn=class i extends ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new O,h=new Dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[p]/t+1)/2,h.y=(a[p+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class i extends ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,g=[],x=n/2,d=0;b(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(f,2));function b(){let y=new O,M=new O,T=0,E=(e-t)/n;for(let C=0;C<=r;C++){let _=[],S=C/r,U=S*(e-t)+t;for(let F=0;F<=s;F++){let R=F/s,A=R*c+o,N=Math.sin(A),I=Math.cos(A);M.x=U*N,M.y=-S*n+x,M.z=U*I,u.push(M.x,M.y,M.z),y.set(N,E,I).normalize(),p.push(y.x,y.y,y.z),f.push(R,1-S),_.push(m++)}g.push(_)}for(let C=0;C<s;C++)for(let _=0;_<r;_++){let S=g[_][C],U=g[_+1][C],F=g[_+1][C+1],R=g[_][C+1];(t>0||_!==0)&&(h.push(S,U,R),T+=3),(e>0||_!==r-1)&&(h.push(U,F,R),T+=3)}l.addGroup(d,T,0),d+=T}function v(y){let M=m,T=new Dt,E=new O,C=0,_=y===!0?t:e,S=y===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,x*S,0),p.push(0,S,0),f.push(.5,.5),m++;let U=m;for(let F=0;F<=s;F++){let A=F/s*c+o,N=Math.cos(A),I=Math.sin(A);E.x=_*I,E.y=x*S,E.z=_*N,u.push(E.x,E.y,E.z),p.push(0,S,0),T.x=N*.5+.5,T.y=I*.5*S+.5,f.push(T.x,T.y),m++}for(let F=0;F<s;F++){let R=M+F,A=U+F;y===!0?h.push(A,A+1,R):h.push(A+1,A,R),C+=3}l.addGroup(d,C,y===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fa=class i extends ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){let v=new O,y=new O,M=new O;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],y),f(e[T+2],M),c(v,y,M,b)}function c(b,v,y,M){let T=M+1,E=[];for(let C=0;C<=T;C++){E[C]=[];let _=b.clone().lerp(y,C/T),S=v.clone().lerp(y,C/T),U=T-C;for(let F=0;F<=U;F++)F===0&&C===T?E[C][F]=_:E[C][F]=_.clone().lerp(S,F/U)}for(let C=0;C<T;C++)for(let _=0;_<2*(T-C)-1;_++){let S=Math.floor(_/2);_%2===0?(p(E[C][S+1]),p(E[C+1][S]),p(E[C][S])):(p(E[C][S+1]),p(E[C+1][S+1]),p(E[C+1][S]))}}function l(b){let v=new O;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(b),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){let b=new O;for(let v=0;v<r.length;v+=3){b.x=r[v+0],b.y=r[v+1],b.z=r[v+2];let y=x(b)/2/Math.PI+.5,M=d(b)/Math.PI+.5;a.push(y,1-M)}m(),u()}function u(){for(let b=0;b<a.length;b+=6){let v=a[b+0],y=a[b+2],M=a[b+4],T=Math.max(v,y,M),E=Math.min(v,y,M);T>.9&&E<.1&&(v<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),M<.2&&(a[b+4]+=1))}}function p(b){r.push(b.x,b.y,b.z)}function f(b,v){let y=b*3;v.x=t[y+0],v.y=t[y+1],v.z=t[y+2]}function m(){let b=new O,v=new O,y=new O,M=new O,T=new Dt,E=new Dt,C=new Dt;for(let _=0,S=0;_<r.length;_+=9,S+=6){b.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),T.set(a[S+0],a[S+1]),E.set(a[S+2],a[S+3]),C.set(a[S+4],a[S+5]),M.copy(b).add(v).add(y).divideScalar(3);let U=x(M);g(T,S+0,b,U),g(E,S+2,v,U),g(C,S+4,y,U)}}function g(b,v,y,M){M<0&&b.x===1&&(a[v]=b.x-1),y.x===0&&y.z===0&&(a[v]=M/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],p=n[s+1]-h,f=(a-h)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Dt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new Zt;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Qt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},io=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=c-this.aX,f=l-this.aY;c=p*h-f*u+this.aX,l=p*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},da=class extends io{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let p=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;p*=h,f*=h,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Qo=new O,xl=new Jl,_l=new Jl,vl=new Jl,pa=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),l=Qo);let u=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(p),f),x=Math.pow(p.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),xl.initNonuniformCatmullRom(l.x,u.x,p.x,h.x,m,g,x),_l.initNonuniformCatmullRom(l.y,u.y,p.y,h.y,m,g,x),vl.initNonuniformCatmullRom(l.z,u.z,p.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(l.x,u.x,p.x,h.x,this.tension),_l.initCatmullRom(l.y,u.y,p.y,h.y,this.tension),vl.initCatmullRom(l.z,u.z,p.z,h.z,this.tension));return n.set(xl.calc(c),_l.calc(c),vl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function du(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function wp(i,t){let e=1-i;return e*e*t}function Tp(i,t){return 2*(1-i)*i*t}function Ep(i,t){return i*i*t}function Wr(i,t,e,n){return wp(i,t)+Tp(i,e)+Ep(i,n)}function Ap(i,t){let e=1-i;return e*e*e*t}function Cp(i,t){let e=1-i;return 3*e*e*i*t}function Rp(i,t){return 3*(1-i)*i*i*t}function Ip(i,t){return i*i*i*t}function Xr(i,t,e,n,s){return Ap(i,t)+Cp(i,e)+Rp(i,n)+Ip(i,s)}var ma=class extends Ln{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Ln{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xr(t,s.x,r.x,a.x,o.x),Xr(t,s.y,r.y,a.y,o.y),Xr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Ln{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Ln{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Ln{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gs=class extends Ln{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Wr(t,s.x,r.x,a.x),Wr(t,s.y,r.y,a.y),Wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(du(o,c.x,l.x,h.x,u.x),du(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},Pp=Object.freeze({__proto__:null,ArcCurve:da,CatmullRomCurve3:pa,CubicBezierCurve:ma,CubicBezierCurve3:ga,EllipseCurve:io,LineCurve:xa,LineCurve3:_a,QuadraticBezierCurve:va,QuadraticBezierCurve3:gs,SplineCurve:ya});var Dn=class i extends fa{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},dn=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,p=e/c,f=[],m=[],g=[],x=[];for(let d=0;d<h;d++){let b=d*p-a;for(let v=0;v<l;v++){let y=v*u-r;m.push(y,-b,0),g.push(0,0,1),x.push(v/o),x.push(1-d/c)}}for(let d=0;d<c;d++)for(let b=0;b<o;b++){let v=b+l*d,y=b+l*(d+1),M=b+1+l*(d+1),T=b+1+l*d;f.push(v,y,T),f.push(y,M,T)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var cr=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new O,p=new O,f=[],m=[],g=[],x=[];for(let d=0;d<=n;d++){let b=[],v=d/n,y=0;d===0&&a===0?y=.5/e:d===n&&c===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let T=M/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),p.copy(u).normalize(),g.push(p.x,p.y,p.z),x.push(T+y,1-v),b.push(l++)}h.push(b)}for(let d=0;d<n;d++)for(let b=0;b<e;b++){let v=h[d][b+1],y=h[d][b],M=h[d+1][b],T=h[d+1][b+1];(d!==0||a>0)&&f.push(v,y,T),(d!==n-1||c<Math.PI)&&f.push(y,M,T)}this.setIndex(f),this.setAttribute("position",new ee(m,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oi=class i extends ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new O,u=new O,p=new O;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let g=m/s*r,x=f/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),p.subVectors(u,h).normalize(),c.push(p.x,p.y,p.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let g=(s+1)*f+m-1,x=(s+1)*(f-1)+m-1,d=(s+1)*(f-1)+m,b=(s+1)*f+m;a.push(g,x,b),a.push(x,d,b)}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var so=class i extends ce{constructor(t=new gs(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,c=new O,l=new Dt,h=new O,u=[],p=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(p,3)),this.setAttribute("uv",new ee(f,2));function g(){for(let v=0;v<e;v++)x(v);x(r===!1?e:0),b(),d()}function x(v){h=t.getPointAt(v/e,h);let y=a.normals[v],M=a.binormals[v];for(let T=0;T<=s;T++){let E=T/s*Math.PI*2,C=Math.sin(E),_=-Math.cos(E);c.x=_*y.x+C*M.x,c.y=_*y.y+C*M.y,c.z=_*y.z+C*M.z,c.normalize(),p.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function d(){for(let v=1;v<=e;v++)for(let y=1;y<=s;y++){let M=(s+1)*(v-1)+(y-1),T=(s+1)*v+(y-1),E=(s+1)*v+y,C=(s+1)*(v-1)+y;m.push(M,T,C),m.push(T,E,C)}}function b(){for(let v=0;v<=e;v++)for(let y=0;y<=s;y++)l.x=v/e,l.y=y/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Pp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Un=class extends $n{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Oe=class extends $n{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},lr=class extends $n{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ma=class extends $n{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ta(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ba=class extends xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sl,endingEnd:Sl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case wl:r=t,o=2*e-n;break;case Tl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wl:a=t,c=2*n-e;break;case Tl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,d=-p*x+2*p*g-p*m,b=(1+p)*x+(-1.5-2*p)*g+(-.5+p)*m+1,v=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let M=0;M!==o;++M)r[M]=d*a[h+M]+b*a[l+M]+v*a[c+M]+y*a[u+M];return r}},Sa=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let p=0;p!==o;++p)r[p]=a[l+p]*u+a[c+p]*h;return r}},wa=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Mn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case ra:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ra;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Lp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[p+m]||g!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Mn.prototype.ValueTypeName="";Mn.prototype.TimeBufferType=Float32Array;Mn.prototype.ValueBufferType=Float32Array;Mn.prototype.DefaultInterpolation=ra;var Xi=class extends Mn{constructor(t,e,n){super(t,e,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=qr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ta=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ta.prototype.ValueTypeName="color";var Ea=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ea.prototype.ValueTypeName="number";var Aa=class extends xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Yn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ro=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Aa(this.times,this.values,this.getValueSize(),t)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Mn{constructor(t,e,n){super(t,e,n)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=qr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Mn{constructor(t,e,n,s){super(t,e,n,s)}};Ca.prototype.ValueTypeName="vector";var Ra=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=l.length;u<p;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hf=new Ra,Ia=class{constructor(t){this.manager=t!==void 0?t:hf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Ia.DEFAULT_MATERIAL_NAME="__DEFAULT";var hr=class extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oo=class extends hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},yl=new Zt,pu=new O,mu=new O,Pa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(pu),mu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mu),e.updateMatrixWorld(),yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var gu=new Zt,Vr=new O,Ml=new O,Cl=class extends Pa{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Dt(4,2),this._viewportCount=6,this._viewports=[new jt(2,1,1,1),new jt(0,1,1,1),new jt(3,1,1,1),new jt(1,1,1,1),new jt(3,0,1,1),new jt(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vr),Ml.copy(n.position),Ml.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ml),n.updateMatrixWorld(),s.makeTranslation(-Vr.x,-Vr.y,-Vr.z),gu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gu,n.coordinateSystem,n.reversedDepth)}},ao=class extends hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},_s=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rl=class extends Pa{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ur=class extends hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var La=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var $l="\\[\\]\\.:\\/",Dp=new RegExp("["+$l+"]","g"),Kl="[^"+$l+"]",Up="[^"+$l.replace("\\.","")+"]",Np=/((?:WC+[\/:])*)/.source.replace("WC",Kl),Fp=/(WCOD+)?/.source.replace("WCOD",Up),Bp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kl),Op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kl),kp=new RegExp("^"+Np+Fp+Bp+Op+"$"),zp=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dp,"")}static parseTrackName(t){let e=kp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Il;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var o_=new Float32Array(1);var xu=new Zt,co=class{constructor(t,e,n=0,s=1/0){this.ray=new as(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return xu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(xu),this}intersectObject(t,e=!0,n=[]){return Pl(t,this,n,e),n.sort(_u),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Pl(t[s],this,n,e);return n.sort(_u),n}};function _u(i,t){return i.distance-t.distance}function Pl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pl(r[a],t,e,!0)}}function jl(i,t,e,n){let s=Vp(n);switch(e){case Vl:return i*t;case qa:return i*t/s.components*s.byteLength;case Ya:return i*t/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case Za:return i*t*2/s.components*s.byteLength;case Hl:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case Ja:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ka:case Qa:return Math.max(i,16)*Math.max(t,8)/4;case $a:case ja:return Math.max(i,8)*Math.max(t,8)/2;case tc:case ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bc:case Sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vp(i){switch(i){case bn:case Bl:return{byteLength:1,components:1};case dr:case Ol:case ci:return{byteLength:2,components:1};case Wa:case Xa:return{byteLength:2,components:4};case Zi:case Ga:case Fn:return{byteLength:4,components:1};case kl:case zl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Uf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<u.length;f++){let m=u[p],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++p,u[p]=g)}u.length=p+1;for(let f=0,m=u.length;f<m;f++){let g=u[f];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,tm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,em=`#ifdef USE_BATCHING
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
#endif`,nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,om=`#ifdef USE_IRIDESCENCE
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
#endif`,am=`#ifdef USE_BUMPMAP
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
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gm=`#define PI 3.141592653589793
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
} // validated`,xm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_m=`vec3 transformedNormal = objectNormal;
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
#endif`,vm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sm="gl_FragColor = linearToOutputTexel( gl_FragColor );",wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Cm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Um=`#ifdef USE_GRADIENTMAP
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
}`,Nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Om=`uniform bool receiveShadow;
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
#endif`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wm=`PhysicalMaterial material;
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
#endif`,Xm=`struct PhysicalMaterial {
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
}`,qm=`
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
#endif`,Ym=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Km=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`#ifdef USE_MORPHTARGETS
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
#endif`,l0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,U0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,N0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,$0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,tg=`#define DISTANCE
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
}`,eg=`#define DISTANCE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`uniform float scale;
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
}`,rg=`uniform vec3 diffuse;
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
}`,og=`#include <common>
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
}`,ag=`uniform vec3 diffuse;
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
}`,cg=`#define LAMBERT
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
}`,lg=`#define LAMBERT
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
}`,hg=`#define MATCAP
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
}`,ug=`#define MATCAP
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
}`,fg=`#define NORMAL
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
}`,dg=`#define NORMAL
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
}`,pg=`#define PHONG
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
}`,mg=`#define PHONG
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
}`,gg=`#define STANDARD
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
}`,xg=`#define STANDARD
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
}`,_g=`#define TOON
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
}`,vg=`#define TOON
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
}`,yg=`uniform float size;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,bg=`#include <common>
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
}`,Sg=`uniform vec3 color;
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
}`,wg=`uniform float rotation;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Yp,alphahash_pars_fragment:Zp,alphamap_fragment:Jp,alphamap_pars_fragment:$p,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:tm,batching_pars_vertex:em,batching_vertex:nm,begin_vertex:im,beginnormal_vertex:sm,bsdfs:rm,iridescence_fragment:om,bumpmap_pars_fragment:am,clipping_planes_fragment:cm,clipping_planes_pars_fragment:lm,clipping_planes_pars_vertex:hm,clipping_planes_vertex:um,color_fragment:fm,color_pars_fragment:dm,color_pars_vertex:pm,color_vertex:mm,common:gm,cube_uv_reflection_fragment:xm,defaultnormal_vertex:_m,displacementmap_pars_vertex:vm,displacementmap_vertex:ym,emissivemap_fragment:Mm,emissivemap_pars_fragment:bm,colorspace_fragment:Sm,colorspace_pars_fragment:wm,envmap_fragment:Tm,envmap_common_pars_fragment:Em,envmap_pars_fragment:Am,envmap_pars_vertex:Cm,envmap_physical_pars_fragment:km,envmap_vertex:Rm,fog_vertex:Im,fog_pars_vertex:Pm,fog_fragment:Lm,fog_pars_fragment:Dm,gradientmap_pars_fragment:Um,lightmap_pars_fragment:Nm,lights_lambert_fragment:Fm,lights_lambert_pars_fragment:Bm,lights_pars_begin:Om,lights_toon_fragment:zm,lights_toon_pars_fragment:Vm,lights_phong_fragment:Hm,lights_phong_pars_fragment:Gm,lights_physical_fragment:Wm,lights_physical_pars_fragment:Xm,lights_fragment_begin:qm,lights_fragment_maps:Ym,lights_fragment_end:Zm,logdepthbuf_fragment:Jm,logdepthbuf_pars_fragment:$m,logdepthbuf_pars_vertex:Km,logdepthbuf_vertex:jm,map_fragment:Qm,map_pars_fragment:t0,map_particle_fragment:e0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:o0,morphnormal_vertex:a0,morphtarget_pars_vertex:c0,morphtarget_vertex:l0,normal_fragment_begin:h0,normal_fragment_maps:u0,normal_pars_fragment:f0,normal_pars_vertex:d0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:x0,clearcoat_pars_fragment:_0,iridescence_pars_fragment:v0,opaque_fragment:y0,packing:M0,premultiplied_alpha_fragment:b0,project_vertex:S0,dithering_fragment:w0,dithering_pars_fragment:T0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:R0,shadowmap_vertex:I0,shadowmask_pars_fragment:P0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:U0,skinnormal_vertex:N0,specularmap_fragment:F0,specularmap_pars_fragment:B0,tonemapping_fragment:O0,tonemapping_pars_fragment:k0,transmission_fragment:z0,transmission_pars_fragment:V0,uv_pars_fragment:H0,uv_pars_vertex:G0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:Y0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:$0,cube_frag:K0,depth_vert:j0,depth_frag:Q0,distanceRGBA_vert:tg,distanceRGBA_frag:eg,equirect_vert:ng,equirect_frag:ig,linedashed_vert:sg,linedashed_frag:rg,meshbasic_vert:og,meshbasic_frag:ag,meshlambert_vert:cg,meshlambert_frag:lg,meshmatcap_vert:hg,meshmatcap_frag:ug,meshnormal_vert:fg,meshnormal_frag:dg,meshphong_vert:pg,meshphong_frag:mg,meshphysical_vert:gg,meshphysical_frag:xg,meshtoon_vert:_g,meshtoon_frag:vg,points_vert:yg,points_frag:Mg,shadow_vert:bg,shadow_frag:Sg,sprite_vert:wg,sprite_frag:Tg},At={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},li={basic:{uniforms:je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:je([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:je([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:je([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:je([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:je([At.points,At.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:je([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:je([At.common,At.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:je([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:je([At.sprite,At.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:je([At.common,At.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:je([At.lights,At.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};li.physical={uniforms:je([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Ac={r:0,b:0,g:0},bs=new fn,Eg=new Zt;function Ag(i,t,e,n,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,u=null,p=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,M=m(v);M===null?d(o,c):M&&M.isColor&&(d(M,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,y){let M=m(y);M&&(M.isCubeTexture||M.mapping===ho)?(h===void 0&&(h=new be(new Pe(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:Ms(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(y.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(bs)),h.material.toneMapped=ie.getTransfer(M.colorSpace)!==ae,(u!==M||p!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,p=M.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new be(new dn(2,2),new Le({name:"BackgroundMaterial",uniforms:Ms(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(M.colorSpace)!==ae,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||p!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,p=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function d(v,y){v.getRGB(Ac,Zl(i)),n.buffers.color.setClear(Ac.r,Ac.g,Ac.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:g,addToRenderList:x,dispose:b}}function Cg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(S,U,F,R,A){let N=!1,I=u(R,F,U);r!==I&&(r=I,l(r.object)),N=f(S,R,F,A),N&&m(S,R,F,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(S,U,F,R),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,U,F){let R=F.wireframe===!0,A=n[S.id];A===void 0&&(A={},n[S.id]=A);let N=A[U.id];N===void 0&&(N={},A[U.id]=N);let I=N[R];return I===void 0&&(I=p(c()),N[R]=I),I}function p(S){let U=[],F=[],R=[];for(let A=0;A<e;A++)U[A]=0,F[A]=0,R[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:F,attributeDivisors:R,object:S,attributes:{},index:null}}function f(S,U,F,R){let A=r.attributes,N=U.attributes,I=0,z=F.getAttributes();for(let B in z)if(z[B].location>=0){let q=A[B],J=N[B];if(J===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),q===void 0||q.attribute!==J||J&&q.data!==J.data)return!0;I++}return r.attributesNum!==I||r.index!==R}function m(S,U,F,R){let A={},N=U.attributes,I=0,z=F.getAttributes();for(let B in z)if(z[B].location>=0){let q=N[B];q===void 0&&(B==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),B==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let J={};J.attribute=q,q&&q.data&&(J.data=q.data),A[B]=J,I++}r.attributes=A,r.attributesNum=I,r.index=R}function g(){let S=r.newAttributes;for(let U=0,F=S.length;U<F;U++)S[U]=0}function x(S){d(S,0)}function d(S,U){let F=r.newAttributes,R=r.enabledAttributes,A=r.attributeDivisors;F[S]=1,R[S]===0&&(i.enableVertexAttribArray(S),R[S]=1),A[S]!==U&&(i.vertexAttribDivisor(S,U),A[S]=U)}function b(){let S=r.newAttributes,U=r.enabledAttributes;for(let F=0,R=U.length;F<R;F++)U[F]!==S[F]&&(i.disableVertexAttribArray(F),U[F]=0)}function v(S,U,F,R,A,N,I){I===!0?i.vertexAttribIPointer(S,U,F,A,N):i.vertexAttribPointer(S,U,F,R,A,N)}function y(S,U,F,R){g();let A=R.attributes,N=F.getAttributes(),I=U.defaultAttributeValues;for(let z in N){let B=N[z];if(B.location>=0){let k=A[z];if(k===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),k!==void 0){let q=k.normalized,J=k.itemSize,ut=t.get(k);if(ut===void 0)continue;let wt=ut.buffer,It=ut.type,Pt=ut.bytesPerElement,$=It===i.INT||It===i.UNSIGNED_INT||k.gpuType===Ga;if(k.isInterleavedBufferAttribute){let tt=k.data,ft=tt.stride,pt=k.offset;if(tt.isInstancedInterleavedBuffer){for(let mt=0;mt<B.locationSize;mt++)d(B.location+mt,tt.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let mt=0;mt<B.locationSize;mt++)x(B.location+mt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let mt=0;mt<B.locationSize;mt++)v(B.location+mt,J/B.locationSize,It,q,ft*Pt,(pt+J/B.locationSize*mt)*Pt,$)}else{if(k.isInstancedBufferAttribute){for(let tt=0;tt<B.locationSize;tt++)d(B.location+tt,k.meshPerAttribute);S.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let tt=0;tt<B.locationSize;tt++)x(B.location+tt);i.bindBuffer(i.ARRAY_BUFFER,wt);for(let tt=0;tt<B.locationSize;tt++)v(B.location+tt,J/B.locationSize,It,q,J*Pt,J/B.locationSize*tt*Pt,$)}}else if(I!==void 0){let q=I[z];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}b()}function M(){C();for(let S in n){let U=n[S];for(let F in U){let R=U[F];for(let A in R)h(R[A].object),delete R[A];delete U[F]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;let U=n[S.id];for(let F in U){let R=U[F];for(let A in R)h(R[A].object),delete R[A];delete U[F]}delete n[S.id]}function E(S){for(let U in n){let F=n[U];if(F[S.id]===void 0)continue;let R=F[S.id];for(let A in R)h(R[A].object),delete R[A];delete F[S.id]}}function C(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:x,disableUnusedAttributes:b}}function Rg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,n,1)}function c(l,h,u,p){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],p[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,p,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*p[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Ig(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==Sn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let C=E===ci&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Fn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:d,maxVertexUniforms:b,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:M,maxSamples:T}}function Pg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new In,o=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||s;return s=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):l();else{let b=r?0:n,v=b*4,y=d.clippingState||null;c.value=y,y=h(m,p,v,f);for(let M=0;M!==v;++M)y[M]=e[M];d.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=c.value,m!==!0||x===null){let d=f+g*4,b=p.matrixWorldInverse;o.getNormalMatrix(b),(x===null||x.length<d)&&(x=new Float32Array(d));for(let v=0,y=f;v!==g;++v,y+=4)a.copy(u[v]).applyMatrix4(b,o),a.normal.toArray(x,y),x[y+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function Lg(i){let t=new WeakMap;function e(a,o){return o===za?a.mapping=vs:o===Va&&(a.mapping=ys),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===za||o===Va)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ua(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xr=4,uf=[.125,.215,.35,.446,.526,.582],Ts=20,Ql=new _s,ff=new Bt,th=null,eh=0,nh=0,ih=!1,ws=(1+Math.sqrt(5))/2,gr=1/ws,df=[new O(-ws,gr,0),new O(ws,gr,0),new O(-gr,0,ws),new O(gr,0,ws),new O(0,ws,-gr),new O(0,ws,gr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Dg=new O,Ic=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dg}=r;th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(th,eh,nh),this._renderer.xr.enabled=ih,t.scissorTest=!1,Cc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===ys?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),th=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:ci,format:Sn,colorSpace:os,depthBuffer:!1},s=pf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ug(r)),this._blurMaterial=Ng(r,t,e)}return s}_compileMaterial(t){let e=new be(this._lodPlanes[0],t);this._renderer.compile(e,Ql)}_sceneToCubeUV(t,e,n,s,r){let c=new Ie(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,f=u.toneMapping;u.getClearColor(ff),u.toneMapping=Ei,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new He({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),x=new be(new Pe,g),d=!1,b=t.background;b?b.isColor&&(g.color.copy(b),t.background=null,d=!0):(g.color.copy(ff),d=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):y===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;Cc(s,y*M,v>2?M:0,M,M),u.setRenderTarget(s),d&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=p,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new be(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Cc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ql)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=df[(s-r-1)%df.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new be(this._lodPlanes[s],l),p=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ts-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):Ts;x>Ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ts}`);let d=[],b=0;for(let E=0;E<Ts;++E){let C=E/g,_=Math.exp(-C*C/2);d.push(_),E===0?b+=_:E<x&&(b+=2*_)}for(let E=0;E<d.length;E++)d[E]=d[E]/b;p.envMap.value=t.texture,p.samples.value=x,p.weights.value=d,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:v}=this;p.dTheta.value=m,p.mipInt.value=v-n;let y=this._sizeLods[s],M=3*y*(s>v-xr?s-v+xr:0),T=4*(this._cubeSize-y);Cc(e,M,T,3*y,2*y),c.setRenderTarget(e),c.render(u,Ql)}};function Ug(i){let t=[],e=[],n=[],s=i,r=i-xr+1+uf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-xr?c=uf[a-i+xr-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,p=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,d=1,b=new Float32Array(g*m*f),v=new Float32Array(x*m*f),y=new Float32Array(d*m*f);for(let T=0;T<f;T++){let E=T%3*2/3-1,C=T>2?0:-1,_=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(_,g*m*T),v.set(p,x*m*T);let S=[T,T,T,T,T,T];y.set(S,d*m*T)}let M=new ce;M.setAttribute("position",new _e(b,g)),M.setAttribute("uv",new _e(v,x)),M.setAttribute("faceIndex",new _e(y,d)),t.push(M),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pf(i,t,e){let n=new un(i,t,e);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Cc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Ng(i,t,e){let n=new Float32Array(Ts),s=new O(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function mf(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dh(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function gf(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function dh(){return`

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
	`}function Fg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===za||c===Va,h=c===vs||c===ys;if(l||h){let u=t.get(o),p=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Ic(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Ic(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&er("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Og(i,t,e,n){let s={},r=new WeakMap;function a(u){let p=u.target;p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id];let f=r.get(p);f&&(t.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(u,p){return s[p.id]===!0||(p.addEventListener("dispose",a),s[p.id]=!0,e.memory.geometries++),p}function c(u){let p=u.attributes;for(let f in p)t.update(p[f],i.ARRAY_BUFFER)}function l(u){let p=[],f=u.index,m=u.attributes.position,g=0;if(f!==null){let b=f.array;g=f.version;for(let v=0,y=b.length;v<y;v+=3){let M=b[v+0],T=b[v+1],E=b[v+2];p.push(M,T,T,E,E,M)}}else if(m!==void 0){let b=m.array;g=m.version;for(let v=0,y=b.length/3-1;v<y;v+=3){let M=v+0,T=v+1,E=v+2;p.push(M,T,T,E,E,M)}}else return;let x=new(Yl(p)?Kr:cs)(p,1);x.version=g;let d=r.get(u);d&&t.remove(d),r.set(u,x)}function h(u){let p=r.get(u);if(p){let f=u.index;f!==null&&p.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function kg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function l(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),e.update(f,n,m))}function h(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let x=0;for(let d=0;d<m;d++)x+=f[d];e.update(x,n,1)}function u(p,f,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let d=0;d<p.length;d++)l(p[d]/a,f[d],g[d]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,g,0,m);let d=0;for(let b=0;b<m;b++)d+=f[b]*g[b];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function zg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vg(i,t,e){let n=new WeakMap,s=new jt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(o);if(p===void 0||p.count!==u){let _=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",_)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=o.attributes.position.count*v,M=1;y>t.maxTextureSize&&(M=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*M*4*u),E=new $r(T,y,M,u);E.type=Fn,E.needsUpdate=!0;let C=v*4;for(let S=0;S<u;S++){let U=x[S],F=d[S],R=b[S],A=y*M*4*S;for(let N=0;N<U.count;N++){let I=N*C;f===!0&&(s.fromBufferAttribute(U,N),T[A+I+0]=s.x,T[A+I+1]=s.y,T[A+I+2]=s.z,T[A+I+3]=0),m===!0&&(s.fromBufferAttribute(F,N),T[A+I+4]=s.x,T[A+I+5]=s.y,T[A+I+6]=s.z,T[A+I+7]=0),g===!0&&(s.fromBufferAttribute(R,N),T[A+I+8]=s.x,T[A+I+9]=s.y,T[A+I+10]=s.z,T[A+I+11]=R.itemSize===4?s.w:1)}}p={count:u,texture:E,size:new Dt(y,M)},n.set(o,p),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Hg(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==l&&(p.update(),s.set(p,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Nf=new Ve,xf=new ms(1,1),Ff=new $r,Bf=new la,Of=new Qr,_f=[],vf=[],yf=new Float32Array(16),Mf=new Float32Array(9),bf=new Float32Array(4);function vr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lc(i,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Gg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function Yg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),Ne(e,n)}}function Zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Mf.set(n),i.uniformMatrix3fv(this.addr,!1,Mf),Ne(e,n)}}function Jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;yf.set(n),i.uniformMatrix4fv(this.addr,!1,yf),Ne(e,n)}}function $g(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function t1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function e1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function n1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function i1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xf.compareFunction=Wl,r=xf):r=Nf,e.setTexture2D(t||r,s)}function r1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function o1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Of,s)}function a1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ff,s)}function c1(i){switch(i){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return $g;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return t1;case 36294:return e1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return a1}}function l1(i,t){i.uniform1fv(this.addr,t)}function h1(i,t){let e=vr(t,this.size,2);i.uniform2fv(this.addr,e)}function u1(i,t){let e=vr(t,this.size,3);i.uniform3fv(this.addr,e)}function f1(i,t){let e=vr(t,this.size,4);i.uniform4fv(this.addr,e)}function d1(i,t){let e=vr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function p1(i,t){let e=vr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function m1(i,t){let e=vr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function g1(i,t){i.uniform1iv(this.addr,t)}function x1(i,t){i.uniform2iv(this.addr,t)}function _1(i,t){i.uniform3iv(this.addr,t)}function v1(i,t){i.uniform4iv(this.addr,t)}function y1(i,t){i.uniform1uiv(this.addr,t)}function M1(i,t){i.uniform2uiv(this.addr,t)}function b1(i,t){i.uniform3uiv(this.addr,t)}function S1(i,t){i.uniform4uiv(this.addr,t)}function w1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Nf,r[a])}function T1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bf,r[a])}function E1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Of,r[a])}function A1(i,t,e){let n=this.cache,s=t.length,r=Lc(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ff,r[a])}function C1(i){switch(i){case 5126:return l1;case 35664:return h1;case 35665:return u1;case 35666:return f1;case 35674:return d1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return x1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return M1;case 36295:return b1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return E1;case 36289:case 36303:case 36311:case 36292:return A1}}var rh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c1(e.type)}},oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C1(e.type)}},ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function R1(i,t,e){let n=i.name,s=n.length;for(sh.lastIndex=0;;){let r=sh.exec(n),a=sh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sf(e,l===void 0?new rh(o,i,t):new oh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ah(o),Sf(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);R1(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var I1=37297,P1=0;function L1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tf=new Jt;function D1(i){ie._getMatrix(Tf,ie.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Yr:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+L1(i.getShaderSource(t),o)}else return r}function U1(i,t){let e=D1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function N1(i,t){let e;switch(t){case Vu:e="Linear";break;case Hu:e="Reinhard";break;case Gu:e="Cineon";break;case Wu:e="ACESFilmic";break;case qu:e="AgX";break;case Yu:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new O;function F1(){ie.getLuminanceCoefficients(Rc);let i=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function O1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function k1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function _o(i){return i!==""}function Af(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var z1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(z1,H1)}var V1=new Map;function H1(i,t){let e=$t[t];if(e===void 0){let n=V1.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ch(e)}var G1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(G1,W1)}function W1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function X1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Da?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function q1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case ys:t="ENVMAP_TYPE_CUBE";break;case ho:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Y1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ys&&(t="ENVMAP_MODE_REFRACTION"),t}function Z1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lo:t="ENVMAP_BLENDING_MULTIPLY";break;case ku:t="ENVMAP_BLENDING_MIX";break;case zu:t="ENVMAP_BLENDING_ADD";break}return t}function J1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=X1(e),l=q1(e),h=Y1(e),u=Z1(e),p=J1(e),f=B1(e),m=O1(r),g=s.createProgram(),x,d,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_o).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(_o).join(`
`),d.length>0&&(d+=`
`)):(x=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),d=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?$t.tonemapping_pars_fragment:"",e.toneMapping!==Ei?N1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,U1("linearToOutputTexel",e.outputColorSpace),F1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),a=ch(a),a=Af(a,e),a=Cf(a,e),o=ch(o),o=Af(o,e),o=Cf(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let v=b+x+a,y=b+d+o,M=wf(s,s.VERTEX_SHADER,v),T=wf(s,s.FRAGMENT_SHADER,y);s.attachShader(g,M),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(U){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(M)||"",A=s.getShaderInfoLog(T)||"",N=F.trim(),I=R.trim(),z=A.trim(),B=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,T);else{let q=Ef(s,M,"vertex"),J=Ef(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+N+`
`+q+`
`+J)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||z==="")&&(k=!1);k&&(U.diagnostics={runnable:B,programLog:N,vertexShader:{log:I,prefix:x},fragmentShader:{log:z,prefix:d}})}s.deleteShader(M),s.deleteShader(T),C=new _r(s,g),_=k1(s,g)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,I1)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=P1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=T,this}var K1=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hh(t),e.set(t,n)),n}},hh=class{constructor(t){this.id=K1++,this.code=t,this.usedTimes=0}};function j1(i,t,e,n,s,r,a){let o=new ir,c=new lh,l=new Set,h=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,U,F,R){let A=F.fog,N=R.geometry,I=_.isMeshStandardMaterial?F.environment:null,z=(_.isMeshStandardMaterial?e:t).get(_.envMap||I),B=z&&z.mapping===ho?z.image.height:null,k=m[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));let q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,J=q!==void 0?q.length:0,ut=0;N.morphAttributes.position!==void 0&&(ut=1),N.morphAttributes.normal!==void 0&&(ut=2),N.morphAttributes.color!==void 0&&(ut=3);let wt,It,Pt,$;if(k){let Kt=li[k];wt=Kt.vertexShader,It=Kt.fragmentShader}else wt=_.vertexShader,It=_.fragmentShader,c.update(_),Pt=c.getVertexShaderID(_),$=c.getFragmentShaderID(_);let tt=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),pt=R.isInstancedMesh===!0,mt=R.isBatchedMesh===!0,G=!!_.map,rt=!!_.matcap,D=!!z,at=!!_.aoMap,et=!!_.lightMap,Q=!!_.bumpMap,lt=!!_.normalMap,gt=!!_.displacementMap,ct=!!_.emissiveMap,St=!!_.metalnessMap,Xt=!!_.roughnessMap,Ot=_.anisotropy>0,L=_.clearcoat>0,w=_.dispersion>0,H=_.iridescence>0,Y=_.sheen>0,nt=_.transmission>0,Z=Ot&&!!_.anisotropyMap,yt=L&&!!_.clearcoatMap,it=L&&!!_.clearcoatNormalMap,Tt=L&&!!_.clearcoatRoughnessMap,Ct=H&&!!_.iridescenceMap,ht=H&&!!_.iridescenceThicknessMap,Mt=Y&&!!_.sheenColorMap,zt=Y&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,Et=!!_.specularColorMap,qt=!!_.specularIntensityMap,V=nt&&!!_.transmissionMap,dt=nt&&!!_.thicknessMap,bt=!!_.gradientMap,Ut=!!_.alphaMap,xt=_.alphaTest>0,ot=!!_.alphaHash,vt=!!_.extensions,Vt=Ei;_.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let ne={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:wt,fragmentShader:It,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:$,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:mt,batchingColor:mt&&R._colorsTexture!==null,instancing:pt,instancingColor:pt&&R.instanceColor!==null,instancingMorph:pt&&R.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:os,alphaToCoverage:!!_.alphaToCoverage,map:G,matcap:rt,envMap:D,envMapMode:D&&z.mapping,envMapCubeUVHeight:B,aoMap:at,lightMap:et,bumpMap:Q,normalMap:lt,displacementMap:p&&gt,emissiveMap:ct,normalMapObjectSpace:lt&&_.normalMapType===Ku,normalMapTangentSpace:lt&&_.normalMapType===Tc,metalnessMap:St,roughnessMap:Xt,anisotropy:Ot,anisotropyMap:Z,clearcoat:L,clearcoatMap:yt,clearcoatNormalMap:it,clearcoatRoughnessMap:Tt,dispersion:w,iridescence:H,iridescenceMap:Ct,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:Mt,sheenRoughnessMap:zt,specularMap:Lt,specularColorMap:Et,specularIntensityMap:qt,transmission:nt,transmissionMap:V,thicknessMap:dt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===ss&&_.alphaToCoverage===!1,alphaMap:Ut,alphaTest:xt,alphaHash:ot,combine:_.combine,mapUv:G&&g(_.map.channel),aoMapUv:at&&g(_.aoMap.channel),lightMapUv:et&&g(_.lightMap.channel),bumpMapUv:Q&&g(_.bumpMap.channel),normalMapUv:lt&&g(_.normalMap.channel),displacementMapUv:gt&&g(_.displacementMap.channel),emissiveMapUv:ct&&g(_.emissiveMap.channel),metalnessMapUv:St&&g(_.metalnessMap.channel),roughnessMapUv:Xt&&g(_.roughnessMap.channel),anisotropyMapUv:Z&&g(_.anisotropyMap.channel),clearcoatMapUv:yt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:zt&&g(_.sheenRoughnessMap.channel),specularMapUv:Lt&&g(_.specularMap.channel),specularColorMapUv:Et&&g(_.specularColorMap.channel),specularIntensityMapUv:qt&&g(_.specularIntensityMap.channel),transmissionMapUv:V&&g(_.transmissionMap.channel),thicknessMapUv:dt&&g(_.thicknessMap.channel),alphaMapUv:Ut&&g(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(lt||Ot),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(G||Ut),fog:!!A,useFog:_.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ft,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ut,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:G&&_.map.isVideoTexture===!0&&ie.getTransfer(_.map.colorSpace)===ae,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&ie.getTransfer(_.emissiveMap.colorSpace)===ae,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ce,flipSided:_.side===Ge,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:vt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&_.extensions.multiDraw===!0||mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function d(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(b(S,_),v(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let S=m[_.type],U;if(S){let F=li[S];U=Ec.clone(F.uniforms)}else U=_.uniforms;return U}function M(_,S){let U;for(let F=0,R=h.length;F<R;F++){let A=h[F];if(A.cacheKey===S){U=A,++U.usedTimes;break}}return U===void 0&&(U=new $1(i,S,_,r),h.push(U)),U}function T(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function E(_){c.remove(_)}function C(){c.dispose()}return{getParameters:x,getProgramCacheKey:d,getUniforms:y,acquireProgram:M,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:C}}function Q1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function tx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,p,f,m,g,x){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:p,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=d):(d.id=u.id,d.object=u,d.geometry=p,d.material=f,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=g,d.group=x),t++,d}function o(u,p,f,m,g,x){let d=a(u,p,f,m,g,x);f.transmission>0?n.push(d):f.transparent===!0?s.push(d):e.push(d)}function c(u,p,f,m,g,x){let d=a(u,p,f,m,g,x);f.transmission>0?n.unshift(d):f.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,p){e.length>1&&e.sort(u||tx),n.length>1&&n.sort(p||Pf),s.length>1&&s.sort(p||Pf)}function h(){for(let u=t,p=i.length;u<p;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function ex(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lf,i.set(n,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function nx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Bt};break;case"SpotLight":e={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var sx=0;function rx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ox(i){let t=new nx,e=ix(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new Zt,a=new Zt;function o(l){let h=0,u=0,p=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let f=0,m=0,g=0,x=0,d=0,b=0,v=0,y=0,M=0,T=0,E=0;l.sort(rx);for(let _=0,S=l.length;_<S;_++){let U=l[_],F=U.color,R=U.intensity,A=U.distance,N=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=F.r*R,u+=F.g*R,p+=F.b*R;else if(U.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(U.sh.coefficients[I],R);E++}else if(U.isDirectionalLight){let I=t.get(U);if(I.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let z=U.shadow,B=e.get(U);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=U.shadow.matrix,b++}n.directional[f]=I,f++}else if(U.isSpotLight){let I=t.get(U);I.position.setFromMatrixPosition(U.matrixWorld),I.color.copy(F).multiplyScalar(R),I.distance=A,I.coneCos=Math.cos(U.angle),I.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),I.decay=U.decay,n.spot[g]=I;let z=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,z.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[g]=z.matrix,U.castShadow){let B=e.get(U);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=N,y++}g++}else if(U.isRectAreaLight){let I=t.get(U);I.color.copy(F).multiplyScalar(R),I.halfWidth.set(U.width*.5,0,0),I.halfHeight.set(0,U.height*.5,0),n.rectArea[x]=I,x++}else if(U.isPointLight){let I=t.get(U);if(I.color.copy(U.color).multiplyScalar(U.intensity),I.distance=U.distance,I.decay=U.decay,U.castShadow){let z=U.shadow,B=e.get(U);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[m]=B,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=U.shadow.matrix,v++}n.point[m]=I,m++}else if(U.isHemisphereLight){let I=t.get(U);I.skyColor.copy(U.color).multiplyScalar(R),I.groundColor.copy(U.groundColor).multiplyScalar(R),n.hemi[d]=I,d++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==f||C.pointLength!==m||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==d||C.numDirectionalShadows!==b||C.numPointShadows!==v||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=d,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=E,C.directionalLength=f,C.pointLength=m,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=d,C.numDirectionalShadows=b,C.numPointShadows=v,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=E,n.version=sx++)}function c(l,h){let u=0,p=0,f=0,m=0,g=0,x=h.matrixWorldInverse;for(let d=0,b=l.length;d<b;d++){let v=l[d];if(v.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(v.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),a.identity(),r.copy(v.matrixWorld),r.premultiply(x),a.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),p++}else if(v.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:o,setupView:c,state:n}}function Df(i){let t=new ox(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function ax(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Df(i),t.set(s,[o])):r>=a.length?(o=new Df(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lx=`uniform sampler2D shadow_pass;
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
}`;function hx(i,t,e){let n=new ar,s=new Dt,r=new Dt,a=new jt,o=new lr({depthPacking:wc}),c=new Ma,l={},h=e.maxTextureSize,u={[yn]:Ge,[Ge]:yn,[Ce]:Ce},p=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:cx,fragmentShader:lx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new ce;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new be(m,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dl;let d=this.type;this.render=function(T,E,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;let _=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ti),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let R=d!==ai&&this.type===ai,A=d===ai&&this.type!==ai;for(let N=0,I=T.length;N<I;N++){let z=T[N],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let k=B.getFrameExtents();if(s.multiply(k),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,B.mapSize.y=r.y)),B.map===null||R===!0||A===!0){let J=this.type!==ai?{minFilter:$e,magFilter:$e}:{};B.map!==null&&B.map.dispose(),B.map=new un(s.x,s.y,J),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let q=B.getViewportCount();for(let J=0;J<q;J++){let ut=B.getViewport(J);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),F.viewport(a),B.updateMatrices(z,J),n=B.getFrustum(),y(E,C,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===ai&&b(B,C),B.needsUpdate=!1}d=this.type,x.needsUpdate=!1,i.setRenderTarget(_,S,U)};function b(T,E){let C=t.update(g);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new un(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(E,null,C,p,g,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(E,null,C,f,g,null)}function v(T,E,C,_){let S=null,U=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)S=U;else if(S=C.isPointLight===!0?c:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let F=S.uuid,R=E.uuid,A=l[F];A===void 0&&(A={},l[F]=A);let N=A[R];N===void 0&&(N=S.clone(),A[R]=N,E.addEventListener("dispose",M)),S=N}if(S.visible=E.visible,S.wireframe=E.wireframe,_===ai?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,C.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=C}return S}function y(T,E,C,_,S){if(T.visible===!1)return;if(T.layers.test(E.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===ai)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let R=t.update(T),A=T.material;if(Array.isArray(A)){let N=R.groups;for(let I=0,z=N.length;I<z;I++){let B=N[I],k=A[B.materialIndex];if(k&&k.visible){let q=v(T,k,_,S);T.onBeforeShadow(i,T,E,C,R,q,B),i.renderBufferDirect(C,null,R,q,T,B),T.onAfterShadow(i,T,E,C,R,q,B)}}}else if(A.visible){let N=v(T,A,_,S);T.onBeforeShadow(i,T,E,C,R,N,null),i.renderBufferDirect(C,null,R,N,T,null),T.onAfterShadow(i,T,E,C,R,N,null)}}let F=T.children;for(let R=0,A=F.length;R<A;R++)y(F[R],E,C,_,S)}function M(T){T.target.removeEventListener("dispose",M);for(let C in l){let _=l[C],S=T.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var ux={[Ua]:Na,[Fa]:fr,[Ba]:ka,[rs]:Oa,[Na]:Ua,[fr]:Fa,[ka]:Ba,[Oa]:rs};function fx(i,t){function e(){let V=!1,dt=new jt,bt=null,Ut=new jt(0,0,0,0);return{setMask:function(xt){bt!==xt&&!V&&(i.colorMask(xt,xt,xt,xt),bt=xt)},setLocked:function(xt){V=xt},setClear:function(xt,ot,vt,Vt,ne){ne===!0&&(xt*=Vt,ot*=Vt,vt*=Vt),dt.set(xt,ot,vt,Vt),Ut.equals(dt)===!1&&(i.clearColor(xt,ot,vt,Vt),Ut.copy(dt))},reset:function(){V=!1,bt=null,Ut.set(-1,0,0,0)}}}function n(){let V=!1,dt=!1,bt=null,Ut=null,xt=null;return{setReversed:function(ot){if(dt!==ot){let vt=t.get("EXT_clip_control");ot?vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.ZERO_TO_ONE_EXT):vt.clipControlEXT(vt.LOWER_LEFT_EXT,vt.NEGATIVE_ONE_TO_ONE_EXT),dt=ot;let Vt=xt;xt=null,this.setClear(Vt)}},getReversed:function(){return dt},setTest:function(ot){ot?tt(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(ot){bt!==ot&&!V&&(i.depthMask(ot),bt=ot)},setFunc:function(ot){if(dt&&(ot=ux[ot]),Ut!==ot){switch(ot){case Ua:i.depthFunc(i.NEVER);break;case Na:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Ba:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case fr:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=ot}},setLocked:function(ot){V=ot},setClear:function(ot){xt!==ot&&(dt&&(ot=1-ot),i.clearDepth(ot),xt=ot)},reset:function(){V=!1,bt=null,Ut=null,xt=null,dt=!1}}}function s(){let V=!1,dt=null,bt=null,Ut=null,xt=null,ot=null,vt=null,Vt=null,ne=null;return{setTest:function(Kt){V||(Kt?tt(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(Kt){dt!==Kt&&!V&&(i.stencilMask(Kt),dt=Kt)},setFunc:function(Kt,Ye,on){(bt!==Kt||Ut!==Ye||xt!==on)&&(i.stencilFunc(Kt,Ye,on),bt=Kt,Ut=Ye,xt=on)},setOp:function(Kt,Ye,on){(ot!==Kt||vt!==Ye||Vt!==on)&&(i.stencilOp(Kt,Ye,on),ot=Kt,vt=Ye,Vt=on)},setLocked:function(Kt){V=Kt},setClear:function(Kt){ne!==Kt&&(i.clearStencil(Kt),ne=Kt)},reset:function(){V=!1,dt=null,bt=null,Ut=null,xt=null,ot=null,vt=null,Vt=null,ne=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},p=new WeakMap,f=[],m=null,g=!1,x=null,d=null,b=null,v=null,y=null,M=null,T=null,E=new Bt(0,0,0),C=0,_=!1,S=null,U=null,F=null,R=null,A=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,z=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),I=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),I=z>=2);let k=null,q={},J=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),wt=new jt().fromArray(J),It=new jt().fromArray(ut);function Pt(V,dt,bt,Ut){let xt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(V,ot),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<bt;vt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(dt+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return ot}let $={};$[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(i.DEPTH_TEST),a.setFunc(rs),Q(!1),lt(Ll),tt(i.CULL_FACE),at(Ti);function tt(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function ft(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function pt(V,dt){return u[V]!==dt?(i.bindFramebuffer(V,dt),u[V]=dt,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=dt),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function mt(V,dt){let bt=f,Ut=!1;if(V){bt=p.get(dt),bt===void 0&&(bt=[],p.set(dt,bt));let xt=V.textures;if(bt.length!==xt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,vt=xt.length;ot<vt;ot++)bt[ot]=i.COLOR_ATTACHMENT0+ot;bt.length=xt.length,Ut=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(bt)}function G(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let rt={[Hi]:i.FUNC_ADD,[bu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};rt[wu]=i.MIN,rt[Tu]=i.MAX;let D={[Eu]:i.ZERO,[Au]:i.ONE,[Cu]:i.SRC_COLOR,[na]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Iu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Pu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[Ou]:i.ONE_MINUS_CONSTANT_ALPHA};function at(V,dt,bt,Ut,xt,ot,vt,Vt,ne,Kt){if(V===Ti){g===!0&&(ft(i.BLEND),g=!1);return}if(g===!1&&(tt(i.BLEND),g=!0),V!==Mu){if(V!==x||Kt!==_){if((d!==Hi||y!==Hi)&&(i.blendEquation(i.FUNC_ADD),d=Hi,y=Hi),Kt)switch(V){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ul:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}b=null,v=null,M=null,T=null,E.set(0,0,0),C=0,x=V,_=Kt}return}xt=xt||dt,ot=ot||bt,vt=vt||Ut,(dt!==d||xt!==y)&&(i.blendEquationSeparate(rt[dt],rt[xt]),d=dt,y=xt),(bt!==b||Ut!==v||ot!==M||vt!==T)&&(i.blendFuncSeparate(D[bt],D[Ut],D[ot],D[vt]),b=bt,v=Ut,M=ot,T=vt),(Vt.equals(E)===!1||ne!==C)&&(i.blendColor(Vt.r,Vt.g,Vt.b,ne),E.copy(Vt),C=ne),x=V,_=!1}function et(V,dt){V.side===Ce?ft(i.CULL_FACE):tt(i.CULL_FACE);let bt=V.side===Ge;dt&&(bt=!bt),Q(bt),V.blending===ss&&V.transparent===!1?at(Ti):at(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ut=V.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(V){S!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),S=V)}function lt(V){V!==vu?(tt(i.CULL_FACE),V!==U&&(V===Ll?i.cullFace(i.BACK):V===yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),U=V}function gt(V){V!==F&&(I&&i.lineWidth(V),F=V)}function ct(V,dt,bt){V?(tt(i.POLYGON_OFFSET_FILL),(R!==dt||A!==bt)&&(i.polygonOffset(dt,bt),R=dt,A=bt)):ft(i.POLYGON_OFFSET_FILL)}function St(V){V?tt(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function Xt(V){V===void 0&&(V=i.TEXTURE0+N-1),k!==V&&(i.activeTexture(V),k=V)}function Ot(V,dt,bt){bt===void 0&&(k===null?bt=i.TEXTURE0+N-1:bt=k);let Ut=q[bt];Ut===void 0&&(Ut={type:void 0,texture:void 0},q[bt]=Ut),(Ut.type!==V||Ut.texture!==dt)&&(k!==bt&&(i.activeTexture(bt),k=bt),i.bindTexture(V,dt||$[V]),Ut.type=V,Ut.texture=dt)}function L(){let V=q[k];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function nt(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ct(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ht(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Mt(V){wt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),wt.copy(V))}function zt(V){It.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),It.copy(V))}function Lt(V,dt){let bt=l.get(dt);bt===void 0&&(bt=new WeakMap,l.set(dt,bt));let Ut=bt.get(V);Ut===void 0&&(Ut=i.getUniformBlockIndex(dt,V.name),bt.set(V,Ut))}function Et(V,dt){let Ut=l.get(dt).get(V);c.get(dt)!==Ut&&(i.uniformBlockBinding(dt,Ut,V.__bindingPointIndex),c.set(dt,Ut))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,q={},u={},p=new WeakMap,f=[],m=null,g=!1,x=null,d=null,b=null,v=null,y=null,M=null,T=null,E=new Bt(0,0,0),C=0,_=!1,S=null,U=null,F=null,R=null,A=null,wt.set(0,0,i.canvas.width,i.canvas.height),It.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:ft,bindFramebuffer:pt,drawBuffers:mt,useProgram:G,setBlending:at,setMaterial:et,setFlipSided:Q,setCullFace:lt,setLineWidth:gt,setPolygonOffset:ct,setScissorTest:St,activeTexture:Xt,bindTexture:Ot,unbindTexture:L,compressedTexImage2D:w,compressedTexImage3D:H,texImage2D:Ct,texImage3D:ht,updateUBOMapping:Lt,uniformBlockBinding:Et,texStorage2D:it,texStorage3D:Tt,texSubImage2D:Y,texSubImage3D:nt,compressedTexSubImage2D:Z,compressedTexSubImage3D:yt,scissor:Mt,viewport:zt,reset:qt}}function dx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Dt,h=new WeakMap,u,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,w){return f?new OffscreenCanvas(L,w):Jr("canvas")}function g(L,w,H){let Y=1,nt=Ot(L);if((nt.width>H||nt.height>H)&&(Y=H/Math.max(nt.width,nt.height)),Y<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Z=Math.floor(Y*nt.width),yt=Math.floor(Y*nt.height);u===void 0&&(u=m(Z,yt));let it=w?m(Z,yt):u;return it.width=Z,it.height=yt,it.getContext("2d").drawImage(L,0,0,Z,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+yt+")."),it}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function x(L){return L.generateMipmaps}function d(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(L,w,H,Y,nt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=w;if(w===i.RED&&(H===i.FLOAT&&(Z=i.R32F),H===i.HALF_FLOAT&&(Z=i.R16F),H===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.R8UI),H===i.UNSIGNED_SHORT&&(Z=i.R16UI),H===i.UNSIGNED_INT&&(Z=i.R32UI),H===i.BYTE&&(Z=i.R8I),H===i.SHORT&&(Z=i.R16I),H===i.INT&&(Z=i.R32I)),w===i.RG&&(H===i.FLOAT&&(Z=i.RG32F),H===i.HALF_FLOAT&&(Z=i.RG16F),H===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RG8UI),H===i.UNSIGNED_SHORT&&(Z=i.RG16UI),H===i.UNSIGNED_INT&&(Z=i.RG32UI),H===i.BYTE&&(Z=i.RG8I),H===i.SHORT&&(Z=i.RG16I),H===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),H===i.UNSIGNED_INT&&(Z=i.RGB32UI),H===i.BYTE&&(Z=i.RGB8I),H===i.SHORT&&(Z=i.RGB16I),H===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),H===i.UNSIGNED_INT&&(Z=i.RGBA32UI),H===i.BYTE&&(Z=i.RGBA8I),H===i.SHORT&&(Z=i.RGBA16I),H===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),w===i.RGBA){let yt=nt?Yr:ie.getTransfer(Y);H===i.FLOAT&&(Z=i.RGBA32F),H===i.HALF_FLOAT&&(Z=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Z=yt===ae?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(L,w){let H;return L?w===null||w===Zi||w===pr?H=i.DEPTH24_STENCIL8:w===Fn?H=i.DEPTH32F_STENCIL8:w===dr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zi||w===pr?H=i.DEPTH_COMPONENT24:w===Fn?H=i.DEPTH_COMPONENT32F:w===dr&&(H=i.DEPTH_COMPONENT16),H}function M(L,w){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==rn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function T(L){let w=L.target;w.removeEventListener("dispose",T),C(w),w.isVideoTexture&&h.delete(w)}function E(L){let w=L.target;w.removeEventListener("dispose",E),S(w)}function C(L){let w=n.get(L);if(w.__webglInit===void 0)return;let H=L.source,Y=p.get(H);if(Y){let nt=Y[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&_(L),Object.keys(Y).length===0&&p.delete(H)}n.remove(L)}function _(L){let w=n.get(L);i.deleteTexture(w.__webglTexture);let H=L.source,Y=p.get(H);delete Y[w.__cacheKey],a.memory.textures--}function S(L){let w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let nt=0;nt<w.__webglFramebuffer[Y].length;nt++)i.deleteFramebuffer(w.__webglFramebuffer[Y][nt]);else i.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)i.deleteFramebuffer(w.__webglFramebuffer[Y]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let H=L.textures;for(let Y=0,nt=H.length;Y<nt;Y++){let Z=n.get(H[Y]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(H[Y])}n.remove(L)}let U=0;function F(){U=0}function R(){let L=U;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),U+=1,L}function A(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function N(L,w){let H=n.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let Y=L.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,L,w);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+w)}function I(L,w){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){$(H,L,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+w)}function z(L,w){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){$(H,L,w);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+w)}function B(L,w){let H=n.get(L);if(L.version>0&&H.__version!==L.version){tt(H,L,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+w)}let k={[js]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[sa]:i.MIRRORED_REPEAT},q={[$e]:i.NEAREST,[Ju]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},J={[ju]:i.NEVER,[rf]:i.ALWAYS,[Qu]:i.LESS,[Wl]:i.LEQUAL,[tf]:i.EQUAL,[sf]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function ut(L,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===rn||w.magFilter===Ha||w.magFilter===uo||w.magFilter===Yi||w.minFilter===rn||w.minFilter===Ha||w.minFilter===uo||w.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,k[w.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,k[w.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,k[w.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,q[w.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,q[w.minFilter]),w.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,J[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$e||w.minFilter!==uo&&w.minFilter!==Yi||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function wt(L,w){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",T));let Y=w.source,nt=p.get(Y);nt===void 0&&(nt={},p.set(Y,nt));let Z=A(w);if(Z!==L.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),nt[Z].usedTimes++;let yt=nt[L.__cacheKey];yt!==void 0&&(nt[L.__cacheKey].usedTimes--,yt.usedTimes===0&&_(w)),L.__cacheKey=Z,L.__webglTexture=nt[Z].texture}return H}function It(L,w,H){return Math.floor(Math.floor(L/H)/w)}function Pt(L,w,H,Y){let Z=L.updateRanges;if(Z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,H,Y,w.data);else{Z.sort((ht,Mt)=>ht.start-Mt.start);let yt=0;for(let ht=1;ht<Z.length;ht++){let Mt=Z[yt],zt=Z[ht],Lt=Mt.start+Mt.count,Et=It(zt.start,w.width,4),qt=It(Mt.start,w.width,4);zt.start<=Lt+1&&Et===qt&&It(zt.start+zt.count-1,w.width,4)===Et?Mt.count=Math.max(Mt.count,zt.start+zt.count-Mt.start):(++yt,Z[yt]=zt)}Z.length=yt+1;let it=i.getParameter(i.UNPACK_ROW_LENGTH),Tt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ht=0,Mt=Z.length;ht<Mt;ht++){let zt=Z[ht],Lt=Math.floor(zt.start/4),Et=Math.ceil(zt.count/4),qt=Lt%w.width,V=Math.floor(Lt/w.width),dt=Et,bt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),e.texSubImage2D(i.TEXTURE_2D,0,qt,V,dt,bt,H,Y,w.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,it),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function $(L,w,H){let Y=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Y=i.TEXTURE_3D);let nt=wt(L,w),Z=w.source;e.bindTexture(Y,L.__webglTexture,i.TEXTURE0+H);let yt=n.get(Z);if(Z.version!==yt.__version||nt===!0){e.activeTexture(i.TEXTURE0+H);let it=ie.getPrimaries(ie.workingColorSpace),Tt=w.colorSpace===Ai?null:ie.getPrimaries(w.colorSpace),Ct=w.colorSpace===Ai||it===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let ht=g(w.image,!1,s.maxTextureSize);ht=Xt(w,ht);let Mt=r.convert(w.format,w.colorSpace),zt=r.convert(w.type),Lt=v(w.internalFormat,Mt,zt,w.colorSpace,w.isVideoTexture);ut(Y,w);let Et,qt=w.mipmaps,V=w.isVideoTexture!==!0,dt=yt.__version===void 0||nt===!0,bt=Z.dataReady,Ut=M(w,ht);if(w.isDepthTexture)Lt=y(w.format===mr,w.type),dt&&(V?e.texStorage2D(i.TEXTURE_2D,1,Lt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Lt,ht.width,ht.height,0,Mt,zt,null));else if(w.isDataTexture)if(qt.length>0){V&&dt&&e.texStorage2D(i.TEXTURE_2D,Ut,Lt,qt[0].width,qt[0].height);for(let xt=0,ot=qt.length;xt<ot;xt++)Et=qt[xt],V?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,Mt,zt,Et.data):e.texImage2D(i.TEXTURE_2D,xt,Lt,Et.width,Et.height,0,Mt,zt,Et.data);w.generateMipmaps=!1}else V?(dt&&e.texStorage2D(i.TEXTURE_2D,Ut,Lt,ht.width,ht.height),bt&&Pt(w,ht,Mt,zt)):e.texImage2D(i.TEXTURE_2D,0,Lt,ht.width,ht.height,0,Mt,zt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){V&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Lt,qt[0].width,qt[0].height,ht.depth);for(let xt=0,ot=qt.length;xt<ot;xt++)if(Et=qt[xt],w.format!==Sn)if(Mt!==null)if(V){if(bt)if(w.layerUpdates.size>0){let vt=jl(Et.width,Et.height,w.format,w.type);for(let Vt of w.layerUpdates){let ne=Et.data.subarray(Vt*vt/Et.data.BYTES_PER_ELEMENT,(Vt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Vt,Et.width,Et.height,1,Mt,ne)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,ht.depth,Mt,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Lt,Et.width,Et.height,ht.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Et.width,Et.height,ht.depth,Mt,zt,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Lt,Et.width,Et.height,ht.depth,0,Mt,zt,Et.data)}else{V&&dt&&e.texStorage2D(i.TEXTURE_2D,Ut,Lt,qt[0].width,qt[0].height);for(let xt=0,ot=qt.length;xt<ot;xt++)Et=qt[xt],w.format!==Sn?Mt!==null?V?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,Mt,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Lt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et.width,Et.height,Mt,zt,Et.data):e.texImage2D(i.TEXTURE_2D,xt,Lt,Et.width,Et.height,0,Mt,zt,Et.data)}else if(w.isDataArrayTexture)if(V){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ut,Lt,ht.width,ht.height,ht.depth),bt)if(w.layerUpdates.size>0){let xt=jl(ht.width,ht.height,w.format,w.type);for(let ot of w.layerUpdates){let vt=ht.data.subarray(ot*xt/ht.data.BYTES_PER_ELEMENT,(ot+1)*xt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,Mt,zt,vt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,zt,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,ht.width,ht.height,ht.depth,0,Mt,zt,ht.data);else if(w.isData3DTexture)V?(dt&&e.texStorage3D(i.TEXTURE_3D,Ut,Lt,ht.width,ht.height,ht.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,zt,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,ht.width,ht.height,ht.depth,0,Mt,zt,ht.data);else if(w.isFramebufferTexture){if(dt)if(V)e.texStorage2D(i.TEXTURE_2D,Ut,Lt,ht.width,ht.height);else{let xt=ht.width,ot=ht.height;for(let vt=0;vt<Ut;vt++)e.texImage2D(i.TEXTURE_2D,vt,Lt,xt,ot,0,Mt,zt,null),xt>>=1,ot>>=1}}else if(qt.length>0){if(V&&dt){let xt=Ot(qt[0]);e.texStorage2D(i.TEXTURE_2D,Ut,Lt,xt.width,xt.height)}for(let xt=0,ot=qt.length;xt<ot;xt++)Et=qt[xt],V?bt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Mt,zt,Et):e.texImage2D(i.TEXTURE_2D,xt,Lt,Mt,zt,Et);w.generateMipmaps=!1}else if(V){if(dt){let xt=Ot(ht);e.texStorage2D(i.TEXTURE_2D,Ut,Lt,xt.width,xt.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,zt,ht)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Mt,zt,ht);x(w)&&d(Y),yt.__version=Z.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function tt(L,w,H){if(w.image.length!==6)return;let Y=wt(L,w),nt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let Z=n.get(nt);if(nt.version!==Z.__version||Y===!0){e.activeTexture(i.TEXTURE0+H);let yt=ie.getPrimaries(ie.workingColorSpace),it=w.colorSpace===Ai?null:ie.getPrimaries(w.colorSpace),Tt=w.colorSpace===Ai||yt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Ct=w.isCompressedTexture||w.image[0].isCompressedTexture,ht=w.image[0]&&w.image[0].isDataTexture,Mt=[];for(let ot=0;ot<6;ot++)!Ct&&!ht?Mt[ot]=g(w.image[ot],!0,s.maxCubemapSize):Mt[ot]=ht?w.image[ot].image:w.image[ot],Mt[ot]=Xt(w,Mt[ot]);let zt=Mt[0],Lt=r.convert(w.format,w.colorSpace),Et=r.convert(w.type),qt=v(w.internalFormat,Lt,Et,w.colorSpace),V=w.isVideoTexture!==!0,dt=Z.__version===void 0||Y===!0,bt=nt.dataReady,Ut=M(w,zt);ut(i.TEXTURE_CUBE_MAP,w);let xt;if(Ct){V&&dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,qt,zt.width,zt.height);for(let ot=0;ot<6;ot++){xt=Mt[ot].mipmaps;for(let vt=0;vt<xt.length;vt++){let Vt=xt[vt];w.format!==Sn?Lt!==null?V?bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,Vt.width,Vt.height,Lt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,0,0,Vt.width,Vt.height,Lt,Et,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt,qt,Vt.width,Vt.height,0,Lt,Et,Vt.data)}}}else{if(xt=w.mipmaps,V&&dt){xt.length>0&&Ut++;let ot=Ot(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ut,qt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Mt[ot].width,Mt[ot].height,Lt,Et,Mt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,Mt[ot].width,Mt[ot].height,0,Lt,Et,Mt[ot].data);for(let vt=0;vt<xt.length;vt++){let ne=xt[vt].image[ot].image;V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,ne.width,ne.height,Lt,Et,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,qt,ne.width,ne.height,0,Lt,Et,ne.data)}}else{V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Lt,Et,Mt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,qt,Lt,Et,Mt[ot]);for(let vt=0;vt<xt.length;vt++){let Vt=xt[vt];V?bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,0,0,Lt,Et,Vt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,vt+1,qt,Lt,Et,Vt.image[ot])}}}x(w)&&d(i.TEXTURE_CUBE_MAP),Z.__version=nt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ft(L,w,H,Y,nt,Z){let yt=r.convert(H.format,H.colorSpace),it=r.convert(H.type),Tt=v(H.internalFormat,yt,it,H.colorSpace),Ct=n.get(w),ht=n.get(H);if(ht.__renderTarget=w,!Ct.__hasExternalTextures){let Mt=Math.max(1,w.width>>Z),zt=Math.max(1,w.height>>Z);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,Tt,Mt,zt,w.depth,0,yt,it,null):e.texImage2D(nt,Z,Tt,Mt,zt,0,yt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,nt,ht.__webglTexture,0,gt(w)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,nt,ht.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(L,w,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),w.depthBuffer){let Y=w.depthTexture,nt=Y&&Y.isDepthTexture?Y.type:null,Z=y(w.stencilBuffer,nt),yt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=gt(w);ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,Z,w.width,w.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,L)}else{let Y=w.textures;for(let nt=0;nt<Y.length;nt++){let Z=Y[nt],yt=r.convert(Z.format,Z.colorSpace),it=r.convert(Z.type),Tt=v(Z.internalFormat,yt,it,Z.colorSpace),Ct=gt(w);H&&ct(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Tt,w.width,w.height):ct(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Tt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(w.depthTexture);Y.__renderTarget=w,(!Y.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let nt=Y.__webglTexture,Z=gt(w);if(w.depthTexture.format===Qs)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(w.depthTexture.format===mr)ct(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function G(L){let w=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let Y=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Y){let nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Y.removeEventListener("dispose",nt)};Y.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=Y}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=L.texture.mipmaps;Y&&Y.length>0?mt(w.__webglFramebuffer[0],L):mt(w.__webglFramebuffer,L)}else if(H){w.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[Y]),w.__webglDepthbuffer[Y]===void 0)w.__webglDepthbuffer[Y]=i.createRenderbuffer(),pt(w.__webglDepthbuffer[Y],L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}else{let Y=L.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),pt(w.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(L,w,H){let Y=n.get(L);w!==void 0&&ft(Y.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&G(L)}function D(L){let w=L.texture,H=n.get(L),Y=n.get(w);L.addEventListener("dispose",E);let nt=L.textures,Z=L.isWebGLCubeRenderTarget===!0,yt=nt.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=w.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let it=0;it<6;it++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[it]=[];for(let Tt=0;Tt<w.mipmaps.length;Tt++)H.__webglFramebuffer[it][Tt]=i.createFramebuffer()}else H.__webglFramebuffer[it]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let it=0;it<w.mipmaps.length;it++)H.__webglFramebuffer[it]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(yt)for(let it=0,Tt=nt.length;it<Tt;it++){let Ct=n.get(nt[it]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ct(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let it=0;it<nt.length;it++){let Tt=nt[it];H.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[it]);let Ct=r.convert(Tt.format,Tt.colorSpace),ht=r.convert(Tt.type),Mt=v(Tt.internalFormat,Ct,ht,Tt.colorSpace,L.isXRRenderTarget===!0),zt=gt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Mt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,H.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),ut(i.TEXTURE_CUBE_MAP,w);for(let it=0;it<6;it++)if(w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)ft(H.__webglFramebuffer[it][Tt],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Tt);else ft(H.__webglFramebuffer[it],L,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);x(w)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let it=0,Tt=nt.length;it<Tt;it++){let Ct=nt[it],ht=n.get(Ct),Mt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Mt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Mt,ht.__webglTexture),ut(Mt,Ct),ft(H.__webglFramebuffer,L,Ct,i.COLOR_ATTACHMENT0+it,Mt,0),x(Ct)&&d(Mt)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,Y.__webglTexture),ut(it,w),w.mipmaps&&w.mipmaps.length>0)for(let Tt=0;Tt<w.mipmaps.length;Tt++)ft(H.__webglFramebuffer[Tt],L,w,i.COLOR_ATTACHMENT0,it,Tt);else ft(H.__webglFramebuffer,L,w,i.COLOR_ATTACHMENT0,it,0);x(w)&&d(it),e.unbindTexture()}L.depthBuffer&&G(L)}function at(L){let w=L.textures;for(let H=0,Y=w.length;H<Y;H++){let nt=w[H];if(x(nt)){let Z=b(L),yt=n.get(nt).__webglTexture;e.bindTexture(Z,yt),d(Z),e.unbindTexture()}}}let et=[],Q=[];function lt(L){if(L.samples>0){if(ct(L)===!1){let w=L.textures,H=L.width,Y=L.height,nt=i.COLOR_BUFFER_BIT,Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(L),it=w.length>1;if(it)for(let Ct=0;Ct<w.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer);let Tt=L.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ct=0;Ct<w.length;Ct++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Ct]);let ht=n.get(w[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,H,Y,0,0,H,Y,nt,i.NEAREST),c===!0&&(et.length=0,Q.length=0,et.push(i.COLOR_ATTACHMENT0+Ct),L.depthBuffer&&L.resolveDepthBuffer===!1&&(et.push(Z),Q.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Ct=0;Ct<w.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Ct]);let ht=n.get(w[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let w=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function gt(L){return Math.min(s.maxSamples,L.samples)}function ct(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function St(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Xt(L,w){let H=L.colorSpace,Y=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==os&&H!==Ai&&(ie.getTransfer(H)===ae?(Y!==Sn||nt!==bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=F,this.setTexture2D=N,this.setTexture2DArray=I,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=rt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=G,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ct}function px(i,t){function e(n,s=Ai){let r,a=ie.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===Wa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===Ol)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===ci)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===mr)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===Ya)return i.RED_INTEGER;if(n===Gl)return i.RG;if(n===Za)return i.RG_INTEGER;if(n===Ja)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$a||n===Ka||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tc||n===ec||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===tc||n===ec)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===fc||n===dc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===bc||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var mx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gx=`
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

}`,uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:mx,fragmentShader:gx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,p=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new uh,d={},b=e.getContextAttributes(),v=null,y=null,M=[],T=[],E=new Dt,C=null,_=new Ie;_.viewport=new jt;let S=new Ie;S.viewport=new jt;let U=[_,S],F=new La,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=M[$];return tt===void 0&&(tt=new sr,M[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=M[$];return tt===void 0&&(tt=new sr,M[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=M[$];return tt===void 0&&(tt=new sr,M[$]=tt),tt.getHandSpace()};function N($){let tt=T.indexOf($.inputSource);if(tt===-1)return;let ft=M[tt];ft!==void 0&&(ft.update($.inputSource,$.frame,l||a),ft.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",z);for(let $=0;$<M.length;$++){let tt=T[$];tt!==null&&(T[$]=null,M[$].disconnect(tt))}R=null,A=null,x.reset();for(let $ in d)delete d[$];t.setRenderTarget(v),f=null,p=null,u=null,s=null,y=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",I),s.addEventListener("inputsourceschange",z),b.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ft=null,pt=null,mt=null;b.depth&&(mt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=b.stencil?mr:Qs,pt=b.stencil?pr:Zi);let G={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(G),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new un(p.textureWidth,p.textureHeight,{format:Sn,type:bn,depthTexture:new ms(p.textureWidth,p.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ft={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,ft),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new un(f.framebufferWidth,f.framebufferHeight,{format:Sn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z($){for(let tt=0;tt<$.removed.length;tt++){let ft=$.removed[tt],pt=T.indexOf(ft);pt>=0&&(T[pt]=null,M[pt].disconnect(ft))}for(let tt=0;tt<$.added.length;tt++){let ft=$.added[tt],pt=T.indexOf(ft);if(pt===-1){for(let G=0;G<M.length;G++)if(G>=T.length){T.push(ft),pt=G;break}else if(T[G]===null){T[G]=ft,pt=G;break}if(pt===-1)break}let mt=M[pt];mt&&mt.connect(ft)}}let B=new O,k=new O;function q($,tt,ft){B.setFromMatrixPosition(tt.matrixWorld),k.setFromMatrixPosition(ft.matrixWorld);let pt=B.distanceTo(k),mt=tt.projectionMatrix.elements,G=ft.projectionMatrix.elements,rt=mt[14]/(mt[10]-1),D=mt[14]/(mt[10]+1),at=(mt[9]+1)/mt[5],et=(mt[9]-1)/mt[5],Q=(mt[8]-1)/mt[0],lt=(G[8]+1)/G[0],gt=rt*Q,ct=rt*lt,St=pt/(-Q+lt),Xt=St*-Q;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Xt),$.translateZ(St),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),mt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ot=rt+St,L=D+St,w=gt-Xt,H=ct+(pt-Xt),Y=at*D/L*Ot,nt=et*D/L*Ot;$.projectionMatrix.makePerspective(w,H,Y,nt,Ot,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,ft=$.far;x.texture!==null&&(x.depthNear>0&&(tt=x.depthNear),x.depthFar>0&&(ft=x.depthFar)),F.near=S.near=_.near=tt,F.far=S.far=_.far=ft,(R!==F.near||A!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),R=F.near,A=F.far),F.layers.mask=$.layers.mask|6,_.layers.mask=F.layers.mask&3,S.layers.mask=F.layers.mask&5;let pt=$.parent,mt=F.cameras;J(F,pt);for(let G=0;G<mt.length;G++)J(mt[G],pt);mt.length===2?q(F,_,S):F.projectionMatrix.copy(_.projectionMatrix),ut($,F,pt)};function ut($,tt,ft){ft===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(ft.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=tr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(F)},this.getCameraTexture=function($){return d[$]};let wt=null;function It($,tt){if(h=tt.getViewerPose(l||a),m=tt,h!==null){let ft=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let pt=!1;ft.length!==F.cameras.length&&(F.cameras.length=0,pt=!0);for(let D=0;D<ft.length;D++){let at=ft[D],et=null;if(f!==null)et=f.getViewport(at);else{let lt=u.getViewSubImage(p,at);et=lt.viewport,D===0&&(t.setRenderTargetTextures(y,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(y))}let Q=U[D];Q===void 0&&(Q=new Ie,Q.layers.enable(D),Q.viewport=new jt,U[D]=Q),Q.matrix.fromArray(at.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(at.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(et.x,et.y,et.width,et.height),D===0&&(F.matrix.copy(Q.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),pt===!0&&F.cameras.push(Q)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let D=u.getDepthInformation(ft[0]);D&&D.isValid&&D.texture&&x.init(D,s.renderState)}if(mt&&mt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let D=0;D<ft.length;D++){let at=ft[D].camera;if(at){let et=d[at];et||(et=new no,d[at]=et);let Q=u.getCameraImage(at);et.sourceTexture=Q}}}}for(let ft=0;ft<M.length;ft++){let pt=T[ft],mt=M[ft];pt!==null&&mt!==void 0&&mt.update(pt,tt,l||a)}wt&&wt($,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Pt=new Uf;Pt.setAnimationLoop(It),this.setAnimationLoop=function($){wt=$},this.dispose=function(){}}},Ss=new fn,xx=new Zt;function _x(i,t){function e(x,d){x.matrixAutoUpdate===!0&&x.updateMatrix(),d.value.copy(x.matrix)}function n(x,d){d.color.getRGB(x.fogColor.value,Zl(i)),d.isFog?(x.fogNear.value=d.near,x.fogFar.value=d.far):d.isFogExp2&&(x.fogDensity.value=d.density)}function s(x,d,b,v,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(x,d):d.isMeshToonMaterial?(r(x,d),u(x,d)):d.isMeshPhongMaterial?(r(x,d),h(x,d)):d.isMeshStandardMaterial?(r(x,d),p(x,d),d.isMeshPhysicalMaterial&&f(x,d,y)):d.isMeshMatcapMaterial?(r(x,d),m(x,d)):d.isMeshDepthMaterial?r(x,d):d.isMeshDistanceMaterial?(r(x,d),g(x,d)):d.isMeshNormalMaterial?r(x,d):d.isLineBasicMaterial?(a(x,d),d.isLineDashedMaterial&&o(x,d)):d.isPointsMaterial?c(x,d,b,v):d.isSpriteMaterial?l(x,d):d.isShadowMaterial?(x.color.value.copy(d.color),x.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(x,d){x.opacity.value=d.opacity,d.color&&x.diffuse.value.copy(d.color),d.emissive&&x.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.bumpMap&&(x.bumpMap.value=d.bumpMap,e(d.bumpMap,x.bumpMapTransform),x.bumpScale.value=d.bumpScale,d.side===Ge&&(x.bumpScale.value*=-1)),d.normalMap&&(x.normalMap.value=d.normalMap,e(d.normalMap,x.normalMapTransform),x.normalScale.value.copy(d.normalScale),d.side===Ge&&x.normalScale.value.negate()),d.displacementMap&&(x.displacementMap.value=d.displacementMap,e(d.displacementMap,x.displacementMapTransform),x.displacementScale.value=d.displacementScale,x.displacementBias.value=d.displacementBias),d.emissiveMap&&(x.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,x.emissiveMapTransform)),d.specularMap&&(x.specularMap.value=d.specularMap,e(d.specularMap,x.specularMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest);let b=t.get(d),v=b.envMap,y=b.envMapRotation;v&&(x.envMap.value=v,Ss.copy(y),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),x.envMapRotation.value.setFromMatrix4(xx.makeRotationFromEuler(Ss)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=d.reflectivity,x.ior.value=d.ior,x.refractionRatio.value=d.refractionRatio),d.lightMap&&(x.lightMap.value=d.lightMap,x.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,x.lightMapTransform)),d.aoMap&&(x.aoMap.value=d.aoMap,x.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,x.aoMapTransform))}function a(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform))}function o(x,d){x.dashSize.value=d.dashSize,x.totalSize.value=d.dashSize+d.gapSize,x.scale.value=d.scale}function c(x,d,b,v){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.size.value=d.size*b,x.scale.value=v*.5,d.map&&(x.map.value=d.map,e(d.map,x.uvTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function l(x,d){x.diffuse.value.copy(d.color),x.opacity.value=d.opacity,x.rotation.value=d.rotation,d.map&&(x.map.value=d.map,e(d.map,x.mapTransform)),d.alphaMap&&(x.alphaMap.value=d.alphaMap,e(d.alphaMap,x.alphaMapTransform)),d.alphaTest>0&&(x.alphaTest.value=d.alphaTest)}function h(x,d){x.specular.value.copy(d.specular),x.shininess.value=Math.max(d.shininess,1e-4)}function u(x,d){d.gradientMap&&(x.gradientMap.value=d.gradientMap)}function p(x,d){x.metalness.value=d.metalness,d.metalnessMap&&(x.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,x.metalnessMapTransform)),x.roughness.value=d.roughness,d.roughnessMap&&(x.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,x.roughnessMapTransform)),d.envMap&&(x.envMapIntensity.value=d.envMapIntensity)}function f(x,d,b){x.ior.value=d.ior,d.sheen>0&&(x.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),x.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(x.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,x.sheenColorMapTransform)),d.sheenRoughnessMap&&(x.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,x.sheenRoughnessMapTransform))),d.clearcoat>0&&(x.clearcoat.value=d.clearcoat,x.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(x.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,x.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(x.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ge&&x.clearcoatNormalScale.value.negate())),d.dispersion>0&&(x.dispersion.value=d.dispersion),d.iridescence>0&&(x.iridescence.value=d.iridescence,x.iridescenceIOR.value=d.iridescenceIOR,x.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(x.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,x.iridescenceMapTransform)),d.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),d.transmission>0&&(x.transmission.value=d.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(x.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,x.transmissionMapTransform)),x.thickness.value=d.thickness,d.thicknessMap&&(x.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=d.attenuationDistance,x.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(x.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(x.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=d.specularIntensity,x.specularColor.value.copy(d.specularColor),d.specularColorMap&&(x.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,x.specularColorMapTransform)),d.specularIntensityMap&&(x.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,d){d.matcap&&(x.matcap.value=d.matcap)}function g(x,d){let b=t.get(d).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,v){let y=v.program;n.uniformBlockBinding(b,y)}function l(b,v){let y=s[b.id];y===void 0&&(m(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",x));let M=v.program;n.updateUBOMapping(b,M);let T=t.render.frame;r[b.id]!==T&&(p(b),r[b.id]=T)}function h(b){let v=u();b.__bindingPointIndex=v;let y=i.createBuffer(),M=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let v=s[b.id],y=b.uniforms,M=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,E=y.length;T<E;T++){let C=Array.isArray(y[T])?y[T]:[y[T]];for(let _=0,S=C.length;_<S;_++){let U=C[_];if(f(U,T,_,M)===!0){let F=U.__offset,R=Array.isArray(U.value)?U.value:[U.value],A=0;for(let N=0;N<R.length;N++){let I=R[N],z=g(I);typeof I=="number"||typeof I=="boolean"?(U.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,F+A,U.__data)):I.isMatrix3?(U.__data[0]=I.elements[0],U.__data[1]=I.elements[1],U.__data[2]=I.elements[2],U.__data[3]=0,U.__data[4]=I.elements[3],U.__data[5]=I.elements[4],U.__data[6]=I.elements[5],U.__data[7]=0,U.__data[8]=I.elements[6],U.__data[9]=I.elements[7],U.__data[10]=I.elements[8],U.__data[11]=0):(I.toArray(U.__data,A),A+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(b,v,y,M){let T=b.value,E=v+"_"+y;if(M[E]===void 0)return typeof T=="number"||typeof T=="boolean"?M[E]=T:M[E]=T.clone(),!0;{let C=M[E];if(typeof T=="number"||typeof T=="boolean"){if(C!==T)return M[E]=T,!0}else if(C.equals(T)===!1)return C.copy(T),!0}return!1}function m(b){let v=b.uniforms,y=0,M=16;for(let E=0,C=v.length;E<C;E++){let _=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,U=_.length;S<U;S++){let F=_[S],R=Array.isArray(F.value)?F.value:[F.value];for(let A=0,N=R.length;A<N;A++){let I=R[A],z=g(I),B=y%M,k=B%z.boundary,q=B+k;y+=k,q!==0&&M-q<z.storage&&(y+=M-q),F.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=z.storage}}}let T=y%M;return T>0&&(y+=M-T),b.__size=y,b.__cache={},this}function g(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function x(b){let v=b.target;v.removeEventListener("dispose",x);let y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function d(){for(let b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Pc=class{constructor(t={}){let{canvas:e=of(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,d=null,b=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=ze;let T=0,E=0,C=null,_=-1,S=null,U=new jt,F=new jt,R=null,A=new Bt(0),N=0,I=e.width,z=e.height,B=1,k=null,q=null,J=new jt(0,0,I,z),ut=new jt(0,0,I,z),wt=!1,It=new ar,Pt=!1,$=!1,tt=new Zt,ft=new O,pt=new jt,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},G=!1;function rt(){return C===null?B:1}let D=n;function at(P,W){return e.getContext(P,W)}try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",xt,!1),D===null){let W="webgl2";if(D=at(W,P),D===null)throw at(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let et,Q,lt,gt,ct,St,Xt,Ot,L,w,H,Y,nt,Z,yt,it,Tt,Ct,ht,Mt,zt,Lt,Et,qt;function V(){et=new Bg(D),et.init(),Lt=new px(D,et),Q=new Ig(D,et,t,Lt),lt=new fx(D,et),Q.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),gt=new zg(D),ct=new Q1,St=new dx(D,et,lt,ct,Q,Lt,gt),Xt=new Lg(y),Ot=new Fg(y),L=new qp(D),Et=new Cg(D,L),w=new Og(D,L,gt,Et),H=new Hg(D,w,L,gt),ht=new Vg(D,Q,St),it=new Pg(ct),Y=new j1(y,Xt,Ot,et,Q,Et,it),nt=new _x(y,ct),Z=new ex,yt=new ax(et),Ct=new Ag(y,Xt,Ot,lt,H,f,c),Tt=new hx(y,H,Q),qt=new vx(D,gt,Q,lt),Mt=new Rg(D,et,gt),zt=new kg(D,et,gt),gt.programs=Y.programs,y.capabilities=Q,y.extensions=et,y.properties=ct,y.renderLists=Z,y.shadowMap=Tt,y.state=lt,y.info=gt}V();let dt=new fh(y,D);this.xr=dt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let P=et.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=et.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(P){P!==void 0&&(B=P,this.setSize(I,z,!1))},this.getSize=function(P){return P.set(I,z)},this.setSize=function(P,W,K=!0){if(dt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=P,z=W,e.width=Math.floor(P*B),e.height=Math.floor(W*B),K===!0&&(e.style.width=P+"px",e.style.height=W+"px"),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(I*B,z*B).floor()},this.setDrawingBufferSize=function(P,W,K){I=P,z=W,B=K,e.width=Math.floor(P*K),e.height=Math.floor(W*K),this.setViewport(0,0,P,W)},this.getCurrentViewport=function(P){return P.copy(U)},this.getViewport=function(P){return P.copy(J)},this.setViewport=function(P,W,K,j){P.isVector4?J.set(P.x,P.y,P.z,P.w):J.set(P,W,K,j),lt.viewport(U.copy(J).multiplyScalar(B).round())},this.getScissor=function(P){return P.copy(ut)},this.setScissor=function(P,W,K,j){P.isVector4?ut.set(P.x,P.y,P.z,P.w):ut.set(P,W,K,j),lt.scissor(F.copy(ut).multiplyScalar(B).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(P){lt.setScissorTest(wt=P)},this.setOpaqueSort=function(P){k=P},this.setTransparentSort=function(P){q=P},this.getClearColor=function(P){return P.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,K=!0){let j=0;if(P){let X=!1;if(C!==null){let _t=C.texture.format;X=_t===Ja||_t===Za||_t===Ya}if(X){let _t=C.texture.type,Rt=_t===bn||_t===Zi||_t===dr||_t===pr||_t===Wa||_t===Xa,Ft=Ct.getClearColor(),Nt=Ct.getClearAlpha(),Wt=Ft.r,Yt=Ft.g,Ht=Ft.b;Rt?(m[0]=Wt,m[1]=Yt,m[2]=Ht,m[3]=Nt,D.clearBufferuiv(D.COLOR,0,m)):(g[0]=Wt,g[1]=Yt,g[2]=Ht,g[3]=Nt,D.clearBufferiv(D.COLOR,0,g))}else j|=D.COLOR_BUFFER_BIT}W&&(j|=D.DEPTH_BUFFER_BIT),K&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ct.dispose(),Z.dispose(),yt.dispose(),ct.dispose(),Xt.dispose(),Ot.dispose(),H.dispose(),Et.dispose(),qt.dispose(),Y.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",on),dt.removeEventListener("sessionend",Li),an.stop()};function bt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let P=gt.autoReset,W=Tt.enabled,K=Tt.autoUpdate,j=Tt.needsUpdate,X=Tt.type;V(),gt.autoReset=P,Tt.enabled=W,Tt.autoUpdate=K,Tt.needsUpdate=j,Tt.type=X}function xt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ot(P){let W=P.target;W.removeEventListener("dispose",ot),vt(W)}function vt(P){Vt(P),ct.remove(P)}function Vt(P){let W=ct.get(P).programs;W!==void 0&&(W.forEach(function(K){Y.releaseProgram(K)}),P.isShaderMaterial&&Y.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,K,j,X,_t){W===null&&(W=mt);let Rt=X.isMesh&&X.matrixWorld.determinant()<0,Ft=Cr(P,W,K,j,X);lt.setMaterial(j,Rt);let Nt=K.index,Wt=1;if(j.wireframe===!0){if(Nt=w.getWireframeAttribute(K),Nt===void 0)return;Wt=2}let Yt=K.drawRange,Ht=K.attributes.position,te=Yt.start*Wt,le=(Yt.start+Yt.count)*Wt;_t!==null&&(te=Math.max(te,_t.start*Wt),le=Math.min(le,(_t.start+_t.count)*Wt)),Nt!==null?(te=Math.max(te,0),le=Math.min(le,Nt.count)):Ht!=null&&(te=Math.max(te,0),le=Math.min(le,Ht.count));let Se=le-te;if(Se<0||Se===1/0)return;Et.setup(X,j,Ft,K,Nt);let me,ue=Mt;if(Nt!==null&&(me=L.get(Nt),ue=zt,ue.setIndex(me)),X.isMesh)j.wireframe===!0?(lt.setLineWidth(j.wireframeLinewidth*rt()),ue.setMode(D.LINES)):ue.setMode(D.TRIANGLES);else if(X.isLine){let Gt=j.linewidth;Gt===void 0&&(Gt=1),lt.setLineWidth(Gt*rt()),X.isLineSegments?ue.setMode(D.LINES):X.isLineLoop?ue.setMode(D.LINE_LOOP):ue.setMode(D.LINE_STRIP)}else X.isPoints?ue.setMode(D.POINTS):X.isSprite&&ue.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)er("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ue.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Gt=X._multiDrawStarts,ve=X._multiDrawCounts,se=X._multiDrawCount,mn=Nt?L.get(Nt).bytesPerElement:1,Ls=ct.get(j).currentProgram.getUniforms();for(let gn=0;gn<se;gn++)Ls.setValue(D,"_gl_DrawID",gn),ue.render(Gt[gn]/mn,ve[gn])}else if(X.isInstancedMesh)ue.renderInstances(te,Se,X.count);else if(K.isInstancedBufferGeometry){let Gt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,ve=Math.min(K.instanceCount,Gt);ue.renderInstances(te,Se,ve)}else ue.render(te,Se)};function ne(P,W,K){P.transparent===!0&&P.side===Ce&&P.forceSinglePass===!1?(P.side=Ge,P.needsUpdate=!0,pn(P,W,K),P.side=yn,P.needsUpdate=!0,pn(P,W,K),P.side=Ce):pn(P,W,K)}this.compile=function(P,W,K=null){K===null&&(K=P),d=yt.get(K),d.init(W),v.push(d),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),P!==K&&P.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let j=new Set;return P.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let Rt=0;Rt<_t.length;Rt++){let Ft=_t[Rt];ne(Ft,K,X),j.add(Ft)}else ne(_t,K,X),j.add(_t)}),d=v.pop(),j},this.compileAsync=function(P,W,K=null){let j=this.compile(P,W,K);return new Promise(X=>{function _t(){if(j.forEach(function(Rt){ct.get(Rt).currentProgram.isReady()&&j.delete(Rt)}),j.size===0){X(P);return}setTimeout(_t,10)}et.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Kt=null;function Ye(P){Kt&&Kt(P)}function on(){an.stop()}function Li(){an.start()}let an=new Uf;an.setAnimationLoop(Ye),typeof self<"u"&&an.setContext(self),this.setAnimationLoop=function(P){Kt=P,dt.setAnimationLoop(P),P===null?an.stop():an.start()},dt.addEventListener("sessionstart",on),dt.addEventListener("sessionend",Li),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(W),W=dt.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,W,C),d=yt.get(P,v.length),d.init(W),v.push(d),tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),It.setFromProjectionMatrix(tt,qn,W.reversedDepth),$=this.localClippingEnabled,Pt=it.init(this.clippingPlanes,$),x=Z.get(P,b.length),x.init(),b.push(x),dt.enabled===!0&&dt.isPresenting===!0){let _t=y.xr.getDepthSensingMesh();_t!==null&&ei(_t,W,-1/0,y.sortObjects)}ei(P,W,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(k,q),G=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,G&&Ct.addToRenderList(x,P),this.info.render.frame++,Pt===!0&&it.beginShadows();let K=d.state.shadowsArray;Tt.render(K,P,W),Pt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=x.opaque,X=x.transmissive;if(d.setupLights(),W.isArrayCamera){let _t=W.cameras;if(X.length>0)for(let Rt=0,Ft=_t.length;Rt<Ft;Rt++){let Nt=_t[Rt];ni(j,X,P,Nt)}G&&Ct.render(P);for(let Rt=0,Ft=_t.length;Rt<Ft;Rt++){let Nt=_t[Rt];fi(x,P,Nt,Nt.viewport)}}else X.length>0&&ni(j,X,P,W),G&&Ct.render(P),fi(x,P,W);C!==null&&E===0&&(St.updateMultisampleRenderTarget(C),St.updateRenderTargetMipmap(C)),P.isScene===!0&&P.onAfterRender(y,P,W),Et.resetDefaultState(),_=-1,S=null,v.pop(),v.length>0?(d=v[v.length-1],Pt===!0&&it.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function ei(P,W,K,j){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)K=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)d.pushLight(P),P.castShadow&&d.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||It.intersectsSprite(P)){j&&pt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(tt);let Rt=H.update(P),Ft=P.material;Ft.visible&&x.push(P,Rt,Ft,K,pt.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||It.intersectsObject(P))){let Rt=H.update(P),Ft=P.material;if(j&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),pt.copy(P.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),pt.copy(Rt.boundingSphere.center)),pt.applyMatrix4(P.matrixWorld).applyMatrix4(tt)),Array.isArray(Ft)){let Nt=Rt.groups;for(let Wt=0,Yt=Nt.length;Wt<Yt;Wt++){let Ht=Nt[Wt],te=Ft[Ht.materialIndex];te&&te.visible&&x.push(P,Rt,te,K,pt.z,Ht)}}else Ft.visible&&x.push(P,Rt,Ft,K,pt.z,null)}}let _t=P.children;for(let Rt=0,Ft=_t.length;Rt<Ft;Rt++)ei(_t[Rt],W,K,j)}function fi(P,W,K,j){let X=P.opaque,_t=P.transmissive,Rt=P.transparent;d.setupLightsView(K),Pt===!0&&it.setGlobalState(y.clippingPlanes,K),j&&lt.viewport(U.copy(j)),X.length>0&&Vn(X,W,K),_t.length>0&&Vn(_t,W,K),Rt.length>0&&Vn(Rt,W,K),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function ni(P,W,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[j.id]===void 0&&(d.state.transmissionRenderTarget[j.id]=new un(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?ci:bn,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let _t=d.state.transmissionRenderTarget[j.id],Rt=j.viewport||U;_t.setSize(Rt.z*y.transmissionResolutionScale,Rt.w*y.transmissionResolutionScale);let Ft=y.getRenderTarget(),Nt=y.getActiveCubeFace(),Wt=y.getActiveMipmapLevel();y.setRenderTarget(_t),y.getClearColor(A),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear(),G&&Ct.render(K);let Yt=y.toneMapping;y.toneMapping=Ei;let Ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),d.setupLightsView(j),Pt===!0&&it.setGlobalState(y.clippingPlanes,j),Vn(P,K,j),St.updateMultisampleRenderTarget(_t),St.updateRenderTargetMipmap(_t),et.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let le=0,Se=W.length;le<Se;le++){let me=W[le],ue=me.object,Gt=me.geometry,ve=me.material,se=me.group;if(ve.side===Ce&&ue.layers.test(j.layers)){let mn=ve.side;ve.side=Ge,ve.needsUpdate=!0,di(ue,K,j,Gt,ve,se),ve.side=mn,ve.needsUpdate=!0,te=!0}}te===!0&&(St.updateMultisampleRenderTarget(_t),St.updateRenderTargetMipmap(_t))}y.setRenderTarget(Ft,Nt,Wt),y.setClearColor(A,N),Ht!==void 0&&(j.viewport=Ht),y.toneMapping=Yt}function Vn(P,W,K){let j=W.isScene===!0?W.overrideMaterial:null;for(let X=0,_t=P.length;X<_t;X++){let Rt=P[X],Ft=Rt.object,Nt=Rt.geometry,Wt=Rt.group,Yt=Rt.material;Yt.allowOverride===!0&&j!==null&&(Yt=j),Ft.layers.test(K.layers)&&di(Ft,W,K,Nt,Yt,Wt)}}function di(P,W,K,j,X,_t){P.onBeforeRender(y,W,K,j,X,_t),P.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),X.onBeforeRender(y,W,K,j,P,_t),X.transparent===!0&&X.side===Ce&&X.forceSinglePass===!1?(X.side=Ge,X.needsUpdate=!0,y.renderBufferDirect(K,W,j,X,P,_t),X.side=yn,X.needsUpdate=!0,y.renderBufferDirect(K,W,j,X,P,_t),X.side=Ce):y.renderBufferDirect(K,W,j,X,P,_t),P.onAfterRender(y,W,K,j,X,_t)}function pn(P,W,K){W.isScene!==!0&&(W=mt);let j=ct.get(P),X=d.state.lights,_t=d.state.shadowsArray,Rt=X.state.version,Ft=Y.getParameters(P,X.state,_t,W,K),Nt=Y.getProgramCacheKey(Ft),Wt=j.programs;j.environment=P.isMeshStandardMaterial?W.environment:null,j.fog=W.fog,j.envMap=(P.isMeshStandardMaterial?Ot:Xt).get(P.envMap||j.environment),j.envMapRotation=j.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,Wt===void 0&&(P.addEventListener("dispose",ot),Wt=new Map,j.programs=Wt);let Yt=Wt.get(Nt);if(Yt!==void 0){if(j.currentProgram===Yt&&j.lightsStateVersion===Rt)return Ui(P,Ft),Yt}else Ft.uniforms=Y.getUniforms(P),P.onBeforeCompile(Ft,y),Yt=Y.acquireProgram(Ft,Nt),Wt.set(Nt,Yt),j.uniforms=Ft.uniforms;let Ht=j.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ht.clippingPlanes=it.uniform),Ui(P,Ft),j.needsLights=Eo(P),j.lightsStateVersion=Rt,j.needsLights&&(Ht.ambientLightColor.value=X.state.ambient,Ht.lightProbe.value=X.state.probe,Ht.directionalLights.value=X.state.directional,Ht.directionalLightShadows.value=X.state.directionalShadow,Ht.spotLights.value=X.state.spot,Ht.spotLightShadows.value=X.state.spotShadow,Ht.rectAreaLights.value=X.state.rectArea,Ht.ltc_1.value=X.state.rectAreaLTC1,Ht.ltc_2.value=X.state.rectAreaLTC2,Ht.pointLights.value=X.state.point,Ht.pointLightShadows.value=X.state.pointShadow,Ht.hemisphereLights.value=X.state.hemi,Ht.directionalShadowMap.value=X.state.directionalShadowMap,Ht.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ht.spotShadowMap.value=X.state.spotShadowMap,Ht.spotLightMatrix.value=X.state.spotLightMatrix,Ht.spotLightMap.value=X.state.spotLightMap,Ht.pointShadowMap.value=X.state.pointShadowMap,Ht.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=Yt,j.uniformsList=null,Yt}function Di(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=_r.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Ui(P,W){let K=ct.get(P);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function Cr(P,W,K,j,X){W.isScene!==!0&&(W=mt),St.resetTextureUnits();let _t=W.fog,Rt=j.isMeshStandardMaterial?W.environment:null,Ft=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:os,Nt=(j.isMeshStandardMaterial?Ot:Xt).get(j.envMap||Rt),Wt=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Yt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ht=!!K.morphAttributes.position,te=!!K.morphAttributes.normal,le=!!K.morphAttributes.color,Se=Ei;j.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Se=y.toneMapping);let me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ue=me!==void 0?me.length:0,Gt=ct.get(j),ve=d.state.lights;if(Pt===!0&&($===!0||P!==S)){let en=P===S&&j.id===_;it.setState(j,P,en)}let se=!1;j.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==ve.state.version||Gt.outputColorSpace!==Ft||X.isBatchedMesh&&Gt.batching===!1||!X.isBatchedMesh&&Gt.batching===!0||X.isBatchedMesh&&Gt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Gt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Gt.instancing===!1||!X.isInstancedMesh&&Gt.instancing===!0||X.isSkinnedMesh&&Gt.skinning===!1||!X.isSkinnedMesh&&Gt.skinning===!0||X.isInstancedMesh&&Gt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Gt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Gt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Gt.instancingMorph===!1&&X.morphTexture!==null||Gt.envMap!==Nt||j.fog===!0&&Gt.fog!==_t||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==it.numPlanes||Gt.numIntersection!==it.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Yt||Gt.morphTargets!==Ht||Gt.morphNormals!==te||Gt.morphColors!==le||Gt.toneMapping!==Se||Gt.morphTargetsCount!==ue)&&(se=!0):(se=!0,Gt.__version=j.version);let mn=Gt.currentProgram;se===!0&&(mn=pn(j,W,X));let Ls=!1,gn=!1,Ir=!1,ye=mn.getUniforms(),An=Gt.uniforms;if(lt.useProgram(mn.program)&&(Ls=!0,gn=!0,Ir=!0),j.id!==_&&(_=j.id,gn=!0),Ls||S!==P){lt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ye.setValue(D,"projectionMatrix",P.projectionMatrix),ye.setValue(D,"viewMatrix",P.matrixWorldInverse);let cn=ye.map.cameraPosition;cn!==void 0&&cn.setValue(D,ft.setFromMatrixPosition(P.matrixWorld)),Q.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ye.setValue(D,"isOrthographic",P.isOrthographicCamera===!0),S!==P&&(S=P,gn=!0,Ir=!0)}if(X.isSkinnedMesh){ye.setOptional(D,X,"bindMatrix"),ye.setOptional(D,X,"bindMatrixInverse");let en=X.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ye.setValue(D,"boneTexture",en.boneTexture,St))}X.isBatchedMesh&&(ye.setOptional(D,X,"batchingTexture"),ye.setValue(D,"batchingTexture",X._matricesTexture,St),ye.setOptional(D,X,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",X._indirectTexture,St),ye.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",X._colorsTexture,St));let Cn=K.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&ht.update(X,K,mn),(gn||Gt.receiveShadow!==X.receiveShadow)&&(Gt.receiveShadow=X.receiveShadow,ye.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(An.envMap.value=Nt,An.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&W.environment!==null&&(An.envMapIntensity.value=W.environmentIntensity),gn&&(ye.setValue(D,"toneMappingExposure",y.toneMappingExposure),Gt.needsLights&&Hc(An,Ir),_t&&j.fog===!0&&nt.refreshFogUniforms(An,_t),nt.refreshMaterialUniforms(An,j,B,z,d.state.transmissionRenderTarget[P.id]),_r.upload(D,Di(Gt),An,St)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(_r.upload(D,Di(Gt),An,St),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ye.setValue(D,"center",X.center),ye.setValue(D,"modelViewMatrix",X.modelViewMatrix),ye.setValue(D,"normalMatrix",X.normalMatrix),ye.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let en=j.uniformsGroups;for(let cn=0,Gc=en.length;cn<Gc;cn++){let ji=en[cn];qt.update(ji,mn),qt.bind(ji,mn)}}return mn}function Hc(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function Eo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(P,W,K){let j=ct.get(P);j.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ct.get(P.texture).__webglTexture=W,ct.get(P.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let K=ct.get(P);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};let Ao=D.createFramebuffer();this.setRenderTarget=function(P,W=0,K=0){C=P,T=W,E=K;let j=!0,X=null,_t=!1,Rt=!1;if(P){let Nt=ct.get(P);if(Nt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Nt.__webglFramebuffer===void 0)St.setupRenderTarget(P);else if(Nt.__hasExternalTextures)St.rebindTextures(P,ct.get(P.texture).__webglTexture,ct.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Ht=P.depthTexture;if(Nt.__boundDepthTexture!==Ht){if(Ht!==null&&ct.has(Ht)&&(P.width!==Ht.image.width||P.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(P)}}let Wt=P.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Rt=!0);let Yt=ct.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Yt[W])?X=Yt[W][K]:X=Yt[W],_t=!0):P.samples>0&&St.useMultisampledRTT(P)===!1?X=ct.get(P).__webglMultisampledFramebuffer:Array.isArray(Yt)?X=Yt[K]:X=Yt,U.copy(P.viewport),F.copy(P.scissor),R=P.scissorTest}else U.copy(J).multiplyScalar(B).floor(),F.copy(ut).multiplyScalar(B).floor(),R=wt;if(K!==0&&(X=Ao),lt.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&lt.drawBuffers(P,X),lt.viewport(U),lt.scissor(F),lt.setScissorTest(R),_t){let Nt=ct.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Nt.__webglTexture,K)}else if(Rt){let Nt=W;for(let Wt=0;Wt<P.textures.length;Wt++){let Yt=ct.get(P.textures[Wt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,K,Nt)}}else if(P!==null&&K!==0){let Nt=ct.get(P.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Nt.__webglTexture,K)}_=-1},this.readRenderTargetPixels=function(P,W,K,j,X,_t,Rt,Ft=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt){lt.bindFramebuffer(D.FRAMEBUFFER,Nt);try{let Wt=P.textures[Ft],Yt=Wt.format,Ht=Wt.type;if(!Q.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-j&&K>=0&&K<=P.height-X&&(P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ft),D.readPixels(W,K,j,X,Lt.convert(Yt),Lt.convert(Ht),_t))}finally{let Wt=C!==null?ct.get(C).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(P,W,K,j,X,_t,Rt,Ft=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ct.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Rt!==void 0&&(Nt=Nt[Rt]),Nt)if(W>=0&&W<=P.width-j&&K>=0&&K<=P.height-X){lt.bindFramebuffer(D.FRAMEBUFFER,Nt);let Wt=P.textures[Ft],Yt=Wt.format,Ht=Wt.type;if(!Q.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let te=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),P.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ft),D.readPixels(W,K,j,X,Lt.convert(Yt),Lt.convert(Ht),0);let le=C!==null?ct.get(C).__webglFramebuffer:null;lt.bindFramebuffer(D.FRAMEBUFFER,le);let Se=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await af(D,Se,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,te),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.deleteBuffer(te),D.deleteSync(Se),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,K=0){let j=Math.pow(2,-K),X=Math.floor(P.image.width*j),_t=Math.floor(P.image.height*j),Rt=W!==null?W.x:0,Ft=W!==null?W.y:0;St.setTexture2D(P,0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Rt,Ft,X,_t),lt.unbindTexture()};let Rr=D.createFramebuffer(),Rd=D.createFramebuffer();this.copyTextureToTexture=function(P,W,K=null,j=null,X=0,_t=null){_t===null&&(X!==0?(er("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=X,X=0):_t=0);let Rt,Ft,Nt,Wt,Yt,Ht,te,le,Se,me=P.isCompressedTexture?P.mipmaps[_t]:P.image;if(K!==null)Rt=K.max.x-K.min.x,Ft=K.max.y-K.min.y,Nt=K.isBox3?K.max.z-K.min.z:1,Wt=K.min.x,Yt=K.min.y,Ht=K.isBox3?K.min.z:0;else{let Cn=Math.pow(2,-X);Rt=Math.floor(me.width*Cn),Ft=Math.floor(me.height*Cn),P.isDataArrayTexture?Nt=me.depth:P.isData3DTexture?Nt=Math.floor(me.depth*Cn):Nt=1,Wt=0,Yt=0,Ht=0}j!==null?(te=j.x,le=j.y,Se=j.z):(te=0,le=0,Se=0);let ue=Lt.convert(W.format),Gt=Lt.convert(W.type),ve;W.isData3DTexture?(St.setTexture3D(W,0),ve=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(St.setTexture2DArray(W,0),ve=D.TEXTURE_2D_ARRAY):(St.setTexture2D(W,0),ve=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let se=D.getParameter(D.UNPACK_ROW_LENGTH),mn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ls=D.getParameter(D.UNPACK_SKIP_PIXELS),gn=D.getParameter(D.UNPACK_SKIP_ROWS),Ir=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Wt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Yt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ht);let ye=P.isDataArrayTexture||P.isData3DTexture,An=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let Cn=ct.get(P),en=ct.get(W),cn=ct.get(Cn.__renderTarget),Gc=ct.get(en.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,cn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gc.__webglFramebuffer);for(let ji=0;ji<Nt;ji++)ye&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(P).__webglTexture,X,Ht+ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ct.get(W).__webglTexture,_t,Se+ji)),D.blitFramebuffer(Wt,Yt,Rt,Ft,te,le,Rt,Ft,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||P.isRenderTargetTexture||ct.has(P)){let Cn=ct.get(P),en=ct.get(W);lt.bindFramebuffer(D.READ_FRAMEBUFFER,Rr),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rd);for(let cn=0;cn<Nt;cn++)ye?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Cn.__webglTexture,X,Ht+cn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Cn.__webglTexture,X),An?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,en.__webglTexture,_t,Se+cn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,en.__webglTexture,_t),X!==0?D.blitFramebuffer(Wt,Yt,Rt,Ft,te,le,Rt,Ft,D.COLOR_BUFFER_BIT,D.NEAREST):An?D.copyTexSubImage3D(ve,_t,te,le,Se+cn,Wt,Yt,Rt,Ft):D.copyTexSubImage2D(ve,_t,te,le,Wt,Yt,Rt,Ft);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else An?P.isDataTexture||P.isData3DTexture?D.texSubImage3D(ve,_t,te,le,Se,Rt,Ft,Nt,ue,Gt,me.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(ve,_t,te,le,Se,Rt,Ft,Nt,ue,me.data):D.texSubImage3D(ve,_t,te,le,Se,Rt,Ft,Nt,ue,Gt,me):P.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_t,te,le,Rt,Ft,ue,Gt,me.data):P.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_t,te,le,me.width,me.height,ue,me.data):D.texSubImage2D(D.TEXTURE_2D,_t,te,le,Rt,Ft,ue,Gt,me);D.pixelStorei(D.UNPACK_ROW_LENGTH,se),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,mn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ls),D.pixelStorei(D.UNPACK_SKIP_ROWS,gn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ir),_t===0&&W.generateMipmaps&&D.generateMipmap(ve),lt.unbindTexture()},this.initRenderTarget=function(P){ct.get(P).__webglFramebuffer===void 0&&St.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?St.setTextureCube(P,0):P.isData3DTexture?St.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?St.setTexture2DArray(P,0):St.setTexture2D(P,0),lt.unbindTexture()},this.resetState=function(){T=0,E=0,C=null,lt.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var vo=class i extends be{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ie;let n=this,s=e.color!==void 0?new Bt(e.color):new Bt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||i.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new In,u=new O,p=new O,f=new O,m=new Zt,g=new O(0,0,-1),x=new jt,d=new O,b=new O,v=new jt,y=new Zt,M=this.camera,T=new un(r,a,{samples:l,type:ci}),E=new Le({name:c.name!==void 0?c.name:"unspecified",uniforms:Ec.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});E.uniforms.tDiffuse.value=T.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(C,_,S){if(p.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(S.matrixWorld),m.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(m),d.subVectors(p,f),d.dot(u)>0===!0&&this.forceUpdate===!1)return;d.reflect(u).negate(),d.add(p),m.extractRotation(S.matrixWorld),g.set(0,0,-1),g.applyMatrix4(m),g.add(f),b.subVectors(p,g),b.reflect(u).negate(),b.add(p),M.position.copy(d),M.up.set(0,1,0),M.up.applyMatrix4(m),M.up.reflect(u),M.lookAt(b),M.far=S.far,M.updateMatrixWorld(),M.projectionMatrix.copy(S.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(u,p),h.applyMatrix4(M.matrixWorldInverse),x.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let F=M.projectionMatrix;v.x=(Math.sign(x.x)+F.elements[8])/F.elements[0],v.y=(Math.sign(x.y)+F.elements[9])/F.elements[5],v.z=-1,v.w=(1+F.elements[10])/F.elements[14],x.multiplyScalar(2/x.dot(v)),F.elements[2]=x.x,F.elements[6]=x.y,F.elements[10]=x.z+1-o,F.elements[14]=x.w,n.visible=!1;let R=C.getRenderTarget(),A=C.xr.enabled,N=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(T),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(_,M),C.xr.enabled=A,C.shadowMap.autoUpdate=N,C.setRenderTarget(R);let I=S.viewport;I!==void 0&&C.state.viewport(I),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()}}};vo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function yr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new ce,l=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0,u=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=i[p].attributes.position.count}c.setIndex(u)}for(let h in r){let u=kf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let g=0;g<a[h].length;++g)f.push(a[h][g][p]);let m=kf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function kf(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new _e(a,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let p=0,f=h.count;p<f;p++)for(let m=0;m<e;m++){let g=h.getComponent(p,m);o.setComponent(p+u,m,g)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var kt=Math.PI,fe=kt*2,zf=kt/180;function Vf(i=351){return()=>(i=1664525*i+1013904223>>>0,i/4294967296)}var eM=Vf();function yo(i,t=!1){let e=new Ve(i);return e.colorSpace=ze,e.wrapS=e.wrapT=js,e.magFilter=t?$e:rn,e.anisotropy=t?1:4,e.needsUpdate=!0,e}function yx(){let i=document.createElement("canvas");i.width=i.height=128;let t=i.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[n,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])e.addColorStop(n,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new eo(i)}var Hf=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic"],Gf=Hf,Dc=class{constructor(t,e,n){this.scene=t,this.images=e,this.key=n,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=yx(),this.r=Vf(n.charCodeAt(0)*17+n.length),this.cube=new Pe,this.bill=new dn}tex(t){return this.maps[t]||(this.maps[t]=yo(this.images[t])),this.maps[t]}surface(t){let e=String(t);if(this.mats[e])return this.mats[e];let n=Hf.indexOf(e),s;if(n<0)s=new Oe({vertexColors:!0});else{let r=n>=18&&n<27,a={vertexColors:!0,map:this.tex(t),side:r?Ce:yn,alphaTest:r?.45:0};["brass","slate","greenroof","walnut"].includes(t)?s=new Un({...a,specular:t==="brass"?9793084:4602939,shininess:26}):s=new Oe(a),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial"].includes(t)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(t)?.65:.33))}return this.mats[e]=s}put(t,e,n,s,r,a=1,o=1,c=1,l=[0,0,0],h=[1,1],u=16777215,p=!0){let f=typeof e=="number"?"flat":e;f==="flat"&&(u=e);let m=f+Number(p);this.groups.has(m)||this.groups.set(m,{type:f,casts:p,geos:[]});let g=t.index?t.toNonIndexed():t.clone(),{uv:x,position:d}=g.attributes,b=new Float32Array(d.count*3),v=new Bt(u);for(let y=0;y<d.count;y++)b[y*3]=v.r,b[y*3+1]=v.g,b[y*3+2]=v.b,x.setXY(y,x.getX(y)*h[0],x.getY(y)*h[1]);g.setAttribute("color",new _e(b,3)),g.scale(a,o,c),g.applyMatrix4(new Zt().makeRotationFromEuler(new fn(...l,"YXZ"))),g.translate(n,s,r),this.groups.get(m).geos.push(g)}box(t,e,n,s,r,a,o,c=[0,0,0],l=[1,1],h=16777215,u=!0){this.put(this.cube,o,t,e,n,s,r,a,c,l,h,u)}panel(t,e,n,s,r,a,o=[0,0,0],c=[1,1],l=16777215,h=!1){this.put(this.bill,a,t,e,n,s,r,1,o,c,l,h)}floor(t,e,n,s,r,a=1,o=1,c=0,l=16777215){this.panel(t,c,e,n,s,r,[-kt/2,0,0],[a,o],l)}cyl(t,e,n,s,r,a,o=s,c=12,l=[0,0,0],h=!0){this.put(new wi(o,s,r,c),a,t,e,n,1,1,1,l,[1,1],16777215,h)}hoop(t,e,n,s,r,a,o=0,c=0,l=fe){this.put(new oi(s,r,6,Math.max(16,Math.ceil(l*6)),l),a,t,e,n,1,1,1,[o,c,0])}beam(t,e,n,s){let r=new O(...t),a=new O(...e),o=a.clone().sub(r),c=new wi(n,n*1.1,o.length(),7);c.applyQuaternion(new Yn().setFromUnitVectors(new O(0,1,0),o.normalize()));let l=r.lerp(a,.5);this.put(c,s,l.x,l.y,l.z)}mesh(t,e,n,s,r,a=!1){let o=new be(t,e);return o.position.set(n,s,r),o.castShadow=a,o.receiveShadow=a,this.scene.add(o),o}glow(t,e,n,s,r,a=.6){let o=new us(new Gi({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:Nn,opacity:a,fog:!1}));return o.position.set(t,e,n),o.scale.set(r,r,1),this.scene.add(o),this.effects.push(c=>o.material.opacity=a*(.94+.06*Math.sin(4*c+t*9))),o}contact(t,e,n,s,r,a=.64){let o=this.mesh(this.bill,new He({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:a}),t,e+.018,n);return o.scale.set(s,r,1),o.rotation.x=-kt/2,o}lamp(t,e,n,s,r,a,o=.07){let c=new ao(s,r,a,1.65);return c.position.set(t,e,n),this.scene.add(c),this.effects.push(l=>c.intensity=r*(1+o*Math.sin(2*l+t*8)+o*.38*Math.cos(6*l))),c}luminous(t,e,n,s,r,a=1.4){return this.mesh(t,new He({color:new Bt(r).multiplyScalar(a)}),e,n,s)}finish(){for(let{type:t,geos:e,casts:n}of this.groups.values()){let s=this.mesh(yr(e,!1),this.surface(t),0,0,0,n);s.receiveShadow=!0,s.name=t;for(let r of e)r.dispose()}return this.groups.clear(),this}dispose(){let t=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&t.add(e.material),e.shadow&&e.shadow.dispose()}),t.forEach(e=>e.dispose())}};var Mr=14788180,Uc=2636100,br=9658415,Nc=class extends Dc{plant(t,e,n,s,r="leaves",a=!0){let o=a?3:1;for(let c=0;c<o;c++)this.panel(t,e+c*s*.045,n+c*.035,s,s*.94,r,[-.18-c*.22,(c===1?-1:c===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(t,e,n,s="leaves",r=0){this.cyl(t,r+n*.29,e,n*.067,n*.6,"wood",n*.035,9);for(let a=0;a<8;a++){let o=a*2.4,c=a/8,l=Math.cos(o)*n*c*.42,h=Math.sin(o)*n*c*.39,u=r+n*(.93-c*.38);this.beam([t,r+n*.31,e],[t+l,u,e+h],n*.03,5453611),this.plant(t+l,u,e+h,n*(.54+this.r()*.25),s)}r>=0&&this.contact(t,r,e,n*.88,n*.74)}pot(t,e,n=.8,s="pink",r=0){this.cyl(t,r+n*.26,e,n*.22,n*.52,11031089,n*.35),this.cyl(t,r+n*.49,e,n*.37,n*.1,16759153),this.plant(t,r+n*.78,e,n*1.22,s),r<.1&&this.contact(t,r,e,n*1.7,n)}lantern(t,e,n,s=1,r=0,a=!1){if(r){this.cyl(t,e+r*.5,n,.056*s,r,Uc);for(let[o,c]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(t,e+o,n,c*s,.13,br);e+=r}this.cyl(t,e,n,.23*s,.11*s,Uc,.17*s,6),this.cyl(t,e+.51*s,n,.33*s,.25*s,Uc,.07*s,6),this.cyl(t,e+.66*s,n,.065*s,.18*s,Mr,.025*s),this.luminous(new wi(.18*s,.125*s,.38*s,6),t,e+.22*s,n,16759880,3.6);for(let o=0;o<6;o++){let c=o*kt/3;this.cyl(t+Math.cos(c)*.17*s,e+.22*s,n+Math.sin(c)*.17*s,.017*s,.39*s,br,.017*s,5)}this.glow(t,e+.2*s,n+.21*s,16755506,2.25*s,.88),a&&this.lamp(t,e+.18*s,n+.4*s,16750656,5.9*s,4.3*s)}column(t,e,n=5,s=.42,r="brick",a=0){this.cyl(t,a+n/2,e,s,n,r,s*.89,12);for(let[o,c,l,h]of[[.17,1.55,.34,r],[.38,1.37,.1,Mr],[.51,1.17,.13,r],[n-.41,1.23,.13,Mr],[n-.18,1.57,.31,r]])this.cyl(t,a+o,e,s*c,l,h,s*c,12)}rail(t,e,n,s=0,r=!1,a=.78){let o=Math.max(1,Math.round((e-t)/1.8)),c=(e-t)/o,l=r?"wood":"brick";for(let h=0;h<=o;h++){let u=t+h*c;if(this.box(u,s+a*.55,n,.27,1.1*a,.26,l),this.box(u,s+a*1.16,n,.35,.087,.34,Mr),h===o)break;if(r)this.beam([u,s+.08,n],[u+c,s+a*.77,n],.044,br),this.beam([u,s+a*.77,n],[u+c,s+.08,n],.044,br);else for(let p=1;p<5;p++)this.cyl(u+c*p/5,s+a*.5,n,.068,a*.86,l,.052,7)}this.box((t+e)*.5,s+a*.88,n,e-t,.13,.18,l,[0,0,0],[o,1]),this.box((t+e)*.5,s+.07,n,e-t,.15,.24,l,[0,0,0],[o,1])}barrel(t,e,n=1,s=0){this.cyl(t,s+.43*n,e,.38*n,.86*n,"wood",.38*n);for(let r of[.1,.67,.84])this.cyl(t,s+r*n,e,.393*n,.054*n,Uc);this.cyl(t,s+.878*n,e,.334*n,.025,"wood"),this.contact(t,s,e,1.6*n,1.1*n)}stalls(t,e,n=!0){let s=n?1342849:12535848;this.box(t,.45,e,2.65,.9,1,"wood"),this.box(t,.937,e,2.82,.11,1.14,br);for(let r of[-1,1])this.cyl(t+r*1.21,1.57,e-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let a=t+(r-4)*.348,o=r%2?16771496:s;this.box(a,2.68,e,.35,.072,1.92,o,[.43,0,0]),this.box(a,2.17,e+.87,.35,.31,.062,o),this.cyl(a,2.024,e+.87,.177,.064,o,.177,12,[kt*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(t+r*.72,1.24,e+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(t-1.22,1.31,e+.36,.72)}arch(t,e,n,s,r="brick"){for(let a=0;a<19;a++){let o=(a+.5)*kt/19;this.box(t+Math.cos(o)*s,e+Math.sin(o)*s,n,a===9?.4:.28,s*.163,.36,r,[0,0,o])}this.hoop(t,e,n+.19,s-.13,.037,Mr,0,0,kt)}cog(t,e,n,s,r=.26,a=12683066){let o=new yi;o.position.set(t,e,n),this.scene.add(o);let c=new Un({color:a,specular:16763748,shininess:28}),l=[];function h(p,f=0,m=0){p.rotateZ(f),p.translate(Math.cos(f)*m,Math.sin(f)*m,0),l.push(p.index?p.toNonIndexed():p)}h(new oi(s*.86,s*.116,6,40)),h(new wi(.22*s,.22*s,.27*s,16).rotateX(kt/2));for(let p=0;p<20;p++)h(new Pe(.18*s,.125*s,.16*s),fe*p/20,.982*s);for(let p=0;p<8;p++)h(new Pe(s*.7,.087*s,.13*s),kt*p/4,s*.48);let u=new be(yr(l),c);return u.castShadow=u.receiveShadow=!0,o.add(u),this.effects.push(p=>o.rotation.z=p*r),o}gem(t,e,n,s,r=5435903){let a=this.luminous(new Dn(s),t,e,n,r,1.65);a.scale.y=1.76;let o=this.mesh(new Dn(s*1.04),new He({color:16772540,wireframe:!0}),t,e,n);o.scale.y=a.scale.y;let c=this.glow(t,e,n+.08,r,6*s);return this.effects.push(l=>{a.position.y=o.position.y=e+.08*Math.sin(l*2.35+t),a.rotation.y=o.rotation.y=l*1.6}),this.hoop(t,e-.19,n,s*1.42,.028,Mr,1.34),{core:a,halo:c}}wheel(t,e,n,s,r){let a=this.cog(t,e,n,s,r,9986866);for(let o=0;o<14;o++){let c=fe*o/14,l=this.mesh(new Pe(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);l.material.vertexColors=!1,l.rotation.z=c,l.position.set(s*Math.cos(c),s*Math.sin(c),0),a.add(l)}return this.hoop(t,e,n+s*.2,s*.88,.074,br),a}water(t,e,n,s,r,a=!1,o=!1){if(!a&&this.reflect&&(["quay","pass","vault"].includes(this.key)||this.battlefield?.mirror)){let h=new vo(new dn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:o?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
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
            }`}});h.position.set(t,e,n),h.rotation.x=-kt/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(u=>h.material.uniforms.clock.value=u);return}let c=new Le({side:Ce,uniforms:{clock:{value:0},dim:{value:o?.36:1},vertical:{value:a?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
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
      }`}),l=this.mesh(new dn(s,r),c,t,e,n);l.rotation.x=a?0:-kt/2,this.effects.push(h=>c.uniforms.clock.value=h)}};function Sr(i,t,e,n,s,r,a,o){i.cyl(t,e+r*.5,n,s,r,a,s,12,[0,0,0],!1),i.cyl(t,e+r,n,s*1.13,.2,15182930,s*1.13),i.cyl(t,e+r+s*.8,n,s*1.24,s*1.65,o,s*.05,10,[0,0,0],!1),i.cyl(t,e+r+s*1.8,n,.08,.65,15182930,.022);for(let c=-1;c<=1;c++){let l=c*.82;i.panel(t+Math.sin(l)*s,e+r-.95,n+Math.cos(l)*s,.47*s,.99,"window",[0,l,0])}}function Fc(i,t,e,n,s){let r=i.mesh(new Pn(s,48),new He({map:i.tex("rose")}),t,e,n);i.hoop(t,e,n,s,.094,15182930);for(let a=0;a<3;a++){let o=i.mesh(new oi(s*(1.24+a*.13),.04,7,76),new Un({color:15182930,emissive:10440469}),t,e,n,!0);i.effects.push(c=>o.rotation.set(.84+a*.81,c*.27+a*1.39,c*.45,"ZXY"))}i.effects.push((a,o)=>r.rotation.z=a*(o.stage>=8?.36:.083)),i.glow(t,e,n+.2,4127487,s*2.69,.58)}var On=14459988,Bn=9918253,wn=5715501,Wf=2437950,Xf=1533817,he=[0,0,0];function ph(i,t,e,n,s=.76){i.cyl(t,e+s*.5,n,.086,s,"wood"),i.cyl(t,e+s,n,.123,.104,On)}function hi(i,t,e,n,s=0,r=.65){let a=Math.ceil(Math.abs(n-e)/1.6);for(let o=0;o<=a;o++)ph(i,t,s,e+o*(n-e)/a,r);for(let o of[.28,.91])i.beam([t,s+r*o,e],[t,s+r*o,n],.053,wn)}function Es(i,t=0){for(let e of xn[i.key].tiles.slice(t)){let{l:n,n:s,r,b:a,h:o,end:c,mat:l}=e,h=r-n,u=a-s,p=(r+n)/2,f=(a+s)/2,m=l==="wood"||l==="walnut",g=l==="moss"?"moss":i.key==="quay"?"quaywall":"brick";if(o===c){let b=m?.28:i.key==="spire"?o+5.65:i.key==="quay"?o+1.65:2.72;if(i.box(p,o-b/2-.019,f,h,b,u,m?"wood":g,he,[Math.ceil(h/3),Math.ceil(b/3)]),i.floor(p,f,h,u,l,h/(m?3:3.6),u/(m?2.8:3.6),o),i.box(p,o-.12,a-.01,h,.21,.14,m?"wood":g,he,[h/2,1]),m)for(let v of[n+.18,r-.18]){i.box(v,o-.19,f,.17,.33,u+.12,"wood",he,[1,u/2.5]);for(let y=s+.2;y<a;y+=2.73)i.cyl(v,o-2.1,y,.128,4.2,"wood")}continue}let x=Math.ceil(Math.abs(o-c)/.158),d=u/x;for(let b=0;b<x;b++){let v=s+(b+.5)*d,y=Co(e,v)+.019,M=m?.29:y-c+.31;if(i.box(p,y-M/2,v,h,M,d+.002,l,he,[Math.round(h/1.55),1]),i.box(p,y-.017,v+d*.5,h,.039,.037,b%4===0?On:m?Bn:12558965),b%4===0)for(let T of[n+.19,r-.19])i.box(T,y+.008,v,.14,.011,d*.68,"brass")}for(let b of[n+.02,r-.02]){let v=Math.ceil(u/1.77);for(let y=0;y<=v;y++){let M=s+y*u/v;ph(i,b,Co(e,M),M,.68)}for(let y of[.12,.62])i.beam([b,o+y,s],[b,c+y,a],y>.2?.064:.092,y>.2?On:wn)}}}function Ci(i,t,e,n,s,r,a,o=2){let c=a==="watch",l=a==="custom",h=l||a==="lab",u=c||a==="lab",p=s/2,f=o*2.62+.52,m=h?"greenroof":"clay",g=n-r/2,x=l?16698017:c?16768956:h?11062466:16769976;i.box(t,(e-1.92)*.5,g,s+.68,e+1.95,r+.46,"quaywall",he,[2,2]),i.box(t,e-.27,n+.55,s+.63,.51,1.01,"quaywall",he,[3,1]),i.box(t,e+f*.5-.07,g,s,f+.14,r,"lime",he,[2,2],x),i.box(t,e+.33,g,s+.15,.66,r+.15,"quaywall",he,[3,1]);for(let b=0;b<=o;b++){let v=e+(b?b*2.62+.4:.61);if(i.box(t,v,g,s+.25,.145,r+.26,"wood",he,[3,1]),b>0&&b<o){i.panel(t,v+1.3,n+.097,s-.14,2.56,"bay",he,[2,1]);for(let y of[-1,1])i.panel(t+y*(p+.02),v+1.31,g,r-.1,2.6,"bay",[0,y*kt/2,0],[2,1])}}for(let b of[-1,1]){let v=t+b*(p-.09);for(let M of[n,g,n-r])i.box(v+b*.07,e+f*.5,M,.19,f,.19,"wood",he,[1,3]);for(let M=0;M<3;M++){let T=n-r*(M+.5)/3;i.panel(v+b*.126,e+1.6,T,1.21,1.76,"window",[0,b*kt/2,0])}let y=t+b*(p+1)*.49;i.box(y,e+1.56,n+.14,p-1.1,2.4,.16,"wood"),i.panel(y,e+1.6,n+.231,p-1.27,2.2,u?"horology":"window"),i.box(y,e+.57,n+.34,p-1.06,.19,.56,"wood");for(let M=-1;M<=1;M++)i.plant(y+M*.52,e+.75,n+.61,.74,M===0||!u?"pink":"ivy",!1);i.box(y,e+2.82,n+.4,p-.69,.14,1.06,m,[.45,0,0],[1.8,1]),i.lantern(t+b*1.08,e+1.72,n+.48,.79);for(let M of[n+.17,n-r-.13])i.beam([v,e+2.19,M],[v-b*.88,e+2.99,M],.082,wn);if(o>1)for(let M=0;M<3;M++)i.plant(y+(M-1)*.55,e+3.28,n+.34,1.15+M*.15,M===1?"pink":"ivy",!1)}i.panel(t,e+1.33,n+.14,2.05,2.6,a==="pump"?"lift":"portal"),i.arch(t,e+1.68,n+.19,1.01);for(let b=0;b<3;b++)i.box(t,e+.03+b*.073,n+.73-b*.22,2.34-.13*b,.092,.25,"brick",he,[2,1]);let d=r*.37;for(let b of[-1,1]){i.box(t,e+f+d/2-.06,g+b*r*.25,s+.74,.19,r*.68+.64,m,[b*.64,0,0],[s/2.23,1.64]);for(let y of[-1,1])i.beam([t+b*p,e+f+d,g],[t+b*p,e+f-.03,g+y*r*.5],.11,wn);let v=new ce;v.setAttribute("position",new ee([0,0,b*r/2,0,0,-b*r/2,0,d,0],3)),v.setAttribute("uv",new ee([0,0,1,0,.5,1],2)),v.computeVertexNormals(),i.put(v,"lime",t+b*p,e+f,g,1,1,1,he,[1,1],x)}if(i.box(t,e+f+d,g,s+.68,.22,.26,Bn),i.box(t+p*.62,e+f+d,g-.57,.68,1.97,.71,"quaywall"),i.box(t+p*.62,e+f+d+1,g-.57,.88,.24,.88,"brick"),c||a==="lab"){let b=c?.92:1.35,v=e+f-.63;i.cyl(t,v,n+.34,b+.09,.26,Bn,b+.09,32,[kt/2,0,0]),i.put(new Pn(b,48),c?"dial":"rose",t,v,n+.48),i.hoop(t,v,n+.51,b,.062,On),c||i.cog(t,v,n+.54,b*1.22,.08)}(l||a==="pump")&&i.panel(t,e+f-.93,n+.39,1.24,1.89,"banner"),i.glow(t,e+1.1,n+.68,16752953,2.4,.61),(u||l)&&i.lamp(t,e+1.67,n+.86,16751666,6.7,4.3)}function Mx(i,t,e,n){for(let[s,r,a,o]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])i.cyl(t,e+r,n,s,a,o,s,14);for(let s of[1.14,.77]){let r=e+(s>1?.429:1.19);i.hoop(t,r,n,s,.069,On,kt/2);let a=i.luminous(new Pn(s,32),t,r+.015,n,3653052,.85);a.rotation.x=-kt/2}for(let s=0;s<9;s++){let r=fe*s/9,a=c=>new O(t+Math.cos(r)*c,e,n+Math.sin(r)*c),o=new gs(a(.61).setY(e+1.19),a(1.05).setY(e+1.38),a(1.06).setY(e+.44));i.luminous(new so(o,7,.024,5),0,0,0,10616319,.85)}i.gem(t,e+1.79,n,.254),i.lamp(t,e+1.22,n,5171702,4.9,3.8)}function Mo(i,t,e,n,s){let r=o=>[t+o*(e-t),n-.88*Math.sin(o*kt),s+.45*o],a=Math.floor((e-t)/.55);for(let o=0;o<a;o++){let c=r(o/a),l=r((o+1)/a);i.beam(c,l,.017,wn);let[h,u,p]=r((o+.5)/a);o%4===0?i.lantern(h,u-.34,p,.43):i.cyl(h,u-.29,p,.007,.55,[10238248,16636313,1214863][o%3],.26,3,[.23,.34,.05])}}function bo(i,t,e,n=!0){let s=(r,a,o)=>{let c=r/10,l=.29*Math.pow(Math.abs(2*c-1),3);return[t-1.97+3.91*c,o+l,e+a*(.22+.62*Math.sin(.37+c*2.78)-.21*c)*(.98+.44*(o+.6))]};for(let r of[-1,1]){for(let a=0;a<10;a++){for(let o=0;o<6;o++){let c=-1.31+.133*o;i.beam(s(a,r,c),s(a+1,r,c),o===5?.074:.094,[wn,3236964,Xf,8798500,wn,14196307][o])}a%2===0&&i.beam(s(a,r,-1.21),s(a,r,-.54),.047,Bn),i.beam(s(a,r,-1.15),s(a,0,-1.15),.19,wn)}for(let a of[0,10])i.beam(s(a,r,-.61),s(a,0,-.61),.079,Bn)}for(let r of[0,10])for(let a=0;a<5;a++)i.beam(s(r,-1,-1.25+a*.136),s(r,1,-1.25+a*.136),.095,wn);for(let r of[1,3,7,9])i.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(i.barrel(t-.71,e,.51,-1.07),i.box(t-1.24,-.73,e,.49,.44,.41,"brass"),i.lantern(t+1.51,-.53,e-.14,.51),i.cyl(t+1.87,-.56,e,.073,.79,Bn),i.beam([t-1.77,-.64,e+.19],[t-1.77,-.05,e+.19],.041,Bn),n){i.cyl(t,.68,e,.061,3.47,"wood",.039),i.beam([t-1.43,.11,e],[t+1.47,.11,e],.039,On),i.panel(t-.39,2.41,e,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){i.beam([t,2.21,e],[t+1.82*r,-.38,e],.014,wn);let a=(o,c)=>[t+r*(.066+1.29*(1-c)*o),.13+2.1*c+.067*o,e+.28*Math.sin(o*kt)*(1-c)+.06*r*o];for(let o=0;o<7;o++){let c=o/7,l=(o+1)/7,h=[],u=[];for(let f=0;f<6;f++){let m=f/6,g=(f+1)/6;for(let[x,d]of[[m,c],[g,c],[g,l],[m,c],[g,l],[m,l]])h.push(...a(x,d)),u.push(x,d)}let p=new ce;p.setAttribute("position",new ee(h,3)),p.setAttribute("uv",new ee(u,2)),r<0&&p.setIndex(Array.from({length:h.length/3},(f,m)=>h.length/3-1-m)),p.computeVertexNormals(),i.put(p,o===1||o===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),i.beam(a(0,c),a(1,c),.009,Bn)}}}}function qf(i){let e=new Dn(1,0),n=new He,s=new Me,r=new ds(e,n,52);r.frustumCulled=!1,i.scene.add(r);let a=Array.from({length:52},(o,c)=>(r.setColorAt(c,new Bt([16762717,15164973,16572315,14129207][c%4])),[i.r()*26-13,i.r()*25-17,i.r()*6,.58+i.r()*.64]));i.effects.push(o=>{for(let c=0;c<52;c++){let[l,h,u,p]=a[c],f=(o*p+u)%6;s.position.set(l+.83*Math.sin(o*p+c)+f*.2,6.5-f,h+.44*Math.cos(o+c)),s.rotation.set(o*p*1.5,c+o*1.74,c+Math.cos(o*p)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-f)*2.1,f*3)),s.updateMatrix(),r.setMatrixAt(c,s.matrix)}r.instanceMatrix.needsUpdate=!0}),i.track.push(r)}function Yf(i){i.water(0,-1.29,-6,97,86),Es(i);for(let[t,e,n,s]of[[0,.95,4.67,4.67],[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])i.floor(t,e,n,s,"cobble",n/3,s/3,.009);i.floor(0,.95,2.81,2.81,"compass",1,1,.021);for(let t of[1.88,1.98])i.hoop(0,.031,.95,t,.023,On,kt/2);for(let t of[-1,1]){i.box(t*5.12,.021,.94,6.1,.024,.033,On);for(let e of[-2.54,4.54])for(let n=0;n<6;n++)i.floor(t*(2.78+n*1.65),e,1.65,.47,"mosaic",4,1,.019);i.rail(t<0?-13:2.03,t<0?-2.03:13,4.99,0,!1,.61),i.lantern(t*2.37,0,4.84,1,1.65,!0),i.pot(t*3.08,4.7,.92,t<0?"pink":"daisy"),i.lantern(t*2.4,0,-2.64,1,2.16,!0),i.lantern(t*2.39,2.4,-8.12,.97,1.64),i.pot(t*2.79,-8.4,1.02,"daisy",2.4),i.pot(t*8.59,-1.99,1.13,"leaves"),i.lantern(t*9.1,.09,-4.78,.87,1.76),i.tree(t*13.38,-6.26,5.6,t>0?"leaves":"autumn",-.25),i.tree(t*13.62,-12.69,6.89,"leaves",1.45),i.tree(t*11.73,4.21,4.42,t<0?"leaves":"autumn"),i.tree(t*7.21,1.23+(t<0?1.32:0),3.34,t<0?"autumn":"leaves"),i.cyl(t*7.21,.195,1.23+(t<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let e=0;e<11;e++){let n=e*2.39,s=Math.cos(n),r=Math.sin(n);i.plant(t*7.21+s*.81,.52,1.23+(t<0?1.32:0)+r*.81,.76,e%3?"pink":"leaves",!1),i.plant(t*(2.49+.98*e),-.12,5.21,1.14+i.r()*.75,e%4?"ivy":"daisy",!1)}hi(i,t*13,-3,4.69),hi(i,t*13,-13.9,-8.1,2.4),i.rail(t<0?-8.9:2.29,t<0?-2.29:8.94,-8.1,2.4,!0,.56)}Ci(i,-5.57,0,-3,6.22,4.93,"watch"),Ci(i,5.57,0,-3,6.22,4.93,"custom"),Ci(i,-10.84,2.4,-14,5.76,4.67,"pump"),Ci(i,5.92,2.4,-14,6.8,5.61,"lab",3),Ci(i,12.33,2.4,-15.36,5.73,4.33,"watch"),Ci(i,-14.97,-.52,-.51,4,5.4,"side",3),Ci(i,15.62,-.72,1.11,5.09,6.71,"side",2),qf(i),i.stalls(-10.5,-.29),i.barrel(-9.18,-.49),i.barrel(10.94,3.25),i.barrel(6.88,10.04),i.barrel(6.21,10,.91);for(let t of[-1.9,1.9])for(let e of[5.31,7.49,10.37])ph(i,t,0,e,.81);i.lantern(-1.84,0,10.22,.94,1.18,!0),i.rail(2.24,7.53,7.46,0,!0,.49);for(let[t,e,n]of[[-5.24,7.48,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])bo(i,t,e,n);Mo(i,-2.78,2.78,4.73,-5.95),Mo(i,8.11,13.42,3.81,-2.81),Mo(i,-13.27,-8.47,4.42,-2.21),Mx(i,0,2.4,-11.04);for(let t of[-1,1])i.floor(t*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);i.rail(-8.06,-5.72,-13.93,2.4),i.rail(-2.22,2.47,-13.93,2.4),i.rail(-8.96,.96,-20.86,3.9),i.rail(-8.98,-5.78,-17.12,3.9,!0,.54),i.rail(-2.21,.93,-17.12,3.9,!0,.54),hi(i,-8.91,-20.95,-17,3.9),hi(i,.93,-21,-17,3.9),i.tree(-7.9,-20.17,4.76,"autumn",3.9),i.lantern(-.06,3.9,-20.77,.89,1.34,!0),i.pot(-1.07,-20.45,.88,"pink",3.9),i.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let t=-5;t<6;t++){let e=t*3.42;i.column(e,-25.33,6.72,.41,"quaywall",-1.6),i.arch(e+1.71,3.27,-25.33,1.69),t%3===0&&i.water(e+1.71,1.34,-25.85,1.19,5.54,!0)}i.rail(-18,18,-25.33,5.09),i.box(0,4.99,-25.33,37,.31,1.42,"brick",he,[11,1]);for(let t=-6;t<=6;t++){let e=t*3.46,n=-31-i.r()*6,s=5+i.r()*8;i.box(e,s/2-2,n,3.63,s,4,"bay",he,[1,4],16765621,!1),i.cyl(e,s-.6,n,2.94,3.22,t%2?"greenroof":"clay",.26,4,[0,kt*.25,0],!1)}}function Zf(i){i.water(0,-2.34,-6,83,72),Es(i);for(let t=-8;t<=8;t++){let e=t*2.12,n=-20.33-i.r()*3,s=7.3+i.r()*6;i.box(e,s/2-3,n,2.78,s,4.38,"moss",he,[1,3],8763526,!1),i.tree(e,n,s*.62,"leaves",s-3),t%3===0&&i.water(e,s/2-3,n+2.23,1.57,s,!0),i.plant(e,s-3,n+2.25,2.67,"ivy")}for(let t of[-1,1]){i.rail(t<0?-11.98:5.14,t<0?-5.14:11.98,7.93,0,!0,.6),i.rail(t<0?-12:4.1,t<0?-11.01:6.55,-6,2.1,!0,.52),i.rail(t<0?-7.29:10.11,t<0?-4.1:12,-6,2.1,!0,.52),hi(i,t*11.91,-1.95,7.8),hi(i,t*5.12,-1.91,4.47),i.tree(t*11.21,6.57,4.86,t>0?"autumn":"pine"),i.tree(t*11.62,-1.47,5.29,t<0?"autumn":"leaves"),i.tree(t*11.84,-10.44,6.39,t<0?"leaves":"autumn",2.1),i.tree(t*3.29,-15.6,4.91,"leaves",3.55),i.rail(t<0?-4:1.64,t<0?-1.64:4,-9.5,2.1,!0,.58),i.lantern(t*4.07,2.1,-6.42,.85,1.61,!0),i.lantern(t*4.83,0,7.08,.9,1.7,!0),i.wheel(t*4.79,.39,-3.31,1.84,.26*t),i.water(t*4.59,.08,-5.74,1.81,4.97,!0),i.water(t*5.32,1.22,-12.65,1.68,7.82,!0),i.box(t*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",he,[1,3]),i.tree(t*5.42,-13.71,4.44,"autumn",5.03);for(let e=0;e<12;e++){let n=t*(5.28+e*.57);i.plant(n,.18,8.08,.82+i.r()*.87,e%3?"leaves":"fungi",!1),i.plant(n,2.11,-5.88,.97+i.r()*.67,e%4?"ivy":"pink",!1),i.plant(t*12.14,.48,-1.81+e*.77,1.39,e%3?"grass":"fungi")}for(let e=0;e<5;e++)i.tree(t*(13.36+i.r()*2),-10+e*4.5,5+i.r()*4,e%2?"leaves":"pine",-1);i.column(t*1.93,-15.19,3.13,.31,"moss",3.55)}for(let t of[-1,1]){i.box(t*8,-1.87,-8.51,7.94,3.37,4.89,"moss",he,[2,1]),i.box(t*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),i.column(t*3.79,-7.87,4.96,.42,"moss",-3),i.column(t*3.79,6.16,2.77,.36,"moss",-3),i.beam([t*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,wn),i.beam([t*3.79,-1.95,6.16],[0,-.19,6.16],.12,wn),i.beam([t*4.86,-.21,-3.31],[t*4.86,-.21,-6.09],.21,Bn),i.column(t*4.81,-3.32,2.91,.24,"moss",-3.1);for(let e=0;e<8;e++)i.plant(t*4.91,.06,1.76+e*.37,.68,e%2?"grass":"ivy",!1),i.plant(t*(4.27+e*.38),2.21,-5.81,.89,e%3?"ivy":"daisy",!1)}i.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",he,[2,2]),qf(i);for(let t of[-1,1]){for(let e=0;e<6;e++){let n=t*(4.84+e*.96),s=-10.91+.13*Math.sin(e);i.plant(n,2.46,s,1.13+i.r()*.32,e%2?"pine":"grass"),i.plant(n,2.38,s+.36,.69,e%2?"daisy":"fungi",!1),i.plant(t*(5.53+e*.75),.27,7.84,.93,e%3?"pink":"grass",!1),i.plant(t*(1.64+e*.36),3.81,-15.72,1.08,e%3?"ivy":"pink",!1)}for(let e=0;e<9;e++){let n=kt*e/8;i.cyl(t*(4.61+1.22*Math.cos(n)),-2.21,-5.72+1.51*Math.sin(n),.37+i.r()*.32,.48+i.r()*.51,"moss",.26+i.r()*.18,7)}for(let e=0;e<4;e++){let n=i.glow(t*(4.63+.85*Math.cos(e*2.4)),-1.91,-5.49+.66*Math.sin(e*2.4),12320765,3.47,.31);i.effects.push(s=>{n.position.y=-1.88+.29*Math.sin(1.8*s+e),n.material.opacity=.21+.13*Math.cos(s*1.87+e)})}}i.arch(0,6.57,-15.19,1.92,"moss");for(let t=-4;t<5;t++)i.plant(t*.42,6.54+Math.sqrt(3.6-t*t*.175),-14.92,1.33+i.r(),"ivy",!1);i.rail(-5,5,4.58,0,!0,.57),i.rail(-5,5,7.14,0,!0,.52),i.rail(-4,4,-6.51,2.1,!0,.53);for(let[t,[e,n,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){i.column(e,n,1.13,.29,"brick",s);let r=i.gem(e,s+1.94,n,.344),a=i.lamp(e,s+1.52,n+.17,4061951,5,3);i.effects.push((o,c)=>{let l=c.relay.includes(t)?16756515:5042175;r.core.material.color.setHex(l).multiplyScalar(2.55),r.halo.material.color.setHex(l),a.color.setHex(l)}),i.hoop(e,s+.03,n,.63,.031,On,kt/2)}for(let t of[-1,1])i.column(11.07*t,2.32,3.73,.41,"moss"),i.panel(11.07*t,2.74,2.79,.87,1.46,"banner"),i.lantern(11.07*t,1.13,2.93,.7)}function mh(i){let t=i.key==="clock";i.scene.background.setHex(1446427),Es(i),i.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",he,[5,1]),i.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",he,[3,1]);for(let e of[-1,1]){i.box(e*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",he,[2,1]),i.panel(e*3.91,-.47,4.91,4.41,1.05,"shelf",he,[3,1]),i.box(e*3.91,-.05,3.99,4.49,.11,1.89,"wood",he,[2,1]);for(let n=0;n<4;n++)i.box(e*2.87,.065+.14*n,3.99,1.12,.135,.87,[wn,On,Wf,Bn][n],[0,.16*n,0]);i.pot(e*4.79,4.08,1.16,"leaves")}i.box(0,2.25,-6.1,13,6.92,.41,"lime",he,[3,2],t?9721661:7638407),i.box(0,4.76,-5.73,12.68,.28,.57,"wood",he,[4,1]);for(let e=-2;e<=2;e++){let n=e*2.35;i.panel(n,2.42,-5.81,2.31,4.52,Math.abs(e)===1?"window":t?"horology":"shelf",he,[1,2]),i.column(n-1.14,-5.68,5,.128,"wood"),i.box(n,.44,-5.29,2.33,.89,1.14,"walnut"),e%2&&i.lantern(n,1.18,-4.97,.91,0,!0)}i.put(new Pn(1.65,40),t?"dial":"compass",0,3.39,-5.44),i.hoop(0,3.39,-5.39,1.68,.11,On),i.glow(0,3.39,-5.3,16758329,4,.42),i.floor(0,.89,3.16,4.19,t?"rug":"mosaic",1,2,.021),i.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let e of[-1,1]){i.box(e*6.27,2.08,-1.57,.58,5.33,9.45,"wood",he,[3,2]);for(let n=0;n<4;n++)i.panel(e*5.97,1.88,-4.73+n*2.15,2.19,3.71,n%2?"shelf":"bay",[0,-e*kt/2,0]);i.column(e*5.83,2.64,4.77,.27,"wood"),i.lantern(e*1.82,.06,2.94,1,1.37,!0),i.rail(e<0?-6:1.71,e<0?-1.71:6,3,0,!0,.61),i.pot(e*5.21,2.22,1.42,"leaves"),i.pot(e*4.5,2.38,.91,"pink"),i.box(e*4.08,.57,e<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),i.box(e*4.08,1.21,e<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),i.lantern(e*5.34,1.29,e<0?-1.84:-2.56,.77),i.rail(e<0?-4:1.31,e<0?-1.31:4,7.87,-.9,!0,.77),hi(i,e*3.91,5,7.94,-.9),i.pot(e*3.05,5.58,.92,t?"pink":"leaves",-.9),t?i.cog(e*2.09,1.71,-4.84,.91,e*.37):i.panel(e*3.74,3.55,-5.28,1.11,2.36,"banner")}i.box(-3.72,1.42,-1.61,1.56,.16,.94,Bn,[.21,0,0]),i.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),i.glow(-3.76,1.56,-1.46,4653038,1.76,.77),i.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let e=0;e<6;e++)i.box(4.42,1.327+e*.128,-2.38,.92,.119,.57,[Bn,Wf,On,Xf][e%4],[0,i.r()*.6,0]);t?(i.cog(3.36,1.95,-2.39,.65,.54),i.cog(4.12,2.53,-2.44,.36,-.91)):(i.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),i.gem(3.31,2.61,-2.46,.28))}function Jf(i,t,e){let n=new O(12.4,16.22,-6.7),s=n.clone().normalize(),r=s.clone().cross(new O(0,1,0)).normalize(),a=r.clone().cross(s),o=28/t.shadow.mapSize.x,c=26/t.shadow.mapSize.y;i.effects.push(()=>{let l=e.dot(r),h=e.dot(a),u=t.target.position.copy(e);u.addScaledVector(r,Math.round(l/o)*o-l).addScaledVector(a,Math.round(h/c)*c-h),t.position.copy(u).add(n)})}function $f(i){let t=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let e of i.scene.children){if(!t.has(e.name))continue;let n=["grass","pink","ivy","daisy"].includes(e.name)?.029:.063,s=a=>{a.uniforms.gustTime=i.sunTime,a.vertexShader=`uniform float gustTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${n.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)},r=e.material.onBeforeCompile;if(e.material.onBeforeCompile=a=>{r(a),s(a)},e.material.customProgramCacheKey=()=>e.name+"-leaves",e.castShadow){let a=new lr({depthPacking:wc,map:e.material.map,alphaTest:e.material.alphaTest,side:Ce});a.onBeforeCompile=s,a.customProgramCacheKey=()=>e.name+"-wind-depth",e.customDepthMaterial=a,i.track.push(a)}}}function gh(i,t,e,n,s){let r=t.map(([c,l])=>new O(c,e,l)),a=[0];for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c];i.beam(l.toArray(),h.toArray(),.018,"brass"),a.push(a.at(-1)+l.distanceTo(h))}for(let c of[r[0],r.at(-1)])i.cyl(c.x,c.y,c.z,.092,.026,13933378,.092,10,[0,0,0],!1),i.cyl(c.x,c.y+.015,c.z,.053,.02,1393746,.053,10,[0,0,0],!1);let o=i.glow(0,0,0,s,.38,.88);i.effects.push(c=>{let l=(.22*c+n)%1,h=l*a.at(-1),u=1;for(;u<a.length-1&&h>a[u];)u++;o.position.lerpVectors(r[u-1],r[u],(h-a[u-1])/(a[u]-a[u-1])),o.position.y+=.041,o.material.opacity*=Math.min(l*10,1,(1-l)*10)})}function bx(i){for(let t of[-1,1])for(let e=0;e<3;e++){let n=e*.149;if(i.key==="lab"){let s=1.2+t*(.95+n);gh(i,[[s,-1.64],[s,-1.33+n],[s+t*.62,-.71+n],[s+t*(1.4+e*.71),-.71+n]],.024,.061*e,5110766)}if(i.key==="spire"){let s=t*(2.32+n);gh(i,[[s,-13.86],[s,-12.37+n],[s+t*.84,-11.53+n],[t*(4.6+e*.69),-11.53+n]],3.426,.1*e,8911615)}if(i.key==="vault"){let s=t*(1.02+n);gh(i,[[s,-2.06],[s,-1.52+n],[s+t*.91,-.61+n],[t*(3.7+e*.31),-.61+n]],.027,.062*e,16698239)}}}function xh(i,t,e,n,s){for(let r=0;r<48;r++){let a=fe*r/48,o=Math.cos(a),c=Math.sin(a),l=r%4===0;i.box(t+s*o,e,n+s*c,l?.19:.089,.019,l?.039:.022,l?"brass":16108934,[0,-a,0],[1,1],16777215,!1),l&&i.cyl(t+(s-.165)*o,e,n+(s-.165)*c,.04,.023,5357758,.04,6,[0,0,0],!1)}}function Bc(i,t,e,n,s){let r=new Dn(1,0);for(let a=0;a<n;a++){let o=a*2.399,c=.77+2.27*i.r()**2,l=t+Math.cos(o)*c,h=e+Math.sin(o)*c*.68;if(h>4.9||Math.abs(l)>12.84||h<-2.43)continue;let u=.034+.058*i.r(),p=.029+.009*i.r();i.put(r,s[a%s.length],l,p,h,u,.012,u*.45,[.12,i.r()*kt,.19],[1,1],16777215,!1)}r.dispose()}function wr(i,t,e,n,s,r){let a=new ce,o=new Float32Array(r*3),c=new Float32Array(r*4);for(let u=0;u<r*4;u++)c[u]=i.r();let l=new _e(o,3).setUsage(xo);a.setAttribute("position",l);let h=new ps(a,new Wi({map:i.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:Nn}));h.frustumCulled=!1,i.scene.add(h),i.effects.push(u=>{for(let p=0;p<r;p++){let f=p*4,m=(c[f]+u*(.73+.34*c[f+1]))%1,g=c[f+2]-.5;l.setXYZ(p,t+g*s*(1+.5*m),e+(.34+c[f+1]*.84)*4*m*(1-m),n+m*c[f+3]*1.04)}l.needsUpdate=!0})}function Kf(i){if(i.key==="quay"){xh(i,0,.046,.95,1.933);for(let t of[-1,1]){Bc(i,t*7.21,t<0?2.55:1.23,77,t<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),Bc(i,t*2.8,-2.45,36,[16631680,16287883,16759505]);for(let e=0;e<3;e++){let n=t*1.91,s=5.31+[0,2.18,5.06][e];for(let r of[.58,.638,.696])i.hoop(n,r,s,.107,.022,13149291,kt/2)}}wr(i,0,2.836,-10.88,1.68,68)}if(i.key==="pass")for(let t of[-1,1]){wr(i,t*4.55,-2.25,-5.67,1.91,123),wr(i,t*5.32,2.13,-12.52,1.64,65);let e=i.glow(t*5.32,2.22,-12.37,8847359,3.03,.42);i.effects.push(n=>e.scale.x=3.03+.31*Math.sin(n*1.17));for(let n=0;n<6;n++){let r=t*(1.53+n*.41);i.plant(r,2.12,-6.56,.62+i.r()*.4,n%2?"ivy":"leaves",!1)}}i.key==="spire"&&(xh(i,0,3.442,-13.45,1.97),xh(i,0,.042,4,2.084)),["lab","spire","vault"].includes(i.key)&&bx(i)}var Kn=13999448,So=8736820,_h=2306372;function jf(i,t){let e={time:{value:0},charge:{value:0},tide:{value:new Bt(2809855)}};t.material.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 floorPoint;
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
      #include <opaque_fragment>`)},i.tide=e;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])i.hoop(0,.018,0,s,.022,s===1.89||s===4.49?So:Kn,kt/2);let n=(s,r,a,o,c,l)=>i.box(Math.cos(r)*s,.023,Math.sin(r)*s,a,o,c,l,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=fe*s/128,a=s%8===0;if(n(4.57,r,a?.32:.145,.018,a?.052:.022,Kn),s%2===0&&n(2.18,r,a?.19:.087,.022,.025,a?Kn:So),!!a){n(5.62,r,6.52,.018,.028,So),n(3.05,r+.049,1.12,.017,.016,Kn),n(3.05,r-.049,1.12,.017,.016,Kn);for(let o of[2.4,4.57,6.73]){let c=Math.cos(r)*o,l=Math.sin(r)*o,h=o===4.57?.139:.091;i.cyl(c,.039,l,h,.024,So,h*1.15,8),i.cyl(c,.054,l,h*.65,.024,Kn,h*.51,6)}}}i.cyl(0,.014,0,1.63,.044,_h,1.63,64),i.cyl(0,.039,0,1.58,.023,So,1.58,64),i.cyl(0,.051,0,1.545,.025,1255482,1.545,64),i.hoop(0,.071,0,1.36,.017,Kn,kt/2);for(let s=0;s<4;s++){let r=kt*(.25+s*.5);for(let a=-4;a<=4;a++){let o=.85*Math.cos(r)+a*.117*Math.sin(r),c=.85*Math.sin(r)-a*.117*Math.cos(r);i.box(o,.072,c,.38+.05*(a%2),.017,.041,Kn,[0,-r,0])}}i.box(0,.077,0,1.94,.028,1.94,Kn),i.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let a=s*(.064+.197*r),o=Math.sin(a)*9.39,c=-Math.cos(a)*9.39;if(i.cyl(o,.42,c,.105,.82,"brass",.085,8),i.cyl(o,.82,c,.137,.108,Kn,.068,8),i.cyl(o,.053,c,.16,.19,_h,.12,8),r===7)break;let l=a+s*.197,h=Math.sin(l)*9.39,u=-Math.cos(l)*9.39;for(let p of[.28,.7])i.beam([o,p,c],[h,p,u],.035,p>.5?Kn:_h)}}var Sx=14986585,wo=10311213,As=2437439,Mh=13937258;var Tn=[0,0,0],vh=[0,0,kt/2],wx=[kt/2,0,0],{sin:Ri,cos:yh}=Math,td={jelly:{map:"quay",build:Tx,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:Ex,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:Ax,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:Cx,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function ed(i){let t=i.battlefield;i.scene.fog=new ls(t.fog,20.5,t.far),i.scene.background.setHex(t.fog);let e=i.scene.children.find(n=>n.isHemisphereLight);e.color.setHex(t.sky),e.groundColor.setHex(t.base),i.clock={value:0},i.energy={value:0},i.crystals=[],i.effects.push(n=>i.clock.value=n),t.build(i),i.bossLamp=i.lamp(-3.81,2.98,1.89,4056570,5,6),i.battleLight=i.lamp(3.3,2.55,1,16756037,9,5),i.hit=i.lamp(0,1.56,1.5,8912895,0,5.88)}function nd(i,t){let e=new Le({side:Ge,depthWrite:!1,uniforms:{t:i.clock,power:i.energy},vertexShader:`varying vec3 ray;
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
      }`}),n=i.mesh(new cr(69,48,24),e,0,4.7,16);n.renderOrder=-10,n.name=t?"aurora":"evening"}function Oc(i,t,e,n,s=.028,r=Mh){let a=t;for(let o=1;o<=12;o++){let c=o/12,l=t.map((h,u)=>h+(e[u]-h)*c-(u===1?n*4*c*(1-c):0));i.beam(a,l,s,r),a=l}}function Qf(i,t,e,n){i.cyl(t,n*.5-.47,e,.17,n+.94,"wood",.158,10),i.cyl(t,n+.033,e,.184,.089,wo,.18,10);for(let s of[.12,.184,.248,.312])i.hoop(t,n-s,e,.172,.036,Mh,kt/2)}function Tx(i){nd(i,!1),i.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,a=-27-i.r()*4.88;if(Math.abs(r-2.3)<5)continue;let o=1.44+2.74*i.r();i.cyl(r,-1.82,a,4.06,o,6895662,.02,9,Tn,!1)}i.box(0,-.37,1.48,23,.51,7.61,"wood",Tn,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,a=-11.5;for(;a<11.49;){let o=Math.min(3.34+i.r()*3.99,11.5-a);i.box(a+o*.5,-.091-i.r()*.007,r,o-.018,.18,.467,"wood",Tn,[o/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let c of[a+.129,a+o-.13])if(o>.45)for(let l of[-.132,.132])i.cyl(c,.002,r+l,.022,.008,As,.025,6,Tn,!1);a+=o}}i.box(0,.018,-2.41,22.94,.203,.156,"walnut",Tn,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;Qf(i,r,-2.25,.85),s<3&&Oc(i,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&i.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){i.barrel(s*7.69,-1.38,1.28),i.barrel(s*8.57,-.93,.93),i.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),i.pot(s*7.095,-1.38,.6,"pink"),i.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),i.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),Oc(i,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),Mo(i,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),Qf(i,s*6.11,4.3,1.09),i.barrel(s*6.55,4.28,1.33),i.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)i.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,Mh,kt/2);i.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",Tn,[4,2]);for(let r=0;r<2;r++)Ci(i,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);i.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),i.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let a=s*(6+r*3.95),o=-21-r*1.68;Sr(i,a,-1.58,o,1.73,2.7+i.r()*3.01,13074784,r%2?"greenroof":"clay")}}bo(i,-3.22,-8.36),bo(i,4.72,-9.41),bo(i,10.54,-19.2,!1);let t=-2.12,e=-17.59;i.cyl(t,-1.23,e,3.56,1.42,"quaywall",2.44,10),Sr(i,t,-.94,e,.72,4.67,16310200,"clay"),i.cyl(t,3.029,e,.751,.97,7287591);for(let s=0;s<9;s++){let r=fe*s/9;i.panel(t+.76*Ri(r),3.035,e+.76*yh(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])i.cyl(t,s,e,.739,.27,9644837);i.cyl(t,2.43,e,1.112,.156,"wood"),i.glow(t,2.97,e+.91,16759883,3.44,1.8);let n=i.luminous(new cr(.128),t,3.105,e+.85,16766813,3.8);i.effects.push(s=>n.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,yh(s*1.7))**9)),i.glow(4.37,3.93,-25,16758370,9.54,.96),i.glow(4.38,3.92,-25,16769447,3.38,1.86),i.lamp(1.7,3.7,-2.5,16745524,14,8),i.lamp(-6.24,2,-.33,16755802,6,4.1)}function Ex(i){i.water(0,-1.09,-7.2,47,42,!1,!0),i.box(0,-.397,.91,22.5,.7,6.94,"brass",Tn,[6,2]);for(let e=-5;e<=5;e++){let n=e*2.04;i.box(n,-.074,.94,2.012,.148,6.86,"slate",Tn,[.76,2.47],8753305);for(let s of[-2.35,4.16]){i.box(n,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])i.cyl(n+r,.046,s,.056,.034,wo,.058,6)}for(let s=0;s<5;s++)i.box(n,.012,-1.79+s*.129,1.23,.028,.081,As)}for(let e of[-.99,2.3]){for(let n of[-.115,.115])i.box(0,.018,e+n,22.45,.042,.054,wo);for(let n=-8;n<=8;n++){let s=i.luminous(new Pe(1.21,.028,.055),1.32*n,.03,e,445406);i.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,yh(r*3.46-n*.51*Math.sign(e)))**7+i.energy.value*.55))}}i.box(0,2.44,-10,30,13,1.06,"brick",Tn,[6,4],3293519);for(let e of[-1,1]){let n=e*5.54;i.arch(n,1.91,-8.13,3.14,"slate"),i.water(n,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])i.column(n+r,-8.18,11,.46,"slate",-3);i.wheel(n,1.38,-6.81,2.674,.362*e),i.cog(n,1.38,-6.47,1.04,-.558*e,8607041),i.hoop(n,1.38,-6.21,.42,.064,Sx),i.glow(n,1.38,-6.03,1502975,2.4,.79),wr(i,n,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let a=e*(8.03+.74*r),o=-3.9+r*.8;i.cyl(a,2,o,.291,10,"brass");for(let c of[-.27,.47,2.98,3.36,5.37])i.cyl(a,c,o,.387,.165,As);e===1&&i.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,vh)}let s=e*1.89;i.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)i.cyl(s,r+.27,-6.53,.377,.121,As);i.lantern(s,2.67,-6.113,.82),Oc(i,[e*10.21,5.79,-4.23],[e*.49,4.46,-6.13],1.32,.068,As),Oc(i,[e*10.3,6.55,-4.22],[e*.48,4.81,-6.12],1.11,.034,wo),i.rail(e<0?-11:6.37,e<0?-6.37:11,-2.24,0,!0,.89),i.lamp(e*5.2,2.05,-4.71,e<0?3312639:16738343,17,6.2),i.lantern(e*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){i.cyl(e*7.85,r,3.21,.165,4.24,"brass",.165,14,vh);for(let a=0;a<3;a++)i.cyl(e*(6.11+a*1.21),r,3.21,.219,.102,As,.224,12,vh)}}i.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",Tn,[3,1]),i.panel(0,1.095,-6.59,3.47,4.51,"lift"),i.cyl(0,2.21,-6.27,1.31,.39,As,1.31,36,wx),i.put(new Pn(1.145,56),"dial",0,2.21,-6.054),i.hoop(0,2.21,-6.017,1.134,.064,wo);let t=i.luminous(new Pe(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);i.effects.push(e=>t.rotation.z=.69*Ri(e*1.81)-i.energy.value*.64),i.lamp(0,2.89,-4.47,16741934,7.33,4.5),i.lamp(0,.39,-1.35,1223386,3.3,3.14)}function Ax(i){i.water(0,-1.25,-14,64,57);for(let o=-8;o<=8;o++){let c=o*2.38,l=-16-i.r()*3.4,h=5.43+3.27*i.r();i.box(c,h/2-2.71,l,2.89,h,3.82,"moss",Tn,[1.4,3],9945508,!1),i.tree(c,l,h*.78,o%4?"pine":"autumn",h-2.71),(Math.abs(o)<2||o===4||o===-4)&&i.water(c,h*.5-2.75,l+1.97,2.34,h,!0,!0),i.plant(c,h-2.79,l+1.92,2.26,"ivy",!1)}for(let o=-2;o<=2;o++){let c=o*5.6;i.column(c-2.8,-11,5.43,.54,"moss",-2.16),i.arch(c,1.19,-11,2.79,"moss"),i.box(c,3.99,-11,5.61,.66,1.21,"moss",Tn,[3,1]),i.rail(c-2.8,c+2.8,-10.58,4.32,!0,.42);for(let l=0;l<7;l++)i.plant(c-2.62+l*.84,3.72+i.r()*.45,-10.29,1.05+i.r(),l%3?"ivy":"leaves",!1)}i.box(0,-.74,1.16,21,1.38,6.42,"moss",Tn,[7.7,2.4]),i.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let o=0;o<14;o++){let c=(o-6.5)*1.5;i.box(c,.056,-1.768,1.462,.207,.455,"cobble"),o%3!==0&&i.plant(c,.188,-1.74,.61+i.r()*.42,"grass",!1),o%4===0&&i.plant(c-.27,.187,-1.48,.62,"daisy",!1)}for(let o of[-1,1]){for(let c=0;c<4;c++){let l=o*(3.82+c*2.01),h=-7.5+i.r()*1.7,u=i.r()*2.17+1.93;i.box(l,u*.5-1.75,h,2.48,u,3.4,"moss"),i.tree(l,h,4.54+i.r()*1.93,c===1&&o<0||c===2?"autumn":"leaves",u-1.76);for(let p=0;p<4;p++)i.plant(l-.93+p*.57,u-1.68,h+1.71,.87+i.r()*.91,"ivy",!1)}for(let c=0;c<2;c++){let l=o*(1.85+c*1.17),h=1.98-c*.54,u=-7.54-c*.71;i.box(l,h*.5-1.01,u-.51,1.44,h+2.12,1.11,"moss"),i.water(l,h*.5-.67,u+.096,1.24,h+1.34,!0,!0),wr(i,l,-1.17,u+.24,1.46,102),i.glow(l,-.73,u+.29,9107963,3.58,.63)}i.tree(o*8.47,-1.23,5.85,o<0?"autumn":"leaves",0),i.rail(o<0?-8.3:5.42,o<0?-5.42:8.3,-1.67,.08,!0,.69),i.column(o*7.17,-1.47,2.32,.264,"moss"),i.lantern(o*7.17,2.33,-1.47,.87);for(let c=0;c<14;c++){let l=(4.25+i.r()*4.16)*o,h=2.96+i.r()*.82;i.plant(l,.28,h,.63+i.r()*.746,c%4===1?"daisy":c%3?"grass":"ivy",!1)}i.tree(o*8.91,3.74,5.44,o>0?"autumn":"leaves",-.87);for(let c=0;c<6;c++)i.plant(o*(6.77+.3*Ri(c)),.88+c*.27,4.02,.83+i.r(),c%3?"leaves":"pink",!1);Bc(i,4.71*o,.81,83,[16772471,16744769,16761672,11747607]),i.lamp(o*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let o of[-1,1])for(let c=0;c<5;c++){let l=o*(1.47+.28*c),h=-7.27-c*.14;i.plant(l,1.88-.118*c,h,.55+i.r()*.71,"ivy",!1),i.plant(o*(3.29+i.r()*1.47),.26+i.r()*1.6,-4.86,1.24+c*.23,"leaves")}i.wheel(-6.83,.223,-5.68,1.412,.267);for(let o of[-1,1]){let c=i.glow(1.27*o,-.54,-6.54,10350330,4.27,.76);i.effects.push(l=>{c.position.y=-.5+.116*Ri(1.87*l+o),c.scale.x=6.32+.49*Ri(l+1.25*o)});for(let l=0;l<14;l++){let h=o*(1.71+l*.287),u=.184+i.r()*.14;i.plant(h,u,-1.9,.56+.51*i.r(),l%4?"grass":"daisy",!1)}}i.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let t=49,e=new Dn(1,0),n=new Oe,s=new ds(e,n,t),r=new Me;s.frustumCulled=!1,i.scene.add(s);let a=Array.from({length:t},(o,c)=>(s.setColorAt(c,new Bt([16757010,15881245,16507487,10467873][c%4])),[i.r(),i.r(),i.r(),i.r()]));i.effects.push(o=>{for(let[c,[l,h,u,p]]of a.entries()){let f=(l+o*(.099+.062*h))%1;r.position.set(h*24-12+f*3.4+.61*Ri(o*1.5+c),6.45-7.17*f,u*11-7.02+Ri(o+c)*.35),r.rotation.set(o*3+c*.47,1.46*c+o*.96,Ri(c+o*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*p),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function Cx(i){nd(i,!0),i.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let t=i.mesh(new Pn(9.69,64),new Un({map:i.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);t.material.map.repeat.set(4,4),t.rotation.x=-kt/2,t.receiveShadow=!0,jf(i,t);for(let e=-9;e<=9;e++){let n=e*2.31,s=-21-i.r()*6,r=6+i.r()*4.14;Sr(i,n,-8,s,.92+.63*i.r(),r,4279928,e%3?"greenroof":"redroof"),i.glow(n,r-8.91,s+1.42,16760153,2.07,.89)}for(let e of[-1,1]){i.column(e*8.77,-5.66,13,.538,"slate",-4.36),i.panel(e*8.75,3.71,-5.03,1.09,3.72,"banner"),i.cog(e*8.76,2.13,-4.85,1.3,.19*e);for(let n=0;n<3;n++){let s=e*(3.74+n*1.59),r=-8.23+n*1.18,a=.91+.52*n;i.column(s,r,a,.171,"brass"),i.crystals.push(i.gem(s,a+.66,r,.226+n*.027,9437183))}i.column(e*6.34,4.31,1.65,.284,"slate"),i.lantern(e*6.34,1.67,4.31,1.02),i.lamp(e*6.12,.86,-4.15,2252799,9,6.8)}Fc(i,0,2.74,-11.37,2.57);for(let e=0;e<3;e++){let n=i.luminous(new oi(3.81+e*.59,.018,6,112,5.45),0,2.74,-11.38,e===1?4713724:16757856,1.99);i.effects.push(s=>n.rotation.set(.38+e*.81,1.09*e-.42,s*(e===1?.27:-.16),"ZYX"))}for(let e of[-1,1])for(let n=0;n<6;n++){let s=a=>[e*(3.24+a*1.33),3.77+.76*Ri(a*2.58+e),-13.98-a*.32],r=s(n);i.glow(...r,16768906,.71,1.26),n&&i.beam(s(n-1),r,.021,14596476)}i.lamp(0,2.76,-7.86,3395327,16,7.9)}function id(i){for(let t of i.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(t.name))continue;let e=t.material;e.customProgramCacheKey=()=>i.pic+"-etched-"+t.name,e.onBeforeCompile=n=>{n.uniforms.t=i.clock,n.vertexShader=`varying vec3 wp;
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
        #include <opaque_fragment>`)}}}var Cs=15182930;var bh=2306881,sd=10047528;var EM=[-kt/2,0,0];function Sh(i,t,e,n,s,r,a="brick",o=0,c=4){i.box(t,o-.95,e,n,1.88,s,a,[0,0,0],[Math.ceil(n/2.8),1]),i.floor(t,e,n,s,r,Math.ceil(n/c),Math.ceil(s/c),o);for(let l of[-1,1])i.box(t,o-.09,e+s*l/2,n+.07,.17,.17,a,[0,0,0],[n*.42,1])}function Rx(i){Es(i,1),i.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let e of[-1,1])i.box(e*5.29,-1.24,5.32,7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),i.panel(e*5.29,-.78,6.69,7.82,1.35,"shelf",[0,0,0],[5,1]),i.box(e*5.29,-.04,5.32,7.81,.08,2.61,"wood",[0,0,0],[3,1]),i.rail(e<0?-9:1.42,e<0?-1.42:9,3.97,0,!0,.56),i.box(e*6.81,-.39,6.98,4.03,2.1,.74,"wood"),i.panel(e*6.81,-.39,7.371,3.98,2.07,e<0?"horology":"shelf",[0,0,0],[2,1]),i.lantern(e*4.67,-1.4,7.01,1,1.53,!0),i.column(e*8.91,9,6.75,.29,"wood",-1.41),i.box(e*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),i.lantern(e*3.78,-.33,10.5,.83),i.box(e*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),i.box(e*5.41,1.17,-5.1,9.47,10,1.94,"brick");i.floor(0,8.91,14,1.53,"rug",5,1,-1.38),i.rail(-8.81,8.72,10.96,-1.4,!0,.6),i.scene.background.setHex(1248794),Sh(i,0,-.19,20.6,8.36,"walnut","wood",0,3.82),i.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),i.floor(0,1.18,17.94,1.49,"rug",5,1,.016);for(let e=-4;e<=4;e++){let n=e*2.23;i.column(n-1.12,-4.03,6.8,.142,"wood"),i.panel(n,2.46,-4.19,2.17,4.86,e===0||e===-2?"window":"shelf",[0,0,0],[1,2]),e%2&&i.lantern(n-1.04,3.7,-3.7,.89,0,e===-1||e===3)}i.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),i.panel(1.2,3.57,-3.89,3,3,"rose"),i.hoop(1.2,3.57,-3.81,1.51,.065,Cs),i.glow(1.2,3.57,-3.38,4259812,3,.59);for(let e of[-7.6,7.5])i.box(e,1.82,-2.69,2.76,3.64,2.71,"brass"),i.panel(e,1.74,-1.3,2.34,3.42,e<0?"portal":"lift"),i.arch(e,2.43,-1.28,1.21,"brass"),i.pot(e-Math.sign(e)*1.72,-1.22,.73,"daisy");i.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),i.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),i.box(-5.27,2.11,-2.46,2.22,1.59,.64,bh),i.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),i.glow(-5.24,2.09,-1.95,3604402,2.28,.45),i.lantern(-3.47,1.38,-1.64,.76,0,!0),i.cog(-2.32,1.82,-3.56,1.29,.31),i.cog(-1.26,.43,-3.53,.56,-.69);for(let[e,n,s]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,bh]])i.cyl(1.2,n,-2.82,e,.25,s,e,24);let t=i.mesh(new Pe(1.56,.21,1.56),new Un({map:i.tex("chip"),emissive:55807,emissiveMap:i.tex("chip")}),1.2,1.93,-2.65,!0);i.effects.push(e=>{t.rotation.set(.61,e*.64,.39),t.position.y=1.88+.13*Math.sin(2.2*e)}),i.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),i.glow(1.2,1.61,-2.34,2150143,3,.64);for(let e=0;e<2;e++)i.hoop(1.2,1.14+e*.34,-2.82,1.07+e*.19,.023,Cs,kt/2+.19*e);for(let e=0;e<2;e++){let n=e?4.42:-4.5;i.box(n,.57,4.72,6.41,1.12,1.26,"wood",[0,0,0],[3,1]),i.box(n,1.17,4.72,6.51,.17,1.4,"walnut"),i.lantern(n-.67,1.24,4.78,.99,0,!0);for(let s=0;s<10;s++)i.box(n+1.23,1.28+s*.081,4.6,.91,.077,.58,[sd,bh,Cs][s%3],[0,i.r()*.3,0]);i.pot(n+(e?1:-1)*2.24,4.56,1.37,"leaves",1.21)}for(let e of[-9.34,9.34]){for(let s=-1;s<3;s++)i.column(e,s*1.8,6.6,.24,"wood");let n=Math.sign(e);i.box(e+n*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let s=0;s<5;s++)i.panel(e+n*.26,1.55,-3.22+s*1.82,1.74,3.1,"shelf",[0,-kt/2*n,0]);i.plant(e,1.49,3.65,3.01,"pine")}}function Ix(i){Es(i,1),i.water(0,-2.44,0,80,80,!1,!0),i.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]),i.rail(-10,10,9.33,-1.5,!0,.56);for(let n of[-1,1])i.rail(n<0?-7.87:1.65,n<0?-1.65:7.87,6.15,-1.5,!0,.53),i.lantern(n*6,-1.5,9.13,.86,1.57,!0),i.cyl(n*7,.02,3.82,.71,1.31,"brass",.75,18,[kt*.5,0,0]),i.cyl(n*11,1,8,.51,8,"brass"),i.cog(n*11,1.5,8,1.27,.27*n),i.water(n*7,-.91,4.23,1.16,3.21,!0,!0);i.box(0,-.99,8.88,1.88,1.05,.9,"brass"),i.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),Sh(i,0,0,20,6.75,"slate");for(let n of[-1,1]){Sh(i,n*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let r of[-.79,1.52])i.rail(n<0?-14.61:9.86,n<0?-9.86:14.61,r,0,!0),i.column(n*8.96,r,3.45,.15,"brass");i.lantern(n*8.96,2.18,1.49,.92);for(let r=0;r<3;r++)for(let a of[-3.13,2.86])i.box(n*4.51,.02,a+r*.052,8.97,.03,.021,Cs),i.cyl(n*(.6+r*.18),.035,a+r*.052,.092,.04,sd);let s=i.luminous(new Pe(6.79,.02,.057),n*3.54,.03,-1.15,16732039);i.effects.push((r,a)=>s.material.color.setHex(a.pump>=2?2025954:15087700).multiplyScalar(1.65+.8*Math.sin(r*4)))}i.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let n=-3;n<=3;n++){let s=n*3.78;i.column(s,-6.4,9,.52,"slate",-2),i.arch(s+1.89,2.53,-6.41,1.84),i.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),i.cyl(s,2.4,-5.67,.21,9,"brass"),i.lantern(s,1.36,-5.29,.9)}for(let n of[-4.87,4.87]){i.wheel(n,1.56,-4.97,2.28,n>0?.55:-.55);let s=i.scene.children.at(-1);i.effects.push((r,a)=>s.rotation.z=Math.sign(n)*r*(a.pump>=2?.55:.074)),i.lamp(n,1.88,-3.1,n>0?16740659:2752511,12,5.54),i.box(n,.66,-2.7,2.22,1.29,1.21,"brass"),i.panel(n,1.15,-2,1.52,1.24,n>0?"chip":"scope",[-.28,0,0]),i.rail(n-2.91,n+2.91,3.37,0,!0),i.lantern(n,.01,3.14,.93,1.64,!0),i.barrel(n*1.29,3.21)}for(let n of[-1.74,1.74])i.column(n,-4.19,6.15,.31,"brass",-1.36),i.cyl(n,1.51,-3.61,.153,6,"brass"),i.cog(n,3.31,-3.51,.78,n*.22);let t=i.mesh(new Pe(2.96,4.49,.44),new Oe({map:i.tex("lift")}),0,1.26,-4.48,!0),e=i.gem(0,1.94,-3.3,.37,16663723);i.lamp(0,2.4,-2.61,16333471,9,4.31),i.effects.push((n,s)=>{t.position.y+=(s.pump>=3?5.04-t.position.y:1.26-t.position.y)*.1;let r=s.pump>=2?6291455:16729755;e.core.material.color.setHex(r).multiplyScalar(3),e.halo.material.color.setHex(r)});for(let n of[-1,1])for(let s=0;s<3;s++)i.cyl(n*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,kt/2])}function Px(i){i.water(0,-4.7,-16,100,80,!1,!0),Es(i);for(let t=-7;t<=7;t++){let e=t*3.42,n=-25-i.r()*4,s=4+i.r()*6;Sr(i,e,-3,n,1.41,s,3360375,t%3?"greenroof":"redroof"),i.glow(e,s-3,n+1.6,16758856,2.22,.82)}for(let t of[-1,1]){i.rail(t<0?-9.65:3.17,t<0?-3.17:9.65,.11),i.rail(t<0?-9.65:.26,t<0?-.26:9.65,7.89),i.rail(t<0?-8:3.1,t<0?-3.1:8,-4.07,1.8),i.rail(t<0?-7.18:2,t<0?-2:7.18,-15.49,3.4),hi(i,t*9.62,.5,7.95),hi(i,t*7.86,-8,-4,1.8);for(let[e,n,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])i.lantern(t*e,s,n,.96,1.59,e<3.5);for(let[e,n,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])i.column(t*e,n,2.29,.5,"slate",s),i.gem(t*e,s+3.33,n,.65);i.box(t*7.4,1.76,.06,2.83,4.65,1.3,"brick"),i.panel(t*7.4,1.57,.73,2.1,3.14,"lift"),i.arch(t*7.4,2.33,.78,1.07,"brass"),i.lantern(t*7.36,.12,7.78,1,1.94),i.tree(t*8.92,8.46,4.54,"autumn",-1),i.column(t*8.49,-7.62,9,.51,"brass",-1.51),i.panel(t*8.49,5.27,-6.99,1.03,2.91,"banner"),i.column(t*7.45,-14,13,.61,"slate",-1.84),i.cog(t*7.42,4.13,-13.39,1.42,t*.26),i.water(t*6.27,-.19,-16,1.21,7.76,!0,!0),i.lamp(t*4.16,5.23,-15.53,3334143,11,6);for(let e=0;e<3;e++)i.box(t*(2.58+e*.18),.014,4,.034,.026,7.94,Cs)}i.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),i.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]);for(let t=0;t<3;t++)i.hoop(0,.02,4,1.82+t*.18,.022,Cs,kt/2);i.floor(0,4,3.42,3.42,"compass",1,1,.017),i.floor(0,-6,3.63,3.63,"mosaic",2,2,1.822);for(let[t,e]of[[1.73,1.95],[1.48,2.19],[1.19,2.42]])i.cyl(0,e,-8.16,t,.29,"brass",t,18);i.gem(0,3.36,-8.16,.37),i.hoop(0,3.43,-13.45,2.04,.037,Cs,kt/2),i.lamp(0,5.36,-14.68,3267071,21,7.8),Fc(i,0,6.78,-16.04,2.38)}var rd={quay:Yf,lab:Rx,pass:Zf,vault:Ix,spire:Px,arena:ed,clock:mh,customs:mh};function wh(i,t){let e=t?1600:1152,n=e*9/16;i.setSize(e,n,!1);let s=new hs,r=new _s(-1,1,1,-1,.1,10);r.position.z=1;let a=i.extensions.has("EXT_color_buffer_float")?ci:bn,o=new un(e,n,{type:a,depthTexture:new ms(e,n),samples:t?4:0}),c={pic:{value:o.texture},depthMap:{value:o.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new Dt(e,n)},nearFar:{value:new Dt(.3,120)},phase:{value:0}},l={quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(c,{sunDepth:{value:null},worldFromEye:{value:new Zt},lightFromWorld:{value:new Zt},haze:{value:new O},viewAngle:{value:new Dt}});let h=new Le({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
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
    }`}),u=new be(new dn(2,2),h);return s.add(u),{render(p,f,m,g,x,d,b,v){c.focus.value=m,c.aperture.value=g*(d==="arena"?.67:1),i.setRenderTarget(o),i.render(p,f),c.sunDepth.value=x.shadow.map.texture,c.lightFromWorld.value.copy(x.shadow.matrix),c.worldFromEye.value.copy(f.matrixWorld),c.viewAngle.value.set(1/f.projectionMatrix.elements[0],1/f.projectionMatrix.elements[5]),c.phase.value=b,c.haze.value.fromArray(v||l[d]),i.setRenderTarget(null),i.render(s,r)},present(){i.setRenderTarget(null),i.render(s,r)},dispose(){h.dispose(),u.geometry.dispose(),o.dispose()}}}var Lx=De.smoothstep;function Th(i,t,e=.54){return i+e*t*Lx(i,0,.15)}function Ji(i,t){let e=document.createElement("canvas");e.width=i.width,e.height=i.height;let n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(i,0,0);let s=n.getImageData(0,0,e.width,e.height).data,r=yo(e,!0);return r.wrapS=r.wrapT=ii,{map:r,data:s,slope:t}}function jn(i,t,e,n,s,r=null,{size:a=112,height:o=96,base:c=104}={}){let l=[],h=[],u=[],p=[],f=[],m=[],g=new Int32Array((a+1)*(a+1)).fill(-1),x=(M,T)=>M>=0&&M<a&&T>=0&&T<a&&e.data[((i*a+T)*e.map.image.width+t*a+M)*4+3]>120,d=new Float32Array(a*a);for(let M=1;M<a-1;M++)for(let T=1;T<a-1;T++){let E=M*a+T;x(T,M)&&(d[E]=Math.min(8,d[E-1]+1,d[E-a]+1,d[E-a-1]+1.41,d[E-a+1]+1.41))}for(let M=a-2;M>0;M--)for(let T=a-2;T>0;T--){let E=M*a+T;d[E]=Math.min(d[E],d[E+1]+1,d[E+a]+1,d[E+a+1]+1.41,d[E+a-1]+1.41)}function b(M,T){let E=M+T*(a+1);if(g[E]>=0)return g[E];let C=(M-a/2)/o,_=(c-T)/o,S=.023,U=T*a+M,F=Math.min(d[U],d[U-a],d[U-1],d[U-a-1]),R=.001+(.004+n(C,_))*Math.min(1,F/6),A=(n(C-S,_)-n(C+S,_))/(2*S),N=(n(C,_-S)-n(C,_+S))/(2*S),I=Math.hypot(A,N,1),[z,B]=s(C,_),k=l.length/3;g[E]=k;for(let q of[1,-1])r?r(l,C,_,R,q,M,T):l.push(C,Th(_,q*R,e.slope),q*R-_*.086),h.push(A/I,(N+.12)/I,q/I),u.push((t*a+M)/e.map.image.width,1-(i*a+T)/e.map.image.height),f.push(...z),m.push(...B);return k}function v(M,T){p.push(M,T+1,T,M,M+1,T+1)}for(let M=0;M<a;M++)for(let T=0;T<a;T++)if(x(T,M)){let E=b(T,M),C=b(T+1,M),_=b(T+1,M+1),S=b(T,M+1);p.push(E,S,_,E,_,C,E+1,C+1,_+1,E+1,_+1,S+1),x(T-1,M)||v(E,S),x(T,M+1)||v(S,_),x(T+1,M)||v(_,C),x(T,M-1)||v(C,E)}let y=new ce;for(let[M,T,E]of[["position",l,3],["normal",h,3],["uv",u,2],["skinWeight",m,4]])y.setAttribute(M,new ee(T,E));return y.setAttribute("skinIndex",new cs(f,4)),y.setIndex(p),y.computeBoundingBox(),y.computeBoundingSphere(),y.boundingSphere.radius+=.23,y}var ad=["captain","qi","kid","merchant","owl"],Eh=[-1,1,1,1,-1],od=112,Tr=Math.PI/4,Ah=De.clamp,We=De.smoothstep,To=i=>Math.atan2(Math.sin(i),Math.cos(i)),Dx=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function Ux(i,t,e){let n=i===4,s=t===2||t===3,r=i===0||i===3,a=(c,l)=>{let h=(g,x,d,b,v)=>v*Math.sqrt(Math.max(0,1-((c-g)/d)**2-((l-x)/b)**2));if(n)return .01+Math.max(h(.031,.51,.26,.34,.109),h(t===1?.144:t===2?.207:0,.553,.2,.196,.106));let u=h(s?.015:0,i===0?.774:.805,i===0?.25:.213,.227,.148),p=h(0,.504,s?.176:.233,.294,.132),f=h(0,.314,s?.19:r||i===2?.285:.19,.233,r?.112:.09),m=h(Math.sign(c)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(u,p,f,m)*We(l,0,.095)};function o(c,l){if(n){let x=t===2?.133:t===1?.074:0,d=Math.max(We(-c+x,.132,.257),We(c-x,.162,.245))*We(l,.239,.475),b=(1-d)*(1-We(l,.17,.41)),v=(1-d-b)*We(l,.44,.55);return[[0,c<0?3:4,5,2],[1-d-b-v,d,b,v]]}let h=Math.abs(c),u=We(l,.22,.54),p=We(l,.572,.677),f=u*(1-p)*We(h,s?.035:.112,s?.107:.205)*(1-We(l,.557,.636)),m=i===0||i===2?We(h,.126,.253)*We(l,.428,.676)*(1-We(l,.76,.87)):0,g=(1-u)*We(h,.113,.22)*We(l,.036,.178)*(r||i===2?1:.28);return m>.001?[[0,1,2,6],[1-u,u*(1-p)*(1-m),u*p*(1-m),u*m]]:[[0,1,2,f>g?c<0?3:4:5],[1-u-g,u*(1-p)-f,u*p,f+g]]}return jn(i,t,e,a,o)}function Nx(i,t,e){let n=B=>{let k=t.get(e,B);return i.track.includes(k)||i.track.push(k),k},s={value:new jt},r={value:new O},a={value:new Dt(t.map.image.width,t.map.image.height)},o={value:0},c=new Oe({map:t.map,side:yn});c.onBeforeCompile=B=>{Object.assign(B.uniforms,{gleam:o,atlasPixels:a,poseInfo:s,lid:r}),B.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
`+B.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let l=new ri(n(0),c);l.castShadow=l.receiveShadow=!0,l.name=ad[e]+"-volume",l.renderOrder=2;let h=new Ke,u=new Ke,p=new Ke,f=new Ke,m=new Ke,g=new Ke,x=new Ke;h.add(u,g),u.add(p,f,m),p.add(x),u.position.y=.36,p.position.y=.255,f.position.set(-.13,.212,0),m.position.set(.13,.212,0),g.position.y=.42,x.position.y=.12;let d=new Si([h,u,p,f,m,g,x]);l.add(h),l.bind(d),i.track.push(d),i.scene.add(l);let b=i.contact(0,0,0,1,1,.83),v=e===4?[]:[-1,1].map(()=>i.contact(0,0,0,1,1,.98)),y=Eh[e]*Tr,M=Eh[e],T=!1,E=0,C=0,_=0,S=!1,U=0,F=0,R=0,A=0;function N(B,k){let q=To(B-y);y+=Ah(q,-k*7.45,k*7.45);let J=To(y-M*Tr);U=Math.max(0,U-k),Math.abs(J)>.49&&U===0&&(M+=Math.sign(J),M>4&&(M-=8),M<-4&&(M+=8),A=1,U=.081),A=Math.max(0,A-k*6.2)}let I=B=>{l.visible=b.visible=B;for(let k of v)k.visible=B};function z(B,k,q,J,ut,wt){I(!0);let It=we(B.x),Pt=Ee(B.y),$=hn(i.key,It,Pt),tt=we(k.x)-It,ft=Ee(k.y)-Pt,pt=Math.hypot(tt,ft),mt=B.height/90,G=e===4,rt=k.speaker===B.id,at=k.partner===B.id||pt<(T?4.7:3.67)&&nn(i.key,It,Pt,we(k.x),Ee(k.y)),et=J*(1+e*.072)+e*1.73;o.value=et*1.46;let Q=(et+e*2.5)%13.4,lt=wt&&!T&&!at&&Q>6&&Q<10;_=Math.max(0,_-ut),at?(E=0,!T&&_<=0&&(C=.98,_=6.4),T=!0):(E+=ut)>.84&&(T=!1),rt&&!S&&(C=.84),S=rt,C=Math.max(0,C-ut);let gt=lt?[0,-2,0,0,-1][e]*Tr:Eh[e]*Tr;T&&(gt=at&&pt>.12?To(Math.atan2(tt,ft)-q):y),wt?N(gt,ut):(y=gt,M=Math.round(gt/Tr),A=0);let ct=To(y-M*Tr),St=Math.abs(M),Xt=wt&&lt?We(Q,6.64,7.16)*(1-We(Q,8.1,8.56)):0,Ot=wt?Math.max(Math.sin(Math.PI*C),Xt):0,L=wt?Math.sin(et*2.52):0,w=wt?Math.sin(et*2.17+Math.sin(et*.87)):0;R+=(Number(rt)-R)*(1-Math.exp(-10*ut)),F=G&&St===0&&wt&&et%4.6<.146?5:St,!G&&St===0&&Ot>.15&&!A&&((e===0||e===2)&&(F=Ot>.59?6:5),e===1&&(F=Ot>.58?7:5),e===3&&(F=Ot>.8?7:Ot>.47?6:5)),Xt>.48&&St===0&&(e===0||e===2)?F=7:Xt&&e!==3&&(F=St),l.geometry=n(F);let H=G?M<0&&St!==4?-1:1:M>0&&St!==4?-1:1;l.scale.set(H*mt,mt,mt);let Y=G?.43+.056*L+.034*Math.sin(et*10.6):0;l.position.set(It,$+.004+Y,Pt),l.rotation.y=q+Ah(ct,-.47,.47)*.36;let nt=Dx[e]?.[F],Z=wt&&nt?Math.max(0,Math.min(1,(.092-Math.abs((et+2.93)%4.11-2.01))/.028)):0;s.value.set(F*od,e*od,Z,R),nt&&r.value.set(...nt);let yt=wt?.032*Math.sin(et*3.12)+.143*Ot+R*.078*Math.sin(et*7.84):0;if(u.position.y=.36+.008*L-.009*A+.006*R,u.rotation.set(.033*Ot,H*ct*.074,.014*w),p.rotation.set(yt,H*Ah(To(gt-y)*.24+ct*.24,-.23,.23),.024*w-.043*Ot),x.rotation.set(.039*w,.053*L,.061*w),g.rotation.set(.053*w,w*.075,.037*L),G){let it=wt?Math.sin(et*10.6):.15;f.rotation.set(0,it*.48,-it*.38),m.rotation.set(0,-it*.47,it*.38),p.rotation.z+=w*.108}else{let it=F===7&&e===2?.17*Math.sin(et*12):0,Tt=e===0?.16:e===1?.26:e===2?.31:.154;f.rotation.set(.061*L-Tt*Ot,0,-.052*w-.131*Ot+it),m.rotation.set(-.051*L+Tt*Ot,0,.046*w+.11*Ot)}b.position.set(It,$+.018,Pt+.026),b.scale.set(mt*(G?.96:1.29),mt*(G?.45:.59),1),b.material.opacity=G?.47:.92;for(let it=0;it<v.length;it++){let Tt=(it?1:-1)*(St===2?.033:e===3?.117:.09)*mt;v[it].position.set(It+Tt,$+.026,Pt+.032),v[it].scale.set(.36*mt,.205*mt,1)}}return{display:I,update:z,stats:()=>({pose:F,position:l.position.toArray(),facing:M,attention:R,blink:s.value.z,faces:l.geometry.index.count/3,depth:l.geometry.boundingBox.max.z-l.geometry.boundingBox.min.z,visible:l.visible})}}function cd(i){let t=Ji(i.residents),e=new Map;t.get=(r,a)=>{let o=r*8+a;return e.has(o)||e.set(o,Ux(r,a,t)),e.get(o)};let n=[];for(let r of[1,0,2,3,4,5,6,7])for(let a of[0,2,3,1,4])a===4&&r>5||a===1&&r===6||n.push([a,r]);let s=()=>{if(!n.length)return;let r=n.shift();e.has(r[0]*8+r[1])||t.get(...r),window.requestIdleCallback?requestIdleCallback(s,{timeout:340}):setTimeout(s,60)};return setTimeout(s,80),r=>{let a=new Map;return{hide(){for(let o of a.values())o.display(!1)},draw(o,c,l,h,u,p){let f=ad.indexOf(o.actor);return f===-1?!1:(a.has(o.id)||a.set(o.id,Nx(r,t,f)),a.get(o.id).update(o,c,l,h,u,p),!0)},stats:()=>Object.fromEntries([...a].map(([o,c])=>[o,c.stats()]))}}}var Fx=i=>Math.max(0,Math.min(1,i));function st(i,t,e){let n=Fx((i-t)/(e-t));return n*n*(3-2*n)}function ld(i,t=1,e=!1){let n=i==="assist",s=i==="surge",r=n||i==="strike"||s,a=i==="duet",o=i==="spread",c=["guard","heal","rescue"].includes(i),l=a||i==="sync",h=n?.347:a?.666:o?.584:s?.695:l?.59:r?.48:c?.355:.515,u=Array.from({length:t},(f,m)=>h+m*(a?.213:l?.205:.165)),p=u.at(-1)+(n?.282:s||l?.485:c?.36:.41);return{kind:i,counter:r,heavy:s,support:c,sync:l,duet:a,spread:o,protectedHit:e,contact:h,hits:u,end:p}}function hd(i,t,e=!0){let{kind:n,counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:u,contact:p,end:f}=i||{},m=i?Math.min(t,f):0,g=u?.at(-1)||0;if(e&&!a&&i){let F=r||o?.057:.041,R=m-u.findLast(A=>A<=m);R<.155&&(m-=Math.min(R,F)*.88*(1-st(R,F,.155)))}let x=u?.map(F=>m-F)||[],d=Math.max(0,...x.map(F=>F<0?0:1-st(F,0,.175))),b=Math.max(0,...x.map(F=>st(F,-.005,.055)*(1-st(F,.078,.329)))),v=p-(a?.11:r?.315:.248),y=i?st(m,0,v-.025)*(1-st(m,v-.028,v+.09)):0,M=i?st(m,v-.062,v+.028)*(1-st(m,g+.025,f-.038)):0,T=i?st(m,v-.052,v+.122)*(1-st(m,g+.046,f)):0,E=i?st(m,0,v+.013)*(1-st(m,g-.08,f-.085)):0,C=n==="guard"?st(m,0,.205):h?1-st(m,g+.11,f):o?st(m,g-.03,f-.02):0,_=x.map(F=>F+(r?.315:.248)),S=Math.max(0,..._.map(F=>st(F,-.055,.032)*(1-st(F,.04,.14)))),U=Math.max(0,..._.map(F=>st(F,.016,.094)*(1-st(F,.112,.214))));return{kind:n||"idle",counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:u,contact:p,end:f,age:x,u:m,last:g,rise:v,ready:y,act:M,drive:T,charge:E,cover:C,peak:d,kick:b,impulse:S,follow:U,motion:e}}function ud(i,t,e){let n={x:0,y:1.165,distance:e.distance,yaw:e.yaw,angle:e.angle,focus:.42,roll:0};if(!i.motion)return n;let s=1-st(i.intro??1,.04,.94);if(n.yaw+=.029*Math.sin(t*.465)-s*.085,n.distance+=.132*Math.cos(t*.639)+1.68*s,n.angle+=.43*Math.sin(t*.52)+s*2.8,i.kind==="idle")return n;let r=i.tech==="gate",a=i.support&&!r,o=i.counter?-1:1,c=i.heavy||i.sync,l=i.units?.length??1,h=C=>Math.max(0,i.units?.findIndex(_=>_.id===C)??0),u=i.targets.length>1,p=i.foes.find(C=>C.id===(i.counter?i.source:i.targets[0])),f=p?.slot>0,m=i.counter?f?-.42:-.82:i.duet?.73:.58+.28*h(i.actor),g=i.counter||a?i.targets?.length>1?.82:.57+.37*h(i.targets?.[0]):u?-.62:f?-.38:-.91,x=1-st(i.u,i.last+.083,i.end),d=st(i.u,0,i.rise+.028)*x,b=st(i.u,i.rise-(i.support?.098:.033),i.contact-.012),v=st(i.u,i.contact-.109,i.contact+.012)*(1-st(i.u,i.last+.03,i.end-.055)),y=i.duet?Math.sin(Math.PI*st(i.u,.082,i.last+.178))*x:0,M=a?0:i.age.reduce((C,_)=>_<0?C:C+Math.sin(_*83)*Math.exp(-_*18),0)*x,T={bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[i.tech]??.68,E=m+(g-m)*b;return n.x+=.115*y+d*(E>0?E*.65:E*.93)+M*o*(c?.146:.083),n.y+=d*(i.pic==="jelly"?.056:.066)+M*.067,n.distance-=d*(u?.62:1.04)+v*(i.duet?.69:.39)+.14*+(l===1)*d,n.distance+=.77*y+d*(i.pic==="bug"?.71:i.pic==="ray"?.33:0),n.angle+=y*2.54+Number(i.spread)*d*2.35,i.pic==="jelly"&&i.counter&&(n.y+=d*.05,n.distance+=d*.91),n.yaw+=.051*y+o*d*(.087-.132*b)+M*.003,n.angle+=d*(T*(1-.61*b)+.56*b),n.focus+=d*(i.counter||a?(1-h(i.targets?.[0]))*.59:u?-.18:p?.slot===2?-1.52:f?.83:-.17),n.roll=o*(.012*M+(a?0:.012*d*(1-1.61*b))),n}var Te=2225919,Er=16730408,tn=16757039,ke=16775372,En=5111696,Ch=16728522,fd=6455295,Xe=Math.PI*2,{sin:Re,cos:Qn}=Math,dd={spectrum:Te,clamp:En,fanout:tn,interleave:7001343,chop:7667665,buck:16763225,bridge:Te,sar:tn,sync:11860735,pump:En,switch:10944324,supply:En,phase:6925567,edge:tn,gate:Er};function pd({line:i,path:t,star:e,glow:n,ring:s}){return function(a,o,c,l,h,u,p){let f=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(c<-f||c>.32)return;let m=st(c,-f,-f+.122)*(1-st(c,.018,.3))*p;if(m<.005)return;let g=st(c,-.149,.009),x=st(c,-f,-.147),d=st(c,.017,.28),b=(h.minor?.656:h.counter||o==="supply"?.79:1.11)*(h.heavy?1.05:1),v=(R,A,N=0)=>new O(a.x+R*b,.13+A*b+(h.rear?1.13:0),a.z+N*b-.27),y=(R,A)=>v(R,0,A),M=(R,A)=>v(R,A,.58),T=(R,A=l,N=.035,I=1,z=!1)=>{for(let B=1;B<R.length;B++)i(R[B-1],R[B],A,N*b,m*I,z)},E=(R,A=l,N=.061)=>{s(R,N*b,A,.03,m*1.6,!0,0,Xe,8),n(R,A,.49,m*.84)},C=(R,A,N,I=.085)=>{i(R,A,N,I*b*2.4,m*.19),i(R,A,N,I*b,m*1.06),i(R,A,ke,.016,m*1.15)},_=(R,A,N,I,z=.62,B=.112)=>{T([v(R-B,A,z),v(R+B,A,z)],I,.048,1.6),N&&T([v(R,A-B,z),v(R,A+B,z)],I,.048,1.6)},S=(R,A,N,I,z)=>{let B=y(N,I),k=y(R,I);T([y(R,A),k,B],z,.039,1.2,!0),E(B,z)},U=[-1,1],F=(R,A,N,I)=>{for(let z of U)for(let B=0;B<N;B++){let k=R*1.7*(B/(N-1)-.5);T([y(k,z*A),y(k,z*(A+.18))],B===u%N?ke:I,.093,1.36,!0)}T([y(-R,-A),y(R,-A),y(R,A),y(-R,A),y(-R,-A)],I,.04,1.14,!0)};if(o==="spectrum"||o==="interleave"){let R=o==="interleave",A=R?10:15;F(1.04,.77,6,Te);for(let I=0;I<A;I++){let z=I/(A-1),B=(z-.5)*2.48,k=(I+u)%2,q=R?k?tn:Te:I===7?ke:I%3?Te:fd,ut=.17+(R?k?1.17:2.25:.42+1.76*(.58+.42*Re(z*19+c*8))*(.32+.75*Re(Math.PI*z)))*st(c,-.42+.119*z,-.19+.11*z)*(1-.68*g),wt=M(B,ut);i(M(B,.12),wt,q,b*(R?.067:.043),m*1.37),T([M(B-.052,ut+.09),M(B+.052,ut+.09)],ke,.044,1.7),I%4===1&&n(wt,q,.78,m*.79)}let N=2.68*st(c,-.356,.024)-1.34;C(M(N,.12),M(N,2.65),ke,.041),t(52,I=>v(2.55*I-1.275,1.48+.47*Re(I*Xe*1.6-c*11),.58),Te,.024,m*1.2)}else if(o==="clamp"||o==="crab"){let R=1.21-.14*x-.88*g+.47*d;for(let A of U){let N=A===1?En:Te,I=R*A;S(I,.54,1.42*A,.94,N);let z=M(I,.23),B=M(I,2.34);C(z,B,N,.057);for(let k=0;k<3;k++){let q=.57+k*.69,J=M(I-.26*A,q);T([M(I+.168*A,q-.19),J,M(I+.168*A,q+.19),M(I+.168*A,q-.19)],N,.053,1.58),C(M(I-.28*A,q-.205),M(I-.28*A,q+.205),tn,.037)}n(M(I,1.23),N,1.9,m*.55)}s(v(0,.14),b*R,En,.059,m*1.26,!0,0,Xe,8)}else if(o==="fanout"||o==="cicada"){let R=M(0,2.62);for(let A=0;A<4;A++){let N=(A-1.5)*.74,I=A%2?tn:En,z=1.84-.26*(A%2),B=.185+(.82+.23*Re(20*c+A))*(1-g);T([R,M(0,2.16),M(N,2.16),M(N,z)],I,.043,1.05);let k=M(N,B);C(M(N,z),k,I,.046),T([M(N-.22,B-.21),M(N-.22,B+.21),M(N+.22,B),M(N-.22,B-.21)],ke,.029,1.6),e(k,.153,I,m*1.66),S(N,.58,N+.18,.91,I)}s(R,.14,ke,.046,m*1.6,!1,Math.PI/4,Xe,4)}else if(o==="chop")for(let R of U){let A=R>0?En:Te,N=1.31-.25*x-.72*g,I=k=>v(N*Qn(Xe*k+R*c*4),1.29+R*N*Re(Xe*k),.46);t(40,I,A,.04,m*1.7);let z=M(R*N,.4),B=M(-R*N,2.18);C(z,B,A,.072),e(B,.26,ke,m),_(R*1.09,1.26,R===1,A);for(let k=0;k<6;k++)e(I(k/6),.121,A,m*1.35)}else if(o==="buck"||o==="fish"){for(let R=0;R<3;R++){let A=1.16-.36*g,N=(2.39-R*.74)*(1-.83*g),I=R*Xe/3+c*6,z=[tn,En,Ch][R];t(80,k=>v(A*Qn(I+k*Xe),N+Re(k*12*Math.PI)*.129,A*Re(I+k*Xe)),z,.063,m*1.42);let B=v(A*Qn(I),N,A*Re(I));e(B,.286,ke,m*1.63),T([B,y(A*Qn(I),A*Re(I))],z,.039,1.13)}F(.94,.64,5,tn)}else if(o==="shell"){for(let R=0;R<3;R++){let A=R*Xe/3+c*4;t(54,N=>{let I=(.19+1.12*N)*(1-.7*g);return M(I*Qn(A+N*6),1.35+I*Re(A+N*6))},R===1?Te:l,.058,m*1.72)}s(M(0,1.35),.29,ke,.056,m*1.72,!1,c,Xe,4)}else if(o==="bridge"){let R=1.23+.24*x;T([y(-1.24,-.88),y(1.24,-.88),y(0,1.17),y(-1.24,-.88)],Te,.05,1.45,!0),E(y(0,1.17),ke,.094);for(let A of U){let N=A*(1.44-.24*x-1.04*g+.71*d),I=A<0?Te:16756811;S(A*.9,-.88,A*1.52,.03,I),C(v(N,.21,-.17),v(N,2.18,.24),I),_(N,2.47,A<0,I,.21,.149);for(let z=0;z<3;z++){let B=z*.081;t(38,k=>v(N*(1-k*.93),R+A*(.23*Re(k*Xe*1.58+c*14)+B)*(1-g),.48),I,.022,m*(z?.47:1.67))}n(v(N,R,.19),I,1.72,m*.62)}}else if(o==="sar"){F(1.16,.82,8,tn);for(let R=0;R<4;R++){let A=(R-1.5)*.672,N=R%2===0,I=N?tn:Te,z=st(c,-.35+R*.064,-.24+R*.064),B=2.63-.34*z-(N?1.96:.92)*g+.33*d,k=.12+.202*2**-R;for(let q of U)C(M(A-k,B+q*.101),M(A+k,B+q*.101),I,.064);T([M(A,B-.12),M(A,.087)],I,.021,.61),N?T([M(A,2.58),M(A,2.84)],ke,.066,z*1.6):T([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([q,J])=>M(A+.083*q,2.71+.123*J)),I,.034,z*1.32),E(y(A,.58),I,.086),n(M(A,B),I,.9,m*.56)}}else if(o==="pump"||o==="supply"){let R=o==="supply";for(let A of U){let N=A*(R?.9:1.09),I=A<0||R?En:tn;S(N,-.64,0,.79,I);let z=R?.48+1.76*x:1.32+.67*A*Re(c*17+u*3)*(1-g);for(let B of U)C(v(N-.31,z+.124*B,.23),v(N+.31,z+.124*B,.23),I);T([v(N,.06,.23),v(N,z-.13,.23)],I),_(N,z+.412,A<0||R,I);for(let B=0;B<4;B++){let k=(c*3+3+B/4)%1,q=k*(z-.14);i(v(N-.091,q,.23),v(N+.091,q,.23),I,.078,m*1.5)}n(v(N,z,.22),I,1.2,m*.73)}for(let A=0;A<3;A++){let N=(.29+A*.29)*(R?1:.31+g);s(v(0,.08+(R?x:1-g)*A*.74),N*b,En,.055,m*1.38,!0,c*4+A,5.36,32)}}else if(o==="switch"){F(1.06,.88,7,En);for(let R of U){let A=R*1.17,N=R<0?1.88:1,I=M(A,N),z=M(R*.17,N),B=(1-st(c,-.26+.08*R,-.035+.045*R))*1.07,k=M(A-R*Qn(B),N+Re(B));T([y(A,.58),I],En,.043),T([z,M(R*.17,.34),M(R*.64,.34)],tn),C(I,k,En,.083);for(let q of[I,z])s(q,.118,tn,.046,m*1.42);e(k,.216,ke,m*1.2)}}else if(o==="phase"||o==="sync"||o==="gate"){let R=o==="gate",A=o==="sync",N=v(0,1.35,.12),I=b*(1.06+.22*x-.46*g+.45*d);for(let z of U){let B=z<0?A?Te:fd:R?Er:tn,k=Math.PI*.5+z*(1-g)*(2.7+c*5.3)+u*Math.PI,q=(J,ut)=>N.clone().add(new O(Qn(J)*I*ut,Re(J)*I*ut,.33));s(N,I*(z<0?1:.86),B,.033,m*1.22,!1,k,5.98);for(let J=0;J<16;J++){let ut=k+Xe*J/16;T([q(ut,1),q(ut,J%4?1.09:1.19)],B,J%4?.021:.06,1.64)}R?C(M(.29*z,.66),M(.29*z,2.09),Er,.205):C(q(k,.08),q(k,1),B,.043),e(q(k,1),.219,B,1.55*m)}s(N,.24,ke,.05,m*1.61,!1,Math.PI/2,Xe,4),n(N,l,2.62,m*.38)}else if(o==="edge"||o==="bug"){let R=o==="bug",A=R?Er:tn,N=R?.85-.78*g:-.82+.83*g;for(let I=-1;I<=1;I++){let z=(R?2.49:1.83)+.25*I,B=N+.185*I,k=[M(-1.56,.44+.16*I),M(B,.44+.16*I),M(B,z),M(1.55,z)];T(k,A,I?.043:.094,I?.67:1.24),I||T(k,ke,.019,1.7)}for(let I of U){let z=I*(1.32-x*.26-.88*g);T([v(z,-.02,.19),v(z,2.71,.19),v(z-I*.22,2.71,.19)],R?tn:Te,.046,1.53),S(z,.19,1.55*I,.82,A),R&&C(M(z-I*.24,2.21),M(z,1.38*(1-g)+.29),Er,.13)}for(let I=-6;I<=6;I++)T([y(I*.23,1),y(I*.23,I%3?.85:.66)],A,.044,1.48,!0);R&&T([M(-1.24,.89),M(-.54,.89),M(-.54,2.77),M(-.35,2.77),M(-.35,.89),M(.87,.89)],Er,.045,1.25),e(M(N,R?.41:1.89),.34,ke,1.48*m)}else if(o==="jelly"){let R=1.43-.32*x-.84*g+.44*d;for(let A of U){let N=A*R;for(let I=0;I<3;I++)C(v(N,.16,.46*I-.39),v(N,2.64,.46*I-.39),Te,.05);_(N,2.94,A===1,Te,.13,.146),n(v(N,1.26,.42),Te,1.81,m*.59)}for(let A=0;A<(h.heavy?5:3);A++)t(22,N=>v((2*N-1)*R,.51+A*(h.heavy?.45:.76)+Re(N*42+A+c*37)*.133*Re(Math.PI*N),.38),A%2?ke:Te,.027,m*1.23)}else if(o==="ray"){for(let A=0;A<6;A++){let N=.09+(1-g)*(.46+A*.48),I=b*(.33+A*.231+.13*d);s(v(0,N),I,Ch,.063,m*1.05,!0,c*6+A*2,4.9,26);let z=c*6+A*2;e(v(Qn(z)*I/b,N,Re(z)*I/b),.195,Te,1.5*m)}let R=[M(-1.5,2.63)];for(let A=1;A<=5;A++){let N=A*.53-1.52;R.push(M(N,R.at(-1).y/b-.13/b),M(N,(2.61-A*.47)*(1-g)+.05))}T(R,Te,.048,1.57),n(v(0,.32),Ch,2.98,m*.93)}else if(o==="dragon"){let R=h.heavy?5:3,A=1.36-.53*g+.32*d,N=(I,z)=>v(A*Qn(I),1.51+A*Re(I),z);for(let I=0;I<R;I++){let z=Xe*I/R+c*3.87,B=I===Math.floor((c+1)*16)%R?Te:11429119,k=(ut,wt)=>v((A+wt)*Qn(z)-ut*Re(z),1.51+(A+wt)*Re(z)+ut*Qn(z),.41),q=[k(-.34,-.33),k(-.34,.33),k(.22,0),k(-.34,-.33)];T(q,B,.143,.37),T(q,ke,.034,1.5),s(k(.35,0),.093*b,B,.056,m*1.7),t(16,ut=>N(z+.36+ut*(Xe/R-.62),.41),B,.051,m*1.6),n(k(.35,0),B,1.1,m);let J=Xe*(c*1.68+I/R);e(N(J,.47),.178,Te,m*2)}}}}var Bx={k:2234147,d:4531762,n:1647426,b:2380434,c:4887518,t:8895981,a:6762531,r:11424807,g:15047243,w:16774632,h:16777214,p:16768185,s:15973526,v:13732462,m:9191738,l:11886673},md=[{x:72,y:44,parts:[[82,48,["...dkkkkd","dkkkkkwwd",".wnnhbww.",".wnnbbww.",".wnnbcww.",".wwbccw..","..wtct..."],["...vsssss","vssssssss",".sspppps.",".pppppps.",".dpppdkd.",".pkkkdv..","..spps..."]],[74,52,["kkd","nnw","nbw",".ct",".tw"],["dvs","ssp","spd",".kk",".sp"]],[79,59,["ppppppp","psvsvlp","plmmvsp","ppssppp",".pppp.."]]]},{x:76,y:226,parts:[[87,233,[".dkkkkkd",".kkkdww.",".wdahww.",".wdarww.",".wargww.","..sgs..."],[".vsssssv",".ssssss.",".spppps.",".dppdkd.",".pkkds..","..sss..."]],[79,234,["kkd","daw","arw",".gs"],["dvs","spp","sdk",".ks"]],[84,242,["....vl","sllml.","..ss.."]]]}];function gd(){let e=new Uint8Array(12288);for(let[s,r]of md.entries())for(let[a,o,c,l=c]of r.parts)for(let[h,u]of[c,l].entries())for(let[p,f]of u.entries())for(let m=0;m<f.length;m++){if(f[m]===".")continue;let g=Bx[f[m]],x=h*32+a-r.x+m,d=s*24+o-r.y+p;e.set([g>>16,g>>8&255,g&255,255],4*(d*64+x))}let n=new fs(e,64,48);return n.colorSpace=ze,n.minFilter=n.magFilter=rn,n.needsUpdate=!0,n}function xd(i,t,e){let n=md[t];n?i.set(n.x,n.y,e):i.set(0,0,0)}var kc=(...i)=>new O(...i),qe=Math.sin,_d=Math.cos,Ox=["jelly","bug","dragon","ray"],kx={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},zx=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],Vx={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},$i=(i,t,e,n,s)=>s*Math.exp(-1.5*((i/e)**2+(t/n)**2));function Rh(i,t,e,n,s){let r={value:new O},a={value:new Bt},o={value:0},c={value:0},l={value:0},h=new Oe({map:t.map});h.onBeforeCompile=M=>{Object.assign(M.uniforms,{glow:a,flash:o,fade:c,tint:l,expression:r,expressionKeys:{value:t.faces||t.map}}),M.fragmentShader=`uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow,expression;
`+M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if(expression.x>.5){
          vec2 q=vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0))-expression.xy;
          if(q.x>0.&&q.x<32.&&q.y>0.&&q.y<24.){
            if(expression.y>176.)q.y+=24.;
            vec2 uv=q/vec2(textureSize(expressionKeys,0));
            vec4 face=mix(texture(expressionKeys,uv),texture(expressionKeys,uv+vec2(.5,0.)),expression.z);
            diffuseColor.rgb=face.rgb+(1.-face.a)*diffuseColor.rgb;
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
        #include <opaque_fragment>`)};let u=new ri(n,h);u.name="duel-"+e,u.frustumCulled=!1,u.castShadow=u.receiveShadow=!0;let p=Array.from({length:s},()=>new Ke),f=kc();u.add(...p);let m=new Si(p);u.bind(m),i.track.push(m),i.scene.add(u);let g=i.contact(0,.035,0,1,1,.97),x=kc(),d=kc(),b=(M,T,E,C=0,_=0,S=0,U=0,F=0,R=0)=>{let A=p[M];A.rotation.set(_,S,C,"YXZ"),A.position.set(T+U,E+F,R).sub(f.set(T,E,0).applyQuaternion(A.quaternion))};function v(M,T,E,C,_,S,U,F,R,A,N,I=0){u.geometry=M,u.scale.setScalar(S),u.position.set(E,C,_),u.rotation.set(0,U,F,"YXZ"),u.updateMatrixWorld(!0),u.getVertexPosition(M.userData.anchor,x).applyMatrix4(u.matrixWorld),d.set(E,C+.51*S,_+.14*S),g.position.set(E,.058,_),g.scale.set(S*1.51,S*.76,1),g.material.opacity=.91*(1-I),a.value.setHex(R),o.value=N,l.value=A,c.value=I,u.castShadow=I<.35,u.userData.pose=T}function y(){let M=u.geometry;return{id:e,form:u.userData.form,pose:u.userData.pose,triangles:M.index.count/3,depth:M.boundingBox.max.z-M.boundingBox.min.z,bones:p.length,angles:p.map(T=>T.rotation.z),socket:x.toArray(),position:u.position.toArray(),flash:o.value}}return{body:u,shadow:g,face:r,bend:b,place:v,socket:x,center:d,stats:y}}function vd(i,[t,e]){let n=0,s=1/0,r=i.attributes.position;for(let a=0;a<r.count;a+=2){let o=(r.getX(a)-t)**2+(r.getY(a)-e)**2;o<s&&(s=o,n=a)}return n}function Ih(i,t,e){return t.userData.anchor=vd(t,e),i.track.push(t),t}var Hx=[[[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],[[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],[[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]];function Gx(i,t,e){let n=zx[e].map((o,c)=>{let l=c===5?.17:c===2?-.054:0,h=(m,g)=>.016+Math.max($i(m-l,g-.795,.208,.23,.145),$i(m-l*.45,g-.463,.175,.258,.117),$i(Math.abs(m)-.19,g-.166,.085,.22,.066),$i(m-o[0],g-o[1],.118,.09,.068))*st(g,0,.1),[u,p]=Hx[e][c];return Ih(i,jn(e,c,t,h,(m,g)=>{if(g<.233&&Math.abs(m)>.073){let _=(1-st(g,.096,.233))*st(Math.abs(m),.073,.121);return[[0,m<0?7:8,0,0],[1-_,_,0,0]]}let x=1-st(Math.hypot((88+m*136-u)/17,(158-g*136-p)/(c===4?9:14)),.94,1.44),d=st(g,.06,.43),b=Math.max(x,st(g,.58,.71)),v=e?0:st(m,.12,.285)*st(g,.438,.571)*(1-st(g,.647,.782)),y=st(-m,.036,.165)*st(g,.31,.49)*(1-st(g,c===3?.714:.575,c===3?.82:.72)),M=st(Math.abs(m),.103,.258)*st(g,.06,.185)*(1-st(g,.322,.45)),T=Math.max(y,v,M),E=T*(1-x);return[[0,1,2,T===y?3:T===v?4:m<0?5:6],[(1-d)*(1-E),d*(1-b)*(1-E),d*b*(1-E),E]]},null,{size:176,height:136,base:158}),o)}),s=["lu","qi","captain"][e],r=Rh(i,t,s,n[0],9),a=[-1,1].map(o=>i.contact(0,.044,0,.74,.43,.91));return r.show=o=>{r.body.visible=r.shadow.visible=o;for(let c of a)c.visible=o},r.draw=(o,c,l,h,u)=>{let p=qe(3.14*c+e*1.89),f=qe(4.8*c+e*2),m=h.hp<=0,g=o.counter&&o.targets.includes(s),x=o.sync&&s===(o.partner||"qi"),d=o.actor===s||x,b=!m&&d&&!o.counter&&o.kind!=="idle",v=h.guard||b&&o.kind==="guard"&&o.tech!=="gate",y=g?o.kick*(v?.29:1):0,M=g&&!v&&o.u>=o.contact&&o.u<o.contact+.232,T=o.rise+(x?o.duet?.174:.205:0),E=b?x?st(o.u,.09,T-.066)*(1-st(o.u,T-.06,T+.034)):o.ready:0,C=b?x?st(o.u,T-.095,T+.026)*(1-st(o.u,o.last+.025,o.end-.038)):o.act:0,_=b?x?st(o.u,T-.101,T+.095)*(1-st(o.u,o.last+.046,o.end)):o.drive:0,S=b&&!o.support?o.sync?st(o.u,T-.062,T+.041)*(1-st(o.u,T+.041,T+.139)):o.impulse:0,U=b&&!o.support?o.follow:0,F=g?y:0,R=g?st(o.u,.045,o.contact-.072)*(1-st(o.u,o.contact-.042,o.contact+.036)):0,A=g&&!v&&o.u>=o.contact+.232&&o.u<o.contact+.349,N=0;if(M)N=5;else if(v||m)N=4;else if(A)N=1;else if(b&&o.u>.036&&o.u<o.end-.054){let at=o.u<T-.036,et=o.u>o.last+.19;if(e!==2&&(!o.support||o.tech==="gate")){let Q=o.tech==="bridge"||o.tech==="edge"||o.sync||o.spread;N=et?6:at?o.u<T*.52?6:7:Q?8:e===1?7:6}else e===2?N=et?1:at?o.u<.14?1:3:o.support?3:o.tech==="pump"||o.duet||o.spread?2:4:N=et||at?1:3}let I=(c+e*1.37)%(e?3.71:4.07);xd(r.face.value,N===0?e:-1,st(I,1.38,1.414)*(1-st(I,1.472,1.498)));let z=(o.spread||o.duet)&&b?qe(Math.PI*_)*.12:0,B=z+.011*p-.052*E+.058*C-.087*F+.052*S-.031*U+.028*R,k=.009*p-.026*E-.012*C+.011*F-.021*R+.01*S,q=(e?.84:1)*(S-.59*U),J=b&&!o.support?(e?.29:.67)+(o.duet?.18:0):0,ut=qe(Math.PI*_),wt=o.u>o.last,It=.039*F;r.bend(1,0,.27,B,.015*f,.05*C,0,k),r.bend(2,0,.57,B*.56+.016*f+.031*R,.034*E,-.061*E,-B*.35,k*1.21),r.bend(3,-.06,.55,N===8?0:B+.061*p+.196*E-.061*C-.097*q+.092*R,.044*q,.122*C,-.021*C-.043*q,k+.006*f),r.bend(4,.079,.619,.12*f+.21*E-.167*C+.154*U-.203*F+.117*ut,.055*p,.25*f,-B*.37,k,.023*f),r.bend(5,-.1,.423,.077*f-.108*C,.09*f,0,0,k*.5),r.bend(6,.104,.417,.113*qe(4.8*c-1.24)+.17*C,-.082*f,0,0,k*.5);let Pt=o.units.length,$=(Pt===1?3:Pt===2?2.23+2.67*u:1.38+2.39*u)-J*_+.04*E+.35*y,tt=z*2+(Pt===1?1.03:1.04-u*(Pt===2?1.58:1.07))+.21*_,ft=(e===2?2.15:2.08)*(m&&!M?.78:1),pt=J/ft*(_-st(_,0,.71)),mt=J/ft*(_-st(_,.29,1)),G=J*.066*qe(Math.PI*st(_,0,.71)),rt=J*.061*qe(Math.PI*st(_,.29,1));r.bend(7,-.219,.13,(wt?-.096:.126)*G*16,0,0,pt,G+It),r.bend(8,.219,.13,(wt?.112:-.11)*rt*16,0,0,mt,rt);let D=Math.atan2(l.position.x-$,l.position.z-tt);r.place(n[N],m&&!M?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][N],$,.015,tt,ft,D+.04*E-.045*C,m?-.23:0,[7012335,16758080,7798669][e],m?-.46:C+E*.51,g&&!v&&o.motion?.219*o.peak:0),r.body.userData.form=N;for(let[at,et]of a.entries())et.position.set($+(at?1:-1)*.435+ft*(at?mt:pt),.069,tt+.023),et.material.opacity=.91-8*(at?rt:G+It)},r}function Wx(i,t,e){let[n,s,r,a]=kx[e],o=Ox.indexOf(e),c=(f,m)=>.014+Math.max($i(f,m-.52,.344,.345,.149),$i(f-r*.74,m-a,.201,.15,.104),$i(f+.25,m-.36,.237,.25,.085));function l(f,m){let g=(v,y,M=0,T=0)=>[[0,v,M,0],[(1-T)*(1-y),(1-T)*y,T,0]];if(e==="jelly"){let v=De.clamp((f+.442)*5.4,0,4.99),y=Math.floor(v),M=st(v-y,.23,.85),T=1-st(m,.238,.674);return[[1,2+y,3+y,0],[1-T,T*(1-M),T*M,0]]}if(e==="bug"){let v=st(f,.027,.229)*st(m,.215,.448),y=st(-f,.027,.31)*st(m,.34,.6),M=1-st(m,.093,.416),T=st(f,.29,.473)*st(m,.457,.65),E=st(m,.54,.82),C=st(f,-.205,-.097),_=st(f,.096,.215),S=(1-v-y)*M;return T>0?g(1,v,2,v*T):y>0?[[0,3,4,5],[(1-y)*(1-M),y*(1-E),y*E,S]]:[[0,1,f<0?5:7,6],[1-v-S,v,S*(f<0?1-C:_),S*(f<0?C:1-_)]]}if(e==="dragon"){let v=st(m,.49,.762)*st(f,-.25,.026),y=st(m,.61,.85)*st(-f,.03,.31),M=st(f,-.085,.263)*(1-st(m,.37,.49));if(M>0)return g(4,M,5,M*(1-st(m,.08,.236)));let T=v*st(f,.134,.33),E=y*(1-v);return[[0,1,2,3],[1-v-E,v-T,T,E]]}let x=st(m,.437,.69)*st(-f,-.084,.319),d=x*st(m,.723,.93),b=st(Math.abs(f),.112,.621)*(1-x);return[[0,1,2,f<0?3:4],[1-x-b,x-d,d,b]]}let h=Ih(i,jn(0,o,t,c,l,null,{size:240,height:n,base:232}),[r,a]),u=Rh(i,t,e,h,8),p=Vx[e].map(f=>vd(h,f));return u.pads=p.map(()=>kc()),u.draw=(f,m,g,x)=>{let d=f.counter?f.ready:0,b=f.counter?f.act:0,v=f.counter?f.drive:0,y=!f.counter&&!f.support?f.kick:0,M=f.life<=0?st(f.u,f.last+.046,f.end-.016):0,T=f.stun?.8:0,E=1+.96*d+.75*b-T*.65,C=qe(m*2.7)*E,_=qe(m*4.1+.82)*E,S=f.counter?st(f.u,f.contact-.135,f.contact+.012)*(1-st(f.u,f.contact+.084,f.end)):0,U=f.counter?f.impulse:0,F=f.counter?f.follow:0,R=.124*d-.119*b+.15*y-.101*T+.07*F-.048*U;if(e==="jelly"){u.bend(1,.1,.57,.038*C+R*.4,.073*_,.08*C,.016*_,.025*C+.046*d-.077*S+.064*U);for(let k=0;k<6;k++){let q=qe(3.82*m+k*1.23)*E,J=(k-2.5)*.146;u.bend(k+2,J,.58,.169*q+-.53*J*d+J*(.72*b+.36*S)-.21*y-.131*F,.23*_d(3.82*m+k),.147*q,.018*_,.035*_d(m*3.8+k),.045*q)}}else if(e==="bug"){let k=qe(m*13.7)*E;u.bend(1,.07,.49,R+.044*_,.12*C,.071*_),u.bend(2,.21,.52,R+.1*_+.32*d-.44*S,.125*_,0,0,.114*R-.071*S),u.bend(3,-.035,.535,.082*k+.48*d-.17*b,.48*k,.22*_),u.bend(4,.013,.488,.057*k+.13*_+.12*d,.32*k,.25*C);for(let q=5;q<=7;q++)u.bend(q,(q-6)*.24,.375,.1*qe(m*6+q*4)+.21*b-.32*d+.24*S,.14*C,.097*_)}else if(e==="dragon")u.bend(1,-.066,.498,.06*C+R+.14*d-.18*S,.067*_,.115*C),u.bend(2,.136,.715,.074*C+R*1.25,.12*_,.094*C,-.21*R,.2*R+.027*C),u.bend(3,-.08,.724,.111*_-.14*b,.15*_,.22*C,0,.036*C),u.bend(4,.065,.302,.16*_-.46*b+.36*d,.1*_,.23*C),u.bend(5,.303,.184,.21*qe(m*4.1+.1)-.3*b,.21*_,-.35*C,0,.027*_);else{u.bend(1,-.21,.58,.106*C-.157*d,.135*C,.15*_),u.bend(2,-.356,.735,.137*qe(m*3.66)+.325*d-.29*b-.19*S,.19*_,.19*C,.021*C,.031*_);for(let k=0;k<2;k++){let q=k?1:-1;u.bend(3+k,.07*q,.37,q*(.119*C+.33*d-.194*b-.22*S),.16*_,.197*_*q)}}let A=[.15*U-.069*F+.21*d,.279*d+.195*U-.12*S,.11*d-.033*v,.41*d-.24*S+.136*F][o],N=[.236,.268,.178,.476][o]+.041*C+.017*_+.028*d+.021*v-.063*T+A,I=[.25,.74,.48,.83][o]*(f.heavy?.93:1.29)*v+.098*U,z=[.025*_,.093*d-.068*b,-.033*d+.027*b,-.24*d+.15*b-.046*F][o],B=M?"fade":y>.05?"hurt":T?"stun":d>.06?"cast":b>.03?"attack":"idle";u.place(h,B,-4.66+.75*I-.234*d-.268*y,N,.55+.28*v,s*.86,g+.08+.056*_-.104*b,.021*C+R*.62+z,x,1.3*d+.52*b,f.motion&&!f.counter&&!f.support?f.peak*.271:0,M),f.counter&&p.forEach((k,q)=>{let J=u.pads[q];u.body.getVertexPosition(k,J).applyMatrix4(u.body.matrixWorld),J.z+=.153})},u}var Xx=["crab","fish","cicada","shell"];function qx(i,t,e){let n=Xx.indexOf(e),s=[143,141,143,134][n],r=[1.47,1.44,1.48,1.55][n],a=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][n],o=(h,u)=>{let p=0,f=0;return n===0?h>.22&&u>.32?(p=1,f=st(h,.237,.382)):(p=h<0?2:3,f=1-st(u,.1,.37)):n===1?(p=h<-.12?1:u>.48?2:3,f=p===1?st(-h,.145,.361):st(Math.abs(u-.48),.24,.421)):n===2?(p=u>.41?1:2+(h>0?1:0),f=p===1?st(u,.412,.73)*(1-st(h,.018,.288)):1-st(u,.13,.36)):(p=1+Math.min(4,Math.max(0,Math.floor((u+.13*h)*6))),f=Math.max(st(h,.18,.426),1-st(u,.069,.36))),[[0,p,0,0],[1-f,f,0,0]]},c=Ih(i,jn(0,4+n,t,(h,u)=>.018+$i(h,u-.52,.43,.4,.17),o,null,{size:240,height:s,base:232}),a),l=Rh(i,t,e,c,7);return l.pads=[l.socket],l.draw=(h,u,p,f,m)=>{let g=n!==0,x=qe(u*(3.1+n*.28)+m*1.85),d=h.counter?h.ready:0,b=h.counter?h.drive:0,v=h.counter?h.impulse:0,y=!h.counter&&!h.support?h.kick:0,M=h.life?0:st(h.u,h.last+.013,h.end-.015),T=h.stun?.76:1,E=x*T;for(let F=1;F<=5;F++){let R=qe(u*5.67+F*1.25),A=.093*R,N=0;n===0&&(A=F===1?.125*x+.76*d-.47*b:(F===2?1:-1)*(.099*R+.24*b)),n===1&&(A=F===1?.18*R-.43*b:.063*E,N=.29*x),n===2&&(A=F===1?.139*R+.267*d-.148*v:.116*x,N=F===1?.69*qe(u*22):0),n===3&&(A=.14*R+.2*d-.35*b+.082*F*v,N=.22*E),l.bend(F,n===1?-.187:.101,n===0?.39:.47,A*T,.05*x,N)}let C=m===1?-1.88:-1.02,_=m===1?n===0?1.01:1.59:-2.35,S=g?(m===2?1.24:.32)+.087*E:.052+.027*E,U=M?"fade":y>.02?"hurt":h.stun?"stun":d>.04?"cast":b>.04?"attack":"idle";l.place(c,U,C+.596*b-.202*d-.256*y,S+.167*d+.105*v-(g?.17:0)*Number(h.stun),_+.115*b,r*.92,p+.13*d-.17*b,.048*E+.16*d-.189*b+.171*y-(1-T)*.69,f,d+.83*b,h.motion&&!h.counter&&!h.support?h.peak*.25:0,M)},l}function yd(i){let t=Math.tan(i.battlefield.angle*Math.PI/180),e=Ji(i.images.duellists,t),n=Ji(i.images.guardians,t);e.faces=gd(),i.track.push(e.map,n.map,e.faces);let s={},r={};function a(o,c,l,h,u){let p={};for(let f of Object.values(s))f.show(!1);o.units.forEach((f,m)=>{let g=["lu","qi","captain"].indexOf(f.id),x=s[f.id]??=Gx(i,e,g);p[f.id]=x,x.show(!0),x.draw(o,c,u,f,m)});for(let f of Object.values(r))f.body.visible=f.shadow.visible=!1;for(let f of o.foes){let{id:m,pic:g,life:x,stun:d,slot:b}=f,v=r[m]??=b?qx(i,n,g):Wx(i,n,g),y=o.counter&&m===o.source,M=!o.counter&&o.targets.includes(m);if(v.body.visible=v.shadow.visible=x>0||!!o.fallen?.includes(m),!v.body.visible)continue;let T={...o,life:x,stun:d,counter:y,support:!M||o.support};v.draw(T,c,l,h[g],b),p[m]=v}return p}return{update:a,stats:()=>[...Object.values(s),...Object.values(r)].filter(o=>o.body.visible).map(o=>o.stats())}}var de=(...i)=>new O(...i),re=Math.sin,Fe=Math.cos,Rs=2423551,ti=16757557,Ar=4521901,kn=16773581,zc={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357};function Yx(i){let e=new ce,n=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let v=0;v<10240*4;v+=4)r.push(v,v+1,v+2,v+2,v+1,v+3);e.setIndex(r);for(let[v,y]of[["position",n],["color",s]])e.setAttribute(v,new _e(y,3).setUsage(xo));let a=new He({vertexColors:!0,blending:Nn,depthWrite:!1,transparent:!0,side:Ce,fog:!1});a.forceSinglePass=!0;let o=i.mesh(e,a,0,0,0);o.frustumCulled=!1,o.renderOrder=7;let c=new Bt,l=[],h=0,u=0;function p(v,y,M,T){if(T<=.003||M<=0)return;let E=l[u++];E||(E=new us(new Gi({map:i.halo,transparent:!0,blending:Nn,depthWrite:!1,fog:!1})),i.scene.add(E),E.renderOrder=6,l.push(E)),E.position.copy(v),E.visible=!0,E.material.color.setHex(y),E.scale.set(M,M,1),E.material.opacity=T}function f(v,y,M,T,E,C=!1){if(E<=.001||h>=10240)return;let _=y.x-v.x,S=C?y.z-v.z:y.y-v.y+.252*(y.z-v.z),U=T*.5/Math.max(1e-5,Math.hypot(_,S));c.setHex(M).multiplyScalar(E);let F=-S*U,R=C?0:_*U,A=C?_*U:0;for(let N=0;N<4;N++){let I=h*12+N*3,z=N%2?1:-1,B=N<2?v:y;n[I]=B.x+F*z,n[I+1]=B.y+R*z,n[I+2]=B.z+A*z,s[I]=c.r,s[I+1]=c.g,s[I+2]=c.b}h++}function m(v,y,M,T,E,C=!1){let _=y(0);for(let S=1;S<=v;S++){let U=S/v,F=y(U);f(_,F,M,typeof T=="number"?T:T(U),E,C),_=F}}function g(v,y,M,T,E,C=!1,_=0,S=fe,U=56){E<=.001||m(U,F=>{let R=_+S*F;return de(v.x+y*Fe(R),v.y+(C?0:y*re(R)),v.z+(C?y*re(R):0))},M,T,E,C)}function x(v,y,M,T){for(let E=0;E<4;E++){let C=E*kt/4,_=(E%2?.37:E===2?.84:1)*y,S=de(Fe(C)*_,re(C)*_,0);f(v.clone().sub(S),v.clone().add(S),M,.024,T*(E%2?.7:1.25))}p(v,M,y*2.9,T)}function d(){h=u=0}function b(){for(let v=u;v<l.length;v++)l[v].visible=!1;e.setDrawRange(0,h*6);for(let v of Object.values(e.attributes))v.clearUpdateRanges(),h&&v.addUpdateRange(0,h*12),v.needsUpdate=!0;return h}return{glow:p,line:f,path:m,ring:g,star:x,begin:d,finish:b}}function Md(i){let t=yd(i),e=Yx(i),n=pd(e),{begin:s,finish:r,line:a,path:o,ring:c,star:l,glow:h}=e,u=new Bt,p=new Bt(i.battlefield.sun),f=i.sun,m=i.scene.children.find(_=>_.isHemisphereLight),g;function x(_,S,U,F,R,A=!1){if(R<.01)return;let N=(I,z)=>de(_.x+Fe(z)*S*I,_.y+(A?0:re(z)*S*I),_.z+(A?re(z)*S*I:0));c(_,S,U,.016,R*1.22,A),c(_,S*.66,U,.011,R*.95,A),c(_,S*1.04,U,.08,R*.19,A);for(let I=0;I<4;I++){c(_,S*.87,kn,.03,R*1.72,A,I*kt/2-F,1.05,12);let z=I*kt*.5+F*.53;a(N(.69,z),N(.69,z+kt*.5),U,.016,R,A),a(N(.69,z+kt*.25),N(.69,z+kt*.75),U,.016,R,A),l(N(1,z),.074,U,R)}for(let I=0;I<32;I++){let z=fe*I/32+F;a(N(I%4?.92:.81,z),N(1.01,z),U,.024,R*1.61,A)}}function d(_,S,U,F,R,A){if(U<0||U>.48)return;let N=R?1.33:1,I=1-st(U,.016,.398),z=1-(1-U/.48)**3,B=(.13+1.24*z)*N;A&&c(_,B,S,.043*(1-z)+.008,I*1.7),R&&c(_,B*.91,kn,.016,I*.92,!1,U*8,2.13),c(de(_.x,.15,_.z),B*1.21,S,.045,I*.89,!0),h(_,S,3.56*N,I*.41),l(_,N*.597,16774861,1-st(U,0,.185));for(let k=0;k<(R?41:26);k++){let q=k*2.4+F,J=.51+.55*re(53*k)**2,ut=B*J*(.8+k%7*.155),wt=de(Fe(q)*ut,re(q)*ut,Fe(k*2)*.67),It=_.clone().add(wt);It.y-=U*U*2;let Pt=k%3?S:kn;a(It,It.clone().addScaledVector(wt,-.25*(1-z)-.09),Pt,(.019+.047*(k%4)/3)*(1-z*.62),2.25*I),k%5===0&&h(It,Pt,.52,I)}if(A)for(let k=0;k<15;k++){let q=fe*k/15+F,J=Fe(q),ut=re(q),wt=q+U*(k%3-1)*9,It=_.clone().add(de(J*B*1.21,ut*B*.92-U*U*1.7,.31)),Pt=$=>It.clone().add(de(Fe(wt+$)*.134,re(wt+$)*.19,0));a(Pt(0),Pt(2.3),ti,.045,I*3),a(Pt(2.3),Pt(3.5),kn,.019,I*2),a(Pt(3.5),Pt(0),ti,.024,I*2)}}function b(_,S,U,F,R){let A=st(U.u,.012,U.rise*.78)*(1-st(U.u,U.rise,U.rise+.084));if(!(A<=0))for(let N=0;N<12;N++){let I=N*2.4+F*2.8,z=R*(.82+.45*Fe(N*7)),B=k=>{let q=(1-k)*.26+1-st(U.u,0,U.rise+.045),J=z*q,ut=I+k*.62;return de(_.x+Fe(ut)*J,_.y+re(ut)*J*.91,_.z+re(ut+N)*J*.612)};o(9,B,S,k=>.006+.019*k,A*1.16),N%3===0?l(B(1),.088,kn,A):h(B(1),S,.36,A)}}function v(_,S,U){if(S.support||S.kind==="idle")return;let F=S.heavy?1.25:1,R=S.counter?-1:1,A={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[S.pic];for(let N of S.age){if(N<0||N>.413)continue;let I=1-st(N,.044,.403),z=st(N,0,.361),B=de(_.x,.124,_.z-.48);for(let k=0;k<19;k++){let q=k*2.4+1.5,J=.84+re(k*21)*.26,ut=F*(.19+(1.12+.53*J)*z),wt=(S.pic==="ray"?1.12:.76)*J*4*z*(1-z),It=B.clone().add(de(Fe(q)*ut-.32*R*z,wt,re(q)*ut*.72));if(S.pic==="bug"){let Pt=q+U*6,$=de(Fe(Pt)*.082,re(Pt)*.102,0);a(It.clone().sub($),It.clone().add($),k%2?A:15619105,.048,I*1.36)}else S.pic==="ray"?a(It,It.clone().add(de(Fe(q)*.14,(1-2*z)*.24,0)),A,.021,I*2.14):S.pic==="dragon"?c(It,.083*(1-.3*z),k%2?7667711:A,.018,I*1.75,!1,q+3*z,fe,4):h(It,A,.254,I*1.28);k%4===2&&l(It,.091,kn,I)}if(S.pic==="jelly")for(let k of[-1,1])c(B,.58+z*1.25,A,.034,I,!0,U+k*1.53,2.33,23)}}function y(_,S,U){if(U<.01)return;let F=_.clone().add(de(-.794,0,.14)),R=(A,N)=>de(F.x+A*.54+.14*(A*A+N*N),F.y+N,F.z+A*.79);for(let A=-2;A<=2;A++)for(let N=-2;N<=2;N++){let I=A*.45,z=.52*N+Math.abs(A)%2*.26;Math.hypot(I,z)>1.055||o(6,B=>R(I+.3*Fe(B*fe),z+.3*re(B*fe)),Rs,.018,U*(.79+.29*re(S*6+A+2*N)))}o(60,A=>R(Fe(A*fe)*1.22,re(A*fe)*1.22),kn,.027,U*1.42),h(F,Rs,3.62,U*.61)}function M(_,S,U){for(let F=0;F<3;F++)o(56,R=>{let A=R*4.28+F*2.094+S*5;return de(_.x+.913*Fe(A),.17+R*2.07,_.z+.97*re(A))},Ar,R=>.028*re(R*kt),U*1.33);for(let F=0;F<14;F++){let R=(F*.731+S*.95)%1,A=2.4*F,N=de(_.x+Fe(A)*.91,.12+2.41*R,_.z+re(A)*.93);l(N,.121,Ar,U*re(kt*R))}h(_,Ar,3.28,U*.41)}function T(_,S,U,F,R){if(R<.005)return;let A=st(S.u,.01,S.contact-.082),N=_.pads;N.forEach((I,z)=>{let B=R*st(A,z*.49/N.length,.31+z*.55/N.length),k=z*1.5+U*4,q=z%2?kn:F,J=.084+B*.144+.019*re(k);if(!(B<.01))if(h(I,F,J*5.17,B*.89),S.pic==="dragon")c(I,J*1.56,q,.026,B*1.71,!1,k,fe,6),c(I,J*.97,Rs,.04,B*1.84,!1,-k,fe,3);else if(S.pic==="jelly")c(I,J,Rs,.023,B*1.44,!1,k,4.6,14),l(I,J*.84,kn,B*1.67);else if(S.pic==="ray"){let ut=.18+.1*re(k);for(let wt of[-1,1]){let It=I.clone().add(de(-.11,wt*ut*.31,0));a(It,It.clone().add(de(.22,0,0)),q,.042,B*1.95)}}else{let ut=I.x-J,wt=I.y-J*.5,It=[de(ut,wt,I.z),de(I.x,wt,I.z),de(I.x,wt+J,I.z),de(I.x+J,wt+J,I.z)];for(let Pt=0;Pt<3;Pt++)a(It[Pt],It[Pt+1],q,.041,B*1.9)}})}let E={};function C(_,S,U,F){s();let R=zc[_.pic],A=_.motion?1:0,N=t.update(_,S,U,zc,F),{lu:I}=N,z=N[_.counter?_.source:_.actor]||I,B=_.counter?zc[_.tech]:dd[_.tech]??(_.kind==="digital"?ti:_.support&&_.kind!=="guard"?Ar:Rs),k=_.targets,q={};for(let pt of Object.keys(E))delete E[pt];for(let[pt,mt]of Object.entries(N)){let G=mt.center.clone(),rt=_.units.find(at=>at.id===pt)?.guard;G.z+=.165,G.x+=rt&&_.counter?-.77:0,q[pt]=G;let D=G.clone().project(F);E[pt]={x:(D.x+1)*800,y:(1-D.y)*450}}let J=q[k[0]]??q[_.focusId]??z.center,ut=N[_.source]||N.enemy||N[_.focusId]||z,wt=_.charge*A,It=_.peak*A,Pt=_.heavy||_.sync,$=i.bossLamp,tt=i.battleLight;u.setHex(R),i.energy.value=wt,f.color.copy(p).lerp(u,.038+wt*.092),f.intensity=i.battlefield.key*(1-wt*.29),m.intensity=i.battlefield.fill*(1-.27*wt),$.color.copy(u),$.position.set(ut.center.x,2.47,2.51),$.intensity=_.foes.some(pt=>pt.life>0)?4.1+1.19*re(S*2)+wt*(_.counter?4:0):0,tt.position.set(I.center.x+.51,2.71,2.76),tt.color.setHex(16759914),tt.intensity=5.74,i.tide&&(i.tide.tide.value.copy(u),i.tide.time.value=S,i.tide.charge.value=wt);for(let[pt,{core:mt,halo:G}]of i.crystals.entries()){let rt=.71+.36*re(S*3.35-pt*.96)+wt*.54;mt.material.color.copy(u).multiplyScalar(1.4*rt),G.material.color.copy(u),G.material.opacity=rt*.52}i.hit.position.copy(_.u>=_.contact-.133?J:z.socket),i.hit.position.z+=.69,i.hit.color.setHex(B),i.hit.intensity=5.2*wt+(Pt?14:9)*It;let ft=A?S:_.u;for(let pt of _.foes){let mt=N[pt.id];if(!pt.life||!mt)continue;let G=mt.center,rt=zc[pt.pic];if(h(mt.socket,rt,.44,.42+.13*re(S*4.6)),pt.stun||pt.gated)for(let D=0;D<3;D++){let at=ft*4+fe*D/3;l(de(G.x+.48*Fe(at),G.y+(pt.slot?.83:1.46)+.084*re(at),G.z+.45*re(at)),.122,ti,1.55)}if(_.kind==="idle"&&pt.id===_.focusId){let D=de(G.x,.096,G.z-.18),at=pt.slot?1.02:1.56;for(let et=0;et<4;et++){let Q=ft*.46+et*kt/2;c(D,at,ti,.057,1.18,!0,Q,1.22,18),c(D,at*.92,kn,.024,.88,!0,Q+.17,.83,12)}h(D,ti,2.9,.35)}}for(let pt of _.units){let mt=N[pt.id].center,G=pt.id===_.actor;if((pt.guard||_.wall)&&y(mt,ft,(pt.guard?.67:.27)*(A?1:.41)),_.kind!=="idle"||!G||!pt.hp)continue;let rt=de(mt.x,.1,mt.z-.21),D={lu:Rs,qi:ti,captain:Ar}[pt.id];for(let at=0;at<3;at++)c(rt,.84,D,.048,.77,!0,at*fe/3+ft*.76,1.86,22);c(rt,.75,D,.026,.62,!0),h(rt,D,2.18,.33);for(let at=0;at<_.boost;at++){let et=fe*at/_.boost+ft*3;l(de(mt.x+.85*Fe(et),.59+.27*re(et),mt.z+.75*re(et)),.136,ti,1.39)}}if(_.kind!=="idle"){let pt=_.charge*(A?1:.36),mt=(G,rt,D)=>{let at=G.socket.clone();at.z+=.12,A&&b(at,rt,_,S,D),(_.kind!=="guard"||_.tech==="gate")&&(x(at,D*(.112+.167*_.charge),rt,ft*2.67,pt*.78),h(at,rt,D*1.36,pt*.82),l(at,D*.139,kn,pt))};if(_.counter?(T(ut,{..._,pic:_.tech},ft,B,pt),A&&b(ut.socket,B,_,S,_.heavy?1.26:.86)):mt(z,B,1),_.partner&&mt(N[_.partner],_.partner==="qi"?ti:_.partner==="captain"?Ar:Rs,1),_.duet){let G=z.center,rt=N[_.partner].center,D=(et,Q,lt)=>de(et.x+Q,.115,et.z+lt),at=1.13*pt;for(let[et,Q]of[G,rt].entries()){let lt=et?ti:B;c(D(Q,0,0),at,lt,.054,pt*1.6,!0,ft*.85+et*.32,fe,8);for(let gt=0;gt<8;gt++){let ct=gt*kt/4+ft*.85+et*.32;l(D(Q,at*Fe(ct),at*re(ct)),.09,kn,pt)}}}if(_.tech==="chop")for(let G of _.units)G.hp&&M(N[G.id].center,ft,st(_.u,_.last-.09,_.last+.04)*(1-st(_.u,_.last+.11,_.end)));for(let G of k){let rt=q[G];if(!rt)continue;_.support&&_.kind!=="guard"&&M(rt,ft,pt);let D=_.foes.find(et=>et.id===G),at=!!D?.slot;A&&v(rt,_,S),_.age.forEach((et,Q)=>{let lt=_.sync&&Q===1?ti:B;if(Q===0||et>-.095){let gt=Q===_.age.length-1?1:1-st(et,.025,.114);n(rt,_.tech,et,lt,{..._,minor:at,rear:D?.slot===2},Q,gt*(A?1:.44))}A&&!_.support&&d(rt,lt,et,Q*1.17,!at&&(Pt||D?.stun),D?.stun)})}}g={kind:_.kind,tech:_.tech,actor:_.actor,targets:k,u:_.u,segments:r(),power:i.hit.intensity,impact:J.toArray(),protectedHit:!!_.protectedHit}}return{draw:C,label:_=>E[_||"enemy"],stats:()=>({...g,label:E[g.targets[0]],labels:E,actors:t.stats()})}}var wd=2*Math.PI,Ps=wd/8,{clamp:Ii,smoothstep:pe,damp:Vc,lerp:Td}=De,Is=i=>Math.atan2(Math.sin(i),Math.cos(i)),bd=i=>(i%8+8)%8,Zx=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],Jx=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var zn=(i,t,e)=>[[i,t,0,0],[1-e,e,0,0]],Pi={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14},Ki={lu:{height:1.58,row:0,halfWidth:.053,offset:0},captain:{height:136/90,row:0,halfWidth:.078,offset:.33,shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],eyes:[[52,62,35],[50,58,33],[54,54,34]]},qi:{height:130/90,row:6,halfWidth:.088,offset:.76,shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],eyes:[[50,61,35],[49,57,34],[51,51,35]]}};function Ed(i,t,e){if(i===Ki.lu)return Jx[t][e];let n=Math.min(t,8-t),s=t>0&&t<4,r=i.shoulders[n][n===0||n===4||s?e:1-e];return[s?112-r:r,48]}function $x(i,t){if(i===Ki.lu)return Zx[t];let e=i.eyes[Math.min(t,8-t)];if(!e)return null;let[n,s,r]=e;return t>0&&t<4?[111-n,111-s,r]:e}function Kx(i,t,e){let{row:n,halfWidth:s}=e,r=e!==Ki.lu,a=e===Ki.captain,o=t*Ps,c=Math.abs(Math.sin(o)),l=t===2||t===6,h=[],u=(m,g)=>{let x=(d,b,v,y,M)=>M*Math.sqrt(Math.max(0,1-((m-d)/v)**2-((g-b)/y)**2));return r?.02+Math.max(x(0,.79,a?.253:.224,.23,.147),x(0,.51,.205-.05*c,.245,.13),x(0,.345,a?.24:.17,.22,.095)):.017+Math.max(x(0,.82,.192,.19,.141),x(0,.506,.174-.03*c,.245,.117),x(0,.321,.218-.04*c,.24,.107),x(-.142,.385,.078,.079,.104))},p=(m,g)=>{let x=Math.abs(m),d=t<5?-m:m;if(r){if(g>.64)return zn(2,3,.55*pe(x,.12,.235)*(1-pe(g,.66,.85)));if(a&&g>.36&&x>.134&&g<.62){let b=.45*pe(x,.134,.245)*pe(g,.36,.48)*(1-pe(g,.53,.62));return[[1,2,4,0],[(1-b)*(1-pe(g,.54,.64)),(1-b)*pe(g,.54,.64),b,0]]}return g>.54?zn(1,2,pe(g,.54,.64)):g>.38?zn(0,1,pe(g,.38,.54)):zn(0,6+(m>0?1:0),a?.74*(1-pe(g,.12,.38)):0)}if(g>.43&&g<.685&&d>.116){let b=pe(d,.122,.243)*(1-pe(g,.607,.68)),v=pe(d,.205,.302);if(b>.001)return[[1,4,5,0],[1-b,b*(1-v),b*v,0]]}return g>.68?zn(2,3,pe(x,.116,.223)*(1-pe(g,.69,.86))):g>.544?zn(1,2,pe(g,.591,.676)):g>.39?zn(0,1,pe(g,.4,.54)):zn(0,6+(m>0?1:0),(1-pe(g,.185,.395))*(.25+.75*pe(x,.041,.127)))};h.push(jn(n,t,i,u,p,r?(m,g,x,d,b)=>{let v=(a?.132:.085)*(1-pe(x,.25,.47));m.push(g,Th(x,b*d)+v*.32,b*d-x*.086+v)}:null)),e!==Ki.qi&&(t===0||t===1||t===7||a&&l)&&h.push(jn(n+4,t,i,()=>.008,(m,g)=>zn(0,6+(m>0?1:0),1-pe(g,.18,.42)),(m,g,x,d,b)=>m.push(g,x-.092,-.198+d*b+.06*Math.abs(g))));for(let m=0;m<2;m++){let g=m?1:-1,x=t<4?m===0:m===1,d=r?n+1+m:x||l?1:2,b=l&&!x,v=r?t===0?.135:t===4?-.085:x?.166:-.126:b?-.142:x&&c>.6?.159:c>.6?.004:.085,y=Ed(e,t,m)[0];h.push(jn(d,t,i,(T,E)=>.022+.012*pe(E,.37,.56),(T,E)=>zn(Pi.arm+m,Pi.hand+m,1-pe(E,.433,.555)),(T,E,C,_,S)=>{b&&!r&&(E=(2*y-112)/96-E),T.push(E,C+.016+v*.28,v+_*S-C*.086)}));let M=(T,E,C)=>r?Td(Ii((T-E)/(C-E),0,1),pe(T,E,C),.24):pe(T,E,C);h.push(jn(n+(r&&m===1?5:3),t,i,(T,E)=>.034+.018*pe(E,.08,.237),(T,E)=>E>.203?zn(Pi.knee+m,0,M(E,.203,.395)):zn(Pi.boot+m,Pi.knee+m,M(E,r?.071:.112,r?.203:.211)),(T,E,C,_,S)=>T.push(E+g*Math.cos(o)*s,C,-g*Math.sin(o)*.065-.014+_*S)))}let f=yr(h);for(let m of h)m.dispose();return f.computeBoundingSphere(),f.boundingSphere.radius+=.34,f.computeBoundingBox(),f}function jx(i,t,e){let n=new Oe({map:i.map});return n.onBeforeCompile=s=>{Object.assign(s.uniforms,{eyeInfo:t,walkLight:e}),s.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;
`+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      vec2 cell=floor(vec2(vMapUv.x,1.-vMapUv.y)*vec2(textureSize(map,0)));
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
      #include <opaque_fragment>`)},n}function Qx(i){let t=new He({map:i.map,depthWrite:!1,depthFunc:fr});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},t}function Sd(i,t,e,n){let s=xn[i].tiles.find(o=>t>=o.l&&t<=o.r&&e>=o.n&&e<=o.b);if(!s)return n;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),a=Ii(Math.floor((e-s.n)/(s.b-s.n)*r),0,r-1);return Td(s.h,s.end,(a+.5)/r)+.02}function Ad(i){let t=Ji(i.traveller),e=Ji(i.companions),n=new Map;function s(o,c){n.has(o)||n.set(o,[]);let l=n.get(o);return l[c]??=Kx(o===Ki.lu?t:e,c,o)}let r=Object.values(Ki).flatMap(o=>[2,0,4,6,1,3,5,7].map(c=>[o,c])),a=()=>{s(...r.shift()),r.length&&(window.requestIdleCallback?requestIdleCallback(a,{timeout:190}):setTimeout(a,50))};return setTimeout(a,30),function(c,l){let h=Ki[l],u=h.height,p=l==="lu"?t:e,f={value:new jt},m={value:0},g=new ri(s(h,2),jx(p,f,m)),x=new ri(g.geometry,Qx(p));g.name=l+"-volume",g.renderOrder=2,x.renderOrder=1,g.castShadow=g.receiveShadow=!0;let d=Array.from({length:16},()=>new Ke);for(let J of d)g.add(J);let b=new Si(d);g.bind(b),x.bind(b,g.bindMatrix),c.track.push(b),g.frustumCulled=x.frustumCulled=!1,c.scene.add(g,x);let v=[0,1].map(()=>c.contact(0,0,0,.53,.37,.95)),y=c.contact(0,0,0,1.76,.9,.93),M=0,T=0,E=0,C=0,_=0,S=0,U=0,F=1/0,R=0,A=-1,N=1.38,I=[{},{}],z=new O,B=(J,ut,wt,It,Pt,$,tt,ft=0,pt=0,mt=0)=>{let G=d[J];G.rotation.set(Pt,$,tt,"YXZ"),G.position.set(ut+ft,wt+pt,It+mt).sub(z.set(ut,wt,It).applyQuaternion(G.quaternion))};function k(J,ut,wt,It,Pt,$){let tt=we(J.x),ft=Ee(J.y),pt=hn(c.key,tt,ft),mt=Number.isFinite(J.heading)?J.heading:J.dir===3?(J.flip?-2:2)*Ps:J.dir===6?Math.PI:0,G=Math.hypot(tt-F,ft-R),rt=J.slot||0,D=$||It>.4||G>1.2||A!==rt;D&&(M=mt,T=Math.round(Is(M-ut)/Ps),U=((J.gait||0)+h.offset)%1,N=Pr(c.key,tt,ft,Math.cos(mt),J.runMix||0),_=S=E=C=0,A=rt);let at=rt?!D&&G>1e-5:J.walk;if(rt){if(at){let vt=Math.atan2(tt-F,ft-R);mt+=Ii(Is(vt-mt),-.56,.56),N=Pr(c.key,F,R,(ft-R)/G,J.runMix||0),U=(U+G/N)%1}}else{N=J.cycleLength??1.38+.5*(J.runMix||0);let vt=J.gait??J.distance/1.38;Number.isFinite(vt)&&(U=vt%1)}F=tt,R=ft;let et=Is(mt-M),Q=Ii(et,-It*16.9,It*16.9);M=Is(M+Q);let lt=Is(M-ut-T*Ps);Math.abs(lt)>.454&&(T+=Math.sign(lt));let gt=bd(T);T=gt;let ct=Is(M-ut-gt*Ps);g.geometry=x.geometry=s(h,gt),_=Vc(_,Ii(Q/Math.max(1e-4,It*13),-1,1),14,It),E=Vc(E,at?1:0,at?22:19,It),C=Vc(C,at&&J.runMix||0,16,It),E<.002&&(E=0);let St=U*wd,Xt=Math.sin(St),Ot=Math.cos(St),L=Pt?wt+h.offset*3:0,w=Math.sin(L*2.73+.49*Math.sin(L*1.3));m.value=L;let H=$x(h,gt),Y=Pt&&H?1-pe(Math.abs((L+1.4)%4.3-2.95),.043,.084):0;H?f.value.set(112*gt+H[0],112*gt+H[1],H[2]+112*h.row,Y):f.value.w=0;let nt=Ii(ct,-.43,.43)*.32,Z=ut+nt;g.position.set(tt,pt+.006,ft),g.rotation.y=Z,g.scale.setScalar(u),x.position.copy(g.position),x.rotation.copy(g.rotation),x.scale.copy(g.scale);let yt=Math.sin(M-Z),it=Math.cos(M-Z),Tt=Math.abs(_),Ct=.005*w*(1-.73*E),ht=(Xt*Xt*(.027+.026*C)-.01)*E-.009*Tt,Mt=.021*Xt*E+.025*_,zt=(.023+.088*C)*E,Lt=.012*E*Xt;B(0,0,.39,0,0,.098*Ot*E,-Mt,Lt*it,ht,-Lt*yt),B(1,0,.4,0,zt*it,-.13*Ot*E,-zt*yt+Mt,Lt*it,ht+Ct,-Lt*yt);let Et=Ii(Is(mt-M)+ct*.4,-.29,.29),qt=yt*zt*.32+Lt*it,V=ht+Ct,dt=it*zt*.32-Lt*yt,bt=(Pt?.021*Math.sin(3.03*L):0)+E*.032*Math.sin(2*St-.64)+(J.speaker===l?.056*Math.sin(L*7.5):0);B(2,0,.63,0,bt,Et,-.32*Mt,qt,V,dt),B(3,0,.65,0,bt,Et*.72,-.59*Mt+.017*w,qt,V+.01*Xt*E,dt);let Ut=gt<5?1:-1;S=Vc(S,E*(.18+.148*C+.06*Math.sin(2*St-.88))+.067*w+.132*_*Ut,10,It);for(let vt=0;vt<2;vt++){let Vt=S*(vt?.97:.65);B(4+vt,-Ut*.088,.596,0,.03*w,-.27*_,-Ut*Vt,qt*.64,V+Vt*.03,dt*.74-.037*E)}for(let vt=0;vt<2;vt++){let Vt=vt?1:-1,ne=Vt*Ot*E,Kt=Vt*Math.sin(St-.84)*E,Ye=gt>=3&&gt<=5?.165*E:gt===2||gt===6?.072*E:0;B(6+vt,0,.39,0,(.119*E+.081*Kt)*it,.1*_,-Vt*(.036+.023*w+.05*E)-yt*(.21*E+.095*Kt),Lt*it,ht+Ye*.55,-Lt*yt+Ye);let[on,Li]=Ed(h,gt,vt),an=(on-56)/96,ei=(104-Li)/96,fi=(gt<4?vt===0:vt===1)?.119:0,ni=((l==="captain"?.42:.53)+.24*C)*ne+.027*C,Vn=ni+.073*E+.075*C,di=qt*.51,pn=ht+Ct+.011*Kt,Di=dt*.52,Ui=it*(gt%2?.33:.52);B(Pi.arm+vt,an,ei,fi,-ni*Ui,0,ni*yt+.04*Vt*it,di,pn,Di),B(Pi.hand+vt,an,ei,fi,-Vn*Ui,0,Vn*yt+.054*Vt*it,di,pn+.02*C,Di)}let xt=N,ot=.5-.12*(J.runMix||0);for(let vt=0;vt<2;vt++){let Vt=vt?1:-1,ne=(U+vt*.5)%1,Kt=Ii((ne-ot)/(1-ot),0,1),Ye=E*xt*(ne<ot?ot*.5-ne:-ot*.5*Math.cos(Math.PI*Kt)),on=(.112+.079*C)*E*Math.sin(Math.PI*Kt),Li=Vt*Math.cos(gt*Ps)*h.halfWidth,an=-Vt*Math.sin(gt*Ps)*.065,ei=tt+Math.sin(M)*Ye+u*(Li*Math.cos(Z)+an*Math.sin(Z)),fi=ft+Math.cos(M)*Ye+u*(-Li*Math.sin(Z)+an*Math.cos(Z)),ni=Sd(c.key,ei,fi,pt),Vn=on+.024*Tt*(Vt*_>0?1:0),di=(ni-pt+Vn)/u,pn=Ye/u,Di=E*(.19*Math.sin(2*Math.PI*Kt)+.093*Math.sin(Math.PI*Kt));B(Pi.boot+vt,Li,.056,an,Di*it,0,-Di*yt,yt*pn,di,it*pn);let Ui=.391+ht-di,Cr=Math.max(.12,Math.hypot(Ui,pn)),Hc=Math.sqrt(Math.max(0,.21**2-(Cr*.5)**2)),Eo=Math.min(l==="lu"?.128:.105,Hc)*(.09+.91*E),Ao=pn*.5+Ui*Eo/Cr;B(Pi.knee+vt,0,.203,0,0,0,0,Ao*yt,(di+ht)*.5+pn*Eo/Cr,Ao*it);let Rr=v[vt];Rr.position.set(ei,ni+.013,fi),Rr.material.opacity=Ii(1.06-3.35*Vn,.21,.98),Rr.scale.set(.52+.29*Math.abs(yt),.41+.13*Math.abs(it),1),Object.assign(I[vt],{x:ei,z:fi,floor:ni,lift:Vn,planted:ne<ot})}y.position.set(tt,Sd(c.key,tt,ft,pt)+.008,ft+.034),y.material.opacity=.85-.13*E*Math.abs(Xt)}function q(J,ut){g.visible=y.visible=J,x.visible=J&&ut;for(let wt of v)wt.visible=J}return{update:k,display:q,stats:()=>({visible:g.visible,position:g.position.toArray(),facing:bd(T),yaw:M,phase:U,weight:E,sprint:C,turn:_,feet:I,blink:f.value.w,cycle:N,stride:d.slice(14).map(J=>J.position.toArray()),bones:d.length,faces:g.geometry.index.count/3,depth:g.geometry.boundingBox.max.z-g.geometry.boundingBox.min.z})}}}var t_={quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var ui=(...i)=>new O(...i),Cd=De.clamp;function e_(i){let e=new ce,n=new Float32Array(380*3);for(let r=0;r<380;r++)n[r*3]=i.r()*30-15,n[r*3+1]=i.r()*10-1,n[r*3+2]=i.r()*31-21;e.setAttribute("position",new _e(n,3));let s=new ps(e,new Wi({color:i.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:Nn,map:i.halo,depthWrite:!1}));i.scene.add(s),i.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function n_(i,t,e){let n=new Pc({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1});n.shadowMap.enabled=!0,n.shadowMap.type=Da;let s=e.quality!==!1,r=wh(n,s),a=new Ie(30,16/9,.3,120),o=new co,c=Ad(t),l=new Map,h=cd(t),u=new Map,p=G=>(l.has(G)||l.set(G,yo(t[G],!0)),l.get(G)),f=ui(),m=ui(),g=null,x=new Map,d,b=18,v=!0,y=0,M=0,T=ui(),E=ui(),C=ui(),_=0,S=0,U=0;function F(){g&&g.dispose();for(let G of u.values())G.dispose();u.clear(),g=null}function R(G,rt){let D=rt?"arena/"+rt:G,at=u.get(D);if(u.delete(D),g&&u.set(g.id,g),u.size>2){let w=u.keys().next().value;u.get(w).dispose(),u.delete(w)}if(v=!0,M=U=0,at){g=at,x=g.actors,d=g.sun;return}x=new Map;let et=new hs;g=new Nc(et,t,G),g.id=D,g.pic=rt,g.battlefield=td[rt],g.reflect=s&&n.extensions.has("EXT_color_buffer_float");let[Q,lt,gt,ct,St,Xt]=t_[G];et.background=new Bt(Q),et.fog=new ls(Q,G==="arena"?18.6:20.9,G==="arena"?34:G==="quay"?46:49),et.add(new oo(lt,gt,Xt)),d=new ur(ct,St),d.castShadow=!0;let Ot=d.shadow;Object.assign(Ot.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),Ot.camera.updateProjectionMatrix(),Ot.bias=-3e-4,Ot.normalBias=.024,Ot.mapSize.setScalar(s?2048:1024),et.add(d,d.target),g.sun=d,g.actors=x,g.residents=h(g);let L=new ur(G==="quay"?16774862:8964863,.49);L.position.set(1,2,6),et.add(L),Jf(g,d,m),rd[G](g),Kf(g),e_(g),g.finish(),G!=="arena"&&(g.reveal=new O,g.partner=new O,g.frame={value:0},g.flares=g.scene.children.filter(w=>w.isSprite),g.sunTime={value:0},g.baseLevel={value:0}),g.reveal&&g.scene.traverse(w=>{if(!w.isMesh||w.material.isShaderMaterial||w.material.transparent)return;let H=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(w.name);H&&(w.material.customProgramCacheKey=()=>w.name+"-patina"),w.material.onBeforeCompile=Y=>{Y.uniforms.partner={value:g.partner},Y.uniforms.frame=g.frame,Y.uniforms.traveller={value:g.reveal},Y.uniforms.sunTime=g.sunTime,Y.uniforms.baseLevel=g.baseLevel,Y.vertexShader=`varying vec3 sight, townPos;
`+Y.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          sight=mvPosition.xyz;townPos=(modelMatrix*vec4(transformed,1.)).xyz;`),Y.fragmentShader=`uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel; varying vec3 sight,townPos;
`+Y.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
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
          }`),H&&(Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)),["quay","pass","lab","clock","customs"].includes(G)&&(Y.fragmentShader=Y.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`))}}),g.battlefield&&(g.sunTime=g.clock,id(g)),$f(g),v=!0}function A(G,rt,D,at,et,Q,lt=!1,gt=0){let ct=x.get(G);if(!ct){let Ot=new Oe({map:rt,alphaTest:.4,side:Ce,emissiveMap:rt,emissive:11645361}),L=g.mesh(new dn(1,1).translate(0,.5,0),Ot,0,0,0,!0);L.name=G,L.receiveShadow=!0;let w=g.contact(D,at,et,Q*1.37,Q*.77,.97);w.name="foot"+G,ct={body:L,shadow:w},x.set(G,ct)}let{body:St,shadow:Xt}=ct;St.visible=Xt.visible=!0,St.material.map=St.material.emissiveMap=rt,St.scale.set((lt?-1:1)*Q*rt.image.width/rt.image.height,Q,1),St.position.set(D,at+.02+gt,et),St.rotation.y=y,Xt.position.set(D,at+.029,et)}function N(G,rt,D,at,et){(!g||g.key!==G||g.pic!==et?.pic||s!==(e.quality!==!1))&&(s!==(e.quality!==!1)&&(F(),s=e.quality!==!1,r.dispose(),r=wh(n,s)),R(G,et?.pic));let Q=G==="arena",lt=e.motion?1:0,gt=we(rt.x),ct=Ee(rt.y),St=hn(G,gt,ct),Xt=["clock","customs","lab"].includes(G),Ot=G==="quay"&&ct>-7?Math.min(1,(ct+7)*.24):0,L=Q?ud(et,D,g.battlefield):null,w=Q?ui(L.x,L.y,0):ui(gt*.91,St+.62,ct-1.27-Ot*.93);if(!Q){let it=rt.partnerPoint,Tt=!!it&&!!lt;if(Tt){let Ct=we(it.x),ht=Ee(it.y);E.set(Ct,hn(G,Ct,ht)+.79,ht);let Mt=gt-Ct,zt=ct-ht;S=-.142+Cd((gt+Ct)*.5*.019,-.1,.18);let Lt=Math.atan2(Mt,zt)-S,Et=Math.atan2(Math.sin(Lt)*Math.sign(Math.cos(Lt)),Math.abs(Math.cos(Lt))),qt=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(Mt,zt))));_=-Math.sign(Et||1)*Math.max(0,qt-Math.abs(Et));let V=S+_,dt=Math.cos(V),bt=Math.sin(V);T.set((Ct+gt)*.5-.96*dt+1.44*bt,(St+hn(G,Ct,ht))*.5+.67,(ht+ct)*.5+.96*bt+1.44*dt)}M+=(Number(Tt)-M)*(1-Math.exp(-(Tt?5.8:7.2)*at)),M<.001&&(M=0),U=lt?De.damp(U,M,7.5,at):0,!M&&U<.001&&(U=0),w.lerp(T,M)}m.lerp(w,Q||v||!lt?1:1-Math.exp(-(M?13:7.8)*at));let H=Q?L.distance:Xt?16.3:18.7+Ot*2.36+Math.min(1.05,Math.max(0,St)*.31),Y=De.lerp(H,11.18,M),nt=De.lerp(Q?L.angle:Xt?36.5:G==="pass"?36:34.4-Ot*4.3,24.5,M)*zf,Z=-.142+Cd(m.x*.019,-.1,.18)*lt;y=Q?L.yaw:De.lerp(Z,S+_,U),a.position.set(Math.sin(y)*Math.cos(nt)*Y,Math.sin(nt)*Y,Math.cos(y)*Math.cos(nt)*Y).add(m),a.lookAt(m),L&&a.rotateZ(L.roll),a.updateMatrixWorld(!0),v=!1,b=Q?Y-L.focus:-ui(we(rt.x),.74+hn(G,we(rt.x),Ee(rt.y)),Ee(rt.y)).applyMatrix4(a.matrixWorldInverse).z,g.reveal&&(g.reveal.set(gt,St+.83,ct).applyMatrix4(a.matrixWorldInverse),g.partner.copy(M?E:ui(gt,St+.83,ct)).applyMatrix4(a.matrixWorldInverse),g.frame.value=M,g.baseLevel.value=St,g.sunTime.value=D)}function I(G,rt,D=0){let at=ui(we(G),D+hn(g?.key,we(G),Ee(rt)),Ee(rt)).project(a);return at.z>1?{x:800+(we(G)-m.x)*55,y:1480}:{x:800+at.x*800,y:450-at.y*450}}function z(G,rt){o.setFromCamera({x:G/800-1,y:1-rt/450},a);let{origin:D,direction:at}=o.ray,et=1/0;for(let Q of xn[g.key]?.tiles||[]){let lt=(Q.end-Q.h)/(Q.b-Q.n),gt=(Q.h-D.y+(D.z-Q.n)*lt)/(at.y-at.z*lt);if(gt<=0||gt>=et)continue;let ct=D.x+at.x*gt,St=D.z+at.z*gt;ct>=Q.l&&ct<=Q.r&&St>=Q.n&&St<=Q.b&&(et=gt)}return Number.isFinite(et)||(et=(m.y-.62-D.y)/at.y),o.ray.at(et,f),{x:f.x*90+800,y:f.z*49+530}}function B(G,rt){g.duel??=Md(g),g.duel.draw(G,rt,y,a)}function k(G,rt,D,at,et){let Q=g.team[G]??=c(g,G);Q.display(!0,!rt.slot),Q.update(rt,y,D,at,e.motion,et)}let q=[],J=[],ut=[],wt=(G,rt,D)=>!ut[G]||nn(g.key,ut[G].x,ut[G].z,rt,D);function It(G,rt,D,at,et,Q){let lt=Math.cos(at),ct=.86*(G?1:-1)*De.smoothstep(Math.abs(lt),.77,1)*De.clamp(Q,0,1),St=w=>nn(g.key,rt,D,rt+w,D)&&wt(G,rt+w,D)&&nn(g.key,rt+w,D,rt+w,D+lt*Math.abs(w)*1.55);for(;Math.abs(ct)>.08&&!St(ct);)ct*=.65;Math.abs(ct)<=.08&&(ct=0);let Xt=J[G]??ct,Ot=et*.68,L=Xt+De.clamp(ct-Xt,-Ot,Ot);return L&&!wt(G,rt+L,D)&&(L=wt(G,rt+Xt,D)?Xt:0),L&&!nn(g.key,rt,D,rt+L,D)&&(L=0),J[G]=L,rt+L}function Pt(G,rt,D,at,et){let Q=(L,w,H)=>Math.hypot(L-H.x,w-H.z),lt=et.reduce((L,w)=>Q(rt,D,L)<Q(rt,D,w)?L:w),gt=Q(rt,D,lt),ct=1.22;if(gt>=ct)return q[G]=null,{x:rt,z:D};if(!q[G]){let L=lt.heading,w=Math.sin(at)-(L==null?0:Math.sin(L)),H=Math.cos(at)-(L==null?0:Math.cos(L)),Y=.8/Math.max(.01,Math.hypot(w,H)),nt=H*Y,Z=-w*Y,yt=Tt=>nn(g.key,rt,D,rt+nt*Tt,D+Z*Tt)?Q(rt+nt*Tt,D+Z*Tt,lt):-1,it=yt(-1)>yt(1)?-1:1;q[G]={dx:nt*it,dz:Z*it}}let{dx:St,dz:Xt}=q[G],Ot=.5+.5*Math.cos(kt*gt/ct);for(let L=0;L<5;L++,Ot*=.6){let w=rt+Ot*St,H=D+Ot*Xt;if(nn(g.key,rt,D,w,H)&&wt(G,w,H)&&Q(w,H,lt)>gt)return{x:w,z:H}}return{x:rt,z:D}}let $=[],tt=0;function ft(G,rt,D,at,et){let Q=G.followers||[];if(!Q.length){$=[],tt=0;return}let lt=we(G.x),gt=Ee(G.y),ct=$[0],St=ct?Math.hypot(lt-ct.x,gt-ct.z):1/0,Xt=1.34;if(et||St>.8||at>.4||tt!==Q.length){q.length=J.length=ut.length=0,tt=Q.length,et=!0,$=[{x:lt,z:gt,d:0}];let w=G.heading||0;for(let H of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let Y=w+H,nt=Xt*Q.length+.01,Z=lt-Math.sin(Y)*nt,yt=gt-Math.cos(Y)*nt;if(nn(g.key,lt,gt,Z,yt)){$.push({x:Z,z:yt,d:nt});break}}}else if(St>1e-4){$.unshift({x:lt,z:gt,d:0}),ct.d=St;let w=0;for(let H=1;H<$.length;H++)if(w+=$[H].d,w>3.5){$.length=H+1;break}}if(G.partnerPoint)return;let Ot=[{x:lt,z:gt,heading:G.heading},...rt.filter(w=>w.actor).map(w=>({x:we(w.x),z:Ee(w.y)}))],L=gt;Q.forEach((w,H)=>{let Y=Xt*(H+1);for(let nt=1;nt<$.length;nt++){let Z=$[nt],yt=$[nt-1];if(Z.d<Y){Y-=Z.d;continue}let it=yt.x+(Z.x-yt.x)*Y/Z.d,Tt=yt.z+(Z.z-yt.z)*Y/Z.d,Ct=Math.atan2(yt.x-Z.x,yt.z-Z.z),ht=It(H,it,Tt,Ct,St,Math.abs(L-Tt)/Xt);L=Tt;let Mt=Pt(H,ht,Tt,Ct,Ot);Mt.heading=Ct,ut[H]=Mt,Ot.push(Mt),k(w,{...G,...Ni(Mt.x,Mt.z),slot:H+1,heading:Ct},D,at,et);return}})}function pt(G,rt,D,at,et){g.residents.hide();for(let Q of rt){let lt=we(Q.x),gt=Ee(Q.y),ct=hn(g.key,lt,gt);Q.actor&&g.residents.draw(Q,G,y,D,at,e.motion)||Q.actor&&A(Q.id,p(Q.actor),lt,ct,gt,Q.height/90,Q.actor!=="jelly"&&Q.actor!=="ray"&&Q.x<G.x-30,Q.flying?.27+.075*Math.sin(D*2.4+Q.x):0)}g.team??={};for(let Q of Object.values(g.team))Q.display(!1);k(G.leader||"lu",G,D,at,et),ft(G,rt,D,at,et)}function mt(G,rt,D,at,et,Q=null){let lt=g;N(G,rt,at,et,Q);for(let gt of x.values())gt.body.visible=gt.shadow.visible=!1;for(let gt of g.effects)gt(at,rt);if(M>.001&&g.flares)for(let gt of g.flares)C.copy(gt.position).applyMatrix4(a.matrixWorldInverse),Math.min(C.distanceTo(g.reveal),C.distanceTo(g.partner))>.62&&C.z>Math.min(g.partner.z,g.reveal.z)+.59&&(gt.material.opacity*=1-M*.97);Q?B(Q,at):pt(rt,D,at,et,lt!==g),r.render(g.scene,a,b,e.dof===!1?0:1,g.sun,G,at,g.battlefield?.haze)}return{paint:mt,project:I,unproject:z,impactLabel:G=>g?.duel?.label(G),snapshot:G=>{g&&(r.present(),G.drawImage(i,0,0,G.canvas.width,G.canvas.height))},stats:()=>({combat:g?.duel?.stats(),field:g?.battlefield?.map,hero:g?.team?.lu?.stats(),people:{...g?.residents.stats(),...Object.fromEntries(Object.entries(g?.team||{}).filter(([G])=>G!=="lu").map(([G,rt])=>["party-"+G,rt.stats()]))},zoom:M,cache:[...u.keys()],map:g?.key,meshes:g?.scene.children.length,geometries:n.info.memory.geometries,reflection:g?.scene.children.some(G=>G.isReflector),shadow:d?.shadow.map?.width,focus:b,eye:a.position.toArray()})}}return Nd(i_);})();
