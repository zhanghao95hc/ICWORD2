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
var HD=(()=>{var ul=Object.defineProperty;var up=Object.getOwnPropertyDescriptor;var fp=Object.getOwnPropertyNames;var dp=Object.prototype.hasOwnProperty;var pp=(n,t)=>{for(var e in t)ul(n,e,{get:t[e],enumerable:!0})},mp=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of fp(t))!dp.call(n,s)&&s!==e&&ul(n,s,{get:()=>t[s],enumerable:!(i=up(t,s))||i.enumerable});return n};var gp=n=>mp(ul({},"__esModule",{value:!0}),n);var J_={};pp(J_,{X:()=>De,Z:()=>Ne,choreography:()=>Wd,clear:()=>un,create:()=>Z_,ground:()=>mn,maps:()=>Ze,route:()=>du,sampleDuel:()=>Xd,screen:()=>qi,setBridge:()=>cu,snap:()=>fu,strideLength:()=>Zr,textures:()=>yd,walkable:()=>Zs});var De=n=>(n-800)/90,Ne=n=>(n-530)/49,qi=(n,t)=>({x:n*90+800,y:t*49+530}),oe=(n,t,e,i,s=0,r="stone",a=s)=>({l:n,n:t,r:e,b:i,h:s,mat:r,end:a}),nn=(n,t,e,i,s,r=0,a="brick")=>oe(n,t,e,i,s,a,r),ru=n=>({tiles:[oe(-6,-6,6,3,0,n?"walnut":"indigo"),nn(-1.65,3,1.65,5,0,-.9,"wood"),oe(-4,5,4,8,-.9,"wood")],blocks:[...n?[[-.73,-4.55,.73,-3.12]]:[[-1.2,.42,-.71,1.86],[.71,.42,1.2,1.86]],[-6,-6,6,-4.52],[-5.8,-2.5,-2.2,-.77],[1.84,-3.12,5.89,-1.68],[-6,1.6,-3.8,3],[4.3,1.58,6,3]]}),Ze={quay:{tiles:[oe(-13,-3,13,5,0,"stone"),oe(-2,5,2,10.6,0,"wood"),oe(2,7.4,7.6,10.6,0,"wood"),oe(-7.6,7.4,-2,10.6,0,"wood"),oe(-6.1,5,-3.85,7.4,0,"wood"),oe(3.85,5,6.1,7.4,0,"wood"),oe(-13,-5,-9,-3),oe(9,-5,13,-3),nn(-2.22,-8,2.22,-3,2.4),nn(-12.7,-8,-9.25,-5,2.4),nn(9.25,-8,12.7,-5,2.4),oe(-13,-14,13,-8,2.4,"cobble"),nn(-5.6,-17,-2.35,-14,3.9,2.4),oe(-9,-21,1,-17,3.9,"moss")],blocks:[[-8.95,-3,-2.35,-2.15],[2.35,-3,8.95,-2.15],[-12.05,-1.05,-8.85,.51],[-8.35,1.77,-6.04,3.29],[6.37,.38,8.65,2.13],[10.2,2.4,13,5],[-13,3.55,-10.12,5],[-7.55,9.62,-5.88,10.6],[-1.3,-12.16,1.22,-9.91],[-12.86,-14,-8.89,-13.23],[2.95,-14,9.3,-13.23],[-8.7,-21,-6.24,-19.21],[5.78,9.58,7.6,10.6]]},lab:{tiles:[oe(-9.27,-4,9.27,4,0,"walnut"),nn(-1.3,4,1.3,6.75,0,-1.4,"wood"),oe(-9,6.75,8.75,11,-1.4,"walnut"),nn(-4.55,4,-2.38,6.75,0,-1.4,"wood")],blocks:[[-9.27,-4,9.27,-3.14],[-9.27,-4,-3.01,-1.12],[-.15,-4,2.62,-1.32],[6,-4,9.27,-1.12],[-9,6.75,-4.9,7.46],[.17,1.55,2.21,2.31],[3.5,6.75,8.75,7.46],[-4.4,9.91,-2.5,11],[2,9.8,5.5,11]]},vault:{tiles:[oe(-10,-3.38,10,3.38,0,"slate"),nn(-10,3.38,-7.9,6.1,0,-1.5,"brass"),nn(7.9,3.38,10,6.1,0,-1.5,"brass"),oe(-10,6.1,10,9.4,-1.5,"wood"),oe(-1.55,3.38,1.55,6.1,0,"slate",-1.5),oe(-2,9.4,2,11.5,-1.5,"indigo")],blocks:[[-10,-3.38,10,-2.2],[-6.15,-3,-3.55,-1.69],[3.55,-3,6.15,-1.69],[-6.9,2.32,-1.85,3.38],[1.85,2.32,6.9,3.38],[-1.14,8.42,1.14,9.4]]},pass:{tiles:[oe(-12,-2,-5,8,0,"moss"),oe(5,-2,12,8,0,"moss"),oe(-5,4.55,5,7.22,0,"wood"),oe(-1.82,1.04,1.82,4.55,0,"indigo"),nn(-10.8,-6,-7.5,-2,2.1,0,"moss"),nn(6.72,-6,9.93,-2,2.1,0,"moss"),oe(-12,-11,-4,-6,2.1,"moss"),oe(4,-11.5,12,-6,2.1,"moss"),oe(-4,-9.59,4,-6.44,2.1,"wood"),nn(-1.45,-12.55,1.45,-9.59,3.55,2.1,"moss"),oe(-3.6,-16,3.6,-12.55,3.55,"moss")],blocks:[[-.78,1,.78,1.89],[-12,-2,-11,2.4],[-6.6,-2,-5,.8],[5,-2,6.49,.14],[10.24,-2,12,-.43],[-12,5.63,-9.73,8],[9.73,5.1,12,8],[-8.2,-10.3,-7.24,-9.43],[-12,-11,-10.17,-8.4],[9.9,-11.5,12,-9.68],[-3.6,-16,3.6,-15.17]]},spire:{tiles:[oe(-9.7,0,9.7,8,0,"slate"),nn(-2.95,-4,2.95,0,1.8,0),oe(-8,-8,8,-4,1.8,"slate"),nn(-5.96,-11,-3,-8,3.4,1.8),nn(3,-11,5.96,-8,3.4,1.8),oe(-7.2,-15.6,7.2,-11,3.4,"slate"),nn(-1.59,-11,1.59,-8,3.4,1.8,"indigo")],blocks:[[-9.7,0,-5.9,1.12],[5.9,0,9.7,1.12],[4.42,-8,7,-6.4],[-2,-15.6,2,-14.5]]},clock:ru(!0),customs:ru(!1)},ou=Ze.pass.tiles,au=ou.concat([{...oe(12,2.63,15.6,4.83,0,"indigo"),moving:!0},{...oe(15.6,1.95,18.3,5.36,0,"moss"),moving:!0}]);Ze.pass.tiles=au;function cu(n){let t=n?au:ou;Ze.pass.tiles!==t&&(Ze.pass.tiles=t,Yo.delete("pass"))}var lu=({l:n,n:t,r:e,b:i},s,r)=>s>=n-1e-7&&s<=e+1e-7&&r>=t-1e-7&&r<=i+1e-7,Zo=(n,t)=>n.h+(n.end-n.h)*(t-n.n)/(n.b-n.n);function Zr(n,t,e,i,s){let r=1.38+.5*s,a=r;for(let o of Ze[n].tiles){if(o.h===o.end||t<o.l||t>o.r)continue;let c=Math.max(0,1-Math.max(0,o.n-e,e-o.b)/.67),l=(o.b-o.n)/Math.ceil(Math.abs(o.h-o.end)/.158),h=Math.min(r,l*2*(1+s)/Math.max(.01,Math.abs(i)));a=Math.min(a,r+(h-r)*c*c*(3-2*c))}return a}function mn(n,t,e){let i=Ze[n]?.tiles.find(s=>lu(s,t,e));return i?Zo(i,e):0}function Zs(n,t,e){let i=Ze[n];if(i.blocks.some(([s,r,a,o])=>t>=s-.21&&t<=a+.21&&e>=r-.21&&e<=o+.21))return!1;for(let[s,r]of xp)if(!i.tiles.some(a=>lu(a,t+s,e+r)))return!1;return!0}var xp=[[0,0],[.25,0],[-.25,0],[0,.25],[0,-.25]],hu={};for(let[n,t]of Object.entries(Ze)){let e=new Set,i=new Set;for(let{l:s,n:r,r:a,b:o}of t.tiles)for(let c of[-.25,0,.25])e.add(s+c),e.add(a+c),i.add(r+c),i.add(o+c);for(let[s,r,a,o]of t.blocks)e.add(s-.21),e.add(a+.21),i.add(r-.21),i.add(o+.21);hu[n]=[[...e],[...i]]}function un(n,t,e,i,s){if(!Zs(n,i,s))return!1;let r=i-t,a=s-e,[o,c]=hu[n],l=[0,1];if(r)for(let h of o){let f=(h-t)/r;f>0&&f<1&&l.push(f)}if(a)for(let h of c){let f=(h-e)/a;f>0&&f<1&&l.push(f)}l.sort((h,f)=>h-f);for(let h=1;h<l.length;h++){let f=(l[h-1]+l[h])*.5;if(!Zs(n,t+r*f,e+a*f))return!1}return!0}var Yo=new Map,_p=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];function uu(n){if(Yo.has(n))return Yo.get(n);let t=[],e=new Map,i=(r,a)=>a*512+r,s=Ze[n].tiles;for(let r=Math.floor(Math.min(...s.map(a=>a.l))*4);r<=Math.max(...s.map(a=>a.r))*4;r++)for(let a=Math.floor(Math.min(...s.map(o=>o.n))*4);a<=Math.max(...s.map(o=>o.b))*4;a++)Zs(n,r/4,a/4)&&(e.set(i(r,a),t.length),t.push({x:r/4,z:a/4,edges:[]}));for(let r of t)for(let[a,o]of _p){let c=e.get(i(4*r.x+a,4*r.z+o));c!==void 0&&un(n,r.x,r.z,t[c].x,t[c].z)&&r.edges.push([c,a*o?Math.SQRT2:1])}return Yo.set(n,t),t}function fl(n,t,e){let i=1/0,s=0;for(let r=0;r<n.length;r++){let a=(n[r].x-t)**2+(n[r].z-e)**2;a<i&&(i=a,s=r)}return s}function fu(n,t,e){if(Zs(n,t,e))return qi(t,e);let i=uu(n),s=i[fl(i,t,e)];return qi(s.x,s.z)}function du(n,t,e){let i=De(t.x),s=Ne(t.y),r=De(e.x),a=Ne(e.y);if(un(n,i,s,r,a))return[qi(r,a)];let o=uu(n),c=fl(o,i,s),l=fl(o,r,a),h=new Int32Array(o.length).fill(-1),f=new Float64Array(o.length).fill(1/0),d=new Uint8Array(o.length),u=new Map([[c,0]]);for(f[c]=0;u.size;){let m,y=1/0;for(let[v,b]of u)b<y&&(m=v,y=b);if(m===l)break;u.delete(m),d[m]=1;for(let[v,b]of o[m].edges){let M=f[m]+b;d[v]||M>=f[v]||(f[v]=M,h[v]=m,u.set(v,M+Math.hypot(o[v].x-o[l].x,o[v].z-o[l].z)*4))}}if(!Number.isFinite(f[l]))return[];let p=[{x:r,z:a}];for(let m=l;m!==-1;m=h[m])p.push(o[m]);let x=[],g={x:i,z:s};for(;p.length;){let m=p.findIndex(y=>un(n,g.x,g.z,y.x,y.z));if(m<0)return[];g=p[m],x.push(qi(g.x,g.z)),p.length=m}return x}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var $u=0,Kl=1,ju=2;var Ql=1,Qa=2,pi=3,Cn=0,je=1,Ye=2,Fi=0,vs=1,Gn=2,th=3,eh=4,Ku=5,Qi=100,Qu=101,tf=102,ef=103,nf=104,sf=200,rf=201,of=202,af=203,Ma=204,Sa=205,cf=206,lf=207,hf=208,uf=209,ff=210,df=211,pf=212,mf=213,gf=214,tc=0,ec=1,nc=2,ys=3,ic=4,sc=5,Ar=6,rc=7,Eo=0,xf=1,_f=2,Bi=0,vf=1,yf=2,bf=3,Mf=4,Sf=5,wf=6,Tf=7,Gl="attached",Ef="detached",nh=300,Ds=301,Us=302,oc=303,ac=304,Ao=306,dr=1e3,ui=1001,wa=1002,on=1003,Af=1004;var Co=1005;var dn=1006,cc=1007;var ss=1008;var Pn=1009,ih=1010,sh=1011,Cr=1012,lc=1013,rs=1014,Hn=1015,mi=1016,hc=1017,uc=1018,Rr=1020,rh=35902,oh=35899,ah=1021,ch=1022,Ln=1023,pr=1026,Ir=1027,fc=1028,dc=1029,lh=1030,pc=1031;var mc=1033,Ro=33776,Io=33777,Po=33778,Lo=33779,gc=35840,xc=35841,_c=35842,vc=35843,yc=36196,bc=37492,Mc=37496,Sc=37808,wc=37809,Tc=37810,Ec=37811,Ac=37812,Cc=37813,Rc=37814,Ic=37815,Pc=37816,Lc=37817,Dc=37818,Uc=37819,Nc=37820,Fc=37821,Bc=36492,Oc=36494,kc=36495,zc=36283,Vc=36284,Gc=36285,Hc=36286;var lo=2300,Ta=2301,ba=2302,Hl=2400,Wl=2401,Xl=2402;var Cf=3200,Wc=3201;var Xc=0,Rf=1,Oi="",Je="srgb",bs="srgb-linear",ho="linear",de="srgb";var _s=7680;var ql=519,If=512,Pf=513,Lf=514,hh=515,Df=516,Uf=517,Nf=518,Ff=519,Ea=35044,Do=35048;var uh="300 es",ni=2e3,uo=2001;var Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pu=1234567,ro=Math.PI/180,mr=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function fh(n,t){return(n%t+t)%t}function vp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function yp(n,t,e){return n!==t?(e-n)/(t-n):0}function oo(n,t,e){return(1-e)*n+e*t}function bp(n,t,e,i){return oo(n,t,1-Math.exp(-e*i))}function Mp(n,t=1){return t-Math.abs(fh(n,t*2)-t)}function Sp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function wp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Tp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Ep(n,t){return n+Math.random()*(t-n)}function Ap(n){return n*(.5-Math.random())}function Cp(n){n!==void 0&&(pu=n);let t=pu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(n){return n*ro}function Ip(n){return n*mr}function Pp(n){return(n&n-1)===0&&n!==0}function Lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Up(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+i)/2),h=a((t+i)/2),f=r((t-i)/2),d=a((t-i)/2),u=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,c*f,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*f,o*l);break;case"ZXZ":n.set(c*f,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*u,o*l);break;case"YXY":n.set(c*u,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*u,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function fe(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Te={DEG2RAD:ro,RAD2DEG:mr,generateUUID:fi,clamp:ee,euclideanModulo:fh,mapLinear:vp,inverseLerp:yp,lerp:oo,damp:bp,pingpong:Mp,smoothstep:Sp,smootherstep:wp,randInt:Tp,randFloat:Ep,randFloatSpread:Ap,seededRandom:Cp,degToRad:Rp,radToDeg:Ip,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Dp,setQuaternionFromProperEuler:Up,normalize:fe,denormalize:ei},Rt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ii=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=u,t[e+2]=p,t[e+3]=x;return}if(f!==x||c!==d||l!==u||h!==p){let g=1-o,m=c*d+l*u+h*p+f*x,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let M=Math.sqrt(v),w=Math.atan2(M,m*y);g=Math.sin(g*w)/M,o=Math.sin(o*w)/M}let b=o*y;if(c=c*g+d*b,l=l*g+u*b,h=h*g+p*b,f=f*g+x*b,g===1-o){let M=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=M,l*=M,h*=M,f*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+h*f+c*u-l*d,t[e+1]=c*p+h*d+l*f-o*u,t[e+2]=l*p+h*u+o*d-c*f,t[e+3]=h*p-o*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),f=o(r/2),d=c(i/2),u=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f+d*u*p;break;case"YZX":this._x=d*h*f+l*u*p,this._y=l*u*f+d*h*p,this._z=l*h*p-d*u*f,this._w=l*h*f-d*u*p;break;case"XZY":this._x=d*h*f-l*u*p,this._y=l*u*f-d*h*p,this._z=l*h*p+d*u*f,this._w=l*h*f+d*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(i>o&&i>f){let u=2*Math.sqrt(1+i-o-f);this._w=(h-c)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>f){let u=2*Math.sqrt(1+o-i-f);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+c*l+a*f-o*h,this.y=i+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return dl.copy(this).projectOnVector(t),this.sub(dl)}reflect(t){return this.sub(dl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dl=new k,mu=new ii,Kt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],y=s[1],v=s[4],b=s[7],M=s[2],w=s[5],I=s[8];return r[0]=a*x+o*y+c*M,r[3]=a*g+o*v+c*w,r[6]=a*m+o*b+c*I,r[1]=l*x+h*y+f*M,r[4]=l*g+h*v+f*w,r[7]=l*m+h*b+f*I,r[2]=d*x+u*y+p*M,r[5]=d*g+u*v+p*w,r[8]=d*m+u*b+p*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,d=o*c-h*r,u=l*r-a*c,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=f*x,t[1]=(s*l-h*i)*x,t[2]=(o*i-s*a)*x,t[3]=d*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*c-l*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pl.makeScale(t,e)),this}rotate(t){return this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new Kt;function dh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=fo("canvas");return n.style.display="block",n}var gu={};function gr(n){n in gu||(gu[n]=!0,console.warn(n))}function Of(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xu=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let n={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===de&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===de&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Oi?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[bs]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:de,toXYZ:xu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var se=Np();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function fr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Js,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Js===void 0&&(Js=fo("canvas")),Js.width=t.width,Js.height=t.height;let s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Js}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Pi(e[i]/255)*255):e[i]=Pi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,xr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ml(s[a].image)):r.push(ml(s[a]))}else r=ml(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ml(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Aa.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bp=0,gl=new k,$e=class n extends Li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ui,s=ui,r=dn,a=ss,o=Ln,c=Pn,l=n.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=fi(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=nh;$e.DEFAULT_ANISOTROPY=1;var Qt=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(u+1)/2,M=(m+1)/2,w=(h+d)/4,I=(f+x)/4,R=(p+g)/4;return v>b&&v>M?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=w/i,r=I/i):b>M?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=w/s,r=R/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=I/r,s=R/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-x)/y,this.z=(d-h)/y,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ca=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let s={width:t,height:e,depth:i.depth},r=new $e(s);this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},po=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var si=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Jo.copy(i.boundingBox)),Jo.applyMatrix4(t.matrixWorld),this.union(Jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Jr),$o.subVectors(this.max,Jr),$s.subVectors(t.a,Jr),js.subVectors(t.b,Jr),Ks.subVectors(t.c,Jr),Yi.subVectors(js,$s),Zi.subVectors(Ks,js),ps.subVectors($s,Ks);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-ps.z,ps.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,ps.z,0,-ps.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-ps.y,ps.x,0];return!xl(e,$s,js,Ks,$o)||(e=[1,0,0,0,1,0,0,0,1],!xl(e,$s,js,Ks,$o))?!1:(jo.crossVectors(Yi,Zi),e=[jo.x,jo.y,jo.z],xl(e,$s,js,Ks,$o))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new k,new k,new k,new k,new k,new k,new k,new k],Kn=new k,Jo=new si,$s=new k,js=new k,Ks=new k,Yi=new k,Zi=new k,ps=new k,Jr=new k,$o=new k,jo=new k,ms=new k;function xl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ms.fromArray(n,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),c=t.dot(ms),l=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Op=new si,$r=new k,_l=new k,ri=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Op.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$r.subVectors(t,this.center);let e=$r.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector($r,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($r.copy(t.center).add(_l)),this.expandByPoint($r.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ti=new k,vl=new k,Ko=new k,Ji=new k,yl=new k,Qo=new k,bl=new k,Ms=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){vl.copy(t).add(e).multiplyScalar(.5),Ko.copy(e).sub(t).normalize(),Ji.copy(this.origin).sub(vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ko),o=Ji.dot(this.direction),c=-Ji.dot(Ko),l=Ji.lengthSq(),h=Math.abs(1-a*a),f,d,u,p;if(h>0)if(f=a*c-o,d=a*o-c,p=r*h,f>=0)if(d>=-p)if(d<=p){let x=1/h;f*=x,d*=x,u=f*(f+a*d+2*o)+d*(a*f+d+2*c)+l}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;else d<=-p?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=p?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vl).addScaledVector(Ko,d),u}intersectSphere(t,e){Ti.subVectors(t.center,this.origin);let i=Ti.dot(this.direction),s=Ti.dot(Ti)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,i,s,r){yl.subVectors(e,t),Qo.subVectors(i,t),bl.crossVectors(yl,Qo);let a=this.direction.dot(bl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ji.subVectors(this.origin,t);let c=o*this.direction.dot(Qo.crossVectors(Ji,Qo));if(c<0)return null;let l=o*this.direction.dot(yl.cross(Ji));if(l<0||c+l>a)return null;let h=-o*Ji.dot(bl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class n{constructor(t,e,i,s,r,a,o,c,l,h,f,d,u,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,f,d,u,p,x,g)}set(t,e,i,s,r,a,o,c,l,h,f,d,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Qs.setFromMatrixColumn(t,0).length(),r=1/Qs.setFromMatrixColumn(t,1).length(),a=1/Qs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+p*l,e[5]=d-x*l,e[9]=-o*c,e[2]=x-d*l,e[6]=p+u*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d+x*o,e[4]=p*o-u,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-p,e[6]=x+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,u=c*f,p=l*h,x=l*f;e[0]=d-x*o,e[4]=-a*f,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,u=a*f,p=o*h,x=o*f;e[0]=c*h,e[4]=p*l-u,e[8]=d*l+x,e[1]=c*f,e[5]=x*l+d,e[9]=u*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,u=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=x-d*f,e[8]=p*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=u*f+p,e[10]=d-x*f}else if(t.order==="XZY"){let d=a*c,u=a*l,p=o*c,x=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+x,e[5]=a*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=o*h,e[10]=x*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kp,t,zp)}lookAt(t,e,i){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),$i.crossVectors(i,En),$i.lengthSq()===0&&(Math.abs(i.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),$i.crossVectors(i,En)),$i.normalize(),ta.crossVectors(En,$i),s[0]=$i.x,s[4]=ta.x,s[8]=En.x,s[1]=$i.y,s[5]=ta.y,s[9]=En.y,s[2]=$i.z,s[6]=ta.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],y=i[3],v=i[7],b=i[11],M=i[15],w=s[0],I=s[4],R=s[8],_=s[12],S=s[1],U=s[5],B=s[9],E=s[13],T=s[2],P=s[6],C=s[10],O=s[14],F=s[3],z=s[7],q=s[11],K=s[15];return r[0]=a*w+o*S+c*T+l*F,r[4]=a*I+o*U+c*P+l*z,r[8]=a*R+o*B+c*C+l*q,r[12]=a*_+o*E+c*O+l*K,r[1]=h*w+f*S+d*T+u*F,r[5]=h*I+f*U+d*P+u*z,r[9]=h*R+f*B+d*C+u*q,r[13]=h*_+f*E+d*O+u*K,r[2]=p*w+x*S+g*T+m*F,r[6]=p*I+x*U+g*P+m*z,r[10]=p*R+x*B+g*C+m*q,r[14]=p*_+x*E+g*O+m*K,r[3]=y*w+v*S+b*T+M*F,r[7]=y*I+v*U+b*P+M*z,r[11]=y*R+v*B+b*C+M*q,r[15]=y*_+v*E+b*O+M*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*c*f-s*l*f-r*o*d+i*l*d+s*o*u-i*c*u)+x*(+e*c*u-e*l*d+r*a*d-s*a*u+s*l*h-r*c*h)+g*(+e*l*f-e*o*u-r*a*f+i*a*u+r*o*h-i*l*h)+m*(-s*o*h-e*c*f+e*o*d+s*a*f-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],y=f*g*l-x*d*l+x*c*u-o*g*u-f*c*m+o*d*m,v=p*d*l-h*g*l-p*c*u+a*g*u+h*c*m-a*d*m,b=h*x*l-p*f*l+p*o*u-a*x*u-h*o*m+a*f*m,M=p*f*c-h*x*c-p*o*d+a*x*d+h*o*g-a*f*g,w=e*y+i*v+s*b+r*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/w;return t[0]=y*I,t[1]=(x*d*r-f*g*r-x*s*u+i*g*u+f*s*m-i*d*m)*I,t[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*m+i*c*m)*I,t[3]=(f*c*r-o*d*r-f*s*l+i*d*l+o*s*u-i*c*u)*I,t[4]=v*I,t[5]=(h*g*r-p*d*r+p*s*u-e*g*u-h*s*m+e*d*m)*I,t[6]=(p*c*r-a*g*r-p*s*l+e*g*l+a*s*m-e*c*m)*I,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*u+e*c*u)*I,t[8]=b*I,t[9]=(p*f*r-h*x*r-p*i*u+e*x*u+h*i*m-e*f*m)*I,t[10]=(a*x*r-p*o*r+p*i*l-e*x*l-a*i*m+e*o*m)*I,t[11]=(h*o*r-a*f*r-h*i*l+e*f*l+a*i*u-e*o*u)*I,t[12]=M*I,t[13]=(h*x*s-p*f*s+p*i*d-e*x*d-h*i*g+e*f*g)*I,t[14]=(p*o*s-a*x*s-p*i*c+e*x*c+a*i*g-e*o*g)*I,t[15]=(a*f*s-h*o*s+h*i*c-e*f*c-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,d=r*l,u=r*h,p=r*f,x=a*h,g=a*f,m=o*f,y=c*l,v=c*h,b=c*f,M=i.x,w=i.y,I=i.z;return s[0]=(1-(x+m))*M,s[1]=(u+b)*M,s[2]=(p-v)*M,s[3]=0,s[4]=(u-b)*w,s[5]=(1-(d+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(p+v)*I,s[9]=(g-y)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Qs.set(s[0],s[1],s[2]).length(),a=Qs.set(s[4],s[5],s[6]).length(),o=Qs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Qn.copy(this);let l=1/r,h=1/a,f=1/o;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=f,Qn.elements[9]*=f,Qn.elements[10]*=f,e.setFromRotationMatrix(Qn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ni,c=!1){let l=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===ni)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===uo)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ni,c=!1){let l=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===ni)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===uo)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qs=new k,Qn=new Jt,kp=new k(0,0,0),zp=new k(1,1,1),$i=new k,ta=new k,En=new k,vu=new Jt,yu=new ii,xn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yu.setFromEuler(this),this.setFromQuaternion(yu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,bu=new k,tr=new ii,Ei=new Jt,ea=new k,jr=new k,Gp=new k,Hp=new ii,Mu=new k(1,0,0),Su=new k(0,1,0),wu=new k(0,0,1),Tu={type:"added"},Wp={type:"removed"},er={type:"childadded",child:null},Ml={type:"childremoved",child:null},we=class n extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new xn,i=new ii,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Kt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.multiply(tr),this}rotateOnWorldAxis(t,e){return tr.setFromAxisAngle(t,e),this.quaternion.premultiply(tr),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return bu.copy(t).applyQuaternion(this.quaternion),this.position.add(bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ea.copy(t):ea.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(jr,ea,this.up):Ei.lookAt(ea,jr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),tr.setFromRotationMatrix(Ei),this.quaternion.premultiply(tr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),er.child=t,this.dispatchEvent(er),er.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),er.child=t,this.dispatchEvent(er),er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,Gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};we.DEFAULT_UP=new k(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new k,Ai=new k,Sl=new k,Ci=new k,nr=new k,ir=new k,Eu=new k,wl=new k,Tl=new k,El=new k,Al=new Qt,Cl=new Qt,Rl=new Qt,Ri=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ti.subVectors(s,e),Ai.subVectors(i,e),Sl.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Ai),c=ti.dot(Sl),l=Ai.dot(Ai),h=Ai.dot(Sl),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ci)===null?!1:Ci.x>=0&&Ci.y>=0&&Ci.x+Ci.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ci.x),c.addScaledVector(a,Ci.y),c.addScaledVector(o,Ci.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Al.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),Al.fromBufferAttribute(t,e),Cl.fromBufferAttribute(t,i),Rl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Al,r.x),a.addScaledVector(Cl,r.y),a.addScaledVector(Rl,r.z),a}static isFrontFacing(t,e,i,s){return ti.subVectors(i,e),Ai.subVectors(t,e),ti.cross(Ai).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),ti.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),ir.subVectors(r,i),wl.subVectors(t,i);let c=nr.dot(wl),l=ir.dot(wl);if(c<=0&&l<=0)return e.copy(i);Tl.subVectors(t,s);let h=nr.dot(Tl),f=ir.dot(Tl);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(nr,a);El.subVectors(t,r);let u=nr.dot(El),p=ir.dot(El);if(p>=0&&u<=p)return e.copy(r);let x=u*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(ir,o);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return Eu.subVectors(r,s),o=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Eu,o);let m=1/(g+x+d);return a=x*m,o=d*m,e.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},na={h:0,s:0,l:0};function Il(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=i,se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=se.workingColorSpace){if(t=fh(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return se.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=kf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return se.workingToColorSpace(rn.copy(this),t),Math.round(ee(rn.r*255,0,255))*65536+Math.round(ee(rn.g*255,0,255))*256+Math.round(ee(rn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.workingToColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=Je){se.workingToColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(na);let i=oo(ji.h,na.h,e),s=oo(ji.s,na.s,e),r=oo(ji.l,na.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Bt;Bt.NAMES=kf;var Xp=0,oi=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=vs,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==vs&&(i.blending=this.blending),this.side!==Cn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ma&&(i.blendSrc=this.blendSrc),this.blendDst!==Sa&&(i.blendDst=this.blendDst),this.blendEquation!==Qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ys&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ql&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Oe=class extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new k,ia=new Rt,qp=0,ye=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ea,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ea&&(t.usage=this.usage),t}};var Ss=class extends ye{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mo=class extends ye{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends ye{constructor(t,e,i){super(new Float32Array(t),e,i)}},Yp=0,On=new Jt,Pl=new we,sr=new k,An=new si,Kr=new si,qe=new k,pe=class n extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dh(t)?mo:Ss)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(An.min,Kr.min),An.expandByPoint(qe),qe.addVectors(An.max,Kr.max),An.expandByPoint(qe)):(An.expandByPoint(Kr.min),An.expandByPoint(Kr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qe.fromBufferAttribute(o,l),c&&(sr.fromBufferAttribute(t,l),qe.add(sr)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ye(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new k,c[R]=new k;let l=new k,h=new k,f=new k,d=new Rt,u=new Rt,p=new Rt,x=new k,g=new k;function m(R,_,S){l.fromBufferAttribute(i,R),h.fromBufferAttribute(i,_),f.fromBufferAttribute(i,S),d.fromBufferAttribute(r,R),u.fromBufferAttribute(r,_),p.fromBufferAttribute(r,S),h.sub(l),f.sub(l),u.sub(d),p.sub(d);let U=1/(u.x*p.y-p.x*u.y);isFinite(U)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(f,-u.y).multiplyScalar(U),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(U),o[R].add(x),o[_].add(x),o[S].add(x),c[R].add(g),c[_].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,_=y.length;R<_;++R){let S=y[R],U=S.start,B=S.count;for(let E=U,T=U+B;E<T;E+=3)m(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let v=new k,b=new k,M=new k,w=new k;function I(R){M.fromBufferAttribute(s,R),w.copy(M);let _=o[R];v.copy(_),v.sub(M.multiplyScalar(M.dot(_))).normalize(),b.crossVectors(w,_);let U=b.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,U)}for(let R=0,_=y.length;R<_;++R){let S=y[R],U=S.start,B=S.count;for(let E=U,T=U+B;E<T;E+=3)I(t.getX(E+0)),I(t.getX(E+1)),I(t.getX(E+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,l=new k,h=new k,f=new k;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),x=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,d=new l.constructor(c.length*h),u=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?u=c[x]*o.data.stride+o.offset:u=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[u++]}return new ye(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let d=l[h],u=t(d,i);c.push(u)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Au=new Jt,gs=new Ms,sa=new ri,Cu=new k,ra=new k,oa=new k,aa=new k,Ll=new k,ca=new k,Ru=new k,la=new k,Ie=class extends we{constructor(t=new pe,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(Ll.fromBufferAttribute(f,t),a?ca.addScaledVector(Ll,h):ca.addScaledVector(Ll.sub(e),h))}e.add(ca)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(sa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(sa,Cu)===null||gs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Au.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Au),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let b=y,M=v;b<M;b+=3){let w=o.getX(b),I=o.getX(b+1),R=o.getX(b+2);s=ha(this,m,t,i,l,h,f,w,I,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let y=o.getX(g),v=o.getX(g+1),b=o.getX(g+2);s=ha(this,a,t,i,l,h,f,y,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,u.start),v=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let b=y,M=v;b<M;b+=3){let w=b,I=b+1,R=b+2;s=ha(this,m,t,i,l,h,f,w,I,R),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(c.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let y=g,v=g+1,b=g+2;s=ha(this,a,t,i,l,h,f,y,v,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zp(n,t,e,i,s,r,a,o){let c;if(t.side===je?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Cn,o),c===null)return null;la.copy(o),la.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:n}}function ha(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,ra),n.getVertexPosition(c,oa),n.getVertexPosition(l,aa);let h=Zp(n,t,e,i,ra,oa,aa,Ru);if(h){let f=new k;Ri.getBarycoord(Ru,ra,oa,aa,f),s&&(h.uv=Ri.getInterpolatedAttribute(s,o,c,l,f,new Rt)),r&&(h.uv1=Ri.getInterpolatedAttribute(r,o,c,l,f,new Rt)),a&&(h.normal=Ri.getInterpolatedAttribute(a,o,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new k,materialIndex:0};Ri.getNormal(ra,oa,aa,d.normal),h.face=d,h.barycoord=f}return h}var le=class n extends pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(f,2));function p(x,g,m,y,v,b,M,w,I,R,_){let S=b/I,U=M/R,B=b/2,E=M/2,T=w/2,P=I+1,C=R+1,O=0,F=0,z=new k;for(let q=0;q<C;q++){let K=q*U-E;for(let et=0;et<P;et++){let dt=et*S-B;z[x]=dt*y,z[g]=K*v,z[m]=T,l.push(z.x,z.y,z.z),z[x]=0,z[g]=0,z[m]=w>0?1:-1,h.push(z.x,z.y,z.z),f.push(et/I),f.push(1-q/R),O+=1}}for(let q=0;q<R;q++)for(let K=0;K<I;K++){let et=d+K+P*q,dt=d+K+P*(q+1),Dt=d+(K+1)+P*(q+1),Tt=d+(K+1)+P*q;c.push(et,dt,Tt),c.push(dt,Dt,Tt),F+=6}o.addGroup(u,F,_),u+=F,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function ln(n){let t={};for(let e=0;e<n.length;e++){let i=Ns(n[e]);for(let s in i)t[s]=i[s]}return t}function Jp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ph(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}var qc={clone:Ns,merge:ln},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},go=class extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ki=new k,Iu=new Rt,Pu=new Rt,Ve=class extends go{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mr*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ro*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},rr=-90,or=1,Ia=class extends we{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ve(rr,or,t,e);s.layers=this.layers,this.add(s);let r=new Ve(rr,or,t,e);r.layers=this.layers,this.add(r);let a=new Ve(rr,or,t,e);a.layers=this.layers,this.add(a);let o=new Ve(rr,or,t,e);o.layers=this.layers,this.add(o);let c=new Ve(rr,or,t,e);c.layers=this.layers,this.add(c);let l=new Ve(rr,or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xo=class extends $e{constructor(t=[],e=Ds,i,s,r,a,o,c,l,h){super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Pa=class extends gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new le(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:Ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:je,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===ss&&(e.minFilter=dn),new Ia(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ii=class extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;l.inputState.pinching&&d>u+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ii;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}};var ws=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ts=class extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},_o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ea,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},fn=new k,yr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ei(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=fe(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=fe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=fe(e,this.array),i=fe(i,this.array),s=fe(s,this.array),r=fe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ts=class extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ar,Qr=new k,cr=new k,lr=new k,hr=new Rt,to=new Rt,zf=new Jt,ua=new k,eo=new k,fa=new k,Lu=new Rt,Dl=new Rt,Du=new Rt,Es=class extends we{constructor(t=new ts){if(super(),this.isSprite=!0,this.type="Sprite",ar===void 0){ar=new pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _o(e,5);ar.setIndex([0,1,2,0,2,3]),ar.setAttribute("position",new yr(i,3,0,!1)),ar.setAttribute("uv",new yr(i,2,3,!1))}this.geometry=ar,this.material=t,this.center=new Rt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cr.setFromMatrixScale(this.matrixWorld),zf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),lr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cr.multiplyScalar(-lr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;da(ua.set(-.5,-.5,0),lr,a,cr,s,r),da(eo.set(.5,-.5,0),lr,a,cr,s,r),da(fa.set(.5,.5,0),lr,a,cr,s,r),Lu.set(0,0),Dl.set(1,0),Du.set(1,1);let o=t.ray.intersectTriangle(ua,eo,fa,!1,Qr);if(o===null&&(da(eo.set(-.5,.5,0),lr,a,cr,s,r),Dl.set(0,1),o=t.ray.intersectTriangle(ua,fa,eo,!1,Qr),o===null))return;let c=t.ray.origin.distanceTo(Qr);c<t.near||c>t.far||e.push({distance:c,point:Qr.clone(),uv:Ri.getInterpolation(Qr,ua,eo,fa,Lu,Dl,Du,new Rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function da(n,t,e,i,s,r){hr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(to.x=r*hr.x-s*hr.y,to.y=s*hr.x+r*hr.y):to.copy(hr),n.copy(t),n.x+=to.x,n.y+=to.y,n.applyMatrix4(zf)}var Uu=new k,Nu=new Qt,Fu=new Qt,Qp=new k,Bu=new Jt,pa=new k,Ul=new ri,Ou=new Jt,Nl=new Ms,di=class extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gl,this.bindMatrix=new Jt,this.bindMatrixInverse=new Jt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new si),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,pa),this.boundingBox.expandByPoint(pa)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ri),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,pa),this.boundingSphere.expandByPoint(pa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ul.copy(this.boundingSphere),Ul.applyMatrix4(s),t.ray.intersectsSphere(Ul)!==!1&&(Ou.copy(s).invert(),Nl.copy(t.ray).applyMatrix4(Ou),!(this.boundingBox!==null&&Nl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Nl)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Qt,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ef?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;Nu.fromBufferAttribute(s.attributes.skinIndex,t),Fu.fromBufferAttribute(s.attributes.skinWeight,t),Uu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Fu.getComponent(r);if(a!==0){let o=Nu.getComponent(r);Bu.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Qp.copy(Uu).applyMatrix4(Bu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},an=class extends we{constructor(){super(),this.isBone=!0,this.type="Bone"}},As=class extends $e{constructor(t=null,e=1,i=1,s,r,a,o,c,l=on,h=on,f,d){super(null,a,o,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ku=new Jt,tm=new Jt,Di=class n{constructor(t=[],e=[]){this.uuid=fi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Jt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Jt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:tm;ku.multiplyMatrices(o,e[r]),ku.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new As(e,t,t,Ln,Hn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new an),this.bones.push(a),this.boneInverses.push(new Jt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},br=class extends ye{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new Jt,zu=new Jt,ma=[],Vu=new si,em=new Jt,no=new Ie,io=new ri,Ui=class extends Ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,em)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),Vu.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(Vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),io.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(io)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(no.geometry=this.geometry,no.material=this.material,no.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),io.copy(this.boundingSphere),io.applyMatrix4(i),t.ray.intersectsSphere(io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ur),zu.multiplyMatrices(i,ur),no.matrixWorld=zu,no.raycast(t,ma);for(let a=0,o=ma.length;a<o;a++){let c=ma[a];c.instanceId=r,c.object=this,e.push(c)}ma.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new As(new Float32Array(s*this.count),s,this.count,fc,Hn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fl=new k,nm=new k,im=new Kt,kn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Fl.subVectors(i,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Fl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||im.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new ri,sm=new Rt(.5,.5),ga=new k,Mr=class{constructor(t=new kn,e=new kn,i=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],y=r[12],v=r[13],b=r[14],M=r[15];if(s[0].setComponents(l-a,u-h,m-p,M-y).normalize(),s[1].setComponents(l+a,u+h,m+p,M+y).normalize(),s[2].setComponents(l+o,u+f,m+x,M+v).normalize(),s[3].setComponents(l-o,u-f,m-x,M-v).normalize(),i)s[4].setComponents(c,d,g,b).normalize(),s[5].setComponents(l-c,u-d,m-g,M-b).normalize();else if(s[4].setComponents(l-c,u-d,m-g,M-b).normalize(),e===ni)s[5].setComponents(l+c,u+d,m+g,M+b).normalize();else if(e===uo)s[5].setComponents(c,d,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=sm.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ga.x=s.normal.x>0?t.max.x:t.min.x,ga.y=s.normal.y>0?t.max.y:t.min.y,ga.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var es=class extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gu=new Jt,Yl=new Ms,xa=new ri,_a=new k,Cs=class extends we{constructor(t=new pe,e=new es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),xa.copy(i.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,t.ray.intersectsSphere(xa)===!1)return;Gu.copy(s).invert(),Yl.copy(t.ray).applyMatrix4(Gu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,f=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let p=d,x=u;p<x;p++){let g=l.getX(p);_a.fromBufferAttribute(f,g),Hu(_a,g,c,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let p=d,x=u;p<x;p++)_a.fromBufferAttribute(f,p),Hu(_a,p,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hu(n,t,e,i,s,r,a){let o=Yl.distanceSqToPoint(n);if(o<e){let c=new k;Yl.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var vo=class extends $e{constructor(t,e,i,s,r,a,o,c,l){super(t,e,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rs=class extends $e{constructor(t,e,i=rs,s,r,a,o=on,c=on,l,h=pr,f=1){if(h!==pr&&h!==Ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yo=class extends $e{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var _n=class n extends pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new k,h=new Rt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;l.x=t*Math.cos(u),l.y=t*Math.sin(u),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rn=class n extends pe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,x=[],g=i/2,m=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function y(){let b=new k,M=new k,w=0,I=(e-t)/i;for(let R=0;R<=r;R++){let _=[],S=R/r,U=S*(e-t)+t;for(let B=0;B<=s;B++){let E=B/s,T=E*c+o,P=Math.sin(T),C=Math.cos(T);M.x=U*P,M.y=-S*i+g,M.z=U*C,f.push(M.x,M.y,M.z),b.set(P,I,C).normalize(),d.push(b.x,b.y,b.z),u.push(E,1-S),_.push(p++)}x.push(_)}for(let R=0;R<s;R++)for(let _=0;_<r;_++){let S=x[_][R],U=x[_+1][R],B=x[_+1][R+1],E=x[_][R+1];(t>0||_!==0)&&(h.push(S,U,E),w+=3),(e>0||_!==r-1)&&(h.push(U,B,E),w+=3)}l.addGroup(m,w,0),m+=w}function v(b){let M=p,w=new Rt,I=new k,R=0,_=b===!0?t:e,S=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,g*S,0),d.push(0,S,0),u.push(.5,.5),p++;let U=p;for(let B=0;B<=s;B++){let T=B/s*c+o,P=Math.cos(T),C=Math.sin(T);I.x=_*C,I.y=g*S,I.z=_*P,f.push(I.x,I.y,I.z),d.push(0,S,0),w.x=P*.5+.5,w.y=C*.5*S+.5,u.push(w.x,w.y),p++}for(let B=0;B<s;B++){let E=M+B,T=U+B;b===!0?h.push(T,T+1,E):h.push(T+1,T,E),R+=3}l.addGroup(m,R,b===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var La=class n extends pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new k,b=new k,M=new k;for(let w=0;w<e.length;w+=3)u(e[w+0],v),u(e[w+1],b),u(e[w+2],M),c(v,b,M,y)}function c(y,v,b,M){let w=M+1,I=[];for(let R=0;R<=w;R++){I[R]=[];let _=y.clone().lerp(b,R/w),S=v.clone().lerp(b,R/w),U=w-R;for(let B=0;B<=U;B++)B===0&&R===w?I[R][B]=_:I[R][B]=_.clone().lerp(S,B/U)}for(let R=0;R<w;R++)for(let _=0;_<2*(w-R)-1;_++){let S=Math.floor(_/2);_%2===0?(d(I[R][S+1]),d(I[R+1][S]),d(I[R][S])):(d(I[R][S+1]),d(I[R+1][S+1]),d(I[R+1][S]))}}function l(y){let v=new k;for(let b=0;b<r.length;b+=3)v.x=r[b+0],v.y=r[b+1],v.z=r[b+2],v.normalize().multiplyScalar(y),r[b+0]=v.x,r[b+1]=v.y,r[b+2]=v.z}function h(){let y=new k;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let b=g(y)/2/Math.PI+.5,M=m(y)/Math.PI+.5;a.push(b,1-M)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let v=a[y+0],b=a[y+2],M=a[y+4],w=Math.max(v,b,M),I=Math.min(v,b,M);w>.9&&I<.1&&(v<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),M<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function u(y,v){let b=y*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function p(){let y=new k,v=new k,b=new k,M=new k,w=new Rt,I=new Rt,R=new Rt;for(let _=0,S=0;_<r.length;_+=9,S+=6){y.set(r[_+0],r[_+1],r[_+2]),v.set(r[_+3],r[_+4],r[_+5]),b.set(r[_+6],r[_+7],r[_+8]),w.set(a[S+0],a[S+1]),I.set(a[S+2],a[S+3]),R.set(a[S+4],a[S+5]),M.copy(y).add(v).add(b).divideScalar(3);let U=g(M);x(w,S+0,y,U),x(I,S+2,v,U),x(R,S+4,b,U)}}function x(y,v,b,M){M<0&&y.x===1&&(a[v]=y.x-1),b.x===0&&b.z===0&&(a[v]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Rt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,s=[],r=[],a=[],o=new k,c=new Jt;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},bo=class extends zn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Rt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Da=class extends bo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function mh(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,u=(o-a)/h-(c-a)/(h+f)+(c-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var va=new k,Bl=new mh,Ol=new mh,kl=new mh,Ua=class extends zn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new k){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(va.subVectors(s[0],s[1]).add(s[0]),l=va);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(va.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=va),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Bl.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,p,x,g),Ol.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,p,x,g),kl.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(Bl.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ol.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),kl.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return i.set(Bl.calc(c),Ol.calc(c),kl.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Wu(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function rm(n,t){let e=1-n;return e*e*t}function om(n,t){return 2*(1-n)*n*t}function am(n,t){return n*n*t}function ao(n,t,e,i){return rm(n,t)+om(n,e)+am(n,i)}function cm(n,t){let e=1-n;return e*e*e*t}function lm(n,t){let e=1-n;return 3*e*e*n*t}function hm(n,t){return 3*(1-n)*n*n*t}function um(n,t){return n*n*n*t}function co(n,t,e,i,s){return cm(n,t)+lm(n,e)+hm(n,i)+um(n,s)}var Na=class extends zn{constructor(t=new Rt,e=new Rt,i=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(co(t,s.x,r.x,a.x,o.x),co(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends zn{constructor(t=new k,e=new k,i=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(co(t,s.x,r.x,a.x,o.x),co(t,s.y,r.y,a.y,o.y),co(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ba=class extends zn{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends zn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends zn{constructor(t=new Rt,e=new Rt,i=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Rt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ao(t,s.x,r.x,a.x),ao(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ni=class extends zn{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ao(t,s.x,r.x,a.x),ao(t,s.y,r.y,a.y),ao(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Wu(o,c.x,l.x,h.x,f.x),Wu(o,c.y,l.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},fm=Object.freeze({__proto__:null,ArcCurve:Da,CatmullRomCurve3:Ua,CubicBezierCurve:Na,CubicBezierCurve3:Fa,EllipseCurve:bo,LineCurve:Ba,LineCurve3:Oa,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Ni,SplineCurve:za});var Vn=class n extends La{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},vn=class n extends pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,f=t/o,d=e/c,u=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let v=0;v<l;v++){let b=v*f-r;p.push(b,-y,0),x.push(0,0,1),g.push(v/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let v=y+l*m,b=y+l*(m+1),M=y+1+l*(m+1),w=y+1+l*m;u.push(v,b,w),u.push(b,M,w)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Sr=class n extends pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new k,d=new k,u=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let y=[],v=m/i,b=0;m===0&&a===0?b=.5/e:m===i&&c===Math.PI&&(b=-.5/e);for(let M=0;M<=e;M++){let w=M/e;f.x=-t*Math.cos(s+w*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+w*r)*Math.sin(a+v*o),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(w+b,1-v),y.push(l++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let v=h[m][y+1],b=h[m][y],M=h[m+1][y],w=h[m+1][y+1];(m!==0||a>0)&&u.push(v,b,w),(m!==i-1||c<Math.PI)&&u.push(b,M,w)}this.setIndex(u),this.setAttribute("position",new ne(p,3)),this.setAttribute("normal",new ne(x,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ai=class n extends pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new k,f=new k,d=new k;for(let u=0;u<=i;u++)for(let p=0;p<=s;p++){let x=p/s*r,g=u/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(p/s),l.push(u/i)}for(let u=1;u<=i;u++)for(let p=1;p<=s;p++){let x=(s+1)*u+p-1,g=(s+1)*(u-1)+p-1,m=(s+1)*(u-1)+p,y=(s+1)*u+p;a.push(x,g,y),a.push(g,m,y)}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Is=class n extends pe{constructor(t=new Ni(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,c=new k,l=new Rt,h=new k,f=[],d=[],u=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new ne(f,3)),this.setAttribute("normal",new ne(d,3)),this.setAttribute("uv",new ne(u,2));function x(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),y(),m()}function g(v){h=t.getPointAt(v/e,h);let b=a.normals[v],M=a.binormals[v];for(let w=0;w<=s;w++){let I=w/s*Math.PI*2,R=Math.sin(I),_=-Math.cos(I);c.x=_*b.x+R*M.x,c.y=_*b.y+R*M.y,c.z=_*b.z+R*M.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let b=1;b<=s;b++){let M=(s+1)*(v-1)+(b-1),w=(s+1)*v+(b-1),I=(s+1)*v+b,R=(s+1)*(v-1)+b;p.push(M,w,R),p.push(w,I,R)}}function y(){for(let v=0;v<=e;v++)for(let b=0;b<=s;b++)l.x=v/e,l.y=b/s,u.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new fm[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Fe=class extends oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Bt(16777215),this.specular=new Bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var cn=class extends oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Eo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},wr=class extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Va=class extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ya(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Ps{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,o=2*e-i;break;case Xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Wl:a=t,c=2*i-e;break;case Xl:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,y=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-u)*g+(1.5+u)*x+.5*p,b=u*g-u*x;for(let M=0;M!==o;++M)r[M]=m*a[h+M]+y*a[l+M]+v*a[c+M]+b*a[f+M];return r}},Ha=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*f+a[c+d]*h;return r}},Wa=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},In=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ya(e,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ya(t.times,Array),values:ya(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ba:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ba}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&dm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ba,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let x=e[f+p];if(x!==e[d+p]||x!==e[u+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Ta;var ns=class extends In{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=lo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ps{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ii.slerpFlat(r,0,a,l-o,a,l,c);return r}},Mo=class extends In{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends In{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=lo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends In{constructor(t,e,i,s){super(t,e,i,s)}};Za.prototype.ValueTypeName="vector";var Ja=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let u=l[f],p=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Vf=new Ja,$a=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},So=class extends Tr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},zl=new Jt,Xu=new k,qu=new k,ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),zl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(zl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yu=new Jt,so=new k,Vl=new k,Zl=class extends ja{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Rt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),so.setFromMatrixPosition(t.matrixWorld),i.position.copy(so),Vl.copy(i.position),Vl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Vl),i.updateMatrixWorld(),s.makeTranslation(-so.x,-so.y,-so.z),Yu.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,i.coordinateSystem,i.reversedDepth)}},wo=class extends Tr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ls=class extends go{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jl=class extends ja{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Tr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ka=class extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var gh="\\[\\]\\.:\\/",pm=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",mm="[^"+gh.replace("\\.","")+"]",gm=/((?:WC+[\/:])*)/.source.replace("WC",xh),xm=/(WCOD+)?/.source.replace("WCOD",mm),_m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),ym=new RegExp("^"+gm+xm+_m+vm+"$"),bm=["material","materials","bones","map"],$l=class{constructor(t,e,i){let s=i||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Se=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pm,"")}static parseTrackName(t){let e=ym.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);bm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=$l;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var Zu=new Jt,To=class{constructor(t,e,i=0,s=1/0){this.ray=new Ms(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new _r,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,i=[]){return jl(t,this,i,e),i.sort(Ju),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)jl(t[s],this,i,e);return i.sort(Ju),i}};function Ju(n,t){return n.distance-t.distance}function jl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)jl(r[a],t,e,!0)}}function _h(n,t,e,i){let s=Mm(i);switch(e){case ah:return n*t;case fc:return n*t/s.components*s.byteLength;case dc:return n*t/s.components*s.byteLength;case lh:return n*t*2/s.components*s.byteLength;case pc:return n*t*2/s.components*s.byteLength;case ch:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case mc:return n*t*4/s.components*s.byteLength;case Ro:case Io:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Po:case Lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xc:case vc:return Math.max(n,16)*Math.max(t,8)/4;case gc:case _c:return Math.max(n,8)*Math.max(t,8)/2;case yc:case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bc:case Oc:case kc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zc:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(n){switch(n){case Pn:case ih:return{byteLength:1,components:1};case Cr:case sh:case mi:return{byteLength:2,components:1};case hc:case uc:return{byteLength:2,components:4};case rs:case lc:case Hn:return{byteLength:4,components:1};case rh:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ud(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Am(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,o),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,p)=>u.start-p.start);let d=0;for(let u=1;u<f.length;u++){let p=f[d],x=f[u];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,p=f.length;u<p;u++){let x=f[u];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Um=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vm=`#ifdef USE_IRIDESCENCE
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
#endif`,Gm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jm=`#define PI 3.141592653589793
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
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,u0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,f0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,d0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,p0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,m0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,v0=`uniform bool receiveShadow;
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
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,T0=`PhysicalMaterial material;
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
#endif`,E0=`struct PhysicalMaterial {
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
}`,A0=`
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
#endif`,C0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,O0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,X0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,j0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,t1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,n1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,i1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,o1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,c1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,u1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f1=`float getShadowMask() {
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
}`,d1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,p1=`#ifdef USE_SKINNING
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
#endif`,m1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,g1=`#ifdef USE_SKINNING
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
#endif`,x1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,v1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,y1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,b1=`#ifdef USE_TRANSMISSION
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
#endif`,M1=`#ifdef USE_TRANSMISSION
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
#endif`,S1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,A1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C1=`uniform sampler2D t2D;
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,I1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`#include <common>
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
}`,U1=`#if DEPTH_PACKING == 3200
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
}`,N1=`#define DISTANCE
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
}`,F1=`#define DISTANCE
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
}`,B1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,O1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`uniform float scale;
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
}`,z1=`uniform vec3 diffuse;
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
}`,V1=`#include <common>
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
}`,G1=`uniform vec3 diffuse;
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
}`,H1=`#define LAMBERT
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
}`,W1=`#define LAMBERT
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
}`,X1=`#define MATCAP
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
}`,q1=`#define MATCAP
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
}`,Y1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,J1=`#define PHONG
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
}`,$1=`#define PHONG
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
}`,j1=`#define STANDARD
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
}`,K1=`#define STANDARD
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
}`,Q1=`#define TOON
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
}`,tg=`#define TOON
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
}`,eg=`uniform float size;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 color;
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
}`,rg=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Cm,alphahash_pars_fragment:Rm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Dm,aomap_fragment:Um,aomap_pars_fragment:Nm,batching_pars_vertex:Fm,batching_vertex:Bm,begin_vertex:Om,beginnormal_vertex:km,bsdfs:zm,iridescence_fragment:Vm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:Xm,clipping_planes_vertex:qm,color_fragment:Ym,color_pars_fragment:Zm,color_pars_vertex:Jm,color_vertex:$m,common:jm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Qm,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:c0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:y0,envmap_vertex:h0,fog_vertex:u0,fog_pars_vertex:f0,fog_fragment:d0,fog_pars_fragment:p0,gradientmap_pars_fragment:m0,lightmap_pars_fragment:g0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:_0,lights_pars_begin:v0,lights_toon_fragment:b0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:w0,lights_physical_fragment:T0,lights_physical_pars_fragment:E0,lights_fragment_begin:A0,lights_fragment_maps:C0,lights_fragment_end:R0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:D0,map_fragment:U0,map_pars_fragment:N0,map_particle_fragment:F0,map_particle_pars_fragment:B0,metalnessmap_fragment:O0,metalnessmap_pars_fragment:k0,morphinstance_vertex:z0,morphcolor_vertex:V0,morphnormal_vertex:G0,morphtarget_pars_vertex:H0,morphtarget_vertex:W0,normal_fragment_begin:X0,normal_fragment_maps:q0,normal_pars_fragment:Y0,normal_pars_vertex:Z0,normal_vertex:J0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:j0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:t1,opaque_fragment:e1,packing:n1,premultiplied_alpha_fragment:i1,project_vertex:s1,dithering_fragment:r1,dithering_pars_fragment:o1,roughnessmap_fragment:a1,roughnessmap_pars_fragment:c1,shadowmap_pars_fragment:l1,shadowmap_pars_vertex:h1,shadowmap_vertex:u1,shadowmask_pars_fragment:f1,skinbase_vertex:d1,skinning_pars_vertex:p1,skinning_vertex:m1,skinnormal_vertex:g1,specularmap_fragment:x1,specularmap_pars_fragment:_1,tonemapping_fragment:v1,tonemapping_pars_fragment:y1,transmission_fragment:b1,transmission_pars_fragment:M1,uv_pars_fragment:S1,uv_pars_vertex:w1,uv_vertex:T1,worldpos_vertex:E1,background_vert:A1,background_frag:C1,backgroundCube_vert:R1,backgroundCube_frag:I1,cube_vert:P1,cube_frag:L1,depth_vert:D1,depth_frag:U1,distanceRGBA_vert:N1,distanceRGBA_frag:F1,equirect_vert:B1,equirect_frag:O1,linedashed_vert:k1,linedashed_frag:z1,meshbasic_vert:V1,meshbasic_frag:G1,meshlambert_vert:H1,meshlambert_frag:W1,meshmatcap_vert:X1,meshmatcap_frag:q1,meshnormal_vert:Y1,meshnormal_frag:Z1,meshphong_vert:J1,meshphong_frag:$1,meshphysical_vert:j1,meshphysical_frag:K1,meshtoon_vert:Q1,meshtoon_frag:tg,points_vert:eg,points_frag:ng,shadow_vert:ig,shadow_frag:sg,sprite_vert:rg,sprite_frag:og},Ct={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},gi={basic:{uniforms:ln([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:ln([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:ln([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:ln([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:ln([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:ln([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:ln([Ct.points,Ct.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:ln([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:ln([Ct.common,Ct.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:ln([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:ln([Ct.sprite,Ct.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:ln([Ct.common,Ct.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:ln([Ct.lights,Ct.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};gi.physical={uniforms:ln([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Yc={r:0,b:0,g:0},Fs=new xn,ag=new Jt;function cg(n,t,e,i,s,r,a){let o=new Bt(0),c=r===!0?0:1,l,h,f=null,d=0,u=null;function p(v){let b=v.isScene===!0?v.background:null;return b&&b.isTexture&&(b=(v.backgroundBlurriness>0?e:t).get(b)),b}function x(v){let b=!1,M=p(v);M===null?m(o,c):M&&M.isColor&&(m(M,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(v,b){let M=p(b);M&&(M.isCubeTexture||M.mapping===Ao)?(h===void 0&&(h=new Ie(new le(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:Ns(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fs.copy(b.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Fs)),h.material.toneMapped=se.getTransfer(M.colorSpace)!==de,(f!==M||d!==M.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ie(new vn(2,2),new Ge({name:"BackgroundMaterial",uniforms:Ns(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=se.getTransfer(M.colorSpace)!==de,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Yc,ph(n)),i.buffers.color.setClear(Yc.r,Yc.g,Yc.b,b,a)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,b=1){o.set(v),c=b,m(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(o,c)},render:x,addToRenderList:g,dispose:y}}function lg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(S,U,B,E,T){let P=!1,C=f(E,B,U);r!==C&&(r=C,l(r.object)),P=u(S,E,B,T),P&&p(S,E,B,T),T!==null&&t.update(T,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,b(S,U,B,E),T!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(T).buffer))}function c(){return n.createVertexArray()}function l(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function f(S,U,B){let E=B.wireframe===!0,T=i[S.id];T===void 0&&(T={},i[S.id]=T);let P=T[U.id];P===void 0&&(P={},T[U.id]=P);let C=P[E];return C===void 0&&(C=d(c()),P[E]=C),C}function d(S){let U=[],B=[],E=[];for(let T=0;T<e;T++)U[T]=0,B[T]=0,E[T]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:E,object:S,attributes:{},index:null}}function u(S,U,B,E){let T=r.attributes,P=U.attributes,C=0,O=B.getAttributes();for(let F in O)if(O[F].location>=0){let q=T[F],K=P[F];if(K===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),q===void 0||q.attribute!==K||K&&q.data!==K.data)return!0;C++}return r.attributesNum!==C||r.index!==E}function p(S,U,B,E){let T={},P=U.attributes,C=0,O=B.getAttributes();for(let F in O)if(O[F].location>=0){let q=P[F];q===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(q=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(q=S.instanceColor));let K={};K.attribute=q,q&&q.data&&(K.data=q.data),T[F]=K,C++}r.attributes=T,r.attributesNum=C,r.index=E}function x(){let S=r.newAttributes;for(let U=0,B=S.length;U<B;U++)S[U]=0}function g(S){m(S,0)}function m(S,U){let B=r.newAttributes,E=r.enabledAttributes,T=r.attributeDivisors;B[S]=1,E[S]===0&&(n.enableVertexAttribArray(S),E[S]=1),T[S]!==U&&(n.vertexAttribDivisor(S,U),T[S]=U)}function y(){let S=r.newAttributes,U=r.enabledAttributes;for(let B=0,E=U.length;B<E;B++)U[B]!==S[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function v(S,U,B,E,T,P,C){C===!0?n.vertexAttribIPointer(S,U,B,T,P):n.vertexAttribPointer(S,U,B,E,T,P)}function b(S,U,B,E){x();let T=E.attributes,P=B.getAttributes(),C=U.defaultAttributeValues;for(let O in P){let F=P[O];if(F.location>=0){let z=T[O];if(z===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(z=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(z=S.instanceColor)),z!==void 0){let q=z.normalized,K=z.itemSize,et=t.get(z);if(et===void 0)continue;let dt=et.buffer,Dt=et.type,Tt=et.bytesPerElement,tt=Dt===n.INT||Dt===n.UNSIGNED_INT||z.gpuType===lc;if(z.isInterleavedBufferAttribute){let rt=z.data,H=rt.stride,Y=z.offset;if(rt.isInstancedInterleavedBuffer){for(let Z=0;Z<F.locationSize;Z++)m(F.location+Z,rt.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Z=0;Z<F.locationSize;Z++)g(F.location+Z);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let Z=0;Z<F.locationSize;Z++)v(F.location+Z,K/F.locationSize,Dt,q,H*Tt,(Y+K/F.locationSize*Z)*Tt,tt)}else{if(z.isInstancedBufferAttribute){for(let rt=0;rt<F.locationSize;rt++)m(F.location+rt,z.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let rt=0;rt<F.locationSize;rt++)g(F.location+rt);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let rt=0;rt<F.locationSize;rt++)v(F.location+rt,K/F.locationSize,Dt,q,K*Tt,K/F.locationSize*rt*Tt,tt)}}else if(C!==void 0){let q=C[O];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv(F.location,q);break;case 3:n.vertexAttrib3fv(F.location,q);break;case 4:n.vertexAttrib4fv(F.location,q);break;default:n.vertexAttrib1fv(F.location,q)}}}}y()}function M(){R();for(let S in i){let U=i[S];for(let B in U){let E=U[B];for(let T in E)h(E[T].object),delete E[T];delete U[B]}delete i[S]}}function w(S){if(i[S.id]===void 0)return;let U=i[S.id];for(let B in U){let E=U[B];for(let T in E)h(E[T].object),delete E[T];delete U[B]}delete i[S.id]}function I(S){for(let U in i){let B=i[U];if(B[S.id]===void 0)continue;let E=B[S.id];for(let T in E)h(E[T].object),delete E[T];delete B[S.id]}}function R(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:_,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:g,disableUnusedAttributes:y}}function hg(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let p=0;p<f;p++)u+=h[p];e.update(u,i,1)}function c(l,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let p=0;p<l.length;p++)a(l[p],h[p],d[p]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x]*d[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function ug(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==Ln&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let R=I===mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Pn&&i.convert(I)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==Hn&&!R)}function c(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:M,maxSamples:w}}function fg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new kn,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let y=r?0:i,v=y*4,b=m.clippingState||null;c.value=b,b=h(p,d,v,u);for(let M=0;M!==v;++M)b[M]=e[M];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=u+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,b=u;v!==x;++v,b+=4)a.copy(f[v]).applyMatrix4(y,o),a.normal.toArray(g,b),g[b+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function dg(n){let t=new WeakMap;function e(a,o){return o===oc?a.mapping=Ds:o===ac&&(a.mapping=Us),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===oc||o===ac)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Pa(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Lr=4,Gf=[.125,.215,.35,.446,.526,.582],ks=20,vh=new Ls,Hf=new Bt,yh=null,bh=0,Mh=0,Sh=!1,Os=(1+Math.sqrt(5))/2,Pr=1/Os,Wf=[new k(-Os,Pr,0),new k(Os,Pr,0),new k(-Pr,0,Os),new k(Pr,0,Os),new k(0,Os,-Pr),new k(0,Os,Pr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],pg=new k,$c=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=pg}=r;yh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yh,bh,Mh),this._renderer.xr.enabled=Sh,t.scissorTest=!1,Zc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Us?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yh=this._renderer.getRenderTarget(),bh=this._renderer.getActiveCubeFace(),Mh=this._renderer.getActiveMipmapLevel(),Sh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:mi,format:Ln,colorSpace:bs,depthBuffer:!1},s=Xf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xf(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,vh)}_sceneToCubeUV(t,e,i,s,r){let c=new Ve(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Hf),f.toneMapping=Bi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let x=new Oe({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Ie(new le,x),m=!1,y=t.background;y?y.isColor&&(x.color.copy(y),t.background=null,m=!0):(x.color.copy(Hf),m=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[v],r.y,r.z)):b===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[v]));let M=this._cubeSize;Zc(s,b*M,v>2?M:0,M,M),f.setRenderTarget(s),m&&f.render(g,c),f.render(t,c)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=y}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Ds||t.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Zc(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,vh)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Wf[(s-r-1)%Wf.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ie(this._lodPlanes[s],l),d=l.uniforms,u=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ks-1),x=r/p,g=isFinite(r)?1+Math.floor(h*x):ks;g>ks&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ks}`);let m=[],y=0;for(let I=0;I<ks;++I){let R=I/x,_=Math.exp(-R*R/2);m.push(_),I===0?y+=_:I<g&&(y+=2*_)}for(let I=0;I<m.length;I++)m[I]=m[I]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=p,d.mipInt.value=v-i;let b=this._sizeLods[s],M=3*b*(s>v-Lr?s-v+Lr:0),w=4*(this._cubeSize-b);Zc(e,M,w,3*b,2*b),c.setRenderTarget(e),c.render(f,vh)}};function mg(n){let t=[],e=[],i=[],s=n,r=n-Lr+1+Gf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Lr?c=Gf[a-n+Lr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,p=6,x=3,g=2,m=1,y=new Float32Array(x*p*u),v=new Float32Array(g*p*u),b=new Float32Array(m*p*u);for(let w=0;w<u;w++){let I=w%3*2/3-1,R=w>2?0:-1,_=[I,R,0,I+2/3,R,0,I+2/3,R+1,0,I,R,0,I+2/3,R+1,0,I,R+1,0];y.set(_,x*p*w),v.set(d,g*p*w);let S=[w,w,w,w,w,w];b.set(S,m*p*w)}let M=new pe;M.setAttribute("position",new ye(y,x)),M.setAttribute("uv",new ye(v,g)),M.setAttribute("faceIndex",new ye(b,m)),t.push(M),s>Lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Xf(n,t,e){let i=new gn(n,t,e);return i.texture.mapping=Ao,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function gg(n,t,e){let i=new Float32Array(ks),s=new k(0,1,0);return new Ge({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function qf(){return new Ge({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Yf(){return new Ge({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function xg(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===oc||c===ac,h=c===Ds||c===Us;if(l||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new $c(n)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let u=o.image;return l&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new $c(n)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function _g(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vg(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let p in d.attributes)t.remove(d.attributes[p]);d.removeEventListener("dispose",a),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let u in d)t.update(d[u],n.ARRAY_BUFFER)}function l(f){let d=[],u=f.index,p=f.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let v=0,b=y.length;v<b;v+=3){let M=y[v+0],w=y[v+1],I=y[v+2];d.push(M,w,w,I,I,M)}}else if(p!==void 0){let y=p.array;x=p.version;for(let v=0,b=y.length/3-1;v<b;v+=3){let M=v+0,w=v+1,I=v+2;d.push(M,w,w,I,I,M)}}else return;let g=new(dh(d)?mo:Ss)(d,1);g.version=x;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function yg(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function l(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let g=0;for(let m=0;m<p;m++)g+=u[m];e.update(g,i,1)}function f(d,u,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<d.length;m++)l(d[m]/a,u[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,r,d,0,x,0,p);let m=0;for(let y=0;y<p;y++)m+=u[y]*x[y];e.update(m,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function bg(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Mg(n,t,e){let i=new WeakMap,s=new Qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==f){let _=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;u===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let b=o.attributes.position.count*v,M=1;b>t.maxTextureSize&&(M=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*M*4*f),I=new po(w,b,M,f);I.type=Hn,I.needsUpdate=!0;let R=v*4;for(let S=0;S<f;S++){let U=g[S],B=m[S],E=y[S],T=b*M*4*S;for(let P=0;P<U.count;P++){let C=P*R;u===!0&&(s.fromBufferAttribute(U,P),w[T+C+0]=s.x,w[T+C+1]=s.y,w[T+C+2]=s.z,w[T+C+3]=0),p===!0&&(s.fromBufferAttribute(B,P),w[T+C+4]=s.x,w[T+C+5]=s.y,w[T+C+6]=s.z,w[T+C+7]=0),x===!0&&(s.fromBufferAttribute(E,P),w[T+C+8]=s.x,w[T+C+9]=s.y,w[T+C+10]=s.z,w[T+C+11]=E.itemSize===4?s.w:1)}}d={count:f,texture:I,size:new Rt(b,M)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let p=o.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Sg(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var fd=new $e,Zf=new Rs(1,1),dd=new po,pd=new Ra,md=new xo,Jf=[],$f=[],jf=new Float32Array(16),Kf=new Float32Array(9),Qf=new Float32Array(4);function Ur(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Jf[s];if(r===void 0&&(r=new Float32Array(s),Jf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function He(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function We(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Kc(n,t){let e=$f[t];e===void 0&&(e=new Int32Array(t),$f[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Tg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2fv(this.addr,t),We(e,t)}}function Eg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(He(e,t))return;n.uniform3fv(this.addr,t),We(e,t)}}function Ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4fv(this.addr,t),We(e,t)}}function Cg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Qf.set(i),n.uniformMatrix2fv(this.addr,!1,Qf),We(e,i)}}function Rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;Kf.set(i),n.uniformMatrix3fv(this.addr,!1,Kf),We(e,i)}}function Ig(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(He(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(He(e,i))return;jf.set(i),n.uniformMatrix4fv(this.addr,!1,jf),We(e,i)}}function Pg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Lg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2iv(this.addr,t),We(e,t)}}function Dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3iv(this.addr,t),We(e,t)}}function Ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4iv(this.addr,t),We(e,t)}}function Ng(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(He(e,t))return;n.uniform2uiv(this.addr,t),We(e,t)}}function Bg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(He(e,t))return;n.uniform3uiv(this.addr,t),We(e,t)}}function Og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(He(e,t))return;n.uniform4uiv(this.addr,t),We(e,t)}}function kg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Zf.compareFunction=hh,r=Zf):r=fd,e.setTexture2D(t||r,s)}function zg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||pd,s)}function Vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||md,s)}function Gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||dd,s)}function Hg(n){switch(n){case 5126:return wg;case 35664:return Tg;case 35665:return Eg;case 35666:return Ag;case 35674:return Cg;case 35675:return Rg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Bg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(n,t){n.uniform1fv(this.addr,t)}function Xg(n,t){let e=Ur(t,this.size,2);n.uniform2fv(this.addr,e)}function qg(n,t){let e=Ur(t,this.size,3);n.uniform3fv(this.addr,e)}function Yg(n,t){let e=Ur(t,this.size,4);n.uniform4fv(this.addr,e)}function Zg(n,t){let e=Ur(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Jg(n,t){let e=Ur(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $g(n,t){let e=Ur(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jg(n,t){n.uniform1iv(this.addr,t)}function Kg(n,t){n.uniform2iv(this.addr,t)}function Qg(n,t){n.uniform3iv(this.addr,t)}function tx(n,t){n.uniform4iv(this.addr,t)}function ex(n,t){n.uniform1uiv(this.addr,t)}function nx(n,t){n.uniform2uiv(this.addr,t)}function ix(n,t){n.uniform3uiv(this.addr,t)}function sx(n,t){n.uniform4uiv(this.addr,t)}function rx(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fd,r[a])}function ox(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pd,r[a])}function ax(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||md,r[a])}function cx(n,t,e){let i=this.cache,s=t.length,r=Kc(e,s);He(i,r)||(n.uniform1iv(this.addr,r),We(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||dd,r[a])}function lx(n){switch(n){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return Jg;case 35676:return $g;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return cx}}var Th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Hg(e.type)}},Eh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},Ah=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},wh=/(\w+)(\])?(\[|\.)?/g;function td(n,t){n.seq.push(t),n.map[t.id]=t}function hx(n,t,e){let i=n.name,s=i.length;for(wh.lastIndex=0;;){let r=wh.exec(i),a=wh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){td(e,l===void 0?new Th(o,n,t):new Eh(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new Ah(o),td(e,f)),e=f}}}var Dr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);hx(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function ed(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var ux=37297,fx=0;function dx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nd=new Kt;function px(n){se._getMatrix(nd,se.workingColorSpace,n);let t=`mat3( ${nd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function id(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(n.getShaderSource(t),o)}else return r}function mx(n,t){let e=px(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function gx(n,t){let e;switch(t){case vf:e="Linear";break;case yf:e="Reinhard";break;case bf:e="Cineon";break;case Mf:e="ACESFilmic";break;case wf:e="AgX";break;case Tf:e="Neutral";break;case Sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jc=new k;function xx(){se.getLuminanceCoefficients(Jc);let n=Jc.x.toFixed(4),t=Jc.y.toFixed(4),e=Jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function vx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Uo(n){return n!==""}function sd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ch(n){return n.replace(bx,Sx)}var Mx=new Map;function Sx(n,t){let e=te[t];if(e===void 0){let i=Mx.get(t);if(i!==void 0)e=te[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Ch(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function od(n){return n.replace(wx,Tx)}function Tx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ad(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ex(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qa?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===pi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ax(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Us&&(t="ENVMAP_MODE_REFRACTION"),t}function Rx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Eo:t="ENVMAP_BLENDING_MULTIPLY";break;case xf:t="ENVMAP_BLENDING_MIX";break;case _f:t="ENVMAP_BLENDING_ADD";break}return t}function Ix(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Px(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ex(e),l=Ax(e),h=Cx(e),f=Rx(e),d=Ix(e),u=_x(e),p=vx(r),x=s.createProgram(),g,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Uo).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(g=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?te.tonemapping_pars_fragment:"",e.toneMapping!==Bi?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,mx("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),a=Ch(a),a=sd(a,e),a=rd(a,e),o=Ch(o),o=sd(o,e),o=rd(o,e),a=od(a),o=od(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=y+g+a,b=y+m+o,M=ed(s,s.VERTEX_SHADER,v),w=ed(s,s.FRAGMENT_SHADER,b);s.attachShader(x,M),s.attachShader(x,w),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(U){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",E=s.getShaderInfoLog(M)||"",T=s.getShaderInfoLog(w)||"",P=B.trim(),C=E.trim(),O=T.trim(),F=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,w);else{let q=id(s,M,"vertex"),K=id(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+P+`
`+q+`
`+K)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(C===""||O==="")&&(z=!1);z&&(U.diagnostics={runnable:F,programLog:P,vertexShader:{log:C,prefix:g},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(w),R=new Dr(s,x),_=yx(s,x)}let R;this.getUniforms=function(){return R===void 0&&I(this),R};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,ux)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=w,this}var Lx=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ih(t),e.set(t,i)),i}},Ih=class{constructor(t){this.id=Lx++,this.code=t,this.usedTimes=0}};function Dx(n,t,e,i,s,r,a){let o=new _r,c=new Rh,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,U,B,E){let T=B.fog,P=E.geometry,C=_.isMeshStandardMaterial?B.environment:null,O=(_.isMeshStandardMaterial?e:t).get(_.envMap||C),F=O&&O.mapping===Ao?O.image.height:null,z=p[_.type];_.precision!==null&&(u=s.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,K=q!==void 0?q.length:0,et=0;P.morphAttributes.position!==void 0&&(et=1),P.morphAttributes.normal!==void 0&&(et=2),P.morphAttributes.color!==void 0&&(et=3);let dt,Dt,Tt,tt;if(z){let jt=gi[z];dt=jt.vertexShader,Dt=jt.fragmentShader}else dt=_.vertexShader,Dt=_.fragmentShader,c.update(_),Tt=c.getVertexShaderID(_),tt=c.getFragmentShaderID(_);let rt=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),Y=E.isInstancedMesh===!0,Z=E.isBatchedMesh===!0,st=!!_.map,_t=!!_.matcap,D=!!O,ft=!!_.aoMap,nt=!!_.lightMap,ct=!!_.bumpMap,ut=!!_.normalMap,Vt=!!_.displacementMap,ht=!!_.emissiveMap,vt=!!_.metalnessMap,Et=!!_.roughnessMap,Lt=_.anisotropy>0,N=_.clearcoat>0,A=_.dispersion>0,G=_.iridescence>0,$=_.sheen>0,ot=_.transmission>0,J=Lt&&!!_.anisotropyMap,It=N&&!!_.clearcoatMap,lt=N&&!!_.clearcoatNormalMap,yt=N&&!!_.clearcoatRoughnessMap,At=G&&!!_.iridescenceMap,pt=G&&!!_.iridescenceThicknessMap,St=$&&!!_.sheenColorMap,zt=$&&!!_.sheenRoughnessMap,Nt=!!_.specularMap,Mt=!!_.specularColorMap,Ht=!!_.specularIntensityMap,V=ot&&!!_.transmissionMap,gt=ot&&!!_.thicknessMap,bt=!!_.gradientMap,Ut=!!_.alphaMap,mt=_.alphaTest>0,at=!!_.alphaHash,Ot=!!_.extensions,qt=Bi;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(qt=n.toneMapping);let Gt={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:dt,fragmentShader:Dt,defines:_.defines,customVertexShaderID:Tt,customFragmentShaderID:tt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Z,batchingColor:Z&&E._colorsTexture!==null,instancing:Y,instancingColor:Y&&E.instanceColor!==null,instancingMorph:Y&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:bs,alphaToCoverage:!!_.alphaToCoverage,map:st,matcap:_t,envMap:D,envMapMode:D&&O.mapping,envMapCubeUVHeight:F,aoMap:ft,lightMap:nt,bumpMap:ct,normalMap:ut,displacementMap:d&&Vt,emissiveMap:ht,normalMapObjectSpace:ut&&_.normalMapType===Rf,normalMapTangentSpace:ut&&_.normalMapType===Xc,metalnessMap:vt,roughnessMap:Et,anisotropy:Lt,anisotropyMap:J,clearcoat:N,clearcoatMap:It,clearcoatNormalMap:lt,clearcoatRoughnessMap:yt,dispersion:A,iridescence:G,iridescenceMap:At,iridescenceThicknessMap:pt,sheen:$,sheenColorMap:St,sheenRoughnessMap:zt,specularMap:Nt,specularColorMap:Mt,specularIntensityMap:Ht,transmission:ot,transmissionMap:V,thicknessMap:gt,gradientMap:bt,opaque:_.transparent===!1&&_.blending===vs&&_.alphaToCoverage===!1,alphaMap:Ut,alphaTest:mt,alphaHash:at,combine:_.combine,mapUv:st&&x(_.map.channel),aoMapUv:ft&&x(_.aoMap.channel),lightMapUv:nt&&x(_.lightMap.channel),bumpMapUv:ct&&x(_.bumpMap.channel),normalMapUv:ut&&x(_.normalMap.channel),displacementMapUv:Vt&&x(_.displacementMap.channel),emissiveMapUv:ht&&x(_.emissiveMap.channel),metalnessMapUv:vt&&x(_.metalnessMap.channel),roughnessMapUv:Et&&x(_.roughnessMap.channel),anisotropyMapUv:J&&x(_.anisotropyMap.channel),clearcoatMapUv:It&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:lt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:zt&&x(_.sheenRoughnessMap.channel),specularMapUv:Nt&&x(_.specularMap.channel),specularColorMapUv:Mt&&x(_.specularColorMap.channel),specularIntensityMapUv:Ht&&x(_.specularIntensityMap.channel),transmissionMapUv:V&&x(_.transmissionMap.channel),thicknessMapUv:gt&&x(_.thicknessMap.channel),alphaMapUv:Ut&&x(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||Lt),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!P.attributes.uv&&(st||Ut),fog:!!T,useFog:_.fog===!0,fogExp2:!!T&&T.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:H,skinning:E.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:et,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:qt,decodeVideoTexture:st&&_.map.isVideoTexture===!0&&se.getTransfer(_.map.colorSpace)===de,decodeVideoTextureEmissive:ht&&_.emissiveMap.isVideoTexture===!0&&se.getTransfer(_.emissiveMap.colorSpace)===de,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ye,flipSided:_.side===je,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ot&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&_.extensions.multiDraw===!0||Z)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let U in _.defines)S.push(U),S.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(y(S,_),v(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function y(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function v(_,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),_.push(o.mask)}function b(_){let S=p[_.type],U;if(S){let B=gi[S];U=qc.clone(B.uniforms)}else U=_.uniforms;return U}function M(_,S){let U;for(let B=0,E=h.length;B<E;B++){let T=h[B];if(T.cacheKey===S){U=T,++U.usedTimes;break}}return U===void 0&&(U=new Px(n,S,_,r),h.push(U)),U}function w(_){if(--_.usedTimes===0){let S=h.indexOf(_);h[S]=h[h.length-1],h.pop(),_.destroy()}}function I(_){c.remove(_)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:M,releaseProgram:w,releaseShaderCache:I,programs:h,dispose:R}}function Ux(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Nx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function cd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ld(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,u,p,x,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:p,renderOrder:f.renderOrder,z:x,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=x,m.group=g),t++,m}function o(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.push(m):u.transparent===!0?s.push(m):e.push(m)}function c(f,d,u,p,x,g){let m=a(f,d,u,p,x,g);u.transmission>0?i.unshift(m):u.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||Nx),i.length>1&&i.sort(d||cd),s.length>1&&s.sort(d||cd)}function h(){for(let f=t,d=n.length;f<d;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ld,n.set(i,[a])):s>=r.length?(a=new ld,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Bt};break;case"SpotLight":e={position:new k,direction:new k,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Ox(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kx=0;function zx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vx(n){let t=new Bx,e=Ox(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let s=new k,r=new Jt,a=new Jt;function o(l){let h=0,f=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let u=0,p=0,x=0,g=0,m=0,y=0,v=0,b=0,M=0,w=0,I=0;l.sort(zx);for(let _=0,S=l.length;_<S;_++){let U=l[_],B=U.color,E=U.intensity,T=U.distance,P=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)h+=B.r*E,f+=B.g*E,d+=B.b*E;else if(U.isLightProbe){for(let C=0;C<9;C++)i.probe[C].addScaledVector(U.sh.coefficients[C],E);I++}else if(U.isDirectionalLight){let C=t.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,F=e.get(U);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,i.directionalShadow[u]=F,i.directionalShadowMap[u]=P,i.directionalShadowMatrix[u]=U.shadow.matrix,y++}i.directional[u]=C,u++}else if(U.isSpotLight){let C=t.get(U);C.position.setFromMatrixPosition(U.matrixWorld),C.color.copy(B).multiplyScalar(E),C.distance=T,C.coneCos=Math.cos(U.angle),C.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),C.decay=U.decay,i.spot[x]=C;let O=U.shadow;if(U.map&&(i.spotLightMap[M]=U.map,M++,O.updateMatrices(U),U.castShadow&&w++),i.spotLightMatrix[x]=O.matrix,U.castShadow){let F=e.get(U);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,i.spotShadow[x]=F,i.spotShadowMap[x]=P,b++}x++}else if(U.isRectAreaLight){let C=t.get(U);C.color.copy(B).multiplyScalar(E),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=C,g++}else if(U.isPointLight){let C=t.get(U);if(C.color.copy(U.color).multiplyScalar(U.intensity),C.distance=U.distance,C.decay=U.decay,U.castShadow){let O=U.shadow,F=e.get(U);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=P,i.pointShadowMatrix[p]=U.shadow.matrix,v++}i.point[p]=C,p++}else if(U.isHemisphereLight){let C=t.get(U);C.skyColor.copy(U.color).multiplyScalar(E),C.groundColor.copy(U.groundColor).multiplyScalar(E),i.hemi[m]=C,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2):(i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==u||R.pointLength!==p||R.spotLength!==x||R.rectAreaLength!==g||R.hemiLength!==m||R.numDirectionalShadows!==y||R.numPointShadows!==v||R.numSpotShadows!==b||R.numSpotMaps!==M||R.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=b+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=I,R.directionalLength=u,R.pointLength=p,R.spotLength=x,R.rectAreaLength=g,R.hemiLength=m,R.numDirectionalShadows=y,R.numPointShadows=v,R.numSpotShadows=b,R.numSpotMaps=M,R.numLightProbes=I,i.version=kx++)}function c(l,h){let f=0,d=0,u=0,p=0,x=0,g=h.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){let v=l[m];if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=i.spot[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(v.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function hd(n){let t=new Vx(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Gx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new hd(n),t.set(s,[o])):r>=a.length?(o=new hd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function Xx(n,t,e){let i=new Mr,s=new Rt,r=new Rt,a=new Qt,o=new wr({depthPacking:Wc}),c=new Va,l={},h=e.maxTextureSize,f={[Cn]:je,[je]:Cn,[Ye]:Ye},d=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:Hx,fragmentShader:Wx}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new pe;p.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let m=this.type;this.render=function(w,I,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let _=n.getRenderTarget(),S=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Fi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let E=m!==pi&&this.type===pi,T=m===pi&&this.type!==pi;for(let P=0,C=w.length;P<C;P++){let O=w[P],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();if(s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y)),F.map===null||E===!0||T===!0){let K=this.type!==pi?{minFilter:on,magFilter:on}:{};F.map!==null&&F.map.dispose(),F.map=new gn(s.x,s.y,K),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let q=F.getViewportCount();for(let K=0;K<q;K++){let et=F.getViewport(K);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),B.viewport(a),F.updateMatrices(O,K),i=F.getFrustum(),b(I,R,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===pi&&y(F,R),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(_,S,U)};function y(w,I){let R=t.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new gn(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(I,null,R,d,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(I,null,R,u,x,null)}function v(w,I,R,_){let S=null,U=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)S=U;else if(S=R.isPointLight===!0?c:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let B=S.uuid,E=I.uuid,T=l[B];T===void 0&&(T={},l[B]=T);let P=T[E];P===void 0&&(P=S.clone(),T[E]=P,I.addEventListener("dispose",M)),S=P}if(S.visible=I.visible,S.wireframe=I.wireframe,_===pi?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,R.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let B=n.properties.get(S);B.light=R}return S}function b(w,I,R,_,S){if(w.visible===!1)return;if(w.layers.test(I.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===pi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);let E=t.update(w),T=w.material;if(Array.isArray(T)){let P=E.groups;for(let C=0,O=P.length;C<O;C++){let F=P[C],z=T[F.materialIndex];if(z&&z.visible){let q=v(w,z,_,S);w.onBeforeShadow(n,w,I,R,E,q,F),n.renderBufferDirect(R,null,E,q,w,F),w.onAfterShadow(n,w,I,R,E,q,F)}}}else if(T.visible){let P=v(w,T,_,S);w.onBeforeShadow(n,w,I,R,E,P,null),n.renderBufferDirect(R,null,E,P,w,null),w.onAfterShadow(n,w,I,R,E,P,null)}}let B=w.children;for(let E=0,T=B.length;E<T;E++)b(B[E],I,R,_,S)}function M(w){w.target.removeEventListener("dispose",M);for(let R in l){let _=l[R],S=w.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var qx={[tc]:ec,[nc]:Ar,[ic]:rc,[ys]:sc,[ec]:tc,[Ar]:nc,[rc]:ic,[sc]:ys};function Yx(n,t){function e(){let V=!1,gt=new Qt,bt=null,Ut=new Qt(0,0,0,0);return{setMask:function(mt){bt!==mt&&!V&&(n.colorMask(mt,mt,mt,mt),bt=mt)},setLocked:function(mt){V=mt},setClear:function(mt,at,Ot,qt,Gt){Gt===!0&&(mt*=qt,at*=qt,Ot*=qt),gt.set(mt,at,Ot,qt),Ut.equals(gt)===!1&&(n.clearColor(mt,at,Ot,qt),Ut.copy(gt))},reset:function(){V=!1,bt=null,Ut.set(-1,0,0,0)}}}function i(){let V=!1,gt=!1,bt=null,Ut=null,mt=null;return{setReversed:function(at){if(gt!==at){let Ot=t.get("EXT_clip_control");at?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),gt=at;let qt=mt;mt=null,this.setClear(qt)}},getReversed:function(){return gt},setTest:function(at){at?rt(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(at){bt!==at&&!V&&(n.depthMask(at),bt=at)},setFunc:function(at){if(gt&&(at=qx[at]),Ut!==at){switch(at){case tc:n.depthFunc(n.NEVER);break;case ec:n.depthFunc(n.ALWAYS);break;case nc:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case ic:n.depthFunc(n.EQUAL);break;case sc:n.depthFunc(n.GEQUAL);break;case Ar:n.depthFunc(n.GREATER);break;case rc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ut=at}},setLocked:function(at){V=at},setClear:function(at){mt!==at&&(gt&&(at=1-at),n.clearDepth(at),mt=at)},reset:function(){V=!1,bt=null,Ut=null,mt=null,gt=!1}}}function s(){let V=!1,gt=null,bt=null,Ut=null,mt=null,at=null,Ot=null,qt=null,Gt=null;return{setTest:function(jt){V||(jt?rt(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(jt){gt!==jt&&!V&&(n.stencilMask(jt),gt=jt)},setFunc:function(jt,en,ze){(bt!==jt||Ut!==en||mt!==ze)&&(n.stencilFunc(jt,en,ze),bt=jt,Ut=en,mt=ze)},setOp:function(jt,en,ze){(at!==jt||Ot!==en||qt!==ze)&&(n.stencilOp(jt,en,ze),at=jt,Ot=en,qt=ze)},setLocked:function(jt){V=jt},setClear:function(jt){Gt!==jt&&(n.clearStencil(jt),Gt=jt)},reset:function(){V=!1,gt=null,bt=null,Ut=null,mt=null,at=null,Ot=null,qt=null,Gt=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,y=null,v=null,b=null,M=null,w=null,I=new Bt(0,0,0),R=0,_=!1,S=null,U=null,B=null,E=null,T=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,O=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),C=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),C=O>=2);let z=null,q={},K=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),dt=new Qt().fromArray(K),Dt=new Qt().fromArray(et);function Tt(V,gt,bt,Ut){let mt=new Uint8Array(4),at=n.createTexture();n.bindTexture(V,at),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<bt;Ot++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,Ut,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(gt+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return at}let tt={};tt[n.TEXTURE_2D]=Tt(n.TEXTURE_2D,n.TEXTURE_2D,1),tt[n.TEXTURE_CUBE_MAP]=Tt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[n.TEXTURE_2D_ARRAY]=Tt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),tt[n.TEXTURE_3D]=Tt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(ys),ct(!1),ut(Kl),rt(n.CULL_FACE),ft(Fi);function rt(V){h[V]!==!0&&(n.enable(V),h[V]=!0)}function H(V){h[V]!==!1&&(n.disable(V),h[V]=!1)}function Y(V,gt){return f[V]!==gt?(n.bindFramebuffer(V,gt),f[V]=gt,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=gt),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Z(V,gt){let bt=u,Ut=!1;if(V){bt=d.get(gt),bt===void 0&&(bt=[],d.set(gt,bt));let mt=V.textures;if(bt.length!==mt.length||bt[0]!==n.COLOR_ATTACHMENT0){for(let at=0,Ot=mt.length;at<Ot;at++)bt[at]=n.COLOR_ATTACHMENT0+at;bt.length=mt.length,Ut=!0}}else bt[0]!==n.BACK&&(bt[0]=n.BACK,Ut=!0);Ut&&n.drawBuffers(bt)}function st(V){return p!==V?(n.useProgram(V),p=V,!0):!1}let _t={[Qi]:n.FUNC_ADD,[Qu]:n.FUNC_SUBTRACT,[tf]:n.FUNC_REVERSE_SUBTRACT};_t[ef]=n.MIN,_t[nf]=n.MAX;let D={[sf]:n.ZERO,[rf]:n.ONE,[of]:n.SRC_COLOR,[Ma]:n.SRC_ALPHA,[ff]:n.SRC_ALPHA_SATURATE,[hf]:n.DST_COLOR,[cf]:n.DST_ALPHA,[af]:n.ONE_MINUS_SRC_COLOR,[Sa]:n.ONE_MINUS_SRC_ALPHA,[uf]:n.ONE_MINUS_DST_COLOR,[lf]:n.ONE_MINUS_DST_ALPHA,[df]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function ft(V,gt,bt,Ut,mt,at,Ot,qt,Gt,jt){if(V===Fi){x===!0&&(H(n.BLEND),x=!1);return}if(x===!1&&(rt(n.BLEND),x=!0),V!==Ku){if(V!==g||jt!==_){if((m!==Qi||b!==Qi)&&(n.blendEquation(n.FUNC_ADD),m=Qi,b=Qi),jt)switch(V){case vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case th:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case th:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}y=null,v=null,M=null,w=null,I.set(0,0,0),R=0,g=V,_=jt}return}mt=mt||gt,at=at||bt,Ot=Ot||Ut,(gt!==m||mt!==b)&&(n.blendEquationSeparate(_t[gt],_t[mt]),m=gt,b=mt),(bt!==y||Ut!==v||at!==M||Ot!==w)&&(n.blendFuncSeparate(D[bt],D[Ut],D[at],D[Ot]),y=bt,v=Ut,M=at,w=Ot),(qt.equals(I)===!1||Gt!==R)&&(n.blendColor(qt.r,qt.g,qt.b,Gt),I.copy(qt),R=Gt),g=V,_=!1}function nt(V,gt){V.side===Ye?H(n.CULL_FACE):rt(n.CULL_FACE);let bt=V.side===je;gt&&(bt=!bt),ct(bt),V.blending===vs&&V.transparent===!1?ft(Fi):ft(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Ut=V.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ht(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function ct(V){S!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),S=V)}function ut(V){V!==$u?(rt(n.CULL_FACE),V!==U&&(V===Kl?n.cullFace(n.BACK):V===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),U=V}function Vt(V){V!==B&&(C&&n.lineWidth(V),B=V)}function ht(V,gt,bt){V?(rt(n.POLYGON_OFFSET_FILL),(E!==gt||T!==bt)&&(n.polygonOffset(gt,bt),E=gt,T=bt)):H(n.POLYGON_OFFSET_FILL)}function vt(V){V?rt(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function Et(V){V===void 0&&(V=n.TEXTURE0+P-1),z!==V&&(n.activeTexture(V),z=V)}function Lt(V,gt,bt){bt===void 0&&(z===null?bt=n.TEXTURE0+P-1:bt=z);let Ut=q[bt];Ut===void 0&&(Ut={type:void 0,texture:void 0},q[bt]=Ut),(Ut.type!==V||Ut.texture!==gt)&&(z!==bt&&(n.activeTexture(bt),z=bt),n.bindTexture(V,gt||tt[V]),Ut.type=V,Ut.texture=gt)}function N(){let V=q[z];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function A(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function It(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function At(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(V){dt.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),dt.copy(V))}function zt(V){Dt.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),Dt.copy(V))}function Nt(V,gt){let bt=l.get(gt);bt===void 0&&(bt=new WeakMap,l.set(gt,bt));let Ut=bt.get(V);Ut===void 0&&(Ut=n.getUniformBlockIndex(gt,V.name),bt.set(V,Ut))}function Mt(V,gt){let Ut=l.get(gt).get(V);c.get(gt)!==Ut&&(n.uniformBlockBinding(gt,Ut,V.__bindingPointIndex),c.set(gt,Ut))}function Ht(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},z=null,q={},f={},d=new WeakMap,u=[],p=null,x=!1,g=null,m=null,y=null,v=null,b=null,M=null,w=null,I=new Bt(0,0,0),R=0,_=!1,S=null,U=null,B=null,E=null,T=null,dt.set(0,0,n.canvas.width,n.canvas.height),Dt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:H,bindFramebuffer:Y,drawBuffers:Z,useProgram:st,setBlending:ft,setMaterial:nt,setFlipSided:ct,setCullFace:ut,setLineWidth:Vt,setPolygonOffset:ht,setScissorTest:vt,activeTexture:Et,bindTexture:Lt,unbindTexture:N,compressedTexImage2D:A,compressedTexImage3D:G,texImage2D:At,texImage3D:pt,updateUBOMapping:Nt,uniformBlockBinding:Mt,texStorage2D:lt,texStorage3D:yt,texSubImage2D:$,texSubImage3D:ot,compressedTexSubImage2D:J,compressedTexSubImage3D:It,scissor:St,viewport:zt,reset:Ht}}function Zx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Rt,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,A){return u?new OffscreenCanvas(N,A):fo("canvas")}function x(N,A,G){let $=1,ot=Lt(N);if((ot.width>G||ot.height>G)&&($=G/Math.max(ot.width,ot.height)),$<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let J=Math.floor($*ot.width),It=Math.floor($*ot.height);f===void 0&&(f=p(J,It));let lt=A?p(J,It):f;return lt.width=J,lt.height=It,lt.getContext("2d").drawImage(N,0,0,J,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+J+"x"+It+")."),lt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),N;return N}function g(N){return N.generateMipmaps}function m(N){n.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(N,A,G,$,ot=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let J=A;if(A===n.RED&&(G===n.FLOAT&&(J=n.R32F),G===n.HALF_FLOAT&&(J=n.R16F),G===n.UNSIGNED_BYTE&&(J=n.R8)),A===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.R8UI),G===n.UNSIGNED_SHORT&&(J=n.R16UI),G===n.UNSIGNED_INT&&(J=n.R32UI),G===n.BYTE&&(J=n.R8I),G===n.SHORT&&(J=n.R16I),G===n.INT&&(J=n.R32I)),A===n.RG&&(G===n.FLOAT&&(J=n.RG32F),G===n.HALF_FLOAT&&(J=n.RG16F),G===n.UNSIGNED_BYTE&&(J=n.RG8)),A===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RG8UI),G===n.UNSIGNED_SHORT&&(J=n.RG16UI),G===n.UNSIGNED_INT&&(J=n.RG32UI),G===n.BYTE&&(J=n.RG8I),G===n.SHORT&&(J=n.RG16I),G===n.INT&&(J=n.RG32I)),A===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGB8UI),G===n.UNSIGNED_SHORT&&(J=n.RGB16UI),G===n.UNSIGNED_INT&&(J=n.RGB32UI),G===n.BYTE&&(J=n.RGB8I),G===n.SHORT&&(J=n.RGB16I),G===n.INT&&(J=n.RGB32I)),A===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),G===n.UNSIGNED_INT&&(J=n.RGBA32UI),G===n.BYTE&&(J=n.RGBA8I),G===n.SHORT&&(J=n.RGBA16I),G===n.INT&&(J=n.RGBA32I)),A===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),A===n.RGBA){let It=ot?ho:se.getTransfer($);G===n.FLOAT&&(J=n.RGBA32F),G===n.HALF_FLOAT&&(J=n.RGBA16F),G===n.UNSIGNED_BYTE&&(J=It===de?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function b(N,A){let G;return N?A===null||A===rs||A===Rr?G=n.DEPTH24_STENCIL8:A===Hn?G=n.DEPTH32F_STENCIL8:A===Cr&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===rs||A===Rr?G=n.DEPTH_COMPONENT24:A===Hn?G=n.DEPTH_COMPONENT32F:A===Cr&&(G=n.DEPTH_COMPONENT16),G}function M(N,A){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==on&&N.minFilter!==dn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function w(N){let A=N.target;A.removeEventListener("dispose",w),R(A),A.isVideoTexture&&h.delete(A)}function I(N){let A=N.target;A.removeEventListener("dispose",I),S(A)}function R(N){let A=i.get(N);if(A.__webglInit===void 0)return;let G=N.source,$=d.get(G);if($){let ot=$[A.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&_(N),Object.keys($).length===0&&d.delete(G)}i.remove(N)}function _(N){let A=i.get(N);n.deleteTexture(A.__webglTexture);let G=N.source,$=d.get(G);delete $[A.__cacheKey],a.memory.textures--}function S(N){let A=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(A.__webglFramebuffer[$]))for(let ot=0;ot<A.__webglFramebuffer[$].length;ot++)n.deleteFramebuffer(A.__webglFramebuffer[$][ot]);else n.deleteFramebuffer(A.__webglFramebuffer[$]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[$])}else{if(Array.isArray(A.__webglFramebuffer))for(let $=0;$<A.__webglFramebuffer.length;$++)n.deleteFramebuffer(A.__webglFramebuffer[$]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let $=0;$<A.__webglColorRenderbuffer.length;$++)A.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[$]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let G=N.textures;for(let $=0,ot=G.length;$<ot;$++){let J=i.get(G[$]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(G[$])}i.remove(N)}let U=0;function B(){U=0}function E(){let N=U;return N>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+s.maxTextures),U+=1,N}function T(N){let A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function P(N,A){let G=i.get(N);if(N.isVideoTexture&&vt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&G.__version!==N.version){let $=N.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(G,N,A);return}}else N.isExternalTexture&&(G.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+A)}function C(N,A){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){tt(G,N,A);return}e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+A)}function O(N,A){let G=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&G.__version!==N.version){tt(G,N,A);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+A)}function F(N,A){let G=i.get(N);if(N.version>0&&G.__version!==N.version){rt(G,N,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+A)}let z={[dr]:n.REPEAT,[ui]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},q={[on]:n.NEAREST,[Af]:n.NEAREST_MIPMAP_NEAREST,[Co]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[cc]:n.LINEAR_MIPMAP_NEAREST,[ss]:n.LINEAR_MIPMAP_LINEAR},K={[If]:n.NEVER,[Ff]:n.ALWAYS,[Pf]:n.LESS,[hh]:n.LEQUAL,[Lf]:n.EQUAL,[Nf]:n.GEQUAL,[Df]:n.GREATER,[Uf]:n.NOTEQUAL};function et(N,A){if(A.type===Hn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===dn||A.magFilter===cc||A.magFilter===Co||A.magFilter===ss||A.minFilter===dn||A.minFilter===cc||A.minFilter===Co||A.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,z[A.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,z[A.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,z[A.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,q[A.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,K[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===on||A.minFilter!==Co&&A.minFilter!==ss||A.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function dt(N,A){let G=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",w));let $=A.source,ot=d.get($);ot===void 0&&(ot={},d.set($,ot));let J=T(A);if(J!==N.__cacheKey){ot[J]===void 0&&(ot[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),ot[J].usedTimes++;let It=ot[N.__cacheKey];It!==void 0&&(ot[N.__cacheKey].usedTimes--,It.usedTimes===0&&_(A)),N.__cacheKey=J,N.__webglTexture=ot[J].texture}return G}function Dt(N,A,G){return Math.floor(Math.floor(N/G)/A)}function Tt(N,A,G,$){let J=N.updateRanges;if(J.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,G,$,A.data);else{J.sort((pt,St)=>pt.start-St.start);let It=0;for(let pt=1;pt<J.length;pt++){let St=J[It],zt=J[pt],Nt=St.start+St.count,Mt=Dt(zt.start,A.width,4),Ht=Dt(St.start,A.width,4);zt.start<=Nt+1&&Mt===Ht&&Dt(zt.start+zt.count-1,A.width,4)===Mt?St.count=Math.max(St.count,zt.start+zt.count-St.start):(++It,J[It]=zt)}J.length=It+1;let lt=n.getParameter(n.UNPACK_ROW_LENGTH),yt=n.getParameter(n.UNPACK_SKIP_PIXELS),At=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let pt=0,St=J.length;pt<St;pt++){let zt=J[pt],Nt=Math.floor(zt.start/4),Mt=Math.ceil(zt.count/4),Ht=Nt%A.width,V=Math.floor(Nt/A.width),gt=Mt,bt=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ht),n.pixelStorei(n.UNPACK_SKIP_ROWS,V),e.texSubImage2D(n.TEXTURE_2D,0,Ht,V,gt,bt,G,$,A.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,lt),n.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),n.pixelStorei(n.UNPACK_SKIP_ROWS,At)}}function tt(N,A,G){let $=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&($=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&($=n.TEXTURE_3D);let ot=dt(N,A),J=A.source;e.bindTexture($,N.__webglTexture,n.TEXTURE0+G);let It=i.get(J);if(J.version!==It.__version||ot===!0){e.activeTexture(n.TEXTURE0+G);let lt=se.getPrimaries(se.workingColorSpace),yt=A.colorSpace===Oi?null:se.getPrimaries(A.colorSpace),At=A.colorSpace===Oi||lt===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let pt=x(A.image,!1,s.maxTextureSize);pt=Et(A,pt);let St=r.convert(A.format,A.colorSpace),zt=r.convert(A.type),Nt=v(A.internalFormat,St,zt,A.colorSpace,A.isVideoTexture);et($,A);let Mt,Ht=A.mipmaps,V=A.isVideoTexture!==!0,gt=It.__version===void 0||ot===!0,bt=J.dataReady,Ut=M(A,pt);if(A.isDepthTexture)Nt=b(A.format===Ir,A.type),gt&&(V?e.texStorage2D(n.TEXTURE_2D,1,Nt,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,Nt,pt.width,pt.height,0,St,zt,null));else if(A.isDataTexture)if(Ht.length>0){V&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,Nt,Ht[0].width,Ht[0].height);for(let mt=0,at=Ht.length;mt<at;mt++)Mt=Ht[mt],V?bt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Mt.width,Mt.height,St,zt,Mt.data):e.texImage2D(n.TEXTURE_2D,mt,Nt,Mt.width,Mt.height,0,St,zt,Mt.data);A.generateMipmaps=!1}else V?(gt&&e.texStorage2D(n.TEXTURE_2D,Ut,Nt,pt.width,pt.height),bt&&Tt(A,pt,St,zt)):e.texImage2D(n.TEXTURE_2D,0,Nt,pt.width,pt.height,0,St,zt,pt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){V&&gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Nt,Ht[0].width,Ht[0].height,pt.depth);for(let mt=0,at=Ht.length;mt<at;mt++)if(Mt=Ht[mt],A.format!==Ln)if(St!==null)if(V){if(bt)if(A.layerUpdates.size>0){let Ot=_h(Mt.width,Mt.height,A.format,A.type);for(let qt of A.layerUpdates){let Gt=Mt.data.subarray(qt*Ot/Mt.data.BYTES_PER_ELEMENT,(qt+1)*Ot/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,qt,Mt.width,Mt.height,1,St,Gt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Mt.width,Mt.height,pt.depth,St,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,mt,Nt,Mt.width,Mt.height,pt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,mt,0,0,0,Mt.width,Mt.height,pt.depth,St,zt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,mt,Nt,Mt.width,Mt.height,pt.depth,0,St,zt,Mt.data)}else{V&&gt&&e.texStorage2D(n.TEXTURE_2D,Ut,Nt,Ht[0].width,Ht[0].height);for(let mt=0,at=Ht.length;mt<at;mt++)Mt=Ht[mt],A.format!==Ln?St!==null?V?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,mt,0,0,Mt.width,Mt.height,St,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,mt,Nt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?bt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,Mt.width,Mt.height,St,zt,Mt.data):e.texImage2D(n.TEXTURE_2D,mt,Nt,Mt.width,Mt.height,0,St,zt,Mt.data)}else if(A.isDataArrayTexture)if(V){if(gt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Ut,Nt,pt.width,pt.height,pt.depth),bt)if(A.layerUpdates.size>0){let mt=_h(pt.width,pt.height,A.format,A.type);for(let at of A.layerUpdates){let Ot=pt.data.subarray(at*mt/pt.data.BYTES_PER_ELEMENT,(at+1)*mt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,pt.width,pt.height,1,St,zt,Ot)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,St,zt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Nt,pt.width,pt.height,pt.depth,0,St,zt,pt.data);else if(A.isData3DTexture)V?(gt&&e.texStorage3D(n.TEXTURE_3D,Ut,Nt,pt.width,pt.height,pt.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,St,zt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,Nt,pt.width,pt.height,pt.depth,0,St,zt,pt.data);else if(A.isFramebufferTexture){if(gt)if(V)e.texStorage2D(n.TEXTURE_2D,Ut,Nt,pt.width,pt.height);else{let mt=pt.width,at=pt.height;for(let Ot=0;Ot<Ut;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,Nt,mt,at,0,St,zt,null),mt>>=1,at>>=1}}else if(Ht.length>0){if(V&&gt){let mt=Lt(Ht[0]);e.texStorage2D(n.TEXTURE_2D,Ut,Nt,mt.width,mt.height)}for(let mt=0,at=Ht.length;mt<at;mt++)Mt=Ht[mt],V?bt&&e.texSubImage2D(n.TEXTURE_2D,mt,0,0,St,zt,Mt):e.texImage2D(n.TEXTURE_2D,mt,Nt,St,zt,Mt);A.generateMipmaps=!1}else if(V){if(gt){let mt=Lt(pt);e.texStorage2D(n.TEXTURE_2D,Ut,Nt,mt.width,mt.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,zt,pt)}else e.texImage2D(n.TEXTURE_2D,0,Nt,St,zt,pt);g(A)&&m($),It.__version=J.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function rt(N,A,G){if(A.image.length!==6)return;let $=dt(N,A),ot=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+G);let J=i.get(ot);if(ot.version!==J.__version||$===!0){e.activeTexture(n.TEXTURE0+G);let It=se.getPrimaries(se.workingColorSpace),lt=A.colorSpace===Oi?null:se.getPrimaries(A.colorSpace),yt=A.colorSpace===Oi||It===lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let At=A.isCompressedTexture||A.image[0].isCompressedTexture,pt=A.image[0]&&A.image[0].isDataTexture,St=[];for(let at=0;at<6;at++)!At&&!pt?St[at]=x(A.image[at],!0,s.maxCubemapSize):St[at]=pt?A.image[at].image:A.image[at],St[at]=Et(A,St[at]);let zt=St[0],Nt=r.convert(A.format,A.colorSpace),Mt=r.convert(A.type),Ht=v(A.internalFormat,Nt,Mt,A.colorSpace),V=A.isVideoTexture!==!0,gt=J.__version===void 0||$===!0,bt=ot.dataReady,Ut=M(A,zt);et(n.TEXTURE_CUBE_MAP,A);let mt;if(At){V&&gt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Ht,zt.width,zt.height);for(let at=0;at<6;at++){mt=St[at].mipmaps;for(let Ot=0;Ot<mt.length;Ot++){let qt=mt[Ot];A.format!==Ln?Nt!==null?V?bt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,qt.width,qt.height,Nt,qt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,Ht,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,0,0,qt.width,qt.height,Nt,Mt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot,Ht,qt.width,qt.height,0,Nt,Mt,qt.data)}}}else{if(mt=A.mipmaps,V&&gt){mt.length>0&&Ut++;let at=Lt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,Ht,at.width,at.height)}for(let at=0;at<6;at++)if(pt){V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,St[at].width,St[at].height,Nt,Mt,St[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ht,St[at].width,St[at].height,0,Nt,Mt,St[at].data);for(let Ot=0;Ot<mt.length;Ot++){let Gt=mt[Ot].image[at].image;V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,Gt.width,Gt.height,Nt,Mt,Gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,Ht,Gt.width,Gt.height,0,Nt,Mt,Gt.data)}}else{V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Nt,Mt,St[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Ht,Nt,Mt,St[at]);for(let Ot=0;Ot<mt.length;Ot++){let qt=mt[Ot];V?bt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,0,0,Nt,Mt,qt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Ot+1,Ht,Nt,Mt,qt.image[at])}}}g(A)&&m(n.TEXTURE_CUBE_MAP),J.__version=ot.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function H(N,A,G,$,ot,J){let It=r.convert(G.format,G.colorSpace),lt=r.convert(G.type),yt=v(G.internalFormat,It,lt,G.colorSpace),At=i.get(A),pt=i.get(G);if(pt.__renderTarget=A,!At.__hasExternalTextures){let St=Math.max(1,A.width>>J),zt=Math.max(1,A.height>>J);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,J,yt,St,zt,A.depth,0,It,lt,null):e.texImage2D(ot,J,yt,St,zt,0,It,lt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,$,ot,pt.__webglTexture,0,Vt(A)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,$,ot,pt.__webglTexture,J),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(N,A,G){if(n.bindRenderbuffer(n.RENDERBUFFER,N),A.depthBuffer){let $=A.depthTexture,ot=$&&$.isDepthTexture?$.type:null,J=b(A.stencilBuffer,ot),It=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=Vt(A);ht(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,J,A.width,A.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,J,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,J,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,N)}else{let $=A.textures;for(let ot=0;ot<$.length;ot++){let J=$[ot],It=r.convert(J.format,J.colorSpace),lt=r.convert(J.type),yt=v(J.internalFormat,It,lt,J.colorSpace),At=Vt(A);G&&ht(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,At,yt,A.width,A.height):ht(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At,yt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,yt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Z(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=i.get(A.depthTexture);$.__renderTarget=A,(!$.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),P(A.depthTexture,0);let ot=$.__webglTexture,J=Vt(A);if(A.depthTexture.format===pr)ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(A.depthTexture.format===Ir)ht(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function st(N){let A=i.get(N),G=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){let $=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),$){let ot=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,$.removeEventListener("dispose",ot)};$.addEventListener("dispose",ot),A.__depthDisposeCallback=ot}A.__boundDepthTexture=$}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let $=N.texture.mipmaps;$&&$.length>0?Z(A.__webglFramebuffer[0],N):Z(A.__webglFramebuffer,N)}else if(G){A.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[$]),A.__webglDepthbuffer[$]===void 0)A.__webglDepthbuffer[$]=n.createRenderbuffer(),Y(A.__webglDepthbuffer[$],N,!1);else{let ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer[$];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,J)}}else{let $=N.texture.mipmaps;if($&&$.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),Y(A.__webglDepthbuffer,N,!1);else{let ot=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,J)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(N,A,G){let $=i.get(N);A!==void 0&&H($.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&st(N)}function D(N){let A=N.texture,G=i.get(N),$=i.get(A);N.addEventListener("dispose",I);let ot=N.textures,J=N.isWebGLCubeRenderTarget===!0,It=ot.length>1;if(It||($.__webglTexture===void 0&&($.__webglTexture=n.createTexture()),$.__version=A.version,a.memory.textures++),J){G.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[lt]=[];for(let yt=0;yt<A.mipmaps.length;yt++)G.__webglFramebuffer[lt][yt]=n.createFramebuffer()}else G.__webglFramebuffer[lt]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let lt=0;lt<A.mipmaps.length;lt++)G.__webglFramebuffer[lt]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(It)for(let lt=0,yt=ot.length;lt<yt;lt++){let At=i.get(ot[lt]);At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&ht(N)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let lt=0;lt<ot.length;lt++){let yt=ot[lt];G.__webglColorRenderbuffer[lt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[lt]);let At=r.convert(yt.format,yt.colorSpace),pt=r.convert(yt.type),St=v(yt.internalFormat,At,pt,yt.colorSpace,N.isXRRenderTarget===!0),zt=Vt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,St,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+lt,n.RENDERBUFFER,G.__webglColorRenderbuffer[lt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Y(G.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){e.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),et(n.TEXTURE_CUBE_MAP,A);for(let lt=0;lt<6;lt++)if(A.mipmaps&&A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)H(G.__webglFramebuffer[lt][yt],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,yt);else H(G.__webglFramebuffer[lt],N,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(A)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let lt=0,yt=ot.length;lt<yt;lt++){let At=ot[lt],pt=i.get(At),St=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(St=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(St,pt.__webglTexture),et(St,At),H(G.__webglFramebuffer,N,At,n.COLOR_ATTACHMENT0+lt,St,0),g(At)&&m(St)}e.unbindTexture()}else{let lt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(lt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(lt,$.__webglTexture),et(lt,A),A.mipmaps&&A.mipmaps.length>0)for(let yt=0;yt<A.mipmaps.length;yt++)H(G.__webglFramebuffer[yt],N,A,n.COLOR_ATTACHMENT0,lt,yt);else H(G.__webglFramebuffer,N,A,n.COLOR_ATTACHMENT0,lt,0);g(A)&&m(lt),e.unbindTexture()}N.depthBuffer&&st(N)}function ft(N){let A=N.textures;for(let G=0,$=A.length;G<$;G++){let ot=A[G];if(g(ot)){let J=y(N),It=i.get(ot).__webglTexture;e.bindTexture(J,It),m(J),e.unbindTexture()}}}let nt=[],ct=[];function ut(N){if(N.samples>0){if(ht(N)===!1){let A=N.textures,G=N.width,$=N.height,ot=n.COLOR_BUFFER_BIT,J=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(N),lt=A.length>1;if(lt)for(let At=0;At<A.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer);let yt=N.texture.mipmaps;yt&&yt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let At=0;At<A.length;At++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),lt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let pt=i.get(A[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,pt,0)}n.blitFramebuffer(0,0,G,$,0,0,G,$,ot,n.NEAREST),c===!0&&(nt.length=0,ct.length=0,nt.push(n.COLOR_ATTACHMENT0+At),N.depthBuffer&&N.resolveDepthBuffer===!1&&(nt.push(J),ct.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ct)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),lt)for(let At=0;At<A.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,It.__webglColorRenderbuffer[At]);let pt=i.get(A[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let A=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Vt(N){return Math.min(s.maxSamples,N.samples)}function ht(N){let A=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function vt(N){let A=a.render.frame;h.get(N)!==A&&(h.set(N,A),N.update())}function Et(N,A){let G=N.colorSpace,$=N.format,ot=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||G!==bs&&G!==Oi&&(se.getTransfer(G)===de?($!==Ln||ot!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),A}function Lt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=B,this.setTexture2D=P,this.setTexture2DArray=C,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=_t,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ft,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ht}function Jx(n,t){function e(i,s=Oi){let r,a=se.getTransfer(s);if(i===Pn)return n.UNSIGNED_BYTE;if(i===hc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===uc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ih)return n.BYTE;if(i===sh)return n.SHORT;if(i===Cr)return n.UNSIGNED_SHORT;if(i===lc)return n.INT;if(i===rs)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===mi)return n.HALF_FLOAT;if(i===ah)return n.ALPHA;if(i===ch)return n.RGB;if(i===Ln)return n.RGBA;if(i===pr)return n.DEPTH_COMPONENT;if(i===Ir)return n.DEPTH_STENCIL;if(i===fc)return n.RED;if(i===dc)return n.RED_INTEGER;if(i===lh)return n.RG;if(i===pc)return n.RG_INTEGER;if(i===mc)return n.RGBA_INTEGER;if(i===Ro||i===Io||i===Po||i===Lo)if(a===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===gc||i===xc||i===_c||i===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===bc||i===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===bc)return a===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Mc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Sc||i===wc||i===Tc||i===Ec||i===Ac||i===Cc||i===Rc||i===Ic||i===Pc||i===Lc||i===Dc||i===Uc||i===Nc||i===Fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Cc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Fc)return a===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===Oc||i===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bc)return a===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===Vc||i===Gc||i===Hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var $x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`,Ph=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:$x,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lh=class extends Li{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new Ph,m={},y=e.getContextAttributes(),v=null,b=null,M=[],w=[],I=new Rt,R=null,_=new Ve;_.viewport=new Qt;let S=new Ve;S.viewport=new Qt;let U=[_,S],B=new Ka,E=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let rt=M[tt];return rt===void 0&&(rt=new vr,M[tt]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(tt){let rt=M[tt];return rt===void 0&&(rt=new vr,M[tt]=rt),rt.getGripSpace()},this.getHand=function(tt){let rt=M[tt];return rt===void 0&&(rt=new vr,M[tt]=rt),rt.getHandSpace()};function P(tt){let rt=w.indexOf(tt.inputSource);if(rt===-1)return;let H=M[rt];H!==void 0&&(H.update(tt.inputSource,tt.frame,l||a),H.dispatchEvent({type:tt.type,data:tt.inputSource}))}function C(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",O);for(let tt=0;tt<M.length;tt++){let rt=w[tt];rt!==null&&(w[tt]=null,M[tt].disconnect(rt))}E=null,T=null,g.reset();for(let tt in m)delete m[tt];t.setRenderTarget(v),u=null,d=null,f=null,s=null,b=null,Tt.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",C),s.addEventListener("inputsourceschange",O),y.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,Y=null,Z=null;y.depth&&(Z=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=y.stencil?Ir:pr,Y=y.stencil?Rr:rs);let st={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(st),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:Ln,type:Pn,depthTexture:new Rs(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let H={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),b=new gn(u.framebufferWidth,u.framebufferHeight,{format:Ln,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Tt.setContext(s),Tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function O(tt){for(let rt=0;rt<tt.removed.length;rt++){let H=tt.removed[rt],Y=w.indexOf(H);Y>=0&&(w[Y]=null,M[Y].disconnect(H))}for(let rt=0;rt<tt.added.length;rt++){let H=tt.added[rt],Y=w.indexOf(H);if(Y===-1){for(let st=0;st<M.length;st++)if(st>=w.length){w.push(H),Y=st;break}else if(w[st]===null){w[st]=H,Y=st;break}if(Y===-1)break}let Z=M[Y];Z&&Z.connect(H)}}let F=new k,z=new k;function q(tt,rt,H){F.setFromMatrixPosition(rt.matrixWorld),z.setFromMatrixPosition(H.matrixWorld);let Y=F.distanceTo(z),Z=rt.projectionMatrix.elements,st=H.projectionMatrix.elements,_t=Z[14]/(Z[10]-1),D=Z[14]/(Z[10]+1),ft=(Z[9]+1)/Z[5],nt=(Z[9]-1)/Z[5],ct=(Z[8]-1)/Z[0],ut=(st[8]+1)/st[0],Vt=_t*ct,ht=_t*ut,vt=Y/(-ct+ut),Et=vt*-ct;if(rt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Et),tt.translateZ(vt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),Z[10]===-1)tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Lt=_t+vt,N=D+vt,A=Vt-Et,G=ht+(Y-Et),$=ft*D/N*Lt,ot=nt*D/N*Lt;tt.projectionMatrix.makePerspective(A,G,$,ot,Lt,N),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function K(tt,rt){rt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(rt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let rt=tt.near,H=tt.far;g.texture!==null&&(g.depthNear>0&&(rt=g.depthNear),g.depthFar>0&&(H=g.depthFar)),B.near=S.near=_.near=rt,B.far=S.far=_.far=H,(E!==B.near||T!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),E=B.near,T=B.far),B.layers.mask=tt.layers.mask|6,_.layers.mask=B.layers.mask&3,S.layers.mask=B.layers.mask&5;let Y=tt.parent,Z=B.cameras;K(B,Y);for(let st=0;st<Z.length;st++)K(Z[st],Y);Z.length===2?q(B,_,S):B.projectionMatrix.copy(_.projectionMatrix),et(tt,B,Y)};function et(tt,rt,H){H===null?tt.matrix.copy(rt.matrixWorld):(tt.matrix.copy(H.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(rt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(rt.projectionMatrix),tt.projectionMatrixInverse.copy(rt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=mr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(tt){c=tt,d!==null&&(d.fixedFoveation=tt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=tt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(tt){return m[tt]};let dt=null;function Dt(tt,rt){if(h=rt.getViewerPose(l||a),p=rt,h!==null){let H=h.views;u!==null&&(t.setRenderTargetFramebuffer(b,u.framebuffer),t.setRenderTarget(b));let Y=!1;H.length!==B.cameras.length&&(B.cameras.length=0,Y=!0);for(let D=0;D<H.length;D++){let ft=H[D],nt=null;if(u!==null)nt=u.getViewport(ft);else{let ut=f.getViewSubImage(d,ft);nt=ut.viewport,D===0&&(t.setRenderTargetTextures(b,ut.colorTexture,ut.depthStencilTexture),t.setRenderTarget(b))}let ct=U[D];ct===void 0&&(ct=new Ve,ct.layers.enable(D),ct.viewport=new Qt,U[D]=ct),ct.matrix.fromArray(ft.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(ft.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(nt.x,nt.y,nt.width,nt.height),D===0&&(B.matrix.copy(ct.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Y===!0&&B.cameras.push(ct)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let D=f.getDepthInformation(H[0]);D&&D.isValid&&D.texture&&g.init(D,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),f=i.getBinding();for(let D=0;D<H.length;D++){let ft=H[D].camera;if(ft){let nt=m[ft];nt||(nt=new yo,m[ft]=nt);let ct=f.getCameraImage(ft);nt.sourceTexture=ct}}}}for(let H=0;H<M.length;H++){let Y=w[H],Z=M[H];Y!==null&&Z!==void 0&&Z.update(Y,rt,l||a)}dt&&dt(tt,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Tt=new ud;Tt.setAnimationLoop(Dt),this.setAnimationLoop=function(tt){dt=tt},this.dispose=function(){}}},Bs=new xn,Kx=new Jt;function Qx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ph(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&u(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,v):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),v=y.envMap,b=y.envMapRotation;v&&(g.envMap.value=v,Bs.copy(b),Bs.x*=-1,Bs.y*=-1,Bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Bs.y*=-1,Bs.z*=-1),g.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(Bs)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=v*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,y){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t_(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){let b=v.program;i.uniformBlockBinding(y,b)}function l(y,v){let b=s[y.id];b===void 0&&(p(y),b=h(y),s[y.id]=b,y.addEventListener("dispose",g));let M=v.program;i.updateUBOMapping(y,M);let w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){let v=f();y.__bindingPointIndex=v;let b=n.createBuffer(),M=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,M,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,b),b}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=s[y.id],b=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,I=b.length;w<I;w++){let R=Array.isArray(b[w])?b[w]:[b[w]];for(let _=0,S=R.length;_<S;_++){let U=R[_];if(u(U,w,_,M)===!0){let B=U.__offset,E=Array.isArray(U.value)?U.value:[U.value],T=0;for(let P=0;P<E.length;P++){let C=E[P],O=x(C);typeof C=="number"||typeof C=="boolean"?(U.__data[0]=C,n.bufferSubData(n.UNIFORM_BUFFER,B+T,U.__data)):C.isMatrix3?(U.__data[0]=C.elements[0],U.__data[1]=C.elements[1],U.__data[2]=C.elements[2],U.__data[3]=0,U.__data[4]=C.elements[3],U.__data[5]=C.elements[4],U.__data[6]=C.elements[5],U.__data[7]=0,U.__data[8]=C.elements[6],U.__data[9]=C.elements[7],U.__data[10]=C.elements[8],U.__data[11]=0):(C.toArray(U.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,v,b,M){let w=y.value,I=v+"_"+b;if(M[I]===void 0)return typeof w=="number"||typeof w=="boolean"?M[I]=w:M[I]=w.clone(),!0;{let R=M[I];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return M[I]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function p(y){let v=y.uniforms,b=0,M=16;for(let I=0,R=v.length;I<R;I++){let _=Array.isArray(v[I])?v[I]:[v[I]];for(let S=0,U=_.length;S<U;S++){let B=_[S],E=Array.isArray(B.value)?B.value:[B.value];for(let T=0,P=E.length;T<P;T++){let C=E[T],O=x(C),F=b%M,z=F%O.boundary,q=F+z;b+=z,q!==0&&M-q<O.storage&&(b+=M-q),B.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=O.storage}}}let w=b%M;return w>0&&(b+=M-w),y.__size=b,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function g(y){let v=y.target;v.removeEventListener("dispose",g);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:m}}var jc=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,M=!1;this._outputColorSpace=Je;let w=0,I=0,R=null,_=-1,S=null,U=new Qt,B=new Qt,E=null,T=new Bt(0),P=0,C=e.width,O=e.height,F=1,z=null,q=null,K=new Qt(0,0,C,O),et=new Qt(0,0,C,O),dt=!1,Dt=new Mr,Tt=!1,tt=!1,rt=new Jt,H=new k,Y=new Qt,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function _t(){return R===null?F:1}let D=i;function ft(L,W){return e.getContext(L,W)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){let W="webgl2";if(D=ft(W,L),D===null)throw ft(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let nt,ct,ut,Vt,ht,vt,Et,Lt,N,A,G,$,ot,J,It,lt,yt,At,pt,St,zt,Nt,Mt,Ht;function V(){nt=new _g(D),nt.init(),Nt=new Jx(D,nt),ct=new ug(D,nt,t,Nt),ut=new Yx(D,nt),ct.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Vt=new bg(D),ht=new Ux,vt=new Zx(D,nt,ut,ht,ct,Nt,Vt),Et=new dg(b),Lt=new xg(b),N=new Am(D),Mt=new lg(D,N),A=new vg(D,N,Vt,Mt),G=new Sg(D,A,N,Vt),pt=new Mg(D,ct,vt),lt=new fg(ht),$=new Dx(b,Et,Lt,nt,ct,Mt,lt),ot=new Qx(b,ht),J=new Fx,It=new Gx(nt),At=new cg(b,Et,Lt,ut,G,u,c),yt=new Xx(b,G,ct),Ht=new t_(D,Vt,ct,ut),St=new hg(D,nt,Vt),zt=new yg(D,nt,Vt),Vt.programs=$.programs,b.capabilities=ct,b.extensions=nt,b.properties=ht,b.renderLists=J,b.shadowMap=yt,b.state=ut,b.info=Vt}V();let gt=new Lh(b,D);this.xr=gt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let L=nt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=nt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(C,O,!1))},this.getSize=function(L){return L.set(C,O)},this.setSize=function(L,W,j=!0){if(gt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=L,O=W,e.width=Math.floor(L*F),e.height=Math.floor(W*F),j===!0&&(e.style.width=L+"px",e.style.height=W+"px"),this.setViewport(0,0,L,W)},this.getDrawingBufferSize=function(L){return L.set(C*F,O*F).floor()},this.setDrawingBufferSize=function(L,W,j){C=L,O=W,F=j,e.width=Math.floor(L*j),e.height=Math.floor(W*j),this.setViewport(0,0,L,W)},this.getCurrentViewport=function(L){return L.copy(U)},this.getViewport=function(L){return L.copy(K)},this.setViewport=function(L,W,j,Q){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,W,j,Q),ut.viewport(U.copy(K).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(et)},this.setScissor=function(L,W,j,Q){L.isVector4?et.set(L.x,L.y,L.z,L.w):et.set(L,W,j,Q),ut.scissor(B.copy(et).multiplyScalar(F).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(L){ut.setScissorTest(dt=L)},this.setOpaqueSort=function(L){z=L},this.setTransparentSort=function(L){q=L},this.getClearColor=function(L){return L.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor(...arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha(...arguments)},this.clear=function(L=!0,W=!0,j=!0){let Q=0;if(L){let X=!1;if(R!==null){let xt=R.texture.format;X=xt===mc||xt===pc||xt===dc}if(X){let xt=R.texture.type,Pt=xt===Pn||xt===rs||xt===Cr||xt===Rr||xt===hc||xt===uc,kt=At.getClearColor(),Ft=At.getClearAlpha(),Yt=kt.r,Zt=kt.g,Wt=kt.b;Pt?(p[0]=Yt,p[1]=Zt,p[2]=Wt,p[3]=Ft,D.clearBufferuiv(D.COLOR,0,p)):(x[0]=Yt,x[1]=Zt,x[2]=Wt,x[3]=Ft,D.clearBufferiv(D.COLOR,0,x))}else Q|=D.COLOR_BUFFER_BIT}W&&(Q|=D.DEPTH_BUFFER_BIT),j&&(Q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),At.dispose(),J.dispose(),It.dispose(),ht.dispose(),Et.dispose(),Lt.dispose(),G.dispose(),Mt.dispose(),Ht.dispose(),$.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",ze),gt.removeEventListener("sessionend",vi),Zn.stop()};function bt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let L=Vt.autoReset,W=yt.enabled,j=yt.autoUpdate,Q=yt.needsUpdate,X=yt.type;V(),Vt.autoReset=L,yt.enabled=W,yt.autoUpdate=j,yt.needsUpdate=Q,yt.type=X}function mt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function at(L){let W=L.target;W.removeEventListener("dispose",at),Ot(W)}function Ot(L){qt(L),ht.remove(L)}function qt(L){let W=ht.get(L).programs;W!==void 0&&(W.forEach(function(j){$.releaseProgram(j)}),L.isShaderMaterial&&$.releaseShaderCache(L))}this.renderBufferDirect=function(L,W,j,Q,X,xt){W===null&&(W=Z);let Pt=X.isMesh&&X.matrixWorld.determinant()<0,kt=us(L,W,j,Q,X);ut.setMaterial(Q,Pt);let Ft=j.index,Yt=1;if(Q.wireframe===!0){if(Ft=A.getWireframeAttribute(j),Ft===void 0)return;Yt=2}let Zt=j.drawRange,Wt=j.attributes.position,ie=Zt.start*Yt,ge=(Zt.start+Zt.count)*Yt;xt!==null&&(ie=Math.max(ie,xt.start*Yt),ge=Math.min(ge,(xt.start+xt.count)*Yt)),Ft!==null?(ie=Math.max(ie,0),ge=Math.min(ge,Ft.count)):Wt!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,Wt.count));let Le=ge-ie;if(Le<0||Le===1/0)return;Mt.setup(X,Q,kt,j,Ft);let Me,ve=St;if(Ft!==null&&(Me=N.get(Ft),ve=zt,ve.setIndex(Me)),X.isMesh)Q.wireframe===!0?(ut.setLineWidth(Q.wireframeLinewidth*_t()),ve.setMode(D.LINES)):ve.setMode(D.TRIANGLES);else if(X.isLine){let Xt=Q.linewidth;Xt===void 0&&(Xt=1),ut.setLineWidth(Xt*_t()),X.isLineSegments?ve.setMode(D.LINES):X.isLineLoop?ve.setMode(D.LINE_LOOP):ve.setMode(D.LINE_STRIP)}else X.isPoints?ve.setMode(D.POINTS):X.isSprite&&ve.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ve.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Xt=X._multiDrawStarts,Ce=X._multiDrawCounts,re=X._multiDrawCount,wn=Ft?N.get(Ft).bytesPerElement:1,Ys=ht.get(Q).currentProgram.getUniforms();for(let Tn=0;Tn<re;Tn++)Ys.setValue(D,"_gl_DrawID",Tn),ve.render(Xt[Tn]/wn,Ce[Tn])}else if(X.isInstancedMesh)ve.renderInstances(ie,Le,X.count);else if(j.isInstancedBufferGeometry){let Xt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ce=Math.min(j.instanceCount,Xt);ve.renderInstances(ie,Le,Ce)}else ve.render(ie,Le)};function Gt(L,W,j){L.transparent===!0&&L.side===Ye&&L.forceSinglePass===!1?(L.side=je,L.needsUpdate=!0,$n(L,W,j),L.side=Cn,L.needsUpdate=!0,$n(L,W,j),L.side=Ye):$n(L,W,j)}this.compile=function(L,W,j=null){j===null&&(j=L),m=It.get(j),m.init(W),v.push(m),j.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),L!==j&&L.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(m.pushLight(X),X.castShadow&&m.pushShadow(X))}),m.setupLights();let Q=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let kt=xt[Pt];Gt(kt,j,X),Q.add(kt)}else Gt(xt,j,X),Q.add(xt)}),m=v.pop(),Q},this.compileAsync=function(L,W,j=null){let Q=this.compile(L,W,j);return new Promise(X=>{function xt(){if(Q.forEach(function(Pt){ht.get(Pt).currentProgram.isReady()&&Q.delete(Pt)}),Q.size===0){X(L);return}setTimeout(xt,10)}nt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let jt=null;function en(L){jt&&jt(L)}function ze(){Zn.stop()}function vi(){Zn.start()}let Zn=new ud;Zn.setAnimationLoop(en),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(L){jt=L,gt.setAnimationLoop(L),L===null?Zn.stop():Zn.start()},gt.addEventListener("sessionstart",ze),gt.addEventListener("sessionend",vi),this.render=function(L,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(W),W=gt.getCamera()),L.isScene===!0&&L.onBeforeRender(b,L,W,R),m=It.get(L,v.length),m.init(W),v.push(m),rt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Dt.setFromProjectionMatrix(rt,ni,W.reversedDepth),tt=this.localClippingEnabled,Tt=lt.init(this.clippingPlanes,tt),g=J.get(L,y.length),g.init(),y.push(g),gt.enabled===!0&&gt.isPresenting===!0){let xt=b.xr.getDepthSensingMesh();xt!==null&&yi(xt,W,-1/0,b.sortObjects)}yi(L,W,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(z,q),st=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,st&&At.addToRenderList(g,L),this.info.render.frame++,Tt===!0&&lt.beginShadows();let j=m.state.shadowsArray;yt.render(j,L,W),Tt===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=g.opaque,X=g.transmissive;if(m.setupLights(),W.isArrayCamera){let xt=W.cameras;if(X.length>0)for(let Pt=0,kt=xt.length;Pt<kt;Pt++){let Ft=xt[Pt];Mi(Q,X,L,Ft)}st&&At.render(L);for(let Pt=0,kt=xt.length;Pt<kt;Pt++){let Ft=xt[Pt];bi(g,L,Ft,Ft.viewport)}}else X.length>0&&Mi(Q,X,L,W),st&&At.render(L),bi(g,L,W);R!==null&&I===0&&(vt.updateMultisampleRenderTarget(R),vt.updateRenderTargetMipmap(R)),L.isScene===!0&&L.onAfterRender(b,L,W),Mt.resetDefaultState(),_=-1,S=null,v.pop(),v.length>0?(m=v[v.length-1],Tt===!0&&lt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function yi(L,W,j,Q){if(L.visible===!1)return;if(L.layers.test(W.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(W);else if(L.isLight)m.pushLight(L),L.castShadow&&m.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||Dt.intersectsSprite(L)){Q&&Y.setFromMatrixPosition(L.matrixWorld).applyMatrix4(rt);let Pt=G.update(L),kt=L.material;kt.visible&&g.push(L,Pt,kt,j,Y.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||Dt.intersectsObject(L))){let Pt=G.update(L),kt=L.material;if(Q&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Y.copy(L.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),Y.copy(Pt.boundingSphere.center)),Y.applyMatrix4(L.matrixWorld).applyMatrix4(rt)),Array.isArray(kt)){let Ft=Pt.groups;for(let Yt=0,Zt=Ft.length;Yt<Zt;Yt++){let Wt=Ft[Yt],ie=kt[Wt.materialIndex];ie&&ie.visible&&g.push(L,Pt,ie,j,Y.z,Wt)}}else kt.visible&&g.push(L,Pt,kt,j,Y.z,null)}}let xt=L.children;for(let Pt=0,kt=xt.length;Pt<kt;Pt++)yi(xt[Pt],W,j,Q)}function bi(L,W,j,Q){let X=L.opaque,xt=L.transmissive,Pt=L.transparent;m.setupLightsView(j),Tt===!0&&lt.setGlobalState(b.clippingPlanes,j),Q&&ut.viewport(U.copy(Q)),X.length>0&&Jn(X,W,j),xt.length>0&&Jn(xt,W,j),Pt.length>0&&Jn(Pt,W,j),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Mi(L,W,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Q.id]===void 0&&(m.state.transmissionRenderTarget[Q.id]=new gn(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?mi:Pn,minFilter:ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));let xt=m.state.transmissionRenderTarget[Q.id],Pt=Q.viewport||U;xt.setSize(Pt.z*b.transmissionResolutionScale,Pt.w*b.transmissionResolutionScale);let kt=b.getRenderTarget(),Ft=b.getActiveCubeFace(),Yt=b.getActiveMipmapLevel();b.setRenderTarget(xt),b.getClearColor(T),P=b.getClearAlpha(),P<1&&b.setClearColor(16777215,.5),b.clear(),st&&At.render(j);let Zt=b.toneMapping;b.toneMapping=Bi;let Wt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),m.setupLightsView(Q),Tt===!0&&lt.setGlobalState(b.clippingPlanes,Q),Jn(L,j,Q),vt.updateMultisampleRenderTarget(xt),vt.updateRenderTargetMipmap(xt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let ge=0,Le=W.length;ge<Le;ge++){let Me=W[ge],ve=Me.object,Xt=Me.geometry,Ce=Me.material,re=Me.group;if(Ce.side===Ye&&ve.layers.test(Q.layers)){let wn=Ce.side;Ce.side=je,Ce.needsUpdate=!0,hi(ve,j,Q,Xt,Ce,re),Ce.side=wn,Ce.needsUpdate=!0,ie=!0}}ie===!0&&(vt.updateMultisampleRenderTarget(xt),vt.updateRenderTargetMipmap(xt))}b.setRenderTarget(kt,Ft,Yt),b.setClearColor(T,P),Wt!==void 0&&(Q.viewport=Wt),b.toneMapping=Zt}function Jn(L,W,j){let Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,xt=L.length;X<xt;X++){let Pt=L[X],kt=Pt.object,Ft=Pt.geometry,Yt=Pt.group,Zt=Pt.material;Zt.allowOverride===!0&&Q!==null&&(Zt=Q),kt.layers.test(j.layers)&&hi(kt,W,j,Ft,Zt,Yt)}}function hi(L,W,j,Q,X,xt){L.onBeforeRender(b,W,j,Q,X,xt),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(b,W,j,Q,L,xt),X.transparent===!0&&X.side===Ye&&X.forceSinglePass===!1?(X.side=je,X.needsUpdate=!0,b.renderBufferDirect(j,W,Q,X,L,xt),X.side=Cn,X.needsUpdate=!0,b.renderBufferDirect(j,W,Q,X,L,xt),X.side=Ye):b.renderBufferDirect(j,W,Q,X,L,xt),L.onAfterRender(b,W,j,Q,X,xt)}function $n(L,W,j){W.isScene!==!0&&(W=Z);let Q=ht.get(L),X=m.state.lights,xt=m.state.shadowsArray,Pt=X.state.version,kt=$.getParameters(L,X.state,xt,W,j),Ft=$.getProgramCacheKey(kt),Yt=Q.programs;Q.environment=L.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(L.isMeshStandardMaterial?Lt:Et).get(L.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&L.envMap===null?W.environmentRotation:L.envMapRotation,Yt===void 0&&(L.addEventListener("dispose",at),Yt=new Map,Q.programs=Yt);let Zt=Yt.get(Ft);if(Zt!==void 0){if(Q.currentProgram===Zt&&Q.lightsStateVersion===Pt)return jn(L,kt),Zt}else kt.uniforms=$.getUniforms(L),L.onBeforeCompile(kt,b),Zt=$.acquireProgram(kt,Ft),Yt.set(Ft,Zt),Q.uniforms=kt.uniforms;let Wt=Q.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Wt.clippingPlanes=lt.uniform),jn(L,kt),Q.needsLights=qr(L),Q.lightsStateVersion=Pt,Q.needsLights&&(Wt.ambientLightColor.value=X.state.ambient,Wt.lightProbe.value=X.state.probe,Wt.directionalLights.value=X.state.directional,Wt.directionalLightShadows.value=X.state.directionalShadow,Wt.spotLights.value=X.state.spot,Wt.spotLightShadows.value=X.state.spotShadow,Wt.rectAreaLights.value=X.state.rectArea,Wt.ltc_1.value=X.state.rectAreaLTC1,Wt.ltc_2.value=X.state.rectAreaLTC2,Wt.pointLights.value=X.state.point,Wt.pointLightShadows.value=X.state.pointShadow,Wt.hemisphereLights.value=X.state.hemi,Wt.directionalShadowMap.value=X.state.directionalShadowMap,Wt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Wt.spotShadowMap.value=X.state.spotShadowMap,Wt.spotLightMatrix.value=X.state.spotLightMatrix,Wt.spotLightMap.value=X.state.spotLightMap,Wt.pointShadowMap.value=X.state.pointShadowMap,Wt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Zt,Q.uniformsList=null,Zt}function Si(L){if(L.uniformsList===null){let W=L.currentProgram.getUniforms();L.uniformsList=Dr.seqWithValue(W.seq,L.uniforms)}return L.uniformsList}function jn(L,W){let j=ht.get(L);j.outputColorSpace=W.outputColorSpace,j.batching=W.batching,j.batchingColor=W.batchingColor,j.instancing=W.instancing,j.instancingColor=W.instancingColor,j.instancingMorph=W.instancingMorph,j.skinning=W.skinning,j.morphTargets=W.morphTargets,j.morphNormals=W.morphNormals,j.morphColors=W.morphColors,j.morphTargetsCount=W.morphTargetsCount,j.numClippingPlanes=W.numClippingPlanes,j.numIntersection=W.numClipIntersection,j.vertexAlphas=W.vertexAlphas,j.vertexTangents=W.vertexTangents,j.toneMapping=W.toneMapping}function us(L,W,j,Q,X){W.isScene!==!0&&(W=Z),vt.resetTextureUnits();let xt=W.fog,Pt=Q.isMeshStandardMaterial?W.environment:null,kt=R===null?b.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:bs,Ft=(Q.isMeshStandardMaterial?Lt:Et).get(Q.envMap||Pt),Yt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Zt=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Wt=!!j.morphAttributes.position,ie=!!j.morphAttributes.normal,ge=!!j.morphAttributes.color,Le=Bi;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Le=b.toneMapping);let Me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ve=Me!==void 0?Me.length:0,Xt=ht.get(Q),Ce=m.state.lights;if(Tt===!0&&(tt===!0||L!==S)){let hn=L===S&&Q.id===_;lt.setState(Q,L,hn)}let re=!1;Q.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Ce.state.version||Xt.outputColorSpace!==kt||X.isBatchedMesh&&Xt.batching===!1||!X.isBatchedMesh&&Xt.batching===!0||X.isBatchedMesh&&Xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xt.instancing===!1||!X.isInstancedMesh&&Xt.instancing===!0||X.isSkinnedMesh&&Xt.skinning===!1||!X.isSkinnedMesh&&Xt.skinning===!0||X.isInstancedMesh&&Xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xt.instancingMorph===!1&&X.morphTexture!==null||Xt.envMap!==Ft||Q.fog===!0&&Xt.fog!==xt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==lt.numPlanes||Xt.numIntersection!==lt.numIntersection)||Xt.vertexAlphas!==Yt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Wt||Xt.morphNormals!==ie||Xt.morphColors!==ge||Xt.toneMapping!==Le||Xt.morphTargetsCount!==ve)&&(re=!0):(re=!0,Xt.__version=Q.version);let wn=Xt.currentProgram;re===!0&&(wn=$n(Q,W,X));let Ys=!1,Tn=!1,Yr=!1,Re=wn.getUniforms(),Fn=Xt.uniforms;if(ut.useProgram(wn.program)&&(Ys=!0,Tn=!0,Yr=!0),Q.id!==_&&(_=Q.id,Tn=!0),Ys||S!==L){ut.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Re.setValue(D,"projectionMatrix",L.projectionMatrix),Re.setValue(D,"viewMatrix",L.matrixWorldInverse);let pn=Re.map.cameraPosition;pn!==void 0&&pn.setValue(D,H.setFromMatrixPosition(L.matrixWorld)),ct.logarithmicDepthBuffer&&Re.setValue(D,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Re.setValue(D,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Tn=!0,Yr=!0)}if(X.isSkinnedMesh){Re.setOptional(D,X,"bindMatrix"),Re.setOptional(D,X,"bindMatrixInverse");let hn=X.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Re.setValue(D,"boneTexture",hn.boneTexture,vt))}X.isBatchedMesh&&(Re.setOptional(D,X,"batchingTexture"),Re.setValue(D,"batchingTexture",X._matricesTexture,vt),Re.setOptional(D,X,"batchingIdTexture"),Re.setValue(D,"batchingIdTexture",X._indirectTexture,vt),Re.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Re.setValue(D,"batchingColorTexture",X._colorsTexture,vt));let Bn=j.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&pt.update(X,j,wn),(Tn||Xt.receiveShadow!==X.receiveShadow)&&(Xt.receiveShadow=X.receiveShadow,Re.setValue(D,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(Fn.envMap.value=Ft,Fn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(Fn.envMapIntensity.value=W.environmentIntensity),Tn&&(Re.setValue(D,"toneMappingExposure",b.toneMappingExposure),Xt.needsLights&&fs(Fn,Yr),xt&&Q.fog===!0&&ot.refreshFogUniforms(Fn,xt),ot.refreshMaterialUniforms(Fn,Q,F,O,m.state.transmissionRenderTarget[L.id]),Dr.upload(D,Si(Xt),Fn,vt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Dr.upload(D,Si(Xt),Fn,vt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Re.setValue(D,"center",X.center),Re.setValue(D,"modelViewMatrix",X.modelViewMatrix),Re.setValue(D,"normalMatrix",X.normalMatrix),Re.setValue(D,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let hn=Q.uniformsGroups;for(let pn=0,hl=hn.length;pn<hl;pn++){let ds=hn[pn];Ht.update(ds,wn),Ht.bind(ds,wn)}}return wn}function fs(L,W){L.ambientLightColor.needsUpdate=W,L.lightProbe.needsUpdate=W,L.directionalLights.needsUpdate=W,L.directionalLightShadows.needsUpdate=W,L.pointLights.needsUpdate=W,L.pointLightShadows.needsUpdate=W,L.spotLights.needsUpdate=W,L.spotLightShadows.needsUpdate=W,L.rectAreaLights.needsUpdate=W,L.hemisphereLights.needsUpdate=W}function qr(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(L,W,j){let Q=ht.get(L);Q.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),ht.get(L.texture).__webglTexture=W,ht.get(L.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:j,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,W){let j=ht.get(L);j.__webglFramebuffer=W,j.__useDefaultFramebuffer=W===void 0};let ll=D.createFramebuffer();this.setRenderTarget=function(L,W=0,j=0){R=L,w=W,I=j;let Q=!0,X=null,xt=!1,Pt=!1;if(L){let Ft=ht.get(L);if(Ft.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),Q=!1;else if(Ft.__webglFramebuffer===void 0)vt.setupRenderTarget(L);else if(Ft.__hasExternalTextures)vt.rebindTextures(L,ht.get(L.texture).__webglTexture,ht.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Wt=L.depthTexture;if(Ft.__boundDepthTexture!==Wt){if(Wt!==null&&ht.has(Wt)&&(L.width!==Wt.image.width||L.height!==Wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer(L)}}let Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Pt=!0);let Zt=ht.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Zt[W])?X=Zt[W][j]:X=Zt[W],xt=!0):L.samples>0&&vt.useMultisampledRTT(L)===!1?X=ht.get(L).__webglMultisampledFramebuffer:Array.isArray(Zt)?X=Zt[j]:X=Zt,U.copy(L.viewport),B.copy(L.scissor),E=L.scissorTest}else U.copy(K).multiplyScalar(F).floor(),B.copy(et).multiplyScalar(F).floor(),E=dt;if(j!==0&&(X=ll),ut.bindFramebuffer(D.FRAMEBUFFER,X)&&Q&&ut.drawBuffers(L,X),ut.viewport(U),ut.scissor(B),ut.setScissorTest(E),xt){let Ft=ht.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ft.__webglTexture,j)}else if(Pt){let Ft=W;for(let Yt=0;Yt<L.textures.length;Yt++){let Zt=ht.get(L.textures[Yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Yt,Zt.__webglTexture,j,Ft)}}else if(L!==null&&j!==0){let Ft=ht.get(L.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ft.__webglTexture,j)}_=-1},this.readRenderTargetPixels=function(L,W,j,Q,X,xt,Pt,kt=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ft=Ft[Pt]),Ft){ut.bindFramebuffer(D.FRAMEBUFFER,Ft);try{let Yt=L.textures[kt],Zt=Yt.format,Wt=Yt.type;if(!ct.textureFormatReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=L.width-Q&&j>=0&&j<=L.height-X&&(L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+kt),D.readPixels(W,j,Q,X,Nt.convert(Zt),Nt.convert(Wt),xt))}finally{let Yt=R!==null?ht.get(R).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(L,W,j,Q,X,xt,Pt,kt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=ht.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Pt!==void 0&&(Ft=Ft[Pt]),Ft)if(W>=0&&W<=L.width-Q&&j>=0&&j<=L.height-X){ut.bindFramebuffer(D.FRAMEBUFFER,Ft);let Yt=L.textures[kt],Zt=Yt.format,Wt=Yt.type;if(!ct.textureFormatReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.bufferData(D.PIXEL_PACK_BUFFER,xt.byteLength,D.STREAM_READ),L.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+kt),D.readPixels(W,j,Q,X,Nt.convert(Zt),Nt.convert(Wt),0);let ge=R!==null?ht.get(R).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,ge);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Of(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,ie),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,xt),D.deleteBuffer(ie),D.deleteSync(Le),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,W=null,j=0){let Q=Math.pow(2,-j),X=Math.floor(L.image.width*Q),xt=Math.floor(L.image.height*Q),Pt=W!==null?W.x:0,kt=W!==null?W.y:0;vt.setTexture2D(L,0),D.copyTexSubImage2D(D.TEXTURE_2D,j,0,0,Pt,kt,X,xt),ut.unbindTexture()};let Xo=D.createFramebuffer(),qo=D.createFramebuffer();this.copyTextureToTexture=function(L,W,j=null,Q=null,X=0,xt=null){xt===null&&(X!==0?(gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xt=X,X=0):xt=0);let Pt,kt,Ft,Yt,Zt,Wt,ie,ge,Le,Me=L.isCompressedTexture?L.mipmaps[xt]:L.image;if(j!==null)Pt=j.max.x-j.min.x,kt=j.max.y-j.min.y,Ft=j.isBox3?j.max.z-j.min.z:1,Yt=j.min.x,Zt=j.min.y,Wt=j.isBox3?j.min.z:0;else{let Bn=Math.pow(2,-X);Pt=Math.floor(Me.width*Bn),kt=Math.floor(Me.height*Bn),L.isDataArrayTexture?Ft=Me.depth:L.isData3DTexture?Ft=Math.floor(Me.depth*Bn):Ft=1,Yt=0,Zt=0,Wt=0}Q!==null?(ie=Q.x,ge=Q.y,Le=Q.z):(ie=0,ge=0,Le=0);let ve=Nt.convert(W.format),Xt=Nt.convert(W.type),Ce;W.isData3DTexture?(vt.setTexture3D(W,0),Ce=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(vt.setTexture2DArray(W,0),Ce=D.TEXTURE_2D_ARRAY):(vt.setTexture2D(W,0),Ce=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let re=D.getParameter(D.UNPACK_ROW_LENGTH),wn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ys=D.getParameter(D.UNPACK_SKIP_PIXELS),Tn=D.getParameter(D.UNPACK_SKIP_ROWS),Yr=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Yt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Zt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt);let Re=L.isDataArrayTexture||L.isData3DTexture,Fn=W.isDataArrayTexture||W.isData3DTexture;if(L.isDepthTexture){let Bn=ht.get(L),hn=ht.get(W),pn=ht.get(Bn.__renderTarget),hl=ht.get(hn.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,pn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,hl.__webglFramebuffer);for(let ds=0;ds<Ft;ds++)Re&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(L).__webglTexture,X,Wt+ds),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ht.get(W).__webglTexture,xt,Le+ds)),D.blitFramebuffer(Yt,Zt,Pt,kt,ie,ge,Pt,kt,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||ht.has(L)){let Bn=ht.get(L),hn=ht.get(W);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Xo),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,qo);for(let pn=0;pn<Ft;pn++)Re?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Bn.__webglTexture,X,Wt+pn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Bn.__webglTexture,X),Fn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,xt,Le+pn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,xt),X!==0?D.blitFramebuffer(Yt,Zt,Pt,kt,ie,ge,Pt,kt,D.COLOR_BUFFER_BIT,D.NEAREST):Fn?D.copyTexSubImage3D(Ce,xt,ie,ge,Le+pn,Yt,Zt,Pt,kt):D.copyTexSubImage2D(Ce,xt,ie,ge,Yt,Zt,Pt,kt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Fn?L.isDataTexture||L.isData3DTexture?D.texSubImage3D(Ce,xt,ie,ge,Le,Pt,kt,Ft,ve,Xt,Me.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Ce,xt,ie,ge,Le,Pt,kt,Ft,ve,Me.data):D.texSubImage3D(Ce,xt,ie,ge,Le,Pt,kt,Ft,ve,Xt,Me):L.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,xt,ie,ge,Pt,kt,ve,Xt,Me.data):L.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,xt,ie,ge,Me.width,Me.height,ve,Me.data):D.texSubImage2D(D.TEXTURE_2D,xt,ie,ge,Pt,kt,ve,Xt,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,re),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ys),D.pixelStorei(D.UNPACK_SKIP_ROWS,Tn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yr),xt===0&&W.generateMipmaps&&D.generateMipmap(Ce),ut.unbindTexture()},this.initRenderTarget=function(L){ht.get(L).__webglFramebuffer===void 0&&vt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?vt.setTextureCube(L,0):L.isData3DTexture?vt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?vt.setTexture2DArray(L,0):vt.setTexture2D(L,0),ut.unbindTexture()},this.resetState=function(){w=0,I=0,R=null,ut.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}};var No=class n extends Ie{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Ve;let i=this,s=e.color!==void 0?new Bt(e.color):new Bt(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,c=e.shader||n.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,h=new kn,f=new k,d=new k,u=new k,p=new Jt,x=new k(0,0,-1),g=new Qt,m=new k,y=new k,v=new Qt,b=new Jt,M=this.camera,w=new gn(r,a,{samples:l,type:mi}),I=new Ge({name:c.name!==void 0?c.name:"unspecified",uniforms:qc.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=w.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=b,this.material=I,this.onBeforeRender=function(R,_,S){if(d.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),p.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(p),m.subVectors(d,u),m.dot(f)>0===!0&&this.forceUpdate===!1)return;m.reflect(f).negate(),m.add(d),p.extractRotation(S.matrixWorld),x.set(0,0,-1),x.applyMatrix4(p),x.add(u),y.subVectors(d,x),y.reflect(f).negate(),y.add(d),M.position.copy(m),M.up.set(0,1,0),M.up.applyMatrix4(p),M.up.reflect(f),M.lookAt(y),M.far=S.far,M.updateMatrixWorld(),M.projectionMatrix.copy(S.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(M.projectionMatrix),b.multiply(M.matrixWorldInverse),b.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(M.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let B=M.projectionMatrix;v.x=(Math.sign(g.x)+B.elements[8])/B.elements[0],v.y=(Math.sign(g.y)+B.elements[9])/B.elements[5],v.z=-1,v.w=(1+B.elements[10])/B.elements[14],g.multiplyScalar(2/g.dot(v)),B.elements[2]=g.x,B.elements[6]=g.y,B.elements[10]=g.z+1-o,B.elements[14]=g.w,i.visible=!1;let E=R.getRenderTarget(),T=R.xr.enabled,P=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(w),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(_,M),R.xr.enabled=T,R.shadowMap.autoUpdate=P,R.setRenderTarget(E);let C=S.viewport;C!==void 0&&R.state.viewport(C),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),i.material.dispose()}}};No.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function Nr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new pe,l=0;for(let h=0;h<n.length;++h){let f=n[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[u]===void 0&&(a[u]=[]),a[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=gd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<a[h].length;++x)u.push(a[h][x][d]);let p=gd(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function gd(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ye(a,e,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+f,p,x)}}else a.set(h.array,c);c+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var wt=Math.PI,ae=wt*2,xd=wt/180;function _d(n=351){return()=>(n=1664525*n+1013904223>>>0,n/4294967296)}var Y2=_d();function Uh(n,t=!1){let e=new $e(n);return e.colorSpace=Je,e.wrapS=e.wrapT=dr,e.magFilter=t?on:dn,e.anisotropy=t?1:4,e.needsUpdate=!0,e}function e_(){let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);for(let[i,s]of[[0,1],[.1,.78],[.24,.38],[.55,.09],[1,0]])e.addColorStop(i,"rgba(255,255,255,"+s+")");return t.fillStyle=e,t.fillRect(0,0,128,128),new vo(n)}var vd=["stone","brick","wood","redroof","brass","slate","greenroof","walnut","moss","portal","window","rose","shelf","scope","lift","rug","chip","compass","leaves","autumn","pine","pink","daisy","ivy","grass","fungi","fruit","lime","bay","cobble","banner","horology","dial","clay","quaywall","mosaic","indigo","bond","ivory","via","die","chrono","cell","register"],yd=vd,Qc=class{constructor(t,e,i){this.scene=t,this.images=e,this.key=i,this.groups=new Map,this.effects=[],this.track=[],this.mats={},this.maps={},this.halo=e_(),this.r=_d(i.charCodeAt(0)*17+i.length),this.cube=new le,this.bill=new vn}tex(t){return this.maps[t]||(this.maps[t]=Uh(this.images[t])),this.maps[t]}surface(t){let e=String(t);if(this.mats[e])return this.mats[e];let i=vd.indexOf(e),s;if(i<0)s=new cn({vertexColors:!0});else{let r=i>=18&&i<27,a={vertexColors:!0,map:this.tex(t),side:r?Ye:Cn,alphaTest:r?.45:0};["brass","slate","greenroof","walnut","indigo","bond","ivory","via","die","chrono"].includes(t)?s=new Fe({...a,specular:t==="brass"?9793084:4602939,shininess:26}):s=new cn(a),["portal","window","rose","scope","lift","chip","fungi","bay","horology","dial","cell","die","chrono"].includes(t)&&(s.emissiveMap=s.map,s.emissive.setScalar(["rose","scope","chip"].includes(t)?.65:.33))}return this.mats[e]=s}put(t,e,i,s,r,a=1,o=1,c=1,l=[0,0,0],h=[1,1],f=16777215,d=!0){let u=typeof e=="number"?"flat":e;u==="flat"&&(f=e);let p=u+Number(d);this.groups.has(p)||this.groups.set(p,{type:u,casts:d,geos:[]});let x=t.index?t.toNonIndexed():t.clone(),{uv:g,position:m}=x.attributes,y=new Float32Array(m.count*3),v=new Bt(f);for(let b=0;b<m.count;b++)y[b*3]=v.r,y[b*3+1]=v.g,y[b*3+2]=v.b,g.setXY(b,g.getX(b)*h[0],g.getY(b)*h[1]);x.setAttribute("color",new ye(y,3)),x.scale(a,o,c),x.applyMatrix4(new Jt().makeRotationFromEuler(new xn(...l,"YXZ"))),x.translate(i,s,r),this.groups.get(p).geos.push(x)}box(t,e,i,s,r,a,o,c=[0,0,0],l=[1,1],h=16777215,f=!0){this.put(this.cube,o,t,e,i,s,r,a,c,l,h,f)}panel(t,e,i,s,r,a,o=[0,0,0],c=[1,1],l=16777215,h=!1){this.put(this.bill,a,t,e,i,s,r,1,o,c,l,h)}floor(t,e,i,s,r,a=1,o=1,c=0,l=16777215){this.panel(t,c,e,i,s,r,[-wt/2,0,0],[a,o],l)}cyl(t,e,i,s,r,a,o=s,c=12,l=[0,0,0],h=!0){this.put(new Rn(o,s,r,c),a,t,e,i,1,1,1,l,[1,1],16777215,h)}hoop(t,e,i,s,r,a,o=0,c=0,l=ae){this.put(new ai(s,r,6,Math.max(16,Math.ceil(l*6)),l),a,t,e,i,1,1,1,[o,c,0])}beam(t,e,i,s){let r=new k(...t),a=new k(...e),o=a.clone().sub(r),c=new Rn(i,i*1.1,o.length(),7);c.applyQuaternion(new ii().setFromUnitVectors(new k(0,1,0),o.normalize()));let l=r.lerp(a,.5);this.put(c,s,l.x,l.y,l.z)}mesh(t,e,i,s,r,a=!1){let o=new Ie(t,e);return o.position.set(i,s,r),o.castShadow=a,o.receiveShadow=a,this.scene.add(o),o}glow(t,e,i,s,r,a=.6){let o=new Es(new ts({map:this.halo,color:s,transparent:!0,depthWrite:!1,blending:Gn,opacity:a,fog:!1}));return o.position.set(t,e,i),o.scale.set(r,r,1),this.scene.add(o),this.effects.push(c=>o.material.opacity=a*(.94+.06*Math.sin(4*c+t*9))),o}contact(t,e,i,s,r,a=.64){let o=this.mesh(this.bill,new Oe({map:this.halo,transparent:!0,color:1444628,depthWrite:!1,opacity:a}),t,e+.018,i);return o.scale.set(s,r,1),o.rotation.x=-wt/2,o}lamp(t,e,i,s,r,a,o=.07){let c=new wo(s,r,a,1.65);return c.position.set(t,e,i),this.scene.add(c),this.effects.push(l=>c.intensity=r*(1+o*Math.sin(2*l+t*8)+o*.38*Math.cos(6*l))),c}luminous(t,e,i,s,r,a=1.4){return this.mesh(t,new Oe({color:new Bt(r).multiplyScalar(a)}),e,i,s)}finish(){for(let{type:t,geos:e,casts:i}of this.groups.values()){let s=this.mesh(Nr(e,!1),this.surface(t),0,0,0,i);s.receiveShadow=!0,s.name=t;for(let r of e)r.dispose()}return this.groups.clear(),this}dispose(){let t=new Set([this.halo,this.bill,this.cube,...Object.values(this.maps),...this.track]);this.scene.traverse(e=>{e.geometry&&t.add(e.geometry),e.material&&t.add(e.material),e.shadow&&e.shadow.dispose()}),t.forEach(e=>e.dispose())}};var Fr=14788180,Fo=2636100,zs=9658415,tl=class extends Qc{plant(t,e,i,s,r="leaves",a=!0){let o=a?3:1;for(let c=0;c<o;c++)this.panel(t,e+c*s*.045,i+c*.035,s,s*.94,r,[-.18-c*.22,(c===1?-1:c===2?1:0)+this.r()*.2-.1,0],[1,1],16777215,!0)}tree(t,e,i,s="leaves",r=0){this.cyl(t,r+i*.29,e,i*.067,i*.6,"wood",i*.035,9);for(let a=0;a<8;a++){let o=a*2.4,c=a/8,l=Math.cos(o)*i*c*.42,h=Math.sin(o)*i*c*.39,f=r+i*(.93-c*.38);this.beam([t,r+i*.31,e],[t+l,f,e+h],i*.03,5453611),this.plant(t+l,f,e+h,i*(.54+this.r()*.25),s)}r>=0&&this.contact(t,r,e,i*.88,i*.74)}pot(t,e,i=.8,s="pink",r=0){this.cyl(t,r+i*.26,e,i*.22,i*.52,11031089,i*.35),this.cyl(t,r+i*.49,e,i*.37,i*.1,16759153),this.plant(t,r+i*.78,e,i*1.22,s),r<.1&&this.contact(t,r,e,i*1.7,i)}lantern(t,e,i,s=1,r=0,a=!1){if(r){this.cyl(t,e+r*.5,i,.056*s,r,Fo);for(let[o,c]of[[.09,.21],[.27,.13],[r-.19,.095]])this.cyl(t,e+o,i,c*s,.13,zs);e+=r}this.cyl(t,e,i,.23*s,.11*s,Fo,.17*s,6),this.cyl(t,e+.51*s,i,.33*s,.25*s,Fo,.07*s,6),this.cyl(t,e+.66*s,i,.065*s,.18*s,Fr,.025*s),this.luminous(new Rn(.18*s,.125*s,.38*s,6),t,e+.22*s,i,16759880,3.6);for(let o=0;o<6;o++){let c=o*wt/3;this.cyl(t+Math.cos(c)*.17*s,e+.22*s,i+Math.sin(c)*.17*s,.017*s,.39*s,zs,.017*s,5)}this.glow(t,e+.2*s,i+.21*s,16755506,2.25*s,.88),a&&this.lamp(t,e+.18*s,i+.4*s,16750656,5.9*s,4.3*s)}column(t,e,i=5,s=.42,r="brick",a=0){this.cyl(t,a+i/2,e,s,i,r,s*.89,12);for(let[o,c,l,h]of[[.17,1.55,.34,r],[.38,1.37,.1,Fr],[.51,1.17,.13,r],[i-.41,1.23,.13,Fr],[i-.18,1.57,.31,r]])this.cyl(t,a+o,e,s*c,l,h,s*c,12)}rail(t,e,i,s=0,r=!1,a=.78){let o=Math.max(1,Math.round((e-t)/1.8)),c=(e-t)/o,l=r?"wood":"brick";for(let h=0;h<=o;h++){let f=t+h*c;if(this.box(f,s+a*.55,i,.27,1.1*a,.26,l),this.box(f,s+a*1.16,i,.35,.087,.34,Fr),h===o)break;if(r)this.beam([f,s+.08,i],[f+c,s+a*.77,i],.044,zs),this.beam([f,s+a*.77,i],[f+c,s+.08,i],.044,zs);else for(let d=1;d<5;d++)this.cyl(f+c*d/5,s+a*.5,i,.068,a*.86,l,.052,7)}this.box((t+e)*.5,s+a*.88,i,e-t,.13,.18,l,[0,0,0],[o,1]),this.box((t+e)*.5,s+.07,i,e-t,.15,.24,l,[0,0,0],[o,1])}barrel(t,e,i=1,s=0){this.cyl(t,s+.43*i,e,.38*i,.86*i,"wood",.38*i);for(let r of[.1,.67,.84])this.cyl(t,s+r*i,e,.393*i,.054*i,Fo);this.cyl(t,s+.878*i,e,.334*i,.025,"wood"),this.contact(t,s,e,1.6*i,1.1*i)}stalls(t,e,i=!0){let s=i?1342849:12535848;this.box(t,.45,e,2.65,.9,1,"wood"),this.box(t,.937,e,2.82,.11,1.14,zs);for(let r of[-1,1])this.cyl(t+r*1.21,1.57,e-.25,.071,3.14,"wood");for(let r=0;r<9;r++){let a=t+(r-4)*.348,o=r%2?16771496:s;this.box(a,2.68,e,.35,.072,1.92,o,[.43,0,0]),this.box(a,2.17,e+.87,.35,.31,.062,o),this.cyl(a,2.024,e+.87,.177,.064,o,.177,12,[wt*.5,0,0])}for(let r=-1;r<=1;r++)this.plant(t+r*.72,1.24,e+.13,.81,r===0?"daisy":"fruit",!1);this.lantern(t-1.22,1.31,e+.36,.72)}arch(t,e,i,s,r="brick"){for(let a=0;a<19;a++){let o=(a+.5)*wt/19;this.box(t+Math.cos(o)*s,e+Math.sin(o)*s,i,a===9?.4:.28,s*.163,.36,r,[0,0,o])}this.hoop(t,e,i+.19,s-.13,.037,Fr,0,0,wt)}cog(t,e,i,s,r=.26,a=12683066){let o=new Ii;o.position.set(t,e,i),this.scene.add(o);let c=new Fe({vertexColors:!0,specular:15184744,shininess:33}),l=[];function h(u,p=0,x=0,g=0,m=a){u.rotateZ(p),u.translate(Math.cos(p)*x,Math.sin(p)*x,g);let{count:y}=u.attributes.position,v=new Float32Array(y*3),b=new Bt(m);for(let M=0;M<y;M++)b.toArray(v,M*3);u.setAttribute("color",new ye(v,3)),l.push(u.index?u.toNonIndexed():u)}let f=(u,p,x,g)=>h(new Rn(u*s,u*s,p*s,12).rotateX(wt/2),0,0,x*s,g);h(new ai(s*.86,s*.116,6,40)),h(new ai(s*.78,s*.026,5,40),0,0,s*.087,16764795),f(.234,.26,0,a),f(.183,.044,.141,16764803),f(.147,.038,.169,1389636),f(.066,.044,.194,5611417);for(let u=0;u<20;u++)h(new le(.18*s,.125*s,.16*s),ae*u/20,.982*s);for(let u=0;u<8;u++){let p=wt*u/4;h(new le(s*.67,.09*s,.132*s),p,s*.49),h(new le(s*.493,.03*s,.024*s),p,s*.504,s*.072,16764279),h(new le(.117*s,.125*s,.039*s),p,s*.875,s*.119,6897973),h(new Rn(.037*s,.04*s,.035*s,6).rotateX(wt/2),p,s*.875,s*.146,16767626)}let d=new Ie(Nr(l),c);return d.castShadow=d.receiveShadow=!0,o.add(d),this.effects.push(u=>o.rotation.z=u*r),o}gem(t,e,i,s,r=5435903){let a=this.luminous(new Vn(s),t,e,i,r,1.65);a.scale.y=1.76;let o=this.mesh(new Vn(s*1.04),new Oe({color:16772540,wireframe:!0}),t,e,i);o.scale.y=a.scale.y;let c=this.glow(t,e,i+.08,r,6*s);return this.effects.push(l=>{a.position.y=o.position.y=e+.08*Math.sin(l*2.35+t),a.rotation.y=o.rotation.y=l*1.6}),this.hoop(t,e-.19,i,s*1.42,.028,Fr,1.34),{core:a,halo:c}}wheel(t,e,i,s,r){let a=this.cog(t,e,i,s,r,9986866);for(let o=0;o<14;o++){let c=ae*o/14,l=this.mesh(new le(.16*s,.25*s,.52*s),this.surface("wood").clone(),0,0,0,!0);l.material.vertexColors=!1,l.rotation.z=c,l.position.set(s*Math.cos(c),s*Math.sin(c),0),a.add(l)}return this.hoop(t,e,i+s*.2,s*.88,.074,zs),a}water(t,e,i,s,r,a=!1,o=!1){if(!a&&this.reflect&&(["quay","pass","vault"].includes(this.key)||this.battlefield?.mirror)){let h=new No(new vn(s,r),{textureWidth:640,textureHeight:360,clipBias:.001,multisample:0,shader:{uniforms:{clock:{value:0},sunset:{value:this.pic==="jelly"?1:0},dim:{value:o?.59:1},tDiffuse:{value:null},color:{value:null},textureMatrix:{value:null}},vertexShader:`uniform mat4 textureMatrix;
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
            }`}});h.position.set(t,e,i),h.rotation.x=-wt/2,this.scene.add(h),this.track.push(h.getRenderTarget()),this.effects.push(f=>h.material.uniforms.clock.value=f);return}let c=new Ge({side:Ye,uniforms:{clock:{value:0},dim:{value:o?.36:1},vertical:{value:a?1:0}},vertexShader:"varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec3 p; uniform float clock,vertical,dim;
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
      }`}),l=this.mesh(new vn(s,r),c,t,e,i);l.rotation.x=a?0:-wt/2,this.effects.push(h=>c.uniforms.clock.value=h)}};function Br(n,t,e,i,s,r,a,o){n.cyl(t,e+r*.5,i,s,r,a,s,12,[0,0,0],!1),n.cyl(t,e+r-.172,i,s*1.08,.22,3158854,s*1.14),n.cyl(t,e+r,i,s*1.13,.2,15182930,s*1.13),n.cyl(t,e+r-1.53,i,s*1.054,.127,9788985,s*1.066),n.cyl(t,e+r-1.62,i,s*1.017,.061,14988400,s*1.018),n.cyl(t,e+r+s*.8,i,s*1.24,s*1.65,o,s*.05,10,[0,0,0],!1),n.cyl(t,e+r+s*1.8,i,.08,.65,15182930,.022);for(let c=-1;c<=1;c++){let l=c*.82,h=t+Math.sin(l)*s,f=i+Math.cos(l)*s;n.box(h,e+r-.921,f,.551*s,1.123,.087,Fo,[0,l,0]),n.panel(h+Math.sin(l)*.052,e+r-.941,f+Math.cos(l)*.052,.47*s,.99,"window",[0,l,0]),n.box(h,e+r-1.435,f,.67*s,.11,.268,zs,[0,l,0])}}function el(n,t,e,i,s){let r=n.mesh(new _n(s,48),new Oe({map:n.tex("rose")}),t,e,i);n.hoop(t,e,i,s,.094,15182930);for(let a=0;a<3;a++){let o=n.mesh(new ai(s*(1.24+a*.13),.04,7,76),new Fe({color:15182930,emissive:10440469}),t,e,i,!0);n.effects.push(c=>o.rotation.set(.84+a*.81,c*.27+a*1.39,c*.45,"ZXY"))}n.effects.push((a,o)=>r.rotation.z=a*(o.stage>=8?.36:.083)),n.glow(t,e,i+.2,4127487,s*2.69,.58)}var bd=4728882,kr=1386808,Or=10640689,yn=15183456,nl=16768923,Md={watch:8601132,custom:1201001,pump:2516316,lab:2380410,side:6897994},Vs=n=>[0,0,n],n_=[wt/2,0,0];function zr(n,t,e,i,s,r,a=0){let o=e-a;for(let l of[-1,1]){let h=t+l*s;n.box(h,a+o*.5,i,.211,o,.24,kr),n.box(h,a+o*.5,i+.111,.128,o,.082,r),n.box(h-l*.051,a+o*.5,i+.16,.026,o,.035,yn);for(let[f,d,u,p]of[[a+.17,.34,.34,"quaywall"],[a+.38,.29,.075,Or],[e-.16,.25,.09,yn],[e-.05,.34,.11,"brass"]])n.box(h,f,i+.052,d,u,.32,p)}let c=11;for(let l=0;l<c;l++){let h=(l+.5)*wt/c,f=s+.029,d=Math.cos(h),u=Math.sin(h),p=l%5===0;n.box(t+f*d,e+f*u,i+.122,p?.248:.166,s*.264,.173,p?"brass":r,Vs(h)),l%2===1&&n.box(t+f*d,e+f*u,i+.218,.071,.071,.046,nl,Vs(h+wt*.25))}n.hoop(t,e,i+.217,s-.061,.026,yn,0,0,wt),n.box(t,e+s,i+.218,.194,.194,.109,kr,Vs(wt*.25)),n.box(t,e+s,i+.281,.112,.112,.051,7331020,Vs(wt*.25))}function Sd(n,t,e,i,s,r,a,o){let c=Md[a]||Md.watch,l=t-s*.5,h=t+s*.5,f=s*.5,d=e===0&&n.key==="quay";for(let u of[-1,1]){let p=t+u*(f+1)*.49,x=f-1.21;for(let m of[-1,1]){let y=p+m*x*.5;n.box(y,e+1.62,i+.247,.106,2.19,.102,c),n.box(y,e+1.63,i+.309,.03,2.15,.033,yn),n.beam([y,e+2,i+.25],[y,e+2.54,i+.783],.054,bd),n.box(y,e+2.01,i+.335,.166,.155,.102,"brass"),x>1&&n.box(y-m*.16,e+.467,i+.436,.11,.31,.21,bd,[.5,0,0])}n.box(p,e+.613,i+.626,x+.272,.213,.14,c),n.box(p,e+.725,i+.682,x+.32,.052,.072,Or),n.box(p,e+2.53,i+.889,x+.55,.156,.105,c),n.box(p,e+2.625,i+.915,x+.61,.062,.083,yn);for(let m=-2;m<=2;m++)n.box(p+m*(x+.32)*.208,e+2.478,i+.949,.089,.089,.038,m?yn:nl,Vs(wt/4));let g=t+u*(f-.08);n.box(g,e+1.53,i+.153,.22,2.88,.216,"wood");for(let m of[.44,2.39,2.91])n.box(g,e+m,i+.178,.28,.109,.26,"brass");if(o>4){n.box(p,e+3.154,i+.361,x+.27,.17,.612,"wood"),n.box(p,e+3.206,i+.682,x+.32,.079,.08,yn);for(let m of[-1,1])n.box(p+m*x*.417,e+3.4,i+.638,.057,.426,.061,kr);n.box(p,e+3.58,i+.65,x+.16,.063,.068,c)}}if(d){let u=i-r*.5;n.floor(t,u,s,r,a==="custom"?"greenroof":"clay",2.7,2,3.095,12038829);for(let p of[l,h])n.box(p,3.08,u,.18,.116,r,"wood");for(let p of[i,i-r])n.box(t,3.08,p,s,.116,.164,"wood"),n.box(t,3.144,p,s,.02,.055,Or);for(let p=-2;p<=2;p++){let x=t+p*s*.186;n.box(x,3.097,u,.07,.046,r-.16,kr),n.box(x,3.124,u,.038,.021,r-.18,Or)}n.box(t,3.104,u,s,.035,.14,"wood"),n.floor(t,u,1.27,1.27,"bond",1,1,3.126),n.hoop(t,3.126,u,.647,.022,yn,wt*.5)}if(zr(n,t,e+1.68,i+.31,1.01,c,e),a!=="side"){n.box(t,e+o-.21,i+.26,s+.52,.209,.353,"wood"),n.box(t,e+o-.316,i+.371,s+.61,.062,.147,Or);for(let u of[l+.26,h-.26])n.box(u,e+o-.48,i+.236,.202,.42,.24,c),n.box(u,e+o-.636,i+.294,.24,.081,.28,yn)}}function ki(n,t,e,i,s,r,a=kr){for(let o of[-1,1]){n.box(t+o*s*.5,e,i,.109,r+.122,.143,a),n.box(t+o*(s*.5-.055),e,i+.075,.033,r,.047,yn),n.box(t,e+o*r*.5,i,s+.174,.107,.135,a),n.box(t,e+o*(r*.5-.055),i+.074,s,.033,.055,yn);for(let c of[-1,1]){let l=t+c*s*.5,h=e+o*r*.5;n.box(l,h,i+.084,.152,.152,.108,"brass",Vs(wt*.25)),n.cyl(l,h,i+.147,.045,.039,nl,.045,8,n_,!1)}}}function Nh(n,t,e,i,s,r){let a=e+r*.5;for(let o of[-1,1])n.box(t+o*s*.45,e,i,.093,r,.113,kr),n.box(t+o*s*.45,e,i+.063,.031,r,.027,yn),n.box(t+o*s*.4,a+.108,i-.078,.094,.381,.153,Or),n.box(t+o*s*.4,a+.301,i-.078,.103,.103,.105,nl,Vs(wt/4));for(let o of[-1,1]){let c=e+o*(r*.5-.078);n.box(t,c,i-.218,s+.122,.143,.554,"brass"),n.box(t,c-o*.112,i,s+.018,.045,.116,yn)}n.cyl(t,a+.26,i-.24,.41,.48,"indigo",.07,8),n.cyl(t,a+.51,i-.24,.103,.135,yn,.062,8)}var Xn=14459988,Wn=9918253,bn=5715501,wd=2437950,Fh=1533817,me=[0,0,0];function Bh(n,t,e,i,s=.76){n.cyl(t,e+s*.5,i,.086,s,"wood"),n.cyl(t,e+s,i,.123,.104,Xn)}function Dn(n,t,e,i,s=0,r=.65){let a=Math.ceil(Math.abs(i-e)/1.6);for(let o=0;o<=a;o++)Bh(n,t,s,e+o*(i-e)/a,r);for(let o of[.28,.91])n.beam([t,s+r*o,e],[t,s+r*o,i],.053,bn)}function Gs(n,t=0){for(let e of Ze[n.key].tiles.slice(t)){if(e.moving)continue;let{l:i,n:s,r,b:a,h:o,end:c,mat:l}=e,h=r-i,f=a-s,d=(r+i)/2,u=(a+s)/2,p=l==="wood"||l==="walnut",x=l==="moss"?"moss":n.key==="quay"?"quaywall":"brick";if(o===c){let y=p?.28:n.key==="spire"?o+5.65:n.key==="quay"?o+1.65:2.72;if(n.box(d,o-y/2-.019,u,h,y,f,p?"wood":x,me,[Math.ceil(h/3),Math.ceil(y/3)]),n.floor(d,u,h,f,l,l==="indigo"?Math.ceil(h/2.6):h/(p?3:3.6),l==="indigo"?Math.ceil(f/2.6):f/(p?2.8:3.6),o),n.box(d,o-.12,a-.01,h,.21,.14,p?"wood":x,me,[h/2,1]),p)for(let v of[i+.18,r-.18]){n.box(v,o-.19,u,.17,.33,f+.12,"wood",me,[1,f/2.5]);for(let b=s+.2;b<a;b+=2.73)n.cyl(v,o-2.1,b,.128,4.2,"wood")}continue}let g=Math.ceil(Math.abs(o-c)/.158),m=f/g;for(let y=0;y<g;y++){let v=s+(y+.5)*m,b=Zo(e,v)+.019,M=p?.29:b-c+.31;if(n.box(d,b-M/2,v,h,M,m+.002,l,me,[Math.round(h/1.55),1]),n.box(d,b-.017,v+m*.5,h,.039,.037,y%4===0?Xn:p?Wn:12558965),y%4===0)for(let w of[i+.19,r-.19])n.box(w,b+.008,v,.14,.011,m*.68,"brass")}for(let y of[i+.02,r-.02]){let v=Math.ceil(f/1.77);for(let b=0;b<=v;b++){let M=s+b*f/v;Bh(n,y,Zo(e,M),M,.68)}for(let b of[.12,.62])n.beam([y,o+b,s],[y,c+b,a],b>.2?.064:.092,b>.2?Xn:bn)}}}function zi(n,t,e,i,s,r,a,o=2){let c=a==="watch",l=a==="custom",h=l||a==="lab",f=c||a==="lab",d=s/2,u=o*2.62+.52,p=h?"greenroof":"clay",x=i-r/2,g=l?16698017:c?16768956:h?11062466:16769976;n.box(t,(e-1.92)*.5,x,s+.68,e+1.95,r+.46,"quaywall",me,[2,2]),n.box(t,e-.27,i+.55,s+.63,.51,1.01,"quaywall",me,[3,1]),n.box(t,e+u*.5-.07,x,s,u+.14,r,"lime",me,[2,2],g),n.box(t,e+.33,x,s+.15,.66,r+.15,"quaywall",me,[3,1]);for(let y=0;y<=o;y++){let v=e+(y?y*2.62+.4:.61);if(n.box(t,v,x,s+.25,.145,r+.26,"wood",me,[3,1]),y>0&&y<o){n.panel(t,v+1.3,i+.097,s-.14,2.56,"bay",me,[2,1]);for(let b of[-1,1])n.panel(t+b*(d+.02),v+1.31,x,r-.1,2.6,"bay",[0,b*wt/2,0],[2,1])}}for(let y of[-1,1]){let v=t+y*(d-.09);for(let M of[i,x,i-r])n.box(v+y*.07,e+u*.5,M,.19,u,.19,"wood",me,[1,3]);for(let M=0;M<3;M++){let w=i-r*(M+.5)/3;n.panel(v+y*.126,e+1.6,w,1.21,1.76,a==="pump"?"cell":"window",[0,y*wt/2,0])}let b=t+y*(d+1)*.49;n.box(b,e+1.56,i+.14,d-1.1,2.4,.16,"wood"),n.panel(b,e+1.6,i+.231,d-1.27,2.2,a==="pump"?"cell":a==="lab"?"die":l?"register":f?"horology":"window"),n.box(b,e+.57,i+.34,d-1.06,.19,.56,"wood");for(let M=-1;M<=1;M++)n.plant(b+M*.52,e+.75,i+.61,.74,M===0||!f?"pink":"ivy",!1);n.box(b,e+2.82,i+.4,d-.69,.14,1.06,p,[.45,0,0],[1.8,1]),n.lantern(t+y*1.08,e+1.72,i+.48,.79);for(let M of[i+.17,i-r-.13])n.beam([v,e+2.19,M],[v-y*.88,e+2.99,M],.082,bn);if(o>1)for(let M=0;M<3;M++)n.plant(b+(M-1)*.55,e+3.28,i+.34,1.15+M*.15,M===1?"pink":"ivy",!1)}n.panel(t,e+1.33,i+.14,2.05,2.6,a==="pump"||l?"lift":"portal"),n.arch(t,e+1.68,i+.19,1.01),o>1&&Sd(n,t,e,i,s,r,a,u);for(let y=0;y<3;y++)n.box(t,e+.03+y*.073,i+.73-y*.22,2.34-.13*y,.092,.25,"brick",me,[2,1]);let m=r*.37;for(let y of[-1,1]){n.box(t,e+u+m/2-.06,x+y*r*.25,s+.74,.19,r*.68+.64,p,[y*.64,0,0],[s/2.23,1.64]);for(let b of[-1,1])n.beam([t+y*d,e+u+m,x],[t+y*d,e+u-.03,x+b*r*.5],.11,bn);let v=new pe;v.setAttribute("position",new ne([0,0,y*r/2,0,0,-y*r/2,0,m,0],3)),v.setAttribute("uv",new ne([0,0,1,0,.5,1],2)),v.computeVertexNormals(),n.put(v,"lime",t+y*d,e+u,x,1,1,1,me,[1,1],g)}if(n.box(t,e+u+m,x,s+.68,.22,.26,Wn),n.box(t+d*.62,e+u+m,x-.57,.68,1.97,.71,"quaywall"),n.box(t+d*.62,e+u+m+1,x-.57,.88,.24,.88,"brick"),c||a==="lab"){let y=c?.92:1.35,v=e+u-.63;n.cyl(t,v,i+.34,y+.09,.26,Wn,y+.09,32,[wt/2,0,0]),n.put(new _n(y,48),c?"dial":"rose",t,v,i+.48),n.hoop(t,v,i+.51,y,.062,Xn),c||n.cog(t,v,i+.54,y*1.22,.08)}(l||a==="pump")&&n.panel(t,e+u-.93,i+.39,1.24,1.89,"banner"),n.glow(t,e+1.1,i+.68,l?6149101:16752953,2.4,.52),(f||l)&&n.lamp(t,e+1.67,i+.86,l?8707305:16751666,l?5.4:5.9,4.3)}function i_(n,t,e,i){for(let[s,r,a,o]of[[1.34,.16,.3,"quaywall"],[1.23,.36,.16,"brick"],[.49,.69,.85,"brass"],[.86,1.13,.16,"brick"]])n.cyl(t,e+r,i,s,a,o,s,14);for(let s of[1.14,.77]){let r=e+(s>1?.429:1.19);n.hoop(t,r,i,s,.069,Xn,wt/2);let a=n.luminous(new _n(s,32),t,r+.015,i,3653052,.85);a.rotation.x=-wt/2}for(let s=0;s<9;s++){let r=ae*s/9,a=c=>new k(t+Math.cos(r)*c,e,i+Math.sin(r)*c),o=new Ni(a(.61).setY(e+1.19),a(1.05).setY(e+1.38),a(1.06).setY(e+.44));n.luminous(new Is(o,7,.024,5),0,0,0,10616319,.85)}n.gem(t,e+1.79,i,.254),n.lamp(t,e+1.22,i,5171702,4.9,3.8)}function Bo(n,t,e,i,s){let r=o=>[t+o*(e-t),i-.88*Math.sin(o*wt),s+.45*o],a=Math.floor((e-t)/.55);for(let o=0;o<a;o++){let c=r(o/a),l=r((o+1)/a);n.beam(c,l,.017,bn);let[h,f,d]=r((o+.5)/a);o%4===0?n.lantern(h,f-.34,d,.43):n.cyl(h,f-.29,d,.007,.55,[10238248,16636313,1214863][o%3],.26,3,[.23,.34,.05])}}function Oo(n,t,e,i=!0){let s=(r,a,o)=>{let c=r/10,l=.29*Math.pow(Math.abs(2*c-1),3);return[t-1.97+3.91*c,o+l,e+a*(.22+.62*Math.sin(.37+c*2.78)-.21*c)*(.98+.44*(o+.6))]};for(let r of[-1,1]){for(let a=0;a<10;a++){for(let o=0;o<6;o++){let c=-1.31+.133*o;n.beam(s(a,r,c),s(a+1,r,c),o===5?.074:.094,[bn,3236964,Fh,8798500,bn,14196307][o])}a%2===0&&n.beam(s(a,r,-1.21),s(a,r,-.54),.047,Wn),n.beam(s(a,r,-1.15),s(a,0,-1.15),.19,bn)}for(let a of[0,10])n.beam(s(a,r,-.61),s(a,0,-.61),.079,Wn)}for(let r of[0,10])for(let a=0;a<5;a++)n.beam(s(r,-1,-1.25+a*.136),s(r,1,-1.25+a*.136),.095,bn);for(let r of[1,3,7,9])n.beam(s(r,-1,-.76),s(r,1,-.76),.119,"wood");if(n.barrel(t-.71,e,.51,-1.07),n.box(t-1.24,-.73,e,.49,.44,.41,"brass"),n.lantern(t+1.51,-.53,e-.14,.51),n.cyl(t+1.87,-.56,e,.073,.79,Wn),n.beam([t-1.77,-.64,e+.19],[t-1.77,-.05,e+.19],.041,Wn),i){n.cyl(t,.68,e,.061,3.47,"wood",.039),n.beam([t-1.43,.11,e],[t+1.47,.11,e],.039,Xn),n.panel(t-.39,2.41,e,.69,.27,"banner",[0,0,.08]);for(let r of[-1,1]){n.beam([t,2.21,e],[t+1.82*r,-.38,e],.014,bn);let a=(o,c)=>[t+r*(.066+1.29*(1-c)*o),.13+2.1*c+.067*o,e+.28*Math.sin(o*wt)*(1-c)+.06*r*o];for(let o=0;o<7;o++){let c=o/7,l=(o+1)/7,h=[],f=[];for(let u=0;u<6;u++){let p=u/6,x=(u+1)/6;for(let[g,m]of[[p,c],[x,c],[x,l],[p,c],[x,l],[p,l]])h.push(...a(g,m)),f.push(g,m)}let d=new pe;d.setAttribute("position",new ne(h,3)),d.setAttribute("uv",new ne(f,2)),r<0&&d.setIndex(Array.from({length:h.length/3},(u,p)=>h.length/3-1-p)),d.computeVertexNormals(),n.put(d,o===1||o===5?r>0?2185578:11814694:r>0?16772032:15838568,0,0,0),n.beam(a(0,c),a(1,c),.009,Wn)}}}}function Td(n){let e=new Vn(1,0),i=new Oe,s=new we,r=new Ui(e,i,52);r.frustumCulled=!1,n.scene.add(r);let a=Array.from({length:52},(o,c)=>(r.setColorAt(c,new Bt([16762717,15164973,16572315,14129207][c%4])),[n.r()*26-13,n.r()*25-17,n.r()*6,.58+n.r()*.64]));n.effects.push(o=>{for(let c=0;c<52;c++){let[l,h,f,d]=a[c],u=(o*d+f)%6;s.position.set(l+.83*Math.sin(o*d+c)+u*.2,6.5-u,h+.44*Math.cos(o+c)),s.rotation.set(o*d*1.5,c+o*1.74,c+Math.cos(o*d)*1.22),s.scale.set(.059,.012,.032).multiplyScalar(Math.min(1,(6-u)*2.1,u*3)),s.updateMatrix(),r.setMatrixAt(c,s.matrix)}r.instanceMatrix.needsUpdate=!0}),n.track.push(r)}function Ed(n){n.water(0,-1.29,-6,97,86),Gs(n);for(let[t,e,i,s]of[[0,.95,4.67,4.67],[-10.95,1.38,3.58,7.05],[10.95,-1.39,3.53,6.96]])n.floor(t,e,i,s,"cobble",i/3,s/3,.009);n.floor(0,.95,2.81,2.81,"compass",1,1,.021);for(let t of[1.88,1.98])n.hoop(0,.031,.95,t,.023,Xn,wt/2);for(let t of[-1,1]){n.box(t*5.12,.021,.94,6.1,.024,.033,Xn);for(let e of[-2.54,4.54])for(let i=0;i<6;i++)n.floor(t*(2.78+i*1.65),e,1.65,.47,"mosaic",4,1,.019);for(let[e,i]of[[2.03,3.85],[6.1,13]])n.rail(t<0?-i:e,t<0?-e:i,4.99,0,!1,.61);n.lantern(t*2.37,0,4.84,1,1.65,!0),n.pot(t*3.08,4.7,.92,t<0?"pink":"daisy"),n.lantern(t*2.4,0,-2.64,1,2.16,!0),n.lantern(t*2.49,2.4,-8.81,.97,1.64),n.pot(t*2.79,-8.4,1.02,"daisy",2.4),n.pot(t*8.59,-1.99,1.13,"leaves"),n.lantern(t*9.1,.09,-4.78,.87,1.76),n.tree(t*13.38,-6.26,5.6,t>0?"leaves":"autumn",-.25),n.tree(t*13.62,-12.69,6.89,"leaves",1.45),n.tree(t*11.73,4.21,4.42,t<0?"leaves":"autumn"),n.tree(t*7.21,1.23+(t<0?1.32:0),3.34,t<0?"autumn":"leaves"),n.cyl(t*7.21,.195,1.23+(t<0?1.32:0),1.02,.38,"quaywall",1.07,12);for(let e=0;e<11;e++){let i=e*2.39,s=Math.cos(i),r=Math.sin(i);n.plant(t*7.21+s*.81,.52,1.23+(t<0?1.32:0)+r*.81,.76,e%3?"pink":"leaves",!1),(e<2||e>3)&&n.plant(t*(2.49+.98*e),-.12,5.21,1.14+n.r()*.75,e%4?"ivy":"daisy",!1)}Dn(n,t*13,-3,4.69),Dn(n,t*13,-13.9,-8.1,2.4),n.rail(t<0?-8.9:2.29,t<0?-2.29:8.94,-8.1,2.4,!0,.56)}zi(n,-5.57,0,-3,6.22,4.93,"watch"),zi(n,5.57,0,-3,6.22,4.93,"custom"),zi(n,-10.84,2.4,-14,5.76,4.67,"pump"),zi(n,5.92,2.4,-14,6.8,5.61,"lab",3),zi(n,12.33,2.4,-15.36,5.73,4.33,"watch"),zi(n,-14.97,-.52,-.51,4,5.4,"side",3),zi(n,15.62,-.72,1.11,5.09,6.71,"side",2),Td(n),n.stalls(-10.5,-.29),n.barrel(-9.18,-.49),n.barrel(10.94,3.25),n.barrel(6.88,10.04),n.barrel(6.21,10,.91);for(let t of[-1.9,1.9])for(let e of[5.31,7.49,10.37])Bh(n,t,0,e,.81);n.lantern(-1.84,0,10.22,.94,1.18,!0);for(let t of[-1,1])Dn(n,t*7.54,7.45,10.56,0,.45);for(let[t,e,i]of[[-5.61,12.61,!0],[4.62,12.42,!1],[10.31,8.44,!0],[-9.75,10.24,!1]])Oo(n,t,e,i);Bo(n,-2.78,2.78,4.73,-5.95),Bo(n,8.11,13.42,3.81,-2.81),Bo(n,-13.27,-8.47,4.42,-2.21),i_(n,0,2.4,-11.04);for(let t of[-1,1])n.floor(t*5.62,-10.95,5.8,.63,"mosaic",9,1,2.418);n.rail(-8.06,-5.72,-13.93,2.4),n.rail(-2.22,2.47,-13.93,2.4),n.box(1.76,.65,-16.14,1.76,3.46,4.31,"quaywall",me,[1,2]),n.floor(1.76,-16.14,1.76,4.31,"moss",1,2,2.388);for(let t=0;t<4;t++)n.panel(1.78,2.605,-14.46-t*.73,1.62,1.18,t%2?"ivy":"daisy",[-.61,-.13,0]);n.rail(-8.96,.96,-20.86,3.9),n.rail(-8.98,-5.78,-17.12,3.9,!0,.54),n.rail(-2.21,.93,-17.12,3.9,!0,.54),Dn(n,-8.91,-20.95,-17,3.9),Dn(n,.93,-21,-17,3.9),n.tree(-7.9,-20.17,4.76,"autumn",3.9),n.lantern(-.06,3.9,-20.77,.89,1.34,!0),n.pot(-1.07,-20.45,.88,"pink",3.9),n.floor(-3.86,-18.88,2.88,2.88,"mosaic",2,2,3.93);for(let t=-5;t<6;t++){let e=t*3.42;n.column(e,-25.33,6.72,.41,"quaywall",-1.6),n.arch(e+1.71,3.27,-25.33,1.69),t%3===0&&n.water(e+1.71,1.34,-25.85,1.19,5.54,!0)}n.rail(-18,18,-25.33,5.09),n.box(0,4.99,-25.33,37,.31,1.42,"brick",me,[11,1]);for(let t=-6;t<=6;t++){let e=t*3.46,i=-31-n.r()*6,s=5+n.r()*8;n.box(e,s/2-2,i,3.63,s,4,"bay",me,[1,4],16765621,!1),n.cyl(e,s-.6,i,2.94,3.22,t%2?"greenroof":"clay",.26,4,[0,wt*.25,0],!1)}}function Ad(n){n.water(0,-2.34,-6,83,72),Gs(n);for(let t=-8;t<=8;t++){let e=t*2.12,i=-20.33-n.r()*3,s=7.3+n.r()*6;n.box(e,s/2-3,i,2.78,s,4.38,"moss",me,[1,3],8763526,!1),n.tree(e,i,s*.62,"leaves",s-3),t%3===0&&n.water(e,s/2-3,i+2.23,1.57,s,!0),n.plant(e,s-3,i+2.25,2.67,"ivy")}for(let t of[-1,1]){n.rail(t<0?-11.98:5.14,t<0?-5.14:11.98,7.93,0,!0,.6),n.rail(t<0?-12:4.1,t<0?-11.01:6.55,-6,2.1,!0,.52),n.rail(t<0?-7.29:10.11,t<0?-4.1:12,-6,2.1,!0,.52),t===1?(Dn(n,11.91,-1.95,2.55),Dn(n,11.91,4.91,7.8)):Dn(n,t*11.91,-1.95,7.8),Dn(n,t*5.12,-1.91,4.47),n.tree(t*11.21,t>0?7.65:6.57,t>0?2.41:4.86,t>0?"autumn":"pine"),n.tree(t*11.62,-1.47,5.29,t<0?"autumn":"leaves"),n.tree(t*11.84,-10.44,6.39,t<0?"leaves":"autumn",2.1),n.tree(t*3.29,-15.6,4.91,"leaves",3.55),n.rail(t<0?-4:1.64,t<0?-1.64:4,-9.5,2.1,!0,.58),n.lantern(t*4.07,2.1,-6.42,.85,1.61,!0),n.lantern(t*4.83,0,7.08,.9,1.7,!0),n.wheel(t*4.79,.39,-3.31,1.84,.26*t),n.water(t*4.59,.08,-5.74,1.81,4.97,!0),n.water(t*5.32,1.22,-12.65,1.68,7.82,!0),n.box(t*5.42,1.24,-13.71,3.21,7.62,2.03,"moss",me,[1,3]),n.tree(t*5.42,-13.71,4.44,"autumn",5.03);for(let e=0;e<12;e++){let i=t*(5.28+e*.57);n.plant(i,.18,8.08,.82+n.r()*.87,e%3?"leaves":"fungi",!1),n.plant(i,2.11,-5.88,.97+n.r()*.67,e%4?"ivy":"pink",!1),(t<0||e<6||e>8)&&n.plant(t*12.14,.48,-1.81+e*.77,1.39,e%3?"grass":"fungi")}for(let e=0;e<5;e++){let i=t*((t===1&&e>=3?22.85:13.36)+n.r()*2),s=-10+e*4.5;n.tree(i,s,5+n.r()*4,e%2?"leaves":"pine",-1),n.cyl(i,-2,s,1.94,3.24,"moss",1.25,9),n.cyl(i+.86,-2.06,s+.67,1.26,1.95,"moss",.72,7)}n.column(t*1.93,-15.19,3.13,.31,"moss",3.55)}for(let t of[-1,1]){n.box(t*8,-1.87,-8.51,7.94,3.37,4.89,"moss",me,[2,1]),n.box(t*9,-1.97,-3.99,3.24,3.76,4.01,"moss"),n.column(t*3.79,-7.87,4.96,.42,"moss",-3),n.column(t*3.79,6.16,2.77,.36,"moss",-3),n.beam([t*3.79,-1.85,-7.87],[0,1.84,-7.87],.16,bn),n.beam([t*3.79,-1.95,6.16],[0,-.19,6.16],.12,bn),n.beam([t*4.86,-.21,-3.31],[t*4.86,-.21,-6.09],.21,Wn),n.column(t*4.81,-3.32,2.91,.24,"moss",-3.1);for(let e=0;e<8;e++)n.plant(t*4.91,.06,1.76+e*.37,.68,e%2?"grass":"ivy",!1),n.plant(t*(4.27+e*.38),2.21,-5.81,.89,e%3?"ivy":"daisy",!1)}n.box(0,-.95,-14.25,7.14,5.83,3.48,"moss",me,[2,2]),Td(n);for(let t of[-1,1]){for(let e=0;e<6;e++){let i=t*(4.84+e*.96),s=-10.91+.13*Math.sin(e);n.plant(i,2.46,s,1.13+n.r()*.32,e%2?"pine":"grass"),n.plant(i,2.38,s+.36,.69,e%2?"daisy":"fungi",!1),n.plant(t*(5.53+e*.75),.27,7.84,.93,e%3?"pink":"grass",!1),n.plant(t*(1.64+e*.36),3.81,-15.72,1.08,e%3?"ivy":"pink",!1)}for(let e=0;e<9;e++){let i=wt*e/8;n.cyl(t*(4.61+1.22*Math.cos(i)),-2.21,-5.72+1.51*Math.sin(i),.37+n.r()*.32,.48+n.r()*.51,"moss",.26+n.r()*.18,7)}for(let e=0;e<4;e++){let i=n.glow(t*(4.63+.85*Math.cos(e*2.4)),-1.91,-5.49+.66*Math.sin(e*2.4),12320765,3.47,.31);n.effects.push(s=>{i.position.y=-1.88+.29*Math.sin(1.8*s+e),i.material.opacity=.21+.13*Math.cos(s*1.87+e)})}}n.arch(0,6.57,-15.19,1.92,"moss");for(let t=-4;t<5;t++)n.plant(t*.42,6.54+Math.sqrt(3.6-t*t*.175),-14.92,1.33+n.r(),"ivy",!1);n.rail(-5,-1.85,4.58,0,!0,.57),n.rail(1.85,5,4.58,0,!0,.57),n.rail(-5,5,7.14,0,!0,.52),n.rail(-4,4,-6.51,2.1,!0,.53);for(let[t,[e,i,s]]of[[-7.72,-9.76,2.1],[0,-15.35,3.55],[6.04,-.45,0]].entries()){n.column(e,i,1.13,.29,"brick",s);let r=n.gem(e,s+1.94,i,.344),a=n.lamp(e,s+1.52,i+.17,4061951,5,3);n.effects.push((o,c)=>{let l=c.relay.includes(t)?16756515:5042175;r.core.material.color.setHex(l).multiplyScalar(2.55),r.halo.material.color.setHex(l),a.color.setHex(l)}),n.hoop(e,s+.03,i,.63,.031,Xn,wt/2)}for(let t of[-1,1])n.column(11.07*t,2.32,3.73,.41,"moss"),n.panel(11.07*t,2.74,2.79,.87,1.46,"banner"),n.lantern(11.07*t,1.13,2.93,.7)}function Oh(n){let t=n.key==="clock";n.scene.background.setHex(1446427),Gs(n),n.box(0,-1.52,-1.54,11.99,2.94,8.99,"wood",me,[5,1]),n.box(0,-1.95,6.51,8,1.99,3.01,"quaywall",me,[3,1]);for(let e of[-1,1]){n.box(e*3.91,-1.12,3.96,4.53,2.1,1.87,"walnut",me,[2,1]),n.panel(e*3.91,-.47,4.91,4.41,1.05,"shelf",me,[3,1]),n.box(e*3.91,-.05,3.99,4.49,.11,1.89,"wood",me,[2,1]);for(let i=0;i<4;i++)n.box(e*2.87,.065+.14*i,3.99,1.12,.135,.87,[bn,Xn,wd,Wn][i],[0,.16*i,0]);n.pot(e*4.79,4.08,1.16,"leaves")}n.box(0,2.25,-6.1,13,6.92,.41,"lime",me,[3,2],t?9721661:7638407),n.box(0,4.76,-5.73,12.68,.28,.57,"wood",me,[4,1]);for(let e=-2;e<=2;e++){let i=e*2.35;n.panel(i,2.42,-5.81,2.31,4.52,Math.abs(e)===1?"window":t?"horology":"register",me,[1,2]),n.column(i-1.14,-5.68,5,.128,"wood"),ki(n,i,2.699,-5.718,2.15,3.48,t?bn:Fh),n.box(i,2.436,-5.692,2.14,.11,.139,"wood"),n.box(i,.44,-5.29,2.33,.89,1.14,"walnut"),e%2&&n.lantern(i,1.18,-4.97,.91,0,!0)}n.put(new _n(1.65,40),t?"chrono":"die",0,3.39,-5.44),n.hoop(0,3.39,-5.39,1.68,.11,Xn),n.glow(0,3.39,-5.3,16758329,4,.42),n.floor(0,.89,3.16,4.19,t?"rug":"indigo",1,2,.021),n.floor(0,6.56,3.61,2.4,"rug",1,1,-.882);for(let e of[-1,1]){n.box(e*6.27,2.08,-1.57,.58,5.33,9.45,"wood",me,[3,2]);for(let i=0;i<4;i++)n.panel(e*5.97,1.88,-4.73+i*2.15,2.19,3.71,i%2?t?"horology":"register":"bay",[0,-e*wt/2,0]);n.column(e*5.83,2.64,4.77,.27,"wood"),n.lantern(e*1.82,.06,2.94,1,1.37,!0),n.rail(e<0?-6:1.71,e<0?-1.71:6,3,0,!0,.61),n.pot(e*5.21,2.22,1.42,"leaves"),n.pot(e*4.5,2.38,.91,"pink"),n.box(e*4.08,.57,e<0?-1.61:-2.4,3.24,1.16,1.37,"wood"),n.box(e*4.08,1.21,e<0?-1.61:-2.4,3.49,.17,1.5,"walnut"),n.lantern(e*5.34,1.29,e<0?-1.84:-2.56,.77),n.rail(e<0?-4:1.31,e<0?-1.31:4,7.87,-.9,!0,.77),Dn(n,e*3.91,5,7.94,-.9),n.pot(e*3.05,5.58,.92,t?"pink":"leaves",-.9),t?n.cog(e*2.09,1.71,-4.84,.91,e*.37):n.panel(e*3.74,3.55,-5.28,1.11,2.36,"banner")}n.box(-3.72,1.42,-1.61,1.56,.16,.94,Wn,[.21,0,0]),n.panel(-3.72,1.52,-1.61,1.47,.87,"chip",[-1.35,0,0]),n.glow(-3.76,1.56,-1.46,4653038,1.76,.77),n.lamp(-3.77,2.05,-1.41,2546687,4.9,3.7);for(let e=0;e<6;e++)n.box(4.42,1.327+e*.128,-2.38,.92,.119,.57,[Wn,wd,Xn,Fh][e%4],[0,n.r()*.6,0]);t?(n.cog(3.36,1.95,-2.39,.65,.54),n.cog(4.12,2.53,-2.44,.36,-.91)):(n.cyl(3.31,1.83,-2.46,.47,.86,"brass",.38),n.gem(3.31,2.61,-2.46,.28))}function Cd(n,t,e){let i=new k(12.4,16.22,-6.7),s=i.clone().normalize(),r=s.clone().cross(new k(0,1,0)).normalize(),a=r.clone().cross(s),o=28/t.shadow.mapSize.x,c=26/t.shadow.mapSize.y;n.effects.push(()=>{let l=e.dot(r),h=e.dot(a),f=t.target.position.copy(e);f.addScaledVector(r,Math.round(l/o)*o-l).addScaledVector(a,Math.round(h/c)*c-h),t.position.copy(f).add(i)})}function Rd(n){let t=new Set,e=new Set(["leaves","pine","autumn","grass","pink","ivy","daisy","banner","limeLeaves"]);for(let i of n.scene.children){if(!e.has(i.name))continue;let s=["grass","pink","ivy","daisy"].includes(i.name)?.029:.063,r=a=>{a.uniforms.gustTime=n.sunTime,a.vertexShader=`uniform float gustTime;
`+a.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float gust=sin(.88*position.x+.68*position.z+1.54*gustTime)+.41*sin(2.33*position.x+gustTime*2.7);
        float amount=${s.toFixed(4)}*smoothstep(.05,1.,uv.y);
        transformed.x+=amount*gust;
        transformed.z+=amount*.62*cos(1.78*gustTime+position.z*.61+position.x);
        transformed.y+=amount*.42*gust;`)};if(!t.has(i.material)){t.add(i.material);let a=i.material.onBeforeCompile;i.material.onBeforeCompile=o=>{a(o),r(o)},i.material.customProgramCacheKey=()=>i.name+"-leaves"}if(i.castShadow){let a=new wr({depthPacking:Wc,map:i.material.map,alphaTest:i.material.alphaTest,side:Ye});a.onBeforeCompile=r,a.customProgramCacheKey=()=>i.name+"-wind-depth",i.customDepthMaterial=a,n.track.push(a)}}}function kh(n,t,e,i,s){let r=t.map(([c,l])=>new k(c,e,l)),a=[0];for(let c=1;c<r.length;c++){let l=r[c-1],h=r[c];n.beam(l.toArray(),h.toArray(),.018,"brass"),a.push(a.at(-1)+l.distanceTo(h))}for(let c of[r[0],r.at(-1)])n.cyl(c.x,c.y,c.z,.092,.026,13933378,.092,10,[0,0,0],!1),n.cyl(c.x,c.y+.015,c.z,.053,.02,1393746,.053,10,[0,0,0],!1);let o=n.glow(0,0,0,s,.38,.88);n.effects.push(c=>{let l=(.22*c+i)%1,h=l*a.at(-1),f=1;for(;f<a.length-1&&h>a[f];)f++;o.position.lerpVectors(r[f-1],r[f],(h-a[f-1])/(a[f]-a[f-1])),o.position.y+=.041,o.material.opacity*=Math.min(l*10,1,(1-l)*10)})}function s_(n){for(let t of[-1,1])for(let e=0;e<3;e++){let i=e*.149;if(n.key==="lab"){let s=1.2+t*(.95+i);kh(n,[[s,-1.64],[s,-1.33+i],[s+t*.62,-.71+i],[s+t*(1.4+e*.71),-.71+i]],.024,.061*e,5110766)}if(n.key==="spire"){let s=t*(2.32+i);kh(n,[[s,-13.86],[s,-12.37+i],[s+t*.84,-11.53+i],[t*(4.6+e*.69),-11.53+i]],3.426,.1*e,8911615)}if(n.key==="vault"){let s=t*(1.02+i);kh(n,[[s,-2.06],[s,-1.52+i],[s+t*.91,-.61+i],[t*(3.7+e*.31),-.61+i]],.027,.062*e,16698239)}}}function zh(n,t,e,i,s){for(let r=0;r<48;r++){let a=ae*r/48,o=Math.cos(a),c=Math.sin(a),l=r%4===0;n.box(t+s*o,e,i+s*c,l?.19:.089,.019,l?.039:.022,l?"brass":16108934,[0,-a,0],[1,1],16777215,!1),l&&n.cyl(t+(s-.165)*o,e,i+(s-.165)*c,.04,.023,5357758,.04,6,[0,0,0],!1)}}function il(n,t,e,i,s){let r=new Vn(1,0);for(let a=0;a<i;a++){let o=a*2.399,c=.77+2.27*n.r()**2,l=t+Math.cos(o)*c,h=e+Math.sin(o)*c*.68;if(h>4.9||Math.abs(l)>12.84||h<-2.43)continue;let f=.034+.058*n.r(),d=.029+.009*n.r();n.put(r,s[a%s.length],l,d,h,f,.012,f*.45,[.12,n.r()*wt,.19],[1,1],16777215,!1)}r.dispose()}function Vr(n,t,e,i,s,r){let a=new pe,o=new Float32Array(r*3),c=new Float32Array(r*4);for(let f=0;f<r*4;f++)c[f]=n.r();let l=new ye(o,3).setUsage(Do);a.setAttribute("position",l);let h=new Cs(a,new es({map:n.halo,color:9370367,opacity:.79,size:.178,depthWrite:!1,transparent:!0,blending:Gn}));h.frustumCulled=!1,n.scene.add(h),n.effects.push(f=>{for(let d=0;d<r;d++){let u=d*4,p=(c[u]+f*(.73+.34*c[u+1]))%1,x=c[u+2]-.5;l.setXYZ(d,t+x*s*(1+.5*p),e+(.34+c[u+1]*.84)*4*p*(1-p),i+p*c[u+3]*1.04)}l.needsUpdate=!0})}function Id(n){if(n.key==="quay"){zh(n,0,.046,.95,1.933);for(let t of[-1,1]){il(n,t*7.21,t<0?2.55:1.23,77,t<0?[16432724,13192728,15235375]:[12816684,16420976,11907639]),il(n,t*2.8,-2.45,36,[16631680,16287883,16759505]);for(let e=0;e<3;e++){let i=t*1.91,s=5.31+[0,2.18,5.06][e];for(let r of[.58,.638,.696])n.hoop(i,r,s,.107,.022,13149291,wt/2)}}Vr(n,0,2.836,-10.88,1.68,68)}if(n.key==="pass")for(let t of[-1,1]){Vr(n,t*4.55,-2.25,-5.67,1.91,123),Vr(n,t*5.32,2.13,-12.52,1.64,65);let e=n.glow(t*5.32,2.22,-12.37,8847359,3.03,.42);n.effects.push(i=>e.scale.x=3.03+.31*Math.sin(i*1.17));for(let i=0;i<6;i++){let r=t*(1.53+i*.41);n.plant(r,2.12,-6.56,.62+n.r()*.4,i%2?"ivy":"leaves",!1)}}n.key==="spire"&&(zh(n,0,3.442,-13.45,1.97),zh(n,0,.042,4,2.084)),["lab","spire","vault"].includes(n.key)&&s_(n)}var ci=13999448,ko=8736820,Vh=2306372;function Pd(n,t){let e={time:{value:0},charge:{value:0},tide:{value:new Bt(2809855)}};t.material.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=`varying vec3 floorPoint;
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
      #include <opaque_fragment>`)},n.tide=e;for(let s of[1.72,1.89,2.27,4.49,4.66,6.74,8.99])n.hoop(0,.018,0,s,.022,s===1.89||s===4.49?ko:ci,wt/2);let i=(s,r,a,o,c,l)=>n.box(Math.cos(r)*s,.023,Math.sin(r)*s,a,o,c,l,[0,-r,0],[1,1],16777215,!1);for(let s=0;s<128;s++){let r=ae*s/128,a=s%8===0;if(i(4.57,r,a?.32:.145,.018,a?.052:.022,ci),s%2===0&&i(2.18,r,a?.19:.087,.022,.025,a?ci:ko),!!a){i(5.62,r,6.52,.018,.028,ko),i(3.05,r+.049,1.12,.017,.016,ci),i(3.05,r-.049,1.12,.017,.016,ci);for(let o of[2.4,4.57,6.73]){let c=Math.cos(r)*o,l=Math.sin(r)*o,h=o===4.57?.139:.091;n.cyl(c,.039,l,h,.024,ko,h*1.15,8),n.cyl(c,.054,l,h*.65,.024,ci,h*.51,6)}}}n.cyl(0,.014,0,1.63,.044,Vh,1.63,64),n.cyl(0,.039,0,1.58,.023,ko,1.58,64),n.cyl(0,.051,0,1.545,.025,1255482,1.545,64),n.hoop(0,.071,0,1.36,.017,ci,wt/2);for(let s=0;s<4;s++){let r=wt*(.25+s*.5);for(let a=-4;a<=4;a++){let o=.85*Math.cos(r)+a*.117*Math.sin(r),c=.85*Math.sin(r)-a*.117*Math.cos(r);n.box(o,.072,c,.38+.05*(a%2),.017,.041,ci,[0,-r,0])}}n.box(0,.077,0,1.94,.028,1.94,ci),n.floor(0,0,1.83,1.83,"chip",1,1,.114);for(let s of[-1,1])for(let r=0;r<8;r++){let a=s*(.064+.197*r),o=Math.sin(a)*9.39,c=-Math.cos(a)*9.39;if(n.cyl(o,.42,c,.105,.82,"brass",.085,8),n.cyl(o,.82,c,.137,.108,ci,.068,8),n.cyl(o,.053,c,.16,.19,Vh,.12,8),r===7)break;let l=a+s*.197,h=Math.sin(l)*9.39,f=-Math.cos(l)*9.39;for(let d of[.28,.7])n.beam([o,d,c],[h,d,f],.035,d>.5?ci:Vh)}}var r_=14986585,zo=10311213,Hs=2437439,Wh=13937258;var Un=[0,0,0],Gh=[0,0,wt/2],o_=[wt/2,0,0],{sin:Vi,cos:Hh}=Math,Dd={jelly:{map:"quay",build:a_,mirror:!0,fog:15115632,far:56,sky:16771020,base:9025483,sun:16761213,key:4.25,fill:1.73,haze:[.74,.36,.18],angle:11.6,yaw:-.055,distance:17.38},ray:{map:"vault",build:c_,mirror:!0,fog:795954,far:39,sky:8175343,base:9537718,sun:7392756,key:2.06,fill:1.36,haze:[.12,.49,.69],angle:15.4,yaw:.053,distance:17.8},bug:{map:"pass",build:l_,mirror:!0,fog:10603713,far:42,sky:13233662,base:10794113,sun:16772533,key:4.16,fill:1.67,haze:[.92,1,.62],angle:16.1,yaw:-.087,distance:17.8},dragon:{map:"spire",build:h_,fog:1252426,far:50,sky:11125503,base:10256556,sun:11189247,key:2.68,fill:1.56,haze:[.3,.42,.89],angle:12.8,yaw:.022,distance:17.64}};function Ud(n){let t=n.battlefield;n.scene.fog=new ws(t.fog,20.5,t.far),n.scene.background.setHex(t.fog);let e=n.scene.children.find(i=>i.isHemisphereLight);e.color.setHex(t.sky),e.groundColor.setHex(t.base),n.clock={value:0},n.energy={value:0},n.crystals=[],n.effects.push(i=>n.clock.value=i),t.build(n),n.bossLamp=n.lamp(-3.81,2.98,1.89,4056570,5,6),n.battleLight=n.lamp(3.3,2.55,1,16756037,9,5),n.hit=n.lamp(0,1.56,1.5,8912895,0,5.88)}function Nd(n,t){let e=new Ge({side:je,depthWrite:!1,uniforms:{t:n.clock,power:n.energy},vertexShader:`varying vec3 ray;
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
      }`}),i=n.mesh(new Sr(69,48,24),e,0,4.7,16);i.renderOrder=-10,i.name=t?"aurora":"evening"}function sl(n,t,e,i,s=.028,r=Wh){let a=t;for(let o=1;o<=12;o++){let c=o/12,l=t.map((h,f)=>h+(e[f]-h)*c-(f===1?i*4*c*(1-c):0));n.beam(a,l,s,r),a=l}}function Ld(n,t,e,i){n.cyl(t,i*.5-.47,e,.17,i+.94,"wood",.158,10),n.cyl(t,i+.033,e,.184,.089,zo,.18,10);for(let s of[.12,.184,.248,.312])n.hoop(t,i-s,e,.172,.036,Wh,wt/2)}function a_(n){Nd(n,!1),n.water(0,-1.04,-24,114,92);for(let s=0;s<21;s++){let r=(s-10)*2.61,a=-27-n.r()*4.88;if(Math.abs(r-2.3)<5)continue;let o=1.44+2.74*n.r();n.cyl(r,-1.82,a,4.06,o,6895662,.02,9,Un,!1)}n.box(0,-.37,1.48,23,.51,7.61,"wood",Un,[6,2]);for(let s=0;s<16;s++){let r=-2.18+.481*s,a=-11.5;for(;a<11.49;){let o=Math.min(3.34+n.r()*3.99,11.5-a);n.box(a+o*.5,-.091-n.r()*.007,r,o-.018,.18,.467,"wood",Un,[o/2.94,.216],[15911837,14464128,16768195,13084034][s%4],!1);for(let c of[a+.129,a+o-.13])if(o>.45)for(let l of[-.132,.132])n.cyl(c,.002,r+l,.022,.008,Hs,.025,6,Un,!1);a+=o}}n.box(0,.018,-2.41,22.94,.203,.156,"walnut",Un,[7,1]);for(let s=-3;s<=3;s++){let r=s*3.15+.5;Ld(n,r,-2.25,.85),s<3&&sl(n,[r,.641,-2.25],[r+3.15,.641,-2.25],.396,.039),(s===-2||s===2)&&n.lantern(r,.909,-2.25,.76)}for(let s of[-1,1]){n.barrel(s*7.69,-1.38,1.28),n.barrel(s*8.57,-.93,.93),n.box(s*8.73,.526,-1.86,1.1,1.07,.89,"walnut"),n.pot(s*7.095,-1.38,.6,"pink"),n.cyl(s*8.21,2.96,-2.1,.128,6.12,"wood",.097,9),n.panel(s*8.19,3.55,-1.91,.72,2.41,"banner"),sl(n,[s*8.21,5.77,-2.1],[s*6.86,.19,-2.31],.24),Bo(n,s<0?-8.16:.1,s<0?.1:8.16,5.35,-3.1),Ld(n,s*6.11,4.3,1.09),n.barrel(s*6.55,4.28,1.33),n.lantern(s*6.11,1.14,4.3,1.08);for(let r=0;r<5;r++)n.hoop(7.31*s,.054+.061*r,1.26,.511-.029*r,.039,Wh,wt/2);n.box(s*12.1,-.68,-12.5,10.1,1.28,4.1,"quaywall",Un,[4,2]);for(let r=0;r<2;r++)zi(n,s*(9.76+5.46*r),-.05,-11-r*1.48,5.31,3.45,r?"custom":s<0?"watch":"house",1);n.rail(s<0?-16:7.2,s<0?-7.2:16,-10.51,0,!0,.56),n.lantern(s*7.17,-.03,-10.38,1,1.33);for(let r=0;r<4;r++){let a=s*(6+r*3.95),o=-21-r*1.68;Br(n,a,-1.58,o,1.73,2.7+n.r()*3.01,13074784,r%2?"greenroof":"clay")}}Oo(n,-3.22,-8.36),Oo(n,4.72,-9.41),Oo(n,10.54,-19.2,!1);let t=-2.12,e=-17.59;n.cyl(t,-1.23,e,3.56,1.42,"quaywall",2.44,10),Br(n,t,-.94,e,.72,4.67,16310200,"clay"),n.cyl(t,3.029,e,.751,.97,7287591);for(let s=0;s<9;s++){let r=ae*s/9;n.panel(t+.76*Vi(r),3.035,e+.76*Hh(r),.423,.69,"window",[0,r,0])}for(let s of[.59,1.85,3.45])n.cyl(t,s,e,.739,.27,9644837);n.cyl(t,2.43,e,1.112,.156,"wood"),n.glow(t,2.97,e+.91,16759883,3.44,1.8);let i=n.luminous(new Sr(.128),t,3.105,e+.85,16766813,3.8);n.effects.push(s=>i.material.color.setHex(16761157).multiplyScalar(1.46+5*Math.max(0,Hh(s*1.7))**9)),n.glow(4.37,3.93,-25,16758370,9.54,.96),n.glow(4.38,3.92,-25,16769447,3.38,1.86),n.lamp(1.7,3.7,-2.5,16745524,14,8),n.lamp(-6.24,2,-.33,16755802,6,4.1)}function c_(n){n.water(0,-1.09,-7.2,47,42,!1,!0),n.box(0,-.397,.91,22.5,.7,6.94,"brass",Un,[6,2]);for(let e=-5;e<=5;e++){let i=e*2.04;n.box(i,-.074,.94,2.012,.148,6.86,"slate",Un,[.76,2.47],8753305);for(let s of[-2.35,4.16]){n.box(i,.014,s,2.03,.036,.23,"brass");for(let r of[-.868,.868])n.cyl(i+r,.046,s,.056,.034,zo,.058,6)}for(let s=0;s<5;s++)n.box(i,.012,-1.79+s*.129,1.23,.028,.081,Hs)}for(let e of[-.99,2.3]){for(let i of[-.115,.115])n.box(0,.018,e+i,22.45,.042,.054,zo);for(let i=-8;i<=8;i++){let s=n.luminous(new le(1.21,.028,.055),1.32*i,.03,e,445406);n.effects.push(r=>s.material.color.setHex(2285546).multiplyScalar(.23+1.62*Math.max(0,Hh(r*3.46-i*.51*Math.sign(e)))**7+n.energy.value*.55))}}n.box(0,2.44,-10,30,13,1.06,"brick",Un,[6,4],3293519);for(let e of[-1,1]){let i=e*5.54;n.arch(i,1.91,-8.13,3.14,"slate"),n.water(i,1.16,-8.63,4.52,5.55,!0,!0);for(let r of[-2.98,2.98])n.column(i+r,-8.18,11,.46,"slate",-3);n.wheel(i,1.38,-6.81,2.674,.362*e),n.cog(i,1.38,-6.47,1.04,-.558*e,8607041),n.hoop(i,1.38,-6.21,.42,.064,r_),n.glow(i,1.38,-6.03,1502975,2.4,.79),Vr(n,i,-1.012,-5.93,4.12,113);for(let r=0;r<3;r++){let a=e*(8.03+.74*r),o=-3.9+r*.8;n.cyl(a,2,o,.291,10,"brass");for(let c of[-.27,.47,2.98,3.36,5.37])n.cyl(a,c,o,.387,.165,Hs);e===1&&n.cyl(0,4.49+r*.436,-7.62,.158,23,"brass",.158,12,Gh)}let s=e*1.89;n.cyl(s,1.6,-6.53,.297,8.62,"brass");for(let r=-1;r<=4;r++)n.cyl(s,r+.27,-6.53,.377,.121,Hs);n.lantern(s,2.67,-6.113,.82),sl(n,[e*10.21,5.79,-4.23],[e*.49,4.46,-6.13],1.32,.068,Hs),sl(n,[e*10.3,6.55,-4.22],[e*.48,4.81,-6.12],1.11,.034,zo),n.rail(e<0?-11:6.37,e<0?-6.37:11,-2.24,0,!0,.89),n.lamp(e*5.2,2.05,-4.71,e<0?3312639:16738343,17,6.2),n.lantern(e*7.86,.02,-1.3,1.09,1.92,!0);for(let r of[.62,1.05]){n.cyl(e*7.85,r,3.21,.165,4.24,"brass",.165,14,Gh);for(let a=0;a<3;a++)n.cyl(e*(6.11+a*1.21),r,3.21,.219,.102,Hs,.224,12,Gh)}}n.box(0,1.18,-7.23,3.71,6.48,1.21,"walnut",Un,[3,1]),n.panel(0,1.095,-6.59,3.47,4.51,"lift"),n.cyl(0,2.21,-6.27,1.31,.39,Hs,1.31,36,o_),n.put(new _n(1.145,56),"dial",0,2.21,-6.054),n.hoop(0,2.21,-6.017,1.134,.064,zo);let t=n.luminous(new le(.061,.946,.041).translate(0,.399,0),0,2.21,-5.97,16737067,2.42);n.effects.push(e=>t.rotation.z=.69*Vi(e*1.81)-n.energy.value*.64),n.lamp(0,2.89,-4.47,16741934,7.33,4.5),n.lamp(0,.39,-1.35,1223386,3.3,3.14)}function l_(n){n.water(0,-1.25,-14,64,57);for(let o=-8;o<=8;o++){let c=o*2.38,l=-16-n.r()*3.4,h=5.43+3.27*n.r();n.box(c,h/2-2.71,l,2.89,h,3.82,"moss",Un,[1.4,3],9945508,!1),n.tree(c,l,h*.78,o%4?"pine":"autumn",h-2.71),(Math.abs(o)<2||o===4||o===-4)&&n.water(c,h*.5-2.75,l+1.97,2.34,h,!0,!0),n.plant(c,h-2.79,l+1.92,2.26,"ivy",!1)}for(let o=-2;o<=2;o++){let c=o*5.6;n.column(c-2.8,-11,5.43,.54,"moss",-2.16),n.arch(c,1.19,-11,2.79,"moss"),n.box(c,3.99,-11,5.61,.66,1.21,"moss",Un,[3,1]),n.rail(c-2.8,c+2.8,-10.58,4.32,!0,.42);for(let l=0;l<7;l++)n.plant(c-2.62+l*.84,3.72+n.r()*.45,-10.29,1.05+n.r(),l%3?"ivy":"leaves",!1)}n.box(0,-.74,1.16,21,1.38,6.42,"moss",Un,[7.7,2.4]),n.floor(0,1.16,20.98,6.41,"moss",5.4,2,-.008,14014114);for(let o=0;o<14;o++){let c=(o-6.5)*1.5;n.box(c,.056,-1.768,1.462,.207,.455,"cobble"),o%3!==0&&n.plant(c,.188,-1.74,.61+n.r()*.42,"grass",!1),o%4===0&&n.plant(c-.27,.187,-1.48,.62,"daisy",!1)}for(let o of[-1,1]){for(let c=0;c<4;c++){let l=o*(3.82+c*2.01),h=-7.5+n.r()*1.7,f=n.r()*2.17+1.93;n.box(l,f*.5-1.75,h,2.48,f,3.4,"moss"),n.tree(l,h,4.54+n.r()*1.93,c===1&&o<0||c===2?"autumn":"leaves",f-1.76);for(let d=0;d<4;d++)n.plant(l-.93+d*.57,f-1.68,h+1.71,.87+n.r()*.91,"ivy",!1)}for(let c=0;c<2;c++){let l=o*(1.85+c*1.17),h=1.98-c*.54,f=-7.54-c*.71;n.box(l,h*.5-1.01,f-.51,1.44,h+2.12,1.11,"moss"),n.water(l,h*.5-.67,f+.096,1.24,h+1.34,!0,!0),Vr(n,l,-1.17,f+.24,1.46,102),n.glow(l,-.73,f+.29,9107963,3.58,.63)}n.tree(o*8.47,-1.23,5.85,o<0?"autumn":"leaves",0),n.rail(o<0?-8.3:5.42,o<0?-5.42:8.3,-1.67,.08,!0,.69),n.column(o*7.17,-1.47,2.32,.264,"moss"),n.lantern(o*7.17,2.33,-1.47,.87);for(let c=0;c<14;c++){let l=(4.25+n.r()*4.16)*o,h=2.96+n.r()*.82;n.plant(l,.28,h,.63+n.r()*.746,c%4===1?"daisy":c%3?"grass":"ivy",!1)}n.tree(o*8.91,3.74,5.44,o>0?"autumn":"leaves",-.87);for(let c=0;c<6;c++)n.plant(o*(6.77+.3*Vi(c)),.88+c*.27,4.02,.83+n.r(),c%3?"leaves":"pink",!1);il(n,4.71*o,.81,83,[16772471,16744769,16761672,11747607]),n.lamp(o*4.2,1.2,-2.43,8182641,4.9,5.81)}for(let o of[-1,1])for(let c=0;c<5;c++){let l=o*(1.47+.28*c),h=-7.27-c*.14;n.plant(l,1.88-.118*c,h,.55+n.r()*.71,"ivy",!1),n.plant(o*(3.29+n.r()*1.47),.26+n.r()*1.6,-4.86,1.24+c*.23,"leaves")}n.wheel(-6.83,.223,-5.68,1.412,.267);for(let o of[-1,1]){let c=n.glow(1.27*o,-.54,-6.54,10350330,4.27,.76);n.effects.push(l=>{c.position.y=-.5+.116*Vi(1.87*l+o),c.scale.x=6.32+.49*Vi(l+1.25*o)});for(let l=0;l<14;l++){let h=o*(1.71+l*.287),f=.184+n.r()*.14;n.plant(h,f,-1.9,.56+.51*n.r(),l%4?"grass":"daisy",!1)}}n.lamp(.31,3.4,-5.13,9567730,17.1,7.4);let t=49,e=new Vn(1,0),i=new cn,s=new Ui(e,i,t),r=new we;s.frustumCulled=!1,n.scene.add(s);let a=Array.from({length:t},(o,c)=>(s.setColorAt(c,new Bt([16757010,15881245,16507487,10467873][c%4])),[n.r(),n.r(),n.r(),n.r()]));n.effects.push(o=>{for(let[c,[l,h,f,d]]of a.entries()){let u=(l+o*(.099+.062*h))%1,p=h*24-12+u*3.4+.61*Vi(o*1.5+c),x=3.62+7.38*Te.smoothstep(Math.abs(p),7.6,9.75);r.position.set(p,6.45-7.17*u,f*x-7.02+Vi(o+c)*.35),r.rotation.set(o*3+c*.47,1.46*c+o*.96,Vi(c+o*2.53)),r.scale.set(.087,.013,.048).multiplyScalar(.63+.7*d),r.updateMatrix(),s.setMatrixAt(c,r.matrix)}s.instanceMatrix.needsUpdate=!0})}function h_(n){Nd(n,!0),n.cyl(0,-.83,0,9.76,1.6,"slate",9.76,56);let t=n.mesh(new _n(9.69,64),new Fe({map:n.tex("slate"),color:9018051,shininess:29,specular:13210978}),0,0,0);t.material.map.repeat.set(4,4),t.rotation.x=-wt/2,t.receiveShadow=!0,Pd(n,t);for(let e=-9;e<=9;e++){let i=e*2.31,s=-21-n.r()*6,r=6+n.r()*4.14;Br(n,i,-8,s,.92+.63*n.r(),r,4279928,e%3?"greenroof":"redroof"),n.glow(i,r-8.91,s+1.42,16760153,2.07,.89)}for(let e of[-1,1]){n.column(e*8.77,-5.66,13,.538,"slate",-4.36),n.panel(e*8.75,3.71,-5.03,1.09,3.72,"banner"),n.cog(e*8.76,2.13,-4.85,1.3,.19*e);for(let i=0;i<3;i++){let s=e*(3.74+i*1.59),r=-8.23+i*1.18,a=.91+.52*i;n.column(s,r,a,.171,"brass"),n.crystals.push(n.gem(s,a+.66,r,.226+i*.027,9437183))}n.column(e*6.34,4.31,1.65,.284,"slate"),n.lantern(e*6.34,1.67,4.31,1.02),n.lamp(e*6.12,.86,-4.15,2252799,9,6.8)}el(n,0,2.74,-11.37,2.57);for(let e=0;e<3;e++){let i=n.luminous(new ai(3.81+e*.59,.018,6,112,5.45),0,2.74,-11.38,e===1?4713724:16757856,1.99);n.effects.push(s=>i.rotation.set(.38+e*.81,1.09*e-.42,s*(e===1?.27:-.16),"ZYX"))}for(let e of[-1,1])for(let i=0;i<6;i++){let s=a=>[e*(3.24+a*1.33),3.77+.76*Vi(a*2.58+e),-13.98-a*.32],r=s(i);n.glow(...r,16768906,.71,1.26),i&&n.beam(s(i-1),r,.021,14596476)}n.lamp(0,2.76,-7.86,3395327,16,7.9)}function Fd(n){for(let t of n.scene.children){if(!["wood","moss","slate","quaywall","cobble","walnut","brass"].includes(t.name))continue;let e=t.material;e.customProgramCacheKey=()=>n.pic+"-etched-"+t.name,e.onBeforeCompile=i=>{i.uniforms.t=n.clock,i.vertexShader=`varying vec3 wp;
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
        #include <opaque_fragment>`)}}}var $t=15383142,Vo=12018233,Ue="brass",Xh=1123636,rl=16772540,he=4718559,ol=7453439,Mn=16759880,Gr=16731974,Go=[wt/2,0,0],u_=[0,0,0],{cos:Ws,sin:Gi}=Math,ke=(n,t=0)=>.23+.76*(.5+.5*Ws(n-t))**6,qh=n=>{let t=n%3.2;return t<.72?t%.24<.12:t>.88&&t<1.45};function f_(n){let t=[],e=(l,h,f,d,u,p,x,g=0)=>t.push({x:l,y:h,z:f,w:d,h:u,d:p,value:x,rz:g});function i(){if(!t.length)return;let l=new Ui(new le,new Oe,t.length),h=new we,f=new Bt;t.forEach(({x:d,y:u,z:p,w:x,h:g,d:m,rz:y},v)=>{h.position.set(d,u,p),h.scale.set(x,g,m),h.rotation.z=y,h.updateMatrix(),l.setMatrixAt(v,h.matrix)}),n.scene.add(l),n.track.push(l),n.effects.push((d,u,p)=>{t.forEach(({value:x},g)=>{let m=x(d,u,p);Array.isArray(m)?f.setHex(m[0]).multiplyScalar(m[1]):f.setHex(m),l.setColorAt(g,f)}),l.instanceColor.needsUpdate=!0})}function s(l,h,f,d=.04,u=$t){let p=new k(...l),x=new k(...h),g=p.clone().lerp(x,.54);g.y+=f;let m=new Ni(p,g,x);n.put(new Is(m,16,d,6,!1),u,0,0,0)}function r(l,h,f=$t,d=.075){for(let u=1;u<h.length;u++){let[p,x]=h[u-1],[g,m]=h[u],y=Math.atan2(m-x,g-p);n.box((p+g)/2,l,(x+m)/2,Math.hypot(g-p,m-x)+d*.33,.016,d,f,[0,-y,0],[1,1],16777215,!1)}}function a(l,h,f,d=.56){n.floor(l,f,d,d,"via",1,1,h+.02),n.cyl(l,h+.034,f,d*.114,.03,$t,d*.086,8,u_,!1)}function o(l,h,f,d,u=1){n.cyl(l,h,f-.12,d*1.08,.22,Ue,d*1.08,36,Go),n.put(new _n(d,48),"chrono",l,h,f+.015),n.hoop(l,h,f+.07,d,.038,rl),n.hoop(l,h,f+.08,d*1.055,.04,Vo);let p=n.luminous(new le(.04,.78*d,.037).translate(0,.34*d,0),l,h,f+.092,he);n.effects.push((x,g)=>{p.rotation.z=-x*(typeof u=="function"?u(g):u)}),n.cyl(l,h,f+.13,.085,.095,$t,.085,12,Go)}function c(l,h,f,d,u,p){n.cyl(l,h+u*.5,f,d*.88,u*.89,Xh,d*.88,20);for(let x of[-1,1])n.cyl(l,h+u*(.5+x*.415),f,d,.16,Ue,d,24),n.hoop(l,h+u*(.5+x*.35),f,d*.93,.032,rl,wt/2);for(let x=0;x<8;x++){let g=x*ae/8;n.cyl(l+d*.91*Ws(g),h+u*.5,f+d*.91*Gi(g),.041,u*.84,$t)}for(let x=0;x<9;x++){let g=h+u*(.2+x*.073);e(l,g,f+.904*d,d*.77,u*.045,.052,(m,y,v)=>{let b=p(m,y,v);return b>x?[b<5?Gr:he,1.1+.35*Gi(m*2+x*.2)]:2110268})}n.cyl(l,h+u*.94,f,d*.95,u*.13,Ue,d*.48,20),n.cyl(l,h+u*1.025,f,d*.36,u*.13,Xh,d*.27,12),n.glow(l,h+u*.54,f+d,he,d*2.6,.26)}return{a:n,light:e,wire:s,trace:r,via:a,chrono:o,tank:c,finish:i}}function Yh(n,t,e){let i;n.effects.push((s,r,a,o)=>{let c=Number(t(r));i=s&&i!=null?Te.damp(i,c,5.6,o):c,e(i)})}function d_({a:n,trace:t,light:e,wire:i,via:s,chrono:r}){n.floor(0,.95,4.39,4.39,"die",1,1,.07),n.floor(0,6.2,3.52,2.4,"indigo",2,1,.021);for(let a of[-1,1]){for(let h=0;h<4;h++){let f=a*(1.26+h*1.71);n.floor(f,9.06,1.61,2.79,"indigo",1,1,.018),n.floor(f,10,1.01,1.01,"bond",1,1,.032);let d=[f,.07,10.16],u=[f*1.15,-.18,12.04];i(d,u,1.47+.16*h,.047,$t),n.box(u[0],-.51,u[2],1.02,.6,1,Ue),n.floor(u[0],u[2],.94,.94,"bond",1,1,-.198),t(.04,[[f,9.48],[f,8.74],[f-a*.26,8.48],[.55*a,8.48]],$t,.045)}for(let[h,f]of[.36,.68,1,1.32].entries())t(.054,[[f*a,3.15],[f*a,6.73-h*.23],[(f+.61)*a,7.34-h*.23],[a*(3.08+.32*h),7.34-h*.23],[a*(4.3+.32*h),6.12-h*.23],[a*(4.3+.32*h),5.05]],h%2?Vo:$t,.078);for(let h=0;h<13;h++)e(a*.365,.072,3.42+h*.31,.066,.025,.15,(f,d)=>[d.stage>1?he:Mn,ke(-f*4,h*.72)*1.6]);s(a*4.98,.05,6.13,.86);for(let h of[-1.31,3.21])t(.045,[[2.21*a,h],[4.9*a,h],[5.5*a,h+.5],[9.04*a,h+.5]],$t,.063),s(a*9.04,.044,h+.5,.45);for(let h=0;h<4;h++){let f=a*(2.48+h*.68);t(.042,[[f,-1.27],[f,-1.89],[f+a*.32,-2.21]],Vo,.054),n.floor(f+a*.32,-2.22,.31,.31,"bond",1,1,.058)}let o=5.57*a;for(let h of[-1,1]){let f=o+h*2.72;n.box(f,2.74,-2.71,.31,5.31,.27,Ue);for(let d=0;d<8;d++)e(f,1.01+d*.45,-2.552,.11,.28,.038,(u,p)=>[p.stage<2?Mn:he,ke(u*3,d*.65)+.12]);i([f,4.74,-2.58],[o+h*.97,4.16,-2.54],.5,.052)}for(let h=0;h<6;h++)n.floor(a*(2.17+h*1.23),-10.94,1.17,1.17,h%2?"via":"indigo",1,1,2.44);for(let h=0;h<3;h++)t(2.435,[[1.5*a,-10.21+h*.18],[7.32*a,-10.21+h*.18],[(8.15+h*.2)*a,-11.04],[(8.15+h*.2)*a,-12.67]],$t,.07);let c=a*.79;n.cyl(c,3.85,-10.65,.061,2.27,$t);let l=n.mesh(new Rn(.21,.19,.24,14),new Fe({color:$t,emissive:9258513}),c,4,-10.65,!0);n.effects.push((h,f)=>{l.position.y=3.96+.42*Gi(h*2)+(a>0&&f.stage>=1?.39:0)});for(let h=0;h<8;h++)n.box(c+a*.16,3.28+h*.22,-10.61,h%2?.13:.27,.035,.05,rl)}for(let a=0;a<7;a++){let o=-8.18+a*.86;e(o,3.82,-2.075,.46,.135,.04,(c,l)=>[$t,l.reserve==="shore"?c===0?1.7:1.15+ke(c*2.1,a*.75):.08]),e(-o,3.82,-2.075,.46,.135,.04,(c,l)=>[he,l.reserve==="signal"?qh(c)||!c?2.2:.32:.08])}for(let a=0;a<5;a++)e(-10.84+(a-2)*.36,5.04,-13.018,.24,.26,.03,(o,c)=>[c.pump>=2?he:Gr,c.pump>=2?1.3:ke(4*o,a*.52)+.33]);r(-5.57,4.65,-2.34,1.12,a=>a.stage>=4?2.3:1.15),ki(n,5.57,4.62,-2.204,2.34,2.27,1327956),ki(n,-10.84,6.43,-13.214,3.51,2.48,2577226),ki(n,5.92,7.03,-13.214,3.49,3.5,2110805),n.panel(5.57,4.62,-2.25,2.32,2.27,"register"),n.panel(-10.84,6.43,-13.26,3.49,2.46,"cell"),n.panel(5.92,7.03,-13.26,3.48,3.48,"die"),n.floor(0,-11.04,3.11,3.11,"via",1,1,2.463);for(let a=0;a<16;a++){let o=-3-(a+.5)*5/16;for(let c of[-1,1])e(c*1.77,.078+2.4*(a+.5)/16,o,.083,.028,.204,(l,h)=>[h.pump>=2?he:Mn,ke(l*4,a*.5)+.26])}}function p_({a:n,light:t,chrono:e,trace:i,via:s}){n.floor(0,1,3.56,3.61,"chrono",1,1,.04);for(let c of[-1,1])e(3.75*c,3.31,-5.06,1.02,c<0?1.65:.825),n.cog(c*1.85,3.36,-5,.64,c*.42),i(.05,[[1.79*c,1],[2.15*c,1],[2.82*c,.33],[3.47*c,.33],[3.47*c,-.82]],$t,.084),s(c*2.82,.05,.33,.5);let a=n.mesh(new le(.075,2.21,.085).translate(0,-1.08,0),new Fe({color:$t}),0,3.42,-4.19,!0),o=n.mesh(new Rn(.31,.31,.19,20),new Fe({color:$t,emissive:6305032}),0,0,0,!0);o.rotation.x=wt/2,o.position.set(0,-2.19,0),a.add(o),n.effects.push(c=>a.rotation.z=.24*Gi(c*3.3)),n.cyl(0,.33,-3.82,.73,.64,"walnut",.84,20);for(let c=0;c<3;c++){let l=[0,-3.75,3.75][c],h=4/2**c;for(let f=0;f<8;f++)t(l+(f-3.5)*.2,2.02,-4.38,.147,.12,.05,(d,u)=>[c===0?Mn:he,Math.floor(d*h)%8===f?2:u.finds.includes("divider")&&f%(1<<c)===0?.68:.07])}}function m_({a:n,light:t,trace:e,via:i}){for(let s=-1;s<=1;s++){let r=s*3.56;n.box(r,2.99,-4.94,3.37,3.72,.28,"walnut"),n.panel(r,2.98,-4.784,3.22,3.55,"register");for(let a=0;a<4;a++)t(r+(a-1.5)*.802,2.62,-4.74,.34,.065,.042,(o,c)=>c.finds.includes("tickets")&&s===1&&a>=2?[Gr,1.4]:[Mn,Math.floor(o*2)%4===a?1.5:.14]);n.box(r,4.88,-4.82,3.48,.15,.47,Ue)}for(let s of[-1,1]){let r=s*.96;n.box(r,.46,1.14,.47,.93,1.44,Ue),n.box(r,.97,1.14,.49,.14,1.47,"walnut"),n.floor(r,1.14,.45,1.36,"bond",1,3,1.055),t(r,.72,1.884,.325,.12,.04,a=>[s<0?Mn:he,qh(a+s*.18)?1.22:.11]);for(let a=0;a<6;a++){let o=-3.65+a*.58;e(.056,[[.38*s,o],[1.93*s,o]],a%2?$t:Vo,.058),i(.39*s,.056,o,.39)}e(.062,[[.96*s,-4.38],[.96*s,.4]],$t,.06)}n.floor(0,6.46,3.62,2.55,"indigo",2,1,-.86)}function g_({a:n,light:t,tank:e,trace:i,wire:s,via:r}){let a=n.mesh(new le(1.85,2.83,.36),new Fe({map:n.tex("lift")}),9.02,-3.06,6.3,!0);Yh(n,o=>o.pump>=4,o=>{a.position.y=-3.03+2.96*o});for(let o of[-1,1])n.cyl(9.02+o*.96,-.38,6.31,.087,3.16,Ue),t(9.02+o*.96,1.24,6.31,.2,.15,.2,(c,l)=>l.pump>=4?he:Mn);for(let o of[-1,1]){for(let c=0;c<3;c++){let l=o*(7.59+c*1.09);e(l,-.27,-3.81,.49,3.66+c*.83,(h,f)=>f.pump>=2?8+Gi(h*2):5+3.6*Ws(h*2-c*.6)),s([l,3.43+c*.86,-3.81],[o*5.37,2.6,-4.44],2.1+c*.11,.068)}n.panel(o*4.87,.69,-2.084,1.86,1.12,"cell");for(let c=0;c<4;c++){let l=o*(2.37+c*1.34);r(l,.027,1.82,.88),i(.043,[[l,1.41],[l,.62],[l+.29*o,.33],[l+.29*o,-.4]],$t,.078)}for(let c=0;c<10;c++){let l=3.38+2.72*(c+.5)/10,h=.069-1.5*(c+.5)/10;t(o*.91,h,l,.16,.026,.21,(f,d)=>[d.pump>=2?he:Gr,ke(f*(d.pump>=2?4:2),c*.78)+.17])}}for(let[o,c]of[-.52,.53].entries()){n.floor(0,c,19.68,.74,"indigo",18,1,.022),i(.047,[[-9.82,c],[9.82,c]],o?4351082:Vo,.26);for(let l of[-1,1])i(.043,[[-9.6,c+.241*l],[9.6,c+.241*l]],$t,.042);for(let l=0;l<36;l++)t(-9.29+.53*l,.067,c,.44,.022,.084,(h,f)=>{let d=f.pump>=2,u=!d&&l>18?Math.max(.14,.8+.65*Gi(2*h)):.94;return[d?o?ol:he:o?9466752:Gr,u*(.25+ke(h*(d?5:2),(o?-l:l)*.47)*1.3)]})}for(let o=0;o<9;o++){let c=(o-4)*2.06;n.floor(c,7.65,2,2.09,"indigo",1,1,-1.458),t(c,-1.429,7.65,1.8,.015,.11,(l,h)=>[h.reserve==="shore"?$t:he,h.pump>=4?ke(l*4*(h.reserve==="shore"?-1:1),o)+.3:.12])}n.floor(0,10.34,1.61,1.61,"via",1,1,-1.465);for(let o=0;o<5;o++)n.box(.21*o-1.96,-1.29+o*.055,11.34,.09,.36+o*.11,.19,$t)}function x_({a:n,light:t,trace:e,via:i,wire:s}){n.floor(1.2,-.62,3.58,1.77,"ivory",2,1,.023),n.floor(1.2,-.62,3.28,1.47,"die",1,1,.038);for(let a of[-1,1]){let o=n.mesh(new le(1.07,.14,.17).translate(-a*.535,0,0),new Fe({color:$t}),7.49+a*1.08,1.52,-1.16,!0);n.cyl(7.49+a*1.08,1.52,-1.06,.18,.19,Ue,.18,10,Go),Yh(n,c=>c.stage>=5,c=>{o.rotation.z=-a*c*1.45}),t(7.49+a*.27,3.17,-1.18,.42,.144,.065,(c,l)=>l.stage>=5?he:Mn)}n.box(1.19,.216,1.93,2.09,.433,.87,"walnut"),n.box(1.19,.46,1.93,2.16,.06,.92,Ue);let r=[.25,1.25,1.77,2.08];for(let a=0;a<4;a++){let o=8>>a;for(let c=0;c<o;c++){let l=r[a]+.113*c;n.floor(l,1.93,.106,.7,"bond",1,1,.494),t(l,.51,1.93,.069,.022,.43,(h,f)=>[a%2===0?he:$t,f.stage>=5?a%2?.035:1.46:ke(h*3,a*1.45)+.08])}}for(let a=0;a<4;a++){let o=3.09+a*.678;for(let c=0;c<8>>a;c++){let l=1.12+c*.437;n.box(o,l,-3.86,.56,.405,.23,Ue),n.panel(o,l,-3.73,.51,.35,"bond"),t(o,l,-3.71,.36,.184,.022,(h,f)=>[a%2?$t:he,f.stage>=5?a%2?.025:1.55:.11+ke(h*3,a*1.4)])}e(.048,[[o,-3.08],[o,.79-a*.186],[o-.49,1.28-a*.186],[1.48+a*.13,1.28-a*.186],[1.48+a*.13,1.51]],$t,.049),i(o,.035,-2.96,.38)}for(let a of[-1,1]){s([1.2+a*1.04,.87,-2.82],[1.2+a*1.96,2.25,-3.85],.86,.044),e(.052,[[-5.32+a*.21,-1.28],[-5.32+a*.21,.7],[-4.39+a*.21,1.63],[-1.24+a*.21,1.63],[-.6+a*.21,1.03],[-.6+a*.21,-.41],[.17+a*.21,-1.18]],$t,.062);for(let o=0;o<6;o++)n.floor(a*(1.21+o*1.24),8.19,1.16,1.31,o%2?"via":"indigo",1,1,-1.35)}for(let a=0;a<48;a++){let o=-7.58+a*.145;for(let c=0;c<2;c++){let l=2.74+c*.57+Gi(a*ae*(c?3:1)/47)*.19;t(o,.057,l,.107,.022,.06,(h,f)=>[c?he:Mn,(f.stage>=4?c:!c)?1.15:.13])}}}function __({a:n,light:t,trace:e,via:i,chrono:s,wire:r}){let a=n.mesh(new le(3.6,.18,2.2).translate(1.8,-.09,0),new Fe({map:n.tex("indigo")}),12,.02,3.73,!0);Yh(n,l=>l.stage>=6,l=>{a.rotation.z=(1-l)*1.38});let o=new vn(3.53,1.89);for(let[l,h]of o.attributes.uv.array.entries())o.attributes.uv.array[l]=h*(l%2?2:4);let c=n.mesh(o,new Fe({map:n.tex("via"),shininess:24}),1.8,.014,0);c.rotation.x=-wt/2,a.add(c),n.cyl(12,0,3.73,.117,2.54,Ue,.117,12,Go);for(let l of[-1,1]){n.cyl(12,0,3.73+l*1.28,.21,.2,$t,.21,10,Go),n.hoop(12,0,3.73+l*1.386,.156,.031,Xh);let h=n.mesh(new le(3.49,.024,.058),new Oe({color:$t}),1.8,.028,l*.78);a.add(h),n.effects.push((f,d)=>h.material.color.setHex(d.stage>=7?he:$t).multiplyScalar(.44+ke(f*3,0)))}for(let l of[-1,1]){let h=n.mesh(new le(3.6,.12,.091),new Fe({color:$t}),1.8,.03,l*1.012,!0);a.add(h);for(let f of[11.94,15.62])n.cyl(f,-.73,3.73+l*1.15,.14,4.3,Ue),n.cyl(f,1.51,3.73+l*1.15,.22,.17,$t),t(f,1.71,3.73+l*1.15,.19,.22,.19,(d,u)=>u.stage>=6?he:Mn);r([11.94,1.49,3.73+l*1.15],[15.62,1.49,3.73+l*1.15],-1.67,.047,Ue)}n.box(16.95,-1.6,3.655,2.7,3.18,3.41,"moss"),n.floor(16.95,3.655,2.7,3.41,"via",1,1,.012),n.box(16.95,2.6,1.52,2.91,6.54,.85,"indigo"),n.panel(16.95,1.82,1.97,2.44,3.6,"lift"),n.arch(16.95,2.39,2.03,1.21,"brass"),zr(n,16.95,2.39,2.14,1.21,2316116);for(let l of[-1,1]){n.box(16.95+l*1.35,2.94,1.95,.157,5.85,.232,"wood");for(let h of[.38,2.41,3.82,5.68])n.box(16.95+l*1.35,h,1.98,.29,.145,.33,Ue)}n.box(16.95,5.96,1.51,3.28,.19,1.41,"greenroof",[.22,0,0],[2,1]),s(16.95,4.66,2.14,.91,l=>l.stage>=7?2.5:0);for(let l of[-1,1])n.plant(16.86+l*.98,-.46,5.43,1.7,"ivy",!1),n.plant(17.07+l*.57,.22,5.22,.91,l<0?"pink":"grass",!1);n.lantern(18.09,.03,5.16,1,1.53,!0),n.rail(15.7,18.2,5.32,0,!0,.48),n.cyl(0,-.06,1.48,.73,1.78,Ue,.6,16),n.cyl(0,1.14,1.48,.35,1.27,"slate"),s(0,1.77,1.94,.99,l=>.72+l.relay.length*.52),n.cog(0,1.76,1.35,1.31,.28);for(let l of[-1,1]){n.beam([0,1.7,1.43],[l*2.84,1.7,1.43],.105,Ue);for(let h of[-3.44,3.72])n.beam([l*2.84,1.7,1.43],[l*2.84,1.7,h],.092,Ue),n.beam([l*2.84,1.7,h],[l*4.66,1.7,h],.074,$t),n.cyl(l*2.84,-.12,h,.22,3.74,"slate"),n.cyl(l*2.84,1.7,h,.36,.27,Ue),t(l*2.84,1.96,h,.27,.28,.27,(f,d)=>[d.relay.length===3?he:Mn,ke(f*4,h<0?0:1.9)+.3]);for(let[h,f,d,u]of l===1?[[6.04,-.45,0,2]]:[[-7.72,-9.76,2.1,0],[0,-15.35,3.55,1]]){s(h,d+3.14,f-.27,.88,p=>p.relay.length===3?2.5:p.relay.includes(u)?1.87:.27);for(let p of[-1,1])n.beam([h+p*.61,d,f-.23],[h+p*.61,d+2.74,f-.23],.057,$t),t(h+p*.61,d+1.58,f-.14,.067,1.75,.066,(x,g)=>[g.relay.length===3?ol:g.relay.includes(u)?$t:he,.4+ke(x*4,g.relay.length===3?0:u)*1.36])}r([0,2.31,1.39],[l*4.11,3.28,-6.38],2.48,.044);for(let[h,f,d]of[[5.91,0,5],[-8,2.1,4]]){l===1&&n.floor(0,h,d*2,1.52,"indigo",d*2,1,f+.027),e(f+.05,[[-d,h+l*.49],[d,h+l*.49]],$t,.085);for(let u=0;u<d*2;u++){let p=u-d+.5;l===1&&i(p,f+.046,h,.68),t(p,f+.064,h+l*.49,.48,.015,.047,(x,g)=>[g.stage>=6?he:Mn,.13+ke(x*4,l*(u-d)*.95+(f?1.2:0))])}}n.floor(8*l,3.04,3.67,3.67,"chrono",1,1,.042)}for(let l=0;l<3;l++)n.floor(0,2.4+l*.77,.75,.75,"via",1,1,.04)}function v_({a:n,light:t,wire:e,trace:i,via:s}){n.floor(0,4,3.54,3.54,"die",1,1,.071);for(let r=0;r<8;r++){let a=ae*r/8,o=3.1*Ws(a),c=4+3.1*Gi(a);n.floor(o,c,.9,.9,"bond",1,1,.04),t(o,.07,c,.42,.023,.42,(l,h)=>[h.checked?he:$t,h.checked?1.5:.12+ke(l*3,r*.78)])}for(let r of[-1,1]){let a=4.32*r;for(let o=0;o<4;o++){let c=r*(2.45+o*1.28),l=6.73-.49*o;n.box(c,l,-16.41,1.16,3.94,.38,"brass"),n.panel(c,l,-16.193,.99,3.52,"indigo"),Nh(n,c,l,-16.164,1.14,3.93);let h=r<0?4-o:5+o,f=["","bc","abged","abgcd","fgbc","afgcd","afgecd","abc","abcdefg"][h];for(let[d,[u,p]]of[[0,1],[1,.5],[1,-.5],[0,-1],[-1,-.5],[-1,.5],[0,0]].entries())f.includes("abcdefg"[d])&&n.box(c+u*.15,l+1.27+p*.263,-16.107,u?.054:.3,u?.233:.05,.05,rl);for(let d=0;d<4;d++)t(c,l-1.28+d*.58,-16.14,.56,.416,.04,(u,p)=>[p.checked?he:r>0?Mn:ol,p.checked?qh(u-h*.12+3.2)?2:.59:.19+ke(u*2,o*.43+d*.64)]);e([c,l+1.98,-16.4],[.35*r,7.17,-16.33],2.11+.36*o,.047,$t),i(3.446,[[c,-15.2],[c,-13.64],[c*.8,-12.46],[1.07*r,-12.46]],$t,.057)}for(let o=0;o<4;o++)s(r*(2.2+o*1.23),1.843,-5,.75);for(let o=0;o<3;o++)i(.046,[[1.77*r,4+o*.21],[a,4+o*.21],[a+r*.64,3.36+o*.21],[7.42*r,3.36+o*.21],[7.42*r,1.25]],$t,.083)}for(let r=0;r<8;r++){let a=4.69+r%4*.54,o=-6.27+.52*Math.floor(r/4);n.floor(a,o,.51,.5,r%4===0||r%4===3?"via":"bond",1,1,1.842),t(a,1.86,o,.153,.018,.153,(c,l)=>[l.trim?he:$t,l.trim?1.38:.21])}n.floor(0,-13.29,3.67,3.67,"chrono",1,1,3.46);for(let r=0;r<11;r++)t(0,1.88+1.6*(r+.5)/11,-8-3*(r+.5)/11,.87,.03,.09,(a,o)=>[o.checked?he:$t,.23+ke(a*3,r*.56)])}function y_({a:n,light:t,wire:e,tank:i,chrono:s,via:r,trace:a}){let o=c=>c?.foes?.find(l=>l.pic===n.pic);for(let c of[-1,1])if(n.pic==="jelly"){for(let l=0;l<4;l++){let h=c*(2.24+l*1.34),f=h*1.3;n.floor(h,-1.49,1.15,1.34,"bond",1,1,.012),n.cyl(f,.18,-5.7,.53,3.31,"indigo",.41,8),n.cyl(f,1.87,-5.7,.52,.32,Ue,.53,8),e([h,.05,-1.73],[f,2.09,-5.7],1.76+l*.5,.066),t(f,2.09,-5.7,.43,.17,.43,(d,u,p)=>[o(p)?.stun?he:Mn,.29+ke(d*4,l)*1.3])}a(.018,[[c*1.41,-1.81],[c*1.41,1.44],[c*2.5,2.53],[c*7,2.53]],$t,.048)}else if(n.pic==="ray"){for(let l=0;l<3;l++){let h=c*(2.26+l*.94);i(h,-.56,-4.58,.44,2.64+l*.89,(f,d,u)=>o(u)?.stun?9:o(u)?.phase?6.7+1.8*Ws(1.42*f+l*.8):4+4*Ws(3*f+l*.73)),e([h,2.12+l*.89,-4.58],[c*1.16,3.5,-6],1.42+l*.51,.052)}for(let l=0;l<5;l++)r(c*(1.47+l*.97),0,-1.67,.68)}else if(n.pic==="bug"){let l=4.88*c;n.cyl(l,1.88,-5.24,.19,6,"indigo"),s(l,3.8,-5,1.26,c>0?1.65:3.3),e([l,4.83,-5.22],[1.38*c,1.32,-5.28],2.88,.055);for(let h=0;h<9;h++){let f=c*(1.38+h*.39),d=1.33+h*.32;n.box(f,d,-5.26,.39,.16,.6,Ue),t(f,d+.11,-4.96,.23,.08,.1,(u,p,x)=>[he,ke(u*5,h*.74+(c<0&&!o(x)?.stun?2:0))*1.8])}}else if(n.pic==="dragon"){for(let l=0;l<4;l++){let h=c*(2.26+l*1.28),f=4.97-l*.72,d=-7.03+l*.48;n.box(h,f*.5,d,1.11,f,.52,Ue),n.panel(h,f*.5,d+.283,.96,f-.23,"indigo"),Nh(n,h,f*.5,d+.295,1.09,f),e([h,f+.48,d],[c*.34,6.4,-9.66],3+l*.46,.047);for(let u=0;u<5;u++)t(h,f*(.2+u*.15),d+.31,.54,.19,.05,(p,x,g)=>{let m=o(g);return[m?.stun?he:m?.phase===2?Gr:m?.phase===1?$t:ol,.17+(m?.phase===1&&u===2?.015:ke(p*3,m?.phase===2?l*1.51+c*1.18:l*.79+u*.4))*1.8]})}for(let l=0;l<6;l++){let h=l*.41+.6;r(c*6.17*Gi(h),-.004,6.17*Ws(h),.98)}}}var b_={quay:d_,clock:p_,customs:m_,vault:g_,lab:x_,pass:__,spire:v_,arena:y_};function Bd(n){let t=f_(n);b_[n.key](t),t.finish()}var os=15182930;var Zh=2306881,Od=10047528;var Tb=[-wt/2,0,0];function Jh(n,t,e,i,s,r,a="brick",o=0,c=4){n.box(t,o-.95,e,i,1.88,s,a,[0,0,0],[Math.ceil(i/2.8),1]),n.floor(t,e,i,s,r,Math.ceil(i/c),Math.ceil(s/c),o);for(let l of[-1,1])n.box(t,o-.09,e+s*l/2,i+.07,.17,.17,a,[0,0,0],[i*.42,1])}function M_(n){Gs(n,1),n.box(0,-2.71,8.73,17.5,2.46,4.49,"walnut",[0,0,0],[5,1]);for(let e of[-1,1])n.box(e<0?-6.94:e*5.29,-1.24,5.32,e<0?4.46:7.83,2.33,2.69,"walnut",[0,0,0],[4,1]),n.panel(e<0?-6.94:e*5.29,-.78,6.69,e<0?4.45:7.82,1.35,"shelf",[0,0,0],[5,1]),n.box(e<0?-6.94:e*5.29,-.04,5.32,e<0?4.44:7.81,.08,2.61,"wood",[0,0,0],[3,1]),n.rail(e<0?-9:1.42,e<0?-4.63:9,3.97,0,!0,.56),n.box(e*6.81,-.39,6.98,4.03,2.1,.74,"wood"),n.panel(e*6.81,-.39,7.371,3.98,2.07,e<0?"horology":"shelf",[0,0,0],[2,1]),n.lantern(e*4.67,-1.4,7.01,1,1.53,!0),n.column(e*8.91,9,6.75,.29,"wood",-1.41),n.box(e*3.2,-.87,10.58,2.47,1.03,.9,"walnut"),n.lantern(e*3.78,-.33,10.5,.83),n.box(e*9.32,1.23,8.58,.67,5.38,6.83,"shelf",[0,0,0],[3,2]),n.box(e*5.41,1.17,-5.1,9.47,10,1.94,"brick");n.floor(0,8.91,14,1.53,"rug",5,1,-1.38),n.rail(-8.81,8.72,10.96,-1.4,!0,.6),n.scene.background.setHex(1248794),Jh(n,0,-.19,20.6,8.36,"walnut","wood",0,3.82),n.box(0,2.95,-4.54,21,7,.48,"brick",[0,0,0],[5,2],10050630),n.floor(0,.48,17.94,1.82,"indigo",9,1,.016);for(let e=-4;e<=4;e++){let i=e*2.23;n.column(i-1.12,-4.03,6.8,.142,"wood"),n.panel(i,2.46,-4.19,2.17,4.86,e===0||e===-2?"window":"shelf",[0,0,0],[1,2]),e%2&&n.lantern(i-1.04,3.7,-3.7,.89,0,e===-1||e===3)}n.box(0,4.74,-3.94,21,.26,.43,"wood",[0,0,0],[6,1]),n.panel(1.2,3.57,-3.89,3,3,"rose"),n.hoop(1.2,3.57,-3.81,1.51,.065,os),n.glow(1.2,3.57,-3.38,4259812,3,.59);for(let e of[-7.6,7.5])n.box(e,1.82,-2.69,2.76,3.64,2.71,"brass"),n.panel(e,1.74,-1.3,2.34,3.42,e<0?"portal":"lift"),n.arch(e,2.43,-1.28,1.21,"brass"),zr(n,e,2.43,-1.18,1.21,e<0?9982263:1270646),n.pot(e-Math.sign(e)*1.72,-1.22,.73,"daisy");n.box(-4.88,.62,-2.31,3.62,1.21,2.08,"wood",[0,0,0],[2,1]),n.box(-4.88,1.29,-2.31,3.87,.18,2.28,"walnut"),n.box(-5.27,2.11,-2.46,2.22,1.59,.64,Zh),n.panel(-5.27,2.11,-2.12,2.2,1.57,"scope"),ki(n,-5.27,2.11,-2.088,2.18,1.56),ki(n,-4.88,.647,-1.215,3.39,.925,6764331);for(let e=-1;e<=1;e++){let i=-4.88+e*1.064;n.box(i,.66,-1.122,.994,.734,.127,"walnut"),n.box(i,.66,-1.04,.283,.076,.082,os)}n.glow(-5.24,2.09,-1.95,3604402,2.28,.45),n.lantern(-3.47,1.38,-1.64,.76,0,!0),n.cog(-2.32,1.82,-3.56,1.29,.31),n.cog(-1.26,.43,-3.53,.56,-.69);for(let[e,i,s]of[[1.31,.12,"brass"],[1.19,.65,"slate"],[1.21,.78,"brass"],[.95,.84,Zh]])n.cyl(1.2,i,-2.82,e,.25,s,e,24);let t=n.mesh(new le(1.56,.21,1.56),new Fe({map:n.tex("chip"),emissive:55807,emissiveMap:n.tex("chip")}),1.2,1.93,-2.65,!0);n.effects.push(e=>{t.rotation.set(.61,e*.64,.39),t.position.y=1.88+.13*Math.sin(2.2*e)}),n.lamp(1.2,1.86,-1.69,1633535,13,5.43,.18),n.glow(1.2,1.61,-2.34,2150143,3,.64);for(let e=0;e<2;e++)n.hoop(1.2,1.14+e*.34,-2.82,1.07+e*.19,.023,os,wt/2+.19*e);for(let e=0;e<2;e++){let i=e?4.42:-6.42,s=e?6.41:3.36;n.box(i,.57,4.72,s,1.12,1.26,"wood",[0,0,0],[3,1]),n.box(i,1.17,4.72,s+.08,.17,1.4,"walnut"),n.lantern(i-.67,1.24,4.78,.99,0,!0);for(let r=0;r<10;r++)n.box(i+1.23,1.28+r*.081,4.6,.91,.077,.58,[Od,Zh,os][r%3],[0,n.r()*.3,0]);n.pot(i+(e?2.24:-1.35),4.56,1.37,"leaves",1.21)}for(let e of[-9.34,9.34]){for(let s=-1;s<3;s++)n.column(e,s*1.8,6.6,.24,"wood");let i=Math.sign(e);n.box(e+i*.61,2.1,.21,.67,5.5,9.5,"wood",[0,0,0],[3,3]);for(let s=0;s<5;s++)n.panel(e+i*.26,1.55,-3.22+s*1.82,1.74,3.1,"shelf",[0,-wt/2*i,0]);n.plant(e,1.49,3.65,3.01,"pine")}}function S_(n){Gs(n,1),n.water(0,-2.44,0,80,80,!1,!0),n.box(0,-2.03,0,19.68,1.72,6.54,"slate",[0,0,0],[6,1]);for(let[i,s]of[[-10,-2],[2,10],[-2,2]])n.rail(i,s,i===-2?11.44:9.33,-1.5,!0,.56);for(let i of[-1,1])n.rail(i<0?-7.87:1.65,i<0?-1.65:7.87,6.15,-1.5,!0,.53),n.lantern(i*6,-1.5,9.13,.86,1.57,!0),n.cyl(i*7,.02,3.82,.71,1.31,"brass",.75,18,[wt*.5,0,0]),n.cyl(i*11,1,8,.51,8,"brass"),n.cog(i*11,1.5,8,1.27,.27*i),n.water(i*7,-.91,4.23,1.16,3.21,!0,!0);n.box(0,-.99,8.88,1.88,1.05,.9,"brass"),n.panel(0,-.38,8.87,1.73,.86,"scope",[-1.57,0,0]),Jh(n,0,0,20,6.75,"slate");for(let i of[-1,1]){Jh(n,i*12.16,.37,4.6,2.27,"wood","brass",-.025,2.3);for(let r of[-.79,1.52])n.rail(i<0?-14.61:9.86,i<0?-9.86:14.61,r,0,!0),n.column(i*8.96,r,3.45,.15,"brass");n.lantern(i*8.96,2.18,1.49,.92);for(let r=0;r<3;r++)for(let a of[-3.13,2.86])n.box(i*4.51,.02,a+r*.052,8.97,.03,.021,os),n.cyl(i*(.6+r*.18),.035,a+r*.052,.092,.04,Od);let s=n.luminous(new le(6.79,.02,.057),i*3.54,.03,-1.15,16732039);n.effects.push((r,a)=>s.material.color.setHex(a.pump>=2?2025954:15087700).multiplyScalar(1.65+.8*Math.sin(r*4)))}n.box(0,3,-8.1,28,12,.5,"brick",[0,0,0],[7,4],5596789);for(let i=-3;i<=3;i++){let s=i*3.78;n.column(s,-6.4,9,.52,"slate",-2),n.arch(s+1.89,2.53,-6.41,1.84),n.water(s+1.89,1.2,-7.21,1.39,5.78,!0,!0),n.cyl(s,2.4,-5.67,.21,9,"brass"),n.lantern(s,1.36,-5.29,.9)}for(let i of[-4.87,4.87]){n.wheel(i,1.56,-4.97,2.28,i>0?.55:-.55);let s=n.scene.children.at(-1);n.effects.push((r,a)=>s.rotation.z=Math.sign(i)*r*(a.pump>=2?.55:.074)),n.lamp(i,1.88,-3.1,i>0?16740659:2752511,12,5.54),n.box(i,.66,-2.7,2.22,1.29,1.21,"brass"),n.panel(i,1.15,-2,1.52,1.24,i>0?"cell":"scope",[-.28,0,0]),n.rail(i-2.91,i+2.91,3.37,0,!0),n.lantern(i,.01,3.14,.93,1.64,!0),n.barrel(i*1.29,3.21)}for(let i of[-1.74,1.74])n.column(i,-4.19,6.15,.31,"brass",-1.36),n.cyl(i,1.51,-3.61,.153,6,"brass"),n.cog(i,3.31,-3.51,.78,i*.22);let t=n.mesh(new le(2.96,4.49,.44),new cn({map:n.tex("lift")}),0,1.26,-4.48,!0),e=n.gem(0,1.94,-3.3,.37,16663723);n.lamp(0,2.4,-2.61,16333471,9,4.31),n.effects.push((i,s)=>{t.position.y+=(s.pump>=3?5.04-t.position.y:1.26-t.position.y)*.1;let r=s.pump>=2?6291455:16729755;e.core.material.color.setHex(r).multiplyScalar(3),e.halo.material.color.setHex(r)});for(let i of[-1,1])for(let s=0;s<3;s++)n.cyl(i*(7.98+.3*s),.33,2.9,.15+s*.033,1.85,"brass",.18+s*.033,10,[0,0,wt/2])}function w_(n){n.water(0,-4.7,-16,100,80,!1,!0),Gs(n);for(let t=-7;t<=7;t++){let e=t*3.42,i=-25-n.r()*4,s=4+n.r()*6;Br(n,e,-3,i,1.41,s,3360375,t%3?"greenroof":"redroof"),n.glow(e,s-3,i+1.6,16758856,2.22,.82)}for(let t of[-1,1]){n.rail(t<0?-9.65:3.17,t<0?-3.17:9.65,.11),n.rail(t<0?-9.65:.26,t<0?-.26:9.65,7.89),n.rail(t<0?-8:3.1,t<0?-3.1:8,-4.07,1.8),n.rail(t<0?-7.18:2,t<0?-2:7.18,-15.49,3.4),Dn(n,t*9.62,.5,7.95),Dn(n,t*7.86,-8,-4,1.8);for(let[e,i,s]of[[3.3,.22,0],[2.78,-7.75,1.8],[6.25,-11.24,3.4]])n.lantern(t*e,s,i,.96,1.59,e<3.5);for(let[e,i,s]of[[6.7,-8.1,1.8],[4.16,-15.74,3.4]])n.column(t*e,i,2.29,.5,"slate",s),n.gem(t*e,s+3.33,i,.65);n.box(t*7.4,1.76,.06,2.83,4.65,1.3,"brick"),n.panel(t*7.4,1.57,.73,2.1,3.14,"lift"),n.arch(t*7.4,2.33,.78,1.07,"brass"),zr(n,t*7.4,2.33,.871,1.07,3159909),n.lantern(t*7.36,.12,7.78,1,1.94),n.tree(t*8.92,8.46,4.54,"autumn",-1),n.column(t*8.49,-7.62,9,.51,"brass",-1.51),n.panel(t*8.49,5.27,-6.99,1.03,2.91,"banner"),n.column(t*7.45,-14,13,.61,"slate",-1.84),n.cog(t*7.42,4.13,-13.39,1.42,t*.26),n.water(t*6.27,-.19,-16,1.21,7.76,!0,!0),n.lamp(t*4.16,5.23,-15.53,3334143,11,6);for(let e=0;e<3;e++)n.box(t*(2.58+e*.18),.014,4,.034,.026,7.94,os)}n.box(5.52,2.32,-7.19,2.13,1,1.12,"brass"),n.panel(5.52,3.13,-6.84,1.57,1.19,"chip",[-.66,0,0]);for(let t=0;t<3;t++)n.hoop(0,.02,4,1.82+t*.18,.022,os,wt/2);n.floor(0,4,3.42,3.42,"compass",1,1,.017),n.floor(0,-6,3.63,3.63,"mosaic",2,2,1.822),n.floor(0,-6,3.4,3.4,"via",1,1,1.843),n.hoop(0,3.43,-13.45,2.04,.037,os,wt/2),n.lamp(0,5.36,-14.68,3267071,21,7.8),el(n,0,6.78,-16.04,2.38)}var kd={quay:Ed,lab:M_,pass:Ad,vault:S_,spire:w_,arena:Ud,clock:Oh,customs:Oh};function $h(n,t){let e=t?1600:1152,i=e*9/16;n.setSize(e,i,!1);let s=new Ts,r=new Ls(-1,1,1,-1,.1,10);r.position.z=1;let a=n.extensions.has("EXT_color_buffer_float")?mi:Pn,o=new gn(e,i,{type:a,depthTexture:new Rs(e,i),samples:t?4:0}),c={pic:{value:o.texture},depthMap:{value:o.depthTexture},focus:{value:18},aperture:{value:1},res:{value:new Rt(e,i)},nearFar:{value:new Rt(.3,120)},phase:{value:0}},l={quay:[1,.662,.315],clock:[.91,.52,.227],customs:[.59,.686,.83],lab:[.83,.526,.255],pass:[.67,.93,.775],vault:[.24,.61,.75],spire:[.334,.596,1],arena:[.255,.524,.706]};Object.assign(c,{sunDepth:{value:null},worldFromEye:{value:new Jt},lightFromWorld:{value:new Jt},haze:{value:new k},viewAngle:{value:new Rt}});let h=new Ge({uniforms:c,depthTest:!1,depthWrite:!1,vertexShader:`varying vec2 vUv;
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
    }`}),f=new Ie(new vn(2,2),h);return s.add(f),{render(d,u,p,x,g,m,y,v){c.focus.value=p,c.aperture.value=x*(m==="arena"?.67:m==="quay"?.7:.82),n.setRenderTarget(o),n.render(d,u),c.sunDepth.value=g.shadow.map.texture,c.lightFromWorld.value.copy(g.shadow.matrix),c.worldFromEye.value.copy(u.matrixWorld),c.viewAngle.value.set(1/u.projectionMatrix.elements[0],1/u.projectionMatrix.elements[5]),c.phase.value=y,c.haze.value.fromArray(v||l[m]),n.setRenderTarget(null),n.render(s,r)},present(){n.setRenderTarget(null),n.render(s,r)},dispose(){h.dispose(),f.geometry.dispose(),o.dispose()}}}var zd=Te.smoothstep;function jh(n,t,e=.54){return n+e*t*zd(n,0,.15)}function Hi(n,t){let e=document.createElement("canvas");e.width=n.width,e.height=n.height;let i=e.getContext("2d",{willReadFrequently:!0});i.drawImage(n,0,0);let s=i.getImageData(0,0,e.width,e.height).data,r=Uh(e,!0);return r.wrapS=r.wrapT=ui,{map:r,data:s,slope:t}}function Ho(n){n.vertexShader=`attribute float cheekDepth;
`+n.vertexShader.replace("#include <project_vertex>",`
    #include <project_vertex>
    if(cheekDepth!=0.){
      mat4 joint=skinWeight.x*boneMatX+skinWeight.y*boneMatY+skinWeight.z*boneMatZ+skinWeight.w*boneMatW;
      vec4 axis=bindMatrix*vec4(0.,.54,1.,0.);
      vec3 relief=(modelViewMatrix*(bindMatrixInverse*(joint*axis))).xyz*cheekDepth;
      vec3 mid=mvPosition.xyz-relief;
      mvPosition.xy=mix(mvPosition.xy,mid.xy*(mvPosition.z/mid.z),.87);
      gl_Position=projectionMatrix*mvPosition;
    }`)}function li(n,t,e,i,s,r=null,{size:a=112,height:o=96,base:c=104}={}){let l=[],h=[],f=[],d=[],u=[],p=[],x=[],g=new Int32Array((a+1)*(a+1)).fill(-1),m=(w,I)=>w>=0&&w<a&&I>=0&&I<a&&e.data[((n*a+I)*e.map.image.width+t*a+w)*4+3]>120,y=new Float32Array(a*a);for(let w=1;w<a-1;w++)for(let I=1;I<a-1;I++){let R=w*a+I;m(I,w)&&(y[R]=Math.min(8,y[R-1]+1,y[R-a]+1,y[R-a-1]+1.41,y[R-a+1]+1.41))}for(let w=a-2;w>0;w--)for(let I=a-2;I>0;I--){let R=w*a+I;y[R]=Math.min(y[R],y[R+1]+1,y[R+a]+1,y[R+a+1]+1.41,y[R+a-1]+1.41)}function v(w,I){let R=w+I*(a+1);if(g[R]>=0)return g[R];let _=(w-a/2)/o,S=(c-I)/o,U=.023,B=I*a+w,E=Math.min(y[B],y[B-a],y[B-1],y[B-a-1]),T=.001+(.004+i(_,S))*Math.min(1,E/6),P=(i(_-U,S)-i(_+U,S))/(2*U),C=(i(_,S-U)-i(_,S+U))/(2*U),O=Math.hypot(P,C,1),[F,z]=s(_,S),q=l.length/3;g[R]=q;for(let K of[1,-1])r?r(l,_,S,T,K,w,I):l.push(_,jh(S,K*T,e.slope),K*T-S*.086),h.push(P/O,(C+.12)/O,K/O),f.push((t*a+w)/e.map.image.width,1-(n*a+I)/e.map.image.height),u.push(...F),p.push(...z);if(a===112){let K=(l[3*q+2]-l[3*q+5])*.5*zd(S,.49,.677);x.push(K,-K)}return q}function b(w,I){d.push(w,I+1,I,w,w+1,I+1)}for(let w=0;w<a;w++)for(let I=0;I<a;I++)if(m(I,w)){let R=v(I,w),_=v(I+1,w),S=v(I+1,w+1),U=v(I,w+1);d.push(R,U,S,R,S,_,R+1,_+1,S+1,R+1,S+1,U+1),m(I-1,w)||b(R,U),m(I,w+1)||b(U,S),m(I+1,w)||b(S,_),m(I,w-1)||b(_,R)}let M=new pe;for(let[w,I,R]of[["position",l,3],["normal",h,3],["uv",f,2],["skinWeight",p,4]])M.setAttribute(w,new ne(I,R));return a===112&&M.setAttribute("cheekDepth",new ne(x,1)),M.setAttribute("skinIndex",new Ss(u,4)),M.setIndex(d),M.computeBoundingBox(),M.computeBoundingSphere(),M.boundingSphere.radius+=.23,M}var Gd=["captain","qi","kid","merchant","owl"],Kh=[-1,1,1,1,-1],Vd=112,Hr=Math.PI/4,Qh=Te.clamp,Qe=Te.smoothstep,Wo=n=>Math.atan2(Math.sin(n),Math.cos(n)),T_=[[[52,62,35],[50,58,33],[54,54,34]],[[50,61,35],[49,57,34],[51,51,35]],[[50,62,31],[47,57,28],[49,49,31]],[[53,62,29],[53,59,28],[49,49,29]]];function E_(n,t,e){let i=n===4,s=t===2||t===3,r=n===0||n===3,a=(c,l)=>{let h=(x,g,m,y,v)=>v*Math.sqrt(Math.max(0,1-((c-x)/m)**2-((l-g)/y)**2));if(i)return .01+Math.max(h(.031,.51,.26,.34,.109),h(t===1?.144:t===2?.207:0,.553,.2,.196,.106));let f=h(s?.015:0,n===0?.774:.805,n===0?.25:.213,.227,.148),d=h(0,.504,s?.176:.233,.294,.132),u=h(0,.314,s?.19:r||n===2?.285:.19,.233,r?.112:.09),p=h(Math.sign(c)*(s?.021:.095),.15,.097,.235,.067);return .022+Math.max(f,d,u,p)*Qe(l,0,.095)};function o(c,l){if(i){let g=t===2?.133:t===1?.074:0,m=Math.max(Qe(-c+g,.132,.257),Qe(c-g,.162,.245))*Qe(l,.239,.475),y=(1-m)*(1-Qe(l,.17,.41)),v=(1-m-y)*Qe(l,.44,.55);return[[0,c<0?3:4,5,2],[1-m-y-v,m,y,v]]}let h=Math.abs(c),f=Qe(l,.22,.54),d=Qe(l,.572,.677),u=f*(1-d)*Qe(h,s?.035:.112,s?.107:.205)*(1-Qe(l,.557,.636)),p=n===0||n===2?Qe(h,.126,.253)*Qe(l,.428,.676)*(1-Qe(l,.76,.87)):0,x=(1-f)*Qe(h,.113,.22)*Qe(l,.036,.178)*(r||n===2?1:.28);return p>.001?[[0,1,2,6],[1-f,f*(1-d)*(1-p),f*d*(1-p),f*p]]:[[0,1,2,u>x?c<0?3:4:5],[1-f-x,f*(1-d)-u,f*d,u+x]]}return li(n,t,e,a,o)}function A_(n,t,e){let i=F=>{let z=t.get(e,F);return n.track.includes(z)||n.track.push(z),z},s={value:new Qt},r={value:new k},a={value:new Rt(t.map.image.width,t.map.image.height)},o={value:0},c=new cn({map:t.map,side:Cn});c.onBeforeCompile=F=>{Ho(F),Object.assign(F.uniforms,{gleam:o,atlasPixels:a,poseInfo:s,lid:r}),F.fragmentShader=`uniform float gleam;uniform vec4 poseInfo;uniform vec3 lid;uniform vec2 atlasPixels;
`+F.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
        #include <opaque_fragment>`)};let l=new di(i(0),c);l.castShadow=l.receiveShadow=!0,l.name=Gd[e]+"-volume",l.renderOrder=2;let h=new an,f=new an,d=new an,u=new an,p=new an,x=new an,g=new an;h.add(f,x),f.add(d,u,p),d.add(g),f.position.y=.36,d.position.y=.255,u.position.set(-.13,.212,0),p.position.set(.13,.212,0),x.position.y=.42,g.position.y=.12;let m=new Di([h,f,d,u,p,x,g]);l.add(h),l.bind(m),n.track.push(m),n.scene.add(l);let y=n.contact(0,0,0,1,1,.83),v=e===4?[]:[-1,1].map(()=>n.contact(0,0,0,1,1,.98)),b=Kh[e]*Hr,M=Kh[e],w=!1,I=0,R=0,_=0,S=!1,U=0,B=0,E=0,T=0;function P(F,z){let q=Wo(F-b);b+=Qh(q,-z*7.45,z*7.45);let K=Wo(b-M*Hr);U=Math.max(0,U-z),Math.abs(K)>.49&&U===0&&(M+=Math.sign(K),M>4&&(M-=8),M<-4&&(M+=8),T=1,U=.081),T=Math.max(0,T-z*6.2)}let C=F=>{l.visible=y.visible=F;for(let z of v)z.visible=F};function O(F,z,q,K,et,dt){C(!0);let Dt=De(F.x),Tt=Ne(F.y),tt=mn(n.key,Dt,Tt),rt=De(z.x)-Dt,H=Ne(z.y)-Tt,Y=Math.hypot(rt,H),Z=F.height/90,st=e===4,_t=z.speaker===F.id,ft=z.partner===F.id||Y<(w?4.7:3.67)&&un(n.key,Dt,Tt,De(z.x),Ne(z.y)),nt=K*(1+e*.072)+e*1.73;o.value=nt*1.46;let ct=(nt+e*2.5)%13.4,ut=dt&&!w&&!ft&&ct>6&&ct<10;_=Math.max(0,_-et),ft?(I=0,!w&&_<=0&&(R=.98,_=6.4),w=!0):(I+=et)>.84&&(w=!1),_t&&!S&&(R=.84),S=_t,R=Math.max(0,R-et);let Vt=ut?[0,-2,0,0,-1][e]*Hr:Kh[e]*Hr;w&&(Vt=ft&&Y>.12?Wo(Math.atan2(rt,H)-q):b),dt?P(Vt,et):(b=Vt,M=Math.round(Vt/Hr),T=0);let ht=Wo(b-M*Hr),vt=Math.abs(M),Et=dt&&ut?Qe(ct,6.64,7.16)*(1-Qe(ct,8.1,8.56)):0,Lt=dt?Math.max(Math.sin(Math.PI*R),Et):0,N=dt?Math.sin(nt*2.52):0,A=dt?Math.sin(nt*2.17+Math.sin(nt*.87)):0;E+=(Number(_t)-E)*(1-Math.exp(-10*et)),B=st&&vt===0&&dt&&nt%4.6<.146?5:vt,!st&&vt===0&&Lt>.15&&!T&&((e===0||e===2)&&(B=Lt>.59?6:5),e===1&&(B=Lt>.58?7:5),e===3&&(B=Lt>.8?7:Lt>.47?6:5)),Et>.48&&vt===0&&(e===0||e===2)?B=7:Et&&e!==3&&(B=vt),l.geometry=i(B);let G=st?M<0&&vt!==4?-1:1:M>0&&vt!==4?-1:1;l.scale.set(G*Z,Z,Z);let $=st?.43+.056*N+.034*Math.sin(nt*10.6):0;l.position.set(Dt,tt+.004+$,Tt),l.rotation.y=q+Qh(ht,-.47,.47)*.36;let ot=T_[e]?.[B],J=dt&&ot?Math.max(0,Math.min(1,(.092-Math.abs((nt+2.93)%4.11-2.01))/.028)):0;s.value.set(B*Vd,e*Vd,J,E),ot&&r.value.set(...ot);let It=dt?.032*Math.sin(nt*3.12)+.143*Lt+E*.078*Math.sin(nt*7.84):0;if(f.position.y=.36+.008*N-.009*T+.006*E,f.rotation.set(.033*Lt,G*ht*.074,.014*A),d.rotation.set(It,G*Qh(Wo(Vt-b)*.24+ht*.24,-.23,.23),.024*A-.043*Lt),g.rotation.set(.039*A,.053*N,.061*A),x.rotation.set(.053*A,A*.075,.037*N),st){let lt=dt?Math.sin(nt*10.6):.15;u.rotation.set(0,lt*.48,-lt*.38),p.rotation.set(0,-lt*.47,lt*.38),d.rotation.z+=A*.108}else{let lt=B===7&&e===2?.17*Math.sin(nt*12):0,yt=e===0?.16:e===1?.26:e===2?.31:.154;u.rotation.set(.061*N-yt*Lt,0,-.052*A-.131*Lt+lt),p.rotation.set(-.051*N+yt*Lt,0,.046*A+.11*Lt)}y.position.set(Dt,tt+.018,Tt+.026),y.scale.set(Z*(st?.96:1.29),Z*(st?.45:.59),1),y.material.opacity=st?.47:.92;for(let lt=0;lt<v.length;lt++){let yt=(lt?1:-1)*(vt===2?.033:e===3?.117:.09)*Z;v[lt].position.set(Dt+yt,tt+.026,Tt+.032),v[lt].scale.set(.36*Z,.205*Z,1)}}return{display:C,update:O,stats:()=>({pose:B,position:l.position.toArray(),facing:M,attention:E,blink:s.value.z,faces:l.geometry.index.count/3,depth:l.geometry.boundingBox.max.z-l.geometry.boundingBox.min.z,visible:l.visible})}}function Hd(n){let t=Hi(n.residents),e=new Map;t.get=(r,a)=>{let o=r*8+a;return e.has(o)||e.set(o,E_(r,a,t)),e.get(o)};let i=[];for(let r of[1,0,2,3,4,5,6,7])for(let a of[0,2,3,1,4])a===4&&r>5||a===1&&r===6||i.push([a,r]);let s=()=>{if(!i.length)return;let r=i.shift();e.has(r[0]*8+r[1])||t.get(...r),window.requestIdleCallback?requestIdleCallback(s,{timeout:340}):setTimeout(s,60)};return setTimeout(s,80),r=>{let a=new Map;return{hide(){for(let o of a.values())o.display(!1)},draw(o,c,l,h,f,d){let u=Gd.indexOf(o.actor);return u===-1?!1:(a.has(o.id)||a.set(o.id,A_(r,t,u)),a.get(o.id).update(o,c,l,h,f,d),!0)},stats:()=>Object.fromEntries([...a].map(([o,c])=>[o,c.stats()]))}}}var C_=n=>Math.max(0,Math.min(1,n));function it(n,t,e){let i=C_((n-t)/(e-t));return i*i*(3-2*i)}function Wd(n,t=1,e=!1){let i=n==="assist",s=n==="surge",r=i||n==="strike"||s,a=n==="duet",o=n==="spread",c=["guard","heal","rescue"].includes(n),l=a||n==="sync",h=i?.347:a?.666:o?.584:s?.695:l?.59:r?.48:c?.355:.515,f=Array.from({length:t},(u,p)=>h+p*(a?.213:l?.205:.165)),d=f.at(-1)+(i?.282:s||l?.485:c?.36:.41);return{kind:n,counter:r,heavy:s,support:c,sync:l,duet:a,spread:o,protectedHit:e,contact:h,hits:f,end:d}}function Xd(n,t,e=!0){let{kind:i,counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:f,contact:d,end:u}=n||{},p=n?Math.min(t,u):0,x=f?.at(-1)||0;if(e&&!a&&n){let B=r||o?.057:.041,E=p-f.findLast(T=>T<=p);E<.155&&(p-=Math.min(E,B)*.88*(1-it(E,B,.155)))}let g=f?.map(B=>p-B)||[],m=Math.max(0,...g.map(B=>B<0?0:1-it(B,0,.175))),y=Math.max(0,...g.map(B=>it(B,-.005,.055)*(1-it(B,.078,.329)))),v=d-(a?.11:r?.315:.248),b=n?it(p,0,v-.025)*(1-it(p,v-.028,v+.09)):0,M=n?it(p,v-.062,v+.028)*(1-it(p,x+.025,u-.038)):0,w=n?it(p,v-.052,v+.122)*(1-it(p,x+.046,u)):0,I=n?it(p,0,v+.013)*(1-it(p,x-.08,u-.085)):0,R=i==="guard"?it(p,0,.205):h?1-it(p,x+.11,u):o?it(p,x-.03,u-.02):0,_=g.map(B=>B+(r?.315:.248)),S=Math.max(0,..._.map(B=>it(B,-.055,.032)*(1-it(B,.04,.14)))),U=Math.max(0,..._.map(B=>it(B,.016,.094)*(1-it(B,.112,.214))));return{kind:i||"idle",counter:s,heavy:r,support:a,sync:o,duet:c,spread:l,protectedHit:h,hits:f,contact:d,end:u,age:g,u:p,last:x,rise:v,ready:b,act:M,drive:w,charge:I,cover:R,peak:m,kick:y,impulse:S,follow:U,motion:e}}function qd(n,t,e){let i={x:0,y:1.165,distance:e.distance,yaw:e.yaw,angle:e.angle,focus:.42,roll:0};if(!n.motion)return i;let s=1-it(n.intro??1,.04,.94);if(i.yaw+=.029*Math.sin(t*.465)-s*.085,i.distance+=.132*Math.cos(t*.639)+1.68*s,i.angle+=.43*Math.sin(t*.52)+s*2.8,n.kind==="idle")return i;let r=n.tech==="gate",a=n.support&&!r,o=n.counter?-1:1,c=n.heavy||n.sync,l=n.units?.length??1,h=R=>Math.max(0,n.units?.findIndex(_=>_.id===R)??0),f=n.targets.length>1,d=n.foes.find(R=>R.id===(n.counter?n.source:n.targets[0])),u=d?.slot>0,p=n.counter?u?-.42:-.82:n.duet?.73:.58+.28*h(n.actor),x=n.counter||a?n.targets?.length>1?.82:.57+.37*h(n.targets?.[0]):f?-.62:u?-.38:-.91,g=1-it(n.u,n.last+.083,n.end),m=it(n.u,0,n.rise+.028)*g,y=it(n.u,n.rise-(n.support?.098:.033),n.contact-.012),v=it(n.u,n.contact-.109,n.contact+.012)*(1-it(n.u,n.last+.03,n.end-.055)),b=n.duet?Math.sin(Math.PI*it(n.u,.082,n.last+.178))*g:0,M=a?0:n.age.reduce((R,_)=>_<0?R:R+Math.sin(_*83)*Math.exp(-_*18),0)*g,w={bridge:3.4,sar:1.8,gate:-1.3,switch:2,ray:4.6,dragon:-2.45,bug:2.42,jelly:-1.83}[n.tech]??.68,I=p+(x-p)*y;return i.x+=.115*b+m*(I>0?I*.65:I*.93)+M*o*(c?.146:.083),i.y+=m*(n.pic==="jelly"?.056:.066)+M*.067,i.distance-=m*(f?.62:1.04)+v*(n.duet?.69:.39)+.14*+(l===1)*m,i.distance+=.77*b+m*(n.pic==="bug"?.71:n.pic==="ray"?.33:0),i.angle+=b*2.54+Number(n.spread)*m*2.35,n.pic==="jelly"&&n.counter&&(i.y+=m*.05,i.distance+=m*.91),i.yaw+=.051*b+o*m*(.087-.132*y)+M*.003,i.angle+=m*(w*(1-.61*y)+.56*y),i.focus+=m*(n.counter||a?(1-h(n.targets?.[0]))*.59:f?-.18:d?.slot===2?-1.52:u?.83:-.17),i.roll=o*(.012*M+(a?0:.012*m*(1-1.61*y))),i}var R_={k:2234147,d:4531762,n:1647426,b:2380434,c:4887518,t:8895981,a:6762531,r:11424807,g:15047243,w:16774632,h:16777214,p:16768185,s:15973526,v:13732462,m:9191738,l:11886673},tu=[{x:72,y:44,parts:[[82,48,["...dkkkkd","dkkkkkwwd",".wnnhbww.",".wnnbbww.",".wnnbcww.",".wwbccw..","..wtct..."],["...vsssss","vssssssss",".sspppps.",".pppppps.",".dpppdkd.",".pkkkdv..","..spps..."]],[74,52,["kkd","nnw","nbw",".ct",".tw"],["dvs","ssp","spd",".kk",".sp"]],[79,59,["ppppppp","psvsvlp","plmmvsp","ppssppp",".pppp.."]]]},{x:76,y:226,parts:[[87,233,[".dkkkkkd",".kkkdww.",".wdahww.",".wdarww.",".wargww.","..sgs..."],[".vsssssv",".ssssss.",".spppps.",".dppdkd.",".pkkds..","..sss..."]],[79,234,["kkd","daw","arw",".gs"],["dvs","spp","sdk",".ks"]],[84,242,["....vl","sllml.","..ss.."]]]},{x:73,y:398,parts:[[87,404,["..dkkkkd.","dkkknnwkd",".wnnhbw..",".wnnbbw..",".wbcccw..","..tct....","..st....."],["..vsssss.","vsssssssv",".spppps..",".dppdkd..",".pkkds...","..sss....","..pp....."]],[79,406,["kkd","nnw","nbw",".ct",".tw"],["vss","ssp","dkd",".ks",".sp"]],[83,413,["....sv.","svlmv..",".sspp.."]]]}];function Yd(){let t=24*tu.length,e=new Uint8Array(64*t*4);for(let[s,r]of tu.entries())for(let[a,o,c,l=c]of r.parts)for(let[h,f]of[c,l].entries())for(let[d,u]of f.entries())for(let p=0;p<u.length;p++){if(u[p]===".")continue;let x=R_[u[p]],g=h*32+a-r.x+p,m=s*24+o-r.y+d;e.set([x>>16,x>>8&255,x&255,255],4*(m*64+g))}let i=new As(e,64,t);return i.colorSpace=Je,i.minFilter=i.magFilter=dn,i.needsUpdate=!0,i}function Zd(n,t,e){let i=tu[t];i?n.set(i.x,i.y,e,t*24):n.set(0,0,0,0)}var al=(...n)=>new k(...n),tn=Math.sin,Jd=Math.cos,Wr={crab:5893341,fish:16733573,cicada:10943069,shell:11759871,jelly:1698559,bug:16728101,dragon:8942079,ray:15877357},I_=["jelly","bug","dragon","ray"],P_={jelly:[224,3.142,.22,.68],bug:[182,3.02,.53,.46],dragon:[222,3.32,.397,.705],ray:[152,2.82,.504,.23]},L_=[[[-.2,.54],[-.192,.535],[-.352,.618],[-.302,.705],[-.136,.632],[-.14,.68],[-.19,.55],[-.226,.46],[-.35,.066]],[[-.179,.5],[-.152,.55],[-.285,.588],[-.31,.69],[-.138,.58],[-.14,.64],[-.2,.56],[-.307,.78],[-.4,.26]],[[-.18,.42],[-.13,.534],[-.34,.6],[-.286,.717],[-.144,.612],[-.18,.603]]],D_={jelly:[[-.27,.49],[-.076,.47],[.17,.899],[.373,.413],[.258,.316],[.281,.151],[-.138,.369],[-.438,.241]],bug:[[-.216,.696],[-.09,.437],[.137,.685],[.106,.503],[.242,.443],[.458,.535],[.59,.61]],ray:[[-.411,.824],[-.432,.539],[-.218,.371],[.19,.475],[.475,.309],[.601,.679]],dragon:[[-.182,.673],[.044,.516],[.118,.506],[.295,.377],[-.305,.193],[-.369,.285]]},as=(n,t,e,i,s)=>s*Math.exp(-1.5*((n/e)**2+(t/i)**2));function nu(n,t,e,i,s){let r={value:new Qt},a={value:new Rt},o={value:0},c={value:t.faces?0:s===7?.78:.39},l={value:new Bt},h={value:0},f={value:0},d={value:0},u=new cn({map:t.map});u.onBeforeCompile=R=>{Object.assign(R.uniforms,{glow:l,flash:h,fade:f,tint:d,portrait:a,enamel:c,phase:o,expression:r,expressionKeys:{value:t.faces||t.map}}),R.fragmentShader=`uniform sampler2D expressionKeys; uniform float flash,fade,tint; uniform vec3 glow; uniform vec4 expression; uniform vec2 portrait; uniform float enamel,phase;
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
        #include <opaque_fragment>`)};let p=new di(i,u);p.name="duel-"+e,p.frustumCulled=!1,p.castShadow=p.receiveShadow=!0;let x=Array.from({length:s},()=>new an),g=al();p.add(...x);let m=new Di(x);p.bind(m),n.track.push(m),n.scene.add(p);let y=n.contact(0,.035,0,1,1,.97),v=al(),b=al(),M=(R,_,S,U=0,B=0,E=0,T=0,P=0,C=0)=>{let O=x[R];O.rotation.set(B,E,U,"YXZ"),O.position.set(_+T,S+P,C).sub(g.set(_,S,0).applyQuaternion(O.quaternion))};function w(R,_,S,U,B,E,T,P,C,O,F,z=0){p.geometry=R,p.scale.setScalar(E),p.position.set(S,U,B),p.rotation.set(0,T,P,"YXZ"),p.updateMatrixWorld(!0),p.getVertexPosition(R.userData.anchor,v).applyMatrix4(p.matrixWorld),b.set(S,U+.51*E,B+.14*E),y.position.set(S,.058,B),y.scale.set(E*1.51,E*.76,1),y.material.opacity=.91*(1-z),l.value.setHex(C),h.value=F,d.value=O,f.value=z,p.castShadow=z<.35,p.userData.pose=_}function I(){let R=p.geometry;return{id:e,form:p.userData.form,pose:p.userData.pose,triangles:R.index.count/3,depth:R.boundingBox.max.z-R.boundingBox.min.z,bones:x.length,angles:x.map(_=>_.rotation.z),socket:v.toArray(),position:p.position.toArray(),flash:h.value}}return{body:p,shadow:y,face:r,portrait:a,clock:o,bend:M,place:w,socket:v,center:b,stats:I}}function eu(n,[t,e]){let i=0,s=1/0,r=n.attributes.position;for(let a=0;a<r.count;a+=2){let o=(r.getX(a)-t)**2+(r.getY(a)-e)**2;o<s&&(s=o,i=a)}return i}var U_={jelly:[153,8],bug:[164,87],dragon:[177,25],ray:[164,126],crab:[131,92],fish:[150,94],cicada:[141,115],shell:[116,96]};function iu(n,t,e,i,s){let r=U_[i];return t.userData.crown=eu(t,r?[(r[0]-120)/s,(232-r[1])/s]:[0,1.09]),t.userData.anchor=eu(t,e),n.track.push(t),t}var $d=[[[85,54],[86,64],[82,55],[88,51],[89,62],[114,53],[87,51],[80,60],[67,86]],[[90,61],[89,67],[89,62],[90,57],[88,69],[111,66],[91,50],[91,48],[74,78]],[[91,54],[86,65],[84,62],[92,55],[89,61],[112,55]]];function N_(n,t,e){let i=L_[e].map((o,c)=>{let l=c===5?.17:c===2?-.054:0,h=(p,x)=>.016+Math.max(as(p-l,x-.795,.208,.23,.145),as(p-l*.45,x-.463,.175,.258,.117),as(Math.abs(p)-.19,x-.166,.085,.22,.066),as(p-o[0],x-o[1],.118,.09,.068))*it(x,0,.1),[f,d]=$d[e][c];return iu(n,li(e,c,t,h,(p,x)=>{if(x<.233&&Math.abs(p)>.073){let _=(1-it(x,.096,.233))*it(Math.abs(p),.073,.121);return[[0,p<0?7:8,0,0],[1-_,_,0,0]]}let g=1-it(Math.hypot((88+p*136-f)/17,(158-x*136-d)/(c===4?9:14)),.94,1.44),m=it(x,.06,.43),y=Math.max(g,it(x,.58,.71)),v=e?0:it(p,.12,.285)*it(x,.438,.571)*(1-it(x,.647,.782)),b=it(-p,.036,.165)*it(x,.31,.49)*(1-it(x,c===3?.714:.575,c===3?.82:.72)),M=it(Math.abs(p),.103,.258)*it(x,.06,.185)*(1-it(x,.322,.45)),w=Math.max(b,v,M),I=w*(1-g);return[[0,1,2,w===b?3:w===v?4:p<0?5:6],[(1-m)*(1-I),m*(1-y)*(1-I),m*y*(1-I),I]]},null,{size:176,height:136,base:158}),o)}),s=["lu","qi","captain"][e],r=nu(n,t,s,i[0],9),a=[-1,1].map(o=>n.contact(0,.044,0,.74,.43,.91));return r.show=o=>{r.body.visible=r.shadow.visible=o;for(let c of a)c.visible=o},r.draw=(o,c,l,h,f)=>{let d=tn(3.14*c+e*1.89),u=tn(4.8*c+e*2),p=h.hp<=0,x=o.counter&&o.targets.includes(s),g=o.sync&&s===(o.partner||"qi"),m=o.actor===s||g,y=!p&&m&&!o.counter&&o.kind!=="idle",v=h.guard||y&&o.kind==="guard"&&o.tech!=="gate",b=x?o.kick*(v?.29:1):0,M=x&&!v&&o.u>=o.contact&&o.u<o.contact+.232,w=o.rise+(g?o.duet?.174:.205:0),I=y?g?it(o.u,.09,w-.066)*(1-it(o.u,w-.06,w+.034)):o.ready:0,R=y?g?it(o.u,w-.095,w+.026)*(1-it(o.u,o.last+.025,o.end-.038)):o.act:0,_=y?g?it(o.u,w-.101,w+.095)*(1-it(o.u,o.last+.046,o.end)):o.drive:0,S=y&&!o.support?o.sync?it(o.u,w-.062,w+.041)*(1-it(o.u,w+.041,w+.139)):o.impulse:0,U=y&&!o.support?o.follow:0,B=x?b:0,E=x?it(o.u,.045,o.contact-.072)*(1-it(o.u,o.contact-.042,o.contact+.036)):0,T=x&&!v&&o.u>=o.contact+.232&&o.u<o.contact+.349,P=0;if(M)P=5;else if(v||p)P=4;else if(T)P=1;else if(y&&o.u>.036&&o.u<o.end-.054){let ct=o.u<w-.036,ut=o.u>o.last+.19;if(e!==2&&(!o.support||o.tech==="gate")){let Vt=o.tech==="bridge"||o.tech==="edge"||o.sync||o.spread;P=ut?6:ct?o.u<w*.52?6:7:Vt?8:e===1?7:6}else e===2?P=ut?1:ct?o.u<.14?1:3:o.support?3:o.tech==="pump"||o.duet||o.spread?2:4:P=ut||ct?1:3}r.clock.value=c;let[C,O]=$d[e][P];r.portrait.value.set(176*P+C,176*e+O);let F=(c+e*1.37)%(e?3.71:4.07);Zd(r.face.value,P===0?e:-1,it(F,1.38,1.414)*(1-it(F,1.472,1.498)));let z=(o.spread||o.duet)&&y?tn(Math.PI*_)*.12:0,q=z+.011*d-.052*I+.058*R-.087*B+.052*S-.031*U+.028*E,K=.009*d-.026*I-.012*R+.011*B-.021*E+.01*S,et=(e?.84:1)*(S-.59*U),dt=y&&!o.support?(e?.29:.67)+(o.duet?.18:0):0,Dt=tn(Math.PI*_),Tt=o.u>o.last,tt=.039*B;r.bend(1,0,.27,q,.015*u,.05*R,0,K),r.bend(2,0,.57,q*.56+.016*u+.031*E,.034*I,-.061*I,-q*.35,K*1.21),r.bend(3,-.06,.55,P===8?0:q+.061*d+.196*I-.061*R-.097*et+.092*E,.044*et,.122*R,-.021*R-.043*et,K+.006*u),r.bend(4,.079,.619,.12*u+.21*I-.167*R+.154*U-.203*B+.117*Dt,.055*d,.25*u,-q*.37,K,.023*u),r.bend(5,-.1,.423,.077*u-.108*R,.09*u,0,0,K*.5),r.bend(6,.104,.417,.113*tn(4.8*c-1.24)+.17*R,-.082*u,0,0,K*.5);let rt=o.units.length,H=(rt===1?3:rt===2?2.23+2.67*f:1.38+2.39*f)-dt*_+.04*I+.35*b,Y=z*2+(rt===1?1.03:1.04-f*(rt===2?1.58:1.07))+.21*_,Z=(e===2?2.15:2.08)*(p&&!M?.78:1),st=dt/Z*(_-it(_,0,.71)),_t=dt/Z*(_-it(_,.29,1)),D=dt*.066*tn(Math.PI*it(_,0,.71)),ft=dt*.061*tn(Math.PI*it(_,.29,1));r.bend(7,-.219,.13,(Tt?-.096:.126)*D*16,0,0,st,D+tt),r.bend(8,.219,.13,(Tt?.112:-.11)*ft*16,0,0,_t,ft);let nt=Math.atan2(l.position.x-H,l.position.z-Y);r.place(i[P],p&&!M?"down":["idle","windup","attack","cast","guard","hurt","read","set","latch"][P],H,.015,Y,Z,nt+.04*I-.045*R,p?-.23:0,[7012335,16758080,7798669][e],p?-.46:R+I*.51,x&&!v&&o.motion?.219*o.peak:0),r.body.userData.form=P;for(let[ct,ut]of a.entries())ut.position.set(H+(ct?1:-1)*.435+Z*(ct?_t:st),.069,Y+.023),ut.material.opacity=.91-8*(ct?ft:D+tt)},r}function jd(n,t,e){let[i,s,r,a]=P_[e],o=I_.indexOf(e),c=(u,p)=>.014+Math.max(as(u,p-.52,.344,.345,.149),as(u-r*.74,p-a,.201,.15,.104),as(u+.25,p-.36,.237,.25,.085));function l(u,p){let x=(v,b,M=0,w=0)=>[[0,v,M,0],[(1-w)*(1-b),(1-w)*b,w,0]];if(e==="jelly"){let v=Te.clamp((u+.442)*5.4,0,4.99),b=Math.floor(v),M=it(v-b,.23,.85),w=1-it(p,.238,.674);return[[1,2+b,3+b,0],[1-w,w*(1-M),w*M,0]]}if(e==="bug"){let v=it(u,.027,.229)*it(p,.215,.448),b=it(-u,.027,.31)*it(p,.34,.6),M=1-it(p,.093,.416),w=it(u,.29,.473)*it(p,.457,.65),I=it(p,.54,.82),R=it(u,-.205,-.097),_=it(u,.096,.215),S=(1-v-b)*M;return w>0?x(1,v,2,v*w):b>0?[[0,3,4,5],[(1-b)*(1-M),b*(1-I),b*I,S]]:[[0,1,u<0?5:7,6],[1-v-S,v,S*(u<0?1-R:_),S*(u<0?R:1-_)]]}if(e==="dragon"){let v=it(p,.49,.762)*it(u,-.25,.026),b=it(p,.61,.85)*it(-u,.03,.31),M=it(u,-.085,.263)*(1-it(p,.37,.49));if(M>0)return x(4,M,5,M*(1-it(p,.08,.236)));let w=v*it(u,.134,.33),I=b*(1-v);return[[0,1,2,3],[1-v-I,v-w,w,I]]}let g=it(p,.437,.69)*it(-u,-.084,.319),m=g*it(p,.723,.93),y=it(Math.abs(u),.112,.621)*(1-g);return[[0,1,2,u<0?3:4],[1-g-y,g-m,m,y]]}let h=iu(n,li(0,o,t,c,l,null,{size:240,height:i,base:232}),[r,a],e,i),f=nu(n,t,e,h,8),d=D_[e].map(u=>eu(h,u));return f.pads=d.map(()=>al()),f.draw=(u,p,x,g,m)=>{f.clock.value=p;let y=u.counter?u.ready:0,v=u.counter?u.act:0,b=u.counter?u.drive:0,M=!u.counter&&!u.support?u.kick:0,w=u.life<=0?it(u.u,u.last+.046,u.end-.016):0,I=u.stun?.8:0,R=1+.96*y+.75*v-I*.65,_=tn(p*2.7)*R,S=tn(p*4.1+.82)*R,U=u.counter?it(u.u,u.contact-.135,u.contact+.012)*(1-it(u.u,u.contact+.084,u.end)):0,B=u.counter?u.impulse:0,E=u.counter?u.follow:0,T=.124*y-.119*v+.15*M-.101*I+.07*E-.048*B;if(e==="jelly"){f.bend(1,.1,.57,.038*_+T*.4,.073*S,.08*_,.016*S,.025*_+.046*y-.077*U+.064*B);for(let q=0;q<6;q++){let K=tn(3.82*p+q*1.23)*R,et=(q-2.5)*.146;f.bend(q+2,et,.58,.169*K+-.53*et*y+et*(.72*v+.36*U)-.21*M-.131*E,.23*Jd(3.82*p+q),.147*K,.018*S,.035*Jd(p*3.8+q),.045*K)}}else if(e==="bug"){let q=tn(p*13.7)*R;f.bend(1,.07,.49,T+.044*S,.12*_,.071*S),f.bend(2,.21,.52,T+.1*S+.32*y-.44*U,.125*S,0,0,.114*T-.071*U),f.bend(3,-.035,.535,.082*q+.48*y-.17*v,.48*q,.22*S),f.bend(4,.013,.488,.057*q+.13*S+.12*y,.32*q,.25*_);for(let K=5;K<=7;K++)f.bend(K,(K-6)*.24,.375,.1*tn(p*6+K*4)+.21*v-.32*y+.24*U,.14*_,.097*S)}else if(e==="dragon")f.bend(1,-.066,.498,.06*_+T+.14*y-.18*U,.067*S,.115*_),f.bend(2,.136,.715,.074*_+T*1.25,.12*S,.094*_,-.21*T,.2*T+.027*_),f.bend(3,-.08,.724,.111*S-.14*v,.15*S,.22*_,0,.036*_),f.bend(4,.065,.302,.16*S-.46*v+.36*y,.1*S,.23*_),f.bend(5,.303,.184,.21*tn(p*4.1+.1)-.3*v,.21*S,-.35*_,0,.027*S);else{f.bend(1,-.21,.58,.106*_-.157*y,.135*_,.15*S),f.bend(2,-.356,.735,.137*tn(p*3.66)+.325*y-.29*v-.19*U,.19*S,.19*_,.021*_,.031*S);for(let q=0;q<2;q++){let K=q?1:-1;f.bend(3+q,.07*K,.37,K*(.119*_+.33*y-.194*v-.22*U),.16*S,.197*S*K)}}if(m){let{x:q,y:K,z:et,h:dt,flip:Dt}=m;f.place(h,"idle",q,K+.256+dt*(.034*_+.014*S),et,dt,x,.021*_,g,0,0),Dt&&(f.body.scale.x=-dt),f.shadow.position.y=K+.046;return}let P=[.15*B-.069*E+.21*y,.279*y+.195*B-.12*U,.11*y-.033*b,.41*y-.24*U+.136*E][o],C=[.236,.268,.178,.476][o]+.041*_+.017*S+.028*y+.021*b-.063*I+P,O=[.25,.74,.48,.83][o]*(u.heavy?.93:1.29)*b+.098*B,F=[.025*S,.093*y-.068*v,-.033*y+.027*v,-.24*y+.15*v-.046*E][o],z=w?"fade":M>.05?"hurt":I?"stun":y>.06?"cast":v>.03?"attack":"idle";f.place(h,z,-4.66+.75*O-.234*y-.268*M,C,.55+.28*b,s*.86,x+.08+.056*S-.104*v,.021*_+T*.62+F,g,1.3*y+.52*v,u.motion&&!u.counter&&!u.support?u.peak*.271:0,w),u.counter&&d.forEach((q,K)=>{let et=f.pads[K];f.body.getVertexPosition(q,et).applyMatrix4(f.body.matrixWorld),et.z+=.153})},f}var F_=["crab","fish","cicada","shell"];function B_(n,t,e){let i=F_.indexOf(e),s=[143,141,143,134][i],r=[1.47,1.44,1.48,1.55][i],a=[[.405,.576],[.392,.49],[.331,.45],[.214,.51]][i],o=(h,f)=>{let d=0,u=0;return i===0?h>.22&&f>.32?(d=1,u=it(h,.237,.382)):(d=h<0?2:3,u=1-it(f,.1,.37)):i===1?(d=h<-.12?1:f>.48?2:3,u=d===1?it(-h,.145,.361):it(Math.abs(f-.48),.24,.421)):i===2?(d=f>.41?1:2+(h>0?1:0),u=d===1?it(f,.412,.73)*(1-it(h,.018,.288)):1-it(f,.13,.36)):(d=1+Math.min(4,Math.max(0,Math.floor((f+.13*h)*6))),u=Math.max(it(h,.18,.426),1-it(f,.069,.36))),[[0,d,0,0],[1-u,u,0,0]]},c=iu(n,li(0,4+i,t,(h,f)=>.018+as(h,f-.52,.43,.4,.17),o,null,{size:240,height:s,base:232}),a,e,s),l=nu(n,t,e,c,7);return l.pads=[l.socket],l.draw=(h,f,d,u,p)=>{l.clock.value=f;let x=i!==0,g=tn(f*(3.1+i*.28)+p*1.85),m=h.counter?h.ready:0,y=h.counter?h.drive:0,v=h.counter?h.impulse:0,b=!h.counter&&!h.support?h.kick:0,M=h.life?0:it(h.u,h.last+.013,h.end-.015),w=h.stun?.76:1,I=g*w;for(let B=1;B<=5;B++){let E=tn(f*5.67+B*1.25),T=.093*E,P=0;i===0&&(T=B===1?.125*g+.76*m-.47*y:(B===2?1:-1)*(.099*E+.24*y)),i===1&&(T=B===1?.18*E-.43*y:.063*I,P=.29*g),i===2&&(T=B===1?.139*E+.267*m-.148*v:.116*g,P=B===1?.69*tn(f*22):0),i===3&&(T=.14*E+.2*m-.35*y+.082*B*v,P=.22*I),l.bend(B,i===1?-.187:.101,i===0?.39:.47,T*w,.05*g,P)}let R=p===1?-1.88:-1.02,_=p===1?i===0?1.01:1.59:-2.35,S=x?(p===2?1.24:.32)+.087*I:.052+.027*I,U=M?"fade":b>.02?"hurt":h.stun?"stun":m>.04?"cast":y>.04?"attack":"idle";l.place(c,U,R+.596*y-.202*m-.256*b,S+.167*m+.105*v-(x?.17:0)*Number(h.stun),_+.115*y,r*.92,d+.13*m-.17*y,.048*I+.16*m-.189*y+.171*b-(1-w)*.69,u,m+.83*y,h.motion&&!h.counter&&!h.support?h.peak*.25:0,M)},l}function Kd(n,t){n.fieldSheet||(n.fieldSheet=Hi(n.images.guardians,.57),n.track.push(n.fieldSheet.map));let e=jd(n,n.fieldSheet,t),i={counter:!1,support:!0,life:1,stun:!1};return e.show=(s,r,a)=>{e.body.visible=e.shadow.visible=!0,e.draw(i,s,r,Wr[t],a)},e}function Qd(n){let t=Math.tan(n.battlefield.angle*Math.PI/180),e=Hi(n.images.duellists,t),i=Hi(n.images.guardians,t);e.faces=Yd(),n.track.push(e.map,i.map,e.faces);let s={},r={};function a(o,c,l,h,f){let d={};for(let u of Object.values(s))u.show(!1);o.units.forEach((u,p)=>{let x=["lu","qi","captain"].indexOf(u.id),g=s[u.id]??=N_(n,e,x);d[u.id]=g,g.show(!0),g.draw(o,c,f,u,p)});for(let u of Object.values(r))u.body.visible=u.shadow.visible=!1;for(let u of o.foes){let{id:p,pic:x,life:g,stun:m,slot:y}=u,v=r[p]??=y?B_(n,i,x):jd(n,i,x),b=o.counter&&p===o.source,M=!o.counter&&o.targets.includes(p);if(v.body.visible=v.shadow.visible=g>0||!!o.fallen?.includes(p),!v.body.visible)continue;let w={...o,life:g,stun:m,counter:b,support:!M||o.support};v.draw(w,c,l,h[x],y),d[p]=v}return d}return{update:a,stats:()=>[...Object.values(s),...Object.values(r)].filter(o=>o.body.visible).map(o=>o.stats())}}var xe=2225919,Xr=16730408,Ae=16757039,ue=16775372,Sn=5111696,su=16728522,tp=6455295,Pe=Math.PI*2,{sin:Ee,cos:Nn}=Math,ep={latch:8575231,limit:8126350,compensate:60587,handshake:12297215,assertion:16742828,centroid:16761447,route:6665471,zero:5504985,fsm:12948735,proof:16749519,spectrum:xe,clamp:Sn,fanout:Ae,interleave:7001343,chop:7667665,buck:16763225,bridge:xe,sar:Ae,sync:11860735,pump:Sn,switch:10944324,supply:Sn,phase:6925567,edge:Ae,gate:Xr};function np({line:n,path:t,star:e,glow:i,ring:s}){return function(a,o,c,l,h,f,d){let u=h.heavy?.51:h.counter?.37:h.support?.28:.41;if(c<-u||c>.32)return;let p=it(c,-u,-u+.122)*(1-it(c,.018,.3))*d;if(p<.005)return;let x=it(c,-.149,.009),g=it(c,-u,-.147),m=it(c,.017,.28),y=(h.minor?.656:h.counter||o==="supply"?.79:1.11)*(h.heavy?1.05:1),v=(E,T,P=0)=>new k(a.x+E*y,.13+T*y+(h.rear?1.13:0),a.z+P*y-.27),b=(E,T)=>v(E,0,T),M=(E,T)=>v(E,T,.58),w=(E,T=l,P=.035,C=1,O=!1)=>{for(let F=1;F<E.length;F++)n(E[F-1],E[F],T,P*y,p*C,O)},I=(E,T=l,P=.061)=>{s(E,P*y,T,.03,p*1.6,!0,0,Pe,8),i(E,T,.49,p*.84)},R=(E,T,P,C=.085)=>{n(E,T,P,C*y*2.4,p*.19),n(E,T,P,C*y,p*1.06),n(E,T,ue,.016,p*1.15)},_=(E,T,P,C,O=.62,F=.112)=>{w([v(E-F,T,O),v(E+F,T,O)],C,.048,1.6),P&&w([v(E,T-F,O),v(E,T+F,O)],C,.048,1.6)},S=(E,T,P,C,O)=>{let F=b(P,C),z=b(E,C);w([b(E,T),z,F],O,.039,1.2,!0),I(F,O)},U=[-1,1],B=(E,T,P,C)=>{for(let O of U)for(let F=0;F<P;F++){let z=E*1.7*(F/(P-1)-.5);w([b(z,O*T),b(z,O*(T+.18))],F===f%P?ue:C,.093,1.36,!0)}w([b(-E,-T),b(E,-T),b(E,T),b(-E,T),b(-E,-T)],C,.04,1.14,!0)};if(o==="latch"){B(1,.64,4,xe);for(let E of U){let T=E*(.93-.37*x),P=E===1?Ae:xe,C=M(T,1.85),O=M(-T,1.03);R(M(T,.36),C,P,.042),w([C,M(T*.59,1.85),M(-T*.57,1.03),O],P,.046,1.48);let F=1.84+E*(.1+.5*g);w([M(T,.45),M(T*1.39,.45),M(T*1.39,F),M(T,F)],P,.046,1.7),s(C,.12*y,ue,.031,p*1.5),_(T,F+.16,E===1,P),i(C,P,.46+.8*x,p*1.13)}}else if(o==="limit"){for(let E of U){let T=E*(1.28-.62*x);S(T,-.52,T*.5,.72,Sn),R(M(T,.28),M(T,2.27),l,.046),w([M(T,2.27),M(T-E*.34,1.96),M(T+E*.34,1.96),M(T,2.27)],ue,.04,1.54)}for(let E=0;E<3;E++)t(44,T=>{let P=T*Pe,C=1.35-.14*E-.51*x;return v(Nn(P)*C,.52+E*.51+.21*Ee(P*3+c*9)*(1-g),Ee(P)*C)},E===1?Ae:l,.034,p*1.42)}else if(o==="compensate"){B(1.21,.71,5,l);for(let E of U){let T=E*(.41-.23*x);R(M(T,.68),M(T,2.03),E===1?l:Ae,.05),w([M(T,1.355),M(E*1.21,1.355),M(E*1.21,.15),b(0,.58)],l,.037,1.44)}t(80,E=>M(2.78*E-1.39,1.355+.78*Ee(Pe*3*E-c*8)*Math.exp(-E*(.45+g*3.6+x*6))),ue,.043,p*1.65),s(v(0,.14),1.33*y,l,.046,p*1.6,!0,c*7,Pe,16)}else if(o==="handshake"){for(let E of U){let T=E===1?l:Ae,P=E===1?1.81:.71,C=F=>M(E*(F*2.28-1.14),P);w([C(0),C(1)],T,.038,1.3),w([M(E*.91,P+.18),C(1),M(E*.91,P-.18)],ue,.042,1.52);let O=C(it(c,E===1?-.4:-.21,E===1?-.19:.005));e(O,.171,T,1.92*p),i(O,T,.86,p),R(M(E*1.15,.33),M(E*1.15,2.18),T,.037)}s(M(0,1.26),(.33+.28*x)*y,ue,.029,p*1.61,!1,c*7,Pe,4)}else if(o==="assertion"){let E=-1.25+1.78*g-.53*x;for(let T of U){let P=1.32+T*.54;w([M(-1.35,P),M(-.74,P),M(-.74,P+.36),M(-.23,P+.36),M(-.23,P),M(.21,P),M(.21,P+(T>0?.39:0)),M(.68,P+(T>0?.39:0)),M(.68,P),M(1.34,P)],T>0?l:xe,.044,1.42);let C=E+T*(.67-.56*x);w([M(C-T*.27,.31),M(C,.31),M(C,2.6),M(C-T*.27,2.6)],ue,.04,1.35)}R(M(E,.55),M(E,2.36),l,.059),e(M(E,1.36),.32,l,1.7*p)}else if(o==="centroid"){for(let E=0;E<4;E++)for(let T of U){let P=(E-1.5)*(.85-.43*x),C=T*(.64-.37*x),O=(E===0||E===3)==T>0?Ae:xe,F=(z,q)=>v(P+z,.16+(.27+.13*T)*(1-g),C+q);w([F(-.18,-.19),F(.18,-.19),F(.18,.19),F(-.18,.19),F(-.18,-.19)],O,.046,1.9,!0),R(F(-.11,0),F(.11,0),O,.073),I(F(0,.18*T),ue,.047)}s(v(0,.23),y*(1.56-.61*x),Ae,.036,p*1.75,!0);for(let E of U)w([v(0,.23),v(0,1.59),v(.73*E,1.59+.71*(1-x))],E<0?xe:Ae,.048,1.36)}else if(o==="route")for(let E of[-1,0,1]){let T=E*(.91-.49*x),P=E?l:ue,C=[[-1.26,-.37],[-.69,-.37],[-.26,.06],[.51,.06],[.94,.49],[1.32,.49]],O=C.map(([F,z])=>v(F,.19,z+T));w(O,P,.062,1.65,!0);for(let F of[0,2,3,5]){let[z,q]=C[F];I(O[F],P,.085),E&&R(O[F],v(z,.26+g*(1-x)*(1.32+.23*Ee(F*2)),q+T),P,.037)}}else if(o==="zero"){for(let E of U){let T=E===1?l:Ae;for(let P=0;P<4;P++){let C=(P-2)*.63,O=E*(P%2?1:-1)*(.72-.69*x);w([M(C,1.29-O),M(C,1.29+O),M(C+.63,1.29+O)],T,.047,1.35)}R(M(-1.24,1.29+E*(1-x)),M(1.24,1.29-E*(1-x)),T,.041)}s(v(0,.17),y*(1.31-.81*x),l,.046,p*1.47,!0,c*6,Pe,8)}else if(o==="fsm"){let E=[];for(let T=0;T<4;T++){let P=T*Pe/4+c*.92,C=1.14-.85*x,O=M(C*Nn(P),1.32+C*Ee(P));E.push(O),s(O,.23*y,T===f%4?ue:l,.046,p*1.91,!1),e(O,.13,l,p*1.6)}for(let T=0;T<4;T++){let P=E[T],C=E[(T+1)%4];w([P,C],T===f%4?ue:l,.034,1.55),i(P.clone().lerp(C,g),ue,.48,p)}S(-1.12,.71,0,0,l),S(1.12,-.71,0,0,l)}else if(o==="proof"){for(let E of U){let T=E>0?l:xe,P=E*(1.22-.65*x);for(let C=0;C<4;C++){let O=.49+C*.56,F=C<2?.78:1.88;w([M(P,O),M(P*.81,O),M(P*.81,F),M(P*.48,F),M(0,1.33)],T,.037,1.45),i(M(P,O),T,.36,p*1.47)}w([M(-.45,1.33),M(0,1.33+E*.46),M(.45,1.33)],ue,.048,1.7)}e(M(0,1.33),.16+.34*x,l,p*1.9)}else if(o==="spectrum"||o==="interleave"){let E=o==="interleave",T=E?10:15;B(1.04,.77,6,xe);for(let C=0;C<T;C++){let O=C/(T-1),F=(O-.5)*2.48,z=(C+f)%2,q=E?z?Ae:xe:C===7?ue:C%3?xe:tp,et=.17+(E?z?1.17:2.25:.42+1.76*(.58+.42*Ee(O*19+c*8))*(.32+.75*Ee(Math.PI*O)))*it(c,-.42+.119*O,-.19+.11*O)*(1-.68*x),dt=M(F,et);n(M(F,.12),dt,q,y*(E?.067:.043),p*1.37),w([M(F-.052,et+.09),M(F+.052,et+.09)],ue,.044,1.7),C%4===1&&i(dt,q,.78,p*.79)}let P=2.68*it(c,-.356,.024)-1.34;R(M(P,.12),M(P,2.65),ue,.041),t(52,C=>v(2.55*C-1.275,1.48+.47*Ee(C*Pe*1.6-c*11),.58),xe,.024,p*1.2)}else if(o==="clamp"||o==="crab"){let E=1.21-.14*g-.88*x+.47*m;for(let T of U){let P=T===1?Sn:xe,C=E*T;S(C,.54,1.42*T,.94,P);let O=M(C,.23),F=M(C,2.34);R(O,F,P,.057);for(let z=0;z<3;z++){let q=.57+z*.69,K=M(C-.26*T,q);w([M(C+.168*T,q-.19),K,M(C+.168*T,q+.19),M(C+.168*T,q-.19)],P,.053,1.58),R(M(C-.28*T,q-.205),M(C-.28*T,q+.205),Ae,.037)}i(M(C,1.23),P,1.9,p*.55)}s(v(0,.14),y*E,Sn,.059,p*1.26,!0,0,Pe,8)}else if(o==="fanout"||o==="cicada"){let E=M(0,2.62);for(let T=0;T<4;T++){let P=(T-1.5)*.74,C=T%2?Ae:Sn,O=1.84-.26*(T%2),F=.185+(.82+.23*Ee(20*c+T))*(1-x);w([E,M(0,2.16),M(P,2.16),M(P,O)],C,.043,1.05);let z=M(P,F);R(M(P,O),z,C,.046),w([M(P-.22,F-.21),M(P-.22,F+.21),M(P+.22,F),M(P-.22,F-.21)],ue,.029,1.6),e(z,.153,C,p*1.66),S(P,.58,P+.18,.91,C)}s(E,.14,ue,.046,p*1.6,!1,Math.PI/4,Pe,4)}else if(o==="chop")for(let E of U){let T=E>0?Sn:xe,P=1.31-.25*g-.72*x,C=z=>v(P*Nn(Pe*z+E*c*4),1.29+E*P*Ee(Pe*z),.46);t(40,C,T,.04,p*1.7);let O=M(E*P,.4),F=M(-E*P,2.18);R(O,F,T,.072),e(F,.26,ue,p),_(E*1.09,1.26,E===1,T);for(let z=0;z<6;z++)e(C(z/6),.121,T,p*1.35)}else if(o==="buck"||o==="fish"){for(let E=0;E<3;E++){let T=1.16-.36*x,P=(2.39-E*.74)*(1-.83*x),C=E*Pe/3+c*6,O=[Ae,Sn,su][E];t(80,z=>v(T*Nn(C+z*Pe),P+Ee(z*12*Math.PI)*.129,T*Ee(C+z*Pe)),O,.063,p*1.42);let F=v(T*Nn(C),P,T*Ee(C));e(F,.286,ue,p*1.63),w([F,b(T*Nn(C),T*Ee(C))],O,.039,1.13)}B(.94,.64,5,Ae)}else if(o==="shell"){for(let E=0;E<3;E++){let T=E*Pe/3+c*4;t(54,P=>{let C=(.19+1.12*P)*(1-.7*x);return M(C*Nn(T+P*6),1.35+C*Ee(T+P*6))},E===1?xe:l,.058,p*1.72)}s(M(0,1.35),.29,ue,.056,p*1.72,!1,c,Pe,4)}else if(o==="bridge"){let E=1.23+.24*g;w([b(-1.24,-.88),b(1.24,-.88),b(0,1.17),b(-1.24,-.88)],xe,.05,1.45,!0),I(b(0,1.17),ue,.094);for(let T of U){let P=T*(1.44-.24*g-1.04*x+.71*m),C=T<0?xe:16756811;S(T*.9,-.88,T*1.52,.03,C),R(v(P,.21,-.17),v(P,2.18,.24),C),_(P,2.47,T<0,C,.21,.149);for(let O=0;O<3;O++){let F=O*.081;t(38,z=>v(P*(1-z*.93),E+T*(.23*Ee(z*Pe*1.58+c*14)+F)*(1-x),.48),C,.022,p*(O?.47:1.67))}i(v(P,E,.19),C,1.72,p*.62)}}else if(o==="sar"){B(1.16,.82,8,Ae);for(let E=0;E<4;E++){let T=(E-1.5)*.672,P=E%2===0,C=P?Ae:xe,O=it(c,-.35+E*.064,-.24+E*.064),F=2.63-.34*O-(P?1.96:.92)*x+.33*m,z=.12+.202*2**-E;for(let q of U)R(M(T-z,F+q*.101),M(T+z,F+q*.101),C,.064);w([M(T,F-.12),M(T,.087)],C,.021,.61),P?w([M(T,2.58),M(T,2.84)],ue,.066,O*1.6):w([[1,1],[1,-1],[-1,-1],[-1,1],[1,1]].map(([q,K])=>M(T+.083*q,2.71+.123*K)),C,.034,O*1.32),I(b(T,.58),C,.086),i(M(T,F),C,.9,p*.56)}}else if(o==="pump"||o==="supply"){let E=o==="supply";for(let T of U){let P=T*(E?.9:1.09),C=T<0||E?Sn:Ae;S(P,-.64,0,.79,C);let O=E?.48+1.76*g:1.32+.67*T*Ee(c*17+f*3)*(1-x);for(let F of U)R(v(P-.31,O+.124*F,.23),v(P+.31,O+.124*F,.23),C);w([v(P,.06,.23),v(P,O-.13,.23)],C),_(P,O+.412,T<0||E,C);for(let F=0;F<4;F++){let z=(c*3+3+F/4)%1,q=z*(O-.14);n(v(P-.091,q,.23),v(P+.091,q,.23),C,.078,p*1.5)}i(v(P,O,.22),C,1.2,p*.73)}for(let T=0;T<3;T++){let P=(.29+T*.29)*(E?1:.31+x);s(v(0,.08+(E?g:1-x)*T*.74),P*y,Sn,.055,p*1.38,!0,c*4+T,5.36,32)}}else if(o==="switch"){B(1.06,.88,7,Sn);for(let E of U){let T=E*1.17,P=E<0?1.88:1,C=M(T,P),O=M(E*.17,P),F=(1-it(c,-.26+.08*E,-.035+.045*E))*1.07,z=M(T-E*Nn(F),P+Ee(F));w([b(T,.58),C],Sn,.043),w([O,M(E*.17,.34),M(E*.64,.34)],Ae),R(C,z,Sn,.083);for(let q of[C,O])s(q,.118,Ae,.046,p*1.42);e(z,.216,ue,p*1.2)}}else if(o==="phase"||o==="sync"||o==="gate"){let E=o==="gate",T=o==="sync",P=v(0,1.35,.12),C=y*(1.06+.22*g-.46*x+.45*m);for(let O of U){let F=O<0?T?xe:tp:E?Xr:Ae,z=Math.PI*.5+O*(1-x)*(2.7+c*5.3)+f*Math.PI,q=(K,et)=>P.clone().add(new k(Nn(K)*C*et,Ee(K)*C*et,.33));s(P,C*(O<0?1:.86),F,.033,p*1.22,!1,z,5.98);for(let K=0;K<16;K++){let et=z+Pe*K/16;w([q(et,1),q(et,K%4?1.09:1.19)],F,K%4?.021:.06,1.64)}E?R(M(.29*O,.66),M(.29*O,2.09),Xr,.205):R(q(z,.08),q(z,1),F,.043),e(q(z,1),.219,F,1.55*p)}s(P,.24,ue,.05,p*1.61,!1,Math.PI/2,Pe,4),i(P,l,2.62,p*.38)}else if(o==="edge"||o==="bug"){let E=o==="bug",T=E?Xr:Ae,P=E?.85-.78*x:-.82+.83*x;for(let C=-1;C<=1;C++){let O=(E?2.49:1.83)+.25*C,F=P+.185*C,z=[M(-1.56,.44+.16*C),M(F,.44+.16*C),M(F,O),M(1.55,O)];w(z,T,C?.043:.094,C?.67:1.24),C||w(z,ue,.019,1.7)}for(let C of U){let O=C*(1.32-g*.26-.88*x);w([v(O,-.02,.19),v(O,2.71,.19),v(O-C*.22,2.71,.19)],E?Ae:xe,.046,1.53),S(O,.19,1.55*C,.82,T),E&&R(M(O-C*.24,2.21),M(O,1.38*(1-x)+.29),Xr,.13)}for(let C=-6;C<=6;C++)w([b(C*.23,1),b(C*.23,C%3?.85:.66)],T,.044,1.48,!0);E&&w([M(-1.24,.89),M(-.54,.89),M(-.54,2.77),M(-.35,2.77),M(-.35,.89),M(.87,.89)],Xr,.045,1.25),e(M(P,E?.41:1.89),.34,ue,1.48*p)}else if(o==="jelly"){let E=1.43-.32*g-.84*x+.44*m;for(let T of U){let P=T*E;for(let C=0;C<3;C++)R(v(P,.16,.46*C-.39),v(P,2.64,.46*C-.39),xe,.05);_(P,2.94,T===1,xe,.13,.146),i(v(P,1.26,.42),xe,1.81,p*.59)}for(let T=0;T<(h.heavy?5:3);T++)t(22,P=>v((2*P-1)*E,.51+T*(h.heavy?.45:.76)+Ee(P*42+T+c*37)*.133*Ee(Math.PI*P),.38),T%2?ue:xe,.027,p*1.23)}else if(o==="ray"){for(let T=0;T<6;T++){let P=.09+(1-x)*(.46+T*.48),C=y*(.33+T*.231+.13*m);s(v(0,P),C,su,.063,p*1.05,!0,c*6+T*2,4.9,26);let O=c*6+T*2;e(v(Nn(O)*C/y,P,Ee(O)*C/y),.195,xe,1.5*p)}let E=[M(-1.5,2.63)];for(let T=1;T<=5;T++){let P=T*.53-1.52;E.push(M(P,E.at(-1).y/y-.13/y),M(P,(2.61-T*.47)*(1-x)+.05))}w(E,xe,.048,1.57),i(v(0,.32),su,2.98,p*.93)}else if(o==="dragon"){let E=h.heavy?5:3,T=1.36-.53*x+.32*m,P=(C,O)=>v(T*Nn(C),1.51+T*Ee(C),O);for(let C=0;C<E;C++){let O=Pe*C/E+c*3.87,F=C===Math.floor((c+1)*16)%E?xe:11429119,z=(et,dt)=>v((T+dt)*Nn(O)-et*Ee(O),1.51+(T+dt)*Ee(O)+et*Nn(O),.41),q=[z(-.34,-.33),z(-.34,.33),z(.22,0),z(-.34,-.33)];w(q,F,.143,.37),w(q,ue,.034,1.5),s(z(.35,0),.093*y,F,.056,p*1.7),t(16,et=>P(O+.36+et*(Pe/E-.62),.41),F,.051,p*1.6),i(z(.35,0),F,1.1,p);let K=Pe*(c*1.68+C/E);e(P(K,.47),.178,xe,p*2)}}}}var _e=(...n)=>new k(...n),ce=Math.sin,Xe=Math.cos,cs=2423551,xi=16757557,ls=4521901,qn=16773581;function O_(n){let e=new pe,i=new Float32Array(10240*12),s=new Float32Array(10240*12),r=[];for(let v=0;v<10240*4;v+=4)r.push(v,v+1,v+2,v+2,v+1,v+3);e.setIndex(r);for(let[v,b]of[["position",i],["color",s]])e.setAttribute(v,new ye(b,3).setUsage(Do));let a=new Oe({vertexColors:!0,blending:Gn,depthWrite:!1,transparent:!0,side:Ye,fog:!1});a.forceSinglePass=!0;let o=n.mesh(e,a,0,0,0);o.frustumCulled=!1,o.renderOrder=7;let c=new Bt,l=[],h=0,f=0;function d(v,b,M,w){if(w<=.003||M<=0)return;let I=l[f++];I||(I=new Es(new ts({map:n.halo,transparent:!0,blending:Gn,depthWrite:!1,fog:!1})),n.scene.add(I),I.renderOrder=6,l.push(I)),I.position.copy(v),I.visible=!0,I.material.color.setHex(b),I.scale.set(M,M,1),I.material.opacity=w}function u(v,b,M,w,I,R=!1){if(I<=.001||h>=10240)return;let _=b.x-v.x,S=R?b.z-v.z:b.y-v.y+.252*(b.z-v.z),U=w*.5/Math.max(1e-5,Math.hypot(_,S));c.setHex(M).multiplyScalar(I);let B=-S*U,E=R?0:_*U,T=R?_*U:0;for(let P=0;P<4;P++){let C=h*12+P*3,O=P%2?1:-1,F=P<2?v:b;i[C]=F.x+B*O,i[C+1]=F.y+E*O,i[C+2]=F.z+T*O,s[C]=c.r,s[C+1]=c.g,s[C+2]=c.b}h++}function p(v,b,M,w,I,R=!1){let _=b(0);for(let S=1;S<=v;S++){let U=S/v,B=b(U);u(_,B,M,typeof w=="number"?w:w(U),I,R),_=B}}function x(v,b,M,w,I,R=!1,_=0,S=ae,U=56){I<=.001||p(U,B=>{let E=_+S*B;return _e(v.x+b*Xe(E),v.y+(R?0:b*ce(E)),v.z+(R?b*ce(E):0))},M,w,I,R)}function g(v,b,M,w){for(let I=0;I<4;I++){let R=I*wt/4,_=(I%2?.37:I===2?.84:1)*b,S=_e(Xe(R)*_,ce(R)*_,0);u(v.clone().sub(S),v.clone().add(S),M,.024,w*(I%2?.7:1.25))}d(v,M,b*2.9,w)}function m(){h=f=0}function y(){for(let v=f;v<l.length;v++)l[v].visible=!1;e.setDrawRange(0,h*6);for(let v of Object.values(e.attributes))v.clearUpdateRanges(),h&&v.addUpdateRange(0,h*12),v.needsUpdate=!0;return h}return{glow:d,line:u,path:p,ring:x,star:g,begin:m,finish:y}}function ip(n){let t=Qd(n),e=O_(n),i=np(e),{begin:s,finish:r,line:a,path:o,ring:c,star:l,glow:h}=e,f=new Bt,d=new Bt(n.battlefield.sun),u=n.sun,p=n.scene.children.find(_=>_.isHemisphereLight),x;function g(_,S,U,B,E,T=!1){if(E<.01)return;let P=(C,O)=>_e(_.x+Xe(O)*S*C,_.y+(T?0:ce(O)*S*C),_.z+(T?ce(O)*S*C:0));c(_,S,U,.016,E*1.22,T),c(_,S*.66,U,.011,E*.95,T),c(_,S*1.04,U,.08,E*.19,T);for(let C=0;C<4;C++){c(_,S*.87,qn,.03,E*1.72,T,C*wt/2-B,1.05,12);let O=C*wt*.5+B*.53;a(P(.69,O),P(.69,O+wt*.5),U,.016,E,T),a(P(.69,O+wt*.25),P(.69,O+wt*.75),U,.016,E,T),l(P(1,O),.074,U,E)}for(let C=0;C<32;C++){let O=ae*C/32+B;a(P(C%4?.92:.81,O),P(1.01,O),U,.024,E*1.61,T)}}function m(_,S,U,B,E,T){if(U<0||U>.48)return;let P=E?1.33:1,C=1-it(U,.016,.398),O=1-(1-U/.48)**3,F=(.13+1.24*O)*P;T&&c(_,F,S,.043*(1-O)+.008,C*1.7),E&&c(_,F*.91,qn,.016,C*.92,!1,U*8,2.13),c(_e(_.x,.15,_.z),F*1.21,S,.045,C*.89,!0),h(_,S,3.56*P,C*.41),l(_,P*.597,16774861,1-it(U,0,.185));for(let z=0;z<(E?41:26);z++){let q=z*2.4+B,K=.51+.55*ce(53*z)**2,et=F*K*(.8+z%7*.155),dt=_e(Xe(q)*et,ce(q)*et,Xe(z*2)*.67),Dt=_.clone().add(dt);Dt.y-=U*U*2;let Tt=z%3?S:qn;a(Dt,Dt.clone().addScaledVector(dt,-.25*(1-O)-.09),Tt,(.019+.047*(z%4)/3)*(1-O*.62),2.25*C),z%5===0&&h(Dt,Tt,.52,C)}if(T)for(let z=0;z<15;z++){let q=ae*z/15+B,K=Xe(q),et=ce(q),dt=q+U*(z%3-1)*9,Dt=_.clone().add(_e(K*F*1.21,et*F*.92-U*U*1.7,.31)),Tt=tt=>Dt.clone().add(_e(Xe(dt+tt)*.134,ce(dt+tt)*.19,0));a(Tt(0),Tt(2.3),xi,.045,C*3),a(Tt(2.3),Tt(3.5),qn,.019,C*2),a(Tt(3.5),Tt(0),xi,.024,C*2)}}function y(_,S,U,B,E){let T=it(U.u,.012,U.rise*.78)*(1-it(U.u,U.rise,U.rise+.084));if(!(T<=0))for(let P=0;P<12;P++){let C=P*2.4+B*2.8,O=E*(.82+.45*Xe(P*7)),F=z=>{let q=(1-z)*.26+1-it(U.u,0,U.rise+.045),K=O*q,et=C+z*.62;return _e(_.x+Xe(et)*K,_.y+ce(et)*K*.91,_.z+ce(et+P)*K*.612)};o(9,F,S,z=>.006+.019*z,T*1.16),P%3===0?l(F(1),.088,qn,T):h(F(1),S,.36,T)}}function v(_,S,U){if(S.support||S.kind==="idle")return;let B=S.heavy?1.25:1,E=S.counter?-1:1,T={jelly:9370367,ray:16748357,bug:16765768,dragon:9809919}[S.pic];for(let P of S.age){if(P<0||P>.413)continue;let C=1-it(P,.044,.403),O=it(P,0,.361),F=_e(_.x,.124,_.z-.48);for(let z=0;z<19;z++){let q=z*2.4+1.5,K=.84+ce(z*21)*.26,et=B*(.19+(1.12+.53*K)*O),dt=(S.pic==="ray"?1.12:.76)*K*4*O*(1-O),Dt=F.clone().add(_e(Xe(q)*et-.32*E*O,dt,ce(q)*et*.72));if(S.pic==="bug"){let Tt=q+U*6,tt=_e(Xe(Tt)*.082,ce(Tt)*.102,0);a(Dt.clone().sub(tt),Dt.clone().add(tt),z%2?T:15619105,.048,C*1.36)}else S.pic==="ray"?a(Dt,Dt.clone().add(_e(Xe(q)*.14,(1-2*O)*.24,0)),T,.021,C*2.14):S.pic==="dragon"?c(Dt,.083*(1-.3*O),z%2?7667711:T,.018,C*1.75,!1,q+3*O,ae,4):h(Dt,T,.254,C*1.28);z%4===2&&l(Dt,.091,qn,C)}if(S.pic==="jelly")for(let z of[-1,1])c(F,.58+O*1.25,T,.034,C,!0,U+z*1.53,2.33,23)}}function b(_,S,U){if(U<.01)return;let B=_.clone().add(_e(-.794,0,.14)),E=(T,P)=>_e(B.x+T*.54+.14*(T*T+P*P),B.y+P,B.z+T*.79);for(let T=-2;T<=2;T++)for(let P=-2;P<=2;P++){let C=T*.45,O=.52*P+Math.abs(T)%2*.26;Math.hypot(C,O)>1.055||o(6,F=>E(C+.3*Xe(F*ae),O+.3*ce(F*ae)),cs,.018,U*(.79+.29*ce(S*6+T+2*P)))}o(60,T=>E(Xe(T*ae)*1.22,ce(T*ae)*1.22),qn,.027,U*1.42),h(B,cs,3.62,U*.61)}function M(_,S,U){for(let B=0;B<3;B++)o(56,E=>{let T=E*4.28+B*2.094+S*5;return _e(_.x+.913*Xe(T),.17+E*2.07,_.z+.97*ce(T))},ls,E=>.028*ce(E*wt),U*1.33);for(let B=0;B<14;B++){let E=(B*.731+S*.95)%1,T=2.4*B,P=_e(_.x+Xe(T)*.91,.12+2.41*E,_.z+ce(T)*.93);l(P,.121,ls,U*ce(wt*E))}h(_,ls,3.28,U*.41)}function w(_,S,U,B,E){if(E<.005)return;let T=it(S.u,.01,S.contact-.082),P=_.pads;P.forEach((C,O)=>{let F=E*it(T,O*.49/P.length,.31+O*.55/P.length),z=O*1.5+U*4,q=O%2?qn:B,K=.084+F*.144+.019*ce(z);if(!(F<.01))if(h(C,B,K*5.17,F*.89),S.pic==="dragon")c(C,K*1.56,q,.026,F*1.71,!1,z,ae,6),c(C,K*.97,cs,.04,F*1.84,!1,-z,ae,3);else if(S.pic==="jelly")c(C,K,cs,.023,F*1.44,!1,z,4.6,14),l(C,K*.84,qn,F*1.67);else if(S.pic==="ray"){let et=.18+.1*ce(z);for(let dt of[-1,1]){let Dt=C.clone().add(_e(-.11,dt*et*.31,0));a(Dt,Dt.clone().add(_e(.22,0,0)),q,.042,F*1.95)}}else{let et=C.x-K,dt=C.y-K*.5,Dt=[_e(et,dt,C.z),_e(C.x,dt,C.z),_e(C.x,dt+K,C.z),_e(C.x+K,dt+K,C.z)];for(let Tt=0;Tt<3;Tt++)a(Dt[Tt],Dt[Tt+1],q,.041,F*1.9)}})}let I={};function R(_,S,U,B){s();let E=Wr[_.pic],T=_.motion?1:0,P=t.update(_,S,U,Wr,B),{lu:C}=P,O=P[_.counter?_.source:_.actor]||C,F=_.counter?Wr[_.tech]:ep[_.tech]??(_.kind==="digital"?xi:_.support&&_.kind!=="guard"?ls:cs),z=_.targets,q={};for(let Y of Object.keys(I))delete I[Y];for(let[Y,Z]of Object.entries(P)){let st=Z.center.clone(),_t=_.units.find(ft=>ft.id===Y)?.guard;st.z+=.165,st.x+=_t&&_.counter?-.77:0,q[Y]=st;let D=st.clone().project(B);if(I[Y]={x:(D.x+1)*800,y:(1-D.y)*450},_.aimedIds?.includes(Y)){let ft=Z.body;ft.getVertexPosition(ft.geometry.userData.crown,D).applyMatrix4(ft.matrixWorld).project(B),I[Y].crown={x:(D.x+1)*800,y:(1-D.y)*450}}}let K=q[z[0]]??q[_.focusId]??O.center,et=P[_.source]||P.enemy||P[_.focusId]||O,dt=_.charge*T,Dt=_.peak*T,Tt=_.heavy||_.sync,tt=n.bossLamp,rt=n.battleLight;f.setHex(E),n.energy.value=dt,u.color.copy(d).lerp(f,.038+dt*.092),u.intensity=n.battlefield.key*(1-dt*.29),p.intensity=n.battlefield.fill*(1-.27*dt),tt.color.copy(f),tt.position.set(et.center.x,2.47,2.51),tt.intensity=_.foes.some(Y=>Y.life>0)?4.1+1.19*ce(S*2)+dt*(_.counter?4:0):0,rt.position.set(C.center.x+.51,2.71,2.76),rt.color.setHex(16759914),rt.intensity=5.74,n.tide&&(n.tide.tide.value.copy(f),n.tide.time.value=S,n.tide.charge.value=dt);for(let[Y,{core:Z,halo:st}]of n.crystals.entries()){let _t=.71+.36*ce(S*3.35-Y*.96)+dt*.54;Z.material.color.copy(f).multiplyScalar(1.4*_t),st.material.color.copy(f),st.material.opacity=_t*.52}n.hit.position.copy(_.u>=_.contact-.133?K:O.socket),n.hit.position.z+=.69,n.hit.color.setHex(F),n.hit.intensity=5.2*dt+(Tt?14:9)*Dt;let H=T?S:_.u;for(let Y of _.foes){let Z=P[Y.id];if(!Y.life||!Z)continue;let st=Z.center,_t=Wr[Y.pic];if(h(Z.socket,_t,.44,.42+.13*ce(S*4.6)),Y.stun||Y.gated)for(let D=0;D<3;D++){let ft=H*4+ae*D/3;l(_e(st.x+.48*Xe(ft),st.y+(Y.slot?.83:1.46)+.084*ce(ft),st.z+.45*ce(ft)),.122,xi,1.55)}if(_.kind==="idle"&&(_.aimedIds?_.aimedIds.includes(Y.id):Y.id===_.focusId)){let D=_e(st.x,.096,st.z-.18),ft=Y.slot?1.02:1.56,nt=_.aimedIds?.length>1?cs:xi;for(let ct=0;ct<4;ct++){let ut=H*.46+ct*wt/2;c(D,ft,nt,.057,1.18,!0,ut,1.22,18),c(D,ft*.92,qn,.024,.88,!0,ut+.17,.83,12)}h(D,nt,2.9,.35)}}for(let Y of _.units){let Z=P[Y.id].center,st=Y.id===_.actor;if((Y.guard||_.wall)&&b(Z,H,(Y.guard?.67:.27)*(T?1:.41)),_.kind!=="idle")continue;if(_.aimedIds?.includes(Y.id)){let ft=_e(Z.x,.105,Z.z-.21);c(ft,.97,ls,.06,1.25,!0),h(ft,ls,2.35,.52)}if(!st||!Y.hp)continue;let _t=_e(Z.x,.1,Z.z-.21),D={lu:cs,qi:xi,captain:ls}[Y.id];for(let ft=0;ft<3;ft++)c(_t,.84,D,.048,.77,!0,ft*ae/3+H*.76,1.86,22);c(_t,.75,D,.026,.62,!0),h(_t,D,2.18,.33);for(let ft=0;ft<_.boost;ft++){let nt=ae*ft/_.boost+H*3;l(_e(Z.x+.85*Xe(nt),.59+.27*ce(nt),Z.z+.75*ce(nt)),.136,xi,1.39)}}if(_.kind!=="idle"){let Y=_.charge*(T?1:.36),Z=(st,_t,D)=>{let ft=st.socket.clone();ft.z+=.12,T&&y(ft,_t,_,S,D),(_.kind!=="guard"||_.tech==="gate")&&(g(ft,D*(.112+.167*_.charge),_t,H*2.67,Y*.78),h(ft,_t,D*1.36,Y*.82),l(ft,D*.139,qn,Y))};if(_.counter?(w(et,{..._,pic:_.tech},H,F,Y),T&&y(et.socket,F,_,S,_.heavy?1.26:.86)):Z(O,F,1),_.partner&&Z(P[_.partner],_.partner==="qi"?xi:_.partner==="captain"?ls:cs,1),_.duet){let st=O.center,_t=P[_.partner].center,D=(nt,ct,ut)=>_e(nt.x+ct,.115,nt.z+ut),ft=1.13*Y;for(let[nt,ct]of[st,_t].entries()){let ut=nt?xi:F;c(D(ct,0,0),ft,ut,.054,Y*1.6,!0,H*.85+nt*.32,ae,8);for(let Vt=0;Vt<8;Vt++){let ht=Vt*wt/4+H*.85+nt*.32;l(D(ct,ft*Xe(ht),ft*ce(ht)),.09,qn,Y)}}}if(_.tech==="chop")for(let st of _.units)st.hp&&M(P[st.id].center,H,it(_.u,_.last-.09,_.last+.04)*(1-it(_.u,_.last+.11,_.end)));for(let st of z){let _t=q[st];if(!_t)continue;_.support&&_.kind!=="guard"&&M(_t,H,Y);let D=_.foes.find(nt=>nt.id===st),ft=!!D?.slot;T&&v(_t,_,S),_.age.forEach((nt,ct)=>{let ut=_.sync&&ct===1?xi:F;if(ct===0||nt>-.095){let Vt=ct===_.age.length-1?1:1-it(nt,.025,.114);i(_t,_.tech,nt,ut,{..._,minor:ft,rear:D?.slot===2},ct,Vt*(T?1:.44))}T&&!_.support&&m(_t,ut,nt,ct*1.17,!ft&&(Tt||D?.stun),D?.stun)})}}x={kind:_.kind,tech:_.tech,actor:_.actor,targets:z,aimedIds:_.aimedIds,u:_.u,segments:r(),power:n.hit.intensity,impact:K.toArray(),protectedHit:!!_.protectedHit}}return{draw:R,label:_=>I[_||"enemy"],stats:()=>({...x,label:I[x.targets[0]],labels:I,actors:t.stats()})}}var op=2*Math.PI,qs=op/8,{clamp:Wi,smoothstep:be,damp:cl,lerp:ap}=Te,Xs=n=>Math.atan2(Math.sin(n),Math.cos(n)),sp=n=>(n%8+8)%8,k_=[[51,62,30],[60,69,34],[65,65,27],null,null,null,[46,46,28],[46,53,29]],z_=[[66,21],null,null,null,null,[45,21],[57,20],[62,22]],V_=[[[46,46],[65,46]],[[48,48],[65,49]],[[55,45],[55,45]],[[65,48],[44,51]],[[64,45],[46,49]],[[66,51],[48,46]],[[56,46],[56,46]],[[46,48],[62,47]]];var Yn=(n,t,e)=>[[n,t,0,0],[1-e,e,0,0]],Xi={pelvis:0,chest:1,head:2,bangs:3,scarf:4,fringe:5,coat:6,arm:8,hand:10,knee:12,boot:14},hs={lu:{height:1.58,row:0,halfWidth:.053,offset:0},captain:{height:136/90,row:0,halfWidth:.078,offset:.33,shoulders:[[46,65],[65,45],[61,61],[47,65],[66,46]],eyes:[[52,62,35],[50,58,33],[54,54,34]]},qi:{height:130/90,row:6,halfWidth:.088,offset:.76,shoulders:[[45,67],[69,47],[61,61],[49,72],[66,46]],eyes:[[50,61,35],[49,57,34],[51,51,35]]}};function cp(n,t,e){if(n===hs.lu)return V_[t][e];let i=Math.min(t,8-t),s=t>0&&t<4,r=n.shoulders[i][i===0||i===4||s?e:1-e];return[s?112-r:r,48]}function G_(n,t){if(n===hs.lu)return k_[t];let e=n.eyes[Math.min(t,8-t)];if(!e)return null;let[i,s,r]=e;return t>0&&t<4?[111-i,111-s,r]:e}function H_(n,t,e){let{row:i,halfWidth:s}=e,r=e!==hs.lu,a=e===hs.captain,o=t*qs,c=Math.abs(Math.sin(o)),l=t===2||t===6,h=[],f=(p,x)=>{let g=(m,y,v,b,M)=>M*Math.sqrt(Math.max(0,1-((p-m)/v)**2-((x-y)/b)**2));return r?.02+Math.max(g(0,.79,a?.253:.224,.23,.147),g(0,.51,.205-.05*c,.245,.13),g(0,.345,a?.24:.17,.22,.095)):.017+Math.max(g(0,.82,.192,.19,.141),g(0,.506,.174-.03*c,.245,.117),g(0,.321,.218-.04*c,.24,.107),g(-.142,.385,.078,.079,.104))},d=(p,x)=>{let g=Math.abs(p),m=t<5?-p:p;if(r){if(x>.64)return Yn(2,3,.55*be(g,.12,.235)*(1-be(x,.66,.85)));if(a&&x>.36&&g>.134&&x<.62){let y=.45*be(g,.134,.245)*be(x,.36,.48)*(1-be(x,.53,.62));return[[1,2,4,0],[(1-y)*(1-be(x,.54,.64)),(1-y)*be(x,.54,.64),y,0]]}return x>.54?Yn(1,2,be(x,.54,.64)):x>.38?Yn(0,1,be(x,.38,.54)):Yn(0,6+(p>0?1:0),a?.74*(1-be(x,.12,.38)):0)}if(x>.43&&x<.685&&m>.116){let y=be(m,.122,.243)*(1-be(x,.607,.68)),v=be(m,.205,.302);if(y>.001)return[[1,4,5,0],[1-y,y*(1-v),y*v,0]]}return x>.68?Yn(2,3,be(g,.116,.223)*(1-be(x,.69,.86))):x>.544?Yn(1,2,be(x,.591,.676)):x>.39?Yn(0,1,be(x,.4,.54)):Yn(0,6+(p>0?1:0),(1-be(x,.185,.395))*(.25+.75*be(g,.041,.127)))};h.push(li(i,t,n,f,d,r?(p,x,g,m,y)=>{let v=(a?.132:.085)*(1-be(g,.25,.47));p.push(x,jh(g,y*m)+v*.32,y*m-g*.086+v)}:null)),e!==hs.qi&&(t===0||t===1||t===7||a&&l)&&h.push(li(i+4,t,n,()=>.008,(p,x)=>Yn(0,6+(p>0?1:0),1-be(x,.18,.42)),(p,x,g,m,y)=>p.push(x,g-.092,-.198+m*y+.06*Math.abs(x))));for(let p=0;p<2;p++){let x=p?1:-1,g=t<4?p===0:p===1,m=r?i+1+p:g||l?1:2,y=l&&!g,v=r?t===0?.135:t===4?-.085:g?.166:-.126:y?-.142:g&&c>.6?.159:c>.6?.004:.085,b=cp(e,t,p)[0];h.push(li(m,t,n,(w,I)=>.022+.012*be(I,.37,.56),(w,I)=>Yn(Xi.arm+p,Xi.hand+p,1-be(I,.433,.555)),(w,I,R,_,S)=>{y&&!r&&(I=(2*b-112)/96-I),w.push(I,R+.016+v*.28,v+_*S-R*.086)}));let M=(w,I,R)=>r?ap(Wi((w-I)/(R-I),0,1),be(w,I,R),.24):be(w,I,R);h.push(li(i+(r&&p===1?5:3),t,n,(w,I)=>.034+.018*be(I,.08,.237),(w,I)=>I>.203?Yn(Xi.knee+p,0,M(I,.203,.395)):Yn(Xi.boot+p,Xi.knee+p,M(I,r?.071:.112,r?.203:.211)),(w,I,R,_,S)=>w.push(I+x*Math.cos(o)*s,R,-x*Math.sin(o)*.065-.014+_*S)))}let u=Nr(h);for(let p of h)p.dispose();return u.computeBoundingSphere(),u.boundingSphere.radius+=.34,u.computeBoundingBox(),u}function W_(n,t,e,i){let s=new cn({map:n.map});return s.onBeforeCompile=r=>{Ho(r),Object.assign(r.uniforms,{eyeInfo:t,walkLight:e,hairpin:i}),r.fragmentShader=`uniform vec4 eyeInfo;uniform float walkLight;uniform vec2 hairpin;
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
      #include <opaque_fragment>`)},s}function X_(n){let t=new Oe({map:n.map,depthWrite:!1,depthFunc:Ar});return t.onBeforeCompile=e=>{Ho(e),e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 p=1.4/vec2(textureSize(map,0));
      float edge=min(min(texture2D(map,vMapUv+vec2(p.x,0.)).a,texture2D(map,vMapUv-vec2(p.x,0.)).a),
        min(texture2D(map,vMapUv+vec2(0.,p.y)).a,texture2D(map,vMapUv-vec2(0.,p.y)).a));
      if(edge>.42&&mod(floor(gl_FragCoord.x)+2.*floor(gl_FragCoord.y),5.)>0.)discard;
      gl_FragColor=mix(vec4(1.8,1.35,.58,1.),vec4(.33,.89,.83,1.),step(.42,edge));
    `)},t}function rp(n,t,e,i){let s=Ze[n].tiles.find(o=>t>=o.l&&t<=o.r&&e>=o.n&&e<=o.b);if(!s)return i;if(s.h===s.end)return s.h+.019;let r=Math.ceil(Math.abs(s.end-s.h)/.158),a=Wi(Math.floor((e-s.n)/(s.b-s.n)*r),0,r-1);return ap(s.h,s.end,(a+.5)/r)+.02}function lp(n){let t=Hi(n.traveller),e=Hi(n.companions),i=new Map;function s(o,c){i.has(o)||i.set(o,[]);let l=i.get(o);return l[c]??=H_(o===hs.lu?t:e,c,o)}let r=Object.values(hs).flatMap(o=>[2,0,4,6,1,3,5,7].map(c=>[o,c])),a=()=>{s(...r.shift()),r.length&&(window.requestIdleCallback?requestIdleCallback(a,{timeout:190}):setTimeout(a,50))};return setTimeout(a,30),function(c,l){let h=hs[l],f=h.height,d=l==="lu"?t:e,u={value:new Qt},p={value:0},x={value:new Rt},g=new di(s(h,2),W_(d,u,p,x)),m=new di(g.geometry,X_(d));g.name=l+"-volume",g.renderOrder=2,m.renderOrder=1,g.castShadow=g.receiveShadow=!0;let y=Array.from({length:16},()=>new an);for(let et of y)g.add(et);let v=new Di(y);g.bind(v),m.bind(v,g.bindMatrix),c.track.push(v),g.frustumCulled=m.frustumCulled=!1,c.scene.add(g,m);let b=[0,1].map(()=>c.contact(0,0,0,.53,.37,.95)),M=c.contact(0,0,0,1.76,.9,.93),w=0,I=0,R=0,_=0,S=0,U=0,B=0,E=1/0,T=0,P=-1,C=1.38,O=[{},{}],F=new k,z=(et,dt,Dt,Tt,tt,rt,H,Y=0,Z=0,st=0)=>{let _t=y[et];_t.rotation.set(tt,rt,H,"YXZ"),_t.position.set(dt+Y,Dt+Z,Tt+st).sub(F.set(dt,Dt,Tt).applyQuaternion(_t.quaternion))};function q(et,dt,Dt,Tt,tt,rt){let H=De(et.x),Y=Ne(et.y),Z=mn(c.key,H,Y),st=Number.isFinite(et.heading)?et.heading:et.dir===3?(et.flip?-2:2)*qs:et.dir===6?Math.PI:0,_t=Math.hypot(H-E,Y-T),D=et.slot||0,ft=rt||Tt>.4||_t>1.2||P!==D;ft&&(w=st,I=Math.round(Xs(w-dt)/qs),B=((et.gait||0)+h.offset)%1,C=Zr(c.key,H,Y,Math.cos(st),et.runMix||0),S=U=R=_=0,P=D);let nt=D?!ft&&_t>1e-5:et.walk;if(D){if(nt){let Gt=Math.atan2(H-E,Y-T);st+=Wi(Xs(Gt-st),-.56,.56),C=Zr(c.key,E,T,(Y-T)/_t,et.runMix||0),B=(B+_t/C)%1}}else{C=et.cycleLength??1.38+.5*(et.runMix||0);let Gt=et.gait??et.distance/1.38;Number.isFinite(Gt)&&(B=Gt%1)}E=H,T=Y;let ct=Xs(st-w),ut=Wi(ct,-Tt*16.9,Tt*16.9);w=Xs(w+ut);let Vt=Xs(w-dt-I*qs);Math.abs(Vt)>.454&&(I+=Math.sign(Vt));let ht=sp(I);I=ht;let vt=Xs(w-dt-ht*qs);g.geometry=m.geometry=s(h,ht),S=cl(S,Wi(ut/Math.max(1e-4,Tt*13),-1,1),14,Tt),R=cl(R,nt?1:0,nt?22:19,Tt),_=cl(_,nt&&et.runMix||0,16,Tt),R<.002&&(R=0);let Et=B*op,Lt=Math.sin(Et),N=Math.cos(Et),A=tt?Dt+h.offset*3:0,G=Math.sin(A*2.73+.49*Math.sin(A*1.3));p.value=A;let $=G_(h,ht),ot=tt&&$?1-be(Math.abs((A+1.4)%4.3-2.95),.043,.084):0,J=l==="lu"&&z_[ht];J?x.value.set(112*ht+J[0],J[1]):x.value.x=0,$?u.value.set(112*ht+$[0],112*ht+$[1],$[2]+112*h.row,ot):u.value.set(0,0,0,0);let It=Wi(vt,-.43,.43)*.32,lt=dt+It;g.position.set(H,Z+.006,Y),g.rotation.y=lt,g.scale.setScalar(f),m.position.copy(g.position),m.rotation.copy(g.rotation),m.scale.copy(g.scale);let yt=Math.sin(w-lt),At=Math.cos(w-lt),pt=Math.abs(S),St=.005*G*(1-.73*R),zt=(Lt*Lt*(.027+.026*_)-.01)*R-.009*pt,Nt=.021*Lt*R+.025*S,Mt=(.023+.088*_)*R,Ht=.012*R*Lt;z(0,0,.39,0,0,.098*N*R,-Nt,Ht*At,zt,-Ht*yt),z(1,0,.4,0,Mt*At,-.13*N*R,-Mt*yt+Nt,Ht*At,zt+St,-Ht*yt);let V=Wi(Xs(st-w)+vt*.4,-.29,.29),gt=yt*Mt*.32+Ht*At,bt=zt+St,Ut=At*Mt*.32-Ht*yt,mt=(tt?.021*Math.sin(3.03*A):0)+R*.032*Math.sin(2*Et-.64)+(et.speaker===l?.056*Math.sin(A*7.5):0);z(2,0,.63,0,mt,V,-.32*Nt,gt,bt,Ut),z(3,0,.65,0,mt,V*.72,-.59*Nt+.017*G,gt,bt+.01*Lt*R,Ut);let at=ht<5?1:-1;U=cl(U,R*(.18+.148*_+.06*Math.sin(2*Et-.88))+.067*G+.132*S*at,10,Tt);for(let Gt=0;Gt<2;Gt++){let jt=U*(Gt?.97:.65);z(4+Gt,-at*.088,.596,0,.03*G,-.27*S,-at*jt,gt*.64,bt+jt*.03,Ut*.74-.037*R)}for(let Gt=0;Gt<2;Gt++){let jt=Gt?1:-1,en=jt*N*R,ze=jt*Math.sin(Et-.84)*R,vi=ht>=3&&ht<=5?.165*R:ht===2||ht===6?.072*R:0;z(6+Gt,0,.39,0,(.119*R+.081*ze)*At,.1*S,-jt*(.036+.023*G+.05*R)-yt*(.21*R+.095*ze),Ht*At,zt+vi*.55,-Ht*yt+vi);let[Zn,yi]=cp(h,ht,Gt),bi=(Zn-56)/96,Mi=(104-yi)/96,Jn=(ht<4?Gt===0:Gt===1)?.119:0,hi=((l==="captain"?.42:.53)+.24*_)*en+.027*_,$n=hi+.073*R+.075*_,Si=gt*.51,jn=zt+St+.011*ze,us=Ut*.52,fs=At*(ht%2?.33:.52);z(Xi.arm+Gt,bi,Mi,Jn,-hi*fs,0,hi*yt+.04*jt*At,Si,jn,us),z(Xi.hand+Gt,bi,Mi,Jn,-$n*fs,0,$n*yt+.054*jt*At,Si,jn+.02*_,us)}let Ot=C,qt=.5-.12*(et.runMix||0);for(let Gt=0;Gt<2;Gt++){let jt=Gt?1:-1,en=(B+Gt*.5)%1,ze=Wi((en-qt)/(1-qt),0,1),vi=R*Ot*(en<qt?qt*.5-en:-qt*.5*Math.cos(Math.PI*ze)),Zn=(.112+.079*_)*R*Math.sin(Math.PI*ze),yi=jt*Math.cos(ht*qs)*h.halfWidth,bi=-jt*Math.sin(ht*qs)*.065,Mi=H+Math.sin(w)*vi+f*(yi*Math.cos(lt)+bi*Math.sin(lt)),Jn=Y+Math.cos(w)*vi+f*(-yi*Math.sin(lt)+bi*Math.cos(lt)),hi=rp(c.key,Mi,Jn,Z),$n=Zn+.024*pt*(jt*S>0?1:0),Si=(hi-Z+$n)/f,jn=vi/f,us=R*(.19*Math.sin(2*Math.PI*ze)+.093*Math.sin(Math.PI*ze));z(Xi.boot+Gt,yi,.056,bi,us*At,0,-us*yt,yt*jn,Si,At*jn);let fs=.391+zt-Si,qr=Math.max(.12,Math.hypot(fs,jn)),ll=Math.sqrt(Math.max(0,.21**2-(qr*.5)**2)),Xo=Math.min(l==="lu"?.128:.105,ll)*(.09+.91*R),qo=jn*.5+fs*Xo/qr;z(Xi.knee+Gt,0,.203,0,0,0,0,qo*yt,(Si+zt)*.5+jn*Xo/qr,qo*At);let L=b[Gt];L.position.set(Mi,hi+.013,Jn),L.material.opacity=Wi(1.06-3.35*$n,.21,.98),L.scale.set(.52+.29*Math.abs(yt),.41+.13*Math.abs(At),1),Object.assign(O[Gt],{x:Mi,z:Jn,floor:hi,lift:$n,planted:en<qt})}M.position.set(H,rp(c.key,H,Y,Z)+.008,Y+.034),M.material.opacity=.85-.13*R*Math.abs(Lt)}function K(et,dt){g.visible=M.visible=et,m.visible=et&&dt;for(let Dt of b)Dt.visible=et}return{update:q,display:K,stats:()=>({visible:g.visible,position:g.position.toArray(),facing:sp(I),yaw:w,phase:B,weight:R,sprint:_,turn:S,feet:O,blink:u.value.w,cycle:C,stride:y.slice(14).map(et=>et.position.toArray()),bones:y.length,faces:g.geometry.index.count/3,depth:g.geometry.boundingBox.max.z-g.geometry.boundingBox.min.z})}}}var q_={quay:[16768691,10014463,16759446,16767893,4.42,1.6],clock:[4399157,15194367,13142134,16764296,3.45,1.2],customs:[3495016,11788287,13483410,16771249,3.3,1.32],lab:[5844521,10005709,11172214,16760940,3.03,1.17],pass:[7651002,9554411,8960420,16772257,5.23,1.34],vault:[1457236,9623535,6914469,7064301,1.64,1.81],spire:[2635356,7645183,5863370,11132927,2.4,2.02],arena:[1523534,9625597,7379902,16768943,3.18,1.92]};var _i=(...n)=>new k(...n),hp=Te.clamp;function Y_(n){let e=new pe,i=new Float32Array(380*3);for(let r=0;r<380;r++)i[r*3]=n.r()*30-15,i[r*3+1]=n.r()*10-1,i[r*3+2]=n.r()*31-21;e.setAttribute("position",new ye(i,3));let s=new Cs(e,new es({color:n.key==="spire"?9959167:16768377,size:.136,transparent:!0,opacity:.77,blending:Gn,map:n.halo,depthWrite:!1}));n.scene.add(s),n.effects.push(r=>{s.position.set(Math.sin(r*.2)*.8,Math.cos(r*.37)*.51,Math.sin(r*.31))})}function Z_(n,t,e){let i=new jc({canvas:n,antialias:!1,powerPreference:"high-performance",alpha:!1});i.shadowMap.enabled=!0,i.shadowMap.type=Qa;let s=e.quality!==!1,r=$h(i,s),a=new Ve(30,16/9,.3,120),o=new To,c=lp(t),l=Hd(t),h=new Map,f=_i(),d=_i(),u=null,p=new Map,x,g=18,m=!0,y=0,v=0,b=_i(),M=_i(),w=_i(),I=0,R=0,_=0;function S(){u&&u.dispose();for(let H of h.values())H.dispose();h.clear(),u=null}function U(H,Y){let Z=Y?"arena/"+Y:H,st=h.get(Z);if(h.delete(Z),u&&h.set(u.id,u),h.size>2){let Et=h.keys().next().value;h.get(Et).dispose(),h.delete(Et)}if(m=!0,v=_=0,st){u=st,p=u.actors,x=u.sun;return}p=new Map;let _t=new Ts;u=new tl(_t,t,H),u.id=Z,u.pic=Y,u.battlefield=Dd[Y],u.reflect=s&&i.extensions.has("EXT_color_buffer_float");let[D,ft,nt,ct,ut,Vt]=q_[H];_t.background=new Bt(D),_t.fog=new ws(D,H==="arena"?18.6:20.9,H==="arena"?34:H==="quay"?46:49),_t.add(new So(ft,nt,Vt)),x=new Er(ct,ut),x.castShadow=!0;let ht=x.shadow;Object.assign(ht.camera,{left:-14,right:14,top:13,bottom:-13,near:.5,far:58}),ht.camera.updateProjectionMatrix(),ht.bias=-3e-4,ht.normalBias=.024,ht.mapSize.setScalar(s?2048:1024),_t.add(x,x.target),u.sun=x,u.actors=p,u.residents=l(u);let vt=new Er(H==="quay"?16774862:8964863,.49);vt.position.set(1,2,6),_t.add(vt),Cd(u,x,d),kd[H](u),Id(u),Bd(u),Y_(u),u.finish(),H!=="arena"&&(u.reveal=new k,u.partner=new k,u.frame={value:0},u.flares=u.scene.children.filter(Et=>Et.isSprite),u.sunTime={value:0},u.baseLevel={value:0},u.gallery={value:12}),u.reveal&&u.scene.traverse(Et=>{if(!Et.isMesh||Et.material.isShaderMaterial||Et.material.transparent)return;let Lt=["quaywall","wood","walnut","brick","slate","stone","cobble","moss","mosaic","brass","compass"].includes(Et.name);Lt&&(Et.material.customProgramCacheKey=()=>Et.name+"-patina"),Et.material.onBeforeCompile=N=>{N.uniforms.partner={value:u.partner},N.uniforms.frame=u.frame,N.uniforms.traveller={value:u.reveal},N.uniforms.sunTime=u.sunTime,N.uniforms.baseLevel=u.baseLevel,N.uniforms.gallery=u.gallery,N.vertexShader=`varying vec3 sight, townPos;
`+N.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
          sight=mvPosition.xyz;
          vec4 objectPos=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            objectPos=instanceMatrix*objectPos;
          #endif
          townPos=(modelMatrix*objectPos).xyz;`),N.fragmentShader=`uniform vec3 traveller,partner;uniform float frame; uniform float sunTime,baseLevel,gallery; varying vec3 sight,townPos;
`+N.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
          // The upper promenade looks over two storeys. Uncover the whole
          // gallery, including the animated instruments, down to its finished ceiling.
          if(townPos.y>gallery && townPos.z>-8.43 && townPos.z<-1.88
            && abs(abs(townPos.x)-5.57)<3.54)discard;
          vec2 p=sight.xy/sight.z;
          vec2 A=traveller.xy/traveller.z;
          vec2 AB=partner.xy/partner.z-A;
          float u=clamp(dot(p-A,AB)/max(1.e-6,dot(AB,AB)),0.,frame);
          vec3 focusPoint=mix(traveller,partner,u);
          float ahead=sight.z-focusPoint.z;
          if(ahead>.42&&townPos.y>baseLevel+.17 && !(gallery<3.2 && townPos.z>-8.43 && townPos.y<3.16)){
            vec2 q=(p-A-u*AB)*focusPoint.z;
            float cut=(1.-smoothstep(.83+.37*frame,1.94+.57*frame,length(q*vec2(1.,.74))))*smoothstep(.42,1.12,ahead);
            if(cut>.001&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))<cut*.996)discard;
          }`),Lt&&(N.fragmentShader=N.fragmentShader.replace("#include <opaque_fragment>",`
            float grain=dot(diffuseColor.rgb,vec3(.3,.56,.14));
            float edge=clamp(2.46*dFdx(grain)-3.57*dFdy(grain),-.24,.28);
            vec3 viewRay=normalize(-sight);
            float facing=max(0.,dot(normal,viewRay));
            float sheen=pow(1.-facing,3.);
            float damp=.5+.5*sin(1.28*townPos.z+cos(.54*townPos.x)+.3*sin(3.2*townPos.x));
            outgoingLight=outgoingLight*(1.+edge*.57)+vec3(.13,.185,.225)*sheen*damp*(.53+grain);
            #include <opaque_fragment>`)),["quay","pass","lab","clock","customs"].includes(H)&&(N.fragmentShader=N.fragmentShader.replace("#include <opaque_fragment>",`
            vec2 uvSun=vec2(townPos.x-.77*townPos.y,townPos.z+.41*townPos.y);
            float shaft=uvSun.x+.52*uvSun.y+.18*sin(uvSun.y*.65+sunTime*.53);
            float softSun=smoothstep(-.9,.95,sin(shaft*.83+.37*sin(sunTime*.32))+.43*cos(shaft*1.86));
            float stripe=pow(max(0.,cos(shaft*1.36+.8)),12.);
            float flecks=sin(5.11*uvSun.x+.84*sin(sunTime+uvSun.y))*sin(4.32*uvSun.y+1.4*cos(uvSun.x+sunTime*.74));
            float shade=smoothstep(-.55,.62,cos(uvSun.y*2.52+uvSun.x*.78)+flecks*.76+sin(uvSun.x*2.12+.24*sunTime));
            float dapple=mix(.85,1.09,shade);
            outgoingLight=outgoingLight*mix(vec3(.71,.82,1.04),vec3(1.18,1.09,.95),softSun)*dapple+vec3(.077,.045,.018)*stripe*shade;
            #include <opaque_fragment>`))}}),u.battlefield&&(u.sunTime=u.clock,Fd(u)),Rd(u),m=!0}function B(H,Y,Z,st,_t){(!u||u.key!==H||u.pic!==_t?.pic||s!==(e.quality!==!1))&&(s!==(e.quality!==!1)&&(S(),s=e.quality!==!1,r.dispose(),r=$h(i,s)),U(H,_t?.pic));let D=H==="arena",ft=e.motion?1:0,nt=De(Y.x),ct=Ne(Y.y),ut=mn(H,nt,ct),Vt=["clock","customs","lab"].includes(H),ht=H==="quay"&&ct>-7?Math.min(1,(ct+7)*.24):0,vt=D?qd(_t,Z,u.battlefield):null,Et=D?_i(vt.x,vt.y,0):_i(nt*.91,ut+.62,ct-1.27-ht*.93);if(!D){let ot=Y.partnerPoint,J=!!ot&&!!ft;if(J){let It=De(ot.x),lt=Ne(ot.y);M.set(It,mn(H,It,lt)+.79,lt);let yt=nt-It,At=ct-lt;R=-.142+hp((nt+It)*.5*.019,-.1,.18);let pt=Math.atan2(yt,At)-R,St=Math.atan2(Math.sin(pt)*Math.sign(Math.cos(pt)),Math.abs(Math.cos(pt))),zt=Math.asin(Math.min(.94,1.04/Math.max(.1,Math.hypot(yt,At))));I=-Math.sign(St||1)*Math.max(0,zt-Math.abs(St));let Nt=R+I,Mt=Math.cos(Nt),Ht=Math.sin(Nt);b.set((It+nt)*.5-.96*Mt+1.44*Ht,(ut+mn(H,It,lt))*.5+.67,(lt+ct)*.5+.96*Ht+1.44*Mt)}v+=(Number(J)-v)*(1-Math.exp(-(J?5.8:7.2)*st)),v<.001&&(v=0),_=ft?Te.damp(_,v,7.5,st):0,!v&&_<.001&&(_=0),Et.lerp(b,v)}d.lerp(Et,D||m||!ft?1:1-Math.exp(-(v?13:7.8)*st));let Lt=D?vt.distance:Vt?16.3:18.7+ht*2.36+Math.min(1.05,Math.max(0,ut)*.31),N=Te.lerp(Lt,11.18,v),A=Te.lerp(D?vt.angle:Vt?36.5:H==="pass"?36:34.4-ht*4.3,24.5,v)*xd,G=-.142+hp(d.x*.019,-.1,.18)*ft;y=D?vt.yaw:Te.lerp(G,R+I,_),a.position.set(Math.sin(y)*Math.cos(A)*N,Math.sin(A)*N,Math.cos(y)*Math.cos(A)*N).add(d),a.lookAt(d),vt&&a.rotateZ(vt.roll),a.updateMatrixWorld(!0),m=!1,g=D?N-vt.focus:-_i(De(Y.x),.74+mn(H,De(Y.x),Ne(Y.y)),Ne(Y.y)).applyMatrix4(a.matrixWorldInverse).z,u.reveal&&(u.reveal.set(nt,ut+.83,ct).applyMatrix4(a.matrixWorldInverse),u.partner.copy(v?M:_i(nt,ut+.83,ct)).applyMatrix4(a.matrixWorldInverse),u.frame.value=v,u.baseLevel.value=ut,u.sunTime.value=Z,u.gallery.value=H==="quay"?Te.lerp(10,3.158,Te.smoothstep(-ct,5.25,8.08)):128)}function E(H,Y,Z=0){let st=_i(De(H),Z+mn(u?.key,De(H),Ne(Y)),Ne(Y)).project(a);return st.z>1?{x:800+(De(H)-d.x)*55,y:1480}:{x:800+st.x*800,y:450-st.y*450}}function T(H,Y){o.setFromCamera({x:H/800-1,y:1-Y/450},a);let{origin:Z,direction:st}=o.ray,_t=1/0;for(let D of Ze[u.key]?.tiles||[]){let ft=(D.end-D.h)/(D.b-D.n),nt=(D.h-Z.y+(Z.z-D.n)*ft)/(st.y-st.z*ft);if(nt<=0||nt>=_t)continue;let ct=Z.x+st.x*nt,ut=Z.z+st.z*nt;ct>=D.l&&ct<=D.r&&ut>=D.n&&ut<=D.b&&(_t=nt)}return Number.isFinite(_t)||(_t=(d.y-.62-Z.y)/st.y),o.ray.at(_t,f),{x:f.x*90+800,y:f.z*49+530}}function P(H,Y){u.duel??=ip(u),u.duel.draw(H,Y,y,a)}function C(H,Y,Z,st,_t){let D=u.team[H]??=c(u,H);D.display(!0,!Y.slot),D.update(Y,y,Z,st,e.motion,_t)}let O=[],F=[],z=[],q=(H,Y,Z)=>!z[H]||un(u.key,z[H].x,z[H].z,Y,Z);function K(H,Y,Z,st,_t,D){let ft=Math.cos(st),ct=.86*(H?1:-1)*Te.smoothstep(Math.abs(ft),.77,1)*Te.clamp(D,0,1),ut=Et=>un(u.key,Y,Z,Y+Et,Z)&&q(H,Y+Et,Z)&&un(u.key,Y+Et,Z,Y+Et,Z+ft*Math.abs(Et)*1.55);for(;Math.abs(ct)>.08&&!ut(ct);)ct*=.65;Math.abs(ct)<=.08&&(ct=0);let Vt=F[H]??ct,ht=_t*.68,vt=Vt+Te.clamp(ct-Vt,-ht,ht);return vt&&!q(H,Y+vt,Z)&&(vt=q(H,Y+Vt,Z)?Vt:0),vt&&!un(u.key,Y,Z,Y+vt,Z)&&(vt=0),F[H]=vt,Y+vt}function et(H,Y,Z,st,_t){let D=(vt,Et,Lt)=>Math.hypot(vt-Lt.x,Et-Lt.z),ft=_t.reduce((vt,Et)=>D(Y,Z,vt)<D(Y,Z,Et)?vt:Et),nt=D(Y,Z,ft),ct=1.22;if(nt>=ct)return O[H]=null,{x:Y,z:Z};if(!O[H]){let vt=ft.heading,Et=Math.sin(st)-(vt==null?0:Math.sin(vt)),Lt=Math.cos(st)-(vt==null?0:Math.cos(vt)),N=.8/Math.max(.01,Math.hypot(Et,Lt)),A=Lt*N,G=-Et*N,$=J=>un(u.key,Y,Z,Y+A*J,Z+G*J)?D(Y+A*J,Z+G*J,ft):-1,ot=$(-1)>$(1)?-1:1;O[H]={dx:A*ot,dz:G*ot}}let{dx:ut,dz:Vt}=O[H],ht=.5+.5*Math.cos(wt*nt/ct);for(let vt=0;vt<5;vt++,ht*=.6){let Et=Y+ht*ut,Lt=Z+ht*Vt;if(un(u.key,Y,Z,Et,Lt)&&q(H,Et,Lt)&&D(Et,Lt,ft)>nt)return{x:Et,z:Lt}}return{x:Y,z:Z}}let dt=[],Dt=0;function Tt(H,Y,Z,st,_t){let D=H.followers||[];if(!D.length){dt=[],Dt=0;return}let ft=De(H.x),nt=Ne(H.y),ct=dt[0],ut=ct?Math.hypot(ft-ct.x,nt-ct.z):1/0,Vt=1.34;if(_t||ut>.8||st>.4||Dt!==D.length){O.length=F.length=z.length=0,Dt=D.length,_t=!0,dt=[{x:ft,z:nt,d:0}];let Et=H.heading||0;for(let Lt of[0,.81,-.81,1.58,-1.58,2.34,-2.34,Math.PI]){let N=Et+Lt,A=Vt*D.length+.01,G=ft-Math.sin(N)*A,$=nt-Math.cos(N)*A;if(un(u.key,ft,nt,G,$)){dt.push({x:G,z:$,d:A});break}}}else if(ut>1e-4){dt.unshift({x:ft,z:nt,d:0}),ct.d=ut;let Et=0;for(let Lt=1;Lt<dt.length;Lt++)if(Et+=dt[Lt].d,Et>3.5){dt.length=Lt+1;break}}if(H.partnerPoint)return;let ht=[{x:ft,z:nt,heading:H.heading},...Y.filter(Et=>Et.actor).map(Et=>({x:De(Et.x),z:Ne(Et.y)}))],vt=nt;D.forEach((Et,Lt)=>{let N=Vt*(Lt+1);for(let A=1;A<dt.length;A++){let G=dt[A],$=dt[A-1];if(G.d<N){N-=G.d;continue}let ot=$.x+(G.x-$.x)*N/G.d,J=$.z+(G.z-$.z)*N/G.d,It=Math.atan2($.x-G.x,$.z-G.z),lt=K(Lt,ot,J,It,ut,Math.abs(vt-J)/Vt);vt=J;let yt=et(Lt,lt,J,It,ht);yt.heading=It,z[Lt]=yt,ht.push(yt),C(Et,{...H,...qi(yt.x,yt.z),slot:Lt+1,heading:It},Z,st,_t);return}})}function tt(H,Y,Z,st,_t){u.residents.hide();for(let D of Y){let ft=De(D.x),nt=Ne(D.y),ct=mn(u.key,ft,nt);D.actor&&u.residents.draw(D,H,y,Z,st,e.motion)||D.actor&&(p.has(D.id)||p.set(D.id,Kd(u,D.actor)),p.get(D.id).show(e.motion?Z:0,y,{x:ft,y:ct,z:nt,h:D.height/90,flip:D.actor==="bug"&&D.x>H.x+30}))}u.team??={};for(let D of Object.values(u.team))D.display(!1);C(H.leader||"lu",H,Z,st,_t),Tt(H,Y,Z,st,_t)}function rt(H,Y,Z,st,_t,D=null){let ft=u;B(H,Y,st,_t,D);for(let nt of p.values())nt.body.visible=nt.shadow.visible=!1;for(let nt of u.effects)nt(st,Y,D,_t);if(v>.001&&u.flares)for(let nt of u.flares)w.copy(nt.position).applyMatrix4(a.matrixWorldInverse),Math.min(w.distanceTo(u.reveal),w.distanceTo(u.partner))>.62&&w.z>Math.min(u.partner.z,u.reveal.z)+.59&&(nt.material.opacity*=1-v*.97);D?P(D,st):tt(Y,Z,st,_t,ft!==u),r.render(u.scene,a,g,e.dof===!1?0:1,u.sun,H,st,u.battlefield?.haze)}return{paint:rt,project:E,unproject:T,impactLabel:H=>u?.duel?.label(H),snapshot:H=>{u&&(r.present(),H.drawImage(n,0,0,H.canvas.width,H.canvas.height))},stats:()=>({combat:u?.duel?.stats(),field:u?.battlefield?.map,hero:u?.team?.lu?.stats(),people:{...u?.residents.stats(),...Object.fromEntries(Object.entries(u?.team||{}).filter(([H])=>H!=="lu").map(([H,Y])=>["party-"+H,Y.stats()]))},zoom:v,cache:[...h.keys()],map:u?.key,encounters:[...p.values()].filter(H=>H.body.visible).map(H=>H.stats()),meshes:u?.scene.children.length,geometries:i.info.memory.geometries,reflection:u?.scene.children.some(H=>H.isReflector),shadow:x?.shadow.map?.width,focus:g,eye:a.position.toArray()})}}return gp(J_);})();
